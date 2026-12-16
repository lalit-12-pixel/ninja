
export interface RegexMatch {
  value: string;
  index: number;
  end: number;
  groups: (string | undefined)[];
}

export interface RegexResult {
  success: boolean;
  matches: RegexMatch[];
  error: string | null;
}

const ALLOWED_FLAGS = new Set(["g", "i", "m", "s", "u"]);

export function testRegex(
  pattern: string,
  flags: string,
  input: string
): RegexResult {
  if (!pattern) {
    return {
      success: false,
      matches: [],
      error: "Please enter a regular expression.",
    };
  }

  if (!input) {
    return {
      success: false,
      matches: [],
      error: "Please enter some test text.",
    };
  }

  const suppliedFlags = [...flags];

  if (suppliedFlags.some((flag) => !ALLOWED_FLAGS.has(flag))) {
    return {
      success: false,
      matches: [],
      error: "Supported flags are g, i, m, s, and u.",
    };
  }

  if (new Set(suppliedFlags).size !== suppliedFlags.length) {
    return {
      success: false,
      matches: [],
      error: "Duplicate flags are not allowed.",
    };
  }

  try {
    // Global matching is enabled automatically to find every match.
    const regex = new RegExp(pattern, `${flags.replace(/g/g, "")}g`);
    const matches: RegexMatch[] = [];

    let match: RegExpExecArray | null;

    while ((match = regex.exec(input)) !== null) {
      matches.push({
        value: match[0],
        index: match.index,
        end: match.index + match[0].length,
        groups: match.slice(1),
      });

      if (matches.length >= 1000) {
        break;
      }

      // Advance manually for zero-length matches.
      if (match[0].length === 0) {
        if (regex.lastIndex >= input.length) {
          break;
        }

        const codePoint = input.codePointAt(regex.lastIndex);
        regex.lastIndex += codePoint !== undefined && codePoint > 0xffff ? 2 : 1;
      }
    }

    return {
      success: true,
      matches,
      error: null,
    };
  } catch (error) {
    return {
      success: false,
      matches: [],
      error:
        error instanceof Error
          ? error.message
          : "Invalid regular expression.",
    };
  }
}
