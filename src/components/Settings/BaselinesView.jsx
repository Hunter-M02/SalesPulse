import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { fetchBaselines, saveBaselines } from '../../services/baselineService';
import { OUTCOME_CHANNEL_OPTIONS } from '../../services/prospectService';

function toFormState(winRates = {}) {
  const state = {};
  for (const channel of OUTCOME_CHANNEL_OPTIONS) {
    const val = winRates[channel];
    state[channel] = typeof val === 'number' && Number.isFinite(val) ? String(val) : '';
  }
  return state;
}

function BaselinesView() {
  const { user } = useAuth();
  const [rates, setRates] = useState(() => toFormState());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

  useEffect(() => {
    if (!user?.uid) return undefined;
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchBaselines(user.uid);
        if (!cancelled) {
          setRates(toFormState(data.winRates));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || 'Unable to load baseline settings.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [user?.uid]);

  const handleRateChange = (channel, value) => {
    setRates((prev) => ({ ...prev, [channel]: value }));
    if (error) setError('');
    if (savedMessage) setSavedMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsedRates = {};

    for (const channel of OUTCOME_CHANNEL_OPTIONS) {
      const raw = rates[channel].trim();
      if (raw === '') {
        parsedRates[channel] = null;
        continue;
      }

      const num = Number(raw);
      if (!Number.isFinite(num) || num < 0 || num > 100) {
        setError(`Please enter a valid percentage between 0 and 100 for ${channel}.`);
        return;
      }
      parsedRates[channel] = Math.round(num * 10) / 10;
    }

    setError('');
    setSavedMessage('');
    setSaving(true);
    try {
      await saveBaselines(user.uid, parsedRates);
      setRates(toFormState(parsedRates));
      setSavedMessage('Baseline win rates saved.');
    } catch (err) {
      setError(err?.message || 'Could not save baseline settings. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="glass-card app-card" style={{ width: '100%', maxWidth: '620px', margin: '0 auto' }}>
      <h2 className="text-gradient" style={{ marginBottom: '0.4rem' }}>
        Baseline Settings
      </h2>
      <p style={{ color: 'var(--color-text-dim)', marginTop: 0, marginBottom: '1.5rem', fontSize: '0.92rem' }}>
        Enter your team&apos;s own approximate historical win rates (%) by channel. These are your historical numbers—not AI predictions—and are used as a fallback until you log at least 5 outcomes on a channel.
      </p>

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

      {savedMessage && (
        <div
          role="status"
          style={{
            background: 'rgba(6, 182, 212, 0.14)',
            border: '1px solid rgba(6, 182, 212, 0.45)',
            color: '#67e8f9',
            borderRadius: '10px',
            padding: '0.75rem 1rem',
            fontSize: '0.88rem',
            marginBottom: '1rem',
          }}
        >
          {savedMessage}
        </div>
      )}

      {loading ? (
        <p style={{ color: 'var(--color-text-dim)', margin: '1.5rem 0' }}>
          Loading baseline settings...
        </p>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
              gap: '1rem',
            }}
          >
            {OUTCOME_CHANNEL_OPTIONS.map((channel) => (
              <div key={channel}>
                <label
                  htmlFor={`baseline-${channel}`}
                  style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.88rem' }}
                >
                  {channel} Win Rate (%)
                </label>
                <input
                  id={`baseline-${channel}`}
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  className="input-field"
                  value={rates[channel]}
                  onChange={(e) => handleRateChange(channel, e.target.value)}
                  placeholder="e.g. 12"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="glow-button"
            disabled={saving}
            style={{
              marginTop: '0.5rem',
              alignSelf: 'flex-start',
              opacity: saving ? 0.7 : 1,
              cursor: saving ? 'not-allowed' : 'pointer',
            }}
          >
            {saving ? 'Saving...' : 'Save Baselines'}
          </button>
        </form>
      )}
    </div>
  );
}

export default BaselinesView;

