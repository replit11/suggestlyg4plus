# Master Sweep — How it works

The Sweep runs in this order:

1. Install deps (CI-safe)
2. Format with Prettier
3. ESLint (auto-fix then re-run)
4. TypeScript type-check
5. Unit tests (Vitest)
6. Security audit (and fix)
7. Build
8. Health checks

## Commands

- `npm run sweep` — full pipeline
- `npm run dns:check -- <domain>` — DNS + HTTPS reachability
- `npm run health` — ping key endpoints

## Tips for Common Crashes

- **undefined is not iterable / reading 'add'** → add guards and defaults:
  ```ts
  const set = new Set(arr ?? []);
  set.add?.(value);
  ```

* Ensure hooks only run in components; guard `window` access for SSR.
* If build fails only in CI, check case-sensitive imports and missing env vars.
