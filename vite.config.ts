// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { createRequire } from "module";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

// Resolve tslib's CJS entry to an absolute path at config-time so Rollup can
// bundle it inline. @supabase/functions-js imports tslib but Vercel's runtime
// doesn't have it. Using a rollupConfig plugin (not vite alias) ensures it only
// applies to the Nitro bundle stage, not the client/SSR Vite builds.
const _require = createRequire(import.meta.url);
const tslibPath = _require.resolve("tslib/modules/index.js");

export default defineConfig({
  vite: {
    plugins: [
      nitro({
        preset: "vercel",
        rollupConfig: {
          plugins: [
            {
              name: "resolve-tslib-cjs",
              resolveId(id: string) {
                if (id === "tslib") {
                  return { id: tslibPath, moduleSideEffects: false };
                }
              },
            },
          ],
        },
      }),
    ],
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});

