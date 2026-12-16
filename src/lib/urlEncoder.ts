
export type UrlMode = "component" | "full";

export type UrlAction = "encode" | "decode";

export interface UrlResult {
  success: boolean;
  output: string;
  error: string | null;
}

export function processUrl(
  input: string,
  action: UrlAction,
  mode: UrlMode
): UrlResult {
  if (!input.trim()) {
    return {
      success: false,
      output: "",
      error: "Please enter a URL or text.",
    };
  }

  try {
    let output: string;

    if (action === "encode") {
      output =
        mode === "component"
          ? encodeURIComponent(input)
          : encodeURI(input);
    } else {
      output =
        mode === "component"
          ? decodeURIComponent(input)
          : decodeURI(input);
    }

    return {
      success: true,
      output,
      error: null,
    };
  } catch (error) {
    return {
      success: false,
      output: "",
      error:
        error instanceof URIError
          ? "Invalid URL encoding. Check your percent-encoded characters."
          : error instanceof Error
            ? error.message
            : "Unable to process URL.",
    };
  }
}
