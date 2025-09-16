// Static Mock Data Creation - Task: 1211368046662615
// Hardcoded data arrays that mirror the current dashboard structure

export const loadStatusData = {
  dailyClearance: [
    { name: 'JAX', value: 45, color: '#3B82F6' },
    { name: 'CFIL', value: 32, color: '#10B981' },
    { name: 'LOANIQ', value: 28, color: '#F59E0B' },
    { name: 'Strategy', value: 15, color: '#EF4444' },
    { name: 'FISERV', value: 22, color: '#8B5CF6' },
    { name: 'CBS', value: 18, color: '#06B6D4' }
  ],
  rollForward: [
    { name: 'JAX', value: 38, color: '#3B82F6' },
    { name: 'CFIL', value: 25, color: '#10B981' },
    { name: 'LOANIQ', value: 31, color: '#F59E0B' },
    { name: 'Strategy', value: 12, color: '#EF4444' },
    { name: 'FISERV', value: 19, color: '#8B5CF6' },
    { name: 'CBS', value: 21, color: '#06B6D4' }
  ]
};

export const completionData = [
  { source: 'ACAR', completed: 85, total: 100, color: '#10B981' },
  { source: 'CBS', completed: 72, total: 100, color: '#10B981' },
  { source: 'CFIL', completed: 91, total: 100, color: '#10B981' },
  { source: 'FISERV', completed: 68, total: 100, color: '#F59E0B' },
  { source: 'JAX', completed: 94, total: 100, color: '#10B981' },
  { source: 'LOANIQ', completed: 77, total: 100, color: '#10B981' },
  { source: 'Strategy', completed: 45, total: 100, color: '#EF4444' }
];

export const agingData = [
  { bucket: 'Current', count: 1250, percentage: 65, color: '#10B981' },
  { bucket: '30+ Days', count: 450, percentage: 23, color: '#F59E0B' },
  { bucket: '65+ Days', count: 225, percentage: 12, color: '#EF4444' }
];

export const clearanceData = {
  dailyBalance: {
    debits: 1250000,
    credits: 1180000,
    refundBalance: 45000,
    variance: -70000
  },
  accounts: [
    { name: 'Main Account', balance: 1250000, variance: -50000, status: 'warning' },
    { name: 'Secondary Account', balance: 1180000, variance: -20000, status: 'good' },
    { name: 'Refund Account', balance: 45000, variance: 0, status: 'good' }
  ]
};

export const agingDetails = {
  'Current': [
    { account: 'ACAR-001', amount: 25000, days: 5 },
    { account: 'CBS-002', amount: 15000, days: 12 },
    { account: 'CFIL-003', amount: 30000, days: 8 }
  ],
  '30+ Days': [
    { account: 'FISERV-004', amount: 45000, days: 35 },
    { account: 'JAX-005', amount: 22000, days: 42 },
    { account: 'LOANIQ-006', amount: 18000, days: 38 }
  ],
  '65+ Days': [
    { account: 'Strategy-007', amount: 75000, days: 78 },
    { account: 'CBS-008', amount: 32000, days: 85 },
    { account: 'ACAR-009', amount: 28000, days: 92 }
  ]
};
