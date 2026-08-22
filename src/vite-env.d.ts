/// <reference types="vite/client" />

interface NDEFRecord {
  recordType: string;
  mediaType?: string;
  id?: string;
  data?: DataView;
  encoding?: string;
  lang?: string;
  toRecords?: () => NDEFRecord[];
}

interface NDEFMessage {
  records: NDEFRecord[];
}

interface NDEFReadingEvent extends Event {
  serialNumber: string;
  message: NDEFMessage;
}

interface NDEFReader extends EventTarget {
  scan: (options?: { signal?: AbortSignal }) => Promise<void>;
  write: (message: string | NDEFMessage | BufferSource, options?: { overwrite?: boolean; signal?: AbortSignal }) => Promise<void>;
  makeReadOnly: (options?: { signal?: AbortSignal }) => Promise<void>;
  onreading: ((this: NDEFReader, ev: NDEFReadingEvent) => any) | null;
  onreadingerror: ((this: NDEFReader, ev: Event) => any) | null;
}

declare var NDEFReader: {
  prototype: NDEFReader;
  new (): NDEFReader;
};

interface Window {
  NDEFReader?: typeof NDEFReader;
}
