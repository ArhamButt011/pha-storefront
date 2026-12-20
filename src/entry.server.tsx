import { PassThrough } from "node:stream";
import type { EntryContext } from "react-router";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter } from "react-router";
import { renderToPipeableStream } from "react-dom/server";
import { WWW_PREFIX } from "@/constants/seo";
import { getOrigin } from "@/lib/seo";

const STREAM_TIMEOUT_MS = 10_000;

// One address per page: www and the bare domain both reach this server.
function wwwRedirect(request: Request): Response | null {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  const origin = getOrigin(request);
  // A store pinned to www by PUBLIC_ORIGIN must not redirect to itself.
  if (!WWW_PREFIX.test(host) || new URL(origin).host === host) return null;
  const { pathname, search } = new URL(request.url);
  return new Response(null, { status: 301, headers: { Location: `${origin}${pathname}${search}` } });
}

export default function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  routerContext: EntryContext,
) {
  const moved = wwwRedirect(request);
  if (moved) return moved;

  return new Promise<Response>((resolve, reject) => {
    let shellRendered = false;

    const { pipe, abort } = renderToPipeableStream(
      <ServerRouter context={routerContext} url={request.url} />,
      {
        onShellReady() {
          shellRendered = true;
          responseHeaders.set("Content-Type", "text/html");

          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);

          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode,
            }),
          );

          pipe(body);
        },
        onShellError(error: unknown) {
          reject(error);
        },
        onError(error: unknown) {
          responseStatusCode = 500;
          // Aborted requests fail before the shell; only log later errors.
          if (shellRendered) console.error(error);
        },
      },
    );

    setTimeout(abort, STREAM_TIMEOUT_MS);
  });
}
