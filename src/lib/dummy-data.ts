import type { Transaction, Alert, Rule } from '@/types';

export const DUMMY_TRANSACTIONS: Transaction[] = [];

export const DUMMY_ALERTS: Alert[] = [
  { id: 'ALT001', timestamp: '2023-10-29T10:21:00Z', transactionId: 'TXN005', severity: 'High', description: 'Unusually large trade volume for user.' },
  { id: 'ALT002', timestamp: '2023-10-29T09:45:00Z', transactionId: 'TXN000', severity: 'Medium', description: 'Transaction value exceeds user\'s average.' },
  { id: 'ALT003', timestamp: '2023-10-28T15:10:00Z', transactionId: 'TXN-Y7', severity: 'Low', description: 'Multiple trades in a short time frame.' },
];

export const DUMMY_RULES: Rule[] = [
  { id: 'RULE01', name: 'Large Trade Volume', description: 'Flags trades exceeding a certain volume in a single transaction.', severity: 'High', activityType: 'Volume', threshold: 100000 },
  { id: 'RULE02', name: 'Rapid Trading', description: 'Flags accounts making more than 10 trades within a 1-hour window.', severity: 'Medium', activityType: 'Frequency', threshold: 10 },
  { id: 'RULE03', name: 'Off-Hours Trading', description: 'Flags trades made outside of standard market hours (9 AM - 5 PM UTC).', severity: 'Low', activityType: 'Timing', threshold: 0 },
  { id: 'RULE04', name: 'Matched Trades', description: 'Identifies potential matched trades between related accounts.', severity: 'High', activityType: 'Pattern', threshold: 0 },
];
