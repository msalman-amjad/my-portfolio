import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-B6nwnfqj.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { _ as useRouter, g as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { R as ArrowLeft, b as LoaderCircle, y as Lock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-DnLYIAiU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AuthPage() {
  const navigate = useNavigate();
  const router = useRouter();
  const [email, setEmail] = (0, import_react.useState)("");
  const [password, setPassword] = (0, import_react.useState)("");
  const [loading, setLoading] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    try {
      supabase.auth.getSession().then(({ data }) => {
        if (data.session)
          navigate({
            to: "/admin",
            replace: true,
          });
      });
    } catch {}
  }, [navigate]);
  const submit = async (e) => {
    e.preventDefault();
    if (!email || password.length < 8) {
      toast.error("Enter a valid email and a password with at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      const { data: signInData, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      console.log(
        "[Auth] Sign-in successful. User:",
        signInData.user?.id,
        "| Session expires:",
        signInData.session?.expires_at,
      );
      toast.success("Welcome back!");
      await router.invalidate();
      navigate({
        to: "/admin",
        replace: true,
      });
    } catch (err) {
      console.error("[Auth] Sign-in error:", err);
      toast.error("Invalid credentials, please try again.");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "flex min-h-screen items-center justify-center hero-bg px-4",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
        href: "/",
        className:
          "absolute left-6 top-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }),
          " Back to site",
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "glass-strong w-full max-w-md rounded-3xl p-8 shadow-glow animate-scale-in",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "mb-6 flex flex-col items-center text-center",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "rounded-2xl bg-primary/10 p-3 text-primary",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
                  className: "h-6 w-6",
                }),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                className: "mt-3 text-2xl font-bold",
                children: "Admin Access",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "mt-1 text-sm text-muted-foreground",
                children: "Sign in to manage your portfolio.",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
            onSubmit: submit,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                    className: "text-xs font-medium text-muted-foreground",
                    children: "Email",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                    type: "email",
                    required: true,
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    className:
                      "mt-1 w-full rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30",
                    placeholder: "you@example.com",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                    className: "text-xs font-medium text-muted-foreground",
                    children: "Password",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                    type: "password",
                    required: true,
                    minLength: 8,
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    className:
                      "mt-1 w-full rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30",
                    placeholder: "••••••••",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "mt-1 text-[11px] text-muted-foreground",
                    children: "Minimum 8 characters",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                type: "submit",
                disabled: loading,
                className:
                  "mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-60",
                children: [
                  loading &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                      className: "h-4 w-4 animate-spin",
                    }),
                  "Sign in",
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
//#endregion
export { AuthPage as component };
