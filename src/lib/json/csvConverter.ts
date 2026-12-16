export interface CsvResult {
  success: boolean;
  output: string;
  error: string | null;
  rows: number;
  columns: number;
}

function escapeCsvValue(value: unknown): string {
  let text: string;

  if (value === null || value === undefined) {
    text = "";
  } else if (typeof value === "object") {
    text = JSON.stringify(value);
  } else {
    text = String(value);
  }

  // Escape quotes by doubling them, then quote fields containing
  // commas, double quotes, or line breaks.
  if (/[",\r\n]/.test(text)) {
    text = `"${text.replace(/"/g, '""')}"`;
  }

  return text;
}

export function convertJsonToCsv(input: string): CsvResult {
  if (!input.trim()) {
    return {
      success: false,
      output: "",
      error: "Please enter JSON data.",
      rows: 0,
      columns: 0,
    };
  }

  try {
    const parsed: unknown = JSON.parse(input);

    if (!Array.isArray(parsed)) {
      throw new Error("JSON must be an array of objects.");
    }

    if (parsed.length === 0) {
      return {
        success: true,
        output: "",
        error: null,
        rows: 0,
        columns: 0,
      };
    }

    if (
      !parsed.every(
        (item) =>
          item !== null &&
          typeof item === "object" &&
          !Array.isArray(item)
      )
    ) {
      throw new Error(
        "Every item in the JSON array must be an object."
      );
    }

    const records = parsed as Record<string, unknown>[];

    // Collect all keys, including keys that appear only in later objects.
    const headers = Array.from(
      new Set(records.flatMap((record) => Object.keys(record)))
    );

    if (headers.length === 0) {
      throw new Error("No object properties were found to create CSV columns.");
    }

    const headerRow = headers.map(escapeCsvValue).join(",");

    const dataRows = records.map((record) =>
      headers
        .map((header) => escapeCsvValue(record[header]))
        .join(",")
    );

    return {
      success: true,
      output: [headerRow, ...dataRows].join("\r\n"),
      error: null,
      rows: records.length,
      columns: headers.length,
    };
  } catch (error) {
    return {
      success: false,
      output: "",
      error:
        error instanceof Error
          ? error.message
          : "Unable to convert JSON to CSV.",
      rows: 0,
      columns: 0,
    };
  }
}