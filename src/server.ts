import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  const capturedError =
    consumeLastCapturedError() ??
    (globalThis as any).__lastSupabaseError ??
    (globalThis as any).__lastConsoleError;
  console.error(capturedError ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(
    renderErrorPage(
      String(
        (capturedError as any)?.message ||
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

export default {
  async fetch(request: Request, env: unknown, ctx: unknown): Promise<Response> {
    try {
      const handler = await getServerEntry();

      let interceptedError: any;
      const originalConsoleError = console.error;
      console.error = function (...args: any[]) {
        if (!interceptedError) interceptedError = args[0];
        originalConsoleError.apply(console, args);
      };

      const response = await handler.fetch(request, env, ctx);

      console.error = originalConsoleError;

      if (response.status >= 500 && interceptedError) {
        return new Response(
          renderErrorPage(`INTERCEPTED: ${interceptedError?.message || interceptedError}`),
          {
            status: 500,
            headers: { "content-type": "text/html; charset=utf-8" },
          },
        );
      }

      return normalizeCatastrophicSsrResponse(response);
    } catch (error: any) {
      console.error("Catastrophic SSR error:", error);
      return new Response(renderErrorPage(String(error?.message || error)), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
