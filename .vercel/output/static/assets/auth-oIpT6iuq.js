import { f as e, l as t, r as n, t as r } from "./useRouter-CXJd0Kh0.js";
import { A as i, s as a, w as o } from "./index-C26BB139.js";
import { t as s } from "./arrow-left-CKTOVQ0d.js";
import { t as c } from "./loader-circle-tjYSHIag.js";
import { t as l } from "./lock-CWnrYKXt.js";
var u = e(t()),
  d = n();
function f() {
  let e = i(),
    t = r(),
    [n, f] = (0, u.useState)(``),
    [p, m] = (0, u.useState)(``),
    [h, g] = (0, u.useState)(!1);
  return (
    (0, u.useEffect)(() => {
      try {
        o.auth.getSession().then(({ data: t }) => {
          t.session && e({ to: `/admin`, replace: !0 });
        });
      } catch {}
    }, [e]),
    (0, d.jsxs)(`div`, {
      className: `flex min-h-screen items-center justify-center hero-bg px-4`,
      children: [
        (0, d.jsxs)(`a`, {
          href: `/`,
          className: `absolute left-6 top-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground`,
          children: [(0, d.jsx)(s, { className: `h-4 w-4` }), ` Back to site`],
        }),
        (0, d.jsxs)(`div`, {
          className: `glass-strong w-full max-w-md rounded-3xl p-8 shadow-glow animate-scale-in`,
          children: [
            (0, d.jsxs)(`div`, {
              className: `mb-6 flex flex-col items-center text-center`,
              children: [
                (0, d.jsx)(`div`, {
                  className: `rounded-2xl bg-primary/10 p-3 text-primary`,
                  children: (0, d.jsx)(l, { className: `h-6 w-6` }),
                }),
                (0, d.jsx)(`h1`, {
                  className: `mt-3 text-2xl font-bold`,
                  children: `Admin Access`,
                }),
                (0, d.jsx)(`p`, {
                  className: `mt-1 text-sm text-muted-foreground`,
                  children: `Sign in to manage your portfolio.`,
                }),
              ],
            }),
            (0, d.jsxs)(`form`, {
              onSubmit: async (r) => {
                if ((r.preventDefault(), !n || p.length < 8)) {
                  a.error(`Enter a valid email and a password with at least 8 characters.`);
                  return;
                }
                g(!0);
                try {
                  let { data: r, error: i } = await o.auth.signInWithPassword({
                    email: n,
                    password: p,
                  });
                  if (i) throw i;
                  (console.log(
                    `[Auth] Sign-in successful. User:`,
                    r.user?.id,
                    `| Session expires:`,
                    r.session?.expires_at,
                  ),
                    a.success(`Welcome back!`),
                    await t.invalidate(),
                    e({ to: `/admin`, replace: !0 }));
                } catch (e) {
                  (console.error(`[Auth] Sign-in error:`, e),
                    a.error(`Invalid credentials, please try again.`));
                } finally {
                  g(!1);
                }
              },
              className: `space-y-3`,
              children: [
                (0, d.jsxs)(`div`, {
                  children: [
                    (0, d.jsx)(`label`, {
                      className: `text-xs font-medium text-muted-foreground`,
                      children: `Email`,
                    }),
                    (0, d.jsx)(`input`, {
                      type: `email`,
                      required: !0,
                      value: n,
                      onChange: (e) => f(e.target.value),
                      className: `mt-1 w-full rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30`,
                      placeholder: `you@example.com`,
                    }),
                  ],
                }),
                (0, d.jsxs)(`div`, {
                  children: [
                    (0, d.jsx)(`label`, {
                      className: `text-xs font-medium text-muted-foreground`,
                      children: `Password`,
                    }),
                    (0, d.jsx)(`input`, {
                      type: `password`,
                      required: !0,
                      minLength: 8,
                      value: p,
                      onChange: (e) => m(e.target.value),
                      className: `mt-1 w-full rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30`,
                      placeholder: `••••••••`,
                    }),
                    (0, d.jsx)(`p`, {
                      className: `mt-1 text-[11px] text-muted-foreground`,
                      children: `Minimum 8 characters`,
                    }),
                  ],
                }),
                (0, d.jsxs)(`button`, {
                  type: `submit`,
                  disabled: h,
                  className: `mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-60`,
                  children: [h && (0, d.jsx)(c, { className: `h-4 w-4 animate-spin` }), `Sign in`],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
export { f as component };
