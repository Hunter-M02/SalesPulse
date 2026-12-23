import React, { useState, useEffect } from 'react';
import { fetchWeather, CITIES, celsiusToFahrenheit, getTacticalAdvice } from '../../services/weatherService';

const NetworkingPlanner = () => {
  const [events, setEvents] = useState([]);
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadWeather() {
      setLoading(true);
      const data = await fetchWeather(selectedCity.lat, selectedCity.lon);
      setWeatherData(data);
      setLoading(false);
    }
    loadWeather();
  }, [selectedCity]);

  const addEvent = (e) => {
    e.preventDefault();
    const eventName = e.target.eventName.value;
    const eventDate = e.target.eventDate.value;
    if (!eventName || !eventDate) return;

    setEvents([...events, { id: Date.now(), name: eventName, date: eventDate, city: selectedCity.name, advice: getTacticalAdvice(weatherData) }]);
    e.target.reset();
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))', gap: '2rem' }}>
      <div className="glass-card app-card">
        <h3>Planning Networking Events</h3>
        <form onSubmit={addEvent} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Event Name</label>
            <input name="eventName" className="input-field" placeholder="e.g. Tech Mixer 2026" required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Location</label>
              <select 
                value={selectedCity.name} 
                onChange={(e) => setSelectedCity(CITIES.find(c => c.name === e.target.value))} 
                className="input-field"
                style={{ appearance: 'none' }}
              >
                {CITIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Date</label>
              <input type="date" name="eventDate" className="input-field" required />
            </div>
          </div>
          
          <button type="submit" className="glow-button" style={{ marginTop: '1rem' }}>Add Event</button>
        </form>

        {weatherData && !loading && (
          <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--color-primary)', fontWeight: 'bold', marginBottom: '0.5rem' }}>Current Forecast for {selectedCity.name}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{celsiusToFahrenheit(weatherData.daily.temperature_2m_max[0])}°F / {celsiusToFahrenheit(weatherData.daily.temperature_2m_min[0])}°F</div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-dim)' }}>Precip. Chance</span>
                <div style={{ fontWeight: 'bold' }}>{weatherData.daily.precipitation_probability_max[0]}%</div>
              </div>
            </div>
            <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(139, 92, 246, 0.1)', borderLeft: '3px solid var(--color-primary)', fontSize: '0.85rem' }}>
               {getTacticalAdvice(weatherData)}
            </div>
          </div>
        )}
      </div>

      <div className="glass-card app-card">
         <h3>Upcoming Events</h3>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            {events.length === 0 ? (
               <p style={{ color: 'var(--color-text-dim)', textAlign: 'center', marginTop: '2rem' }}>No events added yet.</p>
            ) : (
               events.map(ev => (
                  <div key={ev.id} style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: 'bold' }}>{ev.name}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--color-text-dim)' }}>{ev.date}</span>
                     </div>
                     <div style={{ fontSize: '0.85rem', color: 'var(--color-accent)', marginBottom: '0.5rem' }}>{ev.city}</div>
                     <div style={{ fontSize: '0.8rem', borderTop: '1px solid var(--color-border)', paddingTop: '0.5rem', color: 'var(--color-text-dim)' }}>
                        {ev.advice}
                     </div>
                  </div>
               ))
            )}
         </div>
      </div>
    </div>
  );
};

export default NetworkingPlanner;
