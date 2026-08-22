// DEMO ONLY:
// Production implementation should use a backend,
// challenge-response authentication, signed credentials,
// short-lived sessions, and server-side authorization.

export interface DemoInvestigator {
  investigatorId: string;
  name: string;
  role: string;
  pin: string;
  clearance: string;
  authorizedCase: string;
  badgeNumber: string;
  avatar: string;
}

export interface RestoredCaseSession {
  graphNode: string;
  selectedEntity: string;
  section: string;
  zoom: number;
  focusNode: string;
  location: string;
  timestamp: string;
}

export interface DemoCaseData {
  id: string;
  title: string;
  summary: string;
  investigatorId: string;
  investigatorName: string;
  status: 'active' | 'pending' | 'closed';
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  lastSession: RestoredCaseSession;
  unresolvedItems: number;
  pendingEntities: number;
  evidenceItems: string[];
  pendingLeads: string[];
}

export const DEMO_INVESTIGATORS: Record<string, DemoInvestigator> = {
  'DEMO-X7K29': {
    investigatorId: 'OFF-047',
    name: 'Officer Arjun',
    role: 'Special Field Investigator',
    pin: '4826',
    clearance: 'CASE-LEVEL-3',
    authorizedCase: 'CASE-2841',
    badgeNumber: 'IND-8842',
    avatar: 'OA',
  },
};

export const DEMO_CASES: Record<string, DemoCaseData> = {
  'CASE-2841': {
    id: 'CASE-2841',
    title: 'Warehouse Kidnapping',
    summary:
      'High-priority abduction of victim Riya Sharma at Sector 4 Metro. Primary suspect Arjun Malhotra identified through physical NFC Metro Card MT-492817 dropped at crime scene and active safe house lead at Warehouse 17.',
    investigatorId: 'OFF-047',
    investigatorName: 'Officer Arjun',
    status: 'active',
    priority: 'HIGH',
    lastSession: {
      graphNode: 'node-17',
      selectedEntity: 'SUS-047',
      section: 'Evidence Network',
      zoom: 1.4,
      focusNode: 'SUS-047',
      location: 'Warehouse 17',
      timestamp: 'Today, 10:45 AM',
    },
    unresolvedItems: 3,
    pendingEntities: 2,
    evidenceItems: [
      'Physical Metro NFC Card MT-492817 recovered at crime scene',
      '4-minute call overlap with accomplice Raj Kumar (ASSOC-001) at 10:02 AM',
      '₹2,50,000 escrow transfer to Mohit Sharma (ASSOC-002) at 10:25 AM',
    ],
    pendingLeads: [
      'Tactical entry warrant pending for Warehouse 17, Sector 9 Dockyard',
      'Cellular tower ping triangulation for second handset (IMEI 490154203237518)',
    ],
  },
};

export interface AuthVerificationResult {
  success: boolean;
  error?: string;
  investigator?: DemoInvestigator;
  caseData?: DemoCaseData;
}

/**
 * Validates the demo NFC credential, case ID, and 4-digit PIN.
 */
export function verifyInvestigatorAuth(
  token: string,
  caseId: string,
  pin: string
): AuthVerificationResult {
  // 1. Verify token
  const investigator = DEMO_INVESTIGATORS[token];
  if (!investigator) {
    return {
      success: false,
      error: 'ACCESS DENIED — Unknown investigator credential token.',
    };
  }

  // 2. Verify case authorization
  if (investigator.authorizedCase !== caseId) {
    return {
      success: false,
      error: `CASE ACCESS DENIED — Investigator ${investigator.name} (${investigator.investigatorId}) is not authorized for ${caseId}.`,
    };
  }

  // 3. Verify PIN
  if (investigator.pin !== pin) {
    return {
      success: false,
      error: 'PIN VERIFICATION FAILED — Invalid 4-digit security PIN.',
    };
  }

  const caseData = DEMO_CASES[caseId];

  return {
    success: true,
    investigator,
    caseData,
  };
}

/**
 * Generates the official NFC NDEF URI to write to an NFC card.
 */
export function generateNfcUri(domain = 'https://unifiedcyberplatform.vercel.app', token = 'DEMO-X7K29', caseId = 'CASE-2841'): string {
  const cleanDomain = domain.replace(/\/+$/, '');
  return `${cleanDomain}/nfc?t=${encodeURIComponent(token)}&c=${encodeURIComponent(caseId)}`;
}
