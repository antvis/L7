export function asset(condition: unknown, message: string, ErrorType = Error): asserts condition {
  if (!condition) throw new ErrorType(`[l7] ${message}`);
}
