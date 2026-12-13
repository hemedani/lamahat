/**
 * Password hashing via PBKDF2-HMAC-SHA256 (WebCrypto) — no external dependency.
 * Salt + iteration count are stored per row so raising the cost later does not
 * invalidate existing passwords. Verification is constant-time.
 */

const ITERATIONS = 210_000;
const KEY_BITS = 256;
const SALT_BYTES = 16;

export interface PasswordRecord {
  hash: string;
  salt: string;
  iterations: number;
}

const toBase64 = (bytes: Uint8Array): string =>
  btoa(String.fromCharCode(...bytes));

const fromBase64 = (value: string): Uint8Array<ArrayBuffer> => {
  const raw = atob(value);
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
};

const derive = async (
  passphrase: string,
  salt: Uint8Array<ArrayBuffer>,
  iterations: number,
): Promise<Uint8Array> => {
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    material,
    KEY_BITS,
  );
  return new Uint8Array(bits);
};

const equalsConstantTime = (a: Uint8Array, b: Uint8Array): boolean => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i]! ^ b[i]!;
  return diff === 0;
};

export const hashPassword = async (
  passphrase: string,
): Promise<PasswordRecord> => {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const hash = await derive(passphrase, salt, ITERATIONS);
  return { hash: toBase64(hash), salt: toBase64(salt), iterations: ITERATIONS };
};

export const verifyPassword = async (
  passphrase: string,
  record: PasswordRecord,
): Promise<boolean> => {
  const expected = fromBase64(record.hash);
  const actual = await derive(
    passphrase,
    fromBase64(record.salt),
    record.iterations,
  );
  return equalsConstantTime(expected, actual);
};

export const normalizeEmail = (email: string): string =>
  email.trim().toLowerCase();

export const looksLikeEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

export const MIN_PASSWORD_LENGTH = 8;
