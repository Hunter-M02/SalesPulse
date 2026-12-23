import React from 'react';

const BusinessProfile = ({ profile, setProfile }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  return (
    <div className="glass-card app-card" style={{ width: '100%', maxWidth: '500px', margin: '2rem auto' }}>
      <h2 className="text-gradient">Business Profile</h2>
      <p style={{ color: 'var(--color-text-dim)', marginBottom: '1.5rem' }}> Set your goals and conversion rates to generate your outreach strategy.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Monthly Profit Goal ($)</label>
          <input 
            type="number" 
            name="monthlyProfitGoal" 
            value={profile.monthlyProfitGoal} 
            onChange={handleChange}
            className="input-field"
            placeholder="e.g. 5000"
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Avg. Profit per Client ($)</label>
          <input 
            type="number" 
            name="avgProfitPerClient" 
            value={profile.avgProfitPerClient} 
            onChange={handleChange}
            className="input-field"
            placeholder="e.g. 500"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem' }}>Lead &rarr; Meeting (%)</label>
            <input 
              type="number" 
              name="leadToMeetingRate" 
              value={profile.leadToMeetingRate * 100} 
              onChange={(e) => setProfile(p => ({ ...p, leadToMeetingRate: (parseFloat(e.target.value) / 100) || 0 }))}
              className="input-field"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem' }}>Meeting &rarr; Close (%)</label>
            <input 
              type="number" 
              name="meetingToCloseRate" 
              value={profile.meetingToCloseRate * 100} 
              onChange={(e) => setProfile(p => ({ ...p, meetingToCloseRate: (parseFloat(e.target.value) / 100) || 0 }))}
              className="input-field"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessProfile;
