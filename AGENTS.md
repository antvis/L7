# Agent Guidelines

## Code Conventions

1. Every directory must have an `index.ts` that exports the public API of that directory. Keep it restrained: do not export anything that is not part of the API.
2. Do not use `export *`.
3. Do not use `export default`.
4. Keep it simple. Do not over-design, over-defend, or over-validate; make sure correct inputs work as expected.
5. A file may contain only one class. Pure functions that are not part of a class belong in a suitable file under `utils`.
