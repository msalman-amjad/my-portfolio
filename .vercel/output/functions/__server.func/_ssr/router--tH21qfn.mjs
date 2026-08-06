import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-B6nwnfqj.mjs";
import {
  a as fetchSkills,
  i as fetchProjects,
  o as fetchWorkExperience,
  r as fetchProfile,
  t as fetchAcademics,
} from "./portfolio-BqnoFYWw.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import {
  _ as useRouter,
  c as HeadContent,
  d as Outlet,
  f as lazyRouteComponent,
  h as Link,
  k as redirect,
  m as createRootRouteWithContext,
  p as createFileRoute,
  s as Scripts,
  u as createRouter,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router--tH21qfn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DpWqWtNY.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context,
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error",
    },
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-7xl font-bold text-foreground",
          children: "404",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          className: "mt-4 text-xl font-semibold text-foreground",
          children: "Page not found",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children: "The page you're looking for doesn't exist or has been moved.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mt-6",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
            to: "/",
            className:
              "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
            children: "Go home",
          }),
        }),
      ],
    }),
  });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  (0, import_react.useEffect)(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-xl font-semibold tracking-tight text-foreground",
          children: "This page didn't load",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children: [
            "Something went wrong on our end. ",
            error?.message || "Unknown error occurred",
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-6 flex flex-wrap justify-center gap-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              onClick: () => {
                router.invalidate();
                reset();
              },
              className:
                "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
              children: "Try again",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
              href: "/",
              className:
                "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
              children: "Go home",
            }),
          ],
        }),
      ],
    }),
  });
}
var Route$5 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      { title: "Muhammad Salman | Software Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Muhammad Salman, a Full-Stack Software Engineer specializing in MERN stack, Next.js, and modern web applications.",
      },
      {
        name: "author",
        content: "Muhammad Salman",
      },
      {
        property: "og:title",
        content: "Muhammad Salman | Software Engineer Portfolio",
      },
      {
        property: "og:description",
        content:
          "Explore the projects, skills, and professional experience of Muhammad Salman, Full-Stack Developer.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: "https://your-production-url-here.com",
      },
      {
        property: "og:image",
        content: "/og-image.png",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
    links: [
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.ico?v=2",
      },
      {
        rel: "stylesheet",
        href: styles_default,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
function RootShell({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
    lang: "en",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", {
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
        children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})],
      }),
    ],
  });
}
function RootComponent() {
  const { queryClient } = Route$5.useRouteContext();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
    client: queryClient,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
        position: "top-right",
        theme: "system",
        richColors: true,
      }),
    ],
  });
}
var $$splitComponentImporter$4 = () => import("./cv-B_CKEPDx.mjs");
var Route$4 = createFileRoute("/cv")({
  head: () => ({
    meta: [
      { title: "CV / Resume" },
      {
        name: "description",
        content: "Professional CV",
      },
    ],
  }),
  loader: async ({ context: { queryClient } }) => {
    await Promise.all([
      queryClient.ensureQueryData({
        queryKey: ["profile"],
        queryFn: fetchProfile,
      }),
      queryClient.ensureQueryData({
        queryKey: ["academics"],
        queryFn: fetchAcademics,
      }),
      queryClient.ensureQueryData({
        queryKey: ["work"],
        queryFn: fetchWorkExperience,
      }),
      queryClient.ensureQueryData({
        queryKey: ["skills"],
        queryFn: fetchSkills,
      }),
      queryClient.ensureQueryData({
        queryKey: ["projects"],
        queryFn: fetchProjects,
      }),
    ]);
  },
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
});
var $$splitComponentImporter$3 = () => import("./auth-DnLYIAiU.mjs");
var Route$3 = createFileRoute("/auth")({
  ssr: false,
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
});
var $$splitComponentImporter$2 = () => import("./route-Di7iQBCH.mjs");
var Route$2 = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });
    return { user: data.user };
  },
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
});
var $$splitComponentImporter$1 = () => import("./routes-DgD43HU3.mjs");
var Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Muhammad Salman | Portfolio" },
      {
        name: "description",
        content: "Personal portfolio: selected projects, skills, and how to get in touch.",
      },
      {
        property: "og:title",
        content: "Muhammad Salman | Portfolio",
      },
      {
        property: "og:description",
        content: "Selected projects, skills, and ways to collaborate.",
      },
    ],
  }),
  loader: async ({ context: { queryClient } }) => {
    await Promise.all([
      queryClient.ensureQueryData({
        queryKey: ["profile"],
        queryFn: fetchProfile,
      }),
      queryClient.ensureQueryData({
        queryKey: ["academics"],
        queryFn: fetchAcademics,
      }),
      queryClient.ensureQueryData({
        queryKey: ["work"],
        queryFn: fetchWorkExperience,
      }),
      queryClient.ensureQueryData({
        queryKey: ["skills"],
        queryFn: fetchSkills,
      }),
      queryClient.ensureQueryData({
        queryKey: ["projects"],
        queryFn: fetchProjects,
      }),
    ]);
  },
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
});
var $$splitComponentImporter = () => import("./admin-Bsm_-pdu.mjs");
var Route = createFileRoute("/_authenticated/admin")({
  ssr: false,
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  head: () => ({ meta: [{ title: "Admin Dashboard | Muhammad Salman" }] }),
});
var CvRoute = Route$4.update({
  id: "/cv",
  path: "/cv",
  getParentRoute: () => Route$5,
});
var AuthRoute = Route$3.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$5,
});
var AuthenticatedRouteRoute = Route$2.update({
  id: "/_authenticated",
  getParentRoute: () => Route$5,
});
var IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$5,
});
var AuthenticatedRouteRouteChildren = {
  AuthenticatedAdminRoute: Route.update({
    id: "/admin",
    path: "/admin",
    getParentRoute: () => AuthenticatedRouteRoute,
  }),
};
var rootRouteChildren = {
  IndexRoute,
  AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(
    AuthenticatedRouteRouteChildren,
  ),
  AuthRoute,
  CvRoute,
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
  return createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });
};
//#endregion
export { getRouter };
