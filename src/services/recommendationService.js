import { OUTCOME_CHANNEL_OPTIONS } from './prospectService';

const HIGH_CONFIDENCE_THRESHOLD = 20;
const MEDIUM_CONFIDENCE_THRESHOLD = 10;

function getConfidenceFromSampleSize(sampleSize) {
  if (sampleSize >= HIGH_CONFIDENCE_THRESHOLD) return 'high';
  if (sampleSize >= MEDIUM_CONFIDENCE_THRESHOLD) return 'medium';
  return 'low';
}

function getBestChannelFromInsights(insights) {
  const qualified = (insights?.channels || []).filter((ch) => ch.hasEnoughData);
  if (qualified.length === 0) return null;

  return qualified.reduce((best, current) => {
    if (current.successRate !== best.successRate) {
      return current.successRate > best.successRate ? current : best;
    }
    if (current.total !== best.total) {
      return current.total > best.total ? current : best;
    }
    return current.successCount > best.successCount ? current : best;
  });
}

function getBestChannelFromBaselines(baselines) {
  const winRates = baselines?.winRates;
  if (!winRates) return null;

  let best = null;
  for (const channel of OUTCOME_CHANNEL_OPTIONS) {
    const rate = winRates[channel];
    if (typeof rate !== 'number' || !Number.isFinite(rate)) continue;
    if (!best || rate > best.rate) {
      best = { channel, rate };
    }
  }
  return best;
}

/**
 * Recommendation engine "socket" for the rest of the app.
 *
 * NOTE: A trained machine-learning model (e.g. logistic regression over
 * prospectAttributes + historical outcomes) will replace the rules-based
 * logic inside this function later without changing how callers invoke it.
 *
 * @param {object} prospectAttributes - Prospect profile fields (jobTitle, seniority, department, industry, companySize).
 * @param {object} userData - User context containing { insights, baselines }.
 * @returns {{ channel: string | null, reason: string, confidence: 'low' | 'medium' | 'high' }}
 */
export function getRecommendation(prospectAttributes, userData) {
  // Reserved for future ML feature extraction without altering the socket signature.
  void prospectAttributes;

  const bestInsightChannel = getBestChannelFromInsights(userData?.insights);
  if (bestInsightChannel) {
    return {
      channel: bestInsightChannel.channel,
      reason: `Based on your logged outcomes: ${bestInsightChannel.channel} has a ${bestInsightChannel.successRate}% success rate (${bestInsightChannel.successCount} of ${bestInsightChannel.total} outcomes).`,
      confidence: getConfidenceFromSampleSize(bestInsightChannel.total),
    };
  }

  const bestBaselineChannel = getBestChannelFromBaselines(userData?.baselines);
  if (bestBaselineChannel) {
    return {
      channel: bestBaselineChannel.channel,
      reason: `Based on your baseline estimates (not enough logged outcomes yet): ${bestBaselineChannel.channel} has the highest historical win rate at ${bestBaselineChannel.rate}%.`,
      confidence: 'low',
    };
  }

  return {
    channel: null,
    reason: 'Not enough data yet — log at least 5 outcomes on a channel or enter your historical win rates in Baselines.',
    confidence: 'low',
  };
}

