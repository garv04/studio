export type Transaction = {
  id: string;
  timestamp: string;
  user: string;
  asset: string;
  type: 'buy' | 'sell';
  amount: number;
  price: number;
  status: 'completed' | 'pending' | 'flagged';
  severity?: 'Low' | 'Medium' | 'High';
};

export type Alert = {
  id: string;
  timestamp: string;
  transactionId: string;
  severity: 'Low' | 'Medium' | 'High';
  description: string;
};

export type Rule = {
  id: string;
  name: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High';
  activityType: string;
  threshold: number;
};

export type UserKycStatus = 'verified' | 'pending_kyc' | 'expired';

export type RejectedOrder = {
  referenceId: string;
  timestamp: string;
  user: string;
  reason: string;
  details: {
    asset: string;
    type: 'buy' | 'sell';
    amount: number;
    price: number;
  };
};
