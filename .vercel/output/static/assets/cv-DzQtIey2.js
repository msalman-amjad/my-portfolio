import { r as e } from "./useRouter-CXJd0Kh0.js";
import { t } from "./format-TDYGexX3.js";
import { t as n } from "./useSuspenseQuery-gbhW7ydq.js";
import { a as r, i, k as a, o, r as s, t as c } from "./index-n5xEQQX4.js";
import { t as l } from "./createLucideIcon-BasiZeVS.js";
import { t as u } from "./arrow-left-CKTOVQ0d.js";
var d = l(`printer`, [
    [
      `path`,
      {
        d: `M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`,
        key: `143wyd`,
      },
    ],
    [`path`, { d: `M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`, key: `1itne7` }],
    [`rect`, { x: `6`, y: `14`, width: `12`, height: `8`, rx: `1`, key: `1ue0tg` }],
  ]),
  f = e(),
  p = (e) => {
    let t = e.trim();
    if (t.startsWith(`[`) && t.endsWith(`]`))
      try {
        let e = JSON.parse(t);
        if (Array.isArray(e)) return e.join(`, `);
      } catch {}
    return e;
  };
function m() {
  let { data: e } = n({ queryKey: [`profile`], queryFn: s }),
    { data: l } = n({ queryKey: [`academics`], queryFn: c }),
    { data: m } = n({ queryKey: [`work`], queryFn: o }),
    { data: h } = n({ queryKey: [`skills`], queryFn: r }),
    { data: g } = n({ queryKey: [`projects`], queryFn: i }),
    _ = (m ?? []).filter((e) => e.is_featured_cv === !0),
    v = (g ?? [])
      .filter((e) => e.is_featured_cv === !0)
      .sort((e, t) =>
        e.project_date
          ? t.project_date
            ? new Date(t.project_date).getTime() - new Date(e.project_date).getTime()
            : -1
          : 1,
      ),
    y = e;
  return (0, f.jsxs)(`div`, {
    className: `min-h-screen bg-neutral-100 dark:bg-neutral-900 py-8 font-sans print:bg-white print:py-0`,
    children: [
      (0, f.jsxs)(`div`, {
        className: `mx-auto max-w-4xl px-4 mb-6 flex items-center justify-between print:hidden`,
        children: [
          (0, f.jsxs)(a, {
            to: `/`,
            className: `inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground`,
            children: [(0, f.jsx)(u, { className: `h-4 w-4` }), ` Back to Portfolio`],
          }),
          (0, f.jsxs)(`button`, {
            onClick: () => window.print(),
            className: `inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-105`,
            children: [(0, f.jsx)(d, { className: `h-4 w-4` }), ` Print / Download PDF`],
          }),
        ],
      }),
      (0, f.jsx)(`div`, {
        className: `mx-auto max-w-[794px] w-full px-4 pb-12 print:px-0 print:pb-0 overflow-x-hidden print:max-w-[800px] print:mx-auto`,
        children: (0, f.jsxs)(`div`, {
          className: `bg-white text-black shadow-xl rounded-sm px-6 py-8 md:px-12 md:py-10 print:shadow-none print:px-[15mm] print:py-[15mm] print:rounded-none print:tracking-normal print:leading-relaxed`,
          children: [
            (0, f.jsxs)(`header`, {
              className: `border-b-2 border-neutral-200 pb-3 mb-4 print:break-inside-avoid`,
              children: [
                (0, f.jsxs)(`div`, {
                  className: `flex flex-row gap-4 sm:gap-6 items-center`,
                  children: [
                    y?.avatar_url &&
                      (0, f.jsx)(`img`, {
                        src: y.avatar_url,
                        alt: `Profile`,
                        className: `w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full object-cover border border-neutral-200`,
                      }),
                    (0, f.jsxs)(`div`, {
                      className: `min-w-0 flex-1`,
                      children: [
                        (0, f.jsx)(`h1`, {
                          className: `text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 uppercase break-words`,
                          children: y?.full_name ?? `Name`,
                        }),
                        (0, f.jsx)(`h2`, {
                          className: `text-lg sm:text-xl text-neutral-600 mt-1 font-medium break-words`,
                          children: y?.title ?? ``,
                        }),
                        (0, f.jsxs)(`div`, {
                          className: `mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-neutral-500`,
                          children: [
                            y?.email && (0, f.jsx)(`span`, { children: y.email }),
                            y?.phone && (0, f.jsx)(`span`, { children: y.phone }),
                            y?.linkedin_url &&
                              (0, f.jsx)(`a`, {
                                href: y.linkedin_url,
                                target: `_blank`,
                                rel: `noreferrer`,
                                className: `hover:underline text-blue-600 dark:text-blue-500 break-all`,
                                children: y.linkedin_url,
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                y?.bio &&
                  (0, f.jsx)(`p`, {
                    className: `mt-3 text-neutral-700 leading-relaxed text-sm`,
                    children: y.bio,
                  }),
              ],
            }),
            l &&
              l.length > 0 &&
              (0, f.jsxs)(`section`, {
                className: `mb-4 print:break-inside-avoid`,
                children: [
                  (0, f.jsx)(`h3`, {
                    className: `text-lg font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-200 pb-1`,
                    children: `Education`,
                  }),
                  (0, f.jsx)(`div`, {
                    className: `space-y-3`,
                    children: l.map((e) =>
                      (0, f.jsxs)(
                        `div`,
                        {
                          className: `flex flex-row justify-between gap-4 print:break-inside-avoid`,
                          children: [
                            (0, f.jsxs)(`div`, {
                              className: `flex-1 min-w-0`,
                              children: [
                                (0, f.jsx)(`h4`, {
                                  className: `text-base font-bold text-neutral-800 break-words`,
                                  children: e?.degree ?? ``,
                                }),
                                (0, f.jsx)(`p`, {
                                  className: `text-sm text-neutral-600 break-words`,
                                  children: e?.institution ?? ``,
                                }),
                                e?.cgpa &&
                                  (0, f.jsxs)(`p`, {
                                    className: `text-sm font-medium text-neutral-700 mt-0.5`,
                                    children: [
                                      e?.score_type === `Grade` ? `Grade` : `CGPA`,
                                      `: `,
                                      e.cgpa,
                                    ],
                                  }),
                                e?.achievements &&
                                  (0, f.jsx)(`p`, {
                                    className: `text-sm text-neutral-500 mt-0.5 break-words`,
                                    children: e.achievements,
                                  }),
                              ],
                            }),
                            (0, f.jsx)(`div`, {
                              className: `text-sm font-medium text-neutral-500 whitespace-normal break-words shrink-0 text-right max-w-[40%]`,
                              children: e?.is_ongoing
                                ? `${e?.start_date ?? ``} - Present (Expected: ${e?.end_date ?? ``})`
                                : `${e?.start_date ?? ``} - ${e?.end_date ?? ``}`,
                            }),
                          ],
                        },
                        e?.id,
                      ),
                    ),
                  }),
                ],
              }),
            _.length > 0 &&
              (0, f.jsxs)(`section`, {
                className: `mb-4 print:break-inside-avoid`,
                children: [
                  (0, f.jsx)(`h3`, {
                    className: `text-lg font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-200 pb-1`,
                    children: `Work Experience`,
                  }),
                  (0, f.jsx)(`div`, {
                    className: `space-y-3`,
                    children: _.map((e) =>
                      (0, f.jsxs)(
                        `div`,
                        {
                          className: `flex flex-row justify-between gap-4 print:break-inside-avoid`,
                          children: [
                            (0, f.jsxs)(`div`, {
                              className: `flex-1 min-w-0`,
                              children: [
                                (0, f.jsx)(`h4`, {
                                  className: `text-base font-bold text-neutral-800 break-words`,
                                  children: e?.job_title ?? ``,
                                }),
                                (0, f.jsx)(`p`, {
                                  className: `text-sm font-medium text-neutral-600 mb-1 break-words`,
                                  children: e?.company ?? ``,
                                }),
                                (e?.cv_description || e?.description) &&
                                  (0, f.jsx)(`p`, {
                                    className: `text-sm text-neutral-700 leading-relaxed whitespace-pre-line break-words`,
                                    children: e.cv_description || e.description,
                                  }),
                              ],
                            }),
                            (0, f.jsx)(`div`, {
                              className: `text-sm font-medium text-neutral-500 whitespace-normal break-words shrink-0 text-right max-w-[40%]`,
                              children: e?.is_ongoing
                                ? `${e?.start_date ?? ``} - Present`
                                : `${e?.start_date ?? ``} - ${e?.end_date ?? ``}`,
                            }),
                          ],
                        },
                        e?.id,
                      ),
                    ),
                  }),
                ],
              }),
            h &&
              h.length > 0 &&
              (0, f.jsxs)(`section`, {
                className: `mb-4 print:break-inside-avoid`,
                children: [
                  (0, f.jsx)(`h3`, {
                    className: `text-lg font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-200 pb-1`,
                    children: `Technical Skills`,
                  }),
                  (0, f.jsx)(`div`, {
                    className: `flex flex-wrap gap-2`,
                    children: h.map((e) => {
                      let t = e?.name ? p(e.name) : ``;
                      return t
                        ? (0, f.jsx)(
                            `span`,
                            {
                              className: `text-sm bg-neutral-100 text-neutral-800 px-3 py-1 rounded-md border border-neutral-200`,
                              children: t,
                            },
                            e?.id,
                          )
                        : null;
                    }),
                  }),
                ],
              }),
            v.length > 0 &&
              (0, f.jsxs)(`section`, {
                className: `mb-4 print:break-inside-avoid`,
                children: [
                  (0, f.jsx)(`h3`, {
                    className: `text-lg font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-200 pb-1`,
                    children: `Projects`,
                  }),
                  (0, f.jsx)(`div`, {
                    className: `space-y-3`,
                    children: v.map((e) =>
                      (0, f.jsx)(
                        `div`,
                        {
                          className: `flex flex-row justify-between gap-4 print:break-inside-avoid mb-2`,
                          children: (0, f.jsxs)(`div`, {
                            className: `flex-1 min-w-0`,
                            children: [
                              (0, f.jsxs)(`div`, {
                                className: `flex justify-between items-start`,
                                children: [
                                  (0, f.jsx)(`h4`, {
                                    className: `text-base font-bold text-neutral-800 break-words`,
                                    children: e?.title ?? ``,
                                  }),
                                  e?.project_date &&
                                    (0, f.jsx)(`span`, {
                                      className: `text-sm font-semibold text-primary whitespace-nowrap ml-4`,
                                      children: t(new Date(e.project_date), `MMM d, yyyy`),
                                    }),
                                ],
                              }),
                              (e?.cv_description || e?.description) &&
                                (0, f.jsx)(`p`, {
                                  className: `text-sm text-neutral-700 leading-relaxed whitespace-pre-line break-words`,
                                  children: e.cv_description || e.description,
                                }),
                            ],
                          }),
                        },
                        e?.id,
                      ),
                    ),
                  }),
                ],
              }),
            y?.languages &&
              y.languages.length > 0 &&
              (0, f.jsxs)(`section`, {
                className: `mt-4 print:break-inside-avoid`,
                children: [
                  (0, f.jsx)(`h3`, {
                    className: `text-lg font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-200 pb-1`,
                    children: `Languages`,
                  }),
                  (0, f.jsx)(`div`, {
                    className: `flex flex-col w-[45%] max-w-[400px] space-y-3`,
                    children: [...y.languages]
                      .sort((e, t) =>
                        e?.proficiency?.toLowerCase() === `native`
                          ? -1
                          : +(t?.proficiency?.toLowerCase() === `native`),
                      )
                      .map((e, t) =>
                        (0, f.jsxs)(
                          `div`,
                          {
                            className: `w-full`,
                            children: [
                              (0, f.jsxs)(`div`, {
                                className: `mb-2 flex items-center justify-between`,
                                children: [
                                  (0, f.jsxs)(`span`, {
                                    className: `text-sm font-bold text-neutral-800`,
                                    children: [
                                      e?.name ?? ``,
                                      ` `,
                                      (0, f.jsxs)(`span`, {
                                        className: `text-neutral-600 font-normal ml-1`,
                                        children: [`— `, e?.proficiency ?? ``],
                                      }),
                                    ],
                                  }),
                                  (0, f.jsxs)(`span`, {
                                    className: `text-xs font-semibold text-primary`,
                                    children: [e?.percentage ?? 0, `%`],
                                  }),
                                ],
                              }),
                              (0, f.jsx)(`div`, {
                                className: `h-2 w-full overflow-hidden rounded-full border border-neutral-300`,
                                style: {
                                  backgroundColor: `#e5e5e5`,
                                  WebkitPrintColorAdjust: `exact`,
                                  printColorAdjust: `exact`,
                                },
                                children: (0, f.jsx)(`div`, {
                                  className: `h-full rounded-full transition-all duration-1000 ease-out print:shadow-[inset_0_0_0_1000px_#9b87f5]`,
                                  style: {
                                    width: `${e?.percentage ?? 0}%`,
                                    background: `linear-gradient(to right, #9b87f5, #7E69AB)`,
                                    backgroundColor: `#9b87f5`,
                                    WebkitPrintColorAdjust: `exact`,
                                    printColorAdjust: `exact`,
                                  },
                                }),
                              }),
                            ],
                          },
                          t,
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
export { m as component };
