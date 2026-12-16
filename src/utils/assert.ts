/** Throws an L7 error if the condition is falsy. */
export function assert(condition: unknown, message: string, ErrorType = Error): asserts condition {
  if (!condition) throw new ErrorType(`[l7] ${message}`);
}
