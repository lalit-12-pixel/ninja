import { processJson } from "@/lib/json/formatter";

export function minifyJson(input: string) {
  return processJson(input, "minify");
}