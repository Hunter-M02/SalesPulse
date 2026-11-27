import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase';

export const SENIORITY_OPTIONS = [
  'Individual Contributor',
  'Manager',
  'Director',
  'VP',
  'C-Level',
];

export const FUNCTION_OPTIONS = [
  'Sales',
  'Marketing',
  'Engineering',
  'Product',
  'Operations',
  'Finance',
  'HR',
  'IT',
  'Executive',
  'Other',
];

export const INDUSTRY_OPTIONS = [
  'SaaS/Software',
  'Financial Services',
  'Healthcare',
  'Manufacturing',
  'Retail/E-commerce',
  'Real Estate',
  'Education',
  'Professional Services',
  'Media/Marketing',
  'Hospitality',
  'Construction',
  'Other',
];

export const COMPANY_SIZE_OPTIONS = [
  '1-10',
  '11-50',
  '51-200',
  '201-500',
  '501-1000',
  '1000+',
];

export const OUTCOME_CHANNEL_OPTIONS = [
  'Email',
  'Phone Call',
  'LinkedIn',
  'Text',
];

export const OUTCOME_RESULT_OPTIONS = [
  'No Response',
  'Replied',
  'Meeting Booked',
  'Closed Won',
];

/**
 * Formats a Firestore Timestamp or Date into a short local date/time string.
 */
export function formatFirestoreTimestamp(timestamp) {
  if (!timestamp) return 'Just now';
  const date = typeof timestamp.toDate === 'function' ? timestamp.toDate() : new Date(timestamp);
  if (Number.isNaN(date.getTime())) return 'Just now';
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function subscribeOrderedCollection(collectionRef, onData, onError) {
  const q = query(collectionRef, orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data({ serverTimestamps: 'estimate' }),
      }));
      onData(items);
    },
    onError,
  );
}

/**
 * Saves a new prospect document under users/{uid}/prospects.
 */
export function addProspect(uid, { jobTitle, seniority, department, industry, companySize }) {
  return addDoc(collection(db, 'users', uid, 'prospects'), {
    jobTitle: jobTitle.trim(),
    seniority,
    department,
    industry,
    companySize,
    createdAt: serverTimestamp(),
  });
}

/**
 * Subscribes to real-time updates for a user's saved prospects.
 */
export function subscribeProspects(uid, onData, onError) {
  return subscribeOrderedCollection(
    collection(db, 'users', uid, 'prospects'),
    onData,
    onError,
  );
}

/**
 * Logs an outreach outcome under users/{uid}/prospects/{prospectId}/outcomes.
 */
export function addProspectOutcome(uid, prospectId, { channel, result }) {
  return addDoc(collection(db, 'users', uid, 'prospects', prospectId, 'outcomes'), {
    channel,
    result,
    createdAt: serverTimestamp(),
  });
}

/**
 * Subscribes to real-time updates for a prospect's outreach outcomes.
 */
export function subscribeProspectOutcomes(uid, prospectId, onData, onError) {
  return subscribeOrderedCollection(
    collection(db, 'users', uid, 'prospects', prospectId, 'outcomes'),
    onData,
    onError,
  );
}

