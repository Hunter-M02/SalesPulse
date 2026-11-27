import { useEffect, useState } from 'react';
import {
  addProspectOutcome,
  formatFirestoreTimestamp,
  OUTCOME_CHANNEL_OPTIONS,
  OUTCOME_RESULT_OPTIONS,
  subscribeProspectOutcomes,
} from '../../services/prospectService';
import { getRecommendation } from '../../services/recommendationService';

const CONFIDENCE_BADGE_STYLES = {
  low: {
    background: 'rgba(156, 163, 175, 0.14)',
    border: '1px solid rgba(156, 163, 175, 0.35)',
    color: '#d1d5db',
  },
  medium: {
    background: 'rgba(6, 182, 212, 0.15)',
    border: '1px solid rgba(6, 182, 212, 0.45)',
    color: '#67e8f9',
  },
  high: {
    background: 'rgba(16, 185, 129, 0.16)',
    border: '1px solid rgba(16, 185, 129, 0.45)',
    color: '#6ee7b7',
  },
};

const RESULT_BADGE_STYLES = {
  'No Response': {
    background: 'rgba(156, 163, 175, 0.14)',
    border: '1px solid rgba(156, 163, 175, 0.35)',
    color: '#d1d5db',
  },
  Replied: {
    background: 'rgba(6, 182, 212, 0.15)',
    border: '1px solid rgba(6, 182, 212, 0.45)',
    color: '#67e8f9',
  },
  'Meeting Booked': {
    background: 'rgba(139, 92, 246, 0.18)',
    border: '1px solid rgba(139, 92, 246, 0.5)',
    color: '#c4b5fd',
  },
  'Closed Won': {
    background: 'rgba(16, 185, 129, 0.16)',
    border: '1px solid rgba(16, 185, 129, 0.45)',
    color: '#6ee7b7',
  },
};

const OPTION_STYLE = {
  backgroundColor: '#16161a',
  color: '#f9fafb',
};

function ProspectCard({ uid, prospect, recommendationUserData = null, onOutcomeLogged }) {
  const [outcomes, setOutcomes] = useState([]);
  const [loadingOutcomes, setLoadingOutcomes] = useState(true);
  const [outcomeError, setOutcomeError] = useState('');
  const [channel, setChannel] = useState(OUTCOME_CHANNEL_OPTIONS[0]);
  const [result, setResult] = useState(OUTCOME_RESULT_OPTIONS[0]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeProspectOutcomes(
      uid,
      prospect.id,
      (items) => {
        setOutcomes(items);
        setLoadingOutcomes(false);
        setOutcomeError('');
      },
      (err) => {
        setOutcomeError(err?.message || 'Unable to load outcomes.');
        setLoadingOutcomes(false);
      },
    );
    return unsubscribe;
  }, [uid, prospect.id]);

  const handleLogOutcome = async (e) => {
    e.preventDefault();
    setOutcomeError('');
    setSubmitting(true);

    try {
      await addProspectOutcome(uid, prospect.id, { channel, result });
      onOutcomeLogged?.();
    } catch (err) {
      setOutcomeError(err?.message || 'Could not log outcome. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const metadataFields = [
    { label: 'Seniority', value: prospect.seniority },
    { label: 'Department', value: prospect.department },
    { label: 'Industry', value: prospect.industry },
    { label: 'Company Size', value: prospect.companySize },
  ];

  const recommendation = getRecommendation(
    {
      jobTitle: prospect.jobTitle,
      seniority: prospect.seniority,
      department: prospect.department,
      industry: prospect.industry,
      companySize: prospect.companySize,
    },
    recommendationUserData,
  );
  const confidenceStyle =
    CONFIDENCE_BADGE_STYLES[recommendation.confidence] || CONFIDENCE_BADGE_STYLES.low;

  return (
    <div
      style={{
        padding: '1.35rem',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '12px',
        border: '1px solid var(--color-border)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '1rem',
          marginBottom: '0.9rem',
          flexWrap: 'wrap',
        }}
      >
        <h4 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--color-text)' }}>
          {prospect.jobTitle}
        </h4>
        <span style={{ fontSize: '0.78rem', color: 'var(--color-text-dim)' }}>
          Added {formatFirestoreTimestamp(prospect.createdAt)}
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '0.65rem',
          marginBottom: '1rem',
        }}
      >
        {metadataFields.map(({ label, value }) => (
          <div
            key={label}
            style={{
              background: 'rgba(0, 0, 0, 0.2)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              padding: '0.5rem 0.65rem',
            }}
          >
            <div style={{ fontSize: '0.72rem', color: 'var(--color-text-dim)', marginBottom: '0.15rem' }}>
              {label}
            </div>
            <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{value}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: '0.85rem 1rem',
          borderRadius: '10px',
          background: 'rgba(139, 92, 246, 0.08)',
          border: '1px solid rgba(139, 92, 246, 0.28)',
          marginBottom: '1.15rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
            marginBottom: '0.35rem',
          }}
        >
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary)' }}>
            Recommended Channel:{' '}
            <span style={{ color: 'var(--color-text)' }}>
              {recommendation.channel || 'Not enough data yet'}
            </span>
          </span>
          <span
            style={{
              ...confidenceStyle,
              fontSize: '0.72rem',
              fontWeight: 600,
              padding: '0.15rem 0.55rem',
              borderRadius: '999px',
              textTransform: 'capitalize',
            }}
          >
            {recommendation.confidence} confidence
          </span>
        </div>
        <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-text-dim)' }}>
          {recommendation.reason}
        </p>
      </div>

      <form
        onSubmit={handleLogOutcome}
        style={{
          borderTop: '1px solid var(--color-border)',
          paddingTop: '1rem',
          marginBottom: '1rem',
        }}
      >
        <div
          style={{
            fontSize: '0.82rem',
            fontWeight: 600,
            color: 'var(--color-accent)',
            marginBottom: '0.6rem',
          }}
        >
          Log Outreach Outcome
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
            gap: '0.65rem',
            alignItems: 'end',
          }}
        >
          <div>
            <label
              htmlFor={`channel-${prospect.id}`}
              style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-dim)', marginBottom: '0.3rem' }}
            >
              Channel
            </label>
            <select
              id={`channel-${prospect.id}`}
              className="input-field"
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              style={{ padding: '0.55rem 0.65rem', fontSize: '0.86rem' }}
            >
              {OUTCOME_CHANNEL_OPTIONS.map((option) => (
                <option key={option} value={option} style={OPTION_STYLE}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`result-${prospect.id}`}
              style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-dim)', marginBottom: '0.3rem' }}
            >
              Result
            </label>
            <select
              id={`result-${prospect.id}`}
              className="input-field"
              value={result}
              onChange={(e) => setResult(e.target.value)}
              style={{ padding: '0.55rem 0.65rem', fontSize: '0.86rem' }}
            >
              {OUTCOME_RESULT_OPTIONS.map((option) => (
                <option key={option} value={option} style={OPTION_STYLE}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="glow-button"
            disabled={submitting}
            style={{
              padding: '0.58rem 1rem',
              fontSize: '0.86rem',
              opacity: submitting ? 0.7 : 1,
              cursor: submitting ? 'not-allowed' : 'pointer',
            }}
          >
            {submitting ? 'Logging...' : 'Log Outcome'}
          </button>
        </div>
      </form>

      {outcomeError && (
        <div
          role="alert"
          style={{
            background: 'rgba(239, 68, 68, 0.14)',
            border: '1px solid rgba(239, 68, 68, 0.45)',
            color: '#fca5a5',
            borderRadius: '8px',
            padding: '0.55rem 0.75rem',
            fontSize: '0.82rem',
            marginBottom: '0.75rem',
          }}
        >
          {outcomeError}
        </div>
      )}

      <div>
        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-dim)', marginBottom: '0.5rem' }}>
          Outcome History ({outcomes.length})
        </div>

        {loadingOutcomes ? (
          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-text-dim)' }}>
            Loading outcomes...
          </p>
        ) : outcomes.length === 0 ? (
          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-text-dim)' }}>
            No outcomes logged yet.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {outcomes.map((outcome) => {
              const badgeStyle = RESULT_BADGE_STYLES[outcome.result] || RESULT_BADGE_STYLES['No Response'];
              return (
                <div
                  key={outcome.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '8px',
                    background: 'rgba(0, 0, 0, 0.22)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{outcome.channel}</span>
                    <span
                      style={{
                        ...badgeStyle,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '0.18rem 0.55rem',
                        borderRadius: '999px',
                      }}
                    >
                      {outcome.result}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.76rem', color: 'var(--color-text-dim)' }}>
                    {formatFirestoreTimestamp(outcome.createdAt)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProspectCard;

