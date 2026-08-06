import { f as e, l as t, r as n } from "./useRouter-CXJd0Kh0.js";
import {
  C as r,
  S as i,
  _ as a,
  b as o,
  c as s,
  d as c,
  f as l,
  g as u,
  h as d,
  l as f,
  m as p,
  p as m,
  u as h,
  v as g,
  x as _,
  y as v,
} from "./index-3yBS4Or6.js";
var y = class extends r {
  constructor(e, t) {
    (super(),
      (this.options = t),
      (this.#e = e),
      (this.#s = null),
      (this.#o = c()),
      this.bindMethods(),
      this.setOptions(t));
  }
  #e;
  #t = void 0;
  #n = void 0;
  #r = void 0;
  #i;
  #a;
  #o;
  #s;
  #c;
  #l;
  #u;
  #d;
  #f;
  #p;
  #m = new Set();
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 &&
      (this.#t.addObserver(this),
      x(this.#t, this.options) ? this.#h() : this.updateResult(),
      this.#y());
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return S(this.#t, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return S(this.#t, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    ((this.listeners = new Set()), this.#b(), this.#x(), this.#t.removeObserver(this));
  }
  setOptions(e) {
    let t = this.options,
      n = this.#t;
    if (
      ((this.options = this.#e.defaultQueryOptions(e)),
      this.options.enabled !== void 0 &&
        typeof this.options.enabled != `boolean` &&
        typeof this.options.enabled != `function` &&
        typeof u(this.options.enabled, this.#t) != `boolean`)
    )
      throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);
    (this.#S(),
      this.#t.setOptions(this.options),
      t._defaulted &&
        !g(this.options, t) &&
        this.#e
          .getQueryCache()
          .notify({ type: `observerOptionsUpdated`, query: this.#t, observer: this }));
    let r = this.hasListeners();
    (r && C(this.#t, n, this.options, t) && this.#h(),
      this.updateResult(),
      r &&
        (this.#t !== n ||
          u(this.options.enabled, this.#t) !== u(t.enabled, this.#t) ||
          a(this.options.staleTime, this.#t) !== a(t.staleTime, this.#t)) &&
        this.#g());
    let i = this.#_();
    r &&
      (this.#t !== n ||
        u(this.options.enabled, this.#t) !== u(t.enabled, this.#t) ||
        i !== this.#p) &&
      this.#v(i);
  }
  getOptimisticResult(e) {
    let t = this.#e.getQueryCache().build(this.#e, e),
      n = this.createResult(t, e);
    return (T(this, n) && ((this.#r = n), (this.#a = this.options), (this.#i = this.#t.state)), n);
  }
  getCurrentResult() {
    return this.#r;
  }
  trackResult(e, t) {
    return new Proxy(e, {
      get: (e, n) => (
        this.trackProp(n),
        t?.(n),
        n === `promise` &&
          (this.trackProp(`data`),
          !this.options.experimental_prefetchInRender &&
            this.#o.status === `pending` &&
            this.#o.reject(Error(`experimental_prefetchInRender feature flag is not enabled`))),
        Reflect.get(e, n)
      ),
    });
  }
  trackProp(e) {
    this.#m.add(e);
  }
  getCurrentQuery() {
    return this.#t;
  }
  refetch({ ...e } = {}) {
    return this.fetch({ ...e });
  }
  fetchOptimistic(e) {
    let t = this.#e.defaultQueryOptions(e),
      n = this.#e.getQueryCache().build(this.#e, t);
    return n.fetch().then(() => this.createResult(n, t));
  }
  fetch(e) {
    return this.#h({ ...e, cancelRefetch: e.cancelRefetch ?? !0 }).then(
      () => (this.updateResult(), this.#r),
    );
  }
  #h(e) {
    this.#S();
    let t = this.#t.fetch(this.options, e);
    return (e?.throwOnError || (t = t.catch(p)), t);
  }
  #g() {
    this.#b();
    let e = a(this.options.staleTime, this.#t);
    if (l.isServer() || this.#r.isStale || !m(e)) return;
    let t = o(this.#r.dataUpdatedAt, e) + 1;
    this.#d = _.setTimeout(() => {
      this.#r.isStale || this.updateResult();
    }, t);
  }
  #_() {
    return (
      (typeof this.options.refetchInterval == `function`
        ? this.options.refetchInterval(this.#t)
        : this.options.refetchInterval) ?? !1
    );
  }
  #v(e) {
    (this.#x(),
      (this.#p = e),
      !(l.isServer() || u(this.options.enabled, this.#t) === !1 || !m(this.#p) || this.#p === 0) &&
        (this.#f = _.setInterval(() => {
          (this.options.refetchIntervalInBackground || i.isFocused()) && this.#h();
        }, this.#p)));
  }
  #y() {
    (this.#g(), this.#v(this.#_()));
  }
  #b() {
    this.#d !== void 0 && (_.clearTimeout(this.#d), (this.#d = void 0));
  }
  #x() {
    this.#f !== void 0 && (_.clearInterval(this.#f), (this.#f = void 0));
  }
  createResult(e, t) {
    let n = this.#t,
      r = this.options,
      i = this.#r,
      a = this.#i,
      o = this.#a,
      s = e === n ? this.#n : e.state,
      { state: l } = e,
      p = { ...l },
      m = !1,
      h;
    if (t._optimisticResults) {
      let i = this.hasListeners(),
        a = !i && x(e, t),
        o = i && C(e, n, t, r);
      ((a || o) && (p = { ...p, ...f(l.data, e.options) }),
        t._optimisticResults === `isRestoring` && (p.fetchStatus = `idle`));
    }
    let { error: g, errorUpdatedAt: _, status: v } = p;
    h = p.data;
    let y = !1;
    if (t.placeholderData !== void 0 && h === void 0 && v === `pending`) {
      let e;
      (i?.isPlaceholderData && t.placeholderData === o?.placeholderData
        ? ((e = i.data), (y = !0))
        : (e =
            typeof t.placeholderData == `function`
              ? t.placeholderData(this.#u?.state.data, this.#u)
              : t.placeholderData),
        e !== void 0 && ((v = `success`), (h = d(i?.data, e, t)), (m = !0)));
    }
    if (t.select && h !== void 0 && !y)
      if (i && h === a?.data && t.select === this.#c) h = this.#l;
      else
        try {
          ((this.#c = t.select),
            (h = t.select(h)),
            (h = d(i?.data, h, t)),
            (this.#l = h),
            (this.#s = null));
        } catch (e) {
          this.#s = e;
        }
    this.#s && ((g = this.#s), (h = this.#l), (_ = Date.now()), (v = `error`));
    let b = p.fetchStatus === `fetching`,
      S = v === `pending`,
      T = v === `error`,
      E = S && b,
      D = h !== void 0,
      O = {
        status: v,
        fetchStatus: p.fetchStatus,
        isPending: S,
        isSuccess: v === `success`,
        isError: T,
        isInitialLoading: E,
        isLoading: E,
        data: h,
        dataUpdatedAt: p.dataUpdatedAt,
        error: g,
        errorUpdatedAt: _,
        failureCount: p.fetchFailureCount,
        failureReason: p.fetchFailureReason,
        errorUpdateCount: p.errorUpdateCount,
        isFetched: e.isFetched(),
        isFetchedAfterMount:
          p.dataUpdateCount > s.dataUpdateCount || p.errorUpdateCount > s.errorUpdateCount,
        isFetching: b,
        isRefetching: b && !S,
        isLoadingError: T && !D,
        isPaused: p.fetchStatus === `paused`,
        isPlaceholderData: m,
        isRefetchError: T && D,
        isStale: w(e, t),
        refetch: this.refetch,
        promise: this.#o,
        isEnabled: u(t.enabled, e) !== !1,
      };
    if (this.options.experimental_prefetchInRender) {
      let t = O.data !== void 0,
        r = O.status === `error` && !t,
        i = (e) => {
          r ? e.reject(O.error) : t && e.resolve(O.data);
        },
        a = () => {
          i((this.#o = O.promise = c()));
        },
        o = this.#o;
      switch (o.status) {
        case `pending`:
          e.queryHash === n.queryHash && i(o);
          break;
        case `fulfilled`:
          (r || O.data !== o.value) && a();
          break;
        case `rejected`:
          (!r || O.error !== o.reason) && a();
          break;
      }
    }
    return O;
  }
  updateResult() {
    let e = this.#r,
      t = this.createResult(this.#t, this.options);
    ((this.#i = this.#t.state),
      (this.#a = this.options),
      this.#i.data !== void 0 && (this.#u = this.#t),
      !g(t, e) &&
        ((this.#r = t),
        this.#C({
          listeners: (() => {
            if (!e) return !0;
            let { notifyOnChangeProps: t } = this.options,
              n = typeof t == `function` ? t() : t;
            if (n === `all` || (!n && !this.#m.size)) return !0;
            let r = new Set(n ?? this.#m);
            return (
              this.options.throwOnError && r.add(`error`),
              Object.keys(this.#r).some((t) => {
                let n = t;
                return this.#r[n] !== e[n] && r.has(n);
              })
            );
          })(),
        })));
  }
  #S() {
    let e = this.#e.getQueryCache().build(this.#e, this.options);
    if (e === this.#t) return;
    let t = this.#t;
    ((this.#t = e),
      (this.#n = e.state),
      this.hasListeners() && (t?.removeObserver(this), e.addObserver(this)));
  }
  onQueryUpdate() {
    (this.updateResult(), this.hasListeners() && this.#y());
  }
  #C(e) {
    h.batch(() => {
      (e.listeners &&
        this.listeners.forEach((e) => {
          e(this.#r);
        }),
        this.#e.getQueryCache().notify({ query: this.#t, type: `observerResultsUpdated` }));
    });
  }
};
function b(e, t) {
  return (
    u(t.enabled, e) !== !1 &&
    e.state.data === void 0 &&
    !(e.state.status === `error` && u(t.retryOnMount, e) === !1)
  );
}
function x(e, t) {
  return b(e, t) || (e.state.data !== void 0 && S(e, t, t.refetchOnMount));
}
function S(e, t, n) {
  if (u(t.enabled, e) !== !1 && a(t.staleTime, e) !== `static`) {
    let r = typeof n == `function` ? n(e) : n;
    return r === `always` || (r !== !1 && w(e, t));
  }
  return !1;
}
function C(e, t, n, r) {
  return (
    (e !== t || u(r.enabled, e) === !1) && (!n.suspense || e.state.status !== `error`) && w(e, n)
  );
}
function w(e, t) {
  return u(t.enabled, e) !== !1 && e.isStaleByTime(a(t.staleTime, e));
}
function T(e, t) {
  return !g(e.getCurrentResult(), t);
}
n();
var E = e(t(), 1),
  D = E.createContext(!1),
  O = () => E.useContext(D);
D.Provider;
function ee() {
  let e = !1;
  return {
    clearReset: () => {
      e = !1;
    },
    reset: () => {
      e = !0;
    },
    isReset: () => e,
  };
}
var te = E.createContext(ee()),
  ne = () => E.useContext(te),
  re = (e, t, n) => {
    let r =
      n?.state.error && typeof e.throwOnError == `function`
        ? v(e.throwOnError, [n.state.error, n])
        : e.throwOnError;
    (e.suspense || e.experimental_prefetchInRender || r) && (t.isReset() || (e.retryOnMount = !1));
  },
  ie = (e) => {
    E.useEffect(() => {
      e.clearReset();
    }, [e]);
  },
  ae = ({ result: e, errorResetBoundary: t, throwOnError: n, query: r, suspense: i }) =>
    e.isError &&
    !t.isReset() &&
    !e.isFetching &&
    r &&
    ((i && e.data === void 0) || v(n, [e.error, r])),
  oe = (e, t) => t.state.data === void 0,
  se = (e) => {
    if (e.suspense) {
      let t = 1e3,
        n = (e) => (e === `static` ? e : Math.max(e ?? t, t)),
        r = e.staleTime;
      ((e.staleTime = typeof r == `function` ? (...e) => n(r(...e)) : n(r)),
        typeof e.gcTime == `number` && (e.gcTime = Math.max(e.gcTime, t)));
    }
  },
  ce = (e, t) => e.isLoading && e.isFetching && !t,
  le = (e, t) => e?.suspense && t.isPending,
  k = (e, t, n) =>
    t.fetchOptimistic(e).catch(() => {
      n.clearReset();
    });
function ue(e, t, n) {
  let r = O(),
    i = ne(),
    a = s(n),
    o = a.defaultQueryOptions(e);
  a.getDefaultOptions().queries?._experimental_beforeQuery?.(o);
  let c = a.getQueryCache().get(o.queryHash),
    u = e.subscribed !== !1;
  ((o._optimisticResults = r ? `isRestoring` : u ? `optimistic` : void 0),
    se(o),
    re(o, i, c),
    ie(i));
  let d = !a.getQueryCache().get(o.queryHash),
    [f] = E.useState(() => new t(a, o)),
    m = f.getOptimisticResult(o),
    g = !r && u;
  if (
    (E.useSyncExternalStore(
      E.useCallback(
        (e) => {
          let t = g ? f.subscribe(h.batchCalls(e)) : p;
          return (f.updateResult(), t);
        },
        [f, g],
      ),
      () => f.getCurrentResult(),
      () => f.getCurrentResult(),
    ),
    E.useEffect(() => {
      f.setOptions(o);
    }, [o, f]),
    le(o, m))
  )
    throw k(o, f, i);
  if (
    ae({
      result: m,
      errorResetBoundary: i,
      throwOnError: o.throwOnError,
      query: c,
      suspense: o.suspense,
    })
  )
    throw m.error;
  return (
    a.getDefaultOptions().queries?._experimental_afterQuery?.(o, m),
    o.experimental_prefetchInRender &&
      !l.isServer() &&
      ce(m, r) &&
      (d ? k(o, f, i) : c?.promise)?.catch(p).finally(() => {
        f.updateResult();
      }),
    o.notifyOnChangeProps ? m : f.trackResult(m)
  );
}
var de = 365.2425,
  A = 6048e5,
  fe = 864e5,
  pe = 6e4,
  me = 36e5,
  he = 1e3,
  j = 3600 * 24;
(j * 7, ((j * de) / 12) * 3);
var M = Symbol.for(`constructDateFrom`);
function N(e, t) {
  return typeof e == `function`
    ? e(t)
    : e && typeof e == `object` && M in e
      ? e[M](t)
      : e instanceof Date
        ? new e.constructor(t)
        : new Date(t);
}
function P(e, t) {
  return N(t || e, e);
}
var ge = {};
function F() {
  return ge;
}
function I(e, t) {
  let n = F(),
    r =
      t?.weekStartsOn ??
      t?.locale?.options?.weekStartsOn ??
      n.weekStartsOn ??
      n.locale?.options?.weekStartsOn ??
      0,
    i = P(e, t?.in),
    a = i.getDay(),
    o = (a < r ? 7 : 0) + a - r;
  return (i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i);
}
function L(e, t) {
  return I(e, { ...t, weekStartsOn: 1 });
}
function R(e, t) {
  let n = P(e, t?.in),
    r = n.getFullYear(),
    i = N(n, 0);
  (i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0));
  let a = L(i),
    o = N(n, 0);
  (o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0));
  let s = L(o);
  return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
function z(e) {
  let t = P(e),
    n = new Date(
      Date.UTC(
        t.getFullYear(),
        t.getMonth(),
        t.getDate(),
        t.getHours(),
        t.getMinutes(),
        t.getSeconds(),
        t.getMilliseconds(),
      ),
    );
  return (n.setUTCFullYear(t.getFullYear()), e - +n);
}
function B(e, ...t) {
  let n = N.bind(null, e || t.find((e) => typeof e == `object`));
  return t.map(n);
}
function V(e, t) {
  let n = P(e, t?.in);
  return (n.setHours(0, 0, 0, 0), n);
}
function H(e, t, n) {
  let [r, i] = B(n?.in, e, t),
    a = V(r),
    o = V(i),
    s = +a - z(a),
    c = +o - z(o);
  return Math.round((s - c) / fe);
}
function _e(e, t) {
  let n = R(e, t),
    r = N(t?.in || e, 0);
  return (r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), L(r));
}
function U(e) {
  return (
    e instanceof Date ||
    (typeof e == `object` && Object.prototype.toString.call(e) === `[object Date]`)
  );
}
function ve(e) {
  return !((!U(e) && typeof e != `number`) || isNaN(+P(e)));
}
function W(e, t) {
  let n = P(e, t?.in);
  return (n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n);
}
var ye = {
    lessThanXSeconds: { one: `less than a second`, other: `less than {{count}} seconds` },
    xSeconds: { one: `1 second`, other: `{{count}} seconds` },
    halfAMinute: `half a minute`,
    lessThanXMinutes: { one: `less than a minute`, other: `less than {{count}} minutes` },
    xMinutes: { one: `1 minute`, other: `{{count}} minutes` },
    aboutXHours: { one: `about 1 hour`, other: `about {{count}} hours` },
    xHours: { one: `1 hour`, other: `{{count}} hours` },
    xDays: { one: `1 day`, other: `{{count}} days` },
    aboutXWeeks: { one: `about 1 week`, other: `about {{count}} weeks` },
    xWeeks: { one: `1 week`, other: `{{count}} weeks` },
    aboutXMonths: { one: `about 1 month`, other: `about {{count}} months` },
    xMonths: { one: `1 month`, other: `{{count}} months` },
    aboutXYears: { one: `about 1 year`, other: `about {{count}} years` },
    xYears: { one: `1 year`, other: `{{count}} years` },
    overXYears: { one: `over 1 year`, other: `over {{count}} years` },
    almostXYears: { one: `almost 1 year`, other: `almost {{count}} years` },
  },
  be = (e, t, n) => {
    let r,
      i = ye[e];
    return (
      (r = typeof i == `string` ? i : t === 1 ? i.one : i.other.replace(`{{count}}`, t.toString())),
      n?.addSuffix ? (n.comparison && n.comparison > 0 ? `in ` + r : r + ` ago`) : r
    );
  };
function G(e) {
  return (t = {}) => {
    let n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
var xe = {
    date: G({
      formats: {
        full: `EEEE, MMMM do, y`,
        long: `MMMM do, y`,
        medium: `MMM d, y`,
        short: `MM/dd/yyyy`,
      },
      defaultWidth: `full`,
    }),
    time: G({
      formats: {
        full: `h:mm:ss a zzzz`,
        long: `h:mm:ss a z`,
        medium: `h:mm:ss a`,
        short: `h:mm a`,
      },
      defaultWidth: `full`,
    }),
    dateTime: G({
      formats: {
        full: `{{date}} 'at' {{time}}`,
        long: `{{date}} 'at' {{time}}`,
        medium: `{{date}}, {{time}}`,
        short: `{{date}}, {{time}}`,
      },
      defaultWidth: `full`,
    }),
  },
  Se = {
    lastWeek: `'last' eeee 'at' p`,
    yesterday: `'yesterday at' p`,
    today: `'today at' p`,
    tomorrow: `'tomorrow at' p`,
    nextWeek: `eeee 'at' p`,
    other: `P`,
  },
  Ce = (e, t, n, r) => Se[e];
function K(e) {
  return (t, n) => {
    let r = n?.context ? String(n.context) : `standalone`,
      i;
    if (r === `formatting` && e.formattingValues) {
      let t = e.defaultFormattingWidth || e.defaultWidth,
        r = n?.width ? String(n.width) : t;
      i = e.formattingValues[r] || e.formattingValues[t];
    } else {
      let t = e.defaultWidth,
        r = n?.width ? String(n.width) : e.defaultWidth;
      i = e.values[r] || e.values[t];
    }
    let a = e.argumentCallback ? e.argumentCallback(t) : t;
    return i[a];
  };
}
var we = {
  ordinalNumber: (e, t) => {
    let n = Number(e),
      r = n % 100;
    if (r > 20 || r < 10)
      switch (r % 10) {
        case 1:
          return n + `st`;
        case 2:
          return n + `nd`;
        case 3:
          return n + `rd`;
      }
    return n + `th`;
  },
  era: K({
    values: {
      narrow: [`B`, `A`],
      abbreviated: [`BC`, `AD`],
      wide: [`Before Christ`, `Anno Domini`],
    },
    defaultWidth: `wide`,
  }),
  quarter: K({
    values: {
      narrow: [`1`, `2`, `3`, `4`],
      abbreviated: [`Q1`, `Q2`, `Q3`, `Q4`],
      wide: [`1st quarter`, `2nd quarter`, `3rd quarter`, `4th quarter`],
    },
    defaultWidth: `wide`,
    argumentCallback: (e) => e - 1,
  }),
  month: K({
    values: {
      narrow: [`J`, `F`, `M`, `A`, `M`, `J`, `J`, `A`, `S`, `O`, `N`, `D`],
      abbreviated: [
        `Jan`,
        `Feb`,
        `Mar`,
        `Apr`,
        `May`,
        `Jun`,
        `Jul`,
        `Aug`,
        `Sep`,
        `Oct`,
        `Nov`,
        `Dec`,
      ],
      wide: [
        `January`,
        `February`,
        `March`,
        `April`,
        `May`,
        `June`,
        `July`,
        `August`,
        `September`,
        `October`,
        `November`,
        `December`,
      ],
    },
    defaultWidth: `wide`,
  }),
  day: K({
    values: {
      narrow: [`S`, `M`, `T`, `W`, `T`, `F`, `S`],
      short: [`Su`, `Mo`, `Tu`, `We`, `Th`, `Fr`, `Sa`],
      abbreviated: [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
      wide: [`Sunday`, `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`],
    },
    defaultWidth: `wide`,
  }),
  dayPeriod: K({
    values: {
      narrow: {
        am: `a`,
        pm: `p`,
        midnight: `mi`,
        noon: `n`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`,
      },
      abbreviated: {
        am: `AM`,
        pm: `PM`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`,
      },
      wide: {
        am: `a.m.`,
        pm: `p.m.`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`,
      },
    },
    defaultWidth: `wide`,
    formattingValues: {
      narrow: {
        am: `a`,
        pm: `p`,
        midnight: `mi`,
        noon: `n`,
        morning: `in the morning`,
        afternoon: `in the afternoon`,
        evening: `in the evening`,
        night: `at night`,
      },
      abbreviated: {
        am: `AM`,
        pm: `PM`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `in the morning`,
        afternoon: `in the afternoon`,
        evening: `in the evening`,
        night: `at night`,
      },
      wide: {
        am: `a.m.`,
        pm: `p.m.`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `in the morning`,
        afternoon: `in the afternoon`,
        evening: `in the evening`,
        night: `at night`,
      },
    },
    defaultFormattingWidth: `wide`,
  }),
};
function q(e) {
  return (t, n = {}) => {
    let r = n.width,
      i = (r && e.matchPatterns[r]) || e.matchPatterns[e.defaultMatchWidth],
      a = t.match(i);
    if (!a) return null;
    let o = a[0],
      s = (r && e.parsePatterns[r]) || e.parsePatterns[e.defaultParseWidth],
      c = Array.isArray(s) ? Ee(s, (e) => e.test(o)) : Te(s, (e) => e.test(o)),
      l;
    ((l = e.valueCallback ? e.valueCallback(c) : c),
      (l = n.valueCallback ? n.valueCallback(l) : l));
    let u = t.slice(o.length);
    return { value: l, rest: u };
  };
}
function Te(e, t) {
  for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function Ee(e, t) {
  for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function De(e) {
  return (t, n = {}) => {
    let r = t.match(e.matchPattern);
    if (!r) return null;
    let i = r[0],
      a = t.match(e.parsePattern);
    if (!a) return null;
    let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
    o = n.valueCallback ? n.valueCallback(o) : o;
    let s = t.slice(i.length);
    return { value: o, rest: s };
  };
}
var Oe = {
  code: `en-US`,
  formatDistance: be,
  formatLong: xe,
  formatRelative: Ce,
  localize: we,
  match: {
    ordinalNumber: De({
      matchPattern: /^(\d+)(th|st|nd|rd)?/i,
      parsePattern: /\d+/i,
      valueCallback: (e) => parseInt(e, 10),
    }),
    era: q({
      matchPatterns: {
        narrow: /^(b|a)/i,
        abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
        wide: /^(before christ|before common era|anno domini|common era)/i,
      },
      defaultMatchWidth: `wide`,
      parsePatterns: { any: [/^b/i, /^(a|c)/i] },
      defaultParseWidth: `any`,
    }),
    quarter: q({
      matchPatterns: {
        narrow: /^[1234]/i,
        abbreviated: /^q[1234]/i,
        wide: /^[1234](th|st|nd|rd)? quarter/i,
      },
      defaultMatchWidth: `wide`,
      parsePatterns: { any: [/1/i, /2/i, /3/i, /4/i] },
      defaultParseWidth: `any`,
      valueCallback: (e) => e + 1,
    }),
    month: q({
      matchPatterns: {
        narrow: /^[jfmasond]/i,
        abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
        wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i,
      },
      defaultMatchWidth: `wide`,
      parsePatterns: {
        narrow: [
          /^j/i,
          /^f/i,
          /^m/i,
          /^a/i,
          /^m/i,
          /^j/i,
          /^j/i,
          /^a/i,
          /^s/i,
          /^o/i,
          /^n/i,
          /^d/i,
        ],
        any: [
          /^ja/i,
          /^f/i,
          /^mar/i,
          /^ap/i,
          /^may/i,
          /^jun/i,
          /^jul/i,
          /^au/i,
          /^s/i,
          /^o/i,
          /^n/i,
          /^d/i,
        ],
      },
      defaultParseWidth: `any`,
    }),
    day: q({
      matchPatterns: {
        narrow: /^[smtwf]/i,
        short: /^(su|mo|tu|we|th|fr|sa)/i,
        abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
        wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i,
      },
      defaultMatchWidth: `wide`,
      parsePatterns: {
        narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
        any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i],
      },
      defaultParseWidth: `any`,
    }),
    dayPeriod: q({
      matchPatterns: {
        narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
        any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i,
      },
      defaultMatchWidth: `any`,
      parsePatterns: {
        any: {
          am: /^a/i,
          pm: /^p/i,
          midnight: /^mi/i,
          noon: /^no/i,
          morning: /morning/i,
          afternoon: /afternoon/i,
          evening: /evening/i,
          night: /night/i,
        },
      },
      defaultParseWidth: `any`,
    }),
  },
  options: { weekStartsOn: 0, firstWeekContainsDate: 1 },
};
function ke(e, t) {
  let n = P(e, t?.in);
  return H(n, W(n)) + 1;
}
function Ae(e, t) {
  let n = P(e, t?.in),
    r = L(n) - +_e(n);
  return Math.round(r / A) + 1;
}
function J(e, t) {
  let n = P(e, t?.in),
    r = n.getFullYear(),
    i = F(),
    a =
      t?.firstWeekContainsDate ??
      t?.locale?.options?.firstWeekContainsDate ??
      i.firstWeekContainsDate ??
      i.locale?.options?.firstWeekContainsDate ??
      1,
    o = N(t?.in || e, 0);
  (o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0));
  let s = I(o, t),
    c = N(t?.in || e, 0);
  (c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0));
  let l = I(c, t);
  return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function je(e, t) {
  let n = F(),
    r =
      t?.firstWeekContainsDate ??
      t?.locale?.options?.firstWeekContainsDate ??
      n.firstWeekContainsDate ??
      n.locale?.options?.firstWeekContainsDate ??
      1,
    i = J(e, t),
    a = N(t?.in || e, 0);
  return (a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), I(a, t));
}
function Me(e, t) {
  let n = P(e, t?.in),
    r = I(n, t) - +je(n, t);
  return Math.round(r / A) + 1;
}
function Y(e, t) {
  return (e < 0 ? `-` : ``) + Math.abs(e).toString().padStart(t, `0`);
}
var X = {
    y(e, t) {
      let n = e.getFullYear(),
        r = n > 0 ? n : 1 - n;
      return Y(t === `yy` ? r % 100 : r, t.length);
    },
    M(e, t) {
      let n = e.getMonth();
      return t === `M` ? String(n + 1) : Y(n + 1, 2);
    },
    d(e, t) {
      return Y(e.getDate(), t.length);
    },
    a(e, t) {
      let n = e.getHours() / 12 >= 1 ? `pm` : `am`;
      switch (t) {
        case `a`:
        case `aa`:
          return n.toUpperCase();
        case `aaa`:
          return n;
        case `aaaaa`:
          return n[0];
        default:
          return n === `am` ? `a.m.` : `p.m.`;
      }
    },
    h(e, t) {
      return Y(e.getHours() % 12 || 12, t.length);
    },
    H(e, t) {
      return Y(e.getHours(), t.length);
    },
    m(e, t) {
      return Y(e.getMinutes(), t.length);
    },
    s(e, t) {
      return Y(e.getSeconds(), t.length);
    },
    S(e, t) {
      let n = t.length,
        r = e.getMilliseconds();
      return Y(Math.trunc(r * 10 ** (n - 3)), t.length);
    },
  },
  Z = {
    am: `am`,
    pm: `pm`,
    midnight: `midnight`,
    noon: `noon`,
    morning: `morning`,
    afternoon: `afternoon`,
    evening: `evening`,
    night: `night`,
  },
  Ne = {
    G: function (e, t, n) {
      let r = +(e.getFullYear() > 0);
      switch (t) {
        case `G`:
        case `GG`:
        case `GGG`:
          return n.era(r, { width: `abbreviated` });
        case `GGGGG`:
          return n.era(r, { width: `narrow` });
        default:
          return n.era(r, { width: `wide` });
      }
    },
    y: function (e, t, n) {
      if (t === `yo`) {
        let t = e.getFullYear(),
          r = t > 0 ? t : 1 - t;
        return n.ordinalNumber(r, { unit: `year` });
      }
      return X.y(e, t);
    },
    Y: function (e, t, n, r) {
      let i = J(e, r),
        a = i > 0 ? i : 1 - i;
      return t === `YY`
        ? Y(a % 100, 2)
        : t === `Yo`
          ? n.ordinalNumber(a, { unit: `year` })
          : Y(a, t.length);
    },
    R: function (e, t) {
      return Y(R(e), t.length);
    },
    u: function (e, t) {
      return Y(e.getFullYear(), t.length);
    },
    Q: function (e, t, n) {
      let r = Math.ceil((e.getMonth() + 1) / 3);
      switch (t) {
        case `Q`:
          return String(r);
        case `QQ`:
          return Y(r, 2);
        case `Qo`:
          return n.ordinalNumber(r, { unit: `quarter` });
        case `QQQ`:
          return n.quarter(r, { width: `abbreviated`, context: `formatting` });
        case `QQQQQ`:
          return n.quarter(r, { width: `narrow`, context: `formatting` });
        default:
          return n.quarter(r, { width: `wide`, context: `formatting` });
      }
    },
    q: function (e, t, n) {
      let r = Math.ceil((e.getMonth() + 1) / 3);
      switch (t) {
        case `q`:
          return String(r);
        case `qq`:
          return Y(r, 2);
        case `qo`:
          return n.ordinalNumber(r, { unit: `quarter` });
        case `qqq`:
          return n.quarter(r, { width: `abbreviated`, context: `standalone` });
        case `qqqqq`:
          return n.quarter(r, { width: `narrow`, context: `standalone` });
        default:
          return n.quarter(r, { width: `wide`, context: `standalone` });
      }
    },
    M: function (e, t, n) {
      let r = e.getMonth();
      switch (t) {
        case `M`:
        case `MM`:
          return X.M(e, t);
        case `Mo`:
          return n.ordinalNumber(r + 1, { unit: `month` });
        case `MMM`:
          return n.month(r, { width: `abbreviated`, context: `formatting` });
        case `MMMMM`:
          return n.month(r, { width: `narrow`, context: `formatting` });
        default:
          return n.month(r, { width: `wide`, context: `formatting` });
      }
    },
    L: function (e, t, n) {
      let r = e.getMonth();
      switch (t) {
        case `L`:
          return String(r + 1);
        case `LL`:
          return Y(r + 1, 2);
        case `Lo`:
          return n.ordinalNumber(r + 1, { unit: `month` });
        case `LLL`:
          return n.month(r, { width: `abbreviated`, context: `standalone` });
        case `LLLLL`:
          return n.month(r, { width: `narrow`, context: `standalone` });
        default:
          return n.month(r, { width: `wide`, context: `standalone` });
      }
    },
    w: function (e, t, n, r) {
      let i = Me(e, r);
      return t === `wo` ? n.ordinalNumber(i, { unit: `week` }) : Y(i, t.length);
    },
    I: function (e, t, n) {
      let r = Ae(e);
      return t === `Io` ? n.ordinalNumber(r, { unit: `week` }) : Y(r, t.length);
    },
    d: function (e, t, n) {
      return t === `do` ? n.ordinalNumber(e.getDate(), { unit: `date` }) : X.d(e, t);
    },
    D: function (e, t, n) {
      let r = ke(e);
      return t === `Do` ? n.ordinalNumber(r, { unit: `dayOfYear` }) : Y(r, t.length);
    },
    E: function (e, t, n) {
      let r = e.getDay();
      switch (t) {
        case `E`:
        case `EE`:
        case `EEE`:
          return n.day(r, { width: `abbreviated`, context: `formatting` });
        case `EEEEE`:
          return n.day(r, { width: `narrow`, context: `formatting` });
        case `EEEEEE`:
          return n.day(r, { width: `short`, context: `formatting` });
        default:
          return n.day(r, { width: `wide`, context: `formatting` });
      }
    },
    e: function (e, t, n, r) {
      let i = e.getDay(),
        a = (i - r.weekStartsOn + 8) % 7 || 7;
      switch (t) {
        case `e`:
          return String(a);
        case `ee`:
          return Y(a, 2);
        case `eo`:
          return n.ordinalNumber(a, { unit: `day` });
        case `eee`:
          return n.day(i, { width: `abbreviated`, context: `formatting` });
        case `eeeee`:
          return n.day(i, { width: `narrow`, context: `formatting` });
        case `eeeeee`:
          return n.day(i, { width: `short`, context: `formatting` });
        default:
          return n.day(i, { width: `wide`, context: `formatting` });
      }
    },
    c: function (e, t, n, r) {
      let i = e.getDay(),
        a = (i - r.weekStartsOn + 8) % 7 || 7;
      switch (t) {
        case `c`:
          return String(a);
        case `cc`:
          return Y(a, t.length);
        case `co`:
          return n.ordinalNumber(a, { unit: `day` });
        case `ccc`:
          return n.day(i, { width: `abbreviated`, context: `standalone` });
        case `ccccc`:
          return n.day(i, { width: `narrow`, context: `standalone` });
        case `cccccc`:
          return n.day(i, { width: `short`, context: `standalone` });
        default:
          return n.day(i, { width: `wide`, context: `standalone` });
      }
    },
    i: function (e, t, n) {
      let r = e.getDay(),
        i = r === 0 ? 7 : r;
      switch (t) {
        case `i`:
          return String(i);
        case `ii`:
          return Y(i, t.length);
        case `io`:
          return n.ordinalNumber(i, { unit: `day` });
        case `iii`:
          return n.day(r, { width: `abbreviated`, context: `formatting` });
        case `iiiii`:
          return n.day(r, { width: `narrow`, context: `formatting` });
        case `iiiiii`:
          return n.day(r, { width: `short`, context: `formatting` });
        default:
          return n.day(r, { width: `wide`, context: `formatting` });
      }
    },
    a: function (e, t, n) {
      let r = e.getHours() / 12 >= 1 ? `pm` : `am`;
      switch (t) {
        case `a`:
        case `aa`:
          return n.dayPeriod(r, { width: `abbreviated`, context: `formatting` });
        case `aaa`:
          return n.dayPeriod(r, { width: `abbreviated`, context: `formatting` }).toLowerCase();
        case `aaaaa`:
          return n.dayPeriod(r, { width: `narrow`, context: `formatting` });
        default:
          return n.dayPeriod(r, { width: `wide`, context: `formatting` });
      }
    },
    b: function (e, t, n) {
      let r = e.getHours(),
        i;
      switch (((i = r === 12 ? Z.noon : r === 0 ? Z.midnight : r / 12 >= 1 ? `pm` : `am`), t)) {
        case `b`:
        case `bb`:
          return n.dayPeriod(i, { width: `abbreviated`, context: `formatting` });
        case `bbb`:
          return n.dayPeriod(i, { width: `abbreviated`, context: `formatting` }).toLowerCase();
        case `bbbbb`:
          return n.dayPeriod(i, { width: `narrow`, context: `formatting` });
        default:
          return n.dayPeriod(i, { width: `wide`, context: `formatting` });
      }
    },
    B: function (e, t, n) {
      let r = e.getHours(),
        i;
      switch (
        ((i = r >= 17 ? Z.evening : r >= 12 ? Z.afternoon : r >= 4 ? Z.morning : Z.night), t)
      ) {
        case `B`:
        case `BB`:
        case `BBB`:
          return n.dayPeriod(i, { width: `abbreviated`, context: `formatting` });
        case `BBBBB`:
          return n.dayPeriod(i, { width: `narrow`, context: `formatting` });
        default:
          return n.dayPeriod(i, { width: `wide`, context: `formatting` });
      }
    },
    h: function (e, t, n) {
      if (t === `ho`) {
        let t = e.getHours() % 12;
        return (t === 0 && (t = 12), n.ordinalNumber(t, { unit: `hour` }));
      }
      return X.h(e, t);
    },
    H: function (e, t, n) {
      return t === `Ho` ? n.ordinalNumber(e.getHours(), { unit: `hour` }) : X.H(e, t);
    },
    K: function (e, t, n) {
      let r = e.getHours() % 12;
      return t === `Ko` ? n.ordinalNumber(r, { unit: `hour` }) : Y(r, t.length);
    },
    k: function (e, t, n) {
      let r = e.getHours();
      return (
        r === 0 && (r = 24),
        t === `ko` ? n.ordinalNumber(r, { unit: `hour` }) : Y(r, t.length)
      );
    },
    m: function (e, t, n) {
      return t === `mo` ? n.ordinalNumber(e.getMinutes(), { unit: `minute` }) : X.m(e, t);
    },
    s: function (e, t, n) {
      return t === `so` ? n.ordinalNumber(e.getSeconds(), { unit: `second` }) : X.s(e, t);
    },
    S: function (e, t) {
      return X.S(e, t);
    },
    X: function (e, t, n) {
      let r = e.getTimezoneOffset();
      if (r === 0) return `Z`;
      switch (t) {
        case `X`:
          return Fe(r);
        case `XXXX`:
        case `XX`:
          return Q(r);
        default:
          return Q(r, `:`);
      }
    },
    x: function (e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case `x`:
          return Fe(r);
        case `xxxx`:
        case `xx`:
          return Q(r);
        default:
          return Q(r, `:`);
      }
    },
    O: function (e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case `O`:
        case `OO`:
        case `OOO`:
          return `GMT` + Pe(r, `:`);
        default:
          return `GMT` + Q(r, `:`);
      }
    },
    z: function (e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case `z`:
        case `zz`:
        case `zzz`:
          return `GMT` + Pe(r, `:`);
        default:
          return `GMT` + Q(r, `:`);
      }
    },
    t: function (e, t, n) {
      return Y(Math.trunc(e / 1e3), t.length);
    },
    T: function (e, t, n) {
      return Y(+e, t.length);
    },
  };
function Pe(e, t = ``) {
  let n = e > 0 ? `-` : `+`,
    r = Math.abs(e),
    i = Math.trunc(r / 60),
    a = r % 60;
  return a === 0 ? n + String(i) : n + String(i) + t + Y(a, 2);
}
function Fe(e, t) {
  return e % 60 == 0 ? (e > 0 ? `-` : `+`) + Y(Math.abs(e) / 60, 2) : Q(e, t);
}
function Q(e, t = ``) {
  let n = e > 0 ? `-` : `+`,
    r = Math.abs(e),
    i = Y(Math.trunc(r / 60), 2),
    a = Y(r % 60, 2);
  return n + i + t + a;
}
var Ie = (e, t) => {
    switch (e) {
      case `P`:
        return t.date({ width: `short` });
      case `PP`:
        return t.date({ width: `medium` });
      case `PPP`:
        return t.date({ width: `long` });
      default:
        return t.date({ width: `full` });
    }
  },
  Le = (e, t) => {
    switch (e) {
      case `p`:
        return t.time({ width: `short` });
      case `pp`:
        return t.time({ width: `medium` });
      case `ppp`:
        return t.time({ width: `long` });
      default:
        return t.time({ width: `full` });
    }
  },
  Re = {
    p: Le,
    P: (e, t) => {
      let n = e.match(/(P+)(p+)?/) || [],
        r = n[1],
        i = n[2];
      if (!i) return Ie(e, t);
      let a;
      switch (r) {
        case `P`:
          a = t.dateTime({ width: `short` });
          break;
        case `PP`:
          a = t.dateTime({ width: `medium` });
          break;
        case `PPP`:
          a = t.dateTime({ width: `long` });
          break;
        default:
          a = t.dateTime({ width: `full` });
          break;
      }
      return a.replace(`{{date}}`, Ie(r, t)).replace(`{{time}}`, Le(i, t));
    },
  },
  ze = /^D+$/,
  Be = /^Y+$/,
  Ve = [`D`, `DD`, `YY`, `YYYY`];
function He(e) {
  return ze.test(e);
}
function Ue(e) {
  return Be.test(e);
}
function $(e, t, n) {
  let r = We(e, t, n);
  if ((console.warn(r), Ve.includes(e))) throw RangeError(r);
}
function We(e, t, n) {
  let r = e[0] === `Y` ? `years` : `days of the month`;
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var Ge = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
  Ke = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
  qe = /^'([^]*?)'?$/,
  Je = /''/g,
  Ye = /[a-zA-Z]/;
function Xe(e, t, n) {
  let r = F(),
    i = n?.locale ?? r.locale ?? Oe,
    a =
      n?.firstWeekContainsDate ??
      n?.locale?.options?.firstWeekContainsDate ??
      r.firstWeekContainsDate ??
      r.locale?.options?.firstWeekContainsDate ??
      1,
    o =
      n?.weekStartsOn ??
      n?.locale?.options?.weekStartsOn ??
      r.weekStartsOn ??
      r.locale?.options?.weekStartsOn ??
      0,
    s = P(e, n?.in);
  if (!ve(s)) throw RangeError(`Invalid time value`);
  let c = t
    .match(Ke)
    .map((e) => {
      let t = e[0];
      if (t === `p` || t === `P`) {
        let n = Re[t];
        return n(e, i.formatLong);
      }
      return e;
    })
    .join(``)
    .match(Ge)
    .map((e) => {
      if (e === `''`) return { isToken: !1, value: `'` };
      let t = e[0];
      if (t === `'`) return { isToken: !1, value: Ze(e) };
      if (Ne[t]) return { isToken: !0, value: e };
      if (t.match(Ye))
        throw RangeError(
          "Format string contains an unescaped latin alphabet character `" + t + "`",
        );
      return { isToken: !1, value: e };
    });
  i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
  let l = { firstWeekContainsDate: a, weekStartsOn: o, locale: i };
  return c
    .map((r) => {
      if (!r.isToken) return r.value;
      let a = r.value;
      ((!n?.useAdditionalWeekYearTokens && Ue(a)) || (!n?.useAdditionalDayOfYearTokens && He(a))) &&
        $(a, t, String(e));
      let o = Ne[a[0]];
      return o(s, a, i.localize, l);
    })
    .join(``);
}
function Ze(e) {
  let t = e.match(qe);
  return t ? t[1].replace(Je, `'`) : e;
}
export {
  he as C,
  y as E,
  pe as S,
  oe as T,
  I as _,
  Re as a,
  N as b,
  Ae as c,
  U as d,
  H as f,
  L as g,
  z as h,
  $ as i,
  Oe as l,
  B as m,
  He as n,
  Me as o,
  V as p,
  Ue as r,
  J as s,
  Xe as t,
  W as u,
  F as v,
  ue as w,
  me as x,
  P as y,
};
