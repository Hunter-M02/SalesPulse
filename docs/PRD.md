# Product Requirements Document (PRD): SalesPulse Outreach Planner

## 1. Executive Summary
**SalesPulse** is a React-based application designed to help small to medium businesses (SMBs) and individual sales professionals reverse-engineer their success. By inputting their monthly profit goals and current conversion rates, the application calculates exactly how many outreach activities (emails, calls, texts, and networking events) are required to hit their targets. It also provides contextual value via weather integration to optimize networking event planning.

---

## 2. Goals & Objectives
- **Reverse-Engineer Revenue**: Allow users to start with a profit goal and calculate the necessary activity volume.
- **Activity Tracking**: Provide clear monthly targets for Emails, Texts, Calls, and Networking Events.
- **Contextual Planning**: Help users prepare for in-person networking events with integrated weather forecasts.
- **Actionable Insights**: Convert vague sales goals into daily/weekly/monthly quotas.

---

## 3. Target Audience
- Sales teams in SMBs.
- Freelancers and Independent Contractors.
- Business Development Managers.
- Entrepreneurs looking to scale their outbound operations.

---

## 4. Key Features

### 4.1. Goal & Metric Calculator (Core Engine)
- **Revenue Inputs**:
    - Target Monthly Profit ($).
    - Average Profit per Client ($).
    - Monthly Operating Costs (optional, to calculate Gross vs. Net).
- **Conversion Rate Inputs**:
    - Lead-to-Meeting conversion rate (%).
    - Meeting-to-Close conversion rate (%).
    - Channel Effectiveness (Weighting for Emails vs. Calls vs. Texts).
- **Output Targets**:
    - Number of New Clients required.
    - Total Outreach volume required.
    - Breakdown by channel: Calls, Emails, Texts, Networking Events.

### 4.2. Outreach Strategy Planner
- Interactive dashboard showing "Target vs. Actual" (Phase 2).
- Recommended outreach cadence based on industry benchmarks.
- Custom sliders to adjust the mix of outreach (e.g., "I prefer calls over emails").

### 4.3. Networking Event & Weather Integration
- List of upcoming networking events.
- **Weather API Integration**: Fetch real-time and forecasted weather for the location of scheduled networking events.
- **Tactical Advice**: Provide tips based on weather (e.g., "Rain expected: confirm venue is indoors," "Heatwave: ensure hydration/lighter attire").

### 4.4. Monthly Performance Dashboard
- Visual representation of the "Gap" between current performance and the profit goal.
- Progress bars for each outreach channel.

---

## 5. Technical Stack
- **Frontend**: React (Vite-based for performance).
- **Styling**: Vanilla CSS with a focus on Glassmorphism and Premium Aesthetics.
- **State Management**: React Context or Hooks (for local goal calculations).
- **Storage**: `localStorage` for persisting user business profiles and conversion rates (MVP).
- **External APIs**: 
    - Open-Meteo API (for weather data).
    - (Optional) Geocoding API for event locations.

---

## 6. User Stories
1. **As a founder**, I want to know how many calls I need to make daily to hit $10k profit this month.
2. **As a sales rep**, I want to see if the networking event tonight will be rained out so I can adjust my travel plans.
3. **As a user**, I want my conversion rates to be saved so I don't have to re-enter them every time I open the app.
4. **As a manager**, I want to see how many new clients we need to acquire to cover our overhead.

---

## 7. UI/UX Requirements
- **Aesthetic**: Premium, dark-mode-first design with high-contrast accents (e.g., Electric Blue or Neon Purple).
- **Responsiveness**: Fully mobile-responsive for sales reps on the go.
- **Interactivity**: Use smooth transitions and micro-animations when goals are updated.
- **Simplicity**: Single-page application (SPA) feel with logical tab-based navigation.

---

## 8. Success Metrics
- **Accuracy**: Users report that the calculated targets align with their historical data.
- **Engagement**: Users check the weather/event feature at least once a week.
- **Retention**: Users return monthly to update their profit goals and track performance.
