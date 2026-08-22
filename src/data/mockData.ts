// Mock investigation data layer.
// All data is SIMULATED / DEMO data — no real PII.

export type EntityType =
  | 'person'
  | 'phone'
  | 'device'
  | 'ip'
  | 'bank'
  | 'social';

export type Severity = 'HIGH' | 'MEDIUM' | 'LOW';

export interface Entity {
  id: string;
  type: EntityType;
  label: string;
  sublabel?: string;
  risk: 'critical' | 'high' | 'medium' | 'low' | 'none';
  meta: Record<string, string>;
}

export interface GraphNode {
  id: string;
  type: EntityType;
  label: string;
  x: number;
  y: number;
  risk: Entity['risk'];
}

export interface GraphEdge {
  from: string;
  to: string;
  kind: 'owns' | 'uses' | 'calls' | 'transacts' | 'posts' | 'located' | 'linked';
  label?: string;
}

export interface TimelineEvent {
  id: string;
  time: string; // ISO
  type: 'call' | 'transaction' | 'ip' | 'location' | 'social';
  title: string;
  detail: string;
  entityId: string;
  caseId: string;
}

export interface Alert {
  id: string;
  severity: Severity;
  type: string;
  timestamp: string;
  entities: string[];
  reason: string;
  status: 'new' | 'reviewing' | 'actioned' | 'false-positive';
  caseId: string;
}

export interface BankTxn {
  id: string;
  time: string;
  fromAccount: string;
  toAccount: string;
  amount: number;
  direction: 'in' | 'out';
  channel: string;
  location: string;
  flagged: boolean;
}

export interface CallRecord {
  id: string;
  time: string;
  from: string;
  to: string;
  duration: number; // seconds
  type: 'voice' | 'sms' | 'data';
  cellTower: string;
  flagged: boolean;
}

export interface SocialPost {
  id: string;
  time: string;
  handle: string;
  platform: string;
  content: string;
  location: string;
  flagged: boolean;
}

export interface LocationPoint {
  id: string;
  entityId: string;
  label: string;
  lat: number;
  lng: number;
  time: string;
  source: 'cell' | 'ip' | 'txn' | 'social';
  accuracy: number; // meters
}

export interface CaseRecord {
  id: string;
  name: string;
  status: 'active' | 'pending' | 'closed' | 'archived';
  investigator: string;
  created: string;
  entities: number;
  alerts: number;
  lastActivity: string;
  priority: Severity;
  summary: string;
}

export const ENTITIES: Entity[] = [
  {
    id: 'p1',
    type: 'person',
    label: 'Rohan Mehta',
    sublabel: 'Primary suspect',
    risk: 'critical',
    meta: {
      Aliases: 'R. Mehta, "rohanm"',
      'Date of birth': '1991-04-12',
      'Known locations': 'Mumbai, Pune',
      'Related cases': 'CASE-0241, CASE-0198',
    },
  },
  {
    id: 'p2',
    type: 'person',
    label: 'Ananya Sharma',
    sublabel: 'Associate',
    risk: 'high',
    meta: {
      Aliases: '"ana_sh"',
      'Known locations': 'Mumbai',
      'Related cases': 'CASE-0241',
    },
  },
  {
    id: 'p3',
    type: 'person',
    label: 'Vikram Nair',
    sublabel: 'Person of interest',
    risk: 'medium',
    meta: {
      Aliases: 'V. Nair',
      'Known locations': 'Delhi',
      'Related cases': 'CASE-0241, CASE-0312',
    },
  },
  {
    id: 'ph1',
    type: 'phone',
    label: '+91 98200 41187',
    sublabel: 'Primary handset',
    risk: 'critical',
    meta: {
      Carrier: 'Airtel',
      IMEI: '356938035643809',
      IMSI: '404931012345678',
      'First seen': '2025-11-02',
    },
  },
  {
    id: 'ph2',
    type: 'phone',
    label: '+91 90040 11290',
    sublabel: 'Secondary',
    risk: 'high',
    meta: { Carrier: 'Jio', IMEI: '490154203237518', IMSI: '405740123456789' },
  },
  {
    id: 'ph3',
    type: 'phone',
    label: '+91 99876 54321',
    sublabel: 'Associate',
    risk: 'medium',
    meta: { Carrier: 'Vi', IMEI: '352099001761481', IMSI: '404750987654321' },
  },
  {
    id: 'd1',
    type: 'device',
    label: 'IMEI 356938035643809',
    sublabel: 'Samsung Galaxy S22',
    risk: 'high',
    meta: { Model: 'SM-S901E', 'OS version': 'Android 14', 'Swap history': '2 SIMs' },
  },
  {
    id: 'd2',
    type: 'device',
    label: 'IMEI 490154203237518',
    sublabel: 'Redmi Note 12',
    risk: 'medium',
    meta: { Model: '22101316I', 'OS version': 'Android 13' },
  },
  {
    id: 'ip1',
    type: 'ip',
    label: '103.21.58.42',
    sublabel: 'Mumbai ISP',
    risk: 'high',
    meta: { ISP: 'Jio Fiber', ASN: 'AS55836', City: 'Mumbai' },
  },
  {
    id: 'ip2',
    type: 'ip',
    label: '45.118.90.7',
    sublabel: 'VPN exit',
    risk: 'critical',
    meta: { ISP: 'PrivateVPN SG', ASN: 'AS9009', City: 'Singapore' },
  },
  {
    id: 'ip3',
    type: 'ip',
    label: '157.32.11.88',
    sublabel: 'Pune ISP',
    risk: 'low',
    meta: { ISP: 'Airtel Broadband', ASN: 'AS24560', City: 'Pune' },
  },
  {
    id: 'b1',
    type: 'bank',
    label: 'HDFC •••• 4421',
    sublabel: 'Savings',
    risk: 'critical',
    meta: { Bank: 'HDFC Bank', Type: 'Savings', Branch: 'Mumbai-Andheri' },
  },
  {
    id: 'b2',
    type: 'bank',
    label: 'ICICI •••• 7788',
    sublabel: 'Current',
    risk: 'high',
    meta: { Bank: 'ICICI', Type: 'Current', Branch: 'Pune-Kothrud' },
  },
  {
    id: 'b3',
    type: 'bank',
    label: 'Paytm •••• 1190',
    sublabel: 'Wallet',
    risk: 'medium',
    meta: { Provider: 'Paytm Payments Bank', Type: 'Wallet' },
  },
  {
    id: 's1',
    type: 'social',
    label: '@rohanm',
    sublabel: 'Instagram',
    risk: 'medium',
    meta: { Platform: 'Instagram', Followers: '1,204', 'Verified': 'No' },
  },
  {
    id: 's2',
    type: 'social',
    label: '@ana_sh',
    sublabel: 'X / Twitter',
    risk: 'medium',
    meta: { Platform: 'X', Followers: '8,910', 'Verified': 'Yes' },
  },
  {
    id: 's3',
    type: 'social',
    label: '@v.nair_trades',
    sublabel: 'Telegram',
    risk: 'high',
    meta: { Platform: 'Telegram', Channel: 'private — 312 members' },
  },
];

export const GRAPH_NODES: GraphNode[] = [
  { id: 'p1', type: 'person', label: 'Rohan Mehta', x: 50, y: 30, risk: 'critical' },
  { id: 'p2', type: 'person', label: 'Ananya Sharma', x: 24, y: 60, risk: 'high' },
  { id: 'p3', type: 'person', label: 'Vikram Nair', x: 78, y: 58, risk: 'medium' },
  { id: 'ph1', type: 'phone', label: '+91 98200 41187', x: 50, y: 52, risk: 'critical' },
  { id: 'ph2', type: 'phone', label: '+91 90040 11290', x: 70, y: 40, risk: 'high' },
  { id: 'ph3', type: 'phone', label: '+91 99876 54321', x: 30, y: 44, risk: 'medium' },
  { id: 'd1', type: 'device', label: 'IMEI 356938…', x: 60, y: 70, risk: 'high' },
  { id: 'd2', type: 'device', label: 'IMEI 490154…', x: 82, y: 30, risk: 'medium' },
  { id: 'ip1', type: 'ip', label: '103.21.58.42', x: 42, y: 82, risk: 'high' },
  { id: 'ip2', type: 'ip', label: '45.118.90.7', x: 66, y: 84, risk: 'critical' },
  { id: 'b1', type: 'bank', label: 'HDFC •••• 4421', x: 18, y: 28, risk: 'critical' },
  { id: 'b2', type: 'bank', label: 'ICICI •••• 7788', x: 36, y: 18, risk: 'high' },
  { id: 'b3', type: 'bank', label: 'Paytm •••• 1190', x: 88, y: 76, risk: 'medium' },
  { id: 's1', type: 'social', label: '@rohanm', x: 56, y: 12, risk: 'medium' },
  { id: 's2', type: 'social', label: '@ana_sh', x: 14, y: 78, risk: 'medium' },
  { id: 's3', type: 'social', label: '@v.nair_trades', x: 92, y: 48, risk: 'high' },
];

export const GRAPH_EDGES: GraphEdge[] = [
  { from: 'p1', to: 'ph1', kind: 'owns', label: 'primary' },
  { from: 'p1', to: 'ph2', kind: 'owns' },
  { from: 'p1', to: 'd1', kind: 'uses' },
  { from: 'p1', to: 'b1', kind: 'owns' },
  { from: 'p1', to: 'b2', kind: 'linked' },
  { from: 'p1', to: 's1', kind: 'owns' },
  { from: 'p1', to: 'p2', kind: 'linked', label: 'frequent contact' },
  { from: 'p1', to: 'p3', kind: 'transacts', label: '₹4.8L transferred' },
  { from: 'ph1', to: 'd1', kind: 'uses' },
  { from: 'ph1', to: 'ip1', kind: 'located' },
  { from: 'ph2', to: 'd2', kind: 'uses' },
  { from: 'ph2', to: 'ip2', kind: 'located' },
  { from: 'ip1', to: 'b1', kind: 'linked', label: 'login session' },
  { from: 'ip2', to: 'b1', kind: 'linked', label: 'suspicious login' },
  { from: 'p2', to: 'ph3', kind: 'owns' },
  { from: 'p2', to: 's2', kind: 'owns' },
  { from: 'p2', to: 'b3', kind: 'linked' },
  { from: 'p3', to: 's3', kind: 'owns' },
  { from: 'p3', to: 'b2', kind: 'linked' },
  { from: 'p3', to: 'ph3', kind: 'calls' },
  { from: 's1', to: 's2', kind: 'linked', label: 'DMs' },
];

export const TIMELINE: TimelineEvent[] = [
  { id: 't1', time: '2026-08-17T10:02:00', type: 'call', title: 'Outgoing call to Ananya Sharma', detail: 'Duration 4m 12s · Cell tower Mumbai-Andheri (LAC 2401, CID 8821)', entityId: 'ph1', caseId: 'CASE-0241' },
  { id: 't2', time: '2026-08-17T10:17:00', type: 'ip', title: 'IP session established', detail: '103.21.58.42 · Jio Fiber Mumbai · Banking portal login', entityId: 'ip1', caseId: 'CASE-0241' },
  { id: 't3', time: '2026-08-17T10:25:00', type: 'transaction', title: 'Outward transfer ₹4,80,000', detail: 'HDFC •••• 4421 → ICICI •••• 7788 · NEFT · flagged', entityId: 'b1', caseId: 'CASE-0241' },
  { id: 't4', time: '2026-08-17T10:31:00', type: 'social', title: 'Instagram post by @rohanm', detail: '"New venture dropping soon 🚀" · geo-tagged Mumbai', entityId: 's1', caseId: 'CASE-0241' },
  { id: 't5', time: '2026-08-17T11:05:00', type: 'location', title: 'Location change detected', detail: 'Device moved Andheri → Bandra (8.2 km) · 356938…IMEI', entityId: 'd1', caseId: 'CASE-0241' },
  { id: 't6', time: '2026-08-17T11:42:00', type: 'transaction', title: 'Cash withdrawal ₹50,000', detail: 'ICICI •••• 7788 · ATM Pune-Kothrud · flagged', entityId: 'b2', caseId: 'CASE-0241' },
  { id: 't7', time: '2026-08-17T12:10:00', type: 'ip', title: 'VPN exit node detected', detail: '45.118.90.7 · Singapore · session 18m · accessed crypto exchange', entityId: 'ip2', caseId: 'CASE-0241' },
  { id: 't8', time: '2026-08-17T12:38:00', type: 'call', title: 'Incoming call from Vikram Nair', detail: 'Duration 2m 48s · flagged: unusual frequency', entityId: 'ph3', caseId: 'CASE-0241' },
  { id: 't9', time: '2026-08-17T13:04:00', type: 'social', title: 'Telegram channel post by @v.nair_trades', detail: '"Settlement done. Clearing ledger tonight." · flagged', entityId: 's3', caseId: 'CASE-0241' },
  { id: 't10', time: '2026-08-17T13:22:00', type: 'transaction', title: 'Wallet top-up ₹1,20,000', detail: 'Paytm •••• 1190 · UPI · linked to @ana_sh handle', entityId: 'b3', caseId: 'CASE-0241' },
  { id: 't11', time: '2026-08-17T14:00:00', type: 'location', title: 'Location overlap with Ananya Sharma', detail: 'Both devices at Bandra-Kurla Complex between 13:40–14:05', entityId: 'd1', caseId: 'CASE-0241' },
  { id: 't12', time: '2026-08-17T14:35:00', type: 'ip', title: 'Repeated banking login', detail: '103.21.58.42 · 3 sessions in 40m · MFA bypass attempt', entityId: 'ip1', caseId: 'CASE-0241' },
];

export const ALERTS: Alert[] = [
  {
    id: 'ALR-1042',
    severity: 'HIGH',
    type: 'Rapid fund transfer after communication',
    timestamp: '2026-08-17T10:25:00',
    entities: ['ph1', 'b1', 'b2'],
    reason:
      'A ₹4,80,000 NEFT transfer from HDFC •••• 4421 to ICICI •••• 7788 occurred 23 minutes after a 4-minute call to a known associate. The amount is 9.6× the 30-day average for this account and exceeds the account’s historical max.',
    status: 'new',
    caseId: 'CASE-0241',
  },
  {
    id: 'ALR-1041',
    severity: 'HIGH',
    type: 'VPN exit-node banking access',
    timestamp: '2026-08-17T12:10:00',
    entities: ['ip2', 'b1'],
    reason:
      'Banking portal was accessed from a Singapore VPN exit node (45.118.90.7) 15 minutes after a large withdrawal. The source ASN has a 94% abuse-confidence score across threat feeds.',
    status: 'reviewing',
    caseId: 'CASE-0241',
  },
  {
    id: 'ALR-1040',
    severity: 'MEDIUM',
    type: 'Coordinated social activity',
    timestamp: '2026-08-17T13:04:00',
    entities: ['s1', 's3', 's2'],
    reason:
      'Three linked handles posted within a 33-minute window using consistent phrasing ("settlement", "clearing ledger"). Cross-handle posting cadence is 4.2σ above baseline.',
    status: 'new',
    caseId: 'CASE-0241',
  },
  {
    id: 'ALR-1039',
    severity: 'MEDIUM',
    type: 'Unusual calling frequency',
    timestamp: '2026-08-17T12:38:00',
    entities: ['ph1', 'ph3'],
    reason:
      '7 calls between +91 98200 41187 and +91 99876 54321 in 90 minutes — 11× the pair’s 30-day median. Calls clustered around the time of the flagged transfer.',
    status: 'actioned',
    caseId: 'CASE-0241',
  },
  {
    id: 'ALR-1038',
    severity: 'LOW',
    type: 'SIM swap pattern',
    timestamp: '2026-08-16T22:14:00',
    entities: ['ph1', 'd1'],
    reason:
      'IMEI 356938… registered 2 distinct IMSIs within 48h. Consistent with a SIM-swap or dual-SIM rotation used to intercept OTPs.',
    status: 'reviewing',
    caseId: 'CASE-0241',
  },
  {
    id: 'ALR-1037',
    severity: 'HIGH',
    type: 'Location overlap between POIs',
    timestamp: '2026-08-17T14:00:00',
    entities: ['d1', 'ph3'],
    reason:
      'Rohan Mehta’s device and Ananya Sharma’s handset co-located at Bandra-Kurla Complex for 25 minutes, 18 minutes after the flagged transfer. Previously no co-location in 60 days.',
    status: 'new',
    caseId: 'CASE-0241',
  },
  {
    id: 'ALR-1036',
    severity: 'MEDIUM',
    type: 'Wallet top-up from flagged account',
    timestamp: '2026-08-17T13:22:00',
    entities: ['b3', 'b1', 's2'],
    reason:
      'Paytm wallet •••• 1190 topped up ₹1,20,000 via UPI from HDFC •••• 4421. Wallet is linked to @ana_sh social handle. Layering pattern: bank → wallet → social-linked merchant.',
    status: 'new',
    caseId: 'CASE-0241',
  },
];

export const TRANSACTIONS: BankTxn[] = [
  { id: 'tx1', time: '2026-08-17T10:25:00', fromAccount: 'HDFC •••• 4421', toAccount: 'ICICI •••• 7788', amount: 480000, direction: 'out', channel: 'NEFT', location: 'Mumbai', flagged: true },
  { id: 'tx2', time: '2026-08-17T11:42:00', fromAccount: 'ICICI •••• 7788', toAccount: 'ATM-PUNE-KOTHRUD', amount: 50000, direction: 'out', channel: 'ATM', location: 'Pune', flagged: true },
  { id: 'tx3', time: '2026-08-17T13:22:00', fromAccount: 'HDFC •••• 4421', toAccount: 'Paytm •••• 1190', amount: 120000, direction: 'out', channel: 'UPI', location: 'Mumbai', flagged: true },
  { id: 'tx4', time: '2026-08-16T20:10:00', fromAccount: 'UNKNOWN', toAccount: 'HDFC •••• 4421', amount: 650000, direction: 'in', channel: 'RTGS', location: 'Delhi', flagged: true },
  { id: 'tx5', time: '2026-08-16T17:45:00', fromAccount: 'HDFC •••• 4421', toAccount: 'ICICI •••• 7788', amount: 95000, direction: 'out', channel: 'IMPS', location: 'Mumbai', flagged: false },
  { id: 'tx6', time: '2026-08-15T09:30:00', fromAccount: 'ICICI •••• 7788', toAccount: 'MERCHANT-8821', amount: 14000, direction: 'out', channel: 'UPI', location: 'Pune', flagged: false },
  { id: 'tx7', time: '2026-08-14T22:05:00', fromAccount: 'Paytm •••• 1190', toAccount: 'MERCHANT-4410', amount: 78000, direction: 'out', channel: 'WALLET', location: 'Mumbai', flagged: true },
];

export const CALLS: CallRecord[] = [
  { id: 'c1', time: '2026-08-17T10:02:00', from: '+91 98200 41187', to: '+91 99876 54321', duration: 252, type: 'voice', cellTower: 'Mumbai-Andheri', flagged: false },
  { id: 'c2', time: '2026-08-17T12:38:00', from: '+91 99876 54321', to: '+91 98200 41187', duration: 168, type: 'voice', cellTower: 'Mumbai-Bandra', flagged: true },
  { id: 'c3', time: '2026-08-17T12:10:00', from: '+91 98200 41187', to: '+91 90040 11290', duration: 94, type: 'voice', cellTower: 'Mumbai-Bandra', flagged: true },
  { id: 'c4', time: '2026-08-17T09:15:00', from: '+91 98200 41187', to: '+91 99876 54321', duration: 38, type: 'sms', cellTower: 'Mumbai-Andheri', flagged: false },
  { id: 'c5', time: '2026-08-16T23:48:00', from: '+91 90040 11290', to: '+91 98200 41187', duration: 410, type: 'voice', cellTower: 'Pune-Kothrud', flagged: true },
  { id: 'c6', time: '2026-08-16T18:22:00', from: '+91 98200 41187', to: 'UNKNOWN', duration: 0, type: 'data', cellTower: 'Mumbai-Andheri', flagged: false },
];

export const SOCIAL: SocialPost[] = [
  { id: 'so1', time: '2026-08-17T10:31:00', handle: '@rohanm', platform: 'Instagram', content: 'New venture dropping soon 🚀', location: 'Mumbai', flagged: false },
  { id: 'so2', time: '2026-08-17T13:04:00', handle: '@v.nair_trades', platform: 'Telegram', content: 'Settlement done. Clearing ledger tonight.', location: 'Delhi', flagged: true },
  { id: 'so3', time: '2026-08-17T12:50:00', handle: '@ana_sh', platform: 'X', content: 'Big week ahead. 🤝', location: 'Mumbai', flagged: true },
  { id: 'so4', time: '2026-08-16T21:10:00', handle: '@rohanm', platform: 'Instagram', content: 'Late night grind.', location: 'Mumbai', flagged: false },
  { id: 'so5', time: '2026-08-16T19:30:00', handle: '@v.nair_trades', platform: 'Telegram', content: 'Coordinates with R. Moving to phase 2.', location: 'Delhi', flagged: true },
];

export const LOCATIONS: LocationPoint[] = [
  { id: 'l1', entityId: 'd1', label: 'Andheri cell tower', lat: 19.1197, lng: 72.8468, time: '2026-08-17T10:02:00', source: 'cell', accuracy: 350 },
  { id: 'l2', entityId: 'd1', label: 'Bandra Kurla Complex', lat: 19.0659, lng: 72.8671, time: '2026-08-17T11:05:00', source: 'cell', accuracy: 280 },
  { id: 'l3', entityId: 'ip1', label: 'Jio Fiber Mumbai', lat: 19.0760, lng: 72.8777, time: '2026-08-17T10:17:00', source: 'ip', accuracy: 5000 },
  { id: 'l4', entityId: 'ip2', label: 'VPN exit — Singapore', lat: 1.3521, lng: 103.8198, time: '2026-08-17T12:10:00', source: 'ip', accuracy: 20000 },
  { id: 'l5', entityId: 'b2', label: 'ATM Pune Kothrud', lat: 18.5074, lng: 73.8077, time: '2026-08-17T11:42:00', source: 'txn', accuracy: 50 },
  { id: 'l6', entityId: 'ph3', label: 'Ananya — Bandra Kurla', lat: 19.0665, lng: 72.8680, time: '2026-08-17T13:55:00', source: 'cell', accuracy: 300 },
  { id: 'l7', entityId: 's2', label: '@ana_sh geo-tag', lat: 19.0720, lng: 72.8820, time: '2026-08-17T12:50:00', source: 'social', accuracy: 1500 },
  { id: 'l8', entityId: 'd1', label: 'Andheri (return)', lat: 19.1197, lng: 72.8468, time: '2026-08-17T15:20:00', source: 'cell', accuracy: 350 },
];

export const CASES: CaseRecord[] = [
  { id: 'CASE-0241', name: 'Cyber Fraud Investigation', status: 'active', investigator: 'Insp. K. Rao', created: '2026-08-10', entities: 16, alerts: 7, lastActivity: '2 min ago', priority: 'HIGH', summary: 'Cross-domain fraud ring laundering proceeds through layered bank transfers, wallet top-ups and a VPN-masked crypto on-ramp.' },
  { id: 'CASE-0198', name: 'SIM-swap Syndicate', status: 'active', investigator: 'Insp. K. Rao', created: '2026-07-22', entities: 9, alerts: 4, lastActivity: '3 h ago', priority: 'HIGH', summary: 'Coordinated SIM swaps used to intercept OTPs and drain savings accounts across three carriers.' },
  { id: 'CASE-0312', name: 'Social-pump Crypto Scheme', status: 'pending', investigator: 'Sgt. M. Iyer', created: '2026-08-01', entities: 12, alerts: 3, lastActivity: '1 d ago', priority: 'MEDIUM', summary: 'Telegram channels coordinating pump-and-dump of low-cap tokens using coordinated posting.' },
  { id: 'CASE-0205', name: 'Mule Account Network', status: 'active', investigator: 'Insp. P. Das', created: '2026-06-30', entities: 24, alerts: 11, lastActivity: '5 h ago', priority: 'HIGH', summary: 'Network of mule accounts receiving high-velocity inbound transfers and ATM cash-outs.' },
  { id: 'CASE-0177', name: 'Phishing Call Center', status: 'closed', investigator: 'Sgt. M. Iyer', created: '2026-05-14', entities: 7, alerts: 2, lastActivity: '12 d ago', priority: 'LOW', summary: 'VoIP call center impersonating bank officials; closed after arrests.' },
  { id: 'CASE-0331', name: 'Hawala Digitization', status: 'archived', investigator: 'Insp. K. Rao', created: '2026-04-02', entities: 18, alerts: 6, lastActivity: '30 d ago', priority: 'MEDIUM', summary: 'Archived — merged into CASE-0205 after entity reconciliation.' },
];

export const ANOMALY_TREND: { date: string; anomalies: number; alerts: number }[] = [
  { date: 'Aug 11', anomalies: 8, alerts: 2 },
  { date: 'Aug 12', anomalies: 12, alerts: 3 },
  { date: 'Aug 13', anomalies: 6, alerts: 1 },
  { date: 'Aug 14', anomalies: 15, alerts: 4 },
  { date: 'Aug 15', anomalies: 9, alerts: 2 },
  { date: 'Aug 16', anomalies: 18, alerts: 5 },
  { date: 'Aug 17', anomalies: 22, alerts: 7 },
];

export const ACTIVITY_FEED: { id: string; time: string; actor: string; action: string; target: string }[] = [
  { id: 'a1', time: '2 min ago', actor: 'Insp. K. Rao', action: 'flagged transaction', target: 'HDFC •••• 4421' },
  { id: 'a2', time: '14 min ago', actor: 'System', action: 'generated alert', target: 'ALR-1042' },
  { id: 'a3', time: '38 min ago', actor: 'Sgt. M. Iyer', action: 'linked entity', target: '@v.nair_trades → CASE-0241' },
  { id: 'a4', time: '1 h ago', actor: 'Insp. K. Rao', action: 'ingested CDR', target: 'airtel_cdr_0817.csv' },
  { id: 'a5', time: '2 h ago', actor: 'System', action: 'correlated IP→bank session', target: '103.21.58.42' },
  { id: 'a6', time: '3 h ago', actor: 'Insp. P. Das', action: 'opened case', target: 'CASE-0205' },
];

export const INGESTION_FILES: {
  id: string;
  name: string;
  source: 'Telecom' | 'Banking' | 'Social';
  format: string;
  records: number;
  status: 'Upload' | 'Validate' | 'Normalize' | 'Process' | 'Correlate' | 'Ready';
  validation: 'passed' | 'warnings' | 'failed';
  time: string;
}[] = [
  { id: 'f1', name: 'airtel_cdr_0817.csv', source: 'Telecom', format: 'CSV', records: 18420, status: 'Ready', validation: 'passed', time: '2 h ago' },
  { id: 'f2', name: 'jio_ipdr_aug16-17.json', source: 'Telecom', format: 'JSON', records: 42188, status: 'Correlate', validation: 'passed', time: '1 h ago' },
  { id: 'f3', name: 'hdfc_stmt_4421.pdf', source: 'Banking', format: 'PDF', records: 312, status: 'Process', validation: 'warnings', time: '40 min ago' },
  { id: 'f4', name: 'icici_export_7788.xlsx', source: 'Banking', format: 'XLSX', records: 198, status: 'Validate', validation: 'passed', time: '12 min ago' },
  { id: 'f5', name: 'instagram_rohanm.json', source: 'Social', format: 'JSON', records: 1204, status: 'Ready', validation: 'passed', time: '3 h ago' },
  { id: 'f6', name: 'telegram_vnair_export.csv', source: 'Social', format: 'CSV', records: 882, status: 'Normalize', validation: 'warnings', time: '25 min ago' },
];

export const KPIS = {
  activeCases: 4,
  personsOfInterest: 11,
  connectedEntities: 38,
  suspiciousTransactions: 23,
  activeAlerts: 7,
  dataSources: 3,
};

export const USERS = [
  { name: 'Insp. K. Rao', role: 'Lead Investigator', email: 'k.rao@sentinel.gov', access: 'Full', lastActive: 'now', mfa: true },
  { name: 'Sgt. M. Iyer', role: 'Analyst', email: 'm.iyer@sentinel.gov', access: 'Read + Ingest', lastActive: '14 min ago', mfa: true },
  { name: 'Insp. P. Das', role: 'Investigator', email: 'p.das@sentinel.gov', access: 'Assigned cases', lastActive: '5 h ago', mfa: true },
  { name: 'A. Verma', role: 'Auditor', email: 'a.verma@sentinel.gov', access: 'Read-only + audit', lastActive: '2 d ago', mfa: false },
];

export const AUDIT_LOG = [
  { id: 'au1', time: '2026-08-17 14:38', user: 'Insp. K. Rao', action: 'EXPORT', target: 'CASE-0241 report draft', ip: '10.20.4.18' },
  { id: 'au2', time: '2026-08-17 14:12', user: 'System', action: 'ALERT', target: 'ALR-1042 raised', ip: '—' },
  { id: 'au3', time: '2026-08-17 13:55', user: 'Sgt. M. Iyer', action: 'LINK', target: 'entity @v.nair_trades → CASE-0241', ip: '10.20.4.22' },
  { id: 'au4', time: '2026-08-17 12:40', user: 'Insp. K. Rao', action: 'INGEST', target: 'airtel_cdr_0817.csv', ip: '10.20.4.18' },
  { id: 'au5', time: '2026-08-17 11:02', user: 'A. Verma', action: 'VIEW', target: 'CASE-0195 timeline', ip: '10.20.4.31' },
  { id: 'au6', time: '2026-08-16 22:14', user: 'Insp. K. Rao', action: 'FLAG', target: 'transaction tx4', ip: '10.20.4.18' },
];

export const ENTITY_TYPE_META: Record<EntityType, { label: string; color: string; ring: string; icon: string }> = {
  person: { label: 'Person', color: 'text-brand-300', ring: 'fill-brand-500/20 stroke-brand-400', icon: 'User' },
  phone: { label: 'Phone', color: 'text-accent-400', ring: 'fill-accent-500/20 stroke-accent-400', icon: 'Phone' },
  device: { label: 'Device', color: 'text-slatey-200', ring: 'fill-slatey-500/20 stroke-slatey-300', icon: 'Smartphone' },
  ip: { label: 'IP Address', color: 'text-warning-400', ring: 'fill-warning-500/20 stroke-warning-400', icon: 'Globe' },
  bank: { label: 'Bank Account', color: 'text-success-400', ring: 'fill-success-500/20 stroke-success-400', icon: 'Landmark' },
  social: { label: 'Social Handle', color: 'text-pink-300', ring: 'fill-pink-500/20 stroke-pink-400', icon: 'AtSign' },
};

export const RISK_META: Record<Entity['risk'], { label: string; chip: string }> = {
  critical: { label: 'Critical', chip: 'bg-danger-500/15 text-danger-400 border-danger-500/30' },
  high: { label: 'High', chip: 'bg-warning-500/15 text-warning-400 border-warning-500/30' },
  medium: { label: 'Medium', chip: 'bg-accent-500/15 text-accent-400 border-accent-500/30' },
  low: { label: 'Low', chip: 'bg-slatey-500/15 text-slatey-300 border-slatey-500/30' },
  none: { label: 'None', chip: 'bg-slatey-500/10 text-slatey-400 border-slatey-600' },
};

export const SEVERITY_META: Record<Severity, { chip: string; dot: string; label: string }> = {
  HIGH: { chip: 'bg-danger-500/15 text-danger-400 border-danger-500/40', dot: 'bg-danger-500', label: 'High' },
  MEDIUM: { chip: 'bg-warning-500/15 text-warning-400 border-warning-500/40', dot: 'bg-warning-500', label: 'Medium' },
  LOW: { chip: 'bg-accent-500/15 text-accent-400 border-accent-500/40', dot: 'bg-accent-500', label: 'Low' },
};

export function entityById(id: string): Entity | undefined {
  return ENTITIES.find((e) => e.id === id);
}

export function fmtMoney(n: number): string {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n}`;
}

export function fmtDuration(s: number): string {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}m ${sec.toString().padStart(2, '0')}s`;
}
