import React, { useState, useMemo } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import { useAuth } from './hooks/useAuth';
import { calculateTargets, defaultProfile } from './utils/salesCalculations';
import AuthScreen from './components/Auth/AuthScreen';
import BusinessProfile from './components/Onboarding/BusinessProfile';
import OutreachDashboard from './components/Dashboard/OutreachDashboard';
import NetworkingPlanner from './components/Networking/NetworkingPlanner';
import ProspectTracker from './components/Prospects/ProspectTracker';
import InsightsView from './components/Insights/InsightsView';
import BaselinesView from './components/Settings/BaselinesView';

function App() {
  const { user, loading, logout } = useAuth();
  const [profile, setProfile] = useLocalStorage('sales-pulse-profile', defaultProfile);
  const [activeTab, setActiveTab] = useState('metrics');

  const targets = useMemo(() => {
    return calculateTargets(profile);
  }, [profile]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--color-text-dim)', fontSize: '1rem' }}>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <div style={{ minHeight: '100vh', width: '100%' }}>
      <main className="app-main">
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          {user.email && (
            <span style={{ color: 'var(--color-text-dim)', fontSize: '0.85rem', overflowWrap: 'anywhere' }}>
              {user.email}
            </span>
          )}
          <button
            type="button"
            onClick={logout}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              color: 'var(--color-text)',
              border: '1px solid var(--color-border)',
              borderRadius: '10px',
              padding: '0.45rem 0.9rem',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Log out
          </button>
        </div>

        <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 className="text-gradient" style={{ fontSize: 'clamp(2.25rem, 10vw, 3.5rem)', marginBottom: '0.5rem', fontWeight: '900' }}>SalesPulse</h1>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '1.1rem', letterSpacing: '0.1rem', textTransform: 'uppercase' }}>Precision Outbound Strategy</p>
        </header>

        <nav style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('metrics')}
            className={activeTab === 'metrics' ? 'glow-button' : 'glow-button'}
            style={{
              background: activeTab === 'metrics' ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
              boxShadow: activeTab === 'metrics' ? '0 0 20px var(--color-primary-glow)' : 'none',
              border: '1px solid var(--color-border)'
            }}
          >
            Outreach Strategy
          </button>
          <button
            onClick={() => setActiveTab('networking')}
            className={activeTab === 'networking' ? 'glow-button' : 'glow-button'}
            style={{
              background: activeTab === 'networking' ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
              boxShadow: activeTab === 'networking' ? '0 0 20px var(--color-primary-glow)' : 'none',
              border: '1px solid var(--color-border)'
            }}
          >
            Networking & Weather
          </button>
          <button
            onClick={() => setActiveTab('prospects')}
            className="glow-button"
            style={{
              background: activeTab === 'prospects' ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
              boxShadow: activeTab === 'prospects' ? '0 0 20px var(--color-primary-glow)' : 'none',
              border: '1px solid var(--color-border)'
            }}
          >
            Prospects
          </button>
          <button
            onClick={() => setActiveTab('insights')}
            className="glow-button"
            style={{
              background: activeTab === 'insights' ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
              boxShadow: activeTab === 'insights' ? '0 0 20px var(--color-primary-glow)' : 'none',
              border: '1px solid var(--color-border)'
            }}
          >
            Insights
          </button>
          <button
            onClick={() => setActiveTab('baselines')}
            className="glow-button"
            style={{
              background: activeTab === 'baselines' ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
              boxShadow: activeTab === 'baselines' ? '0 0 20px var(--color-primary-glow)' : 'none',
              border: '1px solid var(--color-border)'
            }}
          >
            Baselines
          </button>
        </nav>

        {activeTab === 'metrics' && (
          <section style={{ display: 'flex', flexDirection: 'column', gap: '4rem', paddingBottom: '5rem' }}>
            <BusinessProfile profile={profile} setProfile={setProfile} />
            <OutreachDashboard targets={targets} profile={profile} setProfile={setProfile} />
          </section>
        )}

        {activeTab === 'networking' && (
          <section style={{ paddingBottom: '5rem' }}>
            <NetworkingPlanner />
          </section>
        )}

        {activeTab === 'prospects' && (
          <section style={{ paddingBottom: '5rem' }}>
            <ProspectTracker />
          </section>
        )}

        {activeTab === 'insights' && (
          <section style={{ paddingBottom: '5rem' }}>
            <InsightsView />
          </section>
        )}

        {activeTab === 'baselines' && (
          <section style={{ paddingBottom: '5rem' }}>
            <BaselinesView />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
