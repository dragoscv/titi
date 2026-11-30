import { defineConfig } from "vitest/config";

// One entry point for the workspace's Vitest suites. Each package keeps its own
// vitest.config.ts (its coverage include/exclude and ratcheting thresholds); the
// root only lists them, so a `vitest` run from the repository root runs them all.
// https://vitest.dev/guide/projects
export default defineConfig({
  test: {
    projects: ["apps/backend", "packages/app-ui"],
  },
});
