
export type HtmlEntityAction = "encode" | "decode";

export interface HtmlEntityResult {
  success: boolean;
  output: string;
  error: string | null;
}

const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function encodeHtml(
  input: string,
  encodeUnicode = false
): HtmlEntityResult {
  if (!input.length) {
    return {
      success: false,
      output: "",
      error: "Please enter some text to encode.",
    };
  }

  try {
    const output = Array.from(input)
      .map((character) => {
        if (HTML_ENTITIES[character]) {
          return HTML_ENTITIES[character];
        }

        if (encodeUnicode && character.codePointAt(0)! > 127) {
          return `&#${character.codePointAt(0)};`;
        }

        return character;
      })
      .join("");

    return {
      success: true,
      output,
      error: null,
    };
  } catch {
    return {
      success: false,
      output: "",
      error: "Unable to encode HTML entities.",
    };
  }
}

export function decodeHtml(input: string): HtmlEntityResult {
  if (!input.length) {
    return {
      success: false,
      output: "",
      error: "Please enter some HTML entities to decode.",
    };
  }

  try {
    // A textarea decodes HTML character references without
    // interpreting decoded text as executable HTML elements.
    const textarea = document.createElement("textarea");
    textarea.innerHTML = input;

    return {
      success: true,
      output: textarea.value,
      error: null,
    };
  } catch {
    return {
      success: false,
      output: "",
      error: "Unable to decode HTML entities.",
    };
  }
}

export function processHtmlEntity(
  input: string,
  action: HtmlEntityAction,
  encodeUnicode = false
): HtmlEntityResult {
  return action === "encode"
    ? encodeHtml(input, encodeUnicode)
    : decodeHtml(input);
}
