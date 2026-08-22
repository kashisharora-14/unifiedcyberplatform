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
  rawScannedText?: string;
}

export interface NfcScanErrorResult {
  success: false;
  error: string;
  rawPayload?: any;
  rawScannedText?: string;
  cardId?: string;
}

export type NfcScanResult = NfcScanSuccessResult | NfcScanErrorResult;

export function isWebNfcSupported(): boolean {
  return typeof window !== 'undefined' && 'NDEFReader' in window;
}

/**
 * Robust JSON extractor from arbitrary string or NDEF text stream.
 * Handles NDEF language code prefixes (e.g. \x02en{...}), single quotes, and embedded objects.
 */
export function extractJsonFromText(text: string): unknown {
  if (!text || typeof text !== 'string') return null;
  const trimmed = text.trim();

  // 1. Direct JSON parse
  try {
    return JSON.parse(trimmed);
  } catch {
    // Continue to extractors
  }

  // 2. Extract balanced JSON between outer { and }
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    const jsonSub = trimmed.substring(firstBrace, lastBrace + 1);
    try {
      return JSON.parse(jsonSub);
    } catch {
      // 3. Try replacing single quotes with double quotes
      try {
        const fixedQuotes = jsonSub
          .replace(/(['"])?([a-zA-Z0-9_]+)(['"])?:/g, '"$2":')
          .replace(/'/g, '"');
        return JSON.parse(fixedQuotes);
      } catch (err) {
        console.warn('[NFC] JSON extract attempt failed:', err);
      }
    }
  }

  return null;
}

/**
 * Universal NFC payload validation & matching pipeline.
 * Highly permissive: matches exact JSON, flexible property names (card_id / cardId / id),
 * or raw strings containing the suspect/card identifiers.
 */
export function handleNfcPayload(rawInput: unknown, rawTextSource?: string): NfcScanResult {
  let rawJson: any = rawInput;
  let rawText = rawTextSource || (typeof rawInput === 'string' ? rawInput : JSON.stringify(rawInput));

  // If input is a string, extract JSON or parse keywords
  if (typeof rawInput === 'string') {
    const extracted = extractJsonFromText(rawInput);
    if (extracted && typeof extracted === 'object') {
      rawJson = extracted;
    }
  }

  // Check if raw text directly mentions known IDs (fallback for plain text cards)
  const textUpper = (rawText || '').toUpperCase();
  const containsKnownCard = textUpper.includes('MT-492817') || textUpper.includes('MR-928174');
  const containsKnownSuspect = textUpper.includes('SUS-047') || textUpper.includes('ARJUN');

  // If rawJson is not an object or lacks card_id, but the text contains the target IDs:
  if ((!rawJson || typeof rawJson !== 'object') && (containsKnownCard || containsKnownSuspect)) {
    rawJson = {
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
  }

  if (!rawJson || typeof rawJson !== 'object') {
    return {
      success: false,
      error: `Scanned NFC Card: "${(rawText || '').slice(0, 150)}"\nNo recognized Metro Card JSON structure detected.`,
      rawPayload: rawInput,
      rawScannedText: rawText,
    };
  }

  const payload = rawJson as Record<string, any>;

  // Flexible key resolution for card_id
  let cardId =
    payload.card_id ||
    payload.cardId ||
    payload.cardID ||
    payload.card_number ||
    payload.id ||
    payload.card;

  // Flexible key resolution for person_id
  let personId =
    payload.owner?.person_id ||
    payload.owner?.personId ||
    payload.person_id ||
    payload.personId ||
    payload.suspect_id;

  // If card_id is missing but person_id is SUS-047:
  if (!cardId && personId === 'SUS-047') {
    cardId = 'MT-492817';
  }

  // If card_id is missing but text contains MT-492817:
  if (!cardId && containsKnownCard) {
    cardId = 'MT-492817';
  }

  if (!cardId) {
    return {
      success: false,
      error: `NFC payload parsed, but missing "card_id" field.\nScanned payload: ${JSON.stringify(payload, null, 2)}`,
      rawPayload: payload,
      rawScannedText: rawText,
    };
  }

  // Match identifier against hardcoded investigation dataset
  const cardEntry = INVESTIGATION_DATA.cards[cardId];
  if (!cardEntry) {
    return {
      success: false,
      error: `Card recognized ("${cardId}"), but no investigation match was found in the police dossier.`,
      cardId,
      rawPayload: payload,
      rawScannedText: rawText,
    };
  }

  // Resolve suspect person ID
  const resolvedPersonId = personId || cardEntry.personId;
  const suspect = INVESTIGATION_DATA.persons[resolvedPersonId];
  if (!suspect) {
    return {
      success: false,
      error: `Card "${cardId}" mapped to "${resolvedPersonId}", but suspect profile is missing from dossier.`,
      cardId,
      rawPayload: payload,
      rawScannedText: rawText,
    };
  }

  // Gather victim, associates, relationships, and locations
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

  const normalizedPayload: NfcMetroCardPayload = {
    record_type: 'DEMO_METRO_CARD',
    card_id: cardId,
    metro_id: payload.metro_id || payload.metroId || cardEntry.metroId || 'MR-928174',
    owner: {
      person_id: suspect.id,
      name: payload.owner?.name || suspect.name,
      dob: payload.owner?.dob || suspect.dob || '1998-04-12',
    },
    card_status: (payload.card_status || payload.status || 'ACTIVE').toUpperCase() as any,
  };

  return {
    success: true,
    payload: normalizedPayload,
    cardId,
    metroId: normalizedPayload.metro_id,
    suspect,
    relationships,
    locations,
    victim,
    associates,
    rawScannedText: rawText,
  };
}

/**
 * Safely decodes NDEF records into a JavaScript object or string.
 * Decodes DataView buffers, NDEF text headers, and MIME records.
 */
export function decodeNdefRecord(record: NDEFRecord): { decoded: unknown; rawText: string } | null {
  try {
    if (record.data) {
      const buffer = record.data.buffer;
      const byteOffset = record.data.byteOffset;
      const byteLength = record.data.byteLength;
      const uint8 = new Uint8Array(buffer, byteOffset, byteLength);

      // Method 1: Decode entire buffer with UTF-8
      const fullText = new TextDecoder(record.encoding || 'utf-8').decode(uint8);

      // Method 2: If recordType === 'text' (RTD Text format), strip language header
      let textWithoutLang = fullText;
      if (record.recordType === 'text' && uint8.length > 1) {
        const statusByte = uint8[0];
        const langCodeLen = statusByte & 0x3f;
        if (uint8.length > 1 + langCodeLen) {
          const bodyBytes = uint8.slice(1 + langCodeLen);
          textWithoutLang = new TextDecoder('utf-8').decode(bodyBytes);
        }
      }

      // Try parsing JSON from body or full text
      const parsedBody = extractJsonFromText(textWithoutLang);
      if (parsedBody) return { decoded: parsedBody, rawText: textWithoutLang };

      const parsedFull = extractJsonFromText(fullText);
      if (parsedFull) return { decoded: parsedFull, rawText: fullText };

      return { decoded: textWithoutLang || fullText, rawText: textWithoutLang || fullText };
    }
    return null;
  } catch (err) {
    console.error('[NFC] Error decoding NDEF record data:', err);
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

  let lastError = 'No valid DEMO_METRO_CARD JSON NDEF record found.';
  let lastRawText = '';

  for (const record of message.records) {
    const result = decodeNdefRecord(record);
    if (result) {
      lastRawText = result.rawText;
      const res = handleNfcPayload(result.decoded, result.rawText);
      if (res.success) return res;
      lastError = res.error;
    }
  }

  return {
    success: false,
    error: lastError,
    rawScannedText: lastRawText,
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
