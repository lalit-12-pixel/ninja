
export interface Sha256Result {
  success: boolean;
  hash: string;
  error: string | null;
}

export async function generateSha256(
  input: string
): Promise<Sha256Result> {
  if (!input.length) {
    return {
      success: false,
      hash: "",
      error: "Please enter some text to generate a hash.",
    };
  }

  try {
    if (!globalThis.crypto?.subtle) {
      throw new Error(
        "Web Crypto API is unavailable. Use HTTPS or localhost."
      );
    }

    const encodedInput = new TextEncoder().encode(input);

    const hashBuffer = await crypto.subtle.digest(
      "SHA-256",
      encodedInput
    );

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    const hash = hashArray
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    return {
      success: true,
      hash,
      error: null,
    };
  } catch (error) {
    return {
      success: false,
      hash: "",
      error:
        error instanceof Error
          ? error.message
          : "Unable to generate SHA-256 hash.",
    };
  }
}
