# Agent Guidelines

## Code Conventions

- Each code directory must have an `index.ts` exposing only its public API. `test/unit/` is exempt: use an `index.ts` there only for shared exports, never as a placeholder.
- Use explicit named exports. Do not use `export *` or `export default`.
- Keep at most one class per file. Put standalone pure functions under `utils`.

## Working Rules

- State important assumptions. Ask before editing if ambiguity would change the result.
- Choose the simplest change that meets the request. Avoid speculative features, abstractions, and validation.
- Match local style. Leave unrelated code alone and remove only code your change makes unused.
- For multi-step work, state what you will verify. Reproduce bugs in tests when practical and report what passed or could not be verified.
