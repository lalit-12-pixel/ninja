
export type JsonAction = "format" | "minify" | "validate";

export interface JsonResult {
  success: boolean;
  output: string;
  error: string | null;
}

export function processJson(
  input: string,
  action: JsonAction
): JsonResult {
  if (!input.trim()) {
    return {
      success: false,
      output: "",
      error: "Please enter some JSON data.",
    };
  }

  try {
    const parsed = JSON.parse(input);

    if (action === "validate") {
      return {
        success: true,
        output: "Valid JSON! No syntax errors found.",
        error: null,
      };
    }

    const output =
      action === "format"
        ? JSON.stringify(parsed, null, 2)
        : JSON.stringify(parsed);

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
        error instanceof Error
          ? error.message
          : "Invalid JSON syntax.",
    };
  }
}
