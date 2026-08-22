// Web NFC Service & Universal Investigation Payload Handler
// Provides seamless Web NFC reader integration for Android Chrome + zero-friction demo simulation fallback.

import {
  INVESTIGATION_DATA,
  SAMPLE_NFC_CARD_PAYLOAD,
  type NfcMetroCardPayload,
  type NfcPerson,
  type NfcRelationship,
  type NfcLocation,
} from '@/data/nfcInvestigationData';

export interface NfcScanSuccessResult {
  success: true;
  payload: NfcMetroCardPayload;
  cardId: string;
  metroId: string;
  suspect: NfcPerson;
  relationships: NfcRelationship[];
  locations: NfcLocation[];
  victim: NfcPerson | null;
  associates: NfcPerson[];
}

export interface NfcScanErrorResult {
  success: false;
  error: string;
  rawPayload?: any;
  cardId?: string;
}

export type NfcScanResult = NfcScanSuccessResult | NfcScanErrorResult;

export function isWebNfcSupported(): boolean {
  return typeof window !== 'undefined' && 'NDEFReader' in window;
}

/**
 * Universal NFC payload validation & matching pipeline.
 * Called identically by both REAL Web NFC scans and SIMULATED NFC taps.
 */
export function handleNfcPayload(rawJson: unknown): NfcScanResult {
  if (!rawJson || typeof rawJson !== 'object') {
    return {
      success: false,
      error: 'Unable to decode NFC evidence. Malformed payload structure.',
      rawPayload: rawJson,
    };
  }

  const payload = rawJson as Partial<NfcMetroCardPayload>;

  // 1. Validate that it is a demo Metro Card payload
  if (payload.record_type !== 'DEMO_METRO_CARD') {
    return {
      success: false,
      error: 'Invalid Metro Card Evidence. Record type mismatch (expected DEMO_METRO_CARD).',
      rawPayload: payload,
    };
  }

  // 2. Extract card_id
  const cardId = payload.card_id;
  if (!cardId) {
    return {
      success: false,
      error: 'Invalid Metro Card Evidence. Missing card_id identifier.',
      rawPayload: payload,
    };
  }

  // 3. Match identifier against hardcoded investigation dataset
  const cardEntry = INVESTIGATION_DATA.cards[cardId];
  if (!cardEntry) {
    return {
      success: false,
      error: `Card recognized (${cardId}), but no investigation match was found.`,
      cardId,
      rawPayload: payload,
    };
  }

  // 4. Resolve suspect person ID
  const personId = cardEntry.personId;
  const suspect = INVESTIGATION_DATA.persons[personId];
  if (!suspect) {
    return {
      success: false,
      error: `Card mapped to ${personId}, but no suspect record was located in dossier.`,
      cardId,
      rawPayload: payload,
    };
  }

  // 5. Gather victim, associates, relationships, and locations
  const relationships = INVESTIGATION_DATA.relationships.filter(
    (r) => r.source === suspect.id || r.target === suspect.id
  );

  const locations = INVESTIGATION_DATA.locations.filter(
    (l) => l.associatedPerson === suspect.id
  );

  const victimRel = relationships.find((r) => r.type === 'VICTIM_CONNECTION');
  const victim = victimRel ? INVESTIGATION_DATA.persons[victimRel.target] ?? null : null;

  const associateIds = relationships
    .filter((r) => r.type !== 'VICTIM_CONNECTION')
    .map((r) => (r.source === suspect.id ? r.target : r.source));

  const associates = associateIds
    .map((id) => INVESTIGATION_DATA.persons[id])
    .filter((p): p is NfcPerson => Boolean(p));

  return {
    success: true,
    payload: payload as NfcMetroCardPayload,
    cardId,
    metroId: payload.metro_id || cardEntry.metroId || 'MR-928174',
    suspect,
    relationships,
    locations,
    victim,
    associates,
  };
}

/**
 * Safely decodes NDEF records into a JavaScript object.
 */
export function decodeNdefRecord(record: NDEFRecord): unknown {
  try {
    if (record.data) {
      const decoder = new TextDecoder(record.encoding || 'utf-8');
      const text = decoder.decode(record.data);
      try {
        return JSON.parse(text);
      } catch {
        return text;
      }
    }
    return null;
  } catch (err) {
    console.error('Failed to decode NDEF record data:', err);
    return null;
  }
}

/**
 * Parses and processes an incoming NDEFReadingEvent message.
 */
export function processNdefMessage(message: NDEFMessage): NfcScanResult {
  if (!message || !message.records || message.records.length === 0) {
    return {
      success: false,
      error: 'Unable to decode NFC evidence. NDEF message contains no records.',
    };
  }

  for (const record of message.records) {
    const decoded = decodeNdefRecord(record);
    if (decoded && typeof decoded === 'object') {
      return handleNfcPayload(decoded);
    }
    if (typeof decoded === 'string') {
      try {
        const parsed = JSON.parse(decoded);
        return handleNfcPayload(parsed);
      } catch {
        // Continue searching records
      }
    }
  }

  return {
    success: false,
    error: 'Unable to decode NFC evidence. No valid JSON NDEF record found.',
  };
}

/**
 * Triggers fallback simulation using the official sample demo payload.
 */
export function simulateNfcScan(customPayload?: Partial<NfcMetroCardPayload>): NfcScanResult {
  const payload = customPayload
    ? { ...SAMPLE_NFC_CARD_PAYLOAD, ...customPayload }
    : SAMPLE_NFC_CARD_PAYLOAD;
  return handleNfcPayload(payload);
}
