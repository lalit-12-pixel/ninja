
export type TimestampUnit = "seconds" | "milliseconds";

export interface TimestampResult {
  success: boolean;
  timestamp: number;
  milliseconds: number;
  seconds: number;
  utc: string;
  local: string;
  error: string | null;
}

export interface DateConversionResult {
  success: boolean;
  seconds: number;
  milliseconds: number;
  utc: string;
  local: string;
  error: string | null;
}

function formatDate(date: Date) {
  return {
    utc: date.toISOString(),
    local: date.toLocaleString(),
  };
}

export function convertTimestamp(
  input: string,
  unit: TimestampUnit | "auto" = "auto"
): TimestampResult {
  const trimmed = input.trim();

  if (!trimmed) {
    return {
      success: false,
      timestamp: 0,
      milliseconds: 0,
      seconds: 0,
      utc: "",
      local: "",
      error: "Please enter a Unix timestamp.",
    };
  }

  const timestamp = Number(trimmed);

  if (!Number.isFinite(timestamp)) {
    return {
      success: false,
      timestamp: 0,
      milliseconds: 0,
      seconds: 0,
      utc: "",
      local: "",
      error: "Enter a valid numeric timestamp.",
    };
  }

  const detectedUnit: TimestampUnit =
    unit === "auto"
      ? Math.abs(timestamp) >= 1e12
        ? "milliseconds"
        : "seconds"
      : unit;

  const milliseconds =
    detectedUnit === "seconds" ? timestamp * 1000 : timestamp;

  const date = new Date(milliseconds);

  if (Number.isNaN(date.getTime())) {
    return {
      success: false,
      timestamp,
      milliseconds: 0,
      seconds: 0,
      utc: "",
      local: "",
      error: "Timestamp is outside the supported date range.",
    };
  }

  return {
    success: true,
    timestamp,
    milliseconds: date.getTime(),
    seconds: Math.floor(date.getTime() / 1000),
    ...formatDate(date),
    error: null,
  };
}

export function convertDateToTimestamp(
  input: string
): DateConversionResult {
  if (!input.trim()) {
    return {
      success: false,
      seconds: 0,
      milliseconds: 0,
      utc: "",
      local: "",
      error: "Please select a date and time.",
    };
  }

  const milliseconds = new Date(input).getTime();

  if (!Number.isFinite(milliseconds)) {
    return {
      success: false,
      seconds: 0,
      milliseconds: 0,
      utc: "",
      local: "",
      error: "Please enter a valid date and time.",
    };
  }

  const date = new Date(milliseconds);

  return {
    success: true,
    seconds: Math.floor(milliseconds / 1000),
    milliseconds,
    ...formatDate(date),
    error: null,
  };
}
