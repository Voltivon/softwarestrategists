import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Step 1 of Phase 1 — scaffold only. Security headers land in Step 2.
  // Redirect map for legacy URLs lands at cutover (see CLAUDE.md §0).
  reactStrictMode: true,

  // Pin Turbopack's workspace root to this project, otherwise it walks up and
  // picks the user's home-level package-lock.json — which causes mis-watching
  // and the noisy "Next.js inferred your workspace root" warning.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
