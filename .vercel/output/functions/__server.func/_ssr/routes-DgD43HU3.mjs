import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-B6nwnfqj.mjs";
import {
  a as fetchSkills,
  i as fetchProjects,
  o as fetchWorkExperience,
  r as fetchProfile,
  t as fetchAcademics,
} from "./portfolio-BqnoFYWw.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import {
  A as ExternalLink,
  D as Github,
  E as GraduationCap,
  L as Briefcase,
  M as ChevronRight,
  N as ChevronLeft,
  _ as Mail,
  c as Sparkles,
  g as Menu,
  h as MessageCircle,
  k as FileText,
  l as Search,
  m as Moon,
  o as Sun,
  p as Phone,
  t as X,
  w as Images,
  x as Linkedin,
  y as Lock,
  z as ArrowDown,
} from "../_libs/lucide-react.mjs";
import { u as format } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DgD43HU3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useTheme() {
  const [theme, setTheme] = (0, import_react.useState)(() => {
    if (typeof window === "undefined") return "dark";
    const stored = localStorage.getItem("theme");
    if (stored) return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  (0, import_react.useEffect)(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return {
    theme,
    toggle: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
  };
}
var NAV = [
  {
    id: "home",
    label: "Home",
  },
  {
    id: "skills",
    label: "Skills",
  },
  {
    id: "education",
    label: "Education",
  },
  {
    id: "projects",
    label: "Projects",
  },
  {
    id: "contact",
    label: "Contact",
  },
];
function Header() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = (0, import_react.useState)(false);
  const [scrolled, setScrolled] = (0, import_react.useState)(false);
  const [isAuthed, setIsAuthed] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  (0, import_react.useEffect)(() => {
    supabase.auth.getSession().then(({ data }) => {
      setIsAuthed(!!data.session);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthed(!!session);
    });
    return () => subscription.unsubscribe();
  }, []);
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el)
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    setOpen(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
    className: cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "py-2" : "py-4",
    ),
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "mx-auto max-w-6xl px-4",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className:
            "glass-strong flex items-center justify-between rounded-2xl px-4 py-3 shadow-glow",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              onClick: () => scrollTo("home"),
              className: "text-lg font-bold tracking-tight gradient-text",
              children: "◆ Portfolio",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
              className: "hidden md:flex items-center gap-1",
              children: NAV.map((n) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "a",
                  {
                    href: `#${n.id}`,
                    onClick: (e) => {
                      e.preventDefault();
                      scrollTo(n.id);
                    },
                    className:
                      "rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                    children: n.label,
                  },
                  n.id,
                ),
              ),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center gap-1",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                  onClick: toggle,
                  "aria-label": "Toggle theme",
                  className:
                    "rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                  children:
                    theme === "dark"
                      ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4" })
                      : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4" }),
                }),
                isAuthed &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                    to: "/admin",
                    "aria-label": "Admin",
                    className:
                      "hidden md:inline-flex rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
                      className: "h-4 w-4",
                    }),
                  }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                  onClick: () => setOpen((v) => !v),
                  "aria-label": "Menu",
                  className:
                    "md:hidden rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground",
                  children: open
                    ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
                    : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" }),
                }),
              ],
            }),
          ],
        }),
        open &&
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "glass mt-2 rounded-2xl p-2 md:hidden animate-fade-in",
            children: [
              NAV.map((n) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "a",
                  {
                    href: `#${n.id}`,
                    onClick: (e) => {
                      e.preventDefault();
                      scrollTo(n.id);
                    },
                    className:
                      "block w-full rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-secondary",
                    children: n.label,
                  },
                  n.id,
                ),
              ),
              isAuthed &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                  to: "/admin",
                  onClick: () => setOpen(false),
                  className:
                    "block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary",
                  children: "Admin",
                }),
            ],
          }),
      ],
    }),
  });
}
function useTyping(words, speed = 80, pause = 2500) {
  const [text, setText] = (0, import_react.useState)("");
  const [i, setI] = (0, import_react.useState)(0);
  const [deleting, setDeleting] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (!words.length) return;
    const currentWord = words[i % words.length];
    const timeout = setTimeout(
      () => {
        if (!deleting)
          if (text !== currentWord) setText(currentWord.slice(0, text.length + 1));
          else setDeleting(true);
        else if (text !== "") setText(currentWord.slice(0, text.length - 1));
        else {
          setDeleting(false);
          setI((prev) => prev + 1);
        }
      },
      deleting ? 35 : text === currentWord ? pause : speed,
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, i, words, speed, pause]);
  return text;
}
function Hero({ profile }) {
  const cleanRolesArray = (0, import_react.useMemo)(() => {
    return typeof profile?.roles === "string"
      ? profile.roles
          .split(",")
          .map((s) => s.replace(/[[\]"]/g, "").trim())
          .filter(Boolean)
      : Array.isArray(profile?.roles)
        ? profile.roles
            .map((s) => (typeof s === "string" ? s.replace(/[[\]"]/g, "").trim() : s))
            .filter(Boolean)
        : [];
  }, [profile?.roles]);
  const typed = useTyping(
    (0, import_react.useMemo)(() => {
      return cleanRolesArray.length > 0
        ? cleanRolesArray
        : profile?.title
          ? [profile.title]
          : ["Welcome to my portfolio", "Web Developer"];
    }, [cleanRolesArray, profile?.title]),
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    id: "home",
    className: "relative min-h-screen overflow-hidden hero-bg pt-32 pb-20",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "mx-auto max-w-6xl px-4",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "flex flex-col gap-6 md:grid md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12 animate-fade-in",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex flex-col gap-4",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex flex-row justify-between items-start w-full md:block",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "space-y-2 flex-1 pr-4",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
                        className: "text-4xl font-bold leading-[1.1] tracking-tight md:text-7xl",
                        children: [
                          "Hi, I'm ",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className: "gradient-text",
                            children: profile?.full_name ?? "There",
                          }),
                        ],
                      }),
                      profile?.title &&
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                          className: "text-lg font-medium text-foreground/80 md:text-3xl",
                          children: profile.title,
                        }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-base text-muted-foreground md:text-2xl",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "text-foreground font-medium typing-caret",
                          children: typed || "\xA0",
                        }),
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "relative w-32 h-32 shrink-0 md:hidden",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className:
                          "absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 via-accent/30 to-accent-2/30 blur-3xl",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className:
                          "glass-strong relative h-full w-full overflow-hidden rounded-full shadow-glow animate-scale-in",
                        children: profile?.avatar_url
                          ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                              src: profile.avatar_url,
                              alt: `${profile?.full_name ?? "My"} professional headshot avatar`,
                              loading: "lazy",
                              className: "h-full w-full object-cover",
                            })
                          : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                              className:
                                "flex h-full w-full items-center justify-center text-5xl font-bold gradient-text",
                              children: profile?.full_name?.charAt(0) ?? "S",
                            }),
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "max-w-xl text-base leading-relaxed text-muted-foreground",
                children: profile?.bio ?? "",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex flex-wrap items-center gap-3 pt-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                    to: "/cv",
                    className:
                      "inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] active:scale-100",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
                        className: "h-4 w-4",
                      }),
                      " View my detailed CV",
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                    href: "#projects",
                    onClick: (e) => {
                      e.preventDefault();
                      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                    },
                    className:
                      "glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]",
                    children: [
                      "Explore my software projects ",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
                        className: "h-4 w-4",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center gap-2 pl-2",
                    children: [
                      profile.github_url &&
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialIcon, {
                          href: profile.github_url,
                          label: "GitHub Profile",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {
                            className: "h-4 w-4",
                          }),
                        }),
                      profile.linkedin_url &&
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialIcon, {
                          href: profile.linkedin_url,
                          label: "LinkedIn Profile",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, {
                            className: "h-4 w-4",
                          }),
                        }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "relative hidden md:block mx-auto aspect-square w-full max-w-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className:
                  "absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 via-accent/30 to-accent-2/30 blur-3xl",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className:
                  "glass-strong relative h-full w-full overflow-hidden rounded-[2rem] shadow-glow animate-scale-in",
                children: profile?.avatar_url
                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                      src: profile.avatar_url,
                      alt: `${profile?.full_name ?? "My"} professional headshot avatar`,
                      loading: "lazy",
                      className: "h-full w-full object-cover",
                    })
                  : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className:
                        "flex h-full w-full items-center justify-center text-7xl font-bold gradient-text",
                      children: profile?.full_name?.charAt(0) ?? "S",
                    }),
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
function SocialIcon({ href, label, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
    href,
    target: "_blank",
    rel: "noreferrer",
    "aria-label": label,
    className: "group relative glass rounded-xl p-3 transition-transform hover:scale-110",
    children: [
      children,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
        className:
          "pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 rounded-md bg-foreground px-2 py-1 text-[10px] font-medium text-background opacity-0 transition-opacity group-hover:opacity-100",
        children: label,
      }),
    ],
  });
}
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
    type,
    className: cn(
      "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      className,
    ),
    ref,
    ...props,
  });
});
Input.displayName = "Input";
function SectionHeader({ kicker, title, subtitle }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "mx-auto mb-12 max-w-2xl text-center",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
        className: "text-xs font-semibold uppercase tracking-[0.2em] text-primary",
        children: kicker,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
        className: "mt-2 text-3xl font-bold tracking-tight md:text-5xl",
        children: title,
      }),
      subtitle &&
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-3 text-muted-foreground",
          children: subtitle,
        }),
    ],
  });
}
var EducationSection = (0, import_react.memo)(function EducationSection({ items }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    id: "education",
    className: "py-24",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "mx-auto max-w-5xl px-4",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
          kicker: "Journey",
          title: "Academic Record",
          subtitle: "A timeline of learning, milestones, and growth.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "relative",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className:
                "absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
              className: "space-y-10",
              children: items.map((it, idx) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "li",
                  {
                    className: `relative md:grid md:grid-cols-2 md:gap-12 ${idx % 2 ? "md:[&>*:first-child]:order-2" : ""}`,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: `pl-12 md:pl-0 ${idx % 2 ? "md:pl-12" : "md:pr-12 md:text-right"}`,
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "glass card-hover rounded-2xl p-6",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className:
                                "inline-flex items-center gap-2 text-xs font-semibold text-primary",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
                                  className: "h-4 w-4",
                                }),
                                it.is_ongoing
                                  ? `${it.start_date} - Present (Expected: ${it.end_date})`
                                  : `${it.start_date} - ${it.end_date}`,
                              ],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                              className: "mt-2 text-lg font-bold",
                              children: it.degree,
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className: "text-sm text-muted-foreground",
                              children: it.institution,
                            }),
                            it.cgpa &&
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                className: "mt-2 text-sm font-medium text-primary/80",
                                children: [
                                  it.score_type === "Grade" ? "Grade" : "CGPA",
                                  ": ",
                                  it.cgpa,
                                ],
                              }),
                            it.achievements &&
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "mt-3 text-sm text-muted-foreground",
                                children: it.achievements,
                              }),
                          ],
                        }),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className:
                          "absolute left-4 md:left-1/2 top-6 -translate-x-1/2 h-4 w-4 rounded-full bg-primary shadow-glow",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "hidden md:block",
                      }),
                    ],
                  },
                  it.id,
                ),
              ),
            }),
          ],
        }),
      ],
    }),
  });
});
var WorkExperienceSection = (0, import_react.memo)(function WorkExperienceSection({ items }) {
  if (!items || items.length === 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    id: "work",
    className: "py-24",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "mx-auto max-w-5xl px-4",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
          kicker: "Career",
          title: "Work Experience",
          subtitle: "Professional history and impactful roles.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "relative",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className:
                "absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
              className: "space-y-8",
              children: items.map((it) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "li",
                  {
                    className: "relative pl-16 md:pl-20",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className:
                          "absolute left-4 md:left-8 top-6 -translate-x-1/2 h-4 w-4 rounded-full bg-primary shadow-glow",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "glass card-hover rounded-2xl p-6 text-left",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className:
                              "inline-flex items-center gap-2 text-xs font-semibold text-primary",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, {
                                className: "h-4 w-4",
                              }),
                              it.is_ongoing
                                ? `${it.start_date} - Present`
                                : `${it.start_date} - ${it.end_date}`,
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                            className: "mt-2 text-lg font-bold text-left",
                            children: it.job_title,
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className: "text-sm font-medium text-foreground text-left",
                            children: it.company,
                          }),
                          it.description &&
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className:
                                "mt-3 text-sm text-muted-foreground whitespace-pre-line text-left",
                              children: it.description,
                            }),
                        ],
                      }),
                    ],
                  },
                  it.id,
                ),
              ),
            }),
          ],
        }),
      ],
    }),
  });
});
var SkillsSection = (0, import_react.memo)(function SkillsSection({ skills }) {
  if (!skills || skills.length === 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    id: "skills",
    className: "py-24",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "mx-auto max-w-5xl px-4",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
          kicker: "Toolbox",
          title: "Skills & Expertise",
          subtitle: "The technologies I reach for to ship great products.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "flex flex-wrap gap-3 justify-center",
          children: skills.map((s) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "span",
              {
                className:
                  "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 hover:scale-105 transition-all duration-200 cursor-default",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
                    className: "h-3.5 w-3.5 opacity-70",
                  }),
                  s.name,
                ],
              },
              s.id,
            ),
          ),
        }),
      ],
    }),
  });
});
var LanguagesSection = (0, import_react.memo)(function LanguagesSection({ languages }) {
  if (!languages || languages.length === 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    id: "languages",
    className: "py-24",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "mx-auto max-w-6xl px-4",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
          kicker: "Linguistics",
          title: "Languages",
          subtitle: "The languages I speak and my proficiency.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "glass card-hover rounded-2xl p-6",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
            children: languages.map((lang, idx) =>
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "div",
                {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "mb-2 flex items-center justify-between",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                          className: "text-sm font-medium",
                          children: [
                            lang.name,
                            " ",
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                              className: "text-muted-foreground font-normal ml-1",
                              children: ["— ", lang.proficiency],
                            }),
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                          className: "text-xs font-semibold text-primary",
                          children: [lang.percentage, "%"],
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className:
                        "h-2 overflow-hidden rounded-full bg-muted/50 border border-border/50",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className:
                          "h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out print:shadow-[inset_0_0_0_1000px_var(--color-primary)]",
                        style: { width: `${lang.percentage}%` },
                      }),
                    }),
                  ],
                },
                idx,
              ),
            ),
          }),
        }),
      ],
    }),
  });
});
var getTechArray = (tech) => {
  if (!tech) return [];
  if (Array.isArray(tech)) return tech.map((s) => String(s).trim()).filter(Boolean);
  if (typeof tech === "string") {
    const trimmed = tech.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]"))
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map((s) => String(s).trim()).filter(Boolean);
      } catch {}
    return trimmed
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};
/** Ensures a URL has an http/https scheme so it routes externally. */
var formatExternalUrl = (url) => {
  if (!url) return "";
  const trimmed = url.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  return `https://${trimmed}`;
};
function ProjectsSection({ projects }) {
  const [active, setActive] = (0, import_react.useState)(null);
  const [categorySearch, setCategorySearch] = (0, import_react.useState)("");
  const sortedProjects = (0, import_react.useMemo)(() => {
    return [...projects].sort((a, b) => {
      if (!a.project_date) return 1;
      if (!b.project_date) return -1;
      return new Date(b.project_date).getTime() - new Date(a.project_date).getTime();
    });
  }, [projects]);
  const filteredProjects = (0, import_react.useMemo)(() => {
    return sortedProjects.filter((p) => {
      if (!categorySearch.trim()) return true;
      return (p.category?.name || "").toLowerCase().includes(categorySearch.trim().toLowerCase());
    });
  }, [sortedProjects, categorySearch]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
    id: "projects",
    className: "py-24",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mx-auto max-w-6xl px-4",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
            kicker: "Showcase",
            title: "Selected Projects",
            subtitle: "Click any card to see the full story.",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "mb-10 max-w-md mx-auto",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "relative",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
                  className:
                    "absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground z-10 pointer-events-none",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                  value: categorySearch,
                  onChange: (e) => setCategorySearch(e.target.value),
                  placeholder: "Search projects by category (e.g., Website, Desktop App)",
                  className: "w-full glass shadow-sm pl-12 h-12 rounded-full text-base relative",
                }),
              ],
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
            children: filteredProjects.map((p) => {
              const carouselImages = p.project_images?.length ? p.project_images : p.images;
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "article",
                {
                  onClick: () => setActive(p),
                  tabIndex: 0,
                  role: "button",
                  onKeyDown: (e) => {
                    if (e.key === "Enter" || e.key === " ") setActive(p);
                  },
                  className:
                    "glass card-hover group overflow-hidden rounded-2xl text-left cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "relative aspect-video overflow-hidden",
                      children: [
                        p.cover_image
                          ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                              src: p.cover_image,
                              alt: `${p.title} project interface screenshot`,
                              loading: "lazy",
                              className:
                                "h-full w-full object-contain transition-transform duration-500 group-hover:scale-110",
                            })
                          : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                              className:
                                "h-full w-full bg-gradient-to-br from-primary/30 to-accent/30",
                            }),
                        carouselImages.length > 0 &&
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                            className:
                              "absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, {
                                className: "h-3 w-3",
                              }),
                              " ",
                              carouselImages.length,
                            ],
                          }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "p-6",
                      children: [
                        p.category &&
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "inline-block mb-3 rounded-full bg-primary/10 text-primary border border-primary/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest",
                            children: p.category.name,
                          }),
                        p.project_date &&
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "inline-block mb-3 ml-2 rounded-full bg-secondary text-secondary-foreground border border-secondary/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest",
                            children: format(new Date(p.project_date), "MMM d, yyyy"),
                          }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                          className: "text-xl font-bold group-hover:text-primary transition-colors",
                          children: p.title,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className: "mt-2 line-clamp-3 text-sm text-muted-foreground",
                          children: p.description,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "mt-3 flex flex-wrap gap-1.5",
                          children: getTechArray(p.technologies)
                            .slice(0, 4)
                            .map((t) =>
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "span",
                                {
                                  className:
                                    "rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground",
                                  children: t,
                                },
                                t,
                              ),
                            ),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "mt-4 flex items-center gap-3 text-xs",
                          children: [
                            p.live_url &&
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                className: "inline-flex items-center gap-1 text-primary",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
                                    className: "h-3 w-3",
                                  }),
                                  " Live",
                                ],
                              }),
                            p.linkedin_video_url &&
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                className: "inline-flex items-center gap-1 text-[#0A66C2]",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, {
                                    className: "h-3 w-3",
                                  }),
                                  " Walkthrough",
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                p.id,
              );
            }),
          }),
        ],
      }),
      active &&
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectModal, {
          project: active,
          onClose: () => setActive(null),
        }),
    ],
  });
}
function ProjectModal({ project, onClose }) {
  const carouselImages = (0, import_react.useMemo)(() => {
    return project.project_images?.length
      ? project.project_images
      : project.images.length
        ? project.images
        : project.cover_image
          ? [project.cover_image]
          : [];
  }, [project.project_images, project.images, project.cover_image]);
  const [idx, setIdx] = (0, import_react.useState)(0);
  const prev = (0, import_react.useCallback)(
    () => setIdx((i) => (i - 1 + carouselImages.length) % carouselImages.length),
    [carouselImages.length],
  );
  const next = (0, import_react.useCallback)(
    () => setIdx((i) => (i + 1) % carouselImages.length),
    [carouselImages.length],
  );
  (0, import_react.useEffect)(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [prev, next, onClose]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-0 z-[100] flex items-center justify-center bg-background/70 p-4 backdrop-blur-md animate-fade-in",
    onClick: onClose,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "glass-strong relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl shadow-glow animate-scale-in",
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
          onClick: onClose,
          className:
            "absolute right-4 top-4 z-10 rounded-full bg-background/80 p-2 backdrop-blur transition-transform hover:scale-110",
          "aria-label": "Close",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }),
        }),
        carouselImages.length > 0 &&
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className:
              "relative aspect-video overflow-hidden rounded-t-3xl select-none bg-black/80 dark:bg-black",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "relative h-full w-full",
                children: carouselImages.map((src, i) =>
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "img",
                    {
                      src,
                      alt: `${project.title} — interface screenshot ${i + 1}`,
                      loading: "lazy",
                      className: `absolute inset-0 h-full w-full object-contain transition-all duration-500 ${i === idx ? "opacity-100 scale-100" : "opacity-0 scale-[1.02] pointer-events-none"}`,
                    },
                    src,
                  ),
                ),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className:
                  "pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent",
              }),
              carouselImages.length > 1 &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                      onClick: prev,
                      className:
                        "absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white backdrop-blur-sm transition-all hover:scale-110 hover:bg-black/70",
                      "aria-label": "Previous image",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
                        className: "h-5 w-5",
                      }),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                      onClick: next,
                      className:
                        "absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white backdrop-blur-sm transition-all hover:scale-110 hover:bg-black/70",
                      "aria-label": "Next image",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
                        className: "h-5 w-5",
                      }),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className:
                        "absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5",
                      children: carouselImages.map((_, i) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          "button",
                          {
                            onClick: () => setIdx(i),
                            "aria-label": `Go to image ${i + 1}`,
                            className: `rounded-full transition-all duration-300 ${i === idx ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/50 hover:bg-white/80"}`,
                          },
                          i,
                        ),
                      ),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                      className:
                        "absolute top-3 right-12 rounded-full bg-black/50 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm",
                      children: [idx + 1, " / ", carouselImages.length],
                    }),
                  ],
                }),
            ],
          }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "space-y-5 p-6 md:p-8",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                project.project_date &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className:
                      "inline-block mb-2 rounded-full bg-secondary text-secondary-foreground border border-secondary/20 px-3 py-1 text-xs font-bold uppercase tracking-widest",
                    children: format(new Date(project.project_date), "MMMM d, yyyy"),
                  }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                  className: "text-2xl font-bold md:text-3xl",
                  children: project.title,
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "flex flex-wrap gap-1.5",
              children: getTechArray(project.technologies).map((t) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "span",
                  {
                    className:
                      "rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground",
                    children: t,
                  },
                  t,
                ),
              ),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
              className: "whitespace-pre-line leading-relaxed text-sm",
              children: project.description,
            }),
            project.linkedin_video_url &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                href: formatExternalUrl(project.linkedin_video_url),
                target: "_blank",
                rel: "noreferrer noopener",
                className:
                  "group flex items-center gap-3 rounded-2xl border border-[#0A66C2]/40 bg-[#0A66C2]/10 px-5 py-4 transition-all hover:border-[#0A66C2]/70 hover:bg-[#0A66C2]/20 hover:shadow-lg",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A66C2] text-white shadow-md transition-transform group-hover:scale-110",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, {
                      className: "h-5 w-5",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex-1",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                        className: "text-sm font-semibold text-[#0A66C2]",
                        children: ["View ", project.title, " LinkedIn Walkthrough"],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-xs text-muted-foreground mt-0.5",
                        children: "To view the walkthrough video please visit my LinkedIn post →",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
                    className:
                      "h-4 w-4 shrink-0 text-[#0A66C2] opacity-60 group-hover:opacity-100 transition-opacity",
                  }),
                ],
              }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex flex-wrap gap-2 pt-2",
              children: [
                project.live_url &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                    target: "_blank",
                    rel: "noopener noreferrer",
                    href: formatExternalUrl(project.live_url),
                    className:
                      "inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:scale-[1.03] transition-transform",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
                        className: "h-4 w-4",
                      }),
                      " View deployed ",
                      project.title,
                      " application",
                    ],
                  }),
                project.github_url &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                    target: "_blank",
                    rel: "noopener noreferrer",
                    href: formatExternalUrl(project.github_url),
                    className:
                      "glass inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold hover:scale-[1.03] transition-transform",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "h-4 w-4" }),
                      " View ",
                      project.title,
                      " source code",
                    ],
                  }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function Footer({ profile }) {
  const year = /* @__PURE__ */ new Date().getFullYear();
  const wa = profile.whatsapp
    ? profile.whatsapp.startsWith("http")
      ? profile.whatsapp
      : `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`
    : null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
    id: "contact",
    className: "border-t border-border/50 py-16",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "mx-auto max-w-6xl px-4",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "glass-strong grid gap-8 rounded-3xl p-8 md:grid-cols-3",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                className: "text-2xl font-bold gradient-text",
                children: profile.full_name,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "mt-2 text-sm text-muted-foreground",
                children: profile.title,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                className: "mt-4 text-xs text-muted-foreground",
                children: ["© ", year, " All rights reserved."],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                className: "text-xs font-semibold uppercase tracking-wider text-primary",
                children: "Get in touch",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                className: "mt-3 space-y-2 text-sm",
                children: [
                  profile.email &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                        href: `mailto:${profile.email}`,
                        className:
                          "inline-flex items-center gap-2 text-muted-foreground hover:text-foreground",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
                            className: "h-4 w-4",
                          }),
                          " ",
                          profile.email,
                        ],
                      }),
                    }),
                  profile.phone &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                        href: `tel:${profile.phone}`,
                        className:
                          "inline-flex items-center gap-2 text-muted-foreground hover:text-foreground",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
                            className: "h-4 w-4",
                          }),
                          " ",
                          profile.phone,
                        ],
                      }),
                    }),
                  wa &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                        href: wa,
                        target: "_blank",
                        rel: "noreferrer",
                        className:
                          "inline-flex items-center gap-2 rounded-full bg-[oklch(0.7_0.18_150)] px-3 py-1.5 text-xs font-semibold text-background hover:scale-105 transition-transform",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
                            className: "h-3 w-3",
                          }),
                          " Chat on WhatsApp",
                        ],
                      }),
                    }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                className: "text-xs font-semibold uppercase tracking-wider text-primary",
                children: "Find me online",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "mt-3 flex gap-2",
                children: [
                  profile.github_url &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                      target: "_blank",
                      rel: "noreferrer",
                      href: profile.github_url,
                      className: "glass rounded-xl p-3 hover:scale-110 transition-transform",
                      "aria-label": "GitHub",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {
                          className: "h-4 w-4",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "sr-only",
                          children: "Visit my GitHub profile",
                        }),
                      ],
                    }),
                  profile.linkedin_url &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                      target: "_blank",
                      rel: "noreferrer",
                      href: profile.linkedin_url,
                      className: "glass rounded-xl p-3 hover:scale-110 transition-transform",
                      "aria-label": "LinkedIn",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, {
                          className: "h-4 w-4",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "sr-only",
                          children: "Visit my LinkedIn profile",
                        }),
                      ],
                    }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
function Index() {
  const { data: profile } = useSuspenseQuery({
    queryKey: ["profile"],
    queryFn: fetchProfile,
  });
  const { data: academics } = useSuspenseQuery({
    queryKey: ["academics"],
    queryFn: fetchAcademics,
  });
  const { data: work } = useSuspenseQuery({
    queryKey: ["work"],
    queryFn: fetchWorkExperience,
  });
  const { data: skills } = useSuspenseQuery({
    queryKey: ["skills"],
    queryFn: fetchSkills,
  });
  const { data: projects } = useSuspenseQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "min-h-screen",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, { profile }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EducationSection, { items: academics }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillsSection, { skills }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkExperienceSection, { items: work }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectsSection, { projects }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguagesSection, {
            languages: profile.languages ?? [],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, { profile }),
    ],
  });
}
//#endregion
export { Index as component };
