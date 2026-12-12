// Client-side IndexedDB Blob store for large user-uploaded videos and voice recordings.
// Keeps localStorage light while preserving uploaded audio/video across step navigation and page reloads.

const DB_NAME = 'everafter_media_v1';
const STORE_NAME = 'media_blobs';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });
}

const objectUrlCache = new Map<string, string>();

export async function saveMediaBlob(blob: Blob, prefix = 'media'): Promise<string> {
  const key = `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const idbUri = `idb://${key}`;
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(blob, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('Failed saving media'));
    });
    const url = URL.createObjectURL(blob);
    objectUrlCache.set(idbUri, url);
    return idbUri;
  } catch {
    // Fallback to temporary ObjectURL if IndexedDB is blocked
    const fallbackUrl = URL.createObjectURL(blob);
    objectUrlCache.set(fallbackUrl, fallbackUrl);
    return fallbackUrl;
  }
}

export async function getMediaBlob(uri: string): Promise<Blob | null> {
  if (!uri.startsWith('idb://')) return null;
  const key = uri.slice('idb://'.length);
  try {
    const db = await openDb();
    return await new Promise<Blob | null>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve((req.result as Blob) || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function resolveMediaUrl(uri?: string): Promise<string | null> {
  if (!uri) return null;
  if (!uri.startsWith('idb://')) return uri;
  const cached = objectUrlCache.get(uri);
  if (cached) return cached;
  const blob = await getMediaBlob(uri);
  if (!blob) return null;
  const url = URL.createObjectURL(blob);
  objectUrlCache.set(uri, url);
  return url;
}

export async function deleteMediaBlob(uri?: string): Promise<void> {
  if (!uri) return;
  const cached = objectUrlCache.get(uri);
  if (cached) {
    URL.revokeObjectURL(cached);
    objectUrlCache.delete(uri);
  }
  if (!uri.startsWith('idb://')) return;
  const key = uri.slice('idb://'.length);
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore cleanup error
  }
}
