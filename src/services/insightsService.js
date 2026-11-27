import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { OUTCOME_CHANNEL_OPTIONS, OUTCOME_RESULT_OPTIONS } from './prospectService';

export const MIN_SAMPLE_SIZE = 5;

const SUCCESS_RESULTS = new Set(['Meeting Booked', 'Closed Won']);

function formatPercent(numerator, denominator) {
  if (!denominator) return 0;
  return Math.round((numerator / denominator) * 1000) / 10;
}

/**
 * Computes per-channel outcome counts, breakdowns, and success rates.
 * Percentages are omitted (null) when a channel has fewer than MIN_SAMPLE_SIZE outcomes.
 */
export function computeOutreachInsights(totalProspects, outcomes) {
  const channelMaps = new Map(
    OUTCOME_CHANNEL_OPTIONS.map((channel) => [
      channel,
      {
        total: 0,
        successCount: 0,
        countsByResult: Object.fromEntries(OUTCOME_RESULT_OPTIONS.map((result) => [result, 0])),
      },
    ]),
  );

  for (const outcome of outcomes) {
    const entry = channelMaps.get(outcome.channel);
    if (!entry) continue;

    entry.total += 1;
    if (outcome.result in entry.countsByResult) {
      entry.countsByResult[outcome.result] += 1;
    }
    if (SUCCESS_RESULTS.has(outcome.result)) {
      entry.successCount += 1;
    }
  }

  const channels = OUTCOME_CHANNEL_OPTIONS.map((channel) => {
    const entry = channelMaps.get(channel);
    const hasEnoughData = entry.total >= MIN_SAMPLE_SIZE;

    return {
      channel,
      total: entry.total,
      hasEnoughData,
      successCount: entry.successCount,
      successRate: hasEnoughData ? formatPercent(entry.successCount, entry.total) : null,
      results: OUTCOME_RESULT_OPTIONS.map((result) => {
        const count = entry.countsByResult[result];
        return {
          result,
          count,
          percentage: hasEnoughData ? formatPercent(count, entry.total) : null,
        };
      }),
    };
  });

  return {
    totalProspects,
    totalOutcomes: outcomes.length,
    channels,
  };
}

/**
 * Reads all prospects under users/{uid}/prospects and each prospect's outcomes subcollection,
 * returning aggregated outreach statistics.
 */
export async function fetchUserOutreachSummary(uid) {
  const prospectsSnap = await getDocs(collection(db, 'users', uid, 'prospects'));
  const outcomeSnapshots = await Promise.all(
    prospectsSnap.docs.map((prospectDoc) =>
      getDocs(collection(db, 'users', uid, 'prospects', prospectDoc.id, 'outcomes')),
    ),
  );

  const outcomes = outcomeSnapshots.flatMap((snap) =>
    snap.docs.map((doc) => doc.data()),
  );

  return computeOutreachInsights(prospectsSnap.size, outcomes);
}

