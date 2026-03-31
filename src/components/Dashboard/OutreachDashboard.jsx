import React from 'react';

const OutreachDashboard = ({ targets, profile, setProfile }) => {
  const handleMixChange = (channel, value) => {
    const newVal = parseFloat(value) / 100;
    setProfile(prev => ({
      ...prev,
      outreachMix: {
        ...prev.outreachMix,
        [channel]: newVal
      }
    }));
  };

  const channels = [
    { id: 'email', name: 'Emails', color: '--color-primary' },
    { id: 'call', name: 'Calls', color: '--color-accent' },
    { id: 'text', name: 'Texts', color: '--color-secondary' },
    { id: 'networking', name: 'Networking Events', color: '#10b981' }
  ];

  return (
    <div style={{ marginTop: '2rem' }}>
      <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '2rem' }}>Your Monthly Outreach Plan</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--color-text-dim)' }}>New Clients Goal</div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800' }}>{targets.clients}</div>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--color-text-dim)' }}>Meetings Needed</div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800' }}>{targets.meetings}</div>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', border: '1px solid var(--color-primary)' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--color-primary)' }}>Total Outreach</div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800' }}>{targets.totalOutreach}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3>Target Breakdown</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
            {channels.map(ch => (
              <div key={ch.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>{ch.name}</span>
                  <span style={{ fontWeight: 'bold' }}>{targets.channels[ch.id]}</span>
                </div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ 
                    height: '100%', 
                    width: `${Math.min(100, (targets.channels[ch.id] / targets.totalOutreach) * 300)}%`, 
                    background: `var(${ch.color}, ${ch.color})`,
                    boxShadow: `0 0 10px var(${ch.color}, ${ch.color})`
                  }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3>Outreach Strategy Mix</h3>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Adjust the percentage weight of each channel.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {channels.map(ch => (
              <div key={ch.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.8rem' }}>
                  <label>{ch.name}</label>
                  <span>{Math.round(profile.outreachMix[ch.id] * 100)}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={profile.outreachMix[ch.id] * 100} 
                  onChange={(e) => handleMixChange(ch.id, e.target.value)}
                  style={{ width: '100%', accentColor: `var(${ch.color}, ${ch.color})` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutreachDashboard;
