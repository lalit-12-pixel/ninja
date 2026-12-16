
export interface DecodedJwt {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
  issuedAt: string | null;
  expiresAt: string | null;
  expired: boolean | null;
}

export type JwtDecodeResult =
  | { success: true; data: DecodedJwt }
  | { success: false; error: string };

function decodeBase64Url(value: string): string {
  const base64 = value
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const padded = base64.padEnd(
    Math.ceil(base64.length / 4) * 4,
    "="
  );

  const binary = atob(padded);
  const bytes = Uint8Array.from(
    binary,
    (char) => char.charCodeAt(0)
  );

  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

function formatTimestamp(value: unknown): string | null {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return null;
  }

  const date = new Date(value * 1000);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date.toLocaleString();
}

export function decodeJwt(token: string): JwtDecodeResult {
  const trimmedToken = token.trim();

  if (!trimmedToken) {
    return {
      success: false,
      error: "Please enter a JWT token.",
    };
  }

  const parts = trimmedToken.split(".");

  if (parts.length !== 3) {
    return {
      success: false,
      error: "Invalid JWT format. A JWT must contain three parts separated by dots.",
    };
  }

  const [encodedHeader, encodedPayload, signature] = parts;

  if (!encodedHeader || !encodedPayload) {
    return {
      success: false,
      error: "JWT header or payload is missing.",
    };
  }

  try {
    const base64UrlPattern = /^[A-Za-z0-9_-]+$/;

    if (
      !base64UrlPattern.test(encodedHeader) ||
      !base64UrlPattern.test(encodedPayload) ||
      (signature && !base64UrlPattern.test(signature))
    ) {
      throw new Error("JWT contains invalid Base64URL characters.");
    }

    const header = JSON.parse(
      decodeBase64Url(encodedHeader)
    );

    const payload = JSON.parse(
      decodeBase64Url(encodedPayload)
    );

    if (
      typeof header !== "object" ||
      header === null ||
      Array.isArray(header)
    ) {
      throw new Error("JWT header must be a JSON object.");
    }

    if (
      typeof payload !== "object" ||
      payload === null ||
      Array.isArray(payload)
    ) {
      throw new Error("JWT payload must be a JSON object.");
    }

    const exp = payload.exp;

    const expired =
      typeof exp === "number" && Number.isFinite(exp)
        ? exp * 1000 <= Date.now()
        : null;

    return {
      success: true,
      data: {
        header,
        payload,
        signature,
        issuedAt: formatTimestamp(payload.iat),
        expiresAt: formatTimestamp(exp),
        expired,
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Unable to decode this JWT.",
    };
  }
}
