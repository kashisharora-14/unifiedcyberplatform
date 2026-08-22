// Fictional Hardcoded Investigation Dataset for NFC Hackathon Demo
// All identities, transactions, calls, locations, and relationships are 100% FICTIONAL DEMO PROPS.

export interface NfcMetroCardPayload {
  record_type: 'DEMO_METRO_CARD';
  card_id: string;
  metro_id: string;
  owner: {
    person_id: string;
    name: string;
    dob: string;
  };
  card_status: 'ACTIVE' | 'BLOCKED' | 'EXPIRED';
}

export interface NfcPerson {
  id: string;
  name: string;
  role: 'PRIMARY SUSPECT' | 'VICTIM' | 'ASSOCIATE' | 'PERSON OF INTEREST';
  status: string;
  confidence?: number;
  dob?: string;
  phone?: string;
  lastSeen?: string;
  notes?: string;
  risk: 'critical' | 'high' | 'medium' | 'low';
  graphPos: { x: number; y: number };
}

export interface NfcRelationship {
  source: string;
  target: string;
  type: 'VICTIM_CONNECTION' | 'PHONE_CALL' | 'TRANSACTION' | 'LOCATION_LINK';
  label: string;
  detail?: string;
  severity: 'critical' | 'high' | 'medium';
  timestamp?: string;
}

export interface NfcLocation {
  id: string;
  name: string;
  associatedPerson: string;
  address?: string;
  coordinates?: { lat: number; lng: number };
  status?: string;
  graphPos: { x: number; y: number };
}

export interface InvestigationDataset {
  cards: Record<string, { personId: string; metroId?: string; status?: string }>;
  persons: Record<string, NfcPerson>;
  relationships: NfcRelationship[];
  locations: NfcLocation[];
}

export const SAMPLE_NFC_CARD_PAYLOAD: NfcMetroCardPayload = {
  record_type: 'DEMO_METRO_CARD',
  card_id: 'MT-492817',
  metro_id: 'MR-928174',
  owner: {
    person_id: 'SUS-047',
    name: 'Arjun Malhotra',
    dob: '1998-04-12',
  },
  card_status: 'ACTIVE',
};

export const INVESTIGATION_DATA: InvestigationDataset = {
  cards: {
    'MT-492817': {
      personId: 'SUS-047',
      metroId: 'MR-928174',
      status: 'ACTIVE',
    },
  },

  persons: {
    'SUS-047': {
      id: 'SUS-047',
      name: 'Arjun Malhotra',
      role: 'PRIMARY SUSPECT',
      status: 'PERSON OF INTEREST',
      confidence: 97.8,
      dob: '1998-04-12',
      phone: '+91 98200 41187',
      lastSeen: 'Crime Scene — Sector 4 Metro Station',
      notes: 'Card found dropped at crime scene. Matches IMEI 356938… and known phone number.',
      risk: 'critical',
      graphPos: { x: 50, y: 50 },
    },

    'VIC-001': {
      id: 'VIC-001',
      name: 'Riya Sharma',
      role: 'VICTIM',
      status: 'MISSING PERSON / KIDNAPPED',
      confidence: 99.4,
      dob: '2001-09-18',
      phone: '+91 97110 88201',
      lastSeen: 'Reported abducted 3 hours ago from Central Plaza',
      notes: 'Last cellular ping overlapped with SUS-047 handset near Sector 4.',
      risk: 'critical',
      graphPos: { x: 22, y: 28 },
    },

    'ASSOC-001': {
      id: 'ASSOC-001',
      name: 'Raj Kumar',
      role: 'ASSOCIATE',
      status: 'ACTIVE ACCOMPLICE',
      confidence: 92.1,
      dob: '1995-11-04',
      phone: '+91 99876 54321',
      lastSeen: 'Bandra West Terminal',
      notes: 'Received 4 phone calls from suspect within 30 minutes of abduction.',
      risk: 'high',
      graphPos: { x: 78, y: 32 },
    },

    'ASSOC-002': {
      id: 'ASSOC-002',
      name: 'Mohit Sharma',
      role: 'ASSOCIATE',
      status: 'FINANCIAL CO-CONSPIRATOR',
      confidence: 88.6,
      dob: '1997-02-28',
      phone: '+91 90040 11290',
      lastSeen: 'Pune Kothrud',
      notes: 'Received ₹2,50,000 instant escrow transfer from suspect bank account.',
      risk: 'high',
      graphPos: { x: 80, y: 72 },
    },
  },

  relationships: [
    {
      source: 'SUS-047',
      target: 'VIC-001',
      type: 'VICTIM_CONNECTION',
      label: 'Suspicious Contact',
      detail: 'Cell tower & physical overlap at 10:02 AM. Abduction site correlation.',
      severity: 'critical',
      timestamp: 'Today, 10:02 AM',
    },
    {
      source: 'SUS-047',
      target: 'ASSOC-001',
      type: 'PHONE_CALL',
      label: 'Phone Contact',
      detail: 'Outgoing voice call 4m 12s. Tower: Mumbai-Andheri LAC 2401 CID 8821.',
      severity: 'high',
      timestamp: 'Today, 10:15 AM',
    },
    {
      source: 'SUS-047',
      target: 'ASSOC-002',
      type: 'TRANSACTION',
      label: 'Financial Transaction',
      detail: '₹2,50,000 NEFT transfer from HDFC •••• 4421 to ICICI •••• 7788.',
      severity: 'high',
      timestamp: 'Today, 10:25 AM',
    },
  ],

  locations: [
    {
      id: 'LOC-001',
      name: 'Warehouse 17',
      associatedPerson: 'SUS-047',
      address: 'Industrial Sector 9, Dockyard Area',
      coordinates: { lat: 19.0659, lng: 72.8671 },
      status: 'SUSPECTED SAFE HOUSE / HIDEOUT',
      graphPos: { x: 25, y: 75 },
    },
  ],
};

// Additional background nodes for the wider criminal network visualization
export interface BackgroundNode {
  id: string;
  label: string;
  type: 'phone' | 'device' | 'ip' | 'bank';
  risk: 'critical' | 'high' | 'medium' | 'low';
  graphPos: { x: number; y: number };
  linkedTo: string;
  detail: string;
}

export const BACKGROUND_NETWORK_NODES: BackgroundNode[] = [
  { id: 'dev-1', label: 'Samsung S22 (IMEI 356938…)', type: 'device', risk: 'critical', graphPos: { x: 42, y: 22 }, linkedTo: 'SUS-047', detail: 'Primary handset of Arjun Malhotra' },
  { id: 'ip-1', label: '103.21.58.42 (Jio Fiber)', type: 'ip', risk: 'high', graphPos: { x: 58, y: 80 }, linkedTo: 'SUS-047', detail: 'Active banking session login' },
  { id: 'bank-1', label: 'HDFC •••• 4421', type: 'bank', risk: 'critical', graphPos: { x: 68, y: 55 }, linkedTo: 'SUS-047', detail: 'Source of ransom / escrow transfer' },
  { id: 'ph-vic', label: '+91 97110 88201', type: 'phone', risk: 'medium', graphPos: { x: 12, y: 15 }, linkedTo: 'VIC-001', detail: 'Victim phone (turned off at 10:14 AM)' },
];

export function findPersonByCardId(cardId: string): NfcPerson | null {
  const card = INVESTIGATION_DATA.cards[cardId];
  if (!card) return null;
  return INVESTIGATION_DATA.persons[card.personId] ?? null;
}

export function getSuspectRelationships(personId: string): NfcRelationship[] {
  return INVESTIGATION_DATA.relationships.filter(
    (r) => r.source === personId || r.target === personId
  );
}

export function getSuspectLocations(personId: string): NfcLocation[] {
  return INVESTIGATION_DATA.locations.filter((l) => l.associatedPerson === personId);
}
