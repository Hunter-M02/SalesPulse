import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from '../firebase';
import { OUTCOME_CHANNEL_OPTIONS } from './prospectService';

function getBaselinesDocRef(uid) {
  return doc(db, 'users', uid, 'settings', 'baselines');
}

function normalizeWinRates(rawWinRates = {}) {
  const normalized = {};
  for (const channel of OUTCOME_CHANNEL_OPTIONS) {
    const value = rawWinRates[channel];
    normalized[channel] =
      typeof value === 'number' && Number.isFinite(value) ? value : null;
  }
  return normalized;
}

/**
 * Fetches the user's configured baseline win rates from users/{uid}/settings/baselines.
 */
export async function fetchBaselines(uid) {
  const snapshot = await getDoc(getBaselinesDocRef(uid));
  const data = snapshot.exists() ? snapshot.data() : {};
  return {
    winRates: normalizeWinRates(data.winRates),
    updatedAt: data.updatedAt || null,
  };
}

/**
 * Subscribes to live updates for the user's baseline settings document.
 */
export function subscribeBaselines(uid, onData, onError) {
  return onSnapshot(
    getBaselinesDocRef(uid),
    (snapshot) => {
      const data = snapshot.exists() ? snapshot.data() : {};
      onData({
        winRates: normalizeWinRates(data.winRates),
        updatedAt: data.updatedAt || null,
      });
    },
    onError,
  );
}

/**
 * Saves the user's historical channel win-rate baselines to users/{uid}/settings/baselines.
 */
export function saveBaselines(uid, winRates) {
  return setDoc(
    getBaselinesDocRef(uid),
    {
      winRates: normalizeWinRates(winRates),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

