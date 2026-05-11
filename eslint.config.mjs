// Flat config for ESLint 9. Imports `eslint-config-next` directly as a
// flat-config array (CJS interop) rather than via the FlatCompat shim — the
// shim trips a "Converting circular structure to JSON" error against Next 16's
// shared plugin objects.
import nextConfig from "eslint-config-next";

const eslintConfig = [
  ...nextConfig,
  {
    ignores: [".next/**", "node_modules/**"],
  },
];

export default eslintConfig;
