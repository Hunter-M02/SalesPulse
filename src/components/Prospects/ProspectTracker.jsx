import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { subscribeBaselines } from '../../services/baselineService';
import { fetchUserOutreachSummary } from '../../services/insightsService';
import { subscribeProspects } from '../../services/prospectService';
import LogProspectForm from './LogProspectForm';
import ProspectCard from './ProspectCard';

function ProspectTracker() {
  const { user } = useAuth();
  const [prospects, setProspects] = useState([]);
  const [insights, setInsights] = useState(null);
  const [baselines, setBaselines] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshInsights = useCallback(async () => {
    if (!user?.uid) return;
    try {
      const summary = await fetchUserOutreachSummary(user.uid);
      setInsights(summary);
    } catch {
      // Recommendation socket falls back gracefully if insights are unavailable.
    }
  }, [user?.uid]);

  useEffect(() => {
    if (!user?.uid) return undefined;

    const unsubscribeProspects = subscribeProspects(
      user.uid,
      (items) => {
        setProspects(items);
        setLoading(false);
        setError('');
      },
      (err) => {
        setError(err?.message || 'Unable to load prospects.');
        setLoading(false);
      },
    );

    const unsubscribeBaselines = subscribeBaselines(
      user.uid,
      (data) => {
        setBaselines(data);
      },
      () => {
        // Recommendation socket falls back gracefully if baselines cannot be read.
      },
    );

    refreshInsights();

    return () => {
      unsubscribeProspects();
      unsubscribeBaselines();
    };
  }, [user?.uid, refreshInsights]);

  const recommendationUserData = { insights, baselines };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '2rem',
        alignItems: 'start',
      }}
    >
      <LogProspectForm uid={user.uid} />

      <div className="glass-card" style={{ padding: '2rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: '1.25rem',
            gap: '1rem',
          }}
        >
          <h3 style={{ margin: 0 }}>Saved Prospects</h3>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-dim)' }}>
            {prospects.length} {prospects.length === 1 ? 'prospect' : 'prospects'}
          </span>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              background: 'rgba(239, 68, 68, 0.14)',
              border: '1px solid rgba(239, 68, 68, 0.45)',
              color: '#fca5a5',
              borderRadius: '10px',
              padding: '0.75rem 1rem',
              fontSize: '0.88rem',
              marginBottom: '1rem',
            }}
          >
            {error}
          </div>
        )}

        {loading ? (
          <p style={{ color: 'var(--color-text-dim)', textAlign: 'center', margin: '2rem 0' }}>
            Loading prospects...
          </p>
        ) : prospects.length === 0 ? (
          <p style={{ color: 'var(--color-text-dim)', textAlign: 'center', margin: '2rem 0' }}>
            No prospects logged yet. Add your first prospect using the form.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {prospects.map((prospect) => (
              <ProspectCard
                key={prospect.id}
                uid={user.uid}
                prospect={prospect}
                recommendationUserData={recommendationUserData}
                onOutcomeLogged={refreshInsights}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProspectTracker;

