/**
 * Sales Math Engine
 * Calculates the required outreach volume based on target profit and conversion rates.
 */

export const calculateTargets = (profile) => {
  const {
    monthlyProfitGoal = 0,
    avgProfitPerClient = 1,
    leadToMeetingRate = 0.1, // 10%
    meetingToCloseRate = 0.2, // 20%
    outreachMix = {
      email: 0.4,
      call: 0.3,
      text: 0.2,
      networking: 0.1
    }
  } = profile;

  // 1. How many new clients are needed?
  const clientsNeeded = Math.ceil(monthlyProfitGoal / avgProfitPerClient);

  // 2. How many meetings are needed to close those clients?
  const meetingsNeeded = Math.ceil(clientsNeeded / meetingToCloseRate);

  // 3. How many total outreach activities are needed to get those meetings?
  const totalOutreachNeeded = Math.ceil(meetingsNeeded / leadToMeetingRate);

  // 4. Breakdown by channel based on the mix
  const targets = {
    clients: clientsNeeded,
    meetings: meetingsNeeded,
    totalOutreach: totalOutreachNeeded,
    channels: {
      email: Math.ceil(totalOutreachNeeded * outreachMix.email),
      call: Math.ceil(totalOutreachNeeded * outreachMix.call),
      text: Math.ceil(totalOutreachNeeded * outreachMix.text),
      networking: Math.ceil((totalOutreachNeeded * outreachMix.networking) / 10) // Networking events are higher value, scaled differently
    }
  };

  return targets;
};

export const defaultProfile = {
  monthlyProfitGoal: 5000,
  avgProfitPerClient: 500,
  leadToMeetingRate: 0.05,
  meetingToCloseRate: 0.2,
  outreachMix: {
    email: 0.5,
    call: 0.3,
    text: 0.15,
    networking: 0.05
  }
};
