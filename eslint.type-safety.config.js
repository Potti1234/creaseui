import tseslint from 'typescript-eslint'

import baseConfig, {
  typeSafetyRatchetFiles,
  typeSafetyRules,
} from './eslint.config.js'

/* Warning ratchet for the type-safety rules in the documentation app
   (src/docs, src/site, src/main.ts), the demo blocks and the vendored
   @pleat/core (re-vendored, not edited in place; see its VENDORED.md).
   `npm run lint:type-safety` fails when the warning count rises above the
   ceiling in package.json. Lower the ceiling when warnings are removed and
   never raise it to admit new assertions.

   The base configuration is reused without its rules, so its ignores and
   plugins stay in place (disable comments for other rules still resolve)
   while only the three type-safety rules are counted. */
export default tseslint.config(
  ...baseConfig.map(({ rules: _rules, ...config }) => config),
  {
    ignores: ['src/docs/tutorial/guide/**'],
  },
  {
    files: typeSafetyRatchetFiles,
    linterOptions: {
      reportUnusedDisableDirectives: 'off',
      reportUnusedInlineConfigs: 'off',
    },
    rules: Object.fromEntries(
      Object.entries(typeSafetyRules).map(([rule, setting]) => [
        rule,
        Array.isArray(setting) ? ['warn', ...setting.slice(1)] : 'warn',
      ]),
    ),
  },
)
