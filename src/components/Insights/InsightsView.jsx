import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import {
  fetchUserOutreachSummary,
  MIN_SAMPLE_SIZE,
} from '../../services/insightsService';

const RESULT_BAR_COLORS = {
  'No Response': '#6b7280',
  Replied: '#06b6d4',
  'Meeting Booked': '#8b5cf6',
  'Closed Won': '#10b981',
};

function InsightsView() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadSummary = useCallback(async () => {
    if (!user?.uid) return;
    setLoading(true);
    setError('');

    try {
      const data = await fetchUserOutreachSummary(user.uid);
      setSummary(data);
    } catch (err) {
      setError(err?.message || 'Unable to load outreach insights.');
    } finally {
      setLoading(false);
    }
  }, [user?.uid]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div
        className="glass-card"
        style={{
          padding: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h2 className="text-gradient" style={{ marginBottom: '0.35rem' }}>
            Outreach Insights
          </h2>
          <p style={{ color: 'var(--color-text-dim)', margin: 0, fontSize: '0.92rem' }}>
            Channel performance and outcome breakdowns from your logged prospects.
          </p>
        </div>

        <button
          type="button"
          onClick={loadSummary}
          disabled={loading}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            color: 'var(--color-text)',
            border: '1px solid var(--color-border)',
            borderRadius: '10px',
            padding: '0.55rem 1rem',
            fontSize: '0.88rem',
            fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.65 : 1,
          }}
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          style={{
            background: 'rgba(239, 68, 68, 0.14)',
            border: '1px solid rgba(239, 68, 68, 0.45)',
            color: '#fca5a5',
            borderRadius: '12px',
            padding: '1rem 1.25rem',
            fontSize: '0.92rem',
          }}
        >
          {error}
        </div>
      )}

      {loading && !summary ? (
        <div className="glass-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--color-text-dim)', margin: 0 }}>Loading outreach insights...</p>
        </div>
      ) : summary ? (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
              gap: '1.25rem',
            }}
          >
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-dim)', marginBottom: '0.4rem' }}>
                Total Prospects Logged
              </div>
              <div style={{ fontSize: '2.2rem', fontWeight: 800 }}>
                {summary.totalProspects}
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-dim)', marginBottom: '0.4rem' }}>
                Total Outcomes Logged
              </div>
              <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--color-accent)' }}>
                {summary.totalOutcomes}
              </div>
            </div>
          </div>

          {summary.totalOutcomes === 0 ? (
            <div className="glass-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>No Outreach Outcomes Yet</h3>
              <p style={{ color: 'var(--color-text-dim)', margin: 0, maxWidth: '520px', marginInline: 'auto' }}>
                Insights appear once outcomes are logged. Head over to the Prospects tab to add prospects and record your outreach results.
              </p>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: '1.5rem',
              }}
            >
              {summary.channels.map((ch) => (
                <div
                  key={ch.channel}
                  className="glass-card"
                  style={{
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '0.75rem',
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{ch.channel}</h3>
                    <span style={{ fontSize: '0.84rem', color: 'var(--color-text-dim)' }}>
                      {ch.total} {ch.total === 1 ? 'outcome' : 'outcomes'}
                    </span>
                  </div>

                  <div
                    style={{
                      padding: '0.85rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(0, 0, 0, 0.24)',
                      border: '1px solid var(--color-border)',
                    }}
                  >
                    <div style={{ fontSize: '0.76rem', color: 'var(--color-text-dim)', marginBottom: '0.25rem' }}>
                      Success Rate (Meeting Booked + Closed Won)
                    </div>
                    {ch.hasEnoughData ? (
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                          {ch.successRate}%
                        </span>
                        <span style={{ fontSize: '0.82rem', color: 'var(--color-text-dim)' }}>
                          ({ch.successCount} / {ch.total})
                        </span>
                      </div>
                    ) : (
                      <div style={{ fontSize: '0.88rem', color: 'var(--color-text-dim)' }}>
                        Not enough data yet ({ch.successCount} successful out of {ch.total}; needs {MIN_SAMPLE_SIZE}+ outcomes)
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {ch.results.map(({ result, count, percentage }) => (
                      <div key={result}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'baseline',
                            fontSize: '0.85rem',
                            marginBottom: ch.hasEnoughData ? '0.28rem' : 0,
                          }}
                        >
                          <span>{result}</span>
                          <span style={{ color: 'var(--color-text-dim)', fontWeight: 600 }}>
                            {ch.hasEnoughData ? `${count} (${percentage}%)` : `${count}`}
                          </span>
                        </div>
                        {ch.hasEnoughData && (
                          <div
                            style={{
                              height: '6px',
                              borderRadius: '999px',
                              background: 'rgba(255, 255, 255, 0.08)',
                              overflow: 'hidden',
                            }}
                          >
                            <div
                              style={{
                                width: `${percentage}%`,
                                height: '100%',
                                background: RESULT_BAR_COLORS[result] || 'var(--color-primary)',
                                borderRadius: '999px',
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

export default InsightsView;

