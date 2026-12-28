export interface FileItem {
  isDirectory: boolean;
  isFile: boolean;
  name: string;
  parentPath: string;
  size?: number;
}

/** A file inside a remote JWPUB's 'contents', where its local header is. */
export interface RemoteJwpubEntry {
  compressedSize: number;
  crc32: number;
  encrypted: boolean;
  method: number;
  name: string;
  /** Where its local file header starts in the JWPUB. */
  offset: number;
  /** Its size once extracted. */
  size: number;
}

/** Where the files of a remote JWPUB's 'contents' are. */
export interface RemoteJwpubIndex {
  /** Where 'contents' ends in the JWPUB. */
  contentsEnd: number;
  entries: RemoteJwpubEntry[];
}

export interface RemoteJwpubRequest {
  /** Extract the publication's database. */
  db?: boolean;
  /** The file is an EPUB: `names` are paths in it, written without folders. */
  epub?: boolean;
  /** An index an earlier request returned, so it isn't read again. */
  index?: RemoteJwpubIndex;
  /** The files of 'contents' to extract. */
  names?: string[];
}

export type RemoteJwpubResult =
  | {
      /** Bytes received from the server. */
      bytes: number;
      files: string[];
      index: RemoteJwpubIndex;
      ok: true;
    }
  | {
      bytes: number;
      ok: false;
      /** What went wrong, for the log. */
      reason: string;
    };

/** A JWPUB on the server, as the publication media API describes it. */
export interface RemoteJwpubSource {
  /** The file's MD5, which the CDN also gives as its ETag. */
  checksum?: string;
  /** The file's size in bytes. */
  size: number;
  url: string;
}
