const encoder = new TextEncoder();

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

function fromHex(value: string): Uint8Array | null {
  if (!/^(?:[0-9a-f]{2})+$/i.test(value)) return null;
  return Uint8Array.from(
    value.match(/.{2}/g) ?? [],
    (byte) => Number.parseInt(byte, 16),
  );
}

async function deriveHash(password: string, salt: Uint8Array): Promise<Uint8Array> {
  const saltBuffer = new ArrayBuffer(salt.length);
  new Uint8Array(saltBuffer).set(salt);
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBuffer,
      iterations: 120_000,
      hash: "SHA-256",
    },
    key,
    256,
  );
  return new Uint8Array(bits);
}

export async function hashStudentPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await deriveHash(password, salt);
  return `${toHex(salt)}:${toHex(hash)}`;
}

export async function verifyStudentPassword(
  password: string,
  storedHash: string,
): Promise<boolean> {
  const [saltHex, hashHex, ...extra] = storedHash.split(":");
  if (extra.length > 0) return false;
  const salt = fromHex(saltHex);
  const expected = fromHex(hashHex);
  if (!salt || salt.length !== 16 || !expected || expected.length !== 32)
    return false;

  const actual = await deriveHash(password, salt);
  let difference = 0;
  for (let index = 0; index < expected.length; index++) {
    difference |= expected[index] ^ actual[index];
  }
  return difference === 0;
}
