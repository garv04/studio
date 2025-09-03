import type { Transaction, Alert, Rule } from '@/types';

export const DUMMY_TRANSACTIONS: Transaction[] = [
  { id: 'TXN001', timestamp: '2023-10-29T10:00:00Z', user: 'UserA', asset: 'BTC', type: 'buy', amount: 0.5, price: 34000, status: 'completed' },
  { id: 'TXN002', timestamp: '2023-10-29T10:05:00Z', user: 'UserB', asset: 'ETH', type: 'sell', amount: 10, price: 1800, status: 'completed' },
  { id: 'TXN003', timestamp: '2023-10-29T10:10:00Z', user: 'UserA', asset: 'ETH', type: 'buy', amount: 5, price: 1801, status: 'completed' },
  { id: 'TXN004', timestamp: '2023-10-29T10:15:00Z', user: 'UserC', asset: 'BTC', type: 'sell', amount: 0.1, price: 34050, status: 'pending' },
  { id: 'TXN005', timestamp: '2023-10-29T10:20:00Z', user: 'UserD', asset: 'SOL', type: 'buy', amount: 100, price: 32, status: 'flagged' },
  { id: 'TXN006', timestamp: '2023-10-29T10:25:00Z', user: 'UserB', asset: 'BTC', type: 'buy', amount: 1.2, price: 34100, status: 'completed' },
  { id: 'TXN007', timestamp: '2023-10-29T10:30:00Z', user: 'UserE', asset: 'ADA', type: 'sell', amount: 5000, price: 0.29, status: 'completed' },
];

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
