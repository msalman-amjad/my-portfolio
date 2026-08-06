import {
  a as fetchSkills,
  i as fetchProjects,
  o as fetchWorkExperience,
  r as fetchProfile,
  t as fetchAcademics,
} from "./portfolio-BqnoFYWw.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { R as ArrowLeft, d as Printer } from "../_libs/lucide-react.mjs";
import { u as format } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cv-B_CKEPDx.js
var import_jsx_runtime = require_jsx_runtime();
var parseSkillName = (name) => {
  const trimmed = name.trim();
  if (trimmed.startsWith("[") && trimmed.endsWith("]"))
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parsed.join(", ");
    } catch {}
  return name;
};
function CVPage() {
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
  const featuredWork = (work ?? []).filter((w) => w.is_featured_cv === true);
  const featuredProjects = (projects ?? [])
    .filter((p) => p.is_featured_cv === true)
    .sort((a, b) => {
      if (!a.project_date) return 1;
      if (!b.project_date) return -1;
      return new Date(b.project_date).getTime() - new Date(a.project_date).getTime();
    });
  const p = profile;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className:
      "min-h-screen bg-neutral-100 dark:bg-neutral-900 py-8 font-sans print:bg-white print:py-0",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mx-auto max-w-4xl px-4 mb-6 flex items-center justify-between print:hidden",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
            to: "/",
            className:
              "inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }),
              " Back to Portfolio",
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
            onClick: () => window.print(),
            className:
              "inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-105",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" }),
              " Print / Download PDF",
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className:
          "mx-auto max-w-[794px] w-full px-4 pb-12 print:px-0 print:pb-0 overflow-x-hidden print:max-w-[800px] print:mx-auto",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className:
            "bg-white text-black shadow-xl rounded-sm px-6 py-8 md:px-12 md:py-10 print:shadow-none print:px-[15mm] print:py-[15mm] print:rounded-none print:tracking-normal print:leading-relaxed",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
              className: "border-b-2 border-neutral-200 pb-3 mb-4 print:break-inside-avoid",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex flex-row gap-4 sm:gap-6 items-center",
                  children: [
                    p?.avatar_url &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                        src: p.avatar_url,
                        alt: "Profile",
                        className:
                          "w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full object-cover border border-neutral-200",
                      }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "min-w-0 flex-1",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                          className:
                            "text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 uppercase break-words",
                          children: p?.full_name ?? "Name",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                          className:
                            "text-lg sm:text-xl text-neutral-600 mt-1 font-medium break-words",
                          children: p?.title ?? "",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-neutral-500",
                          children: [
                            p?.email &&
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                children: p.email,
                              }),
                            p?.phone &&
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                children: p.phone,
                              }),
                            p?.linkedin_url &&
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
                                href: p.linkedin_url,
                                target: "_blank",
                                rel: "noreferrer",
                                className:
                                  "hover:underline text-blue-600 dark:text-blue-500 break-all",
                                children: p.linkedin_url,
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                p?.bio &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "mt-3 text-neutral-700 leading-relaxed text-sm",
                    children: p.bio,
                  }),
              ],
            }),
            academics &&
              academics.length > 0 &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
                className: "mb-4 print:break-inside-avoid",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                    className:
                      "text-lg font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-200 pb-1",
                    children: "Education",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "space-y-3",
                    children: academics.map((acad) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                        "div",
                        {
                          className: "flex flex-row justify-between gap-4 print:break-inside-avoid",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className: "flex-1 min-w-0",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
                                  className: "text-base font-bold text-neutral-800 break-words",
                                  children: acad?.degree ?? "",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                  className: "text-sm text-neutral-600 break-words",
                                  children: acad?.institution ?? "",
                                }),
                                acad?.cgpa &&
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                    className: "text-sm font-medium text-neutral-700 mt-0.5",
                                    children: [
                                      acad?.score_type === "Grade" ? "Grade" : "CGPA",
                                      ": ",
                                      acad.cgpa,
                                    ],
                                  }),
                                acad?.achievements &&
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className: "text-sm text-neutral-500 mt-0.5 break-words",
                                    children: acad.achievements,
                                  }),
                              ],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                              className:
                                "text-sm font-medium text-neutral-500 whitespace-normal break-words shrink-0 text-right max-w-[40%]",
                              children: acad?.is_ongoing
                                ? `${acad?.start_date ?? ""} - Present (Expected: ${acad?.end_date ?? ""})`
                                : `${acad?.start_date ?? ""} - ${acad?.end_date ?? ""}`,
                            }),
                          ],
                        },
                        acad?.id,
                      ),
                    ),
                  }),
                ],
              }),
            featuredWork.length > 0 &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
                className: "mb-4 print:break-inside-avoid",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                    className:
                      "text-lg font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-200 pb-1",
                    children: "Work Experience",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "space-y-3",
                    children: featuredWork.map((w) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                        "div",
                        {
                          className: "flex flex-row justify-between gap-4 print:break-inside-avoid",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className: "flex-1 min-w-0",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
                                  className: "text-base font-bold text-neutral-800 break-words",
                                  children: w?.job_title ?? "",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                  className:
                                    "text-sm font-medium text-neutral-600 mb-1 break-words",
                                  children: w?.company ?? "",
                                }),
                                (w?.cv_description || w?.description) &&
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className:
                                      "text-sm text-neutral-700 leading-relaxed whitespace-pre-line break-words",
                                    children: w.cv_description || w.description,
                                  }),
                              ],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                              className:
                                "text-sm font-medium text-neutral-500 whitespace-normal break-words shrink-0 text-right max-w-[40%]",
                              children: w?.is_ongoing
                                ? `${w?.start_date ?? ""} - Present`
                                : `${w?.start_date ?? ""} - ${w?.end_date ?? ""}`,
                            }),
                          ],
                        },
                        w?.id,
                      ),
                    ),
                  }),
                ],
              }),
            skills &&
              skills.length > 0 &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
                className: "mb-4 print:break-inside-avoid",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                    className:
                      "text-lg font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-200 pb-1",
                    children: "Technical Skills",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "flex flex-wrap gap-2",
                    children: skills.map((skill) => {
                      const displayName = skill?.name ? parseSkillName(skill.name) : "";
                      if (!displayName) return null;
                      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "span",
                        {
                          className:
                            "text-sm bg-neutral-100 text-neutral-800 px-3 py-1 rounded-md border border-neutral-200",
                          children: displayName,
                        },
                        skill?.id,
                      );
                    }),
                  }),
                ],
              }),
            featuredProjects.length > 0 &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
                className: "mb-4 print:break-inside-avoid",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                    className:
                      "text-lg font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-200 pb-1",
                    children: "Projects",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "space-y-3",
                    children: featuredProjects.map((proj) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "div",
                        {
                          className:
                            "flex flex-row justify-between gap-4 print:break-inside-avoid mb-2",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex-1 min-w-0",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                className: "flex justify-between items-start",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
                                    className: "text-base font-bold text-neutral-800 break-words",
                                    children: proj?.title ?? "",
                                  }),
                                  proj?.project_date &&
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                      className:
                                        "text-sm font-semibold text-primary whitespace-nowrap ml-4",
                                      children: format(new Date(proj.project_date), "MMM d, yyyy"),
                                    }),
                                ],
                              }),
                              (proj?.cv_description || proj?.description) &&
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                  className:
                                    "text-sm text-neutral-700 leading-relaxed whitespace-pre-line break-words",
                                  children: proj.cv_description || proj.description,
                                }),
                            ],
                          }),
                        },
                        proj?.id,
                      ),
                    ),
                  }),
                ],
              }),
            p?.languages &&
              p.languages.length > 0 &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
                className: "mt-4 print:break-inside-avoid",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                    className:
                      "text-lg font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-200 pb-1",
                    children: "Languages",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "flex flex-col w-[45%] max-w-[400px] space-y-3",
                    children: [...p.languages]
                      .sort((a, b) => {
                        if (a?.proficiency?.toLowerCase() === "native") return -1;
                        if (b?.proficiency?.toLowerCase() === "native") return 1;
                        return 0;
                      })
                      .map((lang, idx) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                          "div",
                          {
                            className: "w-full",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                className: "mb-2 flex items-center justify-between",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                    className: "text-sm font-bold text-neutral-800",
                                    children: [
                                      lang?.name ?? "",
                                      " ",
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                        className: "text-neutral-600 font-normal ml-1",
                                        children: ["— ", lang?.proficiency ?? ""],
                                      }),
                                    ],
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                    className: "text-xs font-semibold text-primary",
                                    children: [lang?.percentage ?? 0, "%"],
                                  }),
                                ],
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                className:
                                  "h-2 w-full overflow-hidden rounded-full border border-neutral-300",
                                style: {
                                  backgroundColor: "#e5e5e5",
                                  WebkitPrintColorAdjust: "exact",
                                  printColorAdjust: "exact",
                                },
                                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                  className:
                                    "h-full rounded-full transition-all duration-1000 ease-out print:shadow-[inset_0_0_0_1000px_#9b87f5]",
                                  style: {
                                    width: `${lang?.percentage ?? 0}%`,
                                    background: "linear-gradient(to right, #9b87f5, #7E69AB)",
                                    backgroundColor: "#9b87f5",
                                    WebkitPrintColorAdjust: "exact",
                                    printColorAdjust: "exact",
                                  },
                                }),
                              }),
                            ],
                          },
                          idx,
                        ),
                      ),
                  }),
                ],
              }),
          ],
        }),
      }),
    ],
  });
}
//#endregion
export { CVPage as component };
