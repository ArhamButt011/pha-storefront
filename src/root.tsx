import { useEffect, useState, type ReactNode } from "react";
import {
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useLocation,
  useRouteLoaderData,
  type ErrorResponse,
} from "react-router";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-400-italic.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";
import "@fontsource/barlow/latin-800.css";
import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-400-italic.css";
import "@fontsource/roboto/latin-500.css";
import "@fontsource/roboto/latin-600.css";
import "@fontsource/roboto/latin-700.css";
import "@fontsource/roboto/latin-700-italic.css";
import barlowBoldFont from "@fontsource/barlow/files/barlow-latin-700-normal.woff2?url";
import robotoRegularFont from "@fontsource/roboto/files/roboto-latin-400-normal.woff2?url";
import "./index.css";
import { VehicleProvider } from "@/context/VehicleContext";
import type { Route } from "./+types/root";
import { createServerStore } from "@/store/store";
import { getBrowserStore, startPersisting } from "@/store/browserStore";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { STRIP_URL_SECRETS_SCRIPT } from "@/lib/guestOrderAccess";
import { EMPTY_SEO_SETTINGS, LAYOUT_ROUTE_ID, NOINDEX_PATH_PREFIXES } from "@/constants/seo";
import { buildOrganizationJsonLd, safeJsonLd } from "@/lib/seo";
import type { LayoutSeoData } from "@/types/seo";

// Google Tag Manager as supplied by the SEO team; unset ID means no GTM.
const GTM_ID = import.meta.env.VITE_GTM_ID;
const GTM_SCRIPT = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;

// Product photos come from the API's host; absent on a relative API URL.
const UPLOADS_ORIGIN = /^https?:\/\/[^/]+/.exec(import.meta.env.VITE_API_URL ?? "")?.[0];

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const layoutData = useRouteLoaderData(LAYOUT_ROUTE_ID) as LayoutSeoData | undefined;
  const seo = layoutData?.seo ?? EMPTY_SEO_SETTINGS;
  const noindex = NOINDEX_PATH_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  return (
    <html lang="en-AU">
      <head>
        <meta charSet="UTF-8" />
        {/* Must run before GTM so its first page_view never carries the token. */}
        <script dangerouslySetInnerHTML={{ __html: STRIP_URL_SECRETS_SCRIPT }} />
        {GTM_ID && <script dangerouslySetInnerHTML={{ __html: GTM_SCRIPT }} />}
        {/* Search results show the 48px icon; Apple uses the 180px one. */}
        <link rel="icon" type="image/png" sizes="48x48" href="/branding/favicon-48.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/branding/favicon-32.png" />
        <link rel="apple-touch-icon" href="/branding/apple-touch-icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {noindex ? <meta name="robots" content="noindex,follow" /> : null}
        {seo.google_verification ? <meta name="google-site-verification" content={seo.google_verification} /> : null}
        {seo.bing_verification ? <meta name="msvalidate.01" content={seo.bing_verification} /> : null}
        {layoutData?.origin ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: safeJsonLd(buildOrganizationJsonLd(seo, layoutData.origin)) }}
          />
        ) : null}
        {/* Self-hosted; the two faces above the fold load before CSS asks. */}
        {UPLOADS_ORIGIN ? <link rel="preconnect" href={UPLOADS_ORIGIN} /> : null}
        <link rel="preload" href={barlowBoldFont} as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href={robotoRegularFont} as="font" type="font/woff2" crossOrigin="" />
        <Meta />
        <Links />
      </head>
      <body>
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  // Fresh store per server render, persisted singleton in the browser.
  const [store] = useState(() =>
    typeof document === "undefined" ? createServerStore() : getBrowserStore().store,
  );

  // In an effect, not the initializer, to avoid the #418 hydration race.
  useEffect(() => {
    startPersisting();
  }, []);

  return (
    <Provider store={store}>
      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <VehicleProvider>
        <TooltipProvider delayDuration={200}>
          <Outlet />
        </TooltipProvider>
      </VehicleProvider>
    </Provider>
  );
}

// Error pages get a real tab title and stay out of the index.
export function meta({ error }: Route.MetaArgs) {
  if (!error) return [];
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return [{ title: notFound ? "Page not found" : "Something went wrong" }, { name: "robots", content: "noindex,follow" }];
}

export function ErrorBoundary({ error }: { error: unknown }) {
  let status = 500;
  let message = "Something went wrong.";

  if (isRouteErrorResponse(error)) {
    const routeError = error as ErrorResponse;
    status = routeError.status;
    message =
      routeError.status === 404
        ? "This page could not be found."
        : routeError.statusText || message;
  }

  return (
    <main className="bg-bg-2">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center gap-4 px-4 pt-36 pb-20 text-center sm:px-6 lg:px-8">
        <p className="font-display text-7xl leading-none font-bold text-accent sm:text-8xl">{status}</p>
        <h1 className="font-display text-3xl font-bold text-fg sm:text-4xl">{message}</h1>
        <Button asChild className="mt-3">
          <Link to="/">Back to home</Link>
        </Button>
        {import.meta.env.DEV && error instanceof Error && (
          <pre className="mt-6 max-w-full overflow-auto rounded-lg border border-border bg-bg p-4 text-left text-xs text-fg-muted">
            {error.stack}
          </pre>
        )}
      </div>
    </main>
  );
}
