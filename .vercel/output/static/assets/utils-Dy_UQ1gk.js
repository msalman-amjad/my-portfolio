import { t as e } from "./createLucideIcon-BasiZeVS.js";
var t = e(`briefcase`, [
    [`path`, { d: `M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16`, key: `jecpp` }],
    [`rect`, { width: `20`, height: `14`, x: `2`, y: `6`, rx: `2`, key: `i6l2r4` }],
  ]),
  n = e(`chevron-left`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]),
  r = e(`chevron-right`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]),
  i = e(`external-link`, [
    [`path`, { d: `M15 3h6v6`, key: `1q9fwt` }],
    [`path`, { d: `M10 14 21 3`, key: `gplh6r` }],
    [`path`, { d: `M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`, key: `a6xqqp` }],
  ]),
  a = e(`graduation-cap`, [
    [
      `path`,
      {
        d: `M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,
        key: `j76jl0`,
      },
    ],
    [`path`, { d: `M22 10v6`, key: `1lu8f3` }],
    [`path`, { d: `M6 12.5V16a6 3 0 0 0 12 0v-3.5`, key: `1r8lef` }],
  ]),
  o = e(`sparkles`, [
    [
      `path`,
      {
        d: `M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,
        key: `1s2grr`,
      },
    ],
    [`path`, { d: `M20 2v4`, key: `1rf3ol` }],
    [`path`, { d: `M22 4h-4`, key: `gwowj6` }],
    [`circle`, { cx: `4`, cy: `20`, r: `2`, key: `6kqj1y` }],
  ]);
function s(e) {
  var t,
    n,
    r = ``;
  if (typeof e == `string` || typeof e == `number`) r += e;
  else if (typeof e == `object`)
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++) e[t] && (n = s(e[t])) && (r && (r += ` `), (r += n));
    } else for (n in e) e[n] && (r && (r += ` `), (r += n));
  return r;
}
function c() {
  for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
    (e = arguments[n]) && (t = s(e)) && (r && (r += ` `), (r += t));
  return r;
}
var l = (e, t) => {
    let n = Array(e.length + t.length);
    for (let t = 0; t < e.length; t++) n[t] = e[t];
    for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
    return n;
  },
  u = (e, t) => ({ classGroupId: e, validator: t }),
  d = (e = new Map(), t = null, n) => ({ nextPart: e, validators: t, classGroupId: n }),
  f = `-`,
  p = [],
  ee = `arbitrary..`,
  m = (e) => {
    let t = _(e),
      { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
    return {
      getClassGroupId: (e) => {
        if (e.startsWith(`[`) && e.endsWith(`]`)) return g(e);
        let n = e.split(f);
        return h(n, +(n[0] === `` && n.length > 1), t);
      },
      getConflictingClassGroupIds: (e, t) => {
        if (t) {
          let t = r[e],
            i = n[e];
          return t ? (i ? l(i, t) : t) : i || p;
        }
        return n[e] || p;
      },
    };
  },
  h = (e, t, n) => {
    if (e.length - t === 0) return n.classGroupId;
    let r = e[t],
      i = n.nextPart.get(r);
    if (i) {
      let n = h(e, t + 1, i);
      if (n) return n;
    }
    let a = n.validators;
    if (a === null) return;
    let o = t === 0 ? e.join(f) : e.slice(t).join(f),
      s = a.length;
    for (let e = 0; e < s; e++) {
      let t = a[e];
      if (t.validator(o)) return t.classGroupId;
    }
  },
  g = (e) =>
    e.slice(1, -1).indexOf(`:`) === -1
      ? void 0
      : (() => {
          let t = e.slice(1, -1),
            n = t.indexOf(`:`),
            r = t.slice(0, n);
          return r ? ee + r : void 0;
        })(),
  _ = (e) => {
    let { theme: t, classGroups: n } = e;
    return v(n, t);
  },
  v = (e, t) => {
    let n = d();
    for (let r in e) {
      let i = e[r];
      y(i, n, r, t);
    }
    return n;
  },
  y = (e, t, n, r) => {
    let i = e.length;
    for (let a = 0; a < i; a++) {
      let i = e[a];
      b(i, t, n, r);
    }
  },
  b = (e, t, n, r) => {
    if (typeof e == `string`) {
      x(e, t, n);
      return;
    }
    if (typeof e == `function`) {
      S(e, t, n, r);
      return;
    }
    C(e, t, n, r);
  },
  x = (e, t, n) => {
    let r = e === `` ? t : w(t, e);
    r.classGroupId = n;
  },
  S = (e, t, n, r) => {
    if (te(e)) {
      y(e(r), t, n, r);
      return;
    }
    (t.validators === null && (t.validators = []), t.validators.push(u(n, e)));
  },
  C = (e, t, n, r) => {
    let i = Object.entries(e),
      a = i.length;
    for (let e = 0; e < a; e++) {
      let [a, o] = i[e];
      y(o, w(t, a), n, r);
    }
  },
  w = (e, t) => {
    let n = e,
      r = t.split(f),
      i = r.length;
    for (let e = 0; e < i; e++) {
      let t = r[e],
        i = n.nextPart.get(t);
      (i || ((i = d()), n.nextPart.set(t, i)), (n = i));
    }
    return n;
  },
  te = (e) => `isThemeGetter` in e && e.isThemeGetter === !0,
  ne = (e) => {
    if (e < 1) return { get: () => void 0, set: () => {} };
    let t = 0,
      n = Object.create(null),
      r = Object.create(null),
      i = (i, a) => {
        ((n[i] = a), t++, t > e && ((t = 0), (r = n), (n = Object.create(null))));
      };
    return {
      get(e) {
        let t = n[e];
        if (t !== void 0) return t;
        if ((t = r[e]) !== void 0) return (i(e, t), t);
      },
      set(e, t) {
        e in n ? (n[e] = t) : i(e, t);
      },
    };
  },
  T = `!`,
  E = `:`,
  D = [],
  O = (e, t, n, r, i) => ({
    modifiers: e,
    hasImportantModifier: t,
    baseClassName: n,
    maybePostfixModifierPosition: r,
    isExternal: i,
  }),
  k = (e) => {
    let { prefix: t, experimentalParseClassName: n } = e,
      r = (e) => {
        let t = [],
          n = 0,
          r = 0,
          i = 0,
          a,
          o = e.length;
        for (let s = 0; s < o; s++) {
          let o = e[s];
          if (n === 0 && r === 0) {
            if (o === E) {
              (t.push(e.slice(i, s)), (i = s + 1));
              continue;
            }
            if (o === `/`) {
              a = s;
              continue;
            }
          }
          o === `[` ? n++ : o === `]` ? n-- : o === `(` ? r++ : o === `)` && r--;
        }
        let s = t.length === 0 ? e : e.slice(i),
          c = s,
          l = !1;
        s.endsWith(T)
          ? ((c = s.slice(0, -1)), (l = !0))
          : s.startsWith(T) && ((c = s.slice(1)), (l = !0));
        let u = a && a > i ? a - i : void 0;
        return O(t, l, c, u);
      };
    if (t) {
      let e = t + E,
        n = r;
      r = (t) => (t.startsWith(e) ? n(t.slice(e.length)) : O(D, !1, t, void 0, !0));
    }
    if (n) {
      let e = r;
      r = (t) => n({ className: t, parseClassName: e });
    }
    return r;
  },
  A = (e) => {
    let t = new Map();
    return (
      e.orderSensitiveModifiers.forEach((e, n) => {
        t.set(e, 1e6 + n);
      }),
      (e) => {
        let n = [],
          r = [];
        for (let i = 0; i < e.length; i++) {
          let a = e[i],
            o = a[0] === `[`,
            s = t.has(a);
          o || s ? (r.length > 0 && (r.sort(), n.push(...r), (r = [])), n.push(a)) : r.push(a);
        }
        return (r.length > 0 && (r.sort(), n.push(...r)), n);
      }
    );
  },
  re = (e) => ({
    cache: ne(e.cacheSize),
    parseClassName: k(e),
    sortModifiers: A(e),
    postfixLookupClassGroupIds: ie(e),
    ...m(e),
  }),
  ie = (e) => {
    let t = Object.create(null),
      n = e.postfixLookupClassGroups;
    if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
    return t;
  },
  j = /\s+/,
  ae = (e, t) => {
    let {
        parseClassName: n,
        getClassGroupId: r,
        getConflictingClassGroupIds: i,
        sortModifiers: a,
        postfixLookupClassGroupIds: o,
      } = t,
      s = [],
      c = e.trim().split(j),
      l = ``;
    for (let e = c.length - 1; e >= 0; --e) {
      let t = c[e],
        {
          isExternal: u,
          modifiers: d,
          hasImportantModifier: f,
          baseClassName: p,
          maybePostfixModifierPosition: ee,
        } = n(t);
      if (u) {
        l = t + (l.length > 0 ? ` ` + l : l);
        continue;
      }
      let m = !!ee,
        h;
      if (m) {
        h = r(p.substring(0, ee));
        let e = h && o[h] ? r(p) : void 0;
        e && e !== h && ((h = e), (m = !1));
      } else h = r(p);
      if (!h) {
        if (!m) {
          l = t + (l.length > 0 ? ` ` + l : l);
          continue;
        }
        if (((h = r(p)), !h)) {
          l = t + (l.length > 0 ? ` ` + l : l);
          continue;
        }
        m = !1;
      }
      let g = d.length === 0 ? `` : d.length === 1 ? d[0] : a(d).join(`:`),
        _ = f ? g + T : g,
        v = _ + h;
      if (s.indexOf(v) > -1) continue;
      s.push(v);
      let y = i(h, m);
      for (let e = 0; e < y.length; ++e) {
        let t = y[e];
        s.push(_ + t);
      }
      l = t + (l.length > 0 ? ` ` + l : l);
    }
    return l;
  },
  oe = (...e) => {
    let t = 0,
      n,
      r,
      i = ``;
    for (; t < e.length; ) (n = e[t++]) && (r = M(n)) && (i && (i += ` `), (i += r));
    return i;
  },
  M = (e) => {
    if (typeof e == `string`) return e;
    let t,
      n = ``;
    for (let r = 0; r < e.length; r++) e[r] && (t = M(e[r])) && (n && (n += ` `), (n += t));
    return n;
  },
  N = (e, ...t) => {
    let n,
      r,
      i,
      a,
      o = (o) => (
        (n = re(t.reduce((e, t) => t(e), e()))),
        (r = n.cache.get),
        (i = n.cache.set),
        (a = s),
        s(o)
      ),
      s = (e) => {
        let t = r(e);
        if (t) return t;
        let a = ae(e, n);
        return (i(e, a), a);
      };
    return ((a = o), (...e) => a(oe(...e)));
  },
  P = [],
  F = (e) => {
    let t = (t) => t[e] || P;
    return ((t.isThemeGetter = !0), t);
  },
  I = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  L = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  se = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  R = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  ce =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  z = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  B = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  V =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  H = (e) => se.test(e),
  U = (e) => !!e && !Number.isNaN(Number(e)),
  W = (e) => !!e && Number.isInteger(Number(e)),
  le = (e) => e.endsWith(`%`) && U(e.slice(0, -1)),
  G = (e) => R.test(e),
  ue = () => !0,
  K = (e) => ce.test(e) && !z.test(e),
  de = () => !1,
  fe = (e) => B.test(e),
  pe = (e) => V.test(e),
  me = (e) => !q(e) && !X(e),
  he = (e) =>
    e.startsWith(`@container`) &&
    ((e[10] === `/` && e[11] !== void 0) ||
      (e[11] === `s` && e[16] !== void 0 && e.startsWith(`-size/`, 10)) ||
      (e[11] === `n` && e[18] !== void 0 && e.startsWith(`-normal/`, 10))),
  ge = (e) => Q(e, Ae, de),
  q = (e) => I.test(e),
  J = (e) => Q(e, je, K),
  _e = (e) => Q(e, Me, U),
  ve = (e) => Q(e, Pe, ue),
  ye = (e) => Q(e, Ne, de),
  be = (e) => Q(e, Oe, de),
  xe = (e) => Q(e, ke, pe),
  Y = (e) => Q(e, Fe, fe),
  X = (e) => L.test(e),
  Z = (e) => $(e, je),
  Se = (e) => $(e, Ne),
  Ce = (e) => $(e, Oe),
  we = (e) => $(e, Ae),
  Te = (e) => $(e, ke),
  Ee = (e) => $(e, Fe, !0),
  De = (e) => $(e, Pe, !0),
  Q = (e, t, n) => {
    let r = I.exec(e);
    return r ? (r[1] ? t(r[1]) : n(r[2])) : !1;
  },
  $ = (e, t, n = !1) => {
    let r = L.exec(e);
    return r ? (r[1] ? t(r[1]) : n) : !1;
  },
  Oe = (e) => e === `position` || e === `percentage`,
  ke = (e) => e === `image` || e === `url`,
  Ae = (e) => e === `length` || e === `size` || e === `bg-size`,
  je = (e) => e === `length`,
  Me = (e) => e === `number`,
  Ne = (e) => e === `family-name`,
  Pe = (e) => e === `number` || e === `weight`,
  Fe = (e) => e === `shadow`,
  Ie = N(() => {
    let e = F(`color`),
      t = F(`font`),
      n = F(`text`),
      r = F(`font-weight`),
      i = F(`tracking`),
      a = F(`leading`),
      o = F(`breakpoint`),
      s = F(`container`),
      c = F(`spacing`),
      l = F(`radius`),
      u = F(`shadow`),
      d = F(`inset-shadow`),
      f = F(`text-shadow`),
      p = F(`drop-shadow`),
      ee = F(`blur`),
      m = F(`perspective`),
      h = F(`aspect`),
      g = F(`ease`),
      _ = F(`animate`),
      v = () => [`auto`, `avoid`, `all`, `avoid-page`, `page`, `left`, `right`, `column`],
      y = () => [
        `center`,
        `top`,
        `bottom`,
        `left`,
        `right`,
        `top-left`,
        `left-top`,
        `top-right`,
        `right-top`,
        `bottom-right`,
        `right-bottom`,
        `bottom-left`,
        `left-bottom`,
      ],
      b = () => [...y(), X, q],
      x = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`],
      S = () => [`auto`, `contain`, `none`],
      C = () => [X, q, c],
      w = () => [H, `full`, `auto`, ...C()],
      te = () => [W, `none`, `subgrid`, X, q],
      ne = () => [`auto`, { span: [`full`, W, X, q] }, W, X, q],
      T = () => [W, `auto`, X, q],
      E = () => [`auto`, `min`, `max`, `fr`, X, q],
      D = () => [
        `start`,
        `end`,
        `center`,
        `between`,
        `around`,
        `evenly`,
        `stretch`,
        `baseline`,
        `center-safe`,
        `end-safe`,
      ],
      O = () => [`start`, `end`, `center`, `stretch`, `center-safe`, `end-safe`],
      k = () => [`auto`, ...C()],
      A = () => [
        H,
        `auto`,
        `full`,
        `dvw`,
        `dvh`,
        `lvw`,
        `lvh`,
        `svw`,
        `svh`,
        `min`,
        `max`,
        `fit`,
        ...C(),
      ],
      re = () => [H, `screen`, `full`, `dvw`, `lvw`, `svw`, `min`, `max`, `fit`, ...C()],
      ie = () => [H, `screen`, `full`, `lh`, `dvh`, `lvh`, `svh`, `min`, `max`, `fit`, ...C()],
      j = () => [e, X, q],
      ae = () => [...y(), Ce, be, { position: [X, q] }],
      oe = () => [`no-repeat`, { repeat: [``, `x`, `y`, `space`, `round`] }],
      M = () => [`auto`, `cover`, `contain`, we, ge, { size: [X, q] }],
      N = () => [le, Z, J],
      P = () => [``, `none`, `full`, l, X, q],
      I = () => [``, U, Z, J],
      L = () => [`solid`, `dashed`, `dotted`, `double`],
      se = () => [
        `normal`,
        `multiply`,
        `screen`,
        `overlay`,
        `darken`,
        `lighten`,
        `color-dodge`,
        `color-burn`,
        `hard-light`,
        `soft-light`,
        `difference`,
        `exclusion`,
        `hue`,
        `saturation`,
        `color`,
        `luminosity`,
      ],
      R = () => [U, le, Ce, be],
      ce = () => [``, `none`, ee, X, q],
      z = () => [`none`, U, X, q],
      B = () => [`none`, U, X, q],
      V = () => [U, X, q],
      K = () => [H, `full`, ...C()];
    return {
      cacheSize: 500,
      theme: {
        animate: [`spin`, `ping`, `pulse`, `bounce`],
        aspect: [`video`],
        blur: [G],
        breakpoint: [G],
        color: [ue],
        container: [G],
        "drop-shadow": [G],
        ease: [`in`, `out`, `in-out`],
        font: [me],
        "font-weight": [
          `thin`,
          `extralight`,
          `light`,
          `normal`,
          `medium`,
          `semibold`,
          `bold`,
          `extrabold`,
          `black`,
        ],
        "inset-shadow": [G],
        leading: [`none`, `tight`, `snug`, `normal`, `relaxed`, `loose`],
        perspective: [`dramatic`, `near`, `normal`, `midrange`, `distant`, `none`],
        radius: [G],
        shadow: [G],
        spacing: [`px`, U],
        text: [G],
        "text-shadow": [G],
        tracking: [`tighter`, `tight`, `normal`, `wide`, `wider`, `widest`],
      },
      classGroups: {
        aspect: [{ aspect: [`auto`, `square`, H, q, X, h] }],
        container: [`container`],
        "container-type": [{ "@container": [``, `normal`, `size`, X, q] }],
        "container-named": [he],
        columns: [{ columns: [U, q, X, s] }],
        "break-after": [{ "break-after": v() }],
        "break-before": [{ "break-before": v() }],
        "break-inside": [{ "break-inside": [`auto`, `avoid`, `avoid-page`, `avoid-column`] }],
        "box-decoration": [{ "box-decoration": [`slice`, `clone`] }],
        box: [{ box: [`border`, `content`] }],
        display: [
          `block`,
          `inline-block`,
          `inline`,
          `flex`,
          `inline-flex`,
          `table`,
          `inline-table`,
          `table-caption`,
          `table-cell`,
          `table-column`,
          `table-column-group`,
          `table-footer-group`,
          `table-header-group`,
          `table-row-group`,
          `table-row`,
          `flow-root`,
          `grid`,
          `inline-grid`,
          `contents`,
          `list-item`,
          `hidden`,
        ],
        sr: [`sr-only`, `not-sr-only`],
        float: [{ float: [`right`, `left`, `none`, `start`, `end`] }],
        clear: [{ clear: [`left`, `right`, `both`, `none`, `start`, `end`] }],
        isolation: [`isolate`, `isolation-auto`],
        "object-fit": [{ object: [`contain`, `cover`, `fill`, `none`, `scale-down`] }],
        "object-position": [{ object: b() }],
        overflow: [{ overflow: x() }],
        "overflow-x": [{ "overflow-x": x() }],
        "overflow-y": [{ "overflow-y": x() }],
        overscroll: [{ overscroll: S() }],
        "overscroll-x": [{ "overscroll-x": S() }],
        "overscroll-y": [{ "overscroll-y": S() }],
        position: [`static`, `fixed`, `absolute`, `relative`, `sticky`],
        inset: [{ inset: w() }],
        "inset-x": [{ "inset-x": w() }],
        "inset-y": [{ "inset-y": w() }],
        start: [{ "inset-s": w(), start: w() }],
        end: [{ "inset-e": w(), end: w() }],
        "inset-bs": [{ "inset-bs": w() }],
        "inset-be": [{ "inset-be": w() }],
        top: [{ top: w() }],
        right: [{ right: w() }],
        bottom: [{ bottom: w() }],
        left: [{ left: w() }],
        visibility: [`visible`, `invisible`, `collapse`],
        z: [{ z: [W, `auto`, X, q] }],
        basis: [{ basis: [H, `full`, `auto`, s, ...C()] }],
        "flex-direction": [{ flex: [`row`, `row-reverse`, `col`, `col-reverse`] }],
        "flex-wrap": [{ flex: [`nowrap`, `wrap`, `wrap-reverse`] }],
        flex: [{ flex: [U, H, `auto`, `initial`, `none`, q] }],
        grow: [{ grow: [``, U, X, q] }],
        shrink: [{ shrink: [``, U, X, q] }],
        order: [{ order: [W, `first`, `last`, `none`, X, q] }],
        "grid-cols": [{ "grid-cols": te() }],
        "col-start-end": [{ col: ne() }],
        "col-start": [{ "col-start": T() }],
        "col-end": [{ "col-end": T() }],
        "grid-rows": [{ "grid-rows": te() }],
        "row-start-end": [{ row: ne() }],
        "row-start": [{ "row-start": T() }],
        "row-end": [{ "row-end": T() }],
        "grid-flow": [{ "grid-flow": [`row`, `col`, `dense`, `row-dense`, `col-dense`] }],
        "auto-cols": [{ "auto-cols": E() }],
        "auto-rows": [{ "auto-rows": E() }],
        gap: [{ gap: C() }],
        "gap-x": [{ "gap-x": C() }],
        "gap-y": [{ "gap-y": C() }],
        "justify-content": [{ justify: [...D(), `normal`] }],
        "justify-items": [{ "justify-items": [...O(), `normal`] }],
        "justify-self": [{ "justify-self": [`auto`, ...O()] }],
        "align-content": [{ content: [`normal`, ...D()] }],
        "align-items": [{ items: [...O(), { baseline: [``, `last`] }] }],
        "align-self": [{ self: [`auto`, ...O(), { baseline: [``, `last`] }] }],
        "place-content": [{ "place-content": D() }],
        "place-items": [{ "place-items": [...O(), `baseline`] }],
        "place-self": [{ "place-self": [`auto`, ...O()] }],
        p: [{ p: C() }],
        px: [{ px: C() }],
        py: [{ py: C() }],
        ps: [{ ps: C() }],
        pe: [{ pe: C() }],
        pbs: [{ pbs: C() }],
        pbe: [{ pbe: C() }],
        pt: [{ pt: C() }],
        pr: [{ pr: C() }],
        pb: [{ pb: C() }],
        pl: [{ pl: C() }],
        m: [{ m: k() }],
        mx: [{ mx: k() }],
        my: [{ my: k() }],
        ms: [{ ms: k() }],
        me: [{ me: k() }],
        mbs: [{ mbs: k() }],
        mbe: [{ mbe: k() }],
        mt: [{ mt: k() }],
        mr: [{ mr: k() }],
        mb: [{ mb: k() }],
        ml: [{ ml: k() }],
        "space-x": [{ "space-x": C() }],
        "space-x-reverse": [`space-x-reverse`],
        "space-y": [{ "space-y": C() }],
        "space-y-reverse": [`space-y-reverse`],
        size: [{ size: A() }],
        "inline-size": [{ inline: [`auto`, ...re()] }],
        "min-inline-size": [{ "min-inline": [`auto`, ...re()] }],
        "max-inline-size": [{ "max-inline": [`none`, ...re()] }],
        "block-size": [{ block: [`auto`, ...ie()] }],
        "min-block-size": [{ "min-block": [`auto`, ...ie()] }],
        "max-block-size": [{ "max-block": [`none`, ...ie()] }],
        w: [{ w: [s, `screen`, ...A()] }],
        "min-w": [{ "min-w": [s, `screen`, `none`, ...A()] }],
        "max-w": [{ "max-w": [s, `screen`, `none`, `prose`, { screen: [o] }, ...A()] }],
        h: [{ h: [`screen`, `lh`, ...A()] }],
        "min-h": [{ "min-h": [`screen`, `lh`, `none`, ...A()] }],
        "max-h": [{ "max-h": [`screen`, `lh`, ...A()] }],
        "font-size": [{ text: [`base`, n, Z, J] }],
        "font-smoothing": [`antialiased`, `subpixel-antialiased`],
        "font-style": [`italic`, `not-italic`],
        "font-weight": [{ font: [r, De, ve] }],
        "font-stretch": [
          {
            "font-stretch": [
              `ultra-condensed`,
              `extra-condensed`,
              `condensed`,
              `semi-condensed`,
              `normal`,
              `semi-expanded`,
              `expanded`,
              `extra-expanded`,
              `ultra-expanded`,
              le,
              q,
            ],
          },
        ],
        "font-family": [{ font: [Se, ye, t] }],
        "font-features": [{ "font-features": [q] }],
        "fvn-normal": [`normal-nums`],
        "fvn-ordinal": [`ordinal`],
        "fvn-slashed-zero": [`slashed-zero`],
        "fvn-figure": [`lining-nums`, `oldstyle-nums`],
        "fvn-spacing": [`proportional-nums`, `tabular-nums`],
        "fvn-fraction": [`diagonal-fractions`, `stacked-fractions`],
        tracking: [{ tracking: [i, X, q] }],
        "line-clamp": [{ "line-clamp": [U, `none`, X, _e] }],
        leading: [{ leading: [a, ...C()] }],
        "list-image": [{ "list-image": [`none`, X, q] }],
        "list-style-position": [{ list: [`inside`, `outside`] }],
        "list-style-type": [{ list: [`disc`, `decimal`, `none`, X, q] }],
        "text-alignment": [{ text: [`left`, `center`, `right`, `justify`, `start`, `end`] }],
        "placeholder-color": [{ placeholder: j() }],
        "text-color": [{ text: j() }],
        "text-decoration": [`underline`, `overline`, `line-through`, `no-underline`],
        "text-decoration-style": [{ decoration: [...L(), `wavy`] }],
        "text-decoration-thickness": [{ decoration: [U, `from-font`, `auto`, X, J] }],
        "text-decoration-color": [{ decoration: j() }],
        "underline-offset": [{ "underline-offset": [U, `auto`, X, q] }],
        "text-transform": [`uppercase`, `lowercase`, `capitalize`, `normal-case`],
        "text-overflow": [`truncate`, `text-ellipsis`, `text-clip`],
        "text-wrap": [{ text: [`wrap`, `nowrap`, `balance`, `pretty`] }],
        indent: [{ indent: C() }],
        "tab-size": [{ tab: [W, X, q] }],
        "vertical-align": [
          {
            align: [
              `baseline`,
              `top`,
              `middle`,
              `bottom`,
              `text-top`,
              `text-bottom`,
              `sub`,
              `super`,
              X,
              q,
            ],
          },
        ],
        whitespace: [
          { whitespace: [`normal`, `nowrap`, `pre`, `pre-line`, `pre-wrap`, `break-spaces`] },
        ],
        break: [{ break: [`normal`, `words`, `all`, `keep`] }],
        wrap: [{ wrap: [`break-word`, `anywhere`, `normal`] }],
        hyphens: [{ hyphens: [`none`, `manual`, `auto`] }],
        content: [{ content: [`none`, X, q] }],
        "bg-attachment": [{ bg: [`fixed`, `local`, `scroll`] }],
        "bg-clip": [{ "bg-clip": [`border`, `padding`, `content`, `text`] }],
        "bg-origin": [{ "bg-origin": [`border`, `padding`, `content`] }],
        "bg-position": [{ bg: ae() }],
        "bg-repeat": [{ bg: oe() }],
        "bg-size": [{ bg: M() }],
        "bg-image": [
          {
            bg: [
              `none`,
              {
                linear: [{ to: [`t`, `tr`, `r`, `br`, `b`, `bl`, `l`, `tl`] }, W, X, q],
                radial: [``, X, q],
                conic: [W, X, q],
              },
              Te,
              xe,
            ],
          },
        ],
        "bg-color": [{ bg: j() }],
        "gradient-from-pos": [{ from: N() }],
        "gradient-via-pos": [{ via: N() }],
        "gradient-to-pos": [{ to: N() }],
        "gradient-from": [{ from: j() }],
        "gradient-via": [{ via: j() }],
        "gradient-to": [{ to: j() }],
        rounded: [{ rounded: P() }],
        "rounded-s": [{ "rounded-s": P() }],
        "rounded-e": [{ "rounded-e": P() }],
        "rounded-t": [{ "rounded-t": P() }],
        "rounded-r": [{ "rounded-r": P() }],
        "rounded-b": [{ "rounded-b": P() }],
        "rounded-l": [{ "rounded-l": P() }],
        "rounded-ss": [{ "rounded-ss": P() }],
        "rounded-se": [{ "rounded-se": P() }],
        "rounded-ee": [{ "rounded-ee": P() }],
        "rounded-es": [{ "rounded-es": P() }],
        "rounded-tl": [{ "rounded-tl": P() }],
        "rounded-tr": [{ "rounded-tr": P() }],
        "rounded-br": [{ "rounded-br": P() }],
        "rounded-bl": [{ "rounded-bl": P() }],
        "border-w": [{ border: I() }],
        "border-w-x": [{ "border-x": I() }],
        "border-w-y": [{ "border-y": I() }],
        "border-w-s": [{ "border-s": I() }],
        "border-w-e": [{ "border-e": I() }],
        "border-w-bs": [{ "border-bs": I() }],
        "border-w-be": [{ "border-be": I() }],
        "border-w-t": [{ "border-t": I() }],
        "border-w-r": [{ "border-r": I() }],
        "border-w-b": [{ "border-b": I() }],
        "border-w-l": [{ "border-l": I() }],
        "divide-x": [{ "divide-x": I() }],
        "divide-x-reverse": [`divide-x-reverse`],
        "divide-y": [{ "divide-y": I() }],
        "divide-y-reverse": [`divide-y-reverse`],
        "border-style": [{ border: [...L(), `hidden`, `none`] }],
        "divide-style": [{ divide: [...L(), `hidden`, `none`] }],
        "border-color": [{ border: j() }],
        "border-color-x": [{ "border-x": j() }],
        "border-color-y": [{ "border-y": j() }],
        "border-color-s": [{ "border-s": j() }],
        "border-color-e": [{ "border-e": j() }],
        "border-color-bs": [{ "border-bs": j() }],
        "border-color-be": [{ "border-be": j() }],
        "border-color-t": [{ "border-t": j() }],
        "border-color-r": [{ "border-r": j() }],
        "border-color-b": [{ "border-b": j() }],
        "border-color-l": [{ "border-l": j() }],
        "divide-color": [{ divide: j() }],
        "outline-style": [{ outline: [...L(), `none`, `hidden`] }],
        "outline-offset": [{ "outline-offset": [U, X, q] }],
        "outline-w": [{ outline: [``, U, Z, J] }],
        "outline-color": [{ outline: j() }],
        shadow: [{ shadow: [``, `none`, u, Ee, Y] }],
        "shadow-color": [{ shadow: j() }],
        "inset-shadow": [{ "inset-shadow": [`none`, d, Ee, Y] }],
        "inset-shadow-color": [{ "inset-shadow": j() }],
        "ring-w": [{ ring: I() }],
        "ring-w-inset": [`ring-inset`],
        "ring-color": [{ ring: j() }],
        "ring-offset-w": [{ "ring-offset": [U, J] }],
        "ring-offset-color": [{ "ring-offset": j() }],
        "inset-ring-w": [{ "inset-ring": I() }],
        "inset-ring-color": [{ "inset-ring": j() }],
        "text-shadow": [{ "text-shadow": [`none`, f, Ee, Y] }],
        "text-shadow-color": [{ "text-shadow": j() }],
        opacity: [{ opacity: [U, X, q] }],
        "mix-blend": [{ "mix-blend": [...se(), `plus-darker`, `plus-lighter`] }],
        "bg-blend": [{ "bg-blend": se() }],
        "mask-clip": [
          { "mask-clip": [`border`, `padding`, `content`, `fill`, `stroke`, `view`] },
          `mask-no-clip`,
        ],
        "mask-composite": [{ mask: [`add`, `subtract`, `intersect`, `exclude`] }],
        "mask-image-linear-pos": [{ "mask-linear": [U] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": R() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": R() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": j() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": j() }],
        "mask-image-t-from-pos": [{ "mask-t-from": R() }],
        "mask-image-t-to-pos": [{ "mask-t-to": R() }],
        "mask-image-t-from-color": [{ "mask-t-from": j() }],
        "mask-image-t-to-color": [{ "mask-t-to": j() }],
        "mask-image-r-from-pos": [{ "mask-r-from": R() }],
        "mask-image-r-to-pos": [{ "mask-r-to": R() }],
        "mask-image-r-from-color": [{ "mask-r-from": j() }],
        "mask-image-r-to-color": [{ "mask-r-to": j() }],
        "mask-image-b-from-pos": [{ "mask-b-from": R() }],
        "mask-image-b-to-pos": [{ "mask-b-to": R() }],
        "mask-image-b-from-color": [{ "mask-b-from": j() }],
        "mask-image-b-to-color": [{ "mask-b-to": j() }],
        "mask-image-l-from-pos": [{ "mask-l-from": R() }],
        "mask-image-l-to-pos": [{ "mask-l-to": R() }],
        "mask-image-l-from-color": [{ "mask-l-from": j() }],
        "mask-image-l-to-color": [{ "mask-l-to": j() }],
        "mask-image-x-from-pos": [{ "mask-x-from": R() }],
        "mask-image-x-to-pos": [{ "mask-x-to": R() }],
        "mask-image-x-from-color": [{ "mask-x-from": j() }],
        "mask-image-x-to-color": [{ "mask-x-to": j() }],
        "mask-image-y-from-pos": [{ "mask-y-from": R() }],
        "mask-image-y-to-pos": [{ "mask-y-to": R() }],
        "mask-image-y-from-color": [{ "mask-y-from": j() }],
        "mask-image-y-to-color": [{ "mask-y-to": j() }],
        "mask-image-radial": [{ "mask-radial": [X, q] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": R() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": R() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": j() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": j() }],
        "mask-image-radial-shape": [{ "mask-radial": [`circle`, `ellipse`] }],
        "mask-image-radial-size": [
          { "mask-radial": [{ closest: [`side`, `corner`], farthest: [`side`, `corner`] }] },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": y() }],
        "mask-image-conic-pos": [{ "mask-conic": [U] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": R() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": R() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": j() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": j() }],
        "mask-mode": [{ mask: [`alpha`, `luminance`, `match`] }],
        "mask-origin": [
          { "mask-origin": [`border`, `padding`, `content`, `fill`, `stroke`, `view`] },
        ],
        "mask-position": [{ mask: ae() }],
        "mask-repeat": [{ mask: oe() }],
        "mask-size": [{ mask: M() }],
        "mask-type": [{ "mask-type": [`alpha`, `luminance`] }],
        "mask-image": [{ mask: [`none`, X, q] }],
        filter: [{ filter: [``, `none`, X, q] }],
        blur: [{ blur: ce() }],
        brightness: [{ brightness: [U, X, q] }],
        contrast: [{ contrast: [U, X, q] }],
        "drop-shadow": [{ "drop-shadow": [``, `none`, p, Ee, Y] }],
        "drop-shadow-color": [{ "drop-shadow": j() }],
        grayscale: [{ grayscale: [``, U, X, q] }],
        "hue-rotate": [{ "hue-rotate": [U, X, q] }],
        invert: [{ invert: [``, U, X, q] }],
        saturate: [{ saturate: [U, X, q] }],
        sepia: [{ sepia: [``, U, X, q] }],
        "backdrop-filter": [{ "backdrop-filter": [``, `none`, X, q] }],
        "backdrop-blur": [{ "backdrop-blur": ce() }],
        "backdrop-brightness": [{ "backdrop-brightness": [U, X, q] }],
        "backdrop-contrast": [{ "backdrop-contrast": [U, X, q] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [``, U, X, q] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [U, X, q] }],
        "backdrop-invert": [{ "backdrop-invert": [``, U, X, q] }],
        "backdrop-opacity": [{ "backdrop-opacity": [U, X, q] }],
        "backdrop-saturate": [{ "backdrop-saturate": [U, X, q] }],
        "backdrop-sepia": [{ "backdrop-sepia": [``, U, X, q] }],
        "border-collapse": [{ border: [`collapse`, `separate`] }],
        "border-spacing": [{ "border-spacing": C() }],
        "border-spacing-x": [{ "border-spacing-x": C() }],
        "border-spacing-y": [{ "border-spacing-y": C() }],
        "table-layout": [{ table: [`auto`, `fixed`] }],
        caption: [{ caption: [`top`, `bottom`] }],
        transition: [
          { transition: [``, `all`, `colors`, `opacity`, `shadow`, `transform`, `none`, X, q] },
        ],
        "transition-behavior": [{ transition: [`normal`, `discrete`] }],
        duration: [{ duration: [U, `initial`, X, q] }],
        ease: [{ ease: [`linear`, `initial`, g, X, q] }],
        delay: [{ delay: [U, X, q] }],
        animate: [{ animate: [`none`, _, X, q] }],
        backface: [{ backface: [`hidden`, `visible`] }],
        perspective: [{ perspective: [m, X, q] }],
        "perspective-origin": [{ "perspective-origin": b() }],
        rotate: [{ rotate: z() }],
        "rotate-x": [{ "rotate-x": z() }],
        "rotate-y": [{ "rotate-y": z() }],
        "rotate-z": [{ "rotate-z": z() }],
        scale: [{ scale: B() }],
        "scale-x": [{ "scale-x": B() }],
        "scale-y": [{ "scale-y": B() }],
        "scale-z": [{ "scale-z": B() }],
        "scale-3d": [`scale-3d`],
        skew: [{ skew: V() }],
        "skew-x": [{ "skew-x": V() }],
        "skew-y": [{ "skew-y": V() }],
        transform: [{ transform: [X, q, ``, `none`, `gpu`, `cpu`] }],
        "transform-origin": [{ origin: b() }],
        "transform-style": [{ transform: [`3d`, `flat`] }],
        translate: [{ translate: K() }],
        "translate-x": [{ "translate-x": K() }],
        "translate-y": [{ "translate-y": K() }],
        "translate-z": [{ "translate-z": K() }],
        "translate-none": [`translate-none`],
        zoom: [{ zoom: [W, X, q] }],
        accent: [{ accent: j() }],
        appearance: [{ appearance: [`none`, `auto`] }],
        "caret-color": [{ caret: j() }],
        "color-scheme": [
          { scheme: [`normal`, `dark`, `light`, `light-dark`, `only-dark`, `only-light`] },
        ],
        cursor: [
          {
            cursor: [
              `auto`,
              `default`,
              `pointer`,
              `wait`,
              `text`,
              `move`,
              `help`,
              `not-allowed`,
              `none`,
              `context-menu`,
              `progress`,
              `cell`,
              `crosshair`,
              `vertical-text`,
              `alias`,
              `copy`,
              `no-drop`,
              `grab`,
              `grabbing`,
              `all-scroll`,
              `col-resize`,
              `row-resize`,
              `n-resize`,
              `e-resize`,
              `s-resize`,
              `w-resize`,
              `ne-resize`,
              `nw-resize`,
              `se-resize`,
              `sw-resize`,
              `ew-resize`,
              `ns-resize`,
              `nesw-resize`,
              `nwse-resize`,
              `zoom-in`,
              `zoom-out`,
              X,
              q,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": [`fixed`, `content`] }],
        "pointer-events": [{ "pointer-events": [`auto`, `none`] }],
        resize: [{ resize: [`none`, ``, `y`, `x`] }],
        "scroll-behavior": [{ scroll: [`auto`, `smooth`] }],
        "scrollbar-thumb-color": [{ "scrollbar-thumb": j() }],
        "scrollbar-track-color": [{ "scrollbar-track": j() }],
        "scrollbar-gutter": [{ "scrollbar-gutter": [`auto`, `stable`, `both`] }],
        "scrollbar-w": [{ scrollbar: [`auto`, `thin`, `none`] }],
        "scroll-m": [{ "scroll-m": C() }],
        "scroll-mx": [{ "scroll-mx": C() }],
        "scroll-my": [{ "scroll-my": C() }],
        "scroll-ms": [{ "scroll-ms": C() }],
        "scroll-me": [{ "scroll-me": C() }],
        "scroll-mbs": [{ "scroll-mbs": C() }],
        "scroll-mbe": [{ "scroll-mbe": C() }],
        "scroll-mt": [{ "scroll-mt": C() }],
        "scroll-mr": [{ "scroll-mr": C() }],
        "scroll-mb": [{ "scroll-mb": C() }],
        "scroll-ml": [{ "scroll-ml": C() }],
        "scroll-p": [{ "scroll-p": C() }],
        "scroll-px": [{ "scroll-px": C() }],
        "scroll-py": [{ "scroll-py": C() }],
        "scroll-ps": [{ "scroll-ps": C() }],
        "scroll-pe": [{ "scroll-pe": C() }],
        "scroll-pbs": [{ "scroll-pbs": C() }],
        "scroll-pbe": [{ "scroll-pbe": C() }],
        "scroll-pt": [{ "scroll-pt": C() }],
        "scroll-pr": [{ "scroll-pr": C() }],
        "scroll-pb": [{ "scroll-pb": C() }],
        "scroll-pl": [{ "scroll-pl": C() }],
        "snap-align": [{ snap: [`start`, `end`, `center`, `align-none`] }],
        "snap-stop": [{ snap: [`normal`, `always`] }],
        "snap-type": [{ snap: [`none`, `x`, `y`, `both`] }],
        "snap-strictness": [{ snap: [`mandatory`, `proximity`] }],
        touch: [{ touch: [`auto`, `none`, `manipulation`] }],
        "touch-x": [{ "touch-pan": [`x`, `left`, `right`] }],
        "touch-y": [{ "touch-pan": [`y`, `up`, `down`] }],
        "touch-pz": [`touch-pinch-zoom`],
        select: [{ select: [`none`, `text`, `all`, `auto`] }],
        "will-change": [{ "will-change": [`auto`, `scroll`, `contents`, `transform`, X, q] }],
        fill: [{ fill: [`none`, ...j()] }],
        "stroke-w": [{ stroke: [U, Z, J, _e] }],
        stroke: [{ stroke: [`none`, ...j()] }],
        "forced-color-adjust": [{ "forced-color-adjust": [`auto`, `none`] }],
      },
      conflictingClassGroups: {
        "container-named": [`container-type`],
        overflow: [`overflow-x`, `overflow-y`],
        overscroll: [`overscroll-x`, `overscroll-y`],
        inset: [
          `inset-x`,
          `inset-y`,
          `inset-bs`,
          `inset-be`,
          `start`,
          `end`,
          `top`,
          `right`,
          `bottom`,
          `left`,
        ],
        "inset-x": [`right`, `left`],
        "inset-y": [`top`, `bottom`],
        flex: [`basis`, `grow`, `shrink`],
        gap: [`gap-x`, `gap-y`],
        p: [`px`, `py`, `ps`, `pe`, `pbs`, `pbe`, `pt`, `pr`, `pb`, `pl`],
        px: [`pr`, `pl`],
        py: [`pt`, `pb`],
        m: [`mx`, `my`, `ms`, `me`, `mbs`, `mbe`, `mt`, `mr`, `mb`, `ml`],
        mx: [`mr`, `ml`],
        my: [`mt`, `mb`],
        size: [`w`, `h`],
        "font-size": [`leading`],
        "fvn-normal": [
          `fvn-ordinal`,
          `fvn-slashed-zero`,
          `fvn-figure`,
          `fvn-spacing`,
          `fvn-fraction`,
        ],
        "fvn-ordinal": [`fvn-normal`],
        "fvn-slashed-zero": [`fvn-normal`],
        "fvn-figure": [`fvn-normal`],
        "fvn-spacing": [`fvn-normal`],
        "fvn-fraction": [`fvn-normal`],
        "line-clamp": [`display`, `overflow`],
        rounded: [
          `rounded-s`,
          `rounded-e`,
          `rounded-t`,
          `rounded-r`,
          `rounded-b`,
          `rounded-l`,
          `rounded-ss`,
          `rounded-se`,
          `rounded-ee`,
          `rounded-es`,
          `rounded-tl`,
          `rounded-tr`,
          `rounded-br`,
          `rounded-bl`,
        ],
        "rounded-s": [`rounded-ss`, `rounded-es`],
        "rounded-e": [`rounded-se`, `rounded-ee`],
        "rounded-t": [`rounded-tl`, `rounded-tr`],
        "rounded-r": [`rounded-tr`, `rounded-br`],
        "rounded-b": [`rounded-br`, `rounded-bl`],
        "rounded-l": [`rounded-tl`, `rounded-bl`],
        "border-spacing": [`border-spacing-x`, `border-spacing-y`],
        "border-w": [
          `border-w-x`,
          `border-w-y`,
          `border-w-s`,
          `border-w-e`,
          `border-w-bs`,
          `border-w-be`,
          `border-w-t`,
          `border-w-r`,
          `border-w-b`,
          `border-w-l`,
        ],
        "border-w-x": [`border-w-r`, `border-w-l`],
        "border-w-y": [`border-w-t`, `border-w-b`],
        "border-color": [
          `border-color-x`,
          `border-color-y`,
          `border-color-s`,
          `border-color-e`,
          `border-color-bs`,
          `border-color-be`,
          `border-color-t`,
          `border-color-r`,
          `border-color-b`,
          `border-color-l`,
        ],
        "border-color-x": [`border-color-r`, `border-color-l`],
        "border-color-y": [`border-color-t`, `border-color-b`],
        translate: [`translate-x`, `translate-y`, `translate-none`],
        "translate-none": [`translate`, `translate-x`, `translate-y`, `translate-z`],
        "scroll-m": [
          `scroll-mx`,
          `scroll-my`,
          `scroll-ms`,
          `scroll-me`,
          `scroll-mbs`,
          `scroll-mbe`,
          `scroll-mt`,
          `scroll-mr`,
          `scroll-mb`,
          `scroll-ml`,
        ],
        "scroll-mx": [`scroll-mr`, `scroll-ml`],
        "scroll-my": [`scroll-mt`, `scroll-mb`],
        "scroll-p": [
          `scroll-px`,
          `scroll-py`,
          `scroll-ps`,
          `scroll-pe`,
          `scroll-pbs`,
          `scroll-pbe`,
          `scroll-pt`,
          `scroll-pr`,
          `scroll-pb`,
          `scroll-pl`,
        ],
        "scroll-px": [`scroll-pr`, `scroll-pl`],
        "scroll-py": [`scroll-pt`, `scroll-pb`],
        touch: [`touch-x`, `touch-y`, `touch-pz`],
        "touch-x": [`touch`],
        "touch-y": [`touch`],
        "touch-pz": [`touch`],
      },
      conflictingClassGroupModifiers: { "font-size": [`leading`] },
      postfixLookupClassGroups: [`container-type`],
      orderSensitiveModifiers: [
        `*`,
        `**`,
        `after`,
        `backdrop`,
        `before`,
        `details-content`,
        `file`,
        `first-letter`,
        `first-line`,
        `marker`,
        `placeholder`,
        `selection`,
      ],
    };
  });
function Le(...e) {
  return Ie(c(e));
}
export { i as a, t as c, a as i, c as n, r as o, o as r, n as s, Le as t };
