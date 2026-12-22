/** A part of a debug package, which the user can leave out. */
export type DebugPackageCategory = 'logs' | 'settings' | 'state' | 'system';

/** A debug package's part, as it will be sent: shown to the user first. */
export interface DebugPackagePart {
  category: DebugPackageCategory;
  /** Exactly what will be sent, already anonymized. */
  content: string;
  /** Its file name in the report. */
  filename: string;
}

/** A debug package ready to send, kept by the main process meanwhile. */
export interface DebugPackagePreview {
  id: string;
  parts: DebugPackagePart[];
}

/** What the main window adds to a debug package (see buildDebugPackage). */
export interface DebugPackageRendererData {
  /** Values that must not appear anywhere in the package, such as names. */
  privateValues: string[];
  /** The settings of every profile, redacted, as JSON. */
  settings: string;
  /** The stores' state, redacted, as JSON. */
  state: string;
  /** What the main window knows of the system, such as the graphics mode. */
  system: Record<string, unknown>;
}

export interface DebugPackageSendRequest {
  categories: DebugPackageCategory[];
  /** What the user wrote about the problem, if anything. */
  description: string;
  id: string;
}

export type DebugPackageSendResult =
  | {
      /** The code the user gives when reporting the problem. */
      code: string;
      ok: true;
      /** 'queued': offline, it goes as soon as the computer is online. */
      status: 'queued' | 'sent';
    }
  | {
      error: 'expired' | 'failed' | 'unavailable';
      ok: false;
    };

/** A session log entry, ready to write (see serializeLogRecord). */
export interface SessionLogEntry {
  details?: string;
  level: string;
  message: string;
  prefix?: string;
  time: number;
}
