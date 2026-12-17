import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Vendored React Bits sources (components/reactbits/**) are kept close to upstream so they
    // can be diffed/updated. Their findings were reviewed and are not defects in this project:
    //  - react-hooks/refs, immutability, set-state-in-effect: React-Compiler-oriented rules that
    //    flag the "latest settings in a ref" pattern; safe because React Compiler is not enabled.
    //  - rules-of-hooks: false positive — GlowCursor has a local WebGL helper named `use()`.
    //  - no-img-element: MaskedHeading's <img> is a decorative mask texture, not content.
    files: ['components/reactbits/**'],
    linterOptions: { reportUnusedDisableDirectives: 'off' },
    rules: {
      'react-hooks/refs': 'off',
      'react-hooks/immutability': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/rules-of-hooks': 'off',
      '@next/next/no-img-element': 'off',
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
