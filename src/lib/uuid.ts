
export function generateUuid(): string {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error(
      "Secure random number generation is unavailable in this browser."
    );
  }

  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);

  // Set UUID version to 4.
  bytes[6] = (bytes[6] & 0x0f) | 0x40;

  // Set the RFC 4122 variant bits.
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0")
  );

  return [
    hex.slice(0, 4).join(""),
    hex.slice(4, 6).join(""),
    hex.slice(6, 8).join(""),
    hex.slice(8, 10).join(""),
    hex.slice(10, 16).join(""),
  ].join("-");
}

export function generateUuids(count: number): string[] {
  if (!Number.isInteger(count) || count < 1 || count > 1000) {
    throw new Error("Generate between 1 and 1,000 UUIDs.");
  }

  return Array.from({ length: count }, () => generateUuid());
}

export function isValidUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value.trim()
  );
}
