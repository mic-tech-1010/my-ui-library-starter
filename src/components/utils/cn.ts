import type { ClassValue } from "./types";

export function cn(...values: ClassValue[]) {
  return values.flatMap((value) =>
    Array.isArray(value) ? value : [value]
  );
}