
export type Base64Mode = "encode" | "decode";

export interface Base64Result {
  success: boolean;
  output: string;
  error: string | null;
}

export function processBase64(
  input: string,
  mode: Base64Mode
): Base64Result {
  try {
    if (!input.trim()) {
      return {
        success: false,
        output: "",
        error: "Please enter some text.",
      };
    }

    if (mode === "encode") {
      // Supports Unicode characters such as emojis and non-English text.
      const bytes = new TextEncoder().encode(input);

      let binary = "";

      bytes.forEach((byte) => {
        binary += String.fromCharCode(byte);
      });

      return {
        success: true,
        output: btoa(binary),
        error: null,
      };
    }

    // Remove whitespace often introduced by copied Base64 strings.
    const normalized = input.replace(/\s/g, "");

    // Validate Base64 characters, padding and length.
    if (
      normalized.length % 4 === 1 ||
      !/^[A-Za-z0-9+/]*={0,2}$/.test(normalized) ||
      /=/.test(normalized.slice(0, -2))
    ) {
      throw new Error("Invalid Base64 input.");
    }

    const binary = atob(normalized);

    const bytes = Uint8Array.from(binary, (char) =>
      char.charCodeAt(0)
    );

    const decoder = new TextDecoder("utf-8", { fatal: true });
    const decoded = decoder.decode(bytes);

    return {
      success: true,
      output: decoded,
      error: null,
    };
  } catch (error) {
    return {
      success: false,
      output: "",
      error:
        error instanceof Error
          ? error.message
          : "Unable to process Base64 data.",
    };
  }
}
