//#region node_modules/.nitro/vite/services/ssr/index.js
var lastCapturedError;
var TTL_MS = 5e3;
function record(error) {
  lastCapturedError = {
    error,
    at: Date.now(),
  };
}
if (typeof globalThis.addEventListener === "function") {
  globalThis.addEventListener("error", (event) => record(event.error ?? event));
  globalThis.addEventListener("unhandledrejection", (event) => record(event.reason));
}
var originalConsoleError = console.error;
console.error = function (...args) {
  globalThis.__lastConsoleError = args[0] || args[1];
  originalConsoleError.apply(console, args);
};
function consumeLastCapturedError() {
  if (!lastCapturedError) return void 0;
  if (Date.now() - lastCapturedError.at > TTL_MS) {
    lastCapturedError = void 0;
    return;
  }
  const { error } = lastCapturedError;
  lastCapturedError = void 0;
  return error;
}
function renderErrorPage(errorStr = "") {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. ERROR: ${errorStr}</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
var serverEntryPromise;
async function getServerEntry() {
  if (!serverEntryPromise)
    serverEntryPromise = import("./server-G8PAe_XK.mjs").then((m) => m.default ?? m);
  return serverEntryPromise;
}
async function normalizeCatastrophicSsrResponse(response) {
  if (response.status < 500) return response;
  if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"'))
    return response;
  const capturedError =
    consumeLastCapturedError() ?? globalThis.__lastSupabaseError ?? globalThis.__lastConsoleError;
  console.error(capturedError ?? /* @__PURE__ */ new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(
    renderErrorPage(
      String(
        capturedError?.message ||
          (capturedError && typeof capturedError === "object"
            ? JSON.stringify(capturedError)
            : capturedError) ||
          `h3 swallowed SSR error: ${body}`,
      ),
    ),
    {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    },
  );
}
var server_default = {
  async fetch(request, env, ctx) {
    try {
      const handler = await getServerEntry();
      let interceptedError;
      const originalConsoleError = console.error;
      console.error = function (...args) {
        if (!interceptedError) interceptedError = args[0];
        originalConsoleError.apply(console, args);
      };
      const response = await handler.fetch(request, env, ctx);
      console.error = originalConsoleError;
      if (response.status >= 500 && interceptedError)
        return new Response(
          renderErrorPage(`INTERCEPTED: ${interceptedError?.message || interceptedError}`),
          {
            status: 500,
            headers: { "content-type": "text/html; charset=utf-8" },
          },
        );
      return normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error("Catastrophic SSR error:", error);
      return new Response(renderErrorPage(String(error?.message || error)), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
//#endregion
export { server_default as default, renderErrorPage as t };
