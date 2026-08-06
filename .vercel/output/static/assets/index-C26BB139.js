const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/cv-ClcRvSq0.js",
      "assets/useRouter-CXJd0Kh0.js",
      "assets/format-C27nf-aO.js",
      "assets/useSuspenseQuery-B06tGC4m.js",
      "assets/createLucideIcon-BasiZeVS.js",
      "assets/arrow-left-CKTOVQ0d.js",
      "assets/auth-oIpT6iuq.js",
      "assets/loader-circle-tjYSHIag.js",
      "assets/lock-CWnrYKXt.js",
      "assets/route-CZBpeJV5.js",
      "assets/routes-BOmjfJfv.js",
      "assets/utils-Dy_UQ1gk.js",
      "assets/admin-DkUCe3SC.js",
    ]),
) => i.map((i) => d[i]);
import {
  a as e,
  c as t,
  f as n,
  i as r,
  l as i,
  n as a,
  o,
  r as s,
  s as c,
  t as l,
  u,
} from "./useRouter-CXJd0Kh0.js";
var d = u((e) => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n; ) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) ((e[r] = t), (e[n] = a), (n = r));
        else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) ((e[r] = u), (e[l] = n), (r = l));
          else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null; ) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e) (r(l), (i.sortIndex = i.expirationTime), t(c, i));
        else break;
        i = n(l);
      }
    }
    function x(e) {
      if (((h = !1), b(e), !m))
        if (n(c) !== null) ((m = !0), ee || ((ee = !0), C()));
        else {
          var t = n(l);
          t !== null && se(x, t.startTime - e);
        }
    }
    var ee = !1,
      S = -1,
      te = 5,
      ne = -1;
    function re() {
      return g ? !0 : !(e.unstable_now() - ne < te);
    }
    function ie() {
      if (((g = !1), ee)) {
        var t = e.unstable_now();
        ne = t;
        var i = !0;
        try {
          a: {
            ((m = !1), h && ((h = !1), v(S), (S = -1)), (p = !0));
            var a = f;
            try {
              b: {
                for (b(t), d = n(c); d !== null && !(d.expirationTime > t && re()); ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    ((d.callback = null), (f = d.priorityLevel));
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      ((d.callback = s), b(t), (i = !0));
                      break b;
                    }
                    (d === n(c) && r(c), b(t));
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  (u !== null && se(x, u.startTime - t), (i = !1));
                }
              }
              break a;
            } finally {
              ((d = null), (f = a), (p = !1));
            }
            i = void 0;
          }
        } finally {
          i ? C() : (ee = !1);
        }
      }
    }
    var C;
    if (typeof y == `function`)
      C = function () {
        y(ie);
      };
    else if (typeof MessageChannel < `u`) {
      var ae = new MessageChannel(),
        oe = ae.port2;
      ((ae.port1.onmessage = ie),
        (C = function () {
          oe.postMessage(null);
        }));
    } else
      C = function () {
        _(ie, 0);
      };
    function se(t, n) {
      S = _(function () {
        t(e.unstable_now());
      }, n);
    }
    ((e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
            )
          : (te = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_next = function (e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_requestPaint = function () {
        g = !0;
      }),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 1073741823;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1,
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null && r === n(l) && (h ? (v(S), (S = -1)) : (h = !0), se(x, a - o)))
            : ((r.sortIndex = s), t(c, r), m || p || ((m = !0), ee || ((ee = !0), C()))),
          r
        );
      }),
      (e.unstable_shouldYield = re),
      (e.unstable_wrapCallback = function (e) {
        var t = f;
        return function () {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      }));
  }),
  f = u((e, t) => {
    t.exports = d();
  }),
  p = u((e) => {
    var t = i();
    function n(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function r() {}
    var a = {
        d: {
          f: r,
          r: function () {
            throw Error(n(522));
          },
          D: r,
          C: r,
          L: r,
          m: r,
          X: r,
          S: r,
          M: r,
        },
        p: 0,
        findDOMNode: null,
      },
      o = Symbol.for(`react.portal`);
    function s(e, t, n) {
      var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: o,
        key: r == null ? null : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function l(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    ((e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a),
      (e.createPortal = function (e, t) {
        var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)) throw Error(n(299));
        return s(e, t, null, r);
      }),
      (e.flushSync = function (e) {
        var t = c.T,
          n = a.p;
        try {
          if (((c.T = null), (a.p = 2), e)) return e();
        } finally {
          ((c.T = t), (a.p = n), a.d.f());
        }
      }),
      (e.preconnect = function (e, t) {
        typeof e == `string` &&
          (t
            ? ((t = t.crossOrigin),
              (t = typeof t == `string` ? (t === `use-credentials` ? t : ``) : void 0))
            : (t = null),
          a.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        typeof e == `string` && a.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = l(n, t.crossOrigin),
            i = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? a.d.S(e, typeof t.precedence == `string` ? t.precedence : void 0, {
                crossOrigin: r,
                integrity: i,
                fetchPriority: o,
              })
            : n === `script` &&
              a.d.X(e, {
                crossOrigin: r,
                integrity: i,
                fetchPriority: o,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
        }
      }),
      (e.preinitModule = function (e, t) {
        if (typeof e == `string`)
          if (typeof t == `object` && t) {
            if (t.as == null || t.as === `script`) {
              var n = l(t.as, t.crossOrigin);
              a.d.M(e, {
                crossOrigin: n,
                integrity: typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
            }
          } else t ?? a.d.M(e);
      }),
      (e.preload = function (e, t) {
        if (typeof e == `string` && typeof t == `object` && t && typeof t.as == `string`) {
          var n = t.as,
            r = l(n, t.crossOrigin);
          a.d.L(e, n, {
            crossOrigin: r,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0,
            type: typeof t.type == `string` ? t.type : void 0,
            fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            referrerPolicy: typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
            imageSrcSet: typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
            imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
            media: typeof t.media == `string` ? t.media : void 0,
          });
        }
      }),
      (e.preloadModule = function (e, t) {
        if (typeof e == `string`)
          if (t) {
            var n = l(t.as, t.crossOrigin);
            a.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            });
          } else a.d.m(e);
      }),
      (e.requestFormReset = function (e) {
        a.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return c.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return c.H.useHostTransitionStatus();
      }),
      (e.version = `19.2.7`));
  }),
  m = u((e, t) => {
    function n() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = p()));
  }),
  h = u((e) => {
    var t = f(),
      n = i(),
      r = m();
    function a(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function o(e) {
      return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
    }
    function s(e) {
      var t = e,
        n = e;
      if (e.alternate) for (; t.return; ) t = t.return;
      else {
        e = t;
        do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
        while (e);
      }
      return t.tag === 3 ? n : null;
    }
    function c(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if ((t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)), t !== null))
          return t.dehydrated;
      }
      return null;
    }
    function l(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if ((t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)), t !== null))
          return t.dehydrated;
      }
      return null;
    }
    function u(e) {
      if (s(e) !== e) throw Error(a(188));
    }
    function d(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = s(e)), t === null)) throw Error(a(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ; ) {
        var i = n.return;
        if (i === null) break;
        var o = i.alternate;
        if (o === null) {
          if (((r = i.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (i.child === o.child) {
          for (o = i.child; o; ) {
            if (o === n) return (u(i), e);
            if (o === r) return (u(i), t);
            o = o.sibling;
          }
          throw Error(a(188));
        }
        if (n.return !== r.return) ((n = i), (r = o));
        else {
          for (var c = !1, l = i.child; l; ) {
            if (l === n) {
              ((c = !0), (n = i), (r = o));
              break;
            }
            if (l === r) {
              ((c = !0), (r = i), (n = o));
              break;
            }
            l = l.sibling;
          }
          if (!c) {
            for (l = o.child; l; ) {
              if (l === n) {
                ((c = !0), (n = o), (r = i));
                break;
              }
              if (l === r) {
                ((c = !0), (r = o), (n = i));
                break;
              }
              l = l.sibling;
            }
            if (!c) throw Error(a(189));
          }
        }
        if (n.alternate !== r) throw Error(a(190));
      }
      if (n.tag !== 3) throw Error(a(188));
      return n.stateNode.current === n ? e : t;
    }
    function p(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (((t = p(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    var h = Object.assign,
      g = Symbol.for(`react.element`),
      _ = Symbol.for(`react.transitional.element`),
      v = Symbol.for(`react.portal`),
      y = Symbol.for(`react.fragment`),
      b = Symbol.for(`react.strict_mode`),
      x = Symbol.for(`react.profiler`),
      ee = Symbol.for(`react.consumer`),
      S = Symbol.for(`react.context`),
      te = Symbol.for(`react.forward_ref`),
      ne = Symbol.for(`react.suspense`),
      re = Symbol.for(`react.suspense_list`),
      ie = Symbol.for(`react.memo`),
      C = Symbol.for(`react.lazy`),
      ae = Symbol.for(`react.activity`),
      oe = Symbol.for(`react.memo_cache_sentinel`),
      se = Symbol.iterator;
    function ce(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (se && e[se]) || e[`@@iterator`]), typeof e == `function` ? e : null);
    }
    var le = Symbol.for(`react.client.reference`);
    function ue(e) {
      if (e == null) return null;
      if (typeof e == `function`) return e.$$typeof === le ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case y:
          return `Fragment`;
        case x:
          return `Profiler`;
        case b:
          return `StrictMode`;
        case ne:
          return `Suspense`;
        case re:
          return `SuspenseList`;
        case ae:
          return `Activity`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case v:
            return `Portal`;
          case S:
            return e.displayName || `Context`;
          case ee:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case te:
            var t = e.render;
            return (
              (e = e.displayName),
              (e ||=
                ((e = t.displayName || t.name || ``),
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case ie:
            return ((t = e.displayName || null), t === null ? ue(e.type) || `Memo` : t);
          case C:
            ((t = e._payload), (e = e._init));
            try {
              return ue(e(t));
            } catch {}
        }
      return null;
    }
    var de = Array.isArray,
      w = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      E = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      fe = { pending: !1, data: null, method: null, action: null },
      pe = [],
      me = -1;
    function he(e) {
      return { current: e };
    }
    function ge(e) {
      0 > me || ((e.current = pe[me]), (pe[me] = null), me--);
    }
    function D(e, t) {
      (me++, (pe[me] = e.current), (e.current = t));
    }
    var _e = he(null),
      ve = he(null),
      ye = he(null),
      be = he(null);
    function xe(e, t) {
      switch ((D(ye, t), D(ve, e), D(_e, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? Wd(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI))) ((t = Wd(t)), (e = Gd(t, e)));
          else
            switch (e) {
              case `svg`:
                e = 1;
                break;
              case `math`:
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (ge(_e), D(_e, e));
    }
    function Se() {
      (ge(_e), ge(ve), ge(ye));
    }
    function Ce(e) {
      e.memoizedState !== null && D(be, e);
      var t = _e.current,
        n = Gd(t, e.type);
      t !== n && (D(ve, e), D(_e, n));
    }
    function we(e) {
      (ve.current === e && (ge(_e), ge(ve)), be.current === e && (ge(be), ($f._currentValue = fe)));
    }
    var Te, Ee;
    function De(e) {
      if (Te === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          ((Te = (t && t[1]) || ``),
            (Ee =
              -1 <
              e.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < e.stack.indexOf(`@`)
                  ? `@unknown:0:0`
                  : ``));
        }
      return (
        `
` +
        Te +
        e +
        Ee
      );
    }
    var Oe = !1;
    function ke(e, t) {
      if (!e || Oe) return ``;
      Oe = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  e.call(n.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) && typeof n.catch == `function` && n.catch(function () {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`) return [e.stack, r.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, `name`);
        i &&
          i.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: `DetermineComponentFrameRoot`,
          });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (i = r = 0; r < c.length && !c[r].includes(`DetermineComponentFrameRoot`); ) r++;
          for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`); ) i++;
          if (r === c.length || i === l.length)
            for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i]; ) i--;
          for (; 1 <= r && 0 <= i; r--, i--)
            if (c[r] !== l[i]) {
              if (r !== 1 || i !== 1)
                do
                  if ((r--, i--, 0 > i || c[r] !== l[i])) {
                    var u =
                      `
` + c[r].replace(` at new `, ` at `);
                    return (
                      e.displayName &&
                        u.includes(`<anonymous>`) &&
                        (u = u.replace(`<anonymous>`, e.displayName)),
                      u
                    );
                  }
                while (1 <= r && 0 <= i);
              break;
            }
        }
      } finally {
        ((Oe = !1), (Error.prepareStackTrace = n));
      }
      return (n = e ? e.displayName || e.name : ``) ? De(n) : ``;
    }
    function Ae(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return De(e.type);
        case 16:
          return De(`Lazy`);
        case 13:
          return e.child !== t && t !== null ? De(`Suspense Fallback`) : De(`Suspense`);
        case 19:
          return De(`SuspenseList`);
        case 0:
        case 15:
          return ke(e.type, !1);
        case 11:
          return ke(e.type.render, !1);
        case 1:
          return ke(e.type, !0);
        case 31:
          return De(`Activity`);
        default:
          return ``;
      }
    }
    function je(e) {
      try {
        var t = ``,
          n = null;
        do ((t += Ae(e, n)), (n = e), (e = e.return));
        while (e);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var Me = Object.prototype.hasOwnProperty,
      Ne = t.unstable_scheduleCallback,
      Pe = t.unstable_cancelCallback,
      Fe = t.unstable_shouldYield,
      Ie = t.unstable_requestPaint,
      Le = t.unstable_now,
      Re = t.unstable_getCurrentPriorityLevel,
      ze = t.unstable_ImmediatePriority,
      Be = t.unstable_UserBlockingPriority,
      Ve = t.unstable_NormalPriority,
      He = t.unstable_LowPriority,
      Ue = t.unstable_IdlePriority,
      We = t.log,
      Ge = t.unstable_setDisableYieldValue,
      Ke = null,
      qe = null;
    function Je(e) {
      if ((typeof We == `function` && Ge(e), qe && typeof qe.setStrictMode == `function`))
        try {
          qe.setStrictMode(Ke, e);
        } catch {}
    }
    var Ye = Math.clz32 ? Math.clz32 : Qe,
      Xe = Math.log,
      Ze = Math.LN2;
    function Qe(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((Xe(e) / Ze) | 0)) | 0);
    }
    var $e = 256,
      et = 262144,
      tt = 4194304;
    function nt(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function rt(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 134217727;
      return (
        s === 0
          ? ((s = r & ~a),
            s === 0
              ? o === 0
                ? n || ((n = r & ~e), n !== 0 && (i = nt(n)))
                : (i = nt(o))
              : (i = nt(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s), o === 0 ? n || ((n = s & ~e), n !== 0 && (i = nt(n))) : (i = nt(o)))
              : (i = nt(r))),
        i === 0
          ? 0
          : t !== 0 &&
              t !== i &&
              (t & a) === 0 &&
              ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
            ? t
            : i
      );
    }
    function it(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function at(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function ot() {
      var e = tt;
      return ((tt <<= 1), !(tt & 62914560) && (tt = 4194304), e);
    }
    function st(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function ct(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 && ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function lt(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      ((e.pendingLanes = n),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= n),
        (e.entangledLanes &= n),
        (e.errorRecoveryDisabledLanes &= n),
        (e.shellSuspendCounter = 0));
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n; ) {
        var u = 31 - Ye(n),
          d = 1 << u;
        ((s[u] = 0), (c[u] = -1));
        var f = l[u];
        if (f !== null)
          for (l[u] = null, u = 0; u < f.length; u++) {
            var p = f[u];
            p !== null && (p.lane &= -536870913);
          }
        n &= ~d;
      }
      (r !== 0 && ut(e, r, 0),
        a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t)));
    }
    function ut(e, t, n) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var r = 31 - Ye(t);
      ((e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930)));
    }
    function dt(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n; ) {
        var r = 31 - Ye(n),
          i = 1 << r;
        ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
      }
    }
    function ft(e, t) {
      var n = t & -t;
      return ((n = n & 42 ? 1 : pt(n)), (n & (e.suspendedLanes | t)) === 0 ? n : 0);
    }
    function pt(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function mt(e) {
      return ((e &= -e), 2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2);
    }
    function ht() {
      var e = E.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : hp(e.type)) : e;
    }
    function gt(e, t) {
      var n = E.p;
      try {
        return ((E.p = e), t());
      } finally {
        E.p = n;
      }
    }
    var _t = Math.random().toString(36).slice(2),
      vt = `__reactFiber$` + _t,
      O = `__reactProps$` + _t,
      yt = `__reactContainer$` + _t,
      bt = `__reactEvents$` + _t,
      xt = `__reactListeners$` + _t,
      St = `__reactHandles$` + _t,
      Ct = `__reactResources$` + _t,
      wt = `__reactMarker$` + _t;
    function Tt(e) {
      (delete e[vt], delete e[O], delete e[bt], delete e[xt], delete e[St]);
    }
    function Et(e) {
      var t = e[vt];
      if (t) return t;
      for (var n = e.parentNode; n; ) {
        if ((t = n[yt] || n[vt])) {
          if (((n = t.alternate), t.child !== null || (n !== null && n.child !== null)))
            for (e = mf(e); e !== null; ) {
              if ((n = e[vt])) return n;
              e = mf(e);
            }
          return t;
        }
        ((e = n), (n = e.parentNode));
      }
      return null;
    }
    function Dt(e) {
      if ((e = e[vt] || e[yt])) {
        var t = e.tag;
        if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
      }
      return null;
    }
    function Ot(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(a(33));
    }
    function kt(e) {
      var t = e[Ct];
      return ((t ||= e[Ct] = { hoistableStyles: new Map(), hoistableScripts: new Map() }), t);
    }
    function At(e) {
      e[wt] = !0;
    }
    var jt = new Set(),
      Mt = {};
    function Nt(e, t) {
      (Pt(e, t), Pt(e + `Capture`, t));
    }
    function Pt(e, t) {
      for (Mt[e] = t, e = 0; e < t.length; e++) jt.add(t[e]);
    }
    var Ft = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
      ),
      It = {},
      Lt = {};
    function Rt(e) {
      return Me.call(Lt, e)
        ? !0
        : Me.call(It, e)
          ? !1
          : Ft.test(e)
            ? (Lt[e] = !0)
            : ((It[e] = !0), !1);
    }
    function zt(e, t, n) {
      if (Rt(t))
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
              e.removeAttribute(t);
              return;
            case `boolean`:
              var r = t.toLowerCase().slice(0, 5);
              if (r !== `data-` && r !== `aria-`) {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, `` + n);
        }
    }
    function Bt(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, `` + n);
      }
    }
    function Vt(e, t, n, r) {
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, `` + r);
      }
    }
    function Ht(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function Ut(e) {
      var t = e.type;
      return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`);
    }
    function Wt(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        r !== void 0 &&
        typeof r.get == `function` &&
        typeof r.set == `function`
      ) {
        var i = r.get,
          a = r.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (e) {
              ((n = `` + e), a.call(this, e));
            },
          }),
          Object.defineProperty(e, t, { enumerable: r.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (e) {
              n = `` + e;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function Gt(e) {
      if (!e._valueTracker) {
        var t = Ut(e) ? `checked` : `value`;
        e._valueTracker = Wt(e, t, `` + e[t]);
      }
    }
    function Kt(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = Ut(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e === n ? !1 : (t.setValue(e), !0)
      );
    }
    function qt(e) {
      if (((e ||= typeof document < `u` ? document : void 0), e === void 0)) return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var Jt = /[\n"\\]/g;
    function Yt(e) {
      return e.replace(Jt, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function Xt(e, t, n, r, i, a, o, s) {
      ((e.name = ``),
        o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean`
          ? (e.type = o)
          : e.removeAttribute(`type`),
        t == null
          ? (o !== `submit` && o !== `reset`) || e.removeAttribute(`value`)
          : o === `number`
            ? ((t === 0 && e.value === ``) || e.value != t) && (e.value = `` + Ht(t))
            : e.value !== `` + Ht(t) && (e.value = `` + Ht(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : Qt(e, o, Ht(n))
          : Qt(e, o, Ht(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null && (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null && typeof s != `function` && typeof s != `symbol` && typeof s != `boolean`
          ? (e.name = `` + Ht(s))
          : e.removeAttribute(`name`));
    }
    function Zt(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          Gt(e);
          return;
        }
        ((n = n == null ? `` : `` + Ht(n)),
          (t = t == null ? n : `` + Ht(t)),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((r ??= i),
        (r = typeof r != `function` && typeof r != `symbol` && !!r),
        (e.checked = s ? e.checked : !!r),
        (e.defaultChecked = !!r),
        o != null &&
          typeof o != `function` &&
          typeof o != `symbol` &&
          typeof o != `boolean` &&
          (e.name = o),
        Gt(e));
    }
    function Qt(e, t, n) {
      (t === `number` && qt(e.ownerDocument) === e) ||
        e.defaultValue === `` + n ||
        (e.defaultValue = `` + n);
    }
    function $t(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          ((i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0));
      } else {
        for (n = `` + Ht(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function en(e, t, n) {
      if (t != null && ((t = `` + Ht(t)), t !== e.value && (e.value = t), n == null)) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = n == null ? `` : `` + Ht(n);
    }
    function tn(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(a(92));
          if (de(r)) {
            if (1 < r.length) throw Error(a(93));
            r = r[0];
          }
          n = r;
        }
        ((n ??= ``), (t = n));
      }
      ((n = Ht(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        Gt(e));
    }
    function nn(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var rn = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `,
      ),
    );
    function an(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
            ? (e.cssFloat = ``)
            : (e[t] = ``)
        : r
          ? e.setProperty(t, n)
          : typeof n != `number` || n === 0 || rn.has(t)
            ? t === `float`
              ? (e.cssFloat = n)
              : (e[t] = (`` + n).trim())
            : (e[t] = n + `px`);
    }
    function on(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(a(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
                ? (e.cssFloat = ``)
                : (e[r] = ``));
        for (var i in t) ((r = t[i]), t.hasOwnProperty(i) && n[i] !== r && an(e, i, r));
      } else for (var o in t) t.hasOwnProperty(o) && an(e, o, t[o]);
    }
    function sn(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var cn = new Map([
        [`acceptCharset`, `accept-charset`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
        [`crossOrigin`, `crossorigin`],
        [`accentHeight`, `accent-height`],
        [`alignmentBaseline`, `alignment-baseline`],
        [`arabicForm`, `arabic-form`],
        [`baselineShift`, `baseline-shift`],
        [`capHeight`, `cap-height`],
        [`clipPath`, `clip-path`],
        [`clipRule`, `clip-rule`],
        [`colorInterpolation`, `color-interpolation`],
        [`colorInterpolationFilters`, `color-interpolation-filters`],
        [`colorProfile`, `color-profile`],
        [`colorRendering`, `color-rendering`],
        [`dominantBaseline`, `dominant-baseline`],
        [`enableBackground`, `enable-background`],
        [`fillOpacity`, `fill-opacity`],
        [`fillRule`, `fill-rule`],
        [`floodColor`, `flood-color`],
        [`floodOpacity`, `flood-opacity`],
        [`fontFamily`, `font-family`],
        [`fontSize`, `font-size`],
        [`fontSizeAdjust`, `font-size-adjust`],
        [`fontStretch`, `font-stretch`],
        [`fontStyle`, `font-style`],
        [`fontVariant`, `font-variant`],
        [`fontWeight`, `font-weight`],
        [`glyphName`, `glyph-name`],
        [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
        [`glyphOrientationVertical`, `glyph-orientation-vertical`],
        [`horizAdvX`, `horiz-adv-x`],
        [`horizOriginX`, `horiz-origin-x`],
        [`imageRendering`, `image-rendering`],
        [`letterSpacing`, `letter-spacing`],
        [`lightingColor`, `lighting-color`],
        [`markerEnd`, `marker-end`],
        [`markerMid`, `marker-mid`],
        [`markerStart`, `marker-start`],
        [`overlinePosition`, `overline-position`],
        [`overlineThickness`, `overline-thickness`],
        [`paintOrder`, `paint-order`],
        [`panose-1`, `panose-1`],
        [`pointerEvents`, `pointer-events`],
        [`renderingIntent`, `rendering-intent`],
        [`shapeRendering`, `shape-rendering`],
        [`stopColor`, `stop-color`],
        [`stopOpacity`, `stop-opacity`],
        [`strikethroughPosition`, `strikethrough-position`],
        [`strikethroughThickness`, `strikethrough-thickness`],
        [`strokeDasharray`, `stroke-dasharray`],
        [`strokeDashoffset`, `stroke-dashoffset`],
        [`strokeLinecap`, `stroke-linecap`],
        [`strokeLinejoin`, `stroke-linejoin`],
        [`strokeMiterlimit`, `stroke-miterlimit`],
        [`strokeOpacity`, `stroke-opacity`],
        [`strokeWidth`, `stroke-width`],
        [`textAnchor`, `text-anchor`],
        [`textDecoration`, `text-decoration`],
        [`textRendering`, `text-rendering`],
        [`transformOrigin`, `transform-origin`],
        [`underlinePosition`, `underline-position`],
        [`underlineThickness`, `underline-thickness`],
        [`unicodeBidi`, `unicode-bidi`],
        [`unicodeRange`, `unicode-range`],
        [`unitsPerEm`, `units-per-em`],
        [`vAlphabetic`, `v-alphabetic`],
        [`vHanging`, `v-hanging`],
        [`vIdeographic`, `v-ideographic`],
        [`vMathematical`, `v-mathematical`],
        [`vectorEffect`, `vector-effect`],
        [`vertAdvY`, `vert-adv-y`],
        [`vertOriginX`, `vert-origin-x`],
        [`vertOriginY`, `vert-origin-y`],
        [`wordSpacing`, `word-spacing`],
        [`writingMode`, `writing-mode`],
        [`xmlnsXlink`, `xmlns:xlink`],
        [`xHeight`, `x-height`],
      ]),
      ln =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function un(e) {
      return ln.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function dn() {}
    var fn = null;
    function pn(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var mn = null,
      hn = null;
    function gn(e) {
      var t = Dt(e);
      if (t && (e = t.stateNode)) {
        var n = e[O] || null;
        a: switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (Xt(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (t = n.name),
              n.type === `radio` && t != null)
            ) {
              for (n = e; n.parentNode; ) n = n.parentNode;
              for (
                n = n.querySelectorAll(`input[name="` + Yt(`` + t) + `"][type="radio"]`), t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var i = r[O] || null;
                  if (!i) throw Error(a(90));
                  Xt(
                    r,
                    i.value,
                    i.defaultValue,
                    i.defaultValue,
                    i.checked,
                    i.defaultChecked,
                    i.type,
                    i.name,
                  );
                }
              }
              for (t = 0; t < n.length; t++) ((r = n[t]), r.form === e.form && Kt(r));
            }
            break a;
          case `textarea`:
            en(e, n.value, n.defaultValue);
            break a;
          case `select`:
            ((t = n.value), t != null && $t(e, !!n.multiple, t, !1));
        }
      }
    }
    var _n = !1;
    function vn(e, t, n) {
      if (_n) return e(t, n);
      _n = !0;
      try {
        return e(t);
      } finally {
        if (
          ((_n = !1),
          (mn !== null || hn !== null) &&
            (wu(), mn && ((t = mn), (e = hn), (hn = mn = null), gn(t), e)))
        )
          for (t = 0; t < e.length; t++) gn(e[t]);
      }
    }
    function yn(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[O] || null;
      if (r === null) return null;
      n = r[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          ((r = !r.disabled) ||
            ((e = e.type),
            (r = !(e === `button` || e === `input` || e === `select` || e === `textarea`))),
            (e = !r));
          break a;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(a(231, t, typeof n));
      return n;
    }
    var bn = !(
        typeof window > `u` ||
        window.document === void 0 ||
        window.document.createElement === void 0
      ),
      xn = !1;
    if (bn)
      try {
        var Sn = {};
        (Object.defineProperty(Sn, "passive", {
          get: function () {
            xn = !0;
          },
        }),
          window.addEventListener(`test`, Sn, Sn),
          window.removeEventListener(`test`, Sn, Sn));
      } catch {
        xn = !1;
      }
    var Cn = null,
      wn = null,
      Tn = null;
    function En() {
      if (Tn) return Tn;
      var e,
        t = wn,
        n = t.length,
        r,
        i = `value` in Cn ? Cn.value : Cn.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (Tn = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function Dn(e) {
      var t = e.keyCode;
      return (
        `charCode` in e ? ((e = e.charCode), e === 0 && t === 13 && (e = 13)) : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function On() {
      return !0;
    }
    function kn() {
      return !1;
    }
    function An(e) {
      function t(t, n, r, i, a) {
        for (var o in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented
          )
            ? On
            : kn),
          (this.isPropagationStopped = kn),
          this
        );
      }
      return (
        h(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = On));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = On));
          },
          persist: function () {},
          isPersistent: On,
        }),
        t
      );
    }
    var jn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Mn = An(jn),
      Nn = h({}, jn, { view: 0, detail: 0 }),
      Pn = An(Nn),
      Fn,
      In,
      Ln,
      Rn = h({}, Nn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Yn,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return `movementX` in e
            ? e.movementX
            : (e !== Ln &&
                (Ln && e.type === `mousemove`
                  ? ((Fn = e.screenX - Ln.screenX), (In = e.screenY - Ln.screenY))
                  : (In = Fn = 0),
                (Ln = e)),
              Fn);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : In;
        },
      }),
      zn = An(Rn),
      Bn = An(h({}, Rn, { dataTransfer: 0 })),
      Vn = An(h({}, Nn, { relatedTarget: 0 })),
      Hn = An(h({}, jn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })),
      Un = An(
        h({}, jn, {
          clipboardData: function (e) {
            return `clipboardData` in e ? e.clipboardData : window.clipboardData;
          },
        }),
      ),
      Wn = An(h({}, jn, { data: 0 })),
      Gn = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`,
      },
      Kn = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`,
      },
      qn = { Alt: `altKey`, Control: `ctrlKey`, Meta: `metaKey`, Shift: `shiftKey` };
    function Jn(e) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(e) : (e = qn[e]) ? !!t[e] : !1;
    }
    function Yn() {
      return Jn;
    }
    var Xn = An(
        h({}, Nn, {
          key: function (e) {
            if (e.key) {
              var t = Gn[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = Dn(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
                ? Kn[e.keyCode] || `Unidentified`
                : ``;
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: Yn,
          charCode: function (e) {
            return e.type === `keypress` ? Dn(e) : 0;
          },
          keyCode: function (e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function (e) {
            return e.type === `keypress`
              ? Dn(e)
              : e.type === `keydown` || e.type === `keyup`
                ? e.keyCode
                : 0;
          },
        }),
      ),
      Zn = An(
        h({}, Rn, {
          pointerId: 0,
          width: 0,
          height: 0,
          pressure: 0,
          tangentialPressure: 0,
          tiltX: 0,
          tiltY: 0,
          twist: 0,
          pointerType: 0,
          isPrimary: 0,
        }),
      ),
      Qn = An(
        h({}, Nn, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: Yn,
        }),
      ),
      $n = An(h({}, jn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      er = An(
        h({}, Rn, {
          deltaX: function (e) {
            return `deltaX` in e ? e.deltaX : `wheelDeltaX` in e ? -e.wheelDeltaX : 0;
          },
          deltaY: function (e) {
            return `deltaY` in e
              ? e.deltaY
              : `wheelDeltaY` in e
                ? -e.wheelDeltaY
                : `wheelDelta` in e
                  ? -e.wheelDelta
                  : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        }),
      ),
      tr = An(h({}, jn, { newState: 0, oldState: 0 })),
      nr = [9, 13, 27, 32],
      rr = bn && `CompositionEvent` in window,
      ir = null;
    bn && `documentMode` in document && (ir = document.documentMode);
    var k = bn && `TextEvent` in window && !ir,
      ar = bn && (!rr || (ir && 8 < ir && 11 >= ir)),
      or = ` `,
      sr = !1;
    function A(e, t) {
      switch (e) {
        case `keyup`:
          return nr.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function cr(e) {
      return ((e = e.detail), typeof e == `object` && `data` in e ? e.data : null);
    }
    var lr = !1;
    function ur(e, t) {
      switch (e) {
        case `compositionend`:
          return cr(t);
        case `keypress`:
          return t.which === 32 ? ((sr = !0), or) : null;
        case `textInput`:
          return ((e = t.data), e === or && sr ? null : e);
        default:
          return null;
      }
    }
    function dr(e, t) {
      if (lr)
        return e === `compositionend` || (!rr && A(e, t))
          ? ((e = En()), (Tn = wn = Cn = null), (lr = !1), e)
          : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return ar && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var fr = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function pr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!fr[e.type] : t === `textarea`;
    }
    function mr(e, t, n, r) {
      (mn ? (hn ? hn.push(r) : (hn = [r])) : (mn = r),
        (t = kd(t, `onChange`)),
        0 < t.length &&
          ((n = new Mn(`onChange`, `change`, null, n, r)), e.push({ event: n, listeners: t })));
    }
    var hr = null,
      gr = null;
    function _r(e) {
      Sd(e, 0);
    }
    function vr(e) {
      if (Kt(Ot(e))) return e;
    }
    function yr(e, t) {
      if (e === `change`) return t;
    }
    var br = !1;
    if (bn) {
      var xr;
      if (bn) {
        var Sr = `oninput` in document;
        if (!Sr) {
          var Cr = document.createElement(`div`);
          (Cr.setAttribute(`oninput`, `return;`), (Sr = typeof Cr.oninput == `function`));
        }
        xr = Sr;
      } else xr = !1;
      br = xr && (!document.documentMode || 9 < document.documentMode);
    }
    function wr() {
      hr && (hr.detachEvent(`onpropertychange`, Tr), (gr = hr = null));
    }
    function Tr(e) {
      if (e.propertyName === `value` && vr(gr)) {
        var t = [];
        (mr(t, gr, e, pn(e)), vn(_r, t));
      }
    }
    function Er(e, t, n) {
      e === `focusin`
        ? (wr(), (hr = t), (gr = n), hr.attachEvent(`onpropertychange`, Tr))
        : e === `focusout` && wr();
    }
    function Dr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`) return vr(gr);
    }
    function Or(e, t) {
      if (e === `click`) return vr(t);
    }
    function kr(e, t) {
      if (e === `input` || e === `change`) return vr(t);
    }
    function Ar(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var jr = typeof Object.is == `function` ? Object.is : Ar;
    function Mr(e, t) {
      if (jr(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Me.call(t, i) || !jr(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Nr(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function Pr(e, t) {
      var n = Nr(e);
      e = 0;
      for (var r; n; ) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t)) return { node: n, offset: t - e };
          e = r;
        }
        a: {
          for (; n; ) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = Nr(n);
      }
    }
    function Fr(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? Fr(e, t.parentNode)
              : `contains` in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function Ir(e) {
      e =
        e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = qt(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = qt(e.document);
      }
      return t;
    }
    function Lr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === `input` &&
          (e.type === `text` ||
            e.type === `search` ||
            e.type === `tel` ||
            e.type === `url` ||
            e.type === `password`)) ||
          t === `textarea` ||
          e.contentEditable === `true`)
      );
    }
    var Rr = bn && `documentMode` in document && 11 >= document.documentMode,
      zr = null,
      Br = null,
      Vr = null,
      Hr = !1;
    function Ur(e, t, n) {
      var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      Hr ||
        zr == null ||
        zr !== qt(r) ||
        ((r = zr),
        `selectionStart` in r && Lr(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = ((r.ownerDocument && r.ownerDocument.defaultView) || window).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (Vr && Mr(Vr, r)) ||
          ((Vr = r),
          (r = kd(Br, `onSelect`)),
          0 < r.length &&
            ((t = new Mn(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = zr))));
    }
    function Wr(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var Gr = {
        animationend: Wr(`Animation`, `AnimationEnd`),
        animationiteration: Wr(`Animation`, `AnimationIteration`),
        animationstart: Wr(`Animation`, `AnimationStart`),
        transitionrun: Wr(`Transition`, `TransitionRun`),
        transitionstart: Wr(`Transition`, `TransitionStart`),
        transitioncancel: Wr(`Transition`, `TransitionCancel`),
        transitionend: Wr(`Transition`, `TransitionEnd`),
      },
      Kr = {},
      qr = {};
    bn &&
      ((qr = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete Gr.animationend.animation,
        delete Gr.animationiteration.animation,
        delete Gr.animationstart.animation),
      `TransitionEvent` in window || delete Gr.transitionend.transition);
    function Jr(e) {
      if (Kr[e]) return Kr[e];
      if (!Gr[e]) return e;
      var t = Gr[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in qr) return (Kr[e] = t[n]);
      return e;
    }
    var Yr = Jr(`animationend`),
      Xr = Jr(`animationiteration`),
      Zr = Jr(`animationstart`),
      Qr = Jr(`transitionrun`),
      $r = Jr(`transitionstart`),
      ei = Jr(`transitioncancel`),
      ti = Jr(`transitionend`),
      ni = new Map(),
      ri =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `,
        );
    ri.push(`scrollEnd`);
    function ii(e, t) {
      (ni.set(e, t), Nt(t, [e]));
    }
    var ai =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (typeof process == `object` && typeof process.emit == `function`) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      oi = [],
      si = 0,
      ci = 0;
    function li() {
      for (var e = si, t = (ci = si = 0); t < e; ) {
        var n = oi[t];
        oi[t++] = null;
        var r = oi[t];
        oi[t++] = null;
        var i = oi[t];
        oi[t++] = null;
        var a = oi[t];
        if (((oi[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)), (r.pending = i));
        }
        a !== 0 && pi(n, i, a);
      }
    }
    function ui(e, t, n, r) {
      ((oi[si++] = e),
        (oi[si++] = t),
        (oi[si++] = n),
        (oi[si++] = r),
        (ci |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r));
    }
    function di(e, t, n, r) {
      return (ui(e, t, n, r), mi(e));
    }
    function fi(e, t) {
      return (ui(e, null, null, t), mi(e));
    }
    function pi(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null; )
        ((a.childLanes |= n),
          (r = a.alternate),
          r !== null && (r.childLanes |= n),
          a.tag === 22 && ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = a),
          (a = a.return));
      return e.tag === 3
        ? ((a = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - Ye(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function mi(e) {
      if (50 < hu) throw ((hu = 0), (gu = null), Error(a(185)));
      for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var hi = {};
    function gi(e, t, n, r) {
      ((this.tag = e),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function _i(e, t, n, r) {
      return new gi(e, t, n, r);
    }
    function vi(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function yi(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = _i(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 65011712),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function bi(e, t) {
      e.flags &= 65011714;
      var n = e.alternate;
      return (
        n === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              t === null ? null : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function xi(e, t, n, r, i, o) {
      var s = 0;
      if (((r = e), typeof e == `function`)) vi(e) && (s = 1);
      else if (typeof e == `string`)
        s = Gf(e, n, _e.current) ? 26 : e === `html` || e === `head` || e === `body` ? 27 : 5;
      else
        a: switch (e) {
          case ae:
            return ((e = _i(31, n, t, i)), (e.elementType = ae), (e.lanes = o), e);
          case y:
            return Si(n.children, i, o, t);
          case b:
            ((s = 8), (i |= 24));
            break;
          case x:
            return ((e = _i(12, n, t, i | 2)), (e.elementType = x), (e.lanes = o), e);
          case ne:
            return ((e = _i(13, n, t, i)), (e.elementType = ne), (e.lanes = o), e);
          case re:
            return ((e = _i(19, n, t, i)), (e.elementType = re), (e.lanes = o), e);
          default:
            if (typeof e == `object` && e)
              switch (e.$$typeof) {
                case S:
                  s = 10;
                  break a;
                case ee:
                  s = 9;
                  break a;
                case te:
                  s = 11;
                  break a;
                case ie:
                  s = 14;
                  break a;
                case C:
                  ((s = 16), (r = null));
                  break a;
              }
            ((s = 29), (n = Error(a(130, e === null ? `null` : typeof e, ``))), (r = null));
        }
      return ((t = _i(s, n, t, i)), (t.elementType = e), (t.type = r), (t.lanes = o), t);
    }
    function Si(e, t, n, r) {
      return ((e = _i(7, e, r, t)), (e.lanes = n), e);
    }
    function Ci(e, t, n) {
      return ((e = _i(6, e, null, t)), (e.lanes = n), e);
    }
    function wi(e) {
      var t = _i(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function Ti(e, t, n) {
      return (
        (t = _i(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var Ei = new WeakMap();
    function Di(e, t) {
      if (typeof e == `object` && e) {
        var n = Ei.get(e);
        return n === void 0 ? ((t = { value: e, source: t, stack: je(t) }), Ei.set(e, t), t) : n;
      }
      return { value: e, source: t, stack: je(t) };
    }
    var Oi = [],
      ki = 0,
      Ai = null,
      ji = 0,
      Mi = [],
      Ni = 0,
      Pi = null,
      Fi = 1,
      Ii = ``;
    function Li(e, t) {
      ((Oi[ki++] = ji), (Oi[ki++] = Ai), (Ai = e), (ji = t));
    }
    function Ri(e, t, n) {
      ((Mi[Ni++] = Fi), (Mi[Ni++] = Ii), (Mi[Ni++] = Pi), (Pi = e));
      var r = Fi;
      e = Ii;
      var i = 32 - Ye(r) - 1;
      ((r &= ~(1 << i)), (n += 1));
      var a = 32 - Ye(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        ((a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (Fi = (1 << (32 - Ye(t) + i)) | (n << i) | r),
          (Ii = a + e));
      } else ((Fi = (1 << a) | (n << i) | r), (Ii = e));
    }
    function zi(e) {
      e.return !== null && (Li(e, 1), Ri(e, 1, 0));
    }
    function Bi(e) {
      for (; e === Ai; ) ((Ai = Oi[--ki]), (Oi[ki] = null), (ji = Oi[--ki]), (Oi[ki] = null));
      for (; e === Pi; )
        ((Pi = Mi[--Ni]),
          (Mi[Ni] = null),
          (Ii = Mi[--Ni]),
          (Mi[Ni] = null),
          (Fi = Mi[--Ni]),
          (Mi[Ni] = null));
    }
    function Vi(e, t) {
      ((Mi[Ni++] = Fi), (Mi[Ni++] = Ii), (Mi[Ni++] = Pi), (Fi = t.id), (Ii = t.overflow), (Pi = e));
    }
    var Hi = null,
      j = null,
      M = !1,
      Ui = null,
      Wi = !1,
      Gi = Error(a(519));
    function Ki(e) {
      throw (
        Qi(
          Di(
            Error(
              a(
                418,
                1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`,
                ``,
              ),
            ),
            e,
          ),
        ),
        Gi
      );
    }
    function qi(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[vt] = e), (t[O] = r), n)) {
        case `dialog`:
          (X(`cancel`, t), X(`close`, t));
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          X(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < bd.length; n++) X(bd[n], t);
          break;
        case `source`:
          X(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          (X(`error`, t), X(`load`, t));
          break;
        case `details`:
          X(`toggle`, t);
          break;
        case `input`:
          (X(`invalid`, t),
            Zt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0));
          break;
        case `select`:
          X(`invalid`, t);
          break;
        case `textarea`:
          (X(`invalid`, t), tn(t, r.value, r.defaultValue, r.children));
      }
      ((n = r.children),
        (typeof n != `string` && typeof n != `number` && typeof n != `bigint`) ||
        t.textContent === `` + n ||
        !0 === r.suppressHydrationWarning ||
        Fd(t.textContent, n)
          ? (r.popover != null && (X(`beforetoggle`, t), X(`toggle`, t)),
            r.onScroll != null && X(`scroll`, t),
            r.onScrollEnd != null && X(`scrollend`, t),
            r.onClick != null && (t.onclick = dn),
            (t = !0))
          : (t = !1),
        t || Ki(e, !0));
    }
    function Ji(e) {
      for (Hi = e.return; Hi; )
        switch (Hi.tag) {
          case 5:
          case 31:
          case 13:
            Wi = !1;
            return;
          case 27:
          case 3:
            Wi = !0;
            return;
          default:
            Hi = Hi.return;
        }
    }
    function Yi(e) {
      if (e !== Hi) return !1;
      if (!M) return (Ji(e), (M = !0), !1);
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type), (n = !(n !== `form` && n !== `button`) || Kd(e.type, e.memoizedProps))),
          (n = !n)),
        n && j && Ki(e),
        Ji(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(a(317));
        j = pf(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(a(317));
        j = pf(e);
      } else
        t === 27
          ? ((t = j), ef(e.type) ? ((e = ff), (ff = null), (j = e)) : (j = t))
          : (j = Hi ? df(e.stateNode.nextSibling) : null);
      return !0;
    }
    function Xi() {
      ((j = Hi = null), (M = !1));
    }
    function Zi() {
      var e = Ui;
      return (e !== null && (tu === null ? (tu = e) : tu.push.apply(tu, e), (Ui = null)), e);
    }
    function Qi(e) {
      Ui === null ? (Ui = [e]) : Ui.push(e);
    }
    var $i = he(null),
      ea = null,
      ta = null;
    function na(e, t, n) {
      (D($i, t._currentValue), (t._currentValue = n));
    }
    function ra(e) {
      ((e._currentValue = $i.current), ge($i));
    }
    function ia(e, t, n) {
      for (; e !== null; ) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) === t
            ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
            : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function aa(e, t, n, r) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null; ) {
        var o = i.dependencies;
        if (o !== null) {
          var s = i.child;
          o = o.firstContext;
          a: for (; o !== null; ) {
            var c = o;
            o = i;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                ((o.lanes |= n),
                  (c = o.alternate),
                  c !== null && (c.lanes |= n),
                  ia(o.return, n, e),
                  r || (s = null));
                break a;
              }
            o = c.next;
          }
        } else if (i.tag === 18) {
          if (((s = i.return), s === null)) throw Error(a(341));
          ((s.lanes |= n),
            (o = s.alternate),
            o !== null && (o.lanes |= n),
            ia(s, n, e),
            (s = null));
        } else s = i.child;
        if (s !== null) s.return = i;
        else
          for (s = i; s !== null; ) {
            if (s === e) {
              s = null;
              break;
            }
            if (((i = s.sibling), i !== null)) {
              ((i.return = s.return), (s = i));
              break;
            }
            s = s.return;
          }
        i = s;
      }
    }
    function oa(e, t, n, r) {
      e = null;
      for (var i = t, o = !1; i !== null; ) {
        if (!o) {
          if (i.flags & 524288) o = !0;
          else if (i.flags & 262144) break;
        }
        if (i.tag === 10) {
          var s = i.alternate;
          if (s === null) throw Error(a(387));
          if (((s = s.memoizedProps), s !== null)) {
            var c = i.type;
            jr(i.pendingProps.value, s.value) || (e === null ? (e = [c]) : e.push(c));
          }
        } else if (i === be.current) {
          if (((s = i.alternate), s === null)) throw Error(a(387));
          s.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
            (e === null ? (e = [$f]) : e.push($f));
        }
        i = i.return;
      }
      (e !== null && aa(t, e, n, r), (t.flags |= 262144));
    }
    function sa(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!jr(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function ca(e) {
      ((ea = e), (ta = null), (e = e.dependencies), e !== null && (e.firstContext = null));
    }
    function la(e) {
      return da(ea, e);
    }
    function ua(e, t) {
      return (ea === null && ca(e), da(e, t));
    }
    function da(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), ta === null)) {
        if (e === null) throw Error(a(308));
        ((ta = t), (e.dependencies = { lanes: 0, firstContext: t }), (e.flags |= 524288));
      } else ta = ta.next = t;
      return n;
    }
    var fa =
        typeof AbortController < `u`
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, n) {
                    e.push(n);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (e) {
                    return e();
                  }));
              };
            },
      pa = t.unstable_scheduleCallback,
      ma = t.unstable_NormalPriority,
      ha = {
        $$typeof: S,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function ga() {
      return { controller: new fa(), data: new Map(), refCount: 0 };
    }
    function _a(e) {
      (e.refCount--,
        e.refCount === 0 &&
          pa(ma, function () {
            e.controller.abort();
          }));
    }
    var va = null,
      ya = 0,
      ba = 0,
      xa = null;
    function Sa(e, t) {
      if (va === null) {
        var n = (va = []);
        ((ya = 0),
          (ba = md()),
          (xa = {
            status: `pending`,
            value: void 0,
            then: function (e) {
              n.push(e);
            },
          }));
      }
      return (ya++, t.then(Ca, Ca), t);
    }
    function Ca() {
      if (--ya === 0 && va !== null) {
        xa !== null && (xa.status = `fulfilled`);
        var e = va;
        ((va = null), (ba = 0), (xa = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function wa(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (e) {
            n.push(e);
          },
        };
      return (
        e.then(
          function () {
            ((r.status = `fulfilled`), (r.value = t));
            for (var e = 0; e < n.length; e++) (0, n[e])(t);
          },
          function (e) {
            for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
          },
        ),
        r
      );
    }
    var Ta = w.S;
    w.S = function (e, t) {
      ((iu = Le()),
        typeof t == `object` && t && typeof t.then == `function` && Sa(e, t),
        Ta !== null && Ta(e, t));
    };
    var Ea = he(null);
    function Da() {
      var e = Ea.current;
      return e === null ? U.pooledCache : e;
    }
    function Oa(e, t) {
      t === null ? D(Ea, Ea.current) : D(Ea, t.pool);
    }
    function ka() {
      var e = Da();
      return e === null ? null : { parent: ha._currentValue, pool: e };
    }
    var Aa = Error(a(460)),
      ja = Error(a(474)),
      Ma = Error(a(542)),
      Na = { then: function () {} };
    function Pa(e) {
      return ((e = e.status), e === `fulfilled` || e === `rejected`);
    }
    function Fa(e, t, n) {
      switch (
        ((n = e[n]), n === void 0 ? e.push(t) : n !== t && (t.then(dn, dn), (t = n)), t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw ((e = t.reason), za(e), e);
        default:
          if (typeof t.status == `string`) t.then(dn, dn);
          else {
            if (((e = U), e !== null && 100 < e.shellSuspendCounter)) throw Error(a(482));
            ((e = t),
              (e.status = `pending`),
              e.then(
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `fulfilled`), (n.value = e));
                  }
                },
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `rejected`), (n.reason = e));
                  }
                },
              ));
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw ((e = t.reason), za(e), e);
          }
          throw ((La = t), Aa);
      }
    }
    function Ia(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function` ? ((La = e), Aa) : e;
      }
    }
    var La = null;
    function Ra() {
      if (La === null) throw Error(a(459));
      var e = La;
      return ((La = null), e);
    }
    function za(e) {
      if (e === Aa || e === Ma) throw Error(a(483));
    }
    var Ba = null,
      Va = 0;
    function Ha(e) {
      var t = Va;
      return ((Va += 1), Ba === null && (Ba = []), Fa(Ba, e, t));
    }
    function Ua(e, t) {
      ((t = t.props.ref), (e.ref = t === void 0 ? null : t));
    }
    function Wa(e, t) {
      throw t.$$typeof === g
        ? Error(a(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            a(
              31,
              e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e,
            ),
          ));
    }
    function Ga(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null; ) (t(n, r), (r = r.sibling));
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null; )
          (e.key === null ? t.set(e.index, e) : t.set(e.key, e), (e = e.sibling));
        return t;
      }
      function i(e, t) {
        return ((e = yi(e, t)), (e.index = 0), (e.sibling = null), e);
      }
      function o(t, n, r) {
        return (
          (t.index = r),
          e
            ? ((r = t.alternate),
              r === null
                ? ((t.flags |= 67108866), n)
                : ((r = r.index), r < n ? ((t.flags |= 67108866), n) : r))
            : ((t.flags |= 1048576), n)
        );
      }
      function s(t) {
        return (e && t.alternate === null && (t.flags |= 67108866), t);
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = Ci(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var a = n.type;
        return a === y
          ? d(e, t, n.props.children, r, n.key)
          : t !== null &&
              (t.elementType === a ||
                (typeof a == `object` && a && a.$$typeof === C && Ia(a) === t.type))
            ? ((t = i(t, n.props)), Ua(t, n), (t.return = e), t)
            : ((t = xi(n.type, n.key, n.props, null, e.mode, r)), Ua(t, n), (t.return = e), t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = Ti(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, a) {
        return t === null || t.tag !== 7
          ? ((t = Si(n, e.mode, r, a)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if ((typeof t == `string` && t !== ``) || typeof t == `number` || typeof t == `bigint`)
          return ((t = Ci(`` + t, e.mode, n)), (t.return = e), t);
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case _:
              return (
                (n = xi(t.type, t.key, t.props, null, e.mode, n)),
                Ua(n, t),
                (n.return = e),
                n
              );
            case v:
              return ((t = Ti(t, e.mode, n)), (t.return = e), t);
            case C:
              return ((t = Ia(t)), f(e, t, n));
          }
          if (de(t) || ce(t)) return ((t = Si(t, e.mode, n, null)), (t.return = e), t);
          if (typeof t.then == `function`) return f(e, Ha(t), n);
          if (t.$$typeof === S) return f(e, ua(e, t), n);
          Wa(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if ((typeof n == `string` && n !== ``) || typeof n == `number` || typeof n == `bigint`)
          return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case _:
              return n.key === i ? l(e, t, n, r) : null;
            case v:
              return n.key === i ? u(e, t, n, r) : null;
            case C:
              return ((n = Ia(n)), p(e, t, n, r));
          }
          if (de(n) || ce(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, Ha(n), r);
          if (n.$$typeof === S) return p(e, t, ua(e, n), r);
          Wa(e, n);
        }
        return null;
      }
      function m(e, t, n, r, i) {
        if ((typeof r == `string` && r !== ``) || typeof r == `number` || typeof r == `bigint`)
          return ((e = e.get(n) || null), c(t, e, `` + r, i));
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case _:
              return ((e = e.get(r.key === null ? n : r.key) || null), l(t, e, r, i));
            case v:
              return ((e = e.get(r.key === null ? n : r.key) || null), u(t, e, r, i));
            case C:
              return ((r = Ia(r)), m(e, t, n, r, i));
          }
          if (de(r) || ce(r)) return ((e = e.get(n) || null), d(t, e, r, i, null));
          if (typeof r.then == `function`) return m(e, t, n, Ha(r), i);
          if (r.$$typeof === S) return m(e, t, n, ua(t, r), i);
          Wa(t, r);
        }
        return null;
      }
      function h(i, a, s, c) {
        for (
          var l = null, u = null, d = a, h = (a = 0), g = null;
          d !== null && h < s.length;
          h++
        ) {
          d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
          var _ = p(i, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break;
          }
          (e && d && _.alternate === null && t(i, d),
            (a = o(_, a, h)),
            u === null ? (l = _) : (u.sibling = _),
            (u = _),
            (d = g));
        }
        if (h === s.length) return (n(i, d), M && Li(i, h), l);
        if (d === null) {
          for (; h < s.length; h++)
            ((d = f(i, s[h], c)),
              d !== null && ((a = o(d, a, h)), u === null ? (l = d) : (u.sibling = d), (u = d)));
          return (M && Li(i, h), l);
        }
        for (d = r(d); h < s.length; h++)
          ((g = m(d, i, h, s[h], c)),
            g !== null &&
              (e && g.alternate !== null && d.delete(g.key === null ? h : g.key),
              (a = o(g, a, h)),
              u === null ? (l = g) : (u.sibling = g),
              (u = g)));
        return (
          e &&
            d.forEach(function (e) {
              return t(i, e);
            }),
          M && Li(i, h),
          l
        );
      }
      function g(i, s, c, l) {
        if (c == null) throw Error(a(151));
        for (
          var u = null, d = null, h = s, g = (s = 0), _ = null, v = c.next();
          h !== null && !v.done;
          g++, v = c.next()
        ) {
          h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
          var y = p(i, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          (e && h && y.alternate === null && t(i, h),
            (s = o(y, s, g)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (h = _));
        }
        if (v.done) return (n(i, h), M && Li(i, g), u);
        if (h === null) {
          for (; !v.done; g++, v = c.next())
            ((v = f(i, v.value, l)),
              v !== null && ((s = o(v, s, g)), d === null ? (u = v) : (d.sibling = v), (d = v)));
          return (M && Li(i, g), u);
        }
        for (h = r(h); !v.done; g++, v = c.next())
          ((v = m(h, i, g, v.value, l)),
            v !== null &&
              (e && v.alternate !== null && h.delete(v.key === null ? g : v.key),
              (s = o(v, s, g)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v)));
        return (
          e &&
            h.forEach(function (e) {
              return t(i, e);
            }),
          M && Li(i, g),
          u
        );
      }
      function b(e, r, o, c) {
        if (
          (typeof o == `object` && o && o.type === y && o.key === null && (o = o.props.children),
          typeof o == `object` && o)
        ) {
          switch (o.$$typeof) {
            case _:
              a: {
                for (var l = o.key; r !== null; ) {
                  if (r.key === l) {
                    if (((l = o.type), l === y)) {
                      if (r.tag === 7) {
                        (n(e, r.sibling), (c = i(r, o.props.children)), (c.return = e), (e = c));
                        break a;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` && l && l.$$typeof === C && Ia(l) === r.type)
                    ) {
                      (n(e, r.sibling), (c = i(r, o.props)), Ua(c, o), (c.return = e), (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  } else t(e, r);
                  r = r.sibling;
                }
                o.type === y
                  ? ((c = Si(o.props.children, e.mode, c, o.key)), (c.return = e), (e = c))
                  : ((c = xi(o.type, o.key, o.props, null, e.mode, c)),
                    Ua(c, o),
                    (c.return = e),
                    (e = c));
              }
              return s(e);
            case v:
              a: {
                for (l = o.key; r !== null; ) {
                  if (r.key === l)
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === o.containerInfo &&
                      r.stateNode.implementation === o.implementation
                    ) {
                      (n(e, r.sibling), (c = i(r, o.children || [])), (c.return = e), (e = c));
                      break a;
                    } else {
                      n(e, r);
                      break;
                    }
                  else t(e, r);
                  r = r.sibling;
                }
                ((c = Ti(o, e.mode, c)), (c.return = e), (e = c));
              }
              return s(e);
            case C:
              return ((o = Ia(o)), b(e, r, o, c));
          }
          if (de(o)) return h(e, r, o, c);
          if (ce(o)) {
            if (((l = ce(o)), typeof l != `function`)) throw Error(a(150));
            return ((o = l.call(o)), g(e, r, o, c));
          }
          if (typeof o.then == `function`) return b(e, r, Ha(o), c);
          if (o.$$typeof === S) return b(e, r, ua(e, o), c);
          Wa(e, o);
        }
        return (typeof o == `string` && o !== ``) || typeof o == `number` || typeof o == `bigint`
          ? ((o = `` + o),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = i(r, o)), (c.return = e), (e = c))
              : (n(e, r), (c = Ci(o, e.mode, c)), (c.return = e), (e = c)),
            s(e))
          : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          Va = 0;
          var i = b(e, t, n, r);
          return ((Ba = null), i);
        } catch (t) {
          if (t === Aa || t === Ma) throw t;
          var a = _i(29, t, null, e.mode);
          return ((a.lanes = r), (a.return = e), a);
        }
      };
    }
    var Ka = Ga(!0),
      qa = Ga(!1),
      Ja = !1;
    function Ya(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function Xa(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function Za(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function Qa(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), H & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = mi(e)),
          pi(e, null, n),
          t
        );
      }
      return (ui(e, r, t, n), mi(e));
    }
    function $a(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), dt(e, n));
      }
    }
    function eo(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          a = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var o = { lane: n.lane, tag: n.tag, payload: n.payload, callback: null, next: null };
            (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
          } while (n !== null);
          a === null ? (i = a = t) : (a = a.next = t);
        } else i = a = t;
        ((n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks,
        }),
          (e.updateQueue = n));
        return;
      }
      ((e = n.lastBaseUpdate),
        e === null ? (n.firstBaseUpdate = t) : (e.next = t),
        (n.lastBaseUpdate = t));
    }
    var to = !1;
    function no() {
      if (to) {
        var e = xa;
        if (e !== null) throw e;
      }
    }
    function ro(e, t, n, r) {
      to = !1;
      var i = e.updateQueue;
      Ja = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        ((c.next = null), o === null ? (a = l) : (o.next = l), (o = c));
        var u = e.alternate;
        u !== null &&
          ((u = u.updateQueue),
          (s = u.lastBaseUpdate),
          s !== o && (s === null ? (u.firstBaseUpdate = l) : (s.next = l), (u.lastBaseUpdate = c)));
      }
      if (a !== null) {
        var d = i.baseState;
        ((o = 0), (u = l = c = null), (s = a));
        do {
          var f = s.lane & -536870913,
            p = f !== s.lane;
          if (p ? (G & f) === f : (r & f) === f) {
            (f !== 0 && f === ba && (to = !0),
              u !== null &&
                (u = u.next =
                  { lane: 0, tag: s.tag, payload: s.payload, callback: null, next: null }));
            a: {
              var m = e,
                g = s;
              f = t;
              var _ = n;
              switch (g.tag) {
                case 1:
                  if (((m = g.payload), typeof m == `function`)) {
                    d = m.call(_, d, f);
                    break a;
                  }
                  d = m;
                  break a;
                case 3:
                  m.flags = (m.flags & -65537) | 128;
                case 0:
                  if (
                    ((m = g.payload), (f = typeof m == `function` ? m.call(_, d, f) : m), f == null)
                  )
                    break a;
                  d = h({}, d, f);
                  break a;
                case 2:
                  Ja = !0;
              }
            }
            ((f = s.callback),
              f !== null &&
                ((e.flags |= 64),
                p && (e.flags |= 8192),
                (p = i.callbacks),
                p === null ? (i.callbacks = [f]) : p.push(f)));
          } else
            ((p = { lane: f, tag: s.tag, payload: s.payload, callback: s.callback, next: null }),
              u === null ? ((l = u = p), (c = d)) : (u = u.next = p),
              (o |= f));
          if (((s = s.next), s === null)) {
            if (((s = i.shared.pending), s === null)) break;
            ((p = s),
              (s = p.next),
              (p.next = null),
              (i.lastBaseUpdate = p),
              (i.shared.pending = null));
          }
        } while (1);
        (u === null && (c = d),
          (i.baseState = c),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = u),
          a === null && (i.shared.lanes = 0),
          (Yl |= o),
          (e.lanes = o),
          (e.memoizedState = d));
      }
    }
    function io(e, t) {
      if (typeof e != `function`) throw Error(a(191, e));
      e.call(t);
    }
    function ao(e, t) {
      var n = e.callbacks;
      if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) io(n[e], t);
    }
    var oo = he(null),
      so = he(0);
    function co(e, t) {
      ((e = Jl), D(so, e), D(oo, t), (Jl = e | t.baseLanes));
    }
    function lo() {
      (D(so, Jl), D(oo, oo.current));
    }
    function uo() {
      ((Jl = so.current), ge(oo), ge(so));
    }
    var fo = he(null),
      po = null;
    function mo(e) {
      var t = e.alternate;
      (D(vo, vo.current & 1),
        D(fo, e),
        po === null && (t === null || oo.current !== null || t.memoizedState !== null) && (po = e));
    }
    function ho(e) {
      (D(vo, vo.current), D(fo, e), po === null && (po = e));
    }
    function go(e) {
      e.tag === 22 ? (D(vo, vo.current), D(fo, e), po === null && (po = e)) : _o(e);
    }
    function _o() {
      (D(vo, vo.current), D(fo, fo.current));
    }
    function N(e) {
      (ge(fo), po === e && (po = null), ge(vo));
    }
    var vo = he(0);
    function yo(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || cf(n) || lf(n))) return t;
        } else if (
          t.tag === 19 &&
          (t.memoizedProps.revealOrder === `forwards` ||
            t.memoizedProps.revealOrder === `backwards` ||
            t.memoizedProps.revealOrder === `unstable_legacy-backwards` ||
            t.memoizedProps.revealOrder === `together`)
        ) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var bo = 0,
      P = null,
      F = null,
      xo = null,
      So = !1,
      Co = !1,
      wo = !1,
      To = 0,
      Eo = 0,
      Do = null,
      Oo = 0;
    function ko() {
      throw Error(a(321));
    }
    function Ao(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++) if (!jr(e[n], t[n])) return !1;
      return !0;
    }
    function jo(e, t, n, r, i, a) {
      return (
        (bo = a),
        (P = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (w.H = e === null || e.memoizedState === null ? Ws : Gs),
        (wo = !1),
        (a = n(r, i)),
        (wo = !1),
        Co && (a = No(t, n, r, i)),
        Mo(e),
        a
      );
    }
    function Mo(e) {
      w.H = Us;
      var t = F !== null && F.next !== null;
      if (((bo = 0), (xo = F = P = null), (So = !1), (Eo = 0), (Do = null), t)) throw Error(a(300));
      e === null || cc || ((e = e.dependencies), e !== null && sa(e) && (cc = !0));
    }
    function No(e, t, n, r) {
      P = e;
      var i = 0;
      do {
        if ((Co && (Do = null), (Eo = 0), (Co = !1), 25 <= i)) throw Error(a(301));
        if (((i += 1), (xo = F = null), e.updateQueue != null)) {
          var o = e.updateQueue;
          ((o.lastEffect = null),
            (o.events = null),
            (o.stores = null),
            o.memoCache != null && (o.memoCache.index = 0));
        }
        ((w.H = Ks), (o = t(n, r)));
      } while (Co);
      return o;
    }
    function Po() {
      var e = w.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? Bo(t) : t),
        (e = e.useState()[0]),
        (F === null ? null : F.memoizedState) !== e && (P.flags |= 1024),
        t
      );
    }
    function Fo() {
      var e = To !== 0;
      return ((To = 0), e);
    }
    function Io(e, t, n) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
    }
    function Lo(e) {
      if (So) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        So = !1;
      }
      ((bo = 0), (xo = F = P = null), (Co = !1), (Eo = To = 0), (Do = null));
    }
    function Ro() {
      var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
      return (xo === null ? (P.memoizedState = xo = e) : (xo = xo.next = e), xo);
    }
    function I() {
      if (F === null) {
        var e = P.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = F.next;
      var t = xo === null ? P.memoizedState : xo.next;
      if (t !== null) ((xo = t), (F = e));
      else {
        if (e === null) throw P.alternate === null ? Error(a(467)) : Error(a(310));
        ((F = e),
          (e = {
            memoizedState: F.memoizedState,
            baseState: F.baseState,
            baseQueue: F.baseQueue,
            queue: F.queue,
            next: null,
          }),
          xo === null ? (P.memoizedState = xo = e) : (xo = xo.next = e));
      }
      return xo;
    }
    function zo() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Bo(e) {
      var t = Eo;
      return (
        (Eo += 1),
        Do === null && (Do = []),
        (e = Fa(Do, e, t)),
        (t = P),
        (xo === null ? t.memoizedState : xo.next) === null &&
          ((t = t.alternate), (w.H = t === null || t.memoizedState === null ? Ws : Gs)),
        e
      );
    }
    function Vo(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return Bo(e);
        if (e.$$typeof === S) return la(e);
      }
      throw Error(a(438, String(e)));
    }
    function Ho(e) {
      var t = null,
        n = P.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = P.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (t = {
                data: r.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              })));
      }
      if (
        ((t ??= { data: [], index: 0 }),
        n === null && ((n = zo()), (P.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = oe;
      return (t.index++, n);
    }
    function Uo(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function Wo(e) {
      return Go(I(), F, e);
    }
    function Go(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(a(311));
      r.lastRenderedReducer = n;
      var i = e.baseQueue,
        o = r.pending;
      if (o !== null) {
        if (i !== null) {
          var s = i.next;
          ((i.next = o.next), (o.next = s));
        }
        ((t.baseQueue = i = o), (r.pending = null));
      }
      if (((o = e.baseState), i === null)) e.memoizedState = o;
      else {
        t = i.next;
        var c = (s = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (bo & f) === f : (G & f) === f) {
            var p = u.revertLane;
            if (p === 0)
              (l !== null &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                f === ba && (d = !0));
            else if ((bo & p) === p) {
              ((u = u.next), p === ba && (d = !0));
              continue;
            } else
              ((f = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                (P.lanes |= p),
                (Yl |= p));
            ((f = u.action), wo && n(o, f), (o = u.hasEagerState ? u.eagerState : n(o, f)));
          } else
            ((p = {
              lane: f,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
              (P.lanes |= f),
              (Yl |= f));
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (s = o) : (l.next = c),
          !jr(o, e.memoizedState) && ((cc = !0), d && ((n = xa), n !== null)))
        )
          throw n;
        ((e.memoizedState = o), (e.baseState = s), (e.baseQueue = l), (r.lastRenderedState = o));
      }
      return (i === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
    }
    function Ko(e) {
      var t = I(),
        n = t.queue;
      if (n === null) throw Error(a(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        i = n.pending,
        o = t.memoizedState;
      if (i !== null) {
        n.pending = null;
        var s = (i = i.next);
        do ((o = e(o, s.action)), (s = s.next));
        while (s !== i);
        (jr(o, t.memoizedState) || (cc = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o));
      }
      return [o, r];
    }
    function qo(e, t, n) {
      var r = P,
        i = I(),
        o = M;
      if (o) {
        if (n === void 0) throw Error(a(407));
        n = n();
      } else n = t();
      var s = !jr((F || i).memoizedState, n);
      if (
        (s && ((i.memoizedState = n), (cc = !0)),
        (i = i.queue),
        gs(Xo.bind(null, r, i, e), [e]),
        i.getSnapshot !== t || s || (xo !== null && xo.memoizedState.tag & 1))
      ) {
        if (
          ((r.flags |= 2048),
          R(9, { destroy: void 0 }, Yo.bind(null, r, i, n, t), null),
          U === null)
        )
          throw Error(a(349));
        o || bo & 127 || Jo(r, t, n);
      }
      return n;
    }
    function Jo(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = P.updateQueue),
        t === null
          ? ((t = zo()), (P.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
    }
    function Yo(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), Zo(t) && Qo(e));
    }
    function Xo(e, t, n) {
      return n(function () {
        Zo(t) && Qo(e);
      });
    }
    function Zo(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !jr(e, n);
      } catch {
        return !0;
      }
    }
    function Qo(e) {
      var t = fi(e, 2);
      t !== null && yu(t, e, 2);
    }
    function $o(e) {
      var t = Ro();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), wo)) {
          Je(!0);
          try {
            n();
          } finally {
            Je(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Uo,
          lastRenderedState: e,
        }),
        t
      );
    }
    function es(e, t, n, r) {
      return ((e.baseState = n), Go(e, F, typeof r == `function` ? r : Uo));
    }
    function ts(e, t, n, r, i) {
      if (Bs(e)) throw Error(a(485));
      if (((e = t.action), e !== null)) {
        var o = {
          payload: i,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            o.listeners.push(e);
          },
        };
        (w.T === null ? (o.isTransition = !1) : n(!0),
          r(o),
          (n = t.pending),
          n === null
            ? ((o.next = t.pending = o), ns(t, o))
            : ((o.next = n.next), (t.pending = n.next = o)));
      }
    }
    function ns(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = w.T,
          o = {};
        w.T = o;
        try {
          var s = n(i, r),
            c = w.S;
          (c !== null && c(o, s), rs(e, t, s));
        } catch (n) {
          as(e, t, n);
        } finally {
          (a !== null && o.types !== null && (a.types = o.types), (w.T = a));
        }
      } else
        try {
          ((a = n(i, r)), rs(e, t, a));
        } catch (n) {
          as(e, t, n);
        }
    }
    function rs(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function (n) {
              is(e, t, n);
            },
            function (n) {
              return as(e, t, n);
            },
          )
        : is(e, t, n);
    }
    function is(e, t, n) {
      ((t.status = `fulfilled`),
        (t.value = n),
        os(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next), n === t ? (e.pending = null) : ((n = n.next), (t.next = n), ns(e, n))));
    }
    function as(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do ((t.status = `rejected`), (t.reason = n), os(t), (t = t.next));
        while (t !== r);
      }
      e.action = null;
    }
    function os(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function ss(e, t) {
      return t;
    }
    function cs(e, t) {
      if (M) {
        var n = U.formState;
        if (n !== null) {
          a: {
            var r = P;
            if (M) {
              if (j) {
                b: {
                  for (var i = j, a = Wi; i.nodeType !== 8; ) {
                    if (!a) {
                      i = null;
                      break b;
                    }
                    if (((i = df(i.nextSibling)), i === null)) {
                      i = null;
                      break b;
                    }
                  }
                  ((a = i.data), (i = a === `F!` || a === `F` ? i : null));
                }
                if (i) {
                  ((j = df(i.nextSibling)), (r = i.data === `F!`));
                  break a;
                }
              }
              Ki(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = Ro()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ss,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = Ls.bind(null, P, r)),
        (r.dispatch = n),
        (r = $o(!1)),
        (a = zs.bind(null, P, !1, r.queue)),
        (r = Ro()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = ts.bind(null, P, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function ls(e) {
      return us(I(), F, e);
    }
    function us(e, t, n) {
      if (
        ((t = Go(e, t, ss)[0]),
        (e = Wo(Uo)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = Bo(t);
        } catch (e) {
          throw e === Aa ? Ma : e;
        }
      else r = t;
      t = I();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((P.flags |= 2048), R(9, { destroy: void 0 }, ds.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function ds(e, t) {
      e.action = t;
    }
    function L(e) {
      var t = I(),
        n = F;
      if (n !== null) return us(t, n, e);
      (I(), (t = t.memoizedState), (n = I()));
      var r = n.queue.dispatch;
      return ((n.memoizedState = e), [t, r, !1]);
    }
    function R(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = P.updateQueue),
        t === null && ((t = zo()), (P.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function fs() {
      return I().memoizedState;
    }
    function ps(e, t, n, r) {
      var i = Ro();
      ((P.flags |= e),
        (i.memoizedState = R(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r)));
    }
    function ms(e, t, n, r) {
      var i = I();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      F !== null && r !== null && Ao(r, F.memoizedState.deps)
        ? (i.memoizedState = R(t, a, n, r))
        : ((P.flags |= e), (i.memoizedState = R(1 | t, a, n, r)));
    }
    function hs(e, t) {
      ps(8390656, 8, e, t);
    }
    function gs(e, t) {
      ms(2048, 8, e, t);
    }
    function _s(e) {
      P.flags |= 4;
      var t = P.updateQueue;
      if (t === null) ((t = zo()), (P.updateQueue = t), (t.events = [e]));
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function vs(e) {
      var t = I().memoizedState;
      return (
        _s({ ref: t, nextImpl: e }),
        function () {
          if (H & 2) throw Error(a(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function ys(e, t) {
      return ms(4, 2, e, t);
    }
    function bs(e, t) {
      return ms(4, 4, e, t);
    }
    function xs(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () {
          typeof n == `function` ? n() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function Ss(e, t, n) {
      ((n = n == null ? null : n.concat([e])), ms(4, 4, xs.bind(null, t, e), n));
    }
    function z() {}
    function Cs(e, t) {
      var n = I();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && Ao(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function ws(e, t) {
      var n = I();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && Ao(t, r[1])) return r[0];
      if (((r = e()), wo)) {
        Je(!0);
        try {
          e();
        } finally {
          Je(!1);
        }
      }
      return ((n.memoizedState = [r, t]), r);
    }
    function Ts(e, t, n) {
      return n === void 0 || (bo & 1073741824 && !(G & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = vu()), (P.lanes |= e), (Yl |= e), n);
    }
    function Es(e, t, n, r) {
      return jr(n, t)
        ? n
        : oo.current === null
          ? !(bo & 42) || (bo & 1073741824 && !(G & 261930))
            ? ((cc = !0), (e.memoizedState = n))
            : ((e = vu()), (P.lanes |= e), (Yl |= e), t)
          : ((e = Ts(e, n, r)), jr(e, t) || (cc = !0), e);
    }
    function Ds(e, t, n, r, i) {
      var a = E.p;
      E.p = a !== 0 && 8 > a ? a : 8;
      var o = w.T,
        s = {};
      ((w.T = s), zs(e, !1, t, n));
      try {
        var c = i(),
          l = w.S;
        (l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? Rs(e, t, wa(c, r), _u(e))
            : Rs(e, t, r, _u(e)));
      } catch (n) {
        Rs(e, t, { then: function () {}, status: `rejected`, reason: n }, _u());
      } finally {
        ((E.p = a), o !== null && s.types !== null && (o.types = s.types), (w.T = o));
      }
    }
    function Os() {}
    function ks(e, t, n, r) {
      if (e.tag !== 5) throw Error(a(476));
      var i = As(e).queue;
      Ds(
        e,
        i,
        t,
        fe,
        n === null
          ? Os
          : function () {
              return (js(e), n(r));
            },
      );
    }
    function As(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: fe,
        baseState: fe,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Uo,
          lastRenderedState: fe,
        },
        next: null,
      };
      var n = {};
      return (
        (t.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Uo,
            lastRenderedState: n,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function js(e) {
      var t = As(e);
      (t.next === null && (t = e.alternate.memoizedState), Rs(e, t.next.queue, {}, _u()));
    }
    function Ms() {
      return la($f);
    }
    function Ns() {
      return I().memoizedState;
    }
    function Ps() {
      return I().memoizedState;
    }
    function Fs(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = _u();
            e = Za(n);
            var r = Qa(t, e, n);
            (r !== null && (yu(r, t, n), $a(r, t, n)), (t = { cache: ga() }), (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function Is(e, t, n) {
      var r = _u();
      ((n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Bs(e) ? Vs(t, n) : ((n = di(e, t, n, r)), n !== null && (yu(n, e, r), Hs(n, t, r))));
    }
    function Ls(e, t, n) {
      Rs(e, t, n, _u());
    }
    function Rs(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Bs(e)) Vs(t, i);
      else {
        var a = e.alternate;
        if (
          e.lanes === 0 &&
          (a === null || a.lanes === 0) &&
          ((a = t.lastRenderedReducer), a !== null)
        )
          try {
            var o = t.lastRenderedState,
              s = a(o, n);
            if (((i.hasEagerState = !0), (i.eagerState = s), jr(s, o)))
              return (ui(e, t, i, 0), U === null && li(), !1);
          } catch {}
        if (((n = di(e, t, i, r)), n !== null)) return (yu(n, e, r), Hs(n, t, r), !0);
      }
      return !1;
    }
    function zs(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: md(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Bs(e))
      ) {
        if (t) throw Error(a(479));
      } else ((t = di(e, n, r, 2)), t !== null && yu(t, e, 2));
    }
    function Bs(e) {
      var t = e.alternate;
      return e === P || (t !== null && t === P);
    }
    function Vs(e, t) {
      Co = So = !0;
      var n = e.pending;
      (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)), (e.pending = t));
    }
    function Hs(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), dt(e, n));
      }
    }
    var Us = {
      readContext: la,
      use: Vo,
      useCallback: ko,
      useContext: ko,
      useEffect: ko,
      useImperativeHandle: ko,
      useLayoutEffect: ko,
      useInsertionEffect: ko,
      useMemo: ko,
      useReducer: ko,
      useRef: ko,
      useState: ko,
      useDebugValue: ko,
      useDeferredValue: ko,
      useTransition: ko,
      useSyncExternalStore: ko,
      useId: ko,
      useHostTransitionStatus: ko,
      useFormState: ko,
      useActionState: ko,
      useOptimistic: ko,
      useMemoCache: ko,
      useCacheRefresh: ko,
    };
    Us.useEffectEvent = ko;
    var Ws = {
        readContext: la,
        use: Vo,
        useCallback: function (e, t) {
          return ((Ro().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: la,
        useEffect: hs,
        useImperativeHandle: function (e, t, n) {
          ((n = n == null ? null : n.concat([e])), ps(4194308, 4, xs.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return ps(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          ps(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = Ro();
          t = t === void 0 ? null : t;
          var r = e();
          if (wo) {
            Je(!0);
            try {
              e();
            } finally {
              Je(!1);
            }
          }
          return ((n.memoizedState = [r, t]), r);
        },
        useReducer: function (e, t, n) {
          var r = Ro();
          if (n !== void 0) {
            var i = n(t);
            if (wo) {
              Je(!0);
              try {
                n(t);
              } finally {
                Je(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (r.queue = e),
            (e = e.dispatch = Is.bind(null, P, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = Ro();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = $o(e);
          var t = e.queue,
            n = Ls.bind(null, P, t);
          return ((t.dispatch = n), [e.memoizedState, n]);
        },
        useDebugValue: z,
        useDeferredValue: function (e, t) {
          return Ts(Ro(), e, t);
        },
        useTransition: function () {
          var e = $o(!1);
          return ((e = Ds.bind(null, P, e.queue, !0, !1)), (Ro().memoizedState = e), [!1, e]);
        },
        useSyncExternalStore: function (e, t, n) {
          var r = P,
            i = Ro();
          if (M) {
            if (n === void 0) throw Error(a(407));
            n = n();
          } else {
            if (((n = t()), U === null)) throw Error(a(349));
            G & 127 || Jo(r, t, n);
          }
          i.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (i.queue = o),
            hs(Xo.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            R(9, { destroy: void 0 }, Yo.bind(null, r, o, n, t), null),
            n
          );
        },
        useId: function () {
          var e = Ro(),
            t = U.identifierPrefix;
          if (M) {
            var n = Ii,
              r = Fi;
            ((n = (r & ~(1 << (32 - Ye(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = To++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`));
          } else ((n = Oo++), (t = `_` + t + `r_` + n.toString(32) + `_`));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: Ms,
        useFormState: cs,
        useActionState: cs,
        useOptimistic: function (e) {
          var t = Ro();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return ((t.queue = n), (t = zs.bind(null, P, !0, n)), (n.dispatch = t), [e, t]);
        },
        useMemoCache: Ho,
        useCacheRefresh: function () {
          return (Ro().memoizedState = Fs.bind(null, P));
        },
        useEffectEvent: function (e) {
          var t = Ro(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (H & 2) throw Error(a(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      Gs = {
        readContext: la,
        use: Vo,
        useCallback: Cs,
        useContext: la,
        useEffect: gs,
        useImperativeHandle: Ss,
        useInsertionEffect: ys,
        useLayoutEffect: bs,
        useMemo: ws,
        useReducer: Wo,
        useRef: fs,
        useState: function () {
          return Wo(Uo);
        },
        useDebugValue: z,
        useDeferredValue: function (e, t) {
          return Es(I(), F.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Wo(Uo)[0],
            t = I().memoizedState;
          return [typeof e == `boolean` ? e : Bo(e), t];
        },
        useSyncExternalStore: qo,
        useId: Ns,
        useHostTransitionStatus: Ms,
        useFormState: ls,
        useActionState: ls,
        useOptimistic: function (e, t) {
          return es(I(), F, e, t);
        },
        useMemoCache: Ho,
        useCacheRefresh: Ps,
      };
    Gs.useEffectEvent = vs;
    var Ks = {
      readContext: la,
      use: Vo,
      useCallback: Cs,
      useContext: la,
      useEffect: gs,
      useImperativeHandle: Ss,
      useInsertionEffect: ys,
      useLayoutEffect: bs,
      useMemo: ws,
      useReducer: Ko,
      useRef: fs,
      useState: function () {
        return Ko(Uo);
      },
      useDebugValue: z,
      useDeferredValue: function (e, t) {
        var n = I();
        return F === null ? Ts(n, e, t) : Es(n, F.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Ko(Uo)[0],
          t = I().memoizedState;
        return [typeof e == `boolean` ? e : Bo(e), t];
      },
      useSyncExternalStore: qo,
      useId: Ns,
      useHostTransitionStatus: Ms,
      useFormState: L,
      useActionState: L,
      useOptimistic: function (e, t) {
        var n = I();
        return F === null ? ((n.baseState = e), [e, n.queue.dispatch]) : es(n, F, e, t);
      },
      useMemoCache: Ho,
      useCacheRefresh: Ps,
    };
    Ks.useEffectEvent = vs;
    function qs(e, t, n, r) {
      ((t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : h({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n));
    }
    var Js = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = _u(),
          i = Za(r);
        ((i.payload = t),
          n != null && (i.callback = n),
          (t = Qa(e, i, r)),
          t !== null && (yu(t, e, r), $a(t, e, r)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = _u(),
          i = Za(r);
        ((i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = Qa(e, i, r)),
          t !== null && (yu(t, e, r), $a(t, e, r)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = _u(),
          r = Za(n);
        ((r.tag = 2),
          t != null && (r.callback = t),
          (t = Qa(e, r, n)),
          t !== null && (yu(t, e, n), $a(t, e, n)));
      },
    };
    function Ys(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Mr(n, r) || !Mr(i, a)
            : !0
      );
    }
    function Xs(e, t, n, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && Js.enqueueReplaceState(t, t.state, null));
    }
    function Zs(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = h({}, n)), e)) n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function Qs(e) {
      ai(e);
    }
    function $s(e) {
      console.error(e);
    }
    function ec(e) {
      ai(e);
    }
    function tc(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function nc(e, t, n) {
      try {
        var r = e.onCaughtError;
        r(n.value, { componentStack: n.stack, errorBoundary: t.tag === 1 ? t.stateNode : null });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function rc(e, t, n) {
      return (
        (n = Za(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          tc(e, t);
        }),
        n
      );
    }
    function ic(e) {
      return ((e = Za(e)), (e.tag = 3), e);
    }
    function ac(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        ((e.payload = function () {
          return i(a);
        }),
          (e.callback = function () {
            nc(t, n, r);
          }));
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function () {
          (nc(t, n, r),
            typeof i != `function` && (su === null ? (su = new Set([this])) : su.add(this)));
          var e = r.stack;
          this.componentDidCatch(r.value, { componentStack: e === null ? `` : e });
        });
    }
    function oc(e, t, n, r, i) {
      if (((n.flags |= 32768), typeof r == `object` && r && typeof r.then == `function`)) {
        if (((t = n.alternate), t !== null && oa(t, n, i, !0), (n = fo.current), n !== null)) {
          switch (n.tag) {
            case 31:
            case 13:
              return (
                po === null ? ju() : n.alternate === null && q === 0 && (q = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = i),
                r === Na
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    Ju(e, r, i)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === Na
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r]),
                        }),
                        (n.updateQueue = t))
                      : ((n = t.retryQueue), n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                    Ju(e, r, i)),
                !1
              );
          }
          throw Error(a(435, n.tag));
        }
        return (Ju(e, r, i), ju(), !1);
      }
      if (M)
        return (
          (t = fo.current),
          t === null
            ? (r !== Gi && ((t = Error(a(423), { cause: r })), Qi(Di(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (i &= -i),
              (e.lanes |= i),
              (r = Di(r, n)),
              (i = rc(e.stateNode, r, i)),
              eo(e, i),
              q !== 4 && (q = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = i),
              r !== Gi && ((e = Error(a(422), { cause: r })), Qi(Di(e, n)))),
          !1
        );
      var o = Error(a(520), { cause: r });
      if (((o = Di(o, n)), eu === null ? (eu = [o]) : eu.push(o), q !== 4 && (q = 2), t === null))
        return !0;
      ((r = Di(r, n)), (n = t));
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = i & -i),
              (n.lanes |= e),
              (e = rc(n.stateNode, r, e)),
              eo(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (o = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (o !== null &&
                    typeof o.componentDidCatch == `function` &&
                    (su === null || !su.has(o)))))
            )
              return (
                (n.flags |= 65536),
                (i &= -i),
                (n.lanes |= i),
                (i = ic(i)),
                ac(i, e, n, r),
                eo(n, i),
                !1
              );
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var sc = Error(a(461)),
      cc = !1;
    function lc(e, t, n, r) {
      t.child = e === null ? qa(t, null, n, r) : Ka(t, e.child, n, r);
    }
    function uc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        ca(t),
        (r = jo(e, t, n, o, a, i)),
        (s = Fo()),
        e !== null && !cc
          ? (Io(e, t, i), Pc(e, t, i))
          : (M && s && zi(t), (t.flags |= 1), lc(e, t, r, i), t.child)
      );
    }
    function dc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` && !vi(a) && a.defaultProps === void 0 && n.compare === null
          ? ((t.tag = 15), (t.type = a), fc(e, t, a, r, i))
          : ((e = xi(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !Fc(e, i))) {
        var o = a.memoizedProps;
        if (((n = n.compare), (n = n === null ? Mr : n), n(o, r) && e.ref === t.ref))
          return Pc(e, t, i);
      }
      return ((t.flags |= 1), (e = yi(a, r)), (e.ref = t.ref), (e.return = t), (t.child = e));
    }
    function fc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Mr(a, r) && e.ref === t.ref)
          if (((cc = !1), (t.pendingProps = r = a), Fc(e, i))) e.flags & 131072 && (cc = !0);
          else return ((t.lanes = e.lanes), Pc(e, t, i));
      }
      return bc(e, t, n, r, i);
    }
    function pc(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        r.mode === `hidden`)
      ) {
        if (t.flags & 128) {
          if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
            for (r = t.child = e.child, i = 0; r !== null; )
              ((i = i | r.lanes | r.childLanes), (r = r.sibling));
            r = i & ~a;
          } else ((r = 0), (t.child = null));
          return hc(e, t, a, n, r);
        }
        if (n & 536870912)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Oa(t, a === null ? null : a.cachePool),
            a === null ? lo() : co(t, a),
            go(t));
        else return ((r = t.lanes = 536870912), hc(e, t, a === null ? n : a.baseLanes | n, n, r));
      } else
        a === null
          ? (e !== null && Oa(t, null), lo(), _o(t))
          : (Oa(t, a.cachePool), co(t, a), _o(t), (t.memoizedState = null));
      return (lc(e, t, i, n), t.child);
    }
    function mc(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function hc(e, t, n, r, i) {
      var a = Da();
      return (
        (a = a === null ? null : { parent: ha._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && Oa(t, null),
        lo(),
        go(t),
        e !== null && oa(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function gc(e, t) {
      return (
        (t = kc({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function _c(e, t, n) {
      return (
        Ka(t, e.child, null, n),
        (e = gc(t, t.pendingProps)),
        (e.flags |= 2),
        N(t),
        (t.memoizedState = null),
        e
      );
    }
    function vc(e, t, n) {
      var r = t.pendingProps,
        i = (t.flags & 128) != 0;
      if (((t.flags &= -129), e === null)) {
        if (M) {
          if (r.mode === `hidden`) return ((e = gc(t, r)), (t.lanes = 536870912), mc(null, e));
          if (
            (ho(t),
            (e = j)
              ? ((e = sf(e, Wi)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Pi === null ? null : { id: Fi, overflow: Ii },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = wi(e)),
                  (n.return = t),
                  (t.child = n),
                  (Hi = t),
                  (j = null)))
              : (e = null),
            e === null)
          )
            throw Ki(t);
          return ((t.lanes = 536870912), null);
        }
        return gc(t, r);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if ((ho(t), i))
          if (t.flags & 256) ((t.flags &= -257), (t = _c(e, t, n)));
          else if (t.memoizedState !== null) ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(a(558));
        else if ((cc || oa(e, t, n, !1), (i = (n & e.childLanes) !== 0), cc || i)) {
          if (((r = U), r !== null && ((s = ft(r, n)), s !== 0 && s !== o.retryLane)))
            throw ((o.retryLane = s), fi(e, s), yu(r, e, s), sc);
          (ju(), (t = _c(e, t, n)));
        } else
          ((e = o.treeContext),
            (j = df(s.nextSibling)),
            (Hi = t),
            (M = !0),
            (Ui = null),
            (Wi = !1),
            e !== null && Vi(t, e),
            (t = gc(t, r)),
            (t.flags |= 4096));
        return t;
      }
      return (
        (e = yi(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function yc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(a(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function bc(e, t, n, r, i) {
      return (
        ca(t),
        (n = jo(e, t, n, r, void 0, i)),
        (r = Fo()),
        e !== null && !cc
          ? (Io(e, t, i), Pc(e, t, i))
          : (M && r && zi(t), (t.flags |= 1), lc(e, t, n, i), t.child)
      );
    }
    function xc(e, t, n, r, i, a) {
      return (
        ca(t),
        (t.updateQueue = null),
        (n = No(t, r, n, i)),
        Mo(e),
        (r = Fo()),
        e !== null && !cc
          ? (Io(e, t, a), Pc(e, t, a))
          : (M && r && zi(t), (t.flags |= 1), lc(e, t, n, a), t.child)
      );
    }
    function Sc(e, t, n, r, i) {
      if ((ca(t), t.stateNode === null)) {
        var a = hi,
          o = n.contextType;
        (typeof o == `object` && o && (a = la(o)),
          (a = new n(r, a)),
          (t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = Js),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          Ya(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? la(o) : hi),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` && (qs(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount(),
            o !== a.state && Js.enqueueReplaceState(a, a.state, null),
            ro(t, r, a, i),
            no(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0));
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = Zs(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        ((o = hi), typeof u == `object` && u && (o = la(u)));
        var d = n.getDerivedStateFromProps;
        ((u = typeof d == `function` || typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && Xs(t, a, r, o)),
          (Ja = !1));
        var f = t.memoizedState;
        ((a.state = f),
          ro(t, r, a, i),
          no(),
          (l = t.memoizedState),
          s || f !== l || Ja
            ? (typeof d == `function` && (qs(t, n, d, r), (l = t.memoizedState)),
              (c = Ja || Ys(t, n, c, r, f, l, o))
                ? (u ||
                    (typeof a.UNSAFE_componentWillMount != `function` &&
                      typeof a.componentWillMount != `function`) ||
                    (typeof a.componentWillMount == `function` && a.componentWillMount(),
                    typeof a.UNSAFE_componentWillMount == `function` &&
                      a.UNSAFE_componentWillMount()),
                  typeof a.componentDidMount == `function` && (t.flags |= 4194308))
                : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (a.props = r),
              (a.state = l),
              (a.context = o),
              (r = c))
            : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), (r = !1)));
      } else {
        ((a = t.stateNode),
          Xa(e, t),
          (o = t.memoizedProps),
          (u = Zs(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = hi),
          typeof l == `object` && l && (c = la(l)),
          (s = n.getDerivedStateFromProps),
          (l = typeof s == `function` || typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && Xs(t, a, r, c)),
          (Ja = !1),
          (f = t.memoizedState),
          (a.state = f),
          ro(t, r, a, i),
          no());
        var p = t.memoizedState;
        o !== d || f !== p || Ja || (e !== null && e.dependencies !== null && sa(e.dependencies))
          ? (typeof s == `function` && (qs(t, n, s, r), (p = t.memoizedState)),
            (u =
              Ja ||
              Ys(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && sa(e.dependencies)))
              ? (l ||
                  (typeof a.UNSAFE_componentWillUpdate != `function` &&
                    typeof a.componentWillUpdate != `function`) ||
                  (typeof a.componentWillUpdate == `function` && a.componentWillUpdate(r, p, c),
                  typeof a.UNSAFE_componentWillUpdate == `function` &&
                    a.UNSAFE_componentWillUpdate(r, p, c)),
                typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024))
              : (typeof a.componentDidUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (a.props = r),
            (a.state = p),
            (a.context = c),
            (r = u))
          : (typeof a.componentDidUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (a = r),
        yc(e, t),
        (r = (t.flags & 128) != 0),
        a || r
          ? ((a = t.stateNode),
            (n = r && typeof n.getDerivedStateFromError != `function` ? null : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = Ka(t, e.child, null, i)), (t.child = Ka(t, null, n, i)))
              : lc(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = Pc(e, t, i)),
        e
      );
    }
    function Cc(e, t, n, r) {
      return (Xi(), (t.flags |= 256), lc(e, t, n, r), t.child);
    }
    var wc = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
    function Tc(e) {
      return { baseLanes: e, cachePool: ka() };
    }
    function Ec(e, t, n) {
      return ((e = e === null ? 0 : e.childLanes & ~n), t && (e |= Ql), e);
    }
    function Dc(e, t, n) {
      var r = t.pendingProps,
        i = !1,
        o = (t.flags & 128) != 0,
        s;
      if (
        ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (vo.current & 2) != 0),
        s && ((i = !0), (t.flags &= -129)),
        (s = (t.flags & 32) != 0),
        (t.flags &= -33),
        e === null)
      ) {
        if (M) {
          if (
            (i ? mo(t) : _o(t),
            (e = j)
              ? ((e = sf(e, Wi)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Pi === null ? null : { id: Fi, overflow: Ii },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = wi(e)),
                  (n.return = t),
                  (t.child = n),
                  (Hi = t),
                  (j = null)))
              : (e = null),
            e === null)
          )
            throw Ki(t);
          return (lf(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        }
        var c = r.children;
        return (
          (r = r.fallback),
          i
            ? (_o(t),
              (i = t.mode),
              (c = kc({ mode: `hidden`, children: c }, i)),
              (r = Si(r, i, n, null)),
              (c.return = t),
              (r.return = t),
              (c.sibling = r),
              (t.child = c),
              (r = t.child),
              (r.memoizedState = Tc(n)),
              (r.childLanes = Ec(e, s, n)),
              (t.memoizedState = wc),
              mc(null, r))
            : (mo(t), Oc(t, c))
        );
      }
      var l = e.memoizedState;
      if (l !== null && ((c = l.dehydrated), c !== null)) {
        if (o)
          t.flags & 256
            ? (mo(t), (t.flags &= -257), (t = Ac(e, t, n)))
            : t.memoizedState === null
              ? (_o(t),
                (c = r.fallback),
                (i = t.mode),
                (r = kc({ mode: `visible`, children: r.children }, i)),
                (c = Si(c, i, n, null)),
                (c.flags |= 2),
                (r.return = t),
                (c.return = t),
                (r.sibling = c),
                (t.child = r),
                Ka(t, e.child, null, n),
                (r = t.child),
                (r.memoizedState = Tc(n)),
                (r.childLanes = Ec(e, s, n)),
                (t.memoizedState = wc),
                (t = mc(null, r)))
              : (_o(t), (t.child = e.child), (t.flags |= 128), (t = null));
        else if ((mo(t), lf(c))) {
          if (((s = c.nextSibling && c.nextSibling.dataset), s)) var u = s.dgst;
          ((s = u),
            (r = Error(a(419))),
            (r.stack = ``),
            (r.digest = s),
            Qi({ value: r, source: null, stack: null }),
            (t = Ac(e, t, n)));
        } else if ((cc || oa(e, t, n, !1), (s = (n & e.childLanes) !== 0), cc || s)) {
          if (((s = U), s !== null && ((r = ft(s, n)), r !== 0 && r !== l.retryLane)))
            throw ((l.retryLane = r), fi(e, r), yu(s, e, r), sc);
          (cf(c) || ju(), (t = Ac(e, t, n)));
        } else
          cf(c)
            ? ((t.flags |= 192), (t.child = e.child), (t = null))
            : ((e = l.treeContext),
              (j = df(c.nextSibling)),
              (Hi = t),
              (M = !0),
              (Ui = null),
              (Wi = !1),
              e !== null && Vi(t, e),
              (t = Oc(t, r.children)),
              (t.flags |= 4096));
        return t;
      }
      return i
        ? (_o(t),
          (c = r.fallback),
          (i = t.mode),
          (l = e.child),
          (u = l.sibling),
          (r = yi(l, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = l.subtreeFlags & 65011712),
          u === null ? ((c = Si(c, i, n, null)), (c.flags |= 2)) : (c = yi(u, c)),
          (c.return = t),
          (r.return = t),
          (r.sibling = c),
          (t.child = r),
          mc(null, r),
          (r = t.child),
          (c = e.child.memoizedState),
          c === null
            ? (c = Tc(n))
            : ((i = c.cachePool),
              i === null
                ? (i = ka())
                : ((l = ha._currentValue), (i = i.parent === l ? i : { parent: l, pool: l })),
              (c = { baseLanes: c.baseLanes | n, cachePool: i })),
          (r.memoizedState = c),
          (r.childLanes = Ec(e, s, n)),
          (t.memoizedState = wc),
          mc(e.child, r))
        : (mo(t),
          (n = e.child),
          (e = n.sibling),
          (n = yi(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((s = t.deletions), s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function Oc(e, t) {
      return ((t = kc({ mode: `visible`, children: t }, e.mode)), (t.return = e), (e.child = t));
    }
    function kc(e, t) {
      return ((e = _i(22, e, null, t)), (e.lanes = 0), e);
    }
    function Ac(e, t, n) {
      return (
        Ka(t, e.child, null, n),
        (e = Oc(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function jc(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), ia(e.return, t, n));
    }
    function Mc(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
            treeForkCount: a,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i),
          (o.treeForkCount = a));
    }
    function Nc(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = vo.current,
        s = (o & 2) != 0;
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        D(vo, o),
        lc(e, t, r, n),
        (r = M ? ji : 0),
        !s && e !== null && e.flags & 128)
      )
        a: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && jc(e, n, t);
          else if (e.tag === 19) jc(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break a;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break a;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (i) {
        case `forwards`:
          for (n = t.child, i = null; n !== null; )
            ((e = n.alternate), e !== null && yo(e) === null && (i = n), (n = n.sibling));
          ((n = i),
            n === null ? ((i = t.child), (t.child = null)) : ((i = n.sibling), (n.sibling = null)),
            Mc(t, !1, i, n, a, r));
          break;
        case `backwards`:
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null; ) {
            if (((e = i.alternate), e !== null && yo(e) === null)) {
              t.child = i;
              break;
            }
            ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
          }
          Mc(t, !0, n, null, a, r);
          break;
        case `together`:
          Mc(t, !1, null, null, void 0, r);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function Pc(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies), (Yl |= t.lanes), (n & t.childLanes) === 0)
      )
        if (e !== null) {
          if ((oa(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      if (e !== null && t.child !== e.child) throw Error(a(153));
      if (t.child !== null) {
        for (
          e = t.child, n = yi(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling), (n = n.sibling = yi(e, e.pendingProps)), (n.return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function Fc(e, t) {
      return (e.lanes & t) === 0 ? ((e = e.dependencies), !!(e !== null && sa(e))) : !0;
    }
    function Ic(e, t, n) {
      switch (t.tag) {
        case 3:
          (xe(t, t.stateNode.containerInfo), na(t, ha, e.memoizedState.cache), Xi());
          break;
        case 27:
        case 5:
          Ce(t);
          break;
        case 4:
          xe(t, t.stateNode.containerInfo);
          break;
        case 10:
          na(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), ho(t), null);
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null)
            return r.dehydrated === null
              ? (n & t.child.childLanes) === 0
                ? (mo(t), (e = Pc(e, t, n)), e === null ? null : e.sibling)
                : Dc(e, t, n)
              : (mo(t), (t.flags |= 128), null);
          mo(t);
          break;
        case 19:
          var i = (e.flags & 128) != 0;
          if (
            ((r = (n & t.childLanes) !== 0), (r ||= (oa(e, t, n, !1), (n & t.childLanes) !== 0)), i)
          ) {
            if (r) return Nc(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null && ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            D(vo, vo.current),
            r)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), pc(e, t, n, t.pendingProps));
        case 24:
          na(t, ha, e.memoizedState.cache);
      }
      return Pc(e, t, n);
    }
    function Lc(e, t, n) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps) cc = !0;
        else {
          if (!Fc(e, n) && !(t.flags & 128)) return ((cc = !1), Ic(e, t, n));
          cc = !!(e.flags & 131072);
        }
      else ((cc = !1), M && t.flags & 1048576 && Ri(t, ji, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (((e = Ia(t.elementType)), (t.type = e), typeof e == `function`))
              vi(e)
                ? ((r = Zs(e, r)), (t.tag = 1), (t = Sc(null, t, e, r, n)))
                : ((t.tag = 0), (t = bc(null, t, e, r, n)));
            else {
              if (e != null) {
                var i = e.$$typeof;
                if (i === te) {
                  ((t.tag = 11), (t = uc(null, t, e, r, n)));
                  break a;
                } else if (i === ie) {
                  ((t.tag = 14), (t = dc(null, t, e, r, n)));
                  break a;
                }
              }
              throw ((t = ue(e) || e), Error(a(306, t, ``)));
            }
          }
          return t;
        case 0:
          return bc(e, t, t.type, t.pendingProps, n);
        case 1:
          return ((r = t.type), (i = Zs(r, t.pendingProps)), Sc(e, t, r, i, n));
        case 3:
          a: {
            if ((xe(t, t.stateNode.containerInfo), e === null)) throw Error(a(387));
            r = t.pendingProps;
            var o = t.memoizedState;
            ((i = o.element), Xa(e, t), ro(t, r, null, n));
            var s = t.memoizedState;
            if (
              ((r = s.cache),
              na(t, ha, r),
              r !== o.cache && aa(t, [ha], n, !0),
              no(),
              (r = s.element),
              o.isDehydrated)
            )
              if (
                ((o = { element: r, isDehydrated: !1, cache: s.cache }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                t = Cc(e, t, r, n);
                break a;
              } else if (r !== i) {
                ((i = Di(Error(a(424)), t)), Qi(i), (t = Cc(e, t, r, n)));
                break a;
              } else {
                switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                  case 9:
                    e = e.body;
                    break;
                  default:
                    e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
                }
                for (
                  j = df(e.firstChild),
                    Hi = t,
                    M = !0,
                    Ui = null,
                    Wi = !0,
                    n = qa(t, null, r, n),
                    t.child = n;
                  n;
                )
                  ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
              }
            else {
              if ((Xi(), r === i)) {
                t = Pc(e, t, n);
                break a;
              }
              lc(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            yc(e, t),
            e === null
              ? (n = jf(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : M ||
                  ((n = t.type),
                  (e = t.pendingProps),
                  (r = Ud(ye.current).createElement(n)),
                  (r[vt] = t),
                  (r[O] = e),
                  Ld(r, n, e),
                  At(r),
                  (t.stateNode = r))
              : (t.memoizedState = jf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState)),
            null
          );
        case 27:
          return (
            Ce(t),
            e === null &&
              M &&
              ((r = t.stateNode = hf(t.type, t.pendingProps, ye.current)),
              (Hi = t),
              (Wi = !0),
              (i = j),
              ef(t.type) ? ((ff = i), (j = df(r.firstChild))) : (j = i)),
            lc(e, t, t.pendingProps.children, n),
            yc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              M &&
              ((i = r = j) &&
                ((r = af(r, t.type, t.pendingProps, Wi)),
                r === null
                  ? (i = !1)
                  : ((t.stateNode = r), (Hi = t), (j = df(r.firstChild)), (Wi = !1), (i = !0))),
              i || Ki(t)),
            Ce(t),
            (i = t.type),
            (o = t.pendingProps),
            (s = e === null ? null : e.memoizedProps),
            (r = o.children),
            Kd(i, o) ? (r = null) : s !== null && Kd(i, s) && (t.flags |= 32),
            t.memoizedState !== null && ((i = jo(e, t, Po, null, null, n)), ($f._currentValue = i)),
            yc(e, t),
            lc(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              M &&
              ((e = n = j) &&
                ((n = of(n, t.pendingProps, Wi)),
                n === null ? (e = !1) : ((t.stateNode = n), (Hi = t), (j = null), (e = !0))),
              e || Ki(t)),
            null
          );
        case 13:
          return Dc(e, t, n);
        case 4:
          return (
            xe(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = Ka(t, null, r, n)) : lc(e, t, r, n),
            t.child
          );
        case 11:
          return uc(e, t, t.type, t.pendingProps, n);
        case 7:
          return (lc(e, t, t.pendingProps, n), t.child);
        case 8:
          return (lc(e, t, t.pendingProps.children, n), t.child);
        case 12:
          return (lc(e, t, t.pendingProps.children, n), t.child);
        case 10:
          return ((r = t.pendingProps), na(t, t.type, r.value), lc(e, t, r.children, n), t.child);
        case 9:
          return (
            (i = t.type._context),
            (r = t.pendingProps.children),
            ca(t),
            (i = la(i)),
            (r = r(i)),
            (t.flags |= 1),
            lc(e, t, r, n),
            t.child
          );
        case 14:
          return dc(e, t, t.type, t.pendingProps, n);
        case 15:
          return fc(e, t, t.type, t.pendingProps, n);
        case 19:
          return Nc(e, t, n);
        case 31:
          return vc(e, t, n);
        case 22:
          return pc(e, t, n, t.pendingProps);
        case 24:
          return (
            ca(t),
            (r = la(ha)),
            e === null
              ? ((i = Da()),
                i === null &&
                  ((i = U),
                  (o = ga()),
                  (i.pooledCache = o),
                  o.refCount++,
                  o !== null && (i.pooledCacheLanes |= n),
                  (i = o)),
                (t.memoizedState = { parent: r, cache: i }),
                Ya(t),
                na(t, ha, i))
              : ((e.lanes & n) !== 0 && (Xa(e, t), ro(t, null, null, n), no()),
                (i = e.memoizedState),
                (o = t.memoizedState),
                i.parent === r
                  ? ((r = o.cache), na(t, ha, r), r !== i.cache && aa(t, [ha], n, !0))
                  : ((i = { parent: r, cache: r }),
                    (t.memoizedState = i),
                    t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i),
                    na(t, ha, r))),
            lc(e, t, t.pendingProps.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(a(156, t.tag));
    }
    function Rc(e) {
      e.flags |= 4;
    }
    function zc(e, t, n, r, i) {
      if (((t = (e.mode & 32) != 0) && (t = !1), t)) {
        if (((e.flags |= 16777216), (i & 335544128) === i))
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Ou()) e.flags |= 8192;
          else throw ((La = Na), ja);
      } else e.flags &= -16777217;
    }
    function Bc(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !$(t)))
        if (Ou()) e.flags |= 8192;
        else throw ((La = Na), ja);
    }
    function Vc(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 && ((t = e.tag === 22 ? 536870912 : ot()), (e.lanes |= t), ($l |= t)));
    }
    function Hc(e, t) {
      if (!M)
        switch (e.tailMode) {
          case `hidden`:
            t = e.tail;
            for (var n = null; t !== null; ) (t.alternate !== null && (n = t), (t = t.sibling));
            n === null ? (e.tail = null) : (n.sibling = null);
            break;
          case `collapsed`:
            n = e.tail;
            for (var r = null; n !== null; ) (n.alternate !== null && (r = n), (n = n.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
        }
    }
    function B(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null; )
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 65011712),
            (r |= i.flags & 65011712),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null; )
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function Uc(e, t, n) {
      var r = t.pendingProps;
      switch ((Bi(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (B(t), null);
        case 1:
          return (B(t), null);
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            ra(ha),
            Se(),
            n.pendingContext && ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (Yi(t)
                ? Rc(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), Zi())),
            B(t),
            null
          );
        case 26:
          var i = t.type,
            o = t.memoizedState;
          return (
            e === null
              ? (Rc(t), o === null ? (B(t), zc(t, i, null, r, n)) : (B(t), Bc(t, o)))
              : o
                ? o === e.memoizedState
                  ? (B(t), (t.flags &= -16777217))
                  : (Rc(t), B(t), Bc(t, o))
                : ((e = e.memoizedProps), e !== r && Rc(t), B(t), zc(t, i, e, r, n)),
            null
          );
        case 27:
          if ((we(t), (n = ye.current), (i = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && Rc(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(a(166));
              return (B(t), null);
            }
            ((e = _e.current), Yi(t) ? qi(t, e) : ((e = hf(i, r, n)), (t.stateNode = e), Rc(t)));
          }
          return (B(t), null);
        case 5:
          if ((we(t), (i = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && Rc(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(a(166));
              return (B(t), null);
            }
            if (((o = _e.current), Yi(t))) qi(t, o);
            else {
              var s = Ud(ye.current);
              switch (o) {
                case 1:
                  o = s.createElementNS(`http://www.w3.org/2000/svg`, i);
                  break;
                case 2:
                  o = s.createElementNS(`http://www.w3.org/1998/Math/MathML`, i);
                  break;
                default:
                  switch (i) {
                    case `svg`:
                      o = s.createElementNS(`http://www.w3.org/2000/svg`, i);
                      break;
                    case `math`:
                      o = s.createElementNS(`http://www.w3.org/1998/Math/MathML`, i);
                      break;
                    case `script`:
                      ((o = s.createElement(`div`)),
                        (o.innerHTML = `<script><\/script>`),
                        (o = o.removeChild(o.firstChild)));
                      break;
                    case `select`:
                      ((o =
                        typeof r.is == `string`
                          ? s.createElement(`select`, { is: r.is })
                          : s.createElement(`select`)),
                        r.multiple ? (o.multiple = !0) : r.size && (o.size = r.size));
                      break;
                    default:
                      o =
                        typeof r.is == `string`
                          ? s.createElement(i, { is: r.is })
                          : s.createElement(i);
                  }
              }
              ((o[vt] = t), (o[O] = r));
              a: for (s = t.child; s !== null; ) {
                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  ((s.child.return = s), (s = s.child));
                  continue;
                }
                if (s === t) break a;
                for (; s.sibling === null; ) {
                  if (s.return === null || s.return === t) break a;
                  s = s.return;
                }
                ((s.sibling.return = s.return), (s = s.sibling));
              }
              t.stateNode = o;
              a: switch ((Ld(o, i, r), i)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break a;
                case `img`:
                  r = !0;
                  break a;
                default:
                  r = !1;
              }
              r && Rc(t);
            }
          }
          return (
            B(t),
            zc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && Rc(t);
          else {
            if (typeof r != `string` && t.stateNode === null) throw Error(a(166));
            if (((e = ye.current), Yi(t))) {
              if (((e = t.stateNode), (n = t.memoizedProps), (r = null), (i = Hi), i !== null))
                switch (i.tag) {
                  case 27:
                  case 5:
                    r = i.memoizedProps;
                }
              ((e[vt] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  Fd(e.nodeValue, n)
                )),
                e || Ki(t, !0));
            } else ((e = Ud(e).createTextNode(r)), (e[vt] = t), (t.stateNode = e));
          }
          return (B(t), null);
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = Yi(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(a(318));
                if (((e = t.memoizedState), (e = e === null ? null : e.dehydrated), !e))
                  throw Error(a(557));
                e[vt] = t;
              } else (Xi(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4));
              (B(t), (e = !1));
            } else
              ((n = Zi()),
                e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n),
                (e = !0));
            if (!e) return t.flags & 256 ? (N(t), t) : (N(t), null);
            if (t.flags & 128) throw Error(a(558));
          }
          return (B(t), null);
        case 13:
          if (
            ((r = t.memoizedState),
            e === null || (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((i = Yi(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!i) throw Error(a(318));
                if (((i = t.memoizedState), (i = i === null ? null : i.dehydrated), !i))
                  throw Error(a(317));
                i[vt] = t;
              } else (Xi(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4));
              (B(t), (i = !1));
            } else
              ((i = Zi()),
                e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i),
                (i = !0));
            if (!i) return t.flags & 256 ? (N(t), t) : (N(t), null);
          }
          return (
            N(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (i = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (i = r.alternate.memoizedState.cachePool.pool),
                  (o = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (o = r.memoizedState.cachePool.pool),
                  o !== i && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                Vc(t, t.updateQueue),
                B(t),
                null)
          );
        case 4:
          return (Se(), e === null && Td(t.stateNode.containerInfo), B(t), null);
        case 10:
          return (ra(t.type), B(t), null);
        case 19:
          if ((ge(vo), (r = t.memoizedState), r === null)) return (B(t), null);
          if (((i = (t.flags & 128) != 0), (o = r.rendering), o === null))
            if (i) Hc(r, !1);
            else {
              if (q !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null; ) {
                  if (((o = yo(e)), o !== null)) {
                    for (
                      t.flags |= 128,
                        Hc(r, !1),
                        e = o.updateQueue,
                        t.updateQueue = e,
                        Vc(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;
                    )
                      (bi(n, e), (n = n.sibling));
                    return (D(vo, (vo.current & 1) | 2), M && Li(t, r.treeForkCount), t.child);
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                Le() > au &&
                ((t.flags |= 128), (i = !0), Hc(r, !1), (t.lanes = 4194304));
            }
          else {
            if (!i)
              if (((e = yo(o)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (i = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  Vc(t, e),
                  Hc(r, !0),
                  r.tail === null && r.tailMode === `hidden` && !o.alternate && !M)
                )
                  return (B(t), null);
              } else
                2 * Le() - r.renderingStartTime > au &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (i = !0), Hc(r, !1), (t.lanes = 4194304));
            r.isBackwards
              ? ((o.sibling = t.child), (t.child = o))
              : ((e = r.last), e === null ? (t.child = o) : (e.sibling = o), (r.last = o));
          }
          return r.tail === null
            ? (B(t), null)
            : ((e = r.tail),
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = Le()),
              (e.sibling = null),
              (n = vo.current),
              D(vo, i ? (n & 1) | 2 : n & 1),
              M && Li(t, r.treeForkCount),
              e);
        case 22:
        case 23:
          return (
            N(t),
            uo(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 && !(t.flags & 128) && (B(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : B(t),
            (n = t.updateQueue),
            n !== null && Vc(t, n.retryQueue),
            (n = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            e !== null && ge(Ea),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            ra(ha),
            B(t),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(a(156, t.tag));
    }
    function Wc(e, t) {
      switch ((Bi(t), t.tag)) {
        case 1:
          return ((e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null);
        case 3:
          return (
            ra(ha),
            Se(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return (we(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((N(t), t.alternate === null)) throw Error(a(340));
            Xi();
          }
          return ((e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null);
        case 13:
          if ((N(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
            if (t.alternate === null) throw Error(a(340));
            Xi();
          }
          return ((e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null);
        case 19:
          return (ge(vo), null);
        case 4:
          return (Se(), null);
        case 10:
          return (ra(t.type), null);
        case 22:
        case 23:
          return (
            N(t),
            uo(),
            e !== null && ge(Ea),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return (ra(ha), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Gc(e, t) {
      switch ((Bi(t), t.tag)) {
        case 3:
          (ra(ha), Se());
          break;
        case 26:
        case 27:
        case 5:
          we(t);
          break;
        case 4:
          Se();
          break;
        case 31:
          t.memoizedState !== null && N(t);
          break;
        case 13:
          N(t);
          break;
        case 19:
          ge(vo);
          break;
        case 10:
          ra(t.type);
          break;
        case 22:
        case 23:
          (N(t), uo(), e !== null && ge(Ea));
          break;
        case 24:
          ra(ha);
      }
    }
    function Kc(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              ((r = a()), (o.destroy = r));
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        Y(t, t.return, e);
      }
    }
    function qc(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                ((o.destroy = void 0), (i = t));
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  Y(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        Y(t, t.return, e);
      }
    }
    function Jc(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          ao(t, n);
        } catch (t) {
          Y(e, e.return, t);
        }
      }
    }
    function Yc(e, t, n) {
      ((n.props = Zs(e.type, e.memoizedProps)), (n.state = e.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (n) {
        Y(e, t, n);
      }
    }
    function Xc(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (n) {
        Y(e, t, n);
      }
    }
    function Zc(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null)
        if (typeof r == `function`)
          try {
            r();
          } catch (n) {
            Y(e, t, n);
          } finally {
            ((e.refCleanup = null), (e = e.alternate), e != null && (e.refCleanup = null));
          }
        else if (typeof n == `function`)
          try {
            n(null);
          } catch (n) {
            Y(e, t, n);
          }
        else n.current = null;
    }
    function Qc(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        a: switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break a;
          case `img`:
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        Y(e, e.return, t);
      }
    }
    function $c(e, t, n) {
      try {
        var r = e.stateNode;
        (Rd(r, e.type, n, t), (r[O] = t));
      } catch (t) {
        Y(e, e.return, t);
      }
    }
    function el(e) {
      return (
        e.tag === 5 || e.tag === 3 || e.tag === 26 || (e.tag === 27 && ef(e.type)) || e.tag === 4
      );
    }
    function tl(e) {
      a: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || el(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if ((e.tag === 27 && ef(e.type)) || e.flags & 2 || e.child === null || e.tag === 4)
            continue a;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function nl(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode),
          t
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === `HTML`
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(e, t)
            : ((t = n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n),
              t.appendChild(e),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = dn)));
      else if (
        r !== 4 &&
        (r === 27 && ef(e.type) && ((n = e.stateNode), (t = null)), (e = e.child), e !== null)
      )
        for (nl(e, t, n), e = e.sibling; e !== null; ) (nl(e, t, n), (e = e.sibling));
    }
    function rl(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6) ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
      else if (r !== 4 && (r === 27 && ef(e.type) && (n = e.stateNode), (e = e.child), e !== null))
        for (rl(e, t, n), e = e.sibling; e !== null; ) (rl(e, t, n), (e = e.sibling));
    }
    function il(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length; ) t.removeAttributeNode(i[0]);
        (Ld(t, r, n), (t[vt] = e), (t[O] = n));
      } catch (t) {
        Y(e, e.return, t);
      }
    }
    var al = !1,
      ol = !1,
      sl = !1,
      cl = typeof WeakSet == `function` ? WeakSet : Set,
      ll = null;
    function ul(e, t) {
      if (((e = e.containerInfo), (Vd = cp), (e = Ir(e)), Lr(e))) {
        if (`selectionStart` in e) var n = { start: e.selectionStart, end: e.selectionEnd };
        else
          a: {
            n = ((n = e.ownerDocument) && n.defaultView) || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
              n = r.anchorNode;
              var i = r.anchorOffset,
                o = r.focusNode;
              r = r.focusOffset;
              try {
                (n.nodeType, o.nodeType);
              } catch {
                n = null;
                break a;
              }
              var s = 0,
                c = -1,
                l = -1,
                u = 0,
                d = 0,
                f = e,
                p = null;
              b: for (;;) {
                for (
                  var m;
                  f !== n || (i !== 0 && f.nodeType !== 3) || (c = s + i),
                    f !== o || (r !== 0 && f.nodeType !== 3) || (l = s + r),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (m = f.firstChild) !== null;
                )
                  ((p = f), (f = m));
                for (;;) {
                  if (f === e) break b;
                  if (
                    (p === n && ++u === i && (c = s),
                    p === o && ++d === r && (l = s),
                    (m = f.nextSibling) !== null)
                  )
                    break;
                  ((f = p), (p = f.parentNode));
                }
                f = m;
              }
              n = c === -1 || l === -1 ? null : { start: c, end: l };
            } else n = null;
          }
        n ||= { start: 0, end: 0 };
      } else n = null;
      for (Hd = { focusedElem: e, selectionRange: n }, cp = !1, ll = t; ll !== null; )
        if (((t = ll), (e = t.child), t.subtreeFlags & 1028 && e !== null))
          ((e.return = t), (ll = e));
        else
          for (; ll !== null; ) {
            switch (((t = ll), (o = t.alternate), (e = t.flags), t.tag)) {
              case 0:
                if (e & 4 && ((e = t.updateQueue), (e = e === null ? null : e.events), e !== null))
                  for (n = 0; n < e.length; n++) ((i = e[n]), (i.ref.impl = i.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if (e & 1024 && o !== null) {
                  ((e = void 0),
                    (n = t),
                    (i = o.memoizedProps),
                    (o = o.memoizedState),
                    (r = n.stateNode));
                  try {
                    var h = Zs(n.type, i);
                    ((e = r.getSnapshotBeforeUpdate(h, o)),
                      (r.__reactInternalSnapshotBeforeUpdate = e));
                  } catch (e) {
                    Y(n, n.return, e);
                  }
                }
                break;
              case 3:
                if (e & 1024) {
                  if (((e = t.stateNode.containerInfo), (n = e.nodeType), n === 9)) rf(e);
                  else if (n === 1)
                    switch (e.nodeName) {
                      case `HEAD`:
                      case `HTML`:
                      case `BODY`:
                        rf(e);
                        break;
                      default:
                        e.textContent = ``;
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if (e & 1024) throw Error(a(163));
            }
            if (((e = t.sibling), e !== null)) {
              ((e.return = t.return), (ll = e));
              break;
            }
            ll = t.return;
          }
    }
    function dl(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (El(e, n), r & 4 && Kc(5, n));
          break;
        case 1:
          if ((El(e, n), r & 4))
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                Y(n, n.return, e);
              }
            else {
              var i = Zs(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
              } catch (e) {
                Y(n, n.return, e);
              }
            }
          (r & 64 && Jc(n), r & 512 && Xc(n, n.return));
          break;
        case 3:
          if ((El(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
            if (((t = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  t = n.child.stateNode;
                  break;
                case 1:
                  t = n.child.stateNode;
              }
            try {
              ao(e, t);
            } catch (e) {
              Y(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && il(n);
        case 26:
        case 5:
          (El(e, n), t === null && r & 4 && Qc(n), r & 512 && Xc(n, n.return));
          break;
        case 12:
          El(e, n);
          break;
        case 31:
          (El(e, n), r & 4 && _l(e, n));
          break;
        case 13:
          (El(e, n),
            r & 4 && vl(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated), e !== null && ((n = Zu.bind(null, n)), uf(e, n)))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || al), !r)) {
            ((t = (t !== null && t.memoizedState !== null) || ol), (i = al));
            var a = ol;
            ((al = r),
              (ol = t) && !a ? Ol(e, n, (n.subtreeFlags & 8772) != 0) : El(e, n),
              (al = i),
              (ol = a));
          }
          break;
        case 30:
          break;
        default:
          El(e, n);
      }
    }
    function fl(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), fl(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && Tt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var pl = null,
      ml = !1;
    function hl(e, t, n) {
      for (n = n.child; n !== null; ) (gl(e, t, n), (n = n.sibling));
    }
    function gl(e, t, n) {
      if (qe && typeof qe.onCommitFiberUnmount == `function`)
        try {
          qe.onCommitFiberUnmount(Ke, n);
        } catch {}
      switch (n.tag) {
        case 26:
          (ol || Zc(n, t),
            hl(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode && ((n = n.stateNode), n.parentNode.removeChild(n)));
          break;
        case 27:
          ol || Zc(n, t);
          var r = pl,
            i = ml;
          (ef(n.type) && ((pl = n.stateNode), (ml = !1)),
            hl(e, t, n),
            gf(n.stateNode),
            (pl = r),
            (ml = i));
          break;
        case 5:
          ol || Zc(n, t);
        case 6:
          if (((r = pl), (i = ml), (pl = null), hl(e, t, n), (pl = r), (ml = i), pl !== null))
            if (ml)
              try {
                (pl.nodeType === 9
                  ? pl.body
                  : pl.nodeName === `HTML`
                    ? pl.ownerDocument.body
                    : pl
                ).removeChild(n.stateNode);
              } catch (e) {
                Y(n, t, e);
              }
            else
              try {
                pl.removeChild(n.stateNode);
              } catch (e) {
                Y(n, t, e);
              }
          break;
        case 18:
          pl !== null &&
            (ml
              ? ((e = pl),
                tf(
                  e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e,
                  n.stateNode,
                ),
                Pp(e))
              : tf(pl, n.stateNode));
          break;
        case 4:
          ((r = pl),
            (i = ml),
            (pl = n.stateNode.containerInfo),
            (ml = !0),
            hl(e, t, n),
            (pl = r),
            (ml = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (qc(2, n, t), ol || qc(4, n, t), hl(e, t, n));
          break;
        case 1:
          (ol ||
            (Zc(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && Yc(n, t, r)),
            hl(e, t, n));
          break;
        case 21:
          hl(e, t, n);
          break;
        case 22:
          ((ol = (r = ol) || n.memoizedState !== null), hl(e, t, n), (ol = r));
          break;
        default:
          hl(e, t, n);
      }
    }
    function _l(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Pp(e);
        } catch (e) {
          Y(t, t.return, e);
        }
      }
    }
    function vl(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null && ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Pp(e);
        } catch (e) {
          Y(t, t.return, e);
        }
    }
    function yl(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new cl()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new cl()),
            t
          );
        default:
          throw Error(a(435, e.tag));
      }
    }
    function bl(e, t) {
      var n = yl(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = Qu.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function xl(e, t) {
      var n = t.deletions;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            o = e,
            s = t,
            c = s;
          a: for (; c !== null; ) {
            switch (c.tag) {
              case 27:
                if (ef(c.type)) {
                  ((pl = c.stateNode), (ml = !1));
                  break a;
                }
                break;
              case 5:
                ((pl = c.stateNode), (ml = !1));
                break a;
              case 3:
              case 4:
                ((pl = c.stateNode.containerInfo), (ml = !0));
                break a;
            }
            c = c.return;
          }
          if (pl === null) throw Error(a(160));
          (gl(o, s, i),
            (pl = null),
            (ml = !1),
            (o = i.alternate),
            o !== null && (o.return = null),
            (i.return = null));
        }
      if (t.subtreeFlags & 13886) for (t = t.child; t !== null; ) (Cl(t, e), (t = t.sibling));
    }
    var Sl = null;
    function Cl(e, t) {
      var n = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (xl(t, e), wl(e), r & 4 && (qc(3, e, e.return), Kc(3, e), qc(5, e, e.return)));
          break;
        case 1:
          (xl(t, e),
            wl(e),
            r & 512 && (ol || n === null || Zc(n, n.return)),
            r & 64 &&
              al &&
              ((e = e.updateQueue),
              e !== null &&
                ((r = e.callbacks),
                r !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? r : n.concat(r))))));
          break;
        case 26:
          var i = Sl;
          if ((xl(t, e), wl(e), r & 512 && (ol || n === null || Zc(n, n.return)), r & 4)) {
            var o = n === null ? null : n.memoizedState;
            if (((r = e.memoizedState), n === null))
              if (r === null)
                if (e.stateNode === null) {
                  a: {
                    ((r = e.type), (n = e.memoizedProps), (i = i.ownerDocument || i));
                    b: switch (r) {
                      case `title`:
                        ((o = i.getElementsByTagName(`title`)[0]),
                          (!o ||
                            o[wt] ||
                            o[vt] ||
                            o.namespaceURI === `http://www.w3.org/2000/svg` ||
                            o.hasAttribute(`itemprop`)) &&
                            ((o = i.createElement(r)),
                            i.head.insertBefore(o, i.querySelector(`head > title`))),
                          Ld(o, r, n),
                          (o[vt] = e),
                          At(o),
                          (r = o));
                        break a;
                      case `link`:
                        var s = Uf(`link`, `href`, i).get(r + (n.href || ``));
                        if (s) {
                          for (var c = 0; c < s.length; c++)
                            if (
                              ((o = s[c]),
                              o.getAttribute(`href`) ===
                                (n.href == null || n.href === `` ? null : n.href) &&
                                o.getAttribute(`rel`) === (n.rel == null ? null : n.rel) &&
                                o.getAttribute(`title`) === (n.title == null ? null : n.title) &&
                                o.getAttribute(`crossorigin`) ===
                                  (n.crossOrigin == null ? null : n.crossOrigin))
                            ) {
                              s.splice(c, 1);
                              break b;
                            }
                        }
                        ((o = i.createElement(r)), Ld(o, r, n), i.head.appendChild(o));
                        break;
                      case `meta`:
                        if ((s = Uf(`meta`, `content`, i).get(r + (n.content || ``)))) {
                          for (c = 0; c < s.length; c++)
                            if (
                              ((o = s[c]),
                              o.getAttribute(`content`) ===
                                (n.content == null ? null : `` + n.content) &&
                                o.getAttribute(`name`) === (n.name == null ? null : n.name) &&
                                o.getAttribute(`property`) ===
                                  (n.property == null ? null : n.property) &&
                                o.getAttribute(`http-equiv`) ===
                                  (n.httpEquiv == null ? null : n.httpEquiv) &&
                                o.getAttribute(`charset`) ===
                                  (n.charSet == null ? null : n.charSet))
                            ) {
                              s.splice(c, 1);
                              break b;
                            }
                        }
                        ((o = i.createElement(r)), Ld(o, r, n), i.head.appendChild(o));
                        break;
                      default:
                        throw Error(a(468, r));
                    }
                    ((o[vt] = e), At(o), (r = o));
                  }
                  e.stateNode = r;
                } else Wf(i, e.type, e.stateNode);
              else e.stateNode = Rf(i, r, e.memoizedProps);
            else
              o === r
                ? r === null && e.stateNode !== null && $c(e, e.memoizedProps, n.memoizedProps)
                : (o === null
                    ? n.stateNode !== null && ((n = n.stateNode), n.parentNode.removeChild(n))
                    : o.count--,
                  r === null ? Wf(i, e.type, e.stateNode) : Rf(i, r, e.memoizedProps));
          }
          break;
        case 27:
          (xl(t, e),
            wl(e),
            r & 512 && (ol || n === null || Zc(n, n.return)),
            n !== null && r & 4 && $c(e, e.memoizedProps, n.memoizedProps));
          break;
        case 5:
          if ((xl(t, e), wl(e), r & 512 && (ol || n === null || Zc(n, n.return)), e.flags & 32)) {
            i = e.stateNode;
            try {
              nn(i, ``);
            } catch (t) {
              Y(e, e.return, t);
            }
          }
          (r & 4 &&
            e.stateNode != null &&
            ((i = e.memoizedProps), $c(e, i, n === null ? i : n.memoizedProps)),
            r & 1024 && (sl = !0));
          break;
        case 6:
          if ((xl(t, e), wl(e), r & 4)) {
            if (e.stateNode === null) throw Error(a(162));
            ((r = e.memoizedProps), (n = e.stateNode));
            try {
              n.nodeValue = r;
            } catch (t) {
              Y(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((Hf = null),
            (i = Sl),
            (Sl = yf(t.containerInfo)),
            xl(t, e),
            (Sl = i),
            wl(e),
            r & 4 && n !== null && n.memoizedState.isDehydrated)
          )
            try {
              Pp(t.containerInfo);
            } catch (t) {
              Y(e, e.return, t);
            }
          sl && ((sl = !1), Tl(e));
          break;
        case 4:
          ((r = Sl), (Sl = yf(e.stateNode.containerInfo)), xl(t, e), wl(e), (Sl = r));
          break;
        case 12:
          (xl(t, e), wl(e));
          break;
        case 31:
          (xl(t, e),
            wl(e),
            r & 4 && ((r = e.updateQueue), r !== null && ((e.updateQueue = null), bl(e, r))));
          break;
        case 13:
          (xl(t, e),
            wl(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) != (n !== null && n.memoizedState !== null) &&
              (ru = Le()),
            r & 4 && ((r = e.updateQueue), r !== null && ((e.updateQueue = null), bl(e, r))));
          break;
        case 22:
          i = e.memoizedState !== null;
          var l = n !== null && n.memoizedState !== null,
            u = al,
            d = ol;
          if (((al = u || i), (ol = d || l), xl(t, e), (ol = d), (al = u), wl(e), r & 8192))
            a: for (
              t = e.stateNode,
                t._visibility = i ? t._visibility & -2 : t._visibility | 1,
                i && (n === null || l || al || ol || Dl(e)),
                n = null,
                t = e;
              ;
            ) {
              if (t.tag === 5 || t.tag === 26) {
                if (n === null) {
                  l = n = t;
                  try {
                    if (((o = l.stateNode), i))
                      ((s = o.style),
                        typeof s.setProperty == `function`
                          ? s.setProperty(`display`, `none`, `important`)
                          : (s.display = `none`));
                    else {
                      c = l.stateNode;
                      var f = l.memoizedProps.style,
                        p = f != null && f.hasOwnProperty(`display`) ? f.display : null;
                      c.style.display = p == null || typeof p == `boolean` ? `` : (`` + p).trim();
                    }
                  } catch (e) {
                    Y(l, l.return, e);
                  }
                }
              } else if (t.tag === 6) {
                if (n === null) {
                  l = t;
                  try {
                    l.stateNode.nodeValue = i ? `` : l.memoizedProps;
                  } catch (e) {
                    Y(l, l.return, e);
                  }
                }
              } else if (t.tag === 18) {
                if (n === null) {
                  l = t;
                  try {
                    var m = l.stateNode;
                    i ? nf(m, !0) : nf(l.stateNode, !1);
                  } catch (e) {
                    Y(l, l.return, e);
                  }
                }
              } else if (
                ((t.tag !== 22 && t.tag !== 23) || t.memoizedState === null || t === e) &&
                t.child !== null
              ) {
                ((t.child.return = t), (t = t.child));
                continue;
              }
              if (t === e) break a;
              for (; t.sibling === null; ) {
                if (t.return === null || t.return === e) break a;
                (n === t && (n = null), (t = t.return));
              }
              (n === t && (n = null), (t.sibling.return = t.return), (t = t.sibling));
            }
          r & 4 &&
            ((r = e.updateQueue),
            r !== null && ((n = r.retryQueue), n !== null && ((r.retryQueue = null), bl(e, n))));
          break;
        case 19:
          (xl(t, e),
            wl(e),
            r & 4 && ((r = e.updateQueue), r !== null && ((e.updateQueue = null), bl(e, r))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (xl(t, e), wl(e));
      }
    }
    function wl(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null; ) {
            if (el(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          if (n == null) throw Error(a(160));
          switch (n.tag) {
            case 27:
              var i = n.stateNode;
              rl(e, tl(e), i);
              break;
            case 5:
              var o = n.stateNode;
              (n.flags & 32 && (nn(o, ``), (n.flags &= -33)), rl(e, tl(e), o));
              break;
            case 3:
            case 4:
              var s = n.stateNode.containerInfo;
              nl(e, tl(e), s);
              break;
            default:
              throw Error(a(161));
          }
        } catch (t) {
          Y(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Tl(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          (Tl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), (e = e.sibling));
        }
    }
    function El(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; ) (dl(e, t.alternate, t), (t = t.sibling));
    }
    function Dl(e) {
      for (e = e.child; e !== null; ) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (qc(4, t, t.return), Dl(t));
            break;
          case 1:
            Zc(t, t.return);
            var n = t.stateNode;
            (typeof n.componentWillUnmount == `function` && Yc(t, t.return, n), Dl(t));
            break;
          case 27:
            gf(t.stateNode);
          case 26:
          case 5:
            (Zc(t, t.return), Dl(t));
            break;
          case 22:
            t.memoizedState === null && Dl(t);
            break;
          case 30:
            Dl(t);
            break;
          default:
            Dl(t);
        }
        e = e.sibling;
      }
    }
    function Ol(e, t, n) {
      for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null; ) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            (Ol(i, a, n), Kc(4, a));
            break;
          case 1:
            if ((Ol(i, a, n), (r = a), (i = r.stateNode), typeof i.componentDidMount == `function`))
              try {
                i.componentDidMount();
              } catch (e) {
                Y(r, r.return, e);
              }
            if (((r = a), (i = r.updateQueue), i !== null)) {
              var s = r.stateNode;
              try {
                var c = i.shared.hiddenCallbacks;
                if (c !== null)
                  for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) io(c[i], s);
              } catch (e) {
                Y(r, r.return, e);
              }
            }
            (n && o & 64 && Jc(a), Xc(a, a.return));
            break;
          case 27:
            il(a);
          case 26:
          case 5:
            (Ol(i, a, n), n && r === null && o & 4 && Qc(a), Xc(a, a.return));
            break;
          case 12:
            Ol(i, a, n);
            break;
          case 31:
            (Ol(i, a, n), n && o & 4 && _l(i, a));
            break;
          case 13:
            (Ol(i, a, n), n && o & 4 && vl(i, a));
            break;
          case 22:
            (a.memoizedState === null && Ol(i, a, n), Xc(a, a.return));
            break;
          case 30:
            break;
          default:
            Ol(i, a, n);
        }
        t = t.sibling;
      }
    }
    function kl(e, t) {
      var n = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && _a(n)));
    }
    function Al(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && _a(e)));
    }
    function jl(e, t, n, r) {
      if (t.subtreeFlags & 10256) for (t = t.child; t !== null; ) (Ml(e, t, n, r), (t = t.sibling));
    }
    function Ml(e, t, n, r) {
      var i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (jl(e, t, n, r), i & 2048 && Kc(9, t));
          break;
        case 1:
          jl(e, t, n, r);
          break;
        case 3:
          (jl(e, t, n, r),
            i & 2048 &&
              ((e = null),
              t.alternate !== null && (e = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== e && (t.refCount++, e != null && _a(e))));
          break;
        case 12:
          if (i & 2048) {
            (jl(e, t, n, r), (e = t.stateNode));
            try {
              var a = t.memoizedProps,
                o = a.id,
                s = a.onPostCommit;
              typeof s == `function` &&
                s(o, t.alternate === null ? `mount` : `update`, e.passiveEffectDuration, -0);
            } catch (e) {
              Y(t, t.return, e);
            }
          } else jl(e, t, n, r);
          break;
        case 31:
          jl(e, t, n, r);
          break;
        case 13:
          jl(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          ((a = t.stateNode),
            (o = t.alternate),
            t.memoizedState === null
              ? a._visibility & 2
                ? jl(e, t, n, r)
                : ((a._visibility |= 2), Nl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1))
              : a._visibility & 2
                ? jl(e, t, n, r)
                : Pl(e, t),
            i & 2048 && kl(o, t));
          break;
        case 24:
          (jl(e, t, n, r), i & 2048 && Al(t.alternate, t));
          break;
        default:
          jl(e, t, n, r);
      }
    }
    function Nl(e, t, n, r, i) {
      for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null; ) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            (Nl(a, o, s, c, i), Kc(8, o));
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            (o.memoizedState === null
              ? ((u._visibility |= 2), Nl(a, o, s, c, i))
              : u._visibility & 2
                ? Nl(a, o, s, c, i)
                : Pl(a, o),
              i && l & 2048 && kl(o.alternate, o));
            break;
          case 24:
            (Nl(a, o, s, c, i), i && l & 2048 && Al(o.alternate, o));
            break;
          default:
            Nl(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function Pl(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var n = e,
            r = t,
            i = r.flags;
          switch (r.tag) {
            case 22:
              (Pl(n, r), i & 2048 && kl(r.alternate, r));
              break;
            case 24:
              (Pl(n, r), i & 2048 && Al(r.alternate, r));
              break;
            default:
              Pl(n, r);
          }
          t = t.sibling;
        }
    }
    var V = 8192;
    function Fl(e, t, n) {
      if (e.subtreeFlags & V) for (e = e.child; e !== null; ) (Il(e, t, n), (e = e.sibling));
    }
    function Il(e, t, n) {
      switch (e.tag) {
        case 26:
          (Fl(e, t, n),
            e.flags & V && e.memoizedState !== null && Kf(n, Sl, e.memoizedState, e.memoizedProps));
          break;
        case 5:
          Fl(e, t, n);
          break;
        case 3:
        case 4:
          var r = Sl;
          ((Sl = yf(e.stateNode.containerInfo)), Fl(e, t, n), (Sl = r));
          break;
        case 22:
          e.memoizedState === null &&
            ((r = e.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = V), (V = 16777216), Fl(e, t, n), (V = r))
              : Fl(e, t, n));
          break;
        default:
          Fl(e, t, n);
      }
    }
    function Ll(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function Rl(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((ll = r), Vl(r, e));
          }
        Ll(e);
      }
      if (e.subtreeFlags & 10256) for (e = e.child; e !== null; ) (zl(e), (e = e.sibling));
    }
    function zl(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Rl(e), e.flags & 2048 && qc(9, e, e.return));
          break;
        case 3:
          Rl(e);
          break;
        case 12:
          Rl(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Bl(e))
            : Rl(e);
          break;
        default:
          Rl(e);
      }
    }
    function Bl(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((ll = r), Vl(r, e));
          }
        Ll(e);
      }
      for (e = e.child; e !== null; ) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (qc(8, t, t.return), Bl(t));
            break;
          case 22:
            ((n = t.stateNode), n._visibility & 2 && ((n._visibility &= -3), Bl(t)));
            break;
          default:
            Bl(t);
        }
        e = e.sibling;
      }
    }
    function Vl(e, t) {
      for (; ll !== null; ) {
        var n = ll;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            qc(8, n, t);
            break;
          case 23:
          case 22:
            if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            _a(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) ((r.return = n), (ll = r));
        else
          a: for (n = e; ll !== null; ) {
            r = ll;
            var i = r.sibling,
              a = r.return;
            if ((fl(r), r === n)) {
              ll = null;
              break a;
            }
            if (i !== null) {
              ((i.return = a), (ll = i));
              break a;
            }
            ll = a;
          }
      }
    }
    var Hl = {
        getCacheForType: function (e) {
          var t = la(ha),
            n = t.data.get(e);
          return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
        },
        cacheSignal: function () {
          return la(ha).controller.signal;
        },
      },
      Ul = typeof WeakMap == `function` ? WeakMap : Map,
      H = 0,
      U = null,
      W = null,
      G = 0,
      K = 0,
      Wl = null,
      Gl = !1,
      Kl = !1,
      ql = !1,
      Jl = 0,
      q = 0,
      Yl = 0,
      Xl = 0,
      Zl = 0,
      Ql = 0,
      $l = 0,
      eu = null,
      tu = null,
      nu = !1,
      ru = 0,
      iu = 0,
      au = 1 / 0,
      ou = null,
      su = null,
      cu = 0,
      lu = null,
      uu = null,
      du = 0,
      fu = 0,
      pu = null,
      mu = null,
      hu = 0,
      gu = null;
    function _u() {
      return H & 2 && G !== 0 ? G & -G : w.T === null ? ht() : md();
    }
    function vu() {
      if (Ql === 0)
        if (!(G & 536870912) || M) {
          var e = et;
          ((et <<= 1), !(et & 3932160) && (et = 262144), (Ql = e));
        } else Ql = 536870912;
      return ((e = fo.current), e !== null && (e.flags |= 32), Ql);
    }
    function yu(e, t, n) {
      (((e === U && (K === 2 || K === 9)) || e.cancelPendingCommit !== null) &&
        (Eu(e, 0), Cu(e, G, Ql, !1)),
        ct(e, n),
        (!(H & 2) || e !== U) &&
          (e === U && (!(H & 2) && (Xl |= n), q === 4 && Cu(e, G, Ql, !1)), od(e)));
    }
    function bu(e, t, n) {
      if (H & 6) throw Error(a(327));
      var r = (!n && (t & 127) == 0 && (t & e.expiredLanes) === 0) || it(e, t),
        i = r ? Pu(e, t) : Mu(e, t, !0),
        o = r;
      do {
        if (i === 0) {
          Kl && !r && Cu(e, t, 0, !1);
          break;
        } else {
          if (((n = e.current.alternate), o && !Su(n))) {
            ((i = Mu(e, t, !1)), (o = !1));
            continue;
          }
          if (i === 2) {
            if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
            else
              ((s = e.pendingLanes & -536870913),
                (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s));
            if (s !== 0) {
              t = s;
              a: {
                var c = e;
                i = eu;
                var l = c.current.memoizedState.isDehydrated;
                if ((l && (Eu(c, s).flags |= 256), (s = Mu(c, s, !1)), s !== 2)) {
                  if (ql && !l) {
                    ((c.errorRecoveryDisabledLanes |= o), (Xl |= o), (i = 4));
                    break a;
                  }
                  ((o = tu),
                    (tu = i),
                    o !== null && (tu === null ? (tu = o) : tu.push.apply(tu, o)));
                }
                i = s;
              }
              if (((o = !1), i !== 2)) continue;
            }
          }
          if (i === 1) {
            (Eu(e, 0), Cu(e, t, 0, !0));
            break;
          }
          a: {
            switch (((r = e), (o = i), o)) {
              case 0:
              case 1:
                throw Error(a(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                Cu(r, t, Ql, !Gl);
                break a;
              case 2:
                tu = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(a(329));
            }
            if ((t & 62914560) === t && ((i = ru + 300 - Le()), 10 < i)) {
              if ((Cu(r, t, Ql, !Gl), rt(r, 0, !0) !== 0)) break a;
              ((du = t),
                (r.timeoutHandle = Yd(
                  xu.bind(null, r, n, tu, ou, nu, t, Ql, Xl, $l, Gl, o, `Throttled`, -0, 0),
                  i,
                )));
              break a;
            }
            xu(r, n, tu, ou, nu, t, Ql, Xl, $l, Gl, o, null, -0, 0);
          }
        }
        break;
      } while (1);
      od(e);
    }
    function xu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      if (((e.timeoutHandle = -1), (d = t.subtreeFlags), d & 8192 || (d & 16785408) == 16785408)) {
        ((d = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: dn,
        }),
          Il(t, a, d));
        var m = (a & 62914560) === a ? ru - Le() : (a & 4194048) === a ? iu - Le() : 0;
        if (((m = Jf(d, m)), m !== null)) {
          ((du = a),
            (e.cancelPendingCommit = m(Vu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p))),
            Cu(e, a, o, !l));
          return;
        }
      }
      Vu(e, t, a, n, r, i, o, s, c);
    }
    function Su(e) {
      for (var t = e; ; ) {
        var n = t.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          t.flags & 16384 &&
          ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              a = i.getSnapshot;
            i = i.value;
            try {
              if (!jr(a(), i)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null)) ((n.return = t), (t = n));
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function Cu(e, t, n, r) {
      ((t &= ~Zl),
        (t &= ~Xl),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes));
      for (var i = t; 0 < i; ) {
        var a = 31 - Ye(i),
          o = 1 << a;
        ((r[a] = -1), (i &= ~o));
      }
      n !== 0 && ut(e, n, t);
    }
    function wu() {
      return H & 6 ? !0 : (sd(0, !1), !1);
    }
    function Tu() {
      if (W !== null) {
        if (K === 0) var e = W.return;
        else ((e = W), (ta = ea = null), Lo(e), (Ba = null), (Va = 0), (e = W));
        for (; e !== null; ) (Gc(e.alternate, e), (e = e.return));
        W = null;
      }
    }
    function Eu(e, t) {
      var n = e.timeoutHandle;
      (n !== -1 && ((e.timeoutHandle = -1), Xd(n)),
        (n = e.cancelPendingCommit),
        n !== null && ((e.cancelPendingCommit = null), n()),
        (du = 0),
        Tu(),
        (U = e),
        (W = n = yi(e.current, null)),
        (G = t),
        (K = 0),
        (Wl = null),
        (Gl = !1),
        (Kl = it(e, t)),
        (ql = !1),
        ($l = Ql = Zl = Xl = Yl = q = 0),
        (tu = eu = null),
        (nu = !1),
        t & 8 && (t |= t & 32));
      var r = e.entangledLanes;
      if (r !== 0)
        for (e = e.entanglements, r &= t; 0 < r; ) {
          var i = 31 - Ye(r),
            a = 1 << i;
          ((t |= e[i]), (r &= ~a));
        }
      return ((Jl = t), li(), n);
    }
    function Du(e, t) {
      ((P = null),
        (w.H = Us),
        t === Aa || t === Ma
          ? ((t = Ra()), (K = 3))
          : t === ja
            ? ((t = Ra()), (K = 4))
            : (K = t === sc ? 8 : typeof t == `object` && t && typeof t.then == `function` ? 6 : 1),
        (Wl = t),
        W === null && ((q = 1), tc(e, Di(t, e.current))));
    }
    function Ou() {
      var e = fo.current;
      return e === null
        ? !0
        : (G & 4194048) === G
          ? po === null
          : (G & 62914560) === G || G & 536870912
            ? e === po
            : !1;
    }
    function ku() {
      var e = w.H;
      return ((w.H = Us), e === null ? Us : e);
    }
    function Au() {
      var e = w.A;
      return ((w.A = Hl), e);
    }
    function ju() {
      ((q = 4),
        Gl || ((G & 4194048) !== G && fo.current !== null) || (Kl = !0),
        (!(Yl & 134217727) && !(Xl & 134217727)) || U === null || Cu(U, G, Ql, !1));
    }
    function Mu(e, t, n) {
      var r = H;
      H |= 2;
      var i = ku(),
        a = Au();
      ((U !== e || G !== t) && ((ou = null), Eu(e, t)), (t = !1));
      var o = q;
      a: do
        try {
          if (K !== 0 && W !== null) {
            var s = W,
              c = Wl;
            switch (K) {
              case 8:
                (Tu(), (o = 6));
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                fo.current === null && (t = !0);
                var l = K;
                if (((K = 0), (Wl = null), Ru(e, s, c, l), n && Kl)) {
                  o = 0;
                  break a;
                }
                break;
              default:
                ((l = K), (K = 0), (Wl = null), Ru(e, s, c, l));
            }
          }
          (Nu(), (o = q));
          break;
        } catch (t) {
          Du(e, t);
        }
      while (1);
      return (
        t && e.shellSuspendCounter++,
        (ta = ea = null),
        (H = r),
        (w.H = i),
        (w.A = a),
        W === null && ((U = null), (G = 0), li()),
        o
      );
    }
    function Nu() {
      for (; W !== null; ) Iu(W);
    }
    function Pu(e, t) {
      var n = H;
      H |= 2;
      var r = ku(),
        i = Au();
      U !== e || G !== t ? ((ou = null), (au = Le() + 500), Eu(e, t)) : (Kl = it(e, t));
      a: do
        try {
          if (K !== 0 && W !== null) {
            t = W;
            var o = Wl;
            b: switch (K) {
              case 1:
                ((K = 0), (Wl = null), Ru(e, t, o, 1));
                break;
              case 2:
              case 9:
                if (Pa(o)) {
                  ((K = 0), (Wl = null), Lu(t));
                  break;
                }
                ((t = function () {
                  ((K !== 2 && K !== 9) || U !== e || (K = 7), od(e));
                }),
                  o.then(t, t));
                break a;
              case 3:
                K = 7;
                break a;
              case 4:
                K = 5;
                break a;
              case 7:
                Pa(o) ? ((K = 0), (Wl = null), Lu(t)) : ((K = 0), (Wl = null), Ru(e, t, o, 7));
                break;
              case 5:
                var s = null;
                switch (W.tag) {
                  case 26:
                    s = W.memoizedState;
                  case 5:
                  case 27:
                    var c = W;
                    if (s ? $(s) : c.stateNode.complete) {
                      ((K = 0), (Wl = null));
                      var l = c.sibling;
                      if (l !== null) W = l;
                      else {
                        var u = c.return;
                        u === null ? (W = null) : ((W = u), zu(u));
                      }
                      break b;
                    }
                }
                ((K = 0), (Wl = null), Ru(e, t, o, 5));
                break;
              case 6:
                ((K = 0), (Wl = null), Ru(e, t, o, 6));
                break;
              case 8:
                (Tu(), (q = 6));
                break a;
              default:
                throw Error(a(462));
            }
          }
          Fu();
          break;
        } catch (t) {
          Du(e, t);
        }
      while (1);
      return (
        (ta = ea = null),
        (w.H = r),
        (w.A = i),
        (H = n),
        W === null ? ((U = null), (G = 0), li(), q) : 0
      );
    }
    function Fu() {
      for (; W !== null && !Fe(); ) Iu(W);
    }
    function Iu(e) {
      var t = Lc(e.alternate, e, Jl);
      ((e.memoizedProps = e.pendingProps), t === null ? zu(e) : (W = t));
    }
    function Lu(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = xc(n, t, t.pendingProps, t.type, void 0, G);
          break;
        case 11:
          t = xc(n, t, t.pendingProps, t.type.render, t.ref, G);
          break;
        case 5:
          Lo(t);
        default:
          (Gc(n, t), (t = W = bi(t, Jl)), (t = Lc(n, t, Jl)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? zu(e) : (W = t));
    }
    function Ru(e, t, n, r) {
      ((ta = ea = null), Lo(t), (Ba = null), (Va = 0));
      var i = t.return;
      try {
        if (oc(e, i, t, n, G)) {
          ((q = 1), tc(e, Di(n, e.current)), (W = null));
          return;
        }
      } catch (t) {
        if (i !== null) throw ((W = i), t);
        ((q = 1), tc(e, Di(n, e.current)), (W = null));
        return;
      }
      t.flags & 32768
        ? (M || r === 1
            ? (e = !0)
            : Kl || G & 536870912
              ? (e = !1)
              : ((Gl = e = !0),
                (r === 2 || r === 9 || r === 3 || r === 6) &&
                  ((r = fo.current), r !== null && r.tag === 13 && (r.flags |= 16384))),
          Bu(t, e))
        : zu(t);
    }
    function zu(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          Bu(t, Gl);
          return;
        }
        e = t.return;
        var n = Uc(t.alternate, t, Jl);
        if (n !== null) {
          W = n;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          W = t;
          return;
        }
        W = t = e;
      } while (t !== null);
      q === 0 && (q = 5);
    }
    function Bu(e, t) {
      do {
        var n = Wc(e.alternate, e);
        if (n !== null) {
          ((n.flags &= 32767), (W = n));
          return;
        }
        if (
          ((n = e.return),
          n !== null && ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          W = e;
          return;
        }
        W = e = n;
      } while (e !== null);
      ((q = 6), (W = null));
    }
    function Vu(e, t, n, r, i, o, s, c, l) {
      e.cancelPendingCommit = null;
      do Gu();
      while (cu !== 0);
      if (H & 6) throw Error(a(327));
      if (t !== null) {
        if (t === e.current) throw Error(a(177));
        if (
          ((o = t.lanes | t.childLanes),
          (o |= ci),
          lt(e, n, o, s, c, l),
          e === U && ((W = U = null), (G = 0)),
          (uu = t),
          (lu = e),
          (du = n),
          (fu = o),
          (pu = i),
          (mu = r),
          t.subtreeFlags & 10256 || t.flags & 10256
            ? ((e.callbackNode = null),
              (e.callbackPriority = 0),
              $u(Ve, function () {
                return (Ku(), null);
              }))
            : ((e.callbackNode = null), (e.callbackPriority = 0)),
          (r = (t.flags & 13878) != 0),
          t.subtreeFlags & 13878 || r)
        ) {
          ((r = w.T), (w.T = null), (i = E.p), (E.p = 2), (s = H), (H |= 4));
          try {
            ul(e, t, n);
          } finally {
            ((H = s), (E.p = i), (w.T = r));
          }
        }
        ((cu = 1), Hu(), J(), Uu());
      }
    }
    function Hu() {
      if (cu === 1) {
        cu = 0;
        var e = lu,
          t = uu,
          n = (t.flags & 13878) != 0;
        if (t.subtreeFlags & 13878 || n) {
          ((n = w.T), (w.T = null));
          var r = E.p;
          E.p = 2;
          var i = H;
          H |= 4;
          try {
            Cl(t, e);
            var a = Hd,
              o = Ir(e.containerInfo),
              s = a.focusedElem,
              c = a.selectionRange;
            if (o !== s && s && s.ownerDocument && Fr(s.ownerDocument.documentElement, s)) {
              if (c !== null && Lr(s)) {
                var l = c.start,
                  u = c.end;
                if ((u === void 0 && (u = l), `selectionStart` in s))
                  ((s.selectionStart = l), (s.selectionEnd = Math.min(u, s.value.length)));
                else {
                  var d = s.ownerDocument || document,
                    f = (d && d.defaultView) || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && ((o = g), (g = h), (h = o));
                    var _ = Pr(s, h),
                      v = Pr(s, g);
                    if (
                      _ &&
                      v &&
                      (p.rangeCount !== 1 ||
                        p.anchorNode !== _.node ||
                        p.anchorOffset !== _.offset ||
                        p.focusNode !== v.node ||
                        p.focusOffset !== v.offset)
                    ) {
                      var y = d.createRange();
                      (y.setStart(_.node, _.offset),
                        p.removeAllRanges(),
                        h > g
                          ? (p.addRange(y), p.extend(v.node, v.offset))
                          : (y.setEnd(v.node, v.offset), p.addRange(y)));
                    }
                  }
                }
              }
              for (d = [], p = s; (p = p.parentNode); )
                p.nodeType === 1 && d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (typeof s.focus == `function` && s.focus(), s = 0; s < d.length; s++) {
                var b = d[s];
                ((b.element.scrollLeft = b.left), (b.element.scrollTop = b.top));
              }
            }
            ((cp = !!Vd), (Hd = Vd = null));
          } finally {
            ((H = i), (E.p = r), (w.T = n));
          }
        }
        ((e.current = t), (cu = 2));
      }
    }
    function J() {
      if (cu === 2) {
        cu = 0;
        var e = lu,
          t = uu,
          n = (t.flags & 8772) != 0;
        if (t.subtreeFlags & 8772 || n) {
          ((n = w.T), (w.T = null));
          var r = E.p;
          E.p = 2;
          var i = H;
          H |= 4;
          try {
            dl(e, t.alternate, t);
          } finally {
            ((H = i), (E.p = r), (w.T = n));
          }
        }
        cu = 3;
      }
    }
    function Uu() {
      if (cu === 4 || cu === 3) {
        ((cu = 0), Ie());
        var e = lu,
          t = uu,
          n = du,
          r = mu;
        t.subtreeFlags & 10256 || t.flags & 10256
          ? (cu = 5)
          : ((cu = 0), (uu = lu = null), Wu(e, e.pendingLanes));
        var i = e.pendingLanes;
        if (
          (i === 0 && (su = null),
          mt(n),
          (t = t.stateNode),
          qe && typeof qe.onCommitFiberRoot == `function`)
        )
          try {
            qe.onCommitFiberRoot(Ke, t, void 0, (t.current.flags & 128) == 128);
          } catch {}
        if (r !== null) {
          ((t = w.T), (i = E.p), (E.p = 2), (w.T = null));
          try {
            for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
              var s = r[o];
              a(s.value, { componentStack: s.stack });
            }
          } finally {
            ((w.T = t), (E.p = i));
          }
        }
        (du & 3 && Gu(),
          od(e),
          (i = e.pendingLanes),
          n & 261930 && i & 42 ? (e === gu ? hu++ : ((hu = 0), (gu = e))) : (hu = 0),
          sd(0, !1));
      }
    }
    function Wu(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), _a(t)));
    }
    function Gu() {
      return (Hu(), J(), Uu(), Ku());
    }
    function Ku() {
      if (cu !== 5) return !1;
      var e = lu,
        t = fu;
      fu = 0;
      var n = mt(du),
        r = w.T,
        i = E.p;
      try {
        ((E.p = 32 > n ? 32 : n), (w.T = null), (n = pu), (pu = null));
        var o = lu,
          s = du;
        if (((cu = 0), (uu = lu = null), (du = 0), H & 6)) throw Error(a(331));
        var c = H;
        if (
          ((H |= 4),
          zl(o.current),
          Ml(o, o.current, s, n),
          (H = c),
          sd(0, !1),
          qe && typeof qe.onPostCommitFiberRoot == `function`)
        )
          try {
            qe.onPostCommitFiberRoot(Ke, o);
          } catch {}
        return !0;
      } finally {
        ((E.p = i), (w.T = r), Wu(e, t));
      }
    }
    function qu(e, t, n) {
      ((t = Di(n, t)),
        (t = rc(e.stateNode, t, 2)),
        (e = Qa(e, t, 2)),
        e !== null && (ct(e, 2), od(e)));
    }
    function Y(e, t, n) {
      if (e.tag === 3) qu(e, e, n);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            qu(t, e, n);
            break;
          } else if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == `function` ||
              (typeof r.componentDidCatch == `function` && (su === null || !su.has(r)))
            ) {
              ((e = Di(n, e)),
                (n = ic(2)),
                (r = Qa(t, n, 2)),
                r !== null && (ac(n, r, t, e), ct(r, 2), od(r)));
              break;
            }
          }
          t = t.return;
        }
    }
    function Ju(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new Ul();
        var i = new Set();
        r.set(t, i);
      } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
      i.has(n) || ((ql = !0), i.add(n), (e = Yu.bind(null, e, t, n)), t.then(e, e));
    }
    function Yu(e, t, n) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        U === e &&
          (G & n) === n &&
          (q === 4 || (q === 3 && (G & 62914560) === G && 300 > Le() - ru)
            ? !(H & 2) && Eu(e, 0)
            : (Zl |= n),
          $l === G && ($l = 0)),
        od(e));
    }
    function Xu(e, t) {
      (t === 0 && (t = ot()), (e = fi(e, t)), e !== null && (ct(e, t), od(e)));
    }
    function Zu(e) {
      var t = e.memoizedState,
        n = 0;
      (t !== null && (n = t.retryLane), Xu(e, n));
    }
    function Qu(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            i = e.memoizedState;
          i !== null && (n = i.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(a(314));
      }
      (r !== null && r.delete(t), Xu(e, n));
    }
    function $u(e, t) {
      return Ne(e, t);
    }
    var ed = null,
      td = null,
      nd = !1,
      rd = !1,
      id = !1,
      ad = 0;
    function od(e) {
      (e !== td && e.next === null && (td === null ? (ed = td = e) : (td = td.next = e)),
        (rd = !0),
        nd || ((nd = !0), pd()));
    }
    function sd(e, t) {
      if (!id && rd) {
        id = !0;
        do
          for (var n = !1, r = ed; r !== null; ) {
            if (!t)
              if (e !== 0) {
                var i = r.pendingLanes;
                if (i === 0) var a = 0;
                else {
                  var o = r.suspendedLanes,
                    s = r.pingedLanes;
                  ((a = (1 << (31 - Ye(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0));
                }
                a !== 0 && ((n = !0), fd(r, a));
              } else
                ((a = G),
                  (a = rt(
                    r,
                    r === U ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
                  )),
                  !(a & 3) || it(r, a) || ((n = !0), fd(r, a)));
            r = r.next;
          }
        while (n);
        id = !1;
      }
    }
    function cd() {
      ld();
    }
    function ld() {
      rd = nd = !1;
      var e = 0;
      ad !== 0 && Jd() && (e = ad);
      for (var t = Le(), n = null, r = ed; r !== null; ) {
        var i = r.next,
          a = ud(r, t);
        (a === 0
          ? ((r.next = null), n === null ? (ed = i) : (n.next = i), i === null && (td = n))
          : ((n = r), (e !== 0 || a & 3) && (rd = !0)),
          (r = i));
      }
      ((cu !== 0 && cu !== 5) || sd(e, !1), ad !== 0 && (ad = 0));
    }
    function ud(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          a = e.pendingLanes & -62914561;
        0 < a;
      ) {
        var o = 31 - Ye(a),
          s = 1 << o,
          c = i[o];
        (c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = at(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s));
      }
      if (
        ((t = U),
        (n = G),
        (n = rt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)),
        (r = e.callbackNode),
        n === 0 || (e === t && (K === 2 || K === 9)) || e.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && Pe(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || it(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && Pe(r), mt(n))) {
          case 2:
          case 8:
            n = Be;
            break;
          case 32:
            n = Ve;
            break;
          case 268435456:
            n = Ue;
            break;
          default:
            n = Ve;
        }
        return (
          (r = dd.bind(null, e)),
          (n = Ne(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && Pe(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function dd(e, t) {
      if (cu !== 0 && cu !== 5) return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var n = e.callbackNode;
      if (Gu() && e.callbackNode !== n) return null;
      var r = G;
      return (
        (r = rt(e, e === U ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)),
        r === 0
          ? null
          : (bu(e, r, t),
            ud(e, Le()),
            e.callbackNode != null && e.callbackNode === n ? dd.bind(null, e) : null)
      );
    }
    function fd(e, t) {
      if (Gu()) return null;
      bu(e, t, !0);
    }
    function pd() {
      Qd(function () {
        H & 6 ? Ne(ze, cd) : ld();
      });
    }
    function md() {
      if (ad === 0) {
        var e = ba;
        (e === 0 && ((e = $e), ($e <<= 1), !($e & 261888) && ($e = 256)), (ad = e));
      }
      return ad;
    }
    function hd(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
          ? e
          : un(`` + e);
    }
    function gd(e, t) {
      var n = t.ownerDocument.createElement(`input`);
      return (
        (n.name = t.name),
        (n.value = t.value),
        e.id && n.setAttribute(`form`, e.id),
        t.parentNode.insertBefore(n, t),
        (e = new FormData(e)),
        n.parentNode.removeChild(n),
        e
      );
    }
    function _d(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = hd((i[O] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[O] || null) ? hd(t.formAction) : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new Mn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (ad !== 0) {
                    var e = o ? gd(i, o) : new FormData(i);
                    ks(n, { pending: !0, data: e, method: i.method, action: a }, null, e);
                  }
                } else
                  typeof a == `function` &&
                    (s.preventDefault(),
                    (e = o ? gd(i, o) : new FormData(i)),
                    ks(n, { pending: !0, data: e, method: i.method, action: a }, a, e));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (var vd = 0; vd < ri.length; vd++) {
      var yd = ri[vd];
      ii(yd.toLowerCase(), `on` + (yd[0].toUpperCase() + yd.slice(1)));
    }
    (ii(Yr, `onAnimationEnd`),
      ii(Xr, `onAnimationIteration`),
      ii(Zr, `onAnimationStart`),
      ii(`dblclick`, `onDoubleClick`),
      ii(`focusin`, `onFocus`),
      ii(`focusout`, `onBlur`),
      ii(Qr, `onTransitionRun`),
      ii($r, `onTransitionStart`),
      ii(ei, `onTransitionCancel`),
      ii(ti, `onTransitionEnd`),
      Pt(`onMouseEnter`, [`mouseout`, `mouseover`]),
      Pt(`onMouseLeave`, [`mouseout`, `mouseover`]),
      Pt(`onPointerEnter`, [`pointerout`, `pointerover`]),
      Pt(`onPointerLeave`, [`pointerout`, `pointerover`]),
      Nt(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(` `),
      ),
      Nt(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `,
        ),
      ),
      Nt(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      Nt(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)),
      Nt(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Nt(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(` `),
      ));
    var bd =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `,
        ),
      xd = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(bd),
      );
    function Sd(e, t) {
      t = (t & 4) != 0;
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (((s = s.listener), c !== a && i.isPropagationStopped())) break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                ai(e);
              }
              ((i.currentTarget = null), (a = c));
            }
          else
            for (o = 0; o < r.length; o++) {
              if (
                ((s = r[o]),
                (c = s.instance),
                (l = s.currentTarget),
                (s = s.listener),
                c !== a && i.isPropagationStopped())
              )
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                ai(e);
              }
              ((i.currentTarget = null), (a = c));
            }
        }
      }
    }
    function X(e, t) {
      var n = t[bt];
      n === void 0 && (n = t[bt] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Ed(t, e, 2, !1), n.add(r));
    }
    function Cd(e, t, n) {
      var r = 0;
      (t && (r |= 4), Ed(n, e, r, t));
    }
    var wd = `_reactListening` + Math.random().toString(36).slice(2);
    function Td(e) {
      if (!e[wd]) {
        ((e[wd] = !0),
          jt.forEach(function (t) {
            t !== `selectionchange` && (xd.has(t) || Cd(t, !1, e), Cd(t, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[wd] || ((t[wd] = !0), Cd(`selectionchange`, !1, t));
      }
    }
    function Ed(e, t, n, r) {
      switch (hp(t)) {
        case 2:
          var i = lp;
          break;
        case 8:
          i = up;
          break;
        default:
          i = dp;
      }
      ((n = i.bind(null, t, n, e)),
        (i = void 0),
        !xn || (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) || (i = !0),
        r
          ? i === void 0
            ? e.addEventListener(t, n, !0)
            : e.addEventListener(t, n, { capture: !0, passive: i })
          : i === void 0
            ? e.addEventListener(t, n, !1)
            : e.addEventListener(t, n, { passive: i }));
    }
    function Dd(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        a: for (;;) {
          if (r === null) return;
          var o = r.tag;
          if (o === 3 || o === 4) {
            var c = r.stateNode.containerInfo;
            if (c === i) break;
            if (o === 4)
              for (o = r.return; o !== null; ) {
                var l = o.tag;
                if ((l === 3 || l === 4) && o.stateNode.containerInfo === i) return;
                o = o.return;
              }
            for (; c !== null; ) {
              if (((o = Et(c)), o === null)) return;
              if (((l = o.tag), l === 5 || l === 6 || l === 26 || l === 27)) {
                r = a = o;
                continue a;
              }
              c = c.parentNode;
            }
          }
          r = r.return;
        }
      vn(function () {
        var r = a,
          i = pn(n),
          o = [];
        a: {
          var c = ni.get(e);
          if (c !== void 0) {
            var l = Mn,
              u = e;
            switch (e) {
              case `keypress`:
                if (Dn(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                l = Xn;
                break;
              case `focusin`:
                ((u = `focus`), (l = Vn));
                break;
              case `focusout`:
                ((u = `blur`), (l = Vn));
                break;
              case `beforeblur`:
              case `afterblur`:
                l = Vn;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                l = zn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                l = Bn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                l = Qn;
                break;
              case Yr:
              case Xr:
              case Zr:
                l = Hn;
                break;
              case ti:
                l = $n;
                break;
              case `scroll`:
              case `scrollend`:
                l = Pn;
                break;
              case `wheel`:
                l = er;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                l = Un;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                l = Zn;
                break;
              case `toggle`:
              case `beforetoggle`:
                l = tr;
            }
            var d = (t & 4) != 0,
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (c === null ? null : c + `Capture`) : c;
            d = [];
            for (var m = r, h; m !== null; ) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = yn(m, p)), g != null && d.push(Od(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length && ((c = new l(c, u, null, n, i)), o.push({ event: c, listeners: d }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (
              ((c = e === `mouseover` || e === `pointerover`),
              (l = e === `mouseout` || e === `pointerout`),
              c && n !== fn && (u = n.relatedTarget || n.fromElement) && (Et(u) || u[yt]))
            )
              break a;
            if (
              (l || c) &&
              ((c =
                i.window === i
                  ? i
                  : (c = i.ownerDocument)
                    ? c.defaultView || c.parentWindow
                    : window),
              l
                ? ((u = n.relatedTarget || n.toElement),
                  (l = r),
                  (u = u ? Et(u) : null),
                  u !== null &&
                    ((f = s(u)), (d = u.tag), u !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (u = null))
                : ((l = null), (u = r)),
              l !== u)
            ) {
              if (
                ((d = zn),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = Zn), (g = `onPointerLeave`), (p = `onPointerEnter`), (m = `pointer`)),
                (f = l == null ? c : Ot(l)),
                (h = u == null ? c : Ot(u)),
                (c = new d(g, m + `leave`, l, n, i)),
                (c.target = f),
                (c.relatedTarget = h),
                (g = null),
                Et(i) === r &&
                  ((d = new d(p, m + `enter`, u, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                l && u)
              )
                b: {
                  for (d = Ad, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
                  g = 0;
                  for (var _ = m; _; _ = d(_)) g++;
                  for (; 0 < h - g; ) ((p = d(p)), h--);
                  for (; 0 < g - h; ) ((m = d(m)), g--);
                  for (; h--; ) {
                    if (p === m || (m !== null && p === m.alternate)) {
                      d = p;
                      break b;
                    }
                    ((p = d(p)), (m = d(m)));
                  }
                  d = null;
                }
              else d = null;
              (l !== null && jd(o, c, l, d, !1), u !== null && f !== null && jd(o, f, u, d, !0));
            }
          }
          a: {
            if (
              ((c = r ? Ot(r) : window),
              (l = c.nodeName && c.nodeName.toLowerCase()),
              l === `select` || (l === `input` && c.type === `file`))
            )
              var v = yr;
            else if (pr(c))
              if (br) v = kr;
              else {
                v = Dr;
                var y = Er;
              }
            else
              ((l = c.nodeName),
                !l || l.toLowerCase() !== `input` || (c.type !== `checkbox` && c.type !== `radio`)
                  ? r && sn(r.elementType) && (v = yr)
                  : (v = Or));
            if ((v &&= v(e, r))) {
              mr(o, v, n, i);
              break a;
            }
            (y && y(e, c, r),
              e === `focusout` &&
                r &&
                c.type === `number` &&
                r.memoizedProps.value != null &&
                Qt(c, `number`, c.value));
          }
          switch (((y = r ? Ot(r) : window), e)) {
            case `focusin`:
              (pr(y) || y.contentEditable === `true`) && ((zr = y), (Br = r), (Vr = null));
              break;
            case `focusout`:
              Vr = Br = zr = null;
              break;
            case `mousedown`:
              Hr = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              ((Hr = !1), Ur(o, n, i));
              break;
            case `selectionchange`:
              if (Rr) break;
            case `keydown`:
            case `keyup`:
              Ur(o, n, i);
          }
          var b;
          if (rr)
            b: {
              switch (e) {
                case `compositionstart`:
                  var x = `onCompositionStart`;
                  break b;
                case `compositionend`:
                  x = `onCompositionEnd`;
                  break b;
                case `compositionupdate`:
                  x = `onCompositionUpdate`;
                  break b;
              }
              x = void 0;
            }
          else
            lr
              ? A(e, n) && (x = `onCompositionEnd`)
              : e === `keydown` && n.keyCode === 229 && (x = `onCompositionStart`);
          (x &&
            (ar &&
              n.locale !== `ko` &&
              (lr || x !== `onCompositionStart`
                ? x === `onCompositionEnd` && lr && (b = En())
                : ((Cn = i), (wn = `value` in Cn ? Cn.value : Cn.textContent), (lr = !0))),
            (y = kd(r, x)),
            0 < y.length &&
              ((x = new Wn(x, e, null, n, i)),
              o.push({ event: x, listeners: y }),
              b ? (x.data = b) : ((b = cr(n)), b !== null && (x.data = b)))),
            (b = k ? ur(e, n) : dr(e, n)) &&
              ((x = kd(r, `onBeforeInput`)),
              0 < x.length &&
                ((y = new Wn(`onBeforeInput`, `beforeinput`, null, n, i)),
                o.push({ event: y, listeners: x }),
                (y.data = b))),
            _d(o, e, r, n, i));
        }
        Sd(o, t);
      });
    }
    function Od(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function kd(e, t) {
      for (var n = t + `Capture`, r = []; e !== null; ) {
        var i = e,
          a = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            a === null ||
            ((i = yn(e, n)),
            i != null && r.unshift(Od(e, i, a)),
            (i = yn(e, t)),
            i != null && r.push(Od(e, i, a))),
          e.tag === 3)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function Ad(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function jd(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r; ) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (((s = s.tag), c !== null && c === r)) break;
        ((s !== 5 && s !== 26 && s !== 27) ||
          l === null ||
          ((c = l),
          i
            ? ((l = yn(n, a)), l != null && o.unshift(Od(n, l, c)))
            : i || ((l = yn(n, a)), l != null && o.push(Od(n, l, c)))),
          (n = n.return));
      }
      o.length !== 0 && e.push({ event: t, listeners: o });
    }
    var Md = /\r\n?/g,
      Nd = /\u0000|\uFFFD/g;
    function Pd(e) {
      return (typeof e == `string` ? e : `` + e)
        .replace(
          Md,
          `
`,
        )
        .replace(Nd, ``);
    }
    function Fd(e, t) {
      return ((t = Pd(t)), Pd(e) === t);
    }
    function Z(e, t, n, r, i, o) {
      switch (n) {
        case `children`:
          typeof r == `string`
            ? t === `body` || (t === `textarea` && r === ``) || nn(e, r)
            : (typeof r == `number` || typeof r == `bigint`) && t !== `body` && nn(e, `` + r);
          break;
        case `className`:
          Bt(e, `class`, r);
          break;
        case `tabIndex`:
          Bt(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          Bt(e, n, r);
          break;
        case `style`:
          on(e, r, o);
          break;
        case `data`:
          if (t !== `object`) {
            Bt(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (r === `` && (t !== `a` || n !== `href`)) {
            e.removeAttribute(n);
            break;
          }
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `symbol` ||
            typeof r == `boolean`
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = un(`` + r)), e.setAttribute(n, r));
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(
              n,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
            );
            break;
          } else
            typeof o == `function` &&
              (n === `formAction`
                ? (t !== `input` && Z(e, t, `name`, i.name, i, null),
                  Z(e, t, `formEncType`, i.formEncType, i, null),
                  Z(e, t, `formMethod`, i.formMethod, i, null),
                  Z(e, t, `formTarget`, i.formTarget, i, null))
                : (Z(e, t, `encType`, i.encType, i, null),
                  Z(e, t, `method`, i.method, i, null),
                  Z(e, t, `target`, i.target, i, null)));
          if (r == null || typeof r == `symbol` || typeof r == `boolean`) {
            e.removeAttribute(n);
            break;
          }
          ((r = un(`` + r)), e.setAttribute(n, r));
          break;
        case `onClick`:
          r != null && (e.onclick = dn);
          break;
        case `onScroll`:
          r != null && X(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && X(`scrollend`, e);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(a(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(a(60));
              e.innerHTML = n;
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
          break;
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `boolean` ||
            typeof r == `symbol`
          ) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          ((n = un(`` + r)), e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n));
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, `` + r)
            : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, ``)
            : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r
            ? e.setAttribute(n, ``)
            : !1 !== r && r != null && typeof r != `function` && typeof r != `symbol`
              ? e.setAttribute(n, r)
              : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null && typeof r != `function` && typeof r != `symbol` && !isNaN(r) && 1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null || typeof r == `function` || typeof r == `symbol` || isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case `popover`:
          (X(`beforetoggle`, e), X(`toggle`, e), zt(e, `popover`, r));
          break;
        case `xlinkActuate`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          Vt(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          Vt(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          Vt(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          zt(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          (!(2 < n.length) || (n[0] !== `o` && n[0] !== `O`) || (n[1] !== `n` && n[1] !== `N`)) &&
            ((n = cn.get(n) || n), zt(e, n, r));
      }
    }
    function Id(e, t, n, r, i, o) {
      switch (n) {
        case `style`:
          on(e, r, o);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(a(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(a(60));
              e.innerHTML = n;
            }
          }
          break;
        case `children`:
          typeof r == `string`
            ? nn(e, r)
            : (typeof r == `number` || typeof r == `bigint`) && nn(e, `` + r);
          break;
        case `onScroll`:
          r != null && X(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && X(`scrollend`, e);
          break;
        case `onClick`:
          r != null && (e.onclick = dn);
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          if (!Mt.hasOwnProperty(n))
            a: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((i = n.endsWith(`Capture`)),
                (t = n.slice(2, i ? n.length - 7 : void 0)),
                (o = e[O] || null),
                (o = o == null ? null : o[n]),
                typeof o == `function` && e.removeEventListener(t, o, i),
                typeof r == `function`)
              ) {
                (typeof o != `function` &&
                  o !== null &&
                  (n in e ? (e[n] = null) : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(t, r, i));
                break a;
              }
              n in e ? (e[n] = r) : !0 === r ? e.setAttribute(n, ``) : zt(e, n, r);
            }
      }
    }
    function Ld(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          (X(`error`, e), X(`load`, e));
          var r = !1,
            i = !1,
            o;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var s = n[o];
              if (s != null)
                switch (o) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    i = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(a(137, t));
                  default:
                    Z(e, t, o, s, n, null);
                }
            }
          (i && Z(e, t, `srcSet`, n.srcSet, n, null), r && Z(e, t, `src`, n.src, n, null));
          return;
        case `input`:
          X(`invalid`, e);
          var c = (o = s = i = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    i = d;
                    break;
                  case `type`:
                    s = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    o = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(a(137, t));
                    break;
                  default:
                    Z(e, t, r, d, n, null);
                }
            }
          Zt(e, o, c, l, u, s, i, !1);
          return;
        case `select`:
          for (i in (X(`invalid`, e), (r = s = o = null), n))
            if (n.hasOwnProperty(i) && ((c = n[i]), c != null))
              switch (i) {
                case `value`:
                  o = c;
                  break;
                case `defaultValue`:
                  s = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  Z(e, t, i, c, n, null);
              }
          ((t = o),
            (n = s),
            (e.multiple = !!r),
            t == null ? n != null && $t(e, !!r, n, !0) : $t(e, !!r, t, !1));
          return;
        case `textarea`:
          for (s in (X(`invalid`, e), (o = i = r = null), n))
            if (n.hasOwnProperty(s) && ((c = n[s]), c != null))
              switch (s) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  i = c;
                  break;
                case `children`:
                  o = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(a(91));
                  break;
                default:
                  Z(e, t, s, c, n, null);
              }
          tn(e, r, i, o);
          return;
        case `option`:
          for (l in n)
            if (n.hasOwnProperty(l) && ((r = n[l]), r != null))
              switch (l) {
                case `selected`:
                  e.selected = r && typeof r != `function` && typeof r != `symbol`;
                  break;
                default:
                  Z(e, t, l, r, n, null);
              }
          return;
        case `dialog`:
          (X(`beforetoggle`, e), X(`toggle`, e), X(`cancel`, e), X(`close`, e));
          break;
        case `iframe`:
        case `object`:
          X(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < bd.length; r++) X(bd[r], e);
          break;
        case `image`:
          (X(`error`, e), X(`load`, e));
          break;
        case `details`:
          X(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          (X(`error`, e), X(`load`, e));
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n)
            if (n.hasOwnProperty(u) && ((r = n[u]), r != null))
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(a(137, t));
                default:
                  Z(e, t, u, r, n, null);
              }
          return;
        default:
          if (sn(t)) {
            for (d in n)
              n.hasOwnProperty(d) && ((r = n[d]), r !== void 0 && Id(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n) n.hasOwnProperty(c) && ((r = n[c]), r != null && Z(e, t, c, r, n, null));
    }
    function Rd(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var i = null,
            o = null,
            s = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null)
              switch (m) {
                case `checked`:
                  break;
                case `value`:
                  break;
                case `defaultValue`:
                  l = f;
                default:
                  r.hasOwnProperty(m) || Z(e, t, m, null, r, f);
              }
          }
          for (var p in r) {
            var m = r[p];
            if (((f = n[p]), r.hasOwnProperty(p) && (m != null || f != null)))
              switch (p) {
                case `type`:
                  o = m;
                  break;
                case `name`:
                  i = m;
                  break;
                case `checked`:
                  u = m;
                  break;
                case `defaultChecked`:
                  d = m;
                  break;
                case `value`:
                  s = m;
                  break;
                case `defaultValue`:
                  c = m;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(a(137, t));
                  break;
                default:
                  m !== f && Z(e, t, p, m, r, f);
              }
          }
          Xt(e, s, c, l, u, d, o, i);
          return;
        case `select`:
          for (o in ((m = s = c = p = null), n))
            if (((l = n[o]), n.hasOwnProperty(o) && l != null))
              switch (o) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(o) || Z(e, t, o, null, r, l);
              }
          for (i in r)
            if (((o = r[i]), (l = n[i]), r.hasOwnProperty(i) && (o != null || l != null)))
              switch (i) {
                case `value`:
                  p = o;
                  break;
                case `defaultValue`:
                  c = o;
                  break;
                case `multiple`:
                  s = o;
                default:
                  o !== l && Z(e, t, i, o, r, l);
              }
          ((t = c),
            (n = s),
            (r = m),
            p == null
              ? !!r != !!n && (t == null ? $t(e, !!n, n ? [] : ``, !1) : $t(e, !!n, t, !0))
              : $t(e, !!n, p, !1));
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (((i = n[c]), n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)))
              switch (c) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  Z(e, t, c, null, r, i);
              }
          for (s in r)
            if (((i = r[s]), (o = n[s]), r.hasOwnProperty(s) && (i != null || o != null)))
              switch (s) {
                case `value`:
                  p = i;
                  break;
                case `defaultValue`:
                  m = i;
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (i != null) throw Error(a(91));
                  break;
                default:
                  i !== o && Z(e, t, s, i, r, o);
              }
          en(e, p, m);
          return;
        case `option`:
          for (var h in n)
            if (((p = n[h]), n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)))
              switch (h) {
                case `selected`:
                  e.selected = !1;
                  break;
                default:
                  Z(e, t, h, null, r, p);
              }
          for (l in r)
            if (
              ((p = r[l]), (m = n[l]), r.hasOwnProperty(l) && p !== m && (p != null || m != null))
            )
              switch (l) {
                case `selected`:
                  e.selected = p && typeof p != `function` && typeof p != `symbol`;
                  break;
                default:
                  Z(e, t, l, p, r, m);
              }
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n)
            ((p = n[g]),
              n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Z(e, t, g, null, r, p));
          for (u in r)
            if (
              ((p = r[u]), (m = n[u]), r.hasOwnProperty(u) && p !== m && (p != null || m != null))
            )
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p != null) throw Error(a(137, t));
                  break;
                default:
                  Z(e, t, u, p, r, m);
              }
          return;
        default:
          if (sn(t)) {
            for (var _ in n)
              ((p = n[_]),
                n.hasOwnProperty(_) &&
                  p !== void 0 &&
                  !r.hasOwnProperty(_) &&
                  Id(e, t, _, void 0, r, p));
            for (d in r)
              ((p = r[d]),
                (m = n[d]),
                !r.hasOwnProperty(d) ||
                  p === m ||
                  (p === void 0 && m === void 0) ||
                  Id(e, t, d, p, r, m));
            return;
          }
      }
      for (var v in n)
        ((p = n[v]),
          n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Z(e, t, v, null, r, p));
      for (f in r)
        ((p = r[f]),
          (m = n[f]),
          !r.hasOwnProperty(f) || p === m || (p == null && m == null) || Z(e, t, f, p, r, m));
    }
    function zd(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function Bd() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0;
          r < n.length;
          r++
        ) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && zd(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u && zd(d) && ((c = c.responseEnd), (o += u * (c < s ? 1 : (s - l) / (c - l))));
            }
            if ((--r, (t += (8 * (a + o)) / (i.duration / 1e3)), e++, 10 < e)) break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection && ((e = navigator.connection.downlink), typeof e == `number`)
        ? e
        : 5;
    }
    var Vd = null,
      Hd = null;
    function Ud(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Wd(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function Gd(e, t) {
      if (e === 0)
        switch (t) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function Kd(e, t) {
      return (
        e === `textarea` ||
        e === `noscript` ||
        typeof t.children == `string` ||
        typeof t.children == `number` ||
        typeof t.children == `bigint` ||
        (typeof t.dangerouslySetInnerHTML == `object` &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var qd = null;
    function Jd() {
      var e = window.event;
      return e && e.type === `popstate` ? (e === qd ? !1 : ((qd = e), !0)) : ((qd = null), !1);
    }
    var Yd = typeof setTimeout == `function` ? setTimeout : void 0,
      Xd = typeof clearTimeout == `function` ? clearTimeout : void 0,
      Zd = typeof Promise == `function` ? Promise : void 0,
      Qd =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : Zd === void 0
            ? Yd
            : function (e) {
                return Zd.resolve(null).then(e).catch($d);
              };
    function $d(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function ef(e) {
      return e === `head`;
    }
    function tf(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8))
          if (((n = i.data), n === `/$` || n === `/&`)) {
            if (r === 0) {
              (e.removeChild(i), Pp(t));
              return;
            }
            r--;
          } else if (n === `$` || n === `$?` || n === `$~` || n === `$!` || n === `&`) r++;
          else if (n === `html`) gf(e.ownerDocument.documentElement);
          else if (n === `head`) {
            ((n = e.ownerDocument.head), gf(n));
            for (var a = n.firstChild; a; ) {
              var o = a.nextSibling,
                s = a.nodeName;
              (a[wt] ||
                s === `SCRIPT` ||
                s === `STYLE` ||
                (s === `LINK` && a.rel.toLowerCase() === `stylesheet`) ||
                n.removeChild(a),
                (a = o));
            }
          } else n === `body` && gf(e.ownerDocument.body);
        n = i;
      } while (n);
      Pp(t);
    }
    function nf(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (n.nodeType === 1
            ? t
              ? ((n._stashedDisplay = n.style.display), (n.style.display = `none`))
              : ((n.style.display = n._stashedDisplay || ``),
                n.getAttribute(`style`) === `` && n.removeAttribute(`style`))
            : n.nodeType === 3 &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ``))
                : (n.nodeValue = n._stashedText || ``)),
          r && r.nodeType === 8)
        )
          if (((n = r.data), n === `/$`)) {
            if (e === 0) break;
            e--;
          } else (n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`) || e++;
        n = r;
      } while (n);
    }
    function rf(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            (rf(n), Tt(n));
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function af(e, t, n, r) {
      for (; e.nodeType === 1; ) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r)
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        else if (!e[wt])
          switch (t) {
            case `meta`:
              if (!e.hasAttribute(`itemprop`)) break;
              return e;
            case `link`:
              if (
                ((a = e.getAttribute(`rel`)),
                (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
                  a !== i.rel ||
                  e.getAttribute(`href`) !== (i.href == null || i.href === `` ? null : i.href) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute(`title`) !== (i.title == null ? null : i.title))
              )
                break;
              return e;
            case `style`:
              if (e.hasAttribute(`data-precedence`)) break;
              return e;
            case `script`:
              if (
                ((a = e.getAttribute(`src`)),
                (a !== (i.src == null ? null : i.src) ||
                  e.getAttribute(`type`) !== (i.type == null ? null : i.type) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  a &&
                  e.hasAttribute(`async`) &&
                  !e.hasAttribute(`itemprop`))
              )
                break;
              return e;
            default:
              return e;
          }
        if (((e = df(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function of(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3; )
        if (
          ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !n) ||
          ((e = df(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function sf(e, t) {
      for (; e.nodeType !== 8; )
        if (
          ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !t) ||
          ((e = df(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function cf(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function lf(e) {
      return e.data === `$!` || (e.data === `$?` && e.ownerDocument.readyState !== `loading`);
    }
    function uf(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;
      else if (e.data !== `$?` || n.readyState !== `loading`) t();
      else {
        var r = function () {
          (t(), n.removeEventListener(`DOMContentLoaded`, r));
        };
        (n.addEventListener(`DOMContentLoaded`, r), (e._reactRetry = r));
      }
    }
    function df(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === `$` ||
              t === `$!` ||
              t === `$?` ||
              t === `$~` ||
              t === `&` ||
              t === `F!` ||
              t === `F`)
          )
            break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var ff = null;
    function pf(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return df(e.nextSibling);
            t--;
          } else (n !== `$` && n !== `$!` && n !== `$?` && n !== `$~` && n !== `&`) || t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function mf(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `$` || n === `$!` || n === `$?` || n === `$~` || n === `&`) {
            if (t === 0) return e;
            t--;
          } else (n !== `/$` && n !== `/&`) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function hf(e, t, n) {
      switch (((t = Ud(n)), e)) {
        case `html`:
          if (((e = t.documentElement), !e)) throw Error(a(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(a(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(a(454));
          return e;
        default:
          throw Error(a(451));
      }
    }
    function gf(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      Tt(e);
    }
    var _f = new Map(),
      vf = new Set();
    function yf(e) {
      return typeof e.getRootNode == `function`
        ? e.getRootNode()
        : e.nodeType === 9
          ? e
          : e.ownerDocument;
    }
    var bf = E.d;
    E.d = { f: xf, r: Sf, D: wf, C: Tf, L: Ef, m: Df, X: kf, S: Of, M: Af };
    function xf() {
      var e = bf.f(),
        t = wu();
      return e || t;
    }
    function Sf(e) {
      var t = Dt(e);
      t !== null && t.tag === 5 && t.type === `form` ? js(t) : bf.r(e);
    }
    var Q = typeof document > `u` ? null : document;
    function Cf(e, t, n) {
      var r = Q;
      if (r && typeof t == `string` && t) {
        var i = Yt(t);
        ((i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          vf.has(i) ||
            (vf.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)), Ld(t, `link`, e), At(t), r.head.appendChild(t))));
      }
    }
    function wf(e) {
      (bf.D(e), Cf(`dns-prefetch`, e, null));
    }
    function Tf(e, t) {
      (bf.C(e, t), Cf(`preconnect`, e, t));
    }
    function Ef(e, t, n) {
      bf.L(e, t, n);
      var r = Q;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + Yt(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + Yt(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` && (i += `[imagesizes="` + Yt(n.imageSizes) + `"]`))
          : (i += `[href="` + Yt(e) + `"]`);
        var a = i;
        switch (t) {
          case `style`:
            a = Mf(e);
            break;
          case `script`:
            a = If(e);
        }
        _f.has(a) ||
          ((e = h(
            { rel: `preload`, href: t === `image` && n && n.imageSrcSet ? void 0 : e, as: t },
            n,
          )),
          _f.set(a, e),
          r.querySelector(i) !== null ||
            (t === `style` && r.querySelector(Nf(a))) ||
            (t === `script` && r.querySelector(Lf(a))) ||
            ((t = r.createElement(`link`)), Ld(t, `link`, e), At(t), r.head.appendChild(t)));
      }
    }
    function Df(e, t) {
      bf.m(e, t);
      var n = Q;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i = `link[rel="modulepreload"][as="` + Yt(r) + `"][href="` + Yt(e) + `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = If(e);
        }
        if (
          !_f.has(a) &&
          ((e = h({ rel: `modulepreload`, href: e }, t)), _f.set(a, e), n.querySelector(i) === null)
        ) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(Lf(a))) return;
          }
          ((r = n.createElement(`link`)), Ld(r, `link`, e), At(r), n.head.appendChild(r));
        }
      }
    }
    function Of(e, t, n) {
      bf.S(e, t, n);
      var r = Q;
      if (r && e) {
        var i = kt(r).hoistableStyles,
          a = Mf(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(Nf(a)))) s.loading = 5;
          else {
            ((e = h({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = _f.get(a)) && Bf(e, n));
            var c = (o = r.createElement(`link`));
            (At(c),
              Ld(c, `link`, e),
              (c._p = new Promise(function (e, t) {
                ((c.onload = e), (c.onerror = t));
              })),
              c.addEventListener(`load`, function () {
                s.loading |= 1;
              }),
              c.addEventListener(`error`, function () {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              zf(o, t, r));
          }
          ((o = { type: `stylesheet`, instance: o, count: 1, state: s }), i.set(a, o));
        }
      }
    }
    function kf(e, t) {
      bf.X(e, t);
      var n = Q;
      if (n && e) {
        var r = kt(n).hoistableScripts,
          i = If(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(Lf(i))),
          a ||
            ((e = h({ src: e, async: !0 }, t)),
            (t = _f.get(i)) && Vf(e, t),
            (a = n.createElement(`script`)),
            At(a),
            Ld(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Af(e, t) {
      bf.M(e, t);
      var n = Q;
      if (n && e) {
        var r = kt(n).hoistableScripts,
          i = If(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(Lf(i))),
          a ||
            ((e = h({ src: e, async: !0, type: `module` }, t)),
            (t = _f.get(i)) && Vf(e, t),
            (a = n.createElement(`script`)),
            At(a),
            Ld(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function jf(e, t, n, r) {
      var i = (i = ye.current) ? yf(i) : null;
      if (!i) throw Error(a(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((t = Mf(n.href)),
              (n = kt(i).hoistableStyles),
              (r = n.get(t)),
              r || ((r = { type: `style`, instance: null, count: 0, state: null }), n.set(t, r)),
              r)
            : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
          if (
            n.rel === `stylesheet` &&
            typeof n.href == `string` &&
            typeof n.precedence == `string`
          ) {
            e = Mf(n.href);
            var o = kt(i).hoistableStyles,
              s = o.get(e);
            if (
              (s ||
                ((i = i.ownerDocument || i),
                (s = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                o.set(e, s),
                (o = i.querySelector(Nf(e))) && !o._p && ((s.instance = o), (s.state.loading = 5)),
                _f.has(e) ||
                  ((n = {
                    rel: `preload`,
                    as: `style`,
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy,
                  }),
                  _f.set(e, n),
                  o || Ff(i, e, n, s.state))),
              t && r === null)
            )
              throw Error(a(528, ``));
            return s;
          }
          if (t && r !== null) throw Error(a(529, ``));
          return null;
        case `script`:
          return (
            (t = n.async),
            (n = n.src),
            typeof n == `string` && t && typeof t != `function` && typeof t != `symbol`
              ? ((t = If(n)),
                (n = kt(i).hoistableScripts),
                (r = n.get(t)),
                r || ((r = { type: `script`, instance: null, count: 0, state: null }), n.set(t, r)),
                r)
              : { type: `void`, instance: null, count: 0, state: null }
          );
        default:
          throw Error(a(444, e));
      }
    }
    function Mf(e) {
      return `href="` + Yt(e) + `"`;
    }
    function Nf(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Pf(e) {
      return h({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Ff(e, t, n, r) {
      e.querySelector(`link[rel="preload"][as="style"][` + t + `]`)
        ? (r.loading = 1)
        : ((t = e.createElement(`link`)),
          (r.preload = t),
          t.addEventListener(`load`, function () {
            return (r.loading |= 1);
          }),
          t.addEventListener(`error`, function () {
            return (r.loading |= 2);
          }),
          Ld(t, `link`, n),
          At(t),
          e.head.appendChild(t));
    }
    function If(e) {
      return `[src="` + Yt(e) + `"]`;
    }
    function Lf(e) {
      return `script[async]` + e;
    }
    function Rf(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + Yt(n.href) + `"]`);
            if (r) return ((t.instance = r), At(r), r);
            var i = h({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              At(r),
              Ld(r, `style`, i),
              zf(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            i = Mf(n.href);
            var o = e.querySelector(Nf(i));
            if (o) return ((t.state.loading |= 4), (t.instance = o), At(o), o);
            ((r = Pf(n)),
              (i = _f.get(i)) && Bf(r, i),
              (o = (e.ownerDocument || e).createElement(`link`)),
              At(o));
            var s = o;
            return (
              (s._p = new Promise(function (e, t) {
                ((s.onload = e), (s.onerror = t));
              })),
              Ld(o, `link`, r),
              (t.state.loading |= 4),
              zf(o, n.precedence, e),
              (t.instance = o)
            );
          case `script`:
            return (
              (o = If(n.src)),
              (i = e.querySelector(Lf(o)))
                ? ((t.instance = i), At(i), i)
                : ((r = n),
                  (i = _f.get(o)) && ((r = h({}, n)), Vf(r, i)),
                  (e = e.ownerDocument || e),
                  (i = e.createElement(`script`)),
                  At(i),
                  Ld(i, `link`, r),
                  e.head.appendChild(i),
                  (t.instance = i))
            );
          case `void`:
            return null;
          default:
            throw Error(a(443, t.type));
        }
      else
        t.type === `stylesheet` &&
          !(t.state.loading & 4) &&
          ((r = t.instance), (t.state.loading |= 4), zf(r, n.precedence, e));
      return t.instance;
    }
    function zf(e, t, n) {
      for (
        var r = n.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`,
          ),
          i = r.length ? r[r.length - 1] : null,
          a = i,
          o = 0;
        o < r.length;
        o++
      ) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;
        else if (a !== i) break;
      }
      a
        ? a.parentNode.insertBefore(e, a.nextSibling)
        : ((t = n.nodeType === 9 ? n.head : n), t.insertBefore(e, t.firstChild));
    }
    function Bf(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.title ??= t.title));
    }
    function Vf(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.integrity ??= t.integrity));
    }
    var Hf = null;
    function Uf(e, t, n) {
      if (Hf === null) {
        var r = new Map(),
          i = (Hf = new Map());
        i.set(n, r);
      } else ((i = Hf), (r = i.get(n)), r || ((r = new Map()), i.set(n, r)));
      if (r.has(e)) return r;
      for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
        var a = n[i];
        if (
          !(a[wt] || a[vt] || (e === `link` && a.getAttribute(`rel`) === `stylesheet`)) &&
          a.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function Wf(e, t, n) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(n, t === `title` ? e.querySelector(`head > title`) : null));
    }
    function Gf(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (typeof t.precedence != `string` || typeof t.href != `string` || t.href === ``) break;
          return !0;
        case `link`:
          if (
            typeof t.rel != `string` ||
            typeof t.href != `string` ||
            t.href === `` ||
            t.onLoad ||
            t.onError
          )
            break;
          switch (t.rel) {
            case `stylesheet`:
              return ((e = t.disabled), typeof t.precedence == `string` && e == null);
            default:
              return !0;
          }
        case `script`:
          if (
            t.async &&
            typeof t.async != `function` &&
            typeof t.async != `symbol` &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function $(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function Kf(e, t, n, r) {
      if (
        n.type === `stylesheet` &&
        (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) &&
        !(n.state.loading & 4)
      ) {
        if (n.instance === null) {
          var i = Mf(r.href),
            a = t.querySelector(Nf(i));
          if (a) {
            ((t = a._p),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                (e.count++, (e = Yf.bind(e)), t.then(e, e)),
              (n.state.loading |= 4),
              (n.instance = a),
              At(a));
            return;
          }
          ((a = t.ownerDocument || t),
            (r = Pf(r)),
            (i = _f.get(i)) && Bf(r, i),
            (a = a.createElement(`link`)),
            At(a));
          var o = a;
          ((o._p = new Promise(function (e, t) {
            ((o.onload = e), (o.onerror = t));
          })),
            Ld(a, `link`, r),
            (n.instance = a));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(n, t),
          (t = n.state.preload) &&
            !(n.state.loading & 3) &&
            (e.count++,
            (n = Yf.bind(e)),
            t.addEventListener(`load`, n),
            t.addEventListener(`error`, n)));
      }
    }
    var qf = 0;
    function Jf(e, t) {
      return (
        e.stylesheets && e.count === 0 && Zf(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (n) {
              var r = setTimeout(function () {
                if ((e.stylesheets && Zf(e, e.stylesheets), e.unsuspend)) {
                  var t = e.unsuspend;
                  ((e.unsuspend = null), t());
                }
              }, 6e4 + t);
              0 < e.imgBytes && qf === 0 && (qf = 62500 * Bd());
              var i = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 && (e.stylesheets && Zf(e, e.stylesheets), e.unsuspend))
                  ) {
                    var t = e.unsuspend;
                    ((e.unsuspend = null), t());
                  }
                },
                (e.imgBytes > qf ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = n),
                function () {
                  ((e.unsuspend = null), clearTimeout(r), clearTimeout(i));
                }
              );
            }
          : null
      );
    }
    function Yf() {
      if ((this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))) {
        if (this.stylesheets) Zf(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          ((this.unsuspend = null), e());
        }
      }
    }
    var Xf = null;
    function Zf(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++, (Xf = new Map()), t.forEach(Qf, e), (Xf = null), Yf.call(e)));
    }
    function Qf(e, t) {
      if (!(t.state.loading & 4)) {
        var n = Xf.get(e);
        if (n) var r = n.get(null);
        else {
          ((n = new Map()), Xf.set(e, n));
          for (
            var i = e.querySelectorAll(`link[data-precedence],style[data-precedence]`), a = 0;
            a < i.length;
            a++
          ) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) &&
              (n.set(o.dataset.precedence, o), (r = o));
          }
          r && n.set(null, r);
        }
        ((i = t.instance),
          (o = i.getAttribute(`data-precedence`)),
          (a = n.get(o) || r),
          a === r && n.set(null, i),
          n.set(o, i),
          this.count++,
          (r = Yf.bind(this)),
          i.addEventListener(`load`, r),
          i.addEventListener(`error`, r),
          a
            ? a.parentNode.insertBefore(i, a.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e), e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var $f = {
      $$typeof: S,
      Provider: null,
      Consumer: null,
      _currentValue: fe,
      _currentValue2: fe,
      _threadCount: 0,
    };
    function ep(e, t, n, r, i, a, o, s, c) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = st(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = st(0)),
        (this.hiddenUpdates = st(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = i),
        (this.onCaughtError = a),
        (this.onRecoverableError = o),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.incompleteTransitions = new Map()));
    }
    function tp(e, t, n, r, i, a, o, s, c, l, u, d) {
      return (
        (e = new ep(e, t, n, o, c, l, u, d, s)),
        (t = 1),
        !0 === a && (t |= 24),
        (a = _i(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = ga()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        Ya(a),
        e
      );
    }
    function np(e) {
      return e ? ((e = hi), e) : hi;
    }
    function rp(e, t, n, r, i, a) {
      ((i = np(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = Za(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = Qa(e, r, t)),
        n !== null && (yu(n, e, t), $a(n, e, t)));
    }
    function ip(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function ap(e, t) {
      (ip(e, t), (e = e.alternate) && ip(e, t));
    }
    function op(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = fi(e, 67108864);
        (t !== null && yu(t, e, 67108864), ap(e, 67108864));
      }
    }
    function sp(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = _u();
        t = pt(t);
        var n = fi(e, t);
        (n !== null && yu(n, e, t), ap(e, t));
      }
    }
    var cp = !0;
    function lp(e, t, n, r) {
      var i = w.T;
      w.T = null;
      var a = E.p;
      try {
        ((E.p = 2), dp(e, t, n, r));
      } finally {
        ((E.p = a), (w.T = i));
      }
    }
    function up(e, t, n, r) {
      var i = w.T;
      w.T = null;
      var a = E.p;
      try {
        ((E.p = 8), dp(e, t, n, r));
      } finally {
        ((E.p = a), (w.T = i));
      }
    }
    function dp(e, t, n, r) {
      if (cp) {
        var i = fp(r);
        if (i === null) (Dd(e, t, r, pp, n), wp(e, r));
        else if (Ep(i, e, t, n, r)) r.stopPropagation();
        else if ((wp(e, r), t & 4 && -1 < Cp.indexOf(e))) {
          for (; i !== null; ) {
            var a = Dt(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (((a = a.stateNode), a.current.memoizedState.isDehydrated)) {
                    var o = nt(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o; ) {
                        var c = 1 << (31 - Ye(o));
                        ((s.entanglements[1] |= c), (o &= ~c));
                      }
                      (od(a), !(H & 6) && ((au = Le() + 500), sd(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((s = fi(a, 2)), s !== null && yu(s, a, 2), wu(), ap(a, 2));
              }
            if (((a = fp(r)), a === null && Dd(e, t, r, pp, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else Dd(e, t, r, null, n);
      }
    }
    function fp(e) {
      return ((e = pn(e)), mp(e));
    }
    var pp = null;
    function mp(e) {
      if (((pp = null), (e = Et(e)), e !== null)) {
        var t = s(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = c(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = l(t)), e !== null)) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((pp = e), null);
    }
    function hp(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `resize`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (Re()) {
            case ze:
              return 2;
            case Be:
              return 8;
            case Ve:
            case He:
              return 32;
            case Ue:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var gp = !1,
      _p = null,
      vp = null,
      yp = null,
      bp = new Map(),
      xp = new Map(),
      Sp = [],
      Cp =
        `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
          ` `,
        );
    function wp(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          _p = null;
          break;
        case `dragenter`:
        case `dragleave`:
          vp = null;
          break;
        case `mouseover`:
        case `mouseout`:
          yp = null;
          break;
        case `pointerover`:
        case `pointerout`:
          bp.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          xp.delete(t.pointerId);
      }
    }
    function Tp(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i],
          }),
          t !== null && ((t = Dt(t)), t !== null && op(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function Ep(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return ((_p = Tp(_p, e, t, n, r, i)), !0);
        case `dragenter`:
          return ((vp = Tp(vp, e, t, n, r, i)), !0);
        case `mouseover`:
          return ((yp = Tp(yp, e, t, n, r, i)), !0);
        case `pointerover`:
          var a = i.pointerId;
          return (bp.set(a, Tp(bp.get(a) || null, e, t, n, r, i)), !0);
        case `gotpointercapture`:
          return ((a = i.pointerId), xp.set(a, Tp(xp.get(a) || null, e, t, n, r, i)), !0);
      }
      return !1;
    }
    function Dp(e) {
      var t = Et(e.target);
      if (t !== null) {
        var n = s(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = c(n)), t !== null)) {
              ((e.blockedOn = t),
                gt(e.priority, function () {
                  sp(n);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = l(n)), t !== null)) {
              ((e.blockedOn = t),
                gt(e.priority, function () {
                  sp(n);
                }));
              return;
            }
          } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Op(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var n = fp(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          ((fn = r), n.target.dispatchEvent(r), (fn = null));
        } else return ((t = Dt(n)), t !== null && op(t), (e.blockedOn = n), !1);
        t.shift();
      }
      return !0;
    }
    function kp(e, t, n) {
      Op(e) && n.delete(t);
    }
    function Ap() {
      ((gp = !1),
        _p !== null && Op(_p) && (_p = null),
        vp !== null && Op(vp) && (vp = null),
        yp !== null && Op(yp) && (yp = null),
        bp.forEach(kp),
        xp.forEach(kp));
    }
    function jp(e, n) {
      e.blockedOn === n &&
        ((e.blockedOn = null),
        gp || ((gp = !0), t.unstable_scheduleCallback(t.unstable_NormalPriority, Ap)));
    }
    var Mp = null;
    function Np(e) {
      Mp !== e &&
        ((Mp = e),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
          Mp === e && (Mp = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              i = e[t + 2];
            if (typeof r != `function`) {
              if (mp(r || n) === null) continue;
              break;
            }
            var a = Dt(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              ks(a, { pending: !0, data: i, method: n.method, action: r }, r, i));
          }
        }));
    }
    function Pp(e) {
      function t(t) {
        return jp(t, e);
      }
      (_p !== null && jp(_p, e),
        vp !== null && jp(vp, e),
        yp !== null && jp(yp, e),
        bp.forEach(t),
        xp.forEach(t));
      for (var n = 0; n < Sp.length; n++) {
        var r = Sp[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < Sp.length && ((n = Sp[0]), n.blockedOn === null); )
        (Dp(n), n.blockedOn === null && Sp.shift());
      if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
        for (r = 0; r < n.length; r += 3) {
          var i = n[r],
            a = n[r + 1],
            o = i[O] || null;
          if (typeof a == `function`) o || Np(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[O] || null))) s = o.formAction;
              else if (mp(i) !== null) continue;
            } else s = o.action;
            (typeof s == `function` ? (n[r + 1] = s) : (n.splice(r, 3), (r -= 3)), Np(n));
          }
        }
    }
    function Fp() {
      function e(e) {
        e.canIntercept &&
          e.info === `react-transition` &&
          e.intercept({
            handler: function () {
              return new Promise(function (e) {
                return (i = e);
              });
            },
            focusReset: `manual`,
            scroll: `manual`,
          });
      }
      function t() {
        (i !== null && (i(), (i = null)), r || setTimeout(n, 20));
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            e.url != null &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: `react-transition`,
              history: `replace`,
            });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return (
          navigation.addEventListener(`navigate`, e),
          navigation.addEventListener(`navigatesuccess`, t),
          navigation.addEventListener(`navigateerror`, t),
          setTimeout(n, 100),
          function () {
            ((r = !0),
              navigation.removeEventListener(`navigate`, e),
              navigation.removeEventListener(`navigatesuccess`, t),
              navigation.removeEventListener(`navigateerror`, t),
              i !== null && (i(), (i = null)));
          }
        );
      }
    }
    function Ip(e) {
      this._internalRoot = e;
    }
    ((Lp.prototype.render = Ip.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(a(409));
        var n = t.current;
        rp(n, _u(), e, t, null, null);
      }),
      (Lp.prototype.unmount = Ip.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (rp(e.current, 2, null, e, null, null), wu(), (t[yt] = null));
          }
        }));
    function Lp(e) {
      this._internalRoot = e;
    }
    Lp.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = ht();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < Sp.length && t !== 0 && t < Sp[n].priority; n++);
        (Sp.splice(n, 0, e), n === 0 && Dp(e));
      }
    };
    var Rp = n.version;
    if (Rp !== `19.2.7`) throw Error(a(527, Rp, `19.2.7`));
    E.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(a(188))
          : ((e = Object.keys(e).join(`,`)), Error(a(268, e)));
      return ((e = d(t)), (e = e === null ? null : p(e)), (e = e === null ? null : e.stateNode), e);
    };
    var zp = {
      bundleType: 0,
      version: `19.2.7`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: w,
      reconcilerVersion: `19.2.7`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var Bp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Bp.isDisabled && Bp.supportsFiber)
        try {
          ((Ke = Bp.inject(zp)), (qe = Bp));
        } catch {}
    }
    e.hydrateRoot = function (e, t, n) {
      if (!o(e)) throw Error(a(299));
      var r = !1,
        i = ``,
        s = Qs,
        c = $s,
        l = ec,
        u = null;
      return (
        n != null &&
          (!0 === n.unstable_strictMode && (r = !0),
          n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (s = n.onUncaughtError),
          n.onCaughtError !== void 0 && (c = n.onCaughtError),
          n.onRecoverableError !== void 0 && (l = n.onRecoverableError),
          n.formState !== void 0 && (u = n.formState)),
        (t = tp(e, 1, !0, t, n ?? null, r, i, u, s, c, l, Fp)),
        (t.context = np(null)),
        (n = t.current),
        (r = _u()),
        (r = pt(r)),
        (i = Za(r)),
        (i.callback = null),
        Qa(n, i, r),
        (n = r),
        (t.current.lanes = n),
        ct(t, n),
        od(t),
        (e[yt] = t.current),
        Td(e),
        new Lp(t)
      );
    };
  }),
  g = u((e, t) => {
    function n() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = h()));
  }),
  _ = `__TSS_CONTEXT`,
  v = Symbol.for(`TSS_SERVER_FUNCTION`),
  y = `application/x-tss-framed`,
  b = { JSON: 0, CHUNK: 1, END: 2, ERROR: 3 };
`${y}`;
var x = /;\s*v=(\d+)/;
function ee(e) {
  let t = e.match(x);
  return t ? parseInt(t[1], 10) : void 0;
}
function S(e) {
  let t = ee(e);
  if (t !== void 0 && t !== 1)
    throw Error(
      `Incompatible framed protocol version: server=${t}, client=1. Please ensure client and server are using compatible versions.`,
    );
}
var te = () => window.__TSS_START_OPTIONS__;
function ne(e) {
  return e[e.length - 1];
}
function re(e) {
  return typeof e == `function`;
}
function ie(e, t) {
  return re(e) ? e(t) : e;
}
var C = Object.prototype.hasOwnProperty,
  ae = Object.prototype.propertyIsEnumerable;
function oe(e) {
  for (let t in e) if (C.call(e, t)) return !0;
  return !1;
}
var se = () => Object.create(null),
  ce = (e, t) => le(e, t, se);
function le(e, t, n = () => ({}), r = 0) {
  if (e === t) return e;
  if (r > 500) return t;
  let i = t,
    a = E(e) && E(i);
  if (!a && !(de(e) && de(i))) return i;
  let o = a ? e : ue(e);
  if (!o) return i;
  let s = a ? i : ue(i);
  if (!s) return i;
  let c = o.length,
    l = s.length,
    u = a ? Array(l) : n(),
    d = 0;
  for (let t = 0; t < l; t++) {
    let o = a ? t : s[t],
      l = e[o],
      f = i[o];
    if (l === f) {
      ((u[o] = l), (a ? t < c : C.call(e, o)) && d++);
      continue;
    }
    if (l === null || f === null || typeof l != `object` || typeof f != `object`) {
      u[o] = f;
      continue;
    }
    let p = le(l, f, n, r + 1);
    ((u[o] = p), p === l && d++);
  }
  return c === l && d === c ? e : u;
}
function ue(e) {
  let t = Object.getOwnPropertyNames(e);
  for (let n of t) if (!ae.call(e, n)) return !1;
  let n = Object.getOwnPropertySymbols(e);
  if (n.length === 0) return t;
  let r = t;
  for (let t of n) {
    if (!ae.call(e, t)) return !1;
    r.push(t);
  }
  return r;
}
function de(e) {
  if (!w(e)) return !1;
  let t = e.constructor;
  if (t === void 0) return !0;
  let n = t.prototype;
  return !(!w(n) || !n.hasOwnProperty(`isPrototypeOf`));
}
function w(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function E(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function fe(e, t, n) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return !1;
    for (let r = 0, i = e.length; r < i; r++) if (!fe(e[r], t[r], n)) return !1;
    return !0;
  }
  if (de(e) && de(t)) {
    let r = n?.ignoreUndefined ?? !0;
    if (n?.partial) {
      for (let i in t) if ((!r || t[i] !== void 0) && !fe(e[i], t[i], n)) return !1;
      return !0;
    }
    let i = 0;
    if (!r) i = Object.keys(e).length;
    else for (let t in e) e[t] !== void 0 && i++;
    let a = 0;
    for (let o in t) if ((!r || t[o] !== void 0) && (a++, a > i || !fe(e[o], t[o], n))) return !1;
    return i === a;
  }
  return !1;
}
function pe(e) {
  let t,
    n,
    r = new Promise((e, r) => {
      ((t = e), (n = r));
    });
  return (
    (r.status = `pending`),
    (r.resolve = (n) => {
      ((r.status = `resolved`), (r.value = n), t(n), e?.(n));
    }),
    (r.reject = (e) => {
      ((r.status = `rejected`), n(e));
    }),
    r
  );
}
function me(e) {
  return typeof e?.message == `string`
    ? e.message.startsWith(`Failed to fetch dynamically imported module`) ||
        e.message.startsWith(`error loading dynamically imported module`) ||
        e.message.startsWith(`Importing a module script failed`)
    : !1;
}
function he(e) {
  return !!(e && typeof e == `object` && typeof e.then == `function`);
}
function ge(e) {
  return e.replace(/[\x00-\x1f\x7f]/g, ``);
}
function D(e) {
  let t;
  try {
    t = decodeURI(e);
  } catch {
    t = e.replaceAll(/%[0-9A-F]{2}/gi, (e) => {
      try {
        return decodeURI(e);
      } catch {
        return e;
      }
    });
  }
  return ge(t);
}
var _e = [`http:`, `https:`, `mailto:`, `tel:`];
function ve(e, t) {
  if (!e) return !1;
  try {
    let n = new URL(e);
    return !t.has(n.protocol);
  } catch {
    return !1;
  }
}
var ye = {
    "&": `\\u0026`,
    ">": `\\u003e`,
    "<": `\\u003c`,
    "\u2028": `\\u2028`,
    "\u2029": `\\u2029`,
  },
  be = /[&><\u2028\u2029]/g;
function xe(e) {
  return e.replace(be, (e) => ye[e]);
}
function Se(e) {
  if (!e || (!/[%\\\x00-\x1f\x7f]/.test(e) && !e.startsWith(`//`)))
    return { path: e, handledProtocolRelativeURL: !1 };
  let t = /%25|%5C/gi,
    n = 0,
    r = ``,
    i;
  for (; (i = t.exec(e)) !== null; ) ((r += D(e.slice(n, i.index)) + i[0]), (n = t.lastIndex));
  r += D(n ? e.slice(n) : e);
  let a = !1;
  return (
    r.startsWith(`//`) && ((a = !0), (r = `/` + r.replace(/^\/+/, ``))),
    { path: r, handledProtocolRelativeURL: a }
  );
}
function Ce(e) {
  return /\s|[^\u0000-\u007F]/.test(e) ? e.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent) : e;
}
function we(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function Te() {
  throw Error(`Invariant failed`);
}
function Ee(e) {
  let t = new Map(),
    n,
    r,
    i = (e) => {
      e.next &&
        (e.prev
          ? ((e.prev.next = e.next),
            (e.next.prev = e.prev),
            (e.next = void 0),
            r && ((r.next = e), (e.prev = r)))
          : ((e.next.prev = void 0),
            (n = e.next),
            (e.next = void 0),
            r && ((e.prev = r), (r.next = e))),
        (r = e));
    };
  return {
    get(e) {
      let n = t.get(e);
      if (n) return (i(n), n.value);
    },
    set(a, o) {
      if (t.size >= e && n) {
        let e = n;
        (t.delete(e.key),
          e.next && ((n = e.next), (e.next.prev = void 0)),
          e === r && (r = void 0));
      }
      let s = t.get(a);
      if (s) ((s.value = o), i(s));
      else {
        let e = { key: a, value: o, prev: r };
        (r && (r.next = e), (r = e), (n ||= e), t.set(a, e));
      }
    },
    clear() {
      (t.clear(), (n = void 0), (r = void 0));
    },
  };
}
var De = 4,
  Oe = 5;
function ke(e) {
  let t = e.indexOf(`{`);
  if (t === -1) return null;
  let n = e.indexOf(`}`, t);
  return n === -1 || t + 1 >= e.length ? null : [t, n];
}
function Ae(e, t, n = new Uint16Array(6)) {
  let r = e.indexOf(`/`, t),
    i = r === -1 ? e.length : r,
    a = e.substring(t, i);
  if (!a || !a.includes(`$`))
    return ((n[0] = 0), (n[1] = t), (n[2] = t), (n[3] = i), (n[4] = i), (n[5] = i), n);
  if (a === `$`) {
    let r = e.length;
    return ((n[0] = 2), (n[1] = t), (n[2] = t), (n[3] = r), (n[4] = r), (n[5] = r), n);
  }
  if (a.charCodeAt(0) === 36)
    return ((n[0] = 1), (n[1] = t), (n[2] = t + 1), (n[3] = i), (n[4] = i), (n[5] = i), n);
  let o = ke(a);
  if (o) {
    let [r, s] = o,
      c = a.charCodeAt(r + 1);
    if (c === 45) {
      if (r + 2 < a.length && a.charCodeAt(r + 2) === 36) {
        let e = r + 3,
          a = s;
        if (e < a)
          return (
            (n[0] = 3),
            (n[1] = t + r),
            (n[2] = t + e),
            (n[3] = t + a),
            (n[4] = t + s + 1),
            (n[5] = i),
            n
          );
      }
    } else if (c === 36) {
      let a = r + 1,
        o = r + 2;
      return o === s
        ? ((n[0] = 2),
          (n[1] = t + r),
          (n[2] = t + a),
          (n[3] = t + o),
          (n[4] = t + s + 1),
          (n[5] = e.length),
          n)
        : ((n[0] = 1),
          (n[1] = t + r),
          (n[2] = t + o),
          (n[3] = t + s),
          (n[4] = t + s + 1),
          (n[5] = i),
          n);
    }
  }
  return ((n[0] = 0), (n[1] = t), (n[2] = t), (n[3] = i), (n[4] = i), (n[5] = i), n);
}
function je(e, t, n, r, i, a, o) {
  o?.(n);
  let s = r;
  {
    let r = n.fullPath ?? n.from,
      o = r.length,
      c = n.options?.caseSensitive ?? e,
      l = n.options?.params?.parse ?? n.options?.parseParams;
    for (; s < o; ) {
      let e = Ae(r, s, t),
        o,
        u = s,
        d = e[5];
      switch (((s = d + 1), a++, e[0])) {
        case 0: {
          let t = r.substring(e[2], e[3]);
          if (c) {
            let e = i.static?.get(t);
            if (e) o = e;
            else {
              i.static ??= new Map();
              let e = Pe(n.fullPath ?? n.from);
              ((e.parent = i), (e.depth = a), (o = e), i.static.set(t, e));
            }
          } else {
            let e = t.toLowerCase(),
              r = i.staticInsensitive?.get(e);
            if (r) o = r;
            else {
              i.staticInsensitive ??= new Map();
              let t = Pe(n.fullPath ?? n.from);
              ((t.parent = i), (t.depth = a), (o = t), i.staticInsensitive.set(e, t));
            }
          }
          break;
        }
        case 1: {
          let t = r.substring(u, e[1]),
            s = r.substring(e[4], d),
            f = c && !!(t || s),
            p = t ? (f ? t : t.toLowerCase()) : void 0,
            m = s ? (f ? s : s.toLowerCase()) : void 0,
            h =
              !l &&
              i.dynamic?.find(
                (e) => !e.parse && e.caseSensitive === f && e.prefix === p && e.suffix === m,
              );
          if (h) o = h;
          else {
            let e = Fe(1, n.fullPath ?? n.from, f, p, m);
            ((o = e), (e.depth = a), (e.parent = i), (i.dynamic ??= []), i.dynamic.push(e));
          }
          break;
        }
        case 3: {
          let t = r.substring(u, e[1]),
            s = r.substring(e[4], d),
            f = c && !!(t || s),
            p = t ? (f ? t : t.toLowerCase()) : void 0,
            m = s ? (f ? s : s.toLowerCase()) : void 0,
            h =
              !l &&
              i.optional?.find(
                (e) => !e.parse && e.caseSensitive === f && e.prefix === p && e.suffix === m,
              );
          if (h) o = h;
          else {
            let e = Fe(3, n.fullPath ?? n.from, f, p, m);
            ((o = e), (e.parent = i), (e.depth = a), (i.optional ??= []), i.optional.push(e));
          }
          break;
        }
        case 2: {
          let t = r.substring(u, e[1]),
            s = r.substring(e[4], d),
            l = c && !!(t || s),
            f = t ? (l ? t : t.toLowerCase()) : void 0,
            p = s ? (l ? s : s.toLowerCase()) : void 0,
            m = Fe(2, n.fullPath ?? n.from, l, f, p);
          ((o = m), (m.parent = i), (m.depth = a), (i.wildcard ??= []), i.wildcard.push(m));
        }
      }
      i = o;
    }
    if (l && n.children && !n.isRoot && n.id && n.id.charCodeAt(n.id.lastIndexOf(`/`) + 1) === 95) {
      let e = Pe(n.fullPath ?? n.from);
      ((e.kind = Oe),
        (e.parent = i),
        a++,
        (e.depth = a),
        (i.pathless ??= []),
        i.pathless.push(e),
        (i = e));
    }
    let u = (n.path || !n.children) && !n.isRoot;
    if (u && r.endsWith(`/`)) {
      let e = Pe(n.fullPath ?? n.from);
      ((e.kind = De), (e.parent = i), a++, (e.depth = a), (i.index = e), (i = e));
    }
    ((i.parse = l ?? null),
      (i.priority = n.options?.params?.priority ?? 0),
      u && !i.route && ((i.route = n), (i.fullPath = n.fullPath ?? n.from)));
  }
  if (n.children) for (let r of n.children) je(e, t, r, s, i, a, o);
}
function Me(e, t) {
  if (e.parse && !t.parse) return -1;
  if (!e.parse && t.parse) return 1;
  if (e.parse && t.parse && (e.priority || t.priority)) return t.priority - e.priority;
  if (e.prefix && t.prefix && e.prefix !== t.prefix) {
    if (e.prefix.startsWith(t.prefix)) return -1;
    if (t.prefix.startsWith(e.prefix)) return 1;
  }
  if (e.suffix && t.suffix && e.suffix !== t.suffix) {
    if (e.suffix.endsWith(t.suffix)) return -1;
    if (t.suffix.endsWith(e.suffix)) return 1;
  }
  return e.prefix && !t.prefix
    ? -1
    : !e.prefix && t.prefix
      ? 1
      : e.suffix && !t.suffix
        ? -1
        : !e.suffix && t.suffix
          ? 1
          : e.caseSensitive && !t.caseSensitive
            ? -1
            : !e.caseSensitive && t.caseSensitive
              ? 1
              : 0;
}
function Ne(e) {
  if (e.pathless) for (let t of e.pathless) Ne(t);
  if (e.static) for (let t of e.static.values()) Ne(t);
  if (e.staticInsensitive) for (let t of e.staticInsensitive.values()) Ne(t);
  if (e.dynamic?.length) {
    e.dynamic.sort(Me);
    for (let t of e.dynamic) Ne(t);
  }
  if (e.optional?.length) {
    e.optional.sort(Me);
    for (let t of e.optional) Ne(t);
  }
  if (e.wildcard?.length) {
    e.wildcard.sort(Me);
    for (let t of e.wildcard) Ne(t);
  }
}
function Pe(e) {
  return {
    kind: 0,
    depth: 0,
    pathless: null,
    index: null,
    static: null,
    staticInsensitive: null,
    dynamic: null,
    optional: null,
    wildcard: null,
    route: null,
    fullPath: e,
    parent: null,
    parse: null,
    priority: 0,
  };
}
function Fe(e, t, n, r, i) {
  return {
    kind: e,
    depth: 0,
    pathless: null,
    index: null,
    static: null,
    staticInsensitive: null,
    dynamic: null,
    optional: null,
    wildcard: null,
    route: null,
    fullPath: t,
    parent: null,
    parse: null,
    priority: 0,
    caseSensitive: n,
    prefix: r,
    suffix: i,
  };
}
function Ie(e, t) {
  let n = Pe(`/`),
    r = new Uint16Array(6);
  for (let t of e) je(!1, r, t, 1, n, 0);
  (Ne(n), (t.masksTree = n), (t.flatCache = Ee(1e3)));
}
function Le(e, t) {
  e ||= `/`;
  let n = t.flatCache.get(e);
  if (n) return n;
  let r = He(e, t.masksTree);
  return (t.flatCache.set(e, r), r);
}
function Re(e, t, n, r, i) {
  ((e ||= `/`), (r ||= `/`));
  let a = t ? `case\0${e}` : e,
    o = i.singleCache.get(a);
  return (
    o || ((o = Pe(`/`)), je(t, new Uint16Array(6), { from: e }, 1, o, 0), i.singleCache.set(a, o)),
    He(r, o, n)
  );
}
function ze(e, t, n = !1) {
  let r = n ? e : `nofuzz\0${e}`,
    i = t.matchCache.get(r);
  if (i !== void 0) return i;
  e ||= `/`;
  let a;
  try {
    a = He(e, t.segmentTree, n);
  } catch (e) {
    if (e instanceof URIError) a = null;
    else throw e;
  }
  return (a && (a.branch = We(a.route)), t.matchCache.set(r, a), a);
}
function Be(e) {
  return e === `/` ? e : e.replace(/\/{1,}$/, ``);
}
function Ve(e, t = !1, n) {
  let r = Pe(e.fullPath),
    i = new Uint16Array(6),
    a = {},
    o = {},
    s = 0;
  return (
    je(t, i, e, 1, r, 0, (e) => {
      if ((n?.(e, s), e.id in a && Te(), (a[e.id] = e), s !== 0 && e.path)) {
        let t = Be(e.fullPath);
        (!o[t] || e.fullPath.endsWith(`/`)) && (o[t] = e);
      }
      s++;
    }),
    Ne(r),
    {
      processedTree: {
        segmentTree: r,
        singleCache: Ee(1e3),
        matchCache: Ee(1e3),
        flatCache: null,
        masksTree: null,
      },
      routesById: a,
      routesByPath: o,
    }
  );
}
function He(e, t, n = !1) {
  let r = e.split(`/`),
    i = Ke(e, r, t, n);
  if (!i) return null;
  let [a] = Ue(e, r, i);
  return { route: i.node.route, rawParams: a };
}
function Ue(e, t, n) {
  let r = Ge(n.node),
    i = null,
    a = Object.create(null),
    o = n.extract?.part ?? 0,
    s = n.extract?.node ?? 0,
    c = n.extract?.path ?? 0,
    l = n.extract?.segment ?? 0;
  for (; s < r.length; o++, s++, c++, l++) {
    let u = r[s];
    if (u.kind === De) break;
    if (u.kind === Oe) {
      (l--, o--, c--);
      continue;
    }
    let d = t[o],
      f = c;
    if ((d && (c += d.length), u.kind === 1)) {
      i ??= n.node.fullPath.split(`/`);
      let e = i[l],
        t = u.prefix?.length ?? 0;
      if (e.charCodeAt(t) === 123) {
        let n = u.suffix?.length ?? 0,
          r = e.substring(t + 2, e.length - n - 1),
          i = d.substring(t, d.length - n);
        a[r] = decodeURIComponent(i);
      } else {
        let t = e.substring(1);
        a[t] = decodeURIComponent(d);
      }
    } else if (u.kind === 3) {
      if (n.skipped & (1 << s)) {
        (o--, (c = f - 1));
        continue;
      }
      i ??= n.node.fullPath.split(`/`);
      let e = i[l],
        t = u.prefix?.length ?? 0,
        r = u.suffix?.length ?? 0,
        p = e.substring(t + 3, e.length - r - 1),
        m = u.suffix || u.prefix ? d.substring(t, d.length - r) : d;
      m && (a[p] = decodeURIComponent(m));
    } else if (u.kind === 2) {
      let t = u,
        n = e.substring(f + (t.prefix?.length ?? 0), e.length - (t.suffix?.length ?? 0)),
        r = decodeURIComponent(n);
      ((a[`*`] = r), (a._splat = r));
      break;
    }
  }
  return (
    n.rawParams && Object.assign(a, n.rawParams),
    [a, { part: o, node: s, path: c, segment: l }]
  );
}
function We(e) {
  let t = [e];
  for (; e.parentRoute; ) ((e = e.parentRoute), t.push(e));
  return (t.reverse(), t);
}
function Ge(e) {
  let t = Array(e.depth + 1);
  do ((t[e.depth] = e), (e = e.parent));
  while (e);
  return t;
}
function Ke(e, t, n, r) {
  if (e === `/` && n.index) return { node: n.index, skipped: 0 };
  let i = !ne(t),
    a = i && e !== `/`,
    o = t.length - +!!i,
    s = [{ node: n, index: 1, skipped: 0, depth: 1, statics: 0, dynamics: 0, optionals: 0 }],
    c = null,
    l = null;
  for (; s.length; ) {
    let n = s.pop(),
      { node: i, index: u, skipped: d, depth: f, statics: p, dynamics: m, optionals: h } = n,
      { extract: g, rawParams: _ } = n;
    if (i.kind === 2 && i.route && !Xe(l, n)) continue;
    if (i.parse) {
      if (!Ye(e, t, n)) continue;
      ((_ = n.rawParams), (g = n.extract));
    }
    r && i.route && i.kind !== De && Xe(c, n) && (c = n);
    let v = u === o;
    if (
      v &&
      (i.route && (!a || i.kind === De || i.kind === 2) && Xe(l, n) && (l = n),
      !i.optional && !i.wildcard && !i.index && !i.pathless)
    )
      continue;
    let y = v ? void 0 : t[u],
      b;
    if (v && i.index) {
      let n = {
          node: i.index,
          index: u,
          skipped: d,
          depth: f + 1,
          statics: p,
          dynamics: m,
          optionals: h,
          extract: g,
          rawParams: _,
        },
        r = !0;
      if ((i.index.parse && (Ye(e, t, n) || (r = !1)), r)) {
        if (!m && !h && !d && Je(p, o)) return n;
        Xe(l, n) && (l = n);
      }
    }
    if (i.wildcard)
      for (let e = i.wildcard.length - 1; e >= 0; e--) {
        let n = i.wildcard[e],
          { prefix: r, suffix: a } = n;
        if (!(r && (v || !(n.caseSensitive ? y : (b ??= y.toLowerCase())).startsWith(r)))) {
          if (a) {
            if (v) continue;
            let e = t.slice(u).join(`/`).slice(-a.length);
            if ((n.caseSensitive ? e : e.toLowerCase()) !== a) continue;
          }
          s.push({
            node: n,
            index: o,
            skipped: d,
            depth: f + 1,
            statics: p,
            dynamics: m,
            optionals: h,
            extract: g,
            rawParams: _,
          });
        }
      }
    if (i.optional) {
      let e = d | (1 << f),
        t = f + 1;
      for (let n = i.optional.length - 1; n >= 0; n--) {
        let r = i.optional[n];
        s.push({
          node: r,
          index: u,
          skipped: e,
          depth: t,
          statics: p,
          dynamics: m,
          optionals: h,
          extract: g,
          rawParams: _,
        });
      }
      if (!v)
        for (let e = i.optional.length - 1; e >= 0; e--) {
          let n = i.optional[e],
            { prefix: r, suffix: a } = n;
          if (r || a) {
            let e = n.caseSensitive ? y : (b ??= y.toLowerCase());
            if ((r && !e.startsWith(r)) || (a && !e.endsWith(a))) continue;
          }
          s.push({
            node: n,
            index: u + 1,
            skipped: d,
            depth: t,
            statics: p,
            dynamics: m,
            optionals: h + qe(o, u),
            extract: g,
            rawParams: _,
          });
        }
    }
    if (!v && i.dynamic && y)
      for (let e = i.dynamic.length - 1; e >= 0; e--) {
        let t = i.dynamic[e],
          { prefix: n, suffix: r } = t;
        if (n || r) {
          let e = t.caseSensitive ? y : (b ??= y.toLowerCase());
          if ((n && !e.startsWith(n)) || (r && !e.endsWith(r))) continue;
        }
        s.push({
          node: t,
          index: u + 1,
          skipped: d,
          depth: f + 1,
          statics: p,
          dynamics: m + qe(o, u),
          optionals: h,
          extract: g,
          rawParams: _,
        });
      }
    if (!v && i.staticInsensitive) {
      let e = i.staticInsensitive.get((b ??= y.toLowerCase()));
      e &&
        s.push({
          node: e,
          index: u + 1,
          skipped: d,
          depth: f + 1,
          statics: p + qe(o, u),
          dynamics: m,
          optionals: h,
          extract: g,
          rawParams: _,
        });
    }
    if (!v && i.static) {
      let e = i.static.get(y);
      e &&
        s.push({
          node: e,
          index: u + 1,
          skipped: d,
          depth: f + 1,
          statics: p + qe(o, u),
          dynamics: m,
          optionals: h,
          extract: g,
          rawParams: _,
        });
    }
    if (i.pathless) {
      let e = f + 1;
      for (let t = i.pathless.length - 1; t >= 0; t--) {
        let n = i.pathless[t];
        s.push({
          node: n,
          index: u,
          skipped: d,
          depth: e,
          statics: p,
          dynamics: m,
          optionals: h,
          extract: g,
          rawParams: _,
        });
      }
    }
  }
  if (l) return l;
  if (r && c) {
    let n = c.index;
    for (let e = 0; e < c.index; e++) n += t[e].length;
    let r = n === e.length ? `/` : e.slice(n);
    return ((c.rawParams ??= Object.create(null)), (c.rawParams[`**`] = decodeURIComponent(r)), c);
  }
  return null;
}
function qe(e, t) {
  return 2 ** (e - t - 1);
}
function Je(e, t) {
  return e === 2 ** (t - 1) - 1;
}
function Ye(e, t, n) {
  let r, i;
  try {
    [r, i] = Ue(e, t, n);
  } catch {
    return null;
  }
  if (((n.rawParams = r), (n.extract = i), !n.node.parse)) return !0;
  try {
    if (n.node.parse(r) === !1) return null;
  } catch {}
  return !0;
}
function Xe(e, t) {
  return e
    ? t.statics > e.statics ||
        (t.statics === e.statics &&
          (t.dynamics > e.dynamics ||
            (t.dynamics === e.dynamics &&
              (t.optionals > e.optionals ||
                (t.optionals === e.optionals &&
                  ((t.node.kind === De) > (e.node.kind === De) ||
                    ((t.node.kind === De) == (e.node.kind === De) && t.depth > e.depth)))))))
    : !0;
}
function Ze(e) {
  return Qe(e.filter((e) => e !== void 0).join(`/`));
}
function Qe(e) {
  return e.replace(/\/{2,}/g, `/`);
}
function $e(e) {
  return e === `/` ? e : e.replace(/^\/{1,}/, ``);
}
function et(e) {
  let t = e.length;
  return t > 1 && e[t - 1] === `/` ? e.replace(/\/{1,}$/, ``) : e;
}
function tt(e) {
  return et($e(e));
}
function nt(e, t) {
  return e?.endsWith(`/`) && e !== `/` && e !== `${t}/` ? e.slice(0, -1) : e;
}
function rt(e, t, n) {
  return nt(e, n) === nt(t, n);
}
function it({ base: e, to: t, trailingSlash: n = `never`, cache: r }) {
  let i = t.startsWith(`/`),
    a = !i && t === `.`,
    o;
  if (r) {
    o = i ? t : a ? e : e + `\0` + t;
    let n = r.get(o);
    if (n) return n;
  }
  let s;
  if (a) s = e.split(`/`);
  else if (i) s = t.split(`/`);
  else {
    for (s = e.split(`/`); s.length > 1 && ne(s) === ``; ) s.pop();
    let n = t.split(`/`);
    for (let e = 0, t = n.length; e < t; e++) {
      let r = n[e];
      r === ``
        ? e
          ? e === t - 1 && s.push(r)
          : (s = [r])
        : r === `..`
          ? s.pop()
          : r === `.` || s.push(r);
    }
  }
  s.length > 1 && (ne(s) === `` ? n === `never` && s.pop() : n === `always` && s.push(``));
  let c = Qe(s.join(`/`)) || `/`;
  return (o && r && r.set(o, c), c);
}
function at(e) {
  let t = new Map(e.map((e) => [encodeURIComponent(e), e])),
    n = Array.from(t.keys())
      .map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`))
      .join(`|`),
    r = new RegExp(n, `g`);
  return (e) => e.replace(r, (e) => t.get(e) ?? e);
}
function ot(e, t, n) {
  let r = t[e];
  return typeof r == `string`
    ? e === `_splat`
      ? /^[a-zA-Z0-9\-._~!/]*$/.test(r)
        ? r
        : r
            .split(`/`)
            .map((e) => ct(e, n))
            .join(`/`)
      : ct(r, n)
    : r;
}
function st({ path: e, params: t, decoder: n, ...r }) {
  let i = !1,
    a = Object.create(null);
  if (!e || e === `/`) return { interpolatedPath: `/`, usedParams: a, isMissingParams: i };
  if (!e.includes(`$`)) return { interpolatedPath: e, usedParams: a, isMissingParams: i };
  let o = e.length,
    s = 0,
    c,
    l = ``;
  for (; s < o; ) {
    let r = s;
    c = Ae(e, r, c);
    let o = c[5];
    if (((s = o + 1), r === o)) continue;
    let u = c[0];
    if (u === 0) {
      l += `/` + e.substring(r, o);
      continue;
    }
    if (u === 2) {
      let s = t._splat;
      ((a._splat = s), (a[`*`] = s));
      let u = e.substring(r, c[1]),
        d = e.substring(c[4], o);
      if (!s) {
        ((i = !0), (u || d) && (l += `/` + u + d));
        continue;
      }
      let f = ot(`_splat`, t, n);
      l += `/` + u + f + d;
      continue;
    }
    if (u === 1) {
      let s = e.substring(c[2], c[3]);
      (!i && !(s in t) && (i = !0), (a[s] = t[s]));
      let u = e.substring(r, c[1]),
        d = e.substring(c[4], o),
        f = ot(s, t, n) ?? `undefined`;
      l += `/` + u + f + d;
      continue;
    }
    if (u === 3) {
      let i = e.substring(c[2], c[3]),
        s = t[i];
      if (s == null) continue;
      a[i] = s;
      let u = e.substring(r, c[1]),
        d = e.substring(c[4], o),
        f = ot(i, t, n) ?? ``;
      l += `/` + u + f + d;
      continue;
    }
  }
  return (
    e.endsWith(`/`) && (l += `/`),
    { usedParams: a, interpolatedPath: l || `/`, isMissingParams: i }
  );
}
function ct(e, t) {
  let n = encodeURIComponent(e);
  return t?.(n) ?? n;
}
function lt(e) {
  return e?.isNotFound === !0;
}
function ut(e, t = String) {
  let n = new URLSearchParams();
  for (let r in e) {
    let i = e[r];
    i !== void 0 && n.set(r, t(i));
  }
  return n.toString();
}
function dt(e) {
  return e ? (e === `false` ? !1 : e === `true` ? !0 : e * 0 == 0 && +e + `` === e ? +e : e) : ``;
}
function ft(e) {
  let t = new URLSearchParams(e),
    n = Object.create(null);
  for (let [e, r] of t.entries()) {
    let t = n[e];
    t == null ? (n[e] = dt(r)) : Array.isArray(t) ? t.push(dt(r)) : (n[e] = [t, dt(r)]);
  }
  return n;
}
var pt = ht(JSON.parse),
  mt = gt(JSON.stringify, JSON.parse);
function ht(e) {
  return (t) => {
    t[0] === `?` && (t = t.substring(1));
    let n = ft(t);
    for (let t in n) {
      let r = n[t];
      if (typeof r == `string`)
        try {
          n[t] = e(r);
        } catch {}
    }
    return n;
  };
}
function gt(e, t) {
  let n = typeof t == `function`;
  function r(r) {
    if (typeof r == `object` && r)
      try {
        return e(r);
      } catch {}
    else if (n && typeof r == `string`)
      try {
        return (t(r), e(r));
      } catch {}
    return r;
  }
  return (e) => {
    let t = ut(e, r);
    return t ? `?${t}` : ``;
  };
}
var _t = `__root__`;
function vt(e) {
  if (
    ((e.statusCode = e.statusCode || e.code || 307),
    !e._builtLocation && !e.reloadDocument && typeof e.href == `string`)
  )
    try {
      (new URL(e.href), (e.reloadDocument = !0));
    } catch {}
  let t = new Headers(e.headers);
  e.href && t.get(`Location`) === null && t.set(`Location`, e.href);
  let n = new Response(null, { status: e.statusCode, headers: t });
  if (((n.options = e), e.throw)) throw n;
  return n;
}
function O(e) {
  return e instanceof Response && !!e.options;
}
function yt(e) {
  if (typeof e == `object` && e && e.isSerializedRedirect) return vt(e);
}
var bt = (e) => {
    if (!e.rendered) return ((e.rendered = !0), e.onReady?.());
  },
  xt = (e) =>
    e.stores.matchesId.get().some((t) => e.stores.matchStores.get(t)?.get()._forcePending),
  St = (e, t) => !!(e.preload && !e.router.stores.matchStores.has(t)),
  Ct = (e, t, n = !0) => {
    let r = { ...(e.router.options.context ?? {}) },
      i = n ? t : t - 1;
    for (let t = 0; t <= i; t++) {
      let n = e.matches[t];
      if (!n) continue;
      let i = e.router.getMatch(n.id);
      i && Object.assign(r, i.__routeContext, i.__beforeLoadContext);
    }
    return r;
  },
  wt = (e, t) => {
    if (!e.matches.length) return;
    let n = t.routeId,
      r = e.matches.findIndex((t) => t.routeId === e.router.routeTree.id),
      i = r >= 0 ? r : 0,
      a = n
        ? e.matches.findIndex((e) => e.routeId === n)
        : (e.firstBadMatchIndex ?? e.matches.length - 1);
    a < 0 && (a = i);
    for (let t = a; t >= 0; t--) {
      let n = e.matches[t];
      if (e.router.looseRoutesById[n.routeId].options.notFoundComponent) return t;
    }
    return n ? a : i;
  },
  Tt = (e, t, n) => {
    if (!(!O(n) && !lt(n)))
      throw O(n) && n.redirectHandled && !n.options.reloadDocument
        ? n
        : (t &&
            (t._nonReactive.beforeLoadPromise?.resolve(),
            t._nonReactive.loaderPromise?.resolve(),
            (t._nonReactive.beforeLoadPromise = void 0),
            (t._nonReactive.loaderPromise = void 0),
            (t._nonReactive.error = n),
            e.updateMatch(t.id, (r) => ({
              ...r,
              status: O(n)
                ? `redirected`
                : lt(n)
                  ? `notFound`
                  : r.status === `pending`
                    ? `success`
                    : r.status,
              context: Ct(e, t.index),
              isFetching: !1,
              error: n,
            })),
            lt(n) && !n.routeId && (n.routeId = t.routeId),
            t._nonReactive.loadPromise?.resolve()),
          O(n) &&
            ((e.rendered = !0),
            (n.options._fromLocation = e.location),
            (n.redirectHandled = !0),
            (n = e.router.resolveRedirect(n))),
          n);
  },
  Et = (e, t) => {
    let n = e.router.getMatch(t);
    return !!(!n || n._nonReactive.dehydrated);
  },
  Dt = (e, t, n) => {
    let r = Ct(e, n);
    e.updateMatch(t, (e) => ({ ...e, context: r }));
  },
  Ot = (e, t, n) => {
    let { id: r, routeId: i } = e.matches[t],
      a = e.router.looseRoutesById[i];
    if (n instanceof Promise) throw n;
    ((e.firstBadMatchIndex ??= t), Tt(e, e.router.getMatch(r), n));
    try {
      a.options.onError?.(n);
    } catch (t) {
      ((n = t), Tt(e, e.router.getMatch(r), n));
    }
    (e.updateMatch(
      r,
      (e) => (
        e._nonReactive.beforeLoadPromise?.resolve(),
        (e._nonReactive.beforeLoadPromise = void 0),
        e._nonReactive.loadPromise?.resolve(),
        {
          ...e,
          error: n,
          status: `error`,
          isFetching: !1,
          updatedAt: Date.now(),
          abortController: new AbortController(),
        }
      ),
    ),
      !e.preload && !O(n) && !lt(n) && (e.serialError ??= n));
  },
  kt = (e, t, n, r) => {
    if (r._nonReactive.pendingTimeout !== void 0) return;
    let i = n.options.pendingMs ?? e.router.options.defaultPendingMs;
    if (
      e.onReady &&
      !St(e, t) &&
      (n.options.loader || n.options.beforeLoad || Bt(n)) &&
      typeof i == `number` &&
      i !== 1 / 0 &&
      (n.options.pendingComponent ?? e.router.options?.defaultPendingComponent)
    ) {
      let t = setTimeout(() => {
        bt(e);
      }, i);
      r._nonReactive.pendingTimeout = t;
    }
  },
  At = (e, t, n) => {
    let r = e.router.getMatch(t);
    if (!r._nonReactive.beforeLoadPromise && !r._nonReactive.loaderPromise) return;
    kt(e, t, n, r);
    let i = () => {
      let n = e.router.getMatch(t);
      n.preload && (n.status === `redirected` || n.status === `notFound`) && Tt(e, n, n.error);
    };
    return r._nonReactive.beforeLoadPromise ? r._nonReactive.beforeLoadPromise.then(i) : i();
  },
  jt = (e, t, n, r) => {
    let i = e.router.getMatch(t),
      a = i._nonReactive.loadPromise;
    i._nonReactive.loadPromise = pe(() => {
      (a?.resolve(), (a = void 0));
    });
    let { paramsError: o, searchError: s } = i;
    (o && Ot(e, n, o), s && Ot(e, n, s), kt(e, t, r, i));
    let c = new AbortController(),
      l = !1,
      u = () => {
        l ||
          ((l = !0),
          e.updateMatch(t, (e) => ({
            ...e,
            isFetching: `beforeLoad`,
            fetchCount: e.fetchCount + 1,
            abortController: c,
          })));
      },
      d = () => {
        (i._nonReactive.beforeLoadPromise?.resolve(),
          (i._nonReactive.beforeLoadPromise = void 0),
          e.updateMatch(t, (e) => ({ ...e, isFetching: !1 })));
      };
    if (!r.options.beforeLoad) {
      e.router.batch(() => {
        (u(), d());
      });
      return;
    }
    i._nonReactive.beforeLoadPromise = pe();
    let f = { ...Ct(e, n, !1), ...i.__routeContext },
      { search: p, params: m, cause: h } = i,
      g = St(e, t),
      _ = {
        search: p,
        abortController: c,
        params: m,
        preload: g,
        context: f,
        location: e.location,
        navigate: (t) => e.router.navigate({ ...t, _fromLocation: e.location }),
        buildLocation: e.router.buildLocation,
        cause: g ? `preload` : h,
        matches: e.matches,
        routeId: r.id,
        ...e.router.options.additionalContext,
      },
      v = (r) => {
        if (r === void 0) {
          e.router.batch(() => {
            (u(), d());
          });
          return;
        }
        ((O(r) || lt(r)) && (u(), Ot(e, n, r)),
          e.router.batch(() => {
            (u(), e.updateMatch(t, (e) => ({ ...e, __beforeLoadContext: r })), d());
          }));
      },
      y;
    try {
      if (((y = r.options.beforeLoad(_)), he(y)))
        return (
          u(),
          y
            .catch((t) => {
              Ot(e, n, t);
            })
            .then(v)
        );
    } catch (t) {
      (u(), Ot(e, n, t));
    }
    v(y);
  },
  Mt = (e, t) => {
    let { id: n, routeId: r } = e.matches[t],
      i = e.router.looseRoutesById[r],
      a = () => s(),
      o = () => jt(e, n, t, i),
      s = () => {
        if (Et(e, n)) return;
        let t = At(e, n, i);
        return he(t) ? t.then(o) : o();
      };
    return a();
  },
  Nt = (e, t, n) => {
    let r = e.router.getMatch(t);
    if (!r || (!n.options.head && !n.options.scripts && !n.options.headers)) return;
    let i = {
      ssr: e.router.options.ssr,
      matches: e.matches,
      match: r,
      params: r.params,
      loaderData: r.loaderData,
    };
    return Promise.all([n.options.head?.(i), n.options.scripts?.(i), n.options.headers?.(i)]).then(
      ([e, t, n]) => ({
        meta: e?.meta,
        links: e?.links,
        headScripts: e?.scripts,
        headers: n,
        scripts: t,
        styles: e?.styles,
      }),
    );
  },
  Pt = (e, t, n, r, i) => {
    let a = t[r - 1],
      { params: o, loaderDeps: s, abortController: c, cause: l } = e.router.getMatch(n),
      u = Ct(e, r),
      d = St(e, n);
    return {
      params: o,
      deps: s,
      preload: !!d,
      parentMatchPromise: a,
      abortController: c,
      context: u,
      location: e.location,
      navigate: (t) => e.router.navigate({ ...t, _fromLocation: e.location }),
      cause: d ? `preload` : l,
      route: i,
      ...e.router.options.additionalContext,
    };
  },
  Ft = async (e, t, n, r, i) => {
    try {
      let a = e.router.getMatch(n);
      try {
        zt(i);
        let o = i.options.loader,
          s = typeof o == `function` ? o : o?.handler,
          c = s?.(Pt(e, t, n, r, i)),
          l = !!s && he(c);
        if (
          ((l ||
            i._lazyPromise ||
            i._componentsPromise ||
            i.options.head ||
            i.options.scripts ||
            i.options.headers ||
            a._nonReactive.minPendingPromise) &&
            e.updateMatch(n, (e) => ({ ...e, isFetching: `loader` })),
          s)
        ) {
          let t = l ? await c : c;
          (Tt(e, e.router.getMatch(n), t),
            t !== void 0 && e.updateMatch(n, (e) => ({ ...e, loaderData: t })));
        }
        i._lazyPromise && (await i._lazyPromise);
        let u = a._nonReactive.minPendingPromise;
        (u && (await u),
          i._componentsPromise && (await i._componentsPromise),
          e.updateMatch(n, (t) => ({
            ...t,
            error: void 0,
            context: Ct(e, r),
            status: `success`,
            isFetching: !1,
            updatedAt: Date.now(),
          })));
      } catch (t) {
        let o = t;
        if (o?.name === `AbortError`) {
          if (a.abortController.signal.aborted) {
            (a._nonReactive.loaderPromise?.resolve(), (a._nonReactive.loaderPromise = void 0));
            return;
          }
          e.updateMatch(n, (t) => ({
            ...t,
            status: t.status === `pending` ? `success` : t.status,
            isFetching: !1,
            context: Ct(e, r),
          }));
          return;
        }
        let s = a._nonReactive.minPendingPromise;
        (s && (await s),
          lt(t) && (await i.options.notFoundComponent?.preload?.()),
          Tt(e, e.router.getMatch(n), t));
        try {
          i.options.onError?.(t);
        } catch (t) {
          ((o = t), Tt(e, e.router.getMatch(n), t));
        }
        (!O(o) && !lt(o) && (await zt(i, [`errorComponent`])),
          e.updateMatch(n, (t) => ({
            ...t,
            error: o,
            context: Ct(e, r),
            status: `error`,
            isFetching: !1,
          })));
      }
    } catch (t) {
      let r = e.router.getMatch(n);
      (r && (r._nonReactive.loaderPromise = void 0), Tt(e, r, t));
    }
  },
  It = async (e, t, n) => {
    async function r(r, a, c, l, d) {
      let f = Date.now() - a.updatedAt,
        p = r
          ? (d.options.preloadStaleTime ?? e.router.options.defaultPreloadStaleTime ?? 3e4)
          : (d.options.staleTime ?? e.router.options.defaultStaleTime ?? 0),
        m = d.options.shouldReload,
        h = typeof m == `function` ? m(Pt(e, t, i, n, d)) : m,
        { status: g, invalid: _ } = l,
        v = f >= p && (!!e.forceStaleReload || l.cause === `enter` || (c !== void 0 && c !== l.id));
      ((o = g === `success` && (_ || (h ?? v))),
        (r && d.options.preload === !1) ||
          (o && !e.sync && u
            ? ((s = !0),
              (async () => {
                try {
                  await Ft(e, t, i, n, d);
                  let r = e.router.getMatch(i);
                  (r._nonReactive.loaderPromise?.resolve(),
                    r._nonReactive.loadPromise?.resolve(),
                    (r._nonReactive.loaderPromise = void 0),
                    (r._nonReactive.loadPromise = void 0));
                } catch (t) {
                  O(t) && (await e.router.navigate(t.options));
                }
              })())
            : g !== `success` || o
              ? await Ft(e, t, i, n, d)
              : Dt(e, i, n)));
    }
    let { id: i, routeId: a } = e.matches[n],
      o = !1,
      s = !1,
      c = e.router.looseRoutesById[a],
      l = c.options.loader,
      u =
        ((typeof l == `function` ? void 0 : l?.staleReloadMode) ??
          e.router.options.defaultStaleReloadMode) !== `blocking`;
    if (Et(e, i)) {
      if (!e.router.getMatch(i)) return e.matches[n];
      Dt(e, i, n);
    } else {
      let t = e.router.getMatch(i),
        o = e.router.stores.matchesId.get()[n],
        s =
          ((o && e.router.stores.matchStores.get(o)) || null)?.routeId === a
            ? o
            : e.router.stores.matches.get().find((e) => e.routeId === a)?.id,
        l = St(e, i);
      if (t._nonReactive.loaderPromise) {
        if (t.status === `success` && !e.sync && !t.preload && u) return t;
        await t._nonReactive.loaderPromise;
        let n = e.router.getMatch(i),
          a = n._nonReactive.error || n.error;
        (a && Tt(e, n, a), n.status === `pending` && (await r(l, t, s, n, c)));
      } else {
        let n = l && !e.router.stores.matchStores.has(i),
          a = e.router.getMatch(i);
        ((a._nonReactive.loaderPromise = pe()),
          n !== a.preload && e.updateMatch(i, (e) => ({ ...e, preload: n })),
          await r(l, t, s, a, c));
      }
    }
    let d = e.router.getMatch(i);
    (s ||
      (d._nonReactive.loaderPromise?.resolve(),
      d._nonReactive.loadPromise?.resolve(),
      (d._nonReactive.loadPromise = void 0)),
      clearTimeout(d._nonReactive.pendingTimeout),
      (d._nonReactive.pendingTimeout = void 0),
      s || (d._nonReactive.loaderPromise = void 0),
      (d._nonReactive.dehydrated = void 0));
    let f = s ? d.isFetching : !1;
    return f !== d.isFetching || d.invalid !== !1
      ? (e.updateMatch(i, (e) => ({ ...e, isFetching: f, invalid: !1 })), e.router.getMatch(i))
      : d;
  };
async function Lt(e) {
  let t = e,
    n = [];
  xt(t.router) && bt(t);
  let r;
  for (let e = 0; e < t.matches.length; e++) {
    try {
      let n = Mt(t, e);
      he(n) && (await n);
    } catch (e) {
      if (O(e)) throw e;
      if (lt(e)) r = e;
      else if (!t.preload) throw e;
      break;
    }
    if (t.serialError || t.firstBadMatchIndex != null) break;
  }
  let i = t.firstBadMatchIndex ?? t.matches.length,
    a = r && !t.preload ? wt(t, r) : void 0,
    o = r && t.preload ? 0 : a === void 0 ? i : Math.min(a + 1, i),
    s,
    c;
  for (let e = 0; e < o; e++) n.push(It(t, n, e));
  try {
    await Promise.all(n);
  } catch {
    let e = await Promise.allSettled(n);
    for (let t of e) {
      if (t.status !== `rejected`) continue;
      let e = t.reason;
      if (O(e)) throw e;
      lt(e) ? (s ??= e) : (c ??= e);
    }
    if (c !== void 0) throw c;
  }
  let l = s ?? (r && !t.preload ? r : void 0),
    u = t.firstBadMatchIndex === void 0 ? t.matches.length - 1 : t.firstBadMatchIndex;
  if (!l && r && t.preload) return t.matches;
  if (l) {
    let e = wt(t, l);
    e === void 0 && Te();
    let n = t.matches[e],
      r = t.router.looseRoutesById[n.routeId],
      i = t.router.options?.defaultNotFoundComponent;
    (!r.options.notFoundComponent && i && (r.options.notFoundComponent = i),
      (l.routeId = n.routeId));
    let a = n.routeId === t.router.routeTree.id;
    (t.updateMatch(n.id, (e) => ({
      ...e,
      ...(a
        ? { status: `success`, globalNotFound: !0, error: void 0 }
        : { status: `notFound`, error: l }),
      isFetching: !1,
    })),
      (u = e),
      await zt(r, [`notFoundComponent`]));
  } else if (!t.preload) {
    let e = t.matches[0];
    e.globalNotFound ||
      (t.router.getMatch(e.id)?.globalNotFound &&
        t.updateMatch(e.id, (e) => ({ ...e, globalNotFound: !1, error: void 0 })));
  }
  if (t.serialError && t.firstBadMatchIndex !== void 0) {
    let e = t.router.looseRoutesById[t.matches[t.firstBadMatchIndex].routeId];
    await zt(e, [`errorComponent`]);
  }
  for (let e = 0; e <= u; e++) {
    let { id: n, routeId: r } = t.matches[e],
      i = t.router.looseRoutesById[r];
    try {
      let e = Nt(t, n, i);
      if (e) {
        let r = await e;
        t.updateMatch(n, (e) => ({ ...e, ...r }));
      }
    } catch (e) {
      console.error(`Error executing head for route ${r}:`, e);
    }
  }
  let d = bt(t);
  if ((he(d) && (await d), l)) throw l;
  if (t.serialError && !t.preload && !t.onReady) throw t.serialError;
  return t.matches;
}
function Rt(e, t) {
  let n = t.map((t) => e.options[t]?.preload?.()).filter(Boolean);
  if (n.length !== 0) return Promise.all(n);
}
function zt(e, t = Vt) {
  !e._lazyLoaded &&
    e._lazyPromise === void 0 &&
    (e.lazyFn
      ? (e._lazyPromise = e.lazyFn().then((t) => {
          let { id: n, ...r } = t.options;
          (Object.assign(e.options, r), (e._lazyLoaded = !0), (e._lazyPromise = void 0));
        }))
      : (e._lazyLoaded = !0));
  let n = () =>
    e._componentsLoaded
      ? void 0
      : t === Vt
        ? (() => {
            if (e._componentsPromise === void 0) {
              let t = Rt(e, Vt);
              t
                ? (e._componentsPromise = t.then(() => {
                    ((e._componentsLoaded = !0), (e._componentsPromise = void 0));
                  }))
                : (e._componentsLoaded = !0);
            }
            return e._componentsPromise;
          })()
        : Rt(e, t);
  return e._lazyPromise ? e._lazyPromise.then(n) : n();
}
function Bt(e) {
  for (let t of Vt) if (e.options[t]?.preload) return !0;
  return !1;
}
var Vt = [`component`, `errorComponent`, `pendingComponent`, `notFoundComponent`];
function Ht(e) {
  return {
    input: ({ url: t }) => {
      for (let n of e) t = Wt(n, t);
      return t;
    },
    output: ({ url: t }) => {
      for (let n = e.length - 1; n >= 0; n--) t = Gt(e[n], t);
      return t;
    },
  };
}
function Ut(e) {
  let t = tt(e.basepath),
    n = `/${t}`,
    r = e.caseSensitive ? n : n.toLowerCase(),
    i = `${r}/`;
  return {
    input: ({ url: t }) => {
      let a = e.caseSensitive ? t.pathname : t.pathname.toLowerCase();
      return (
        a === r ? (t.pathname = `/`) : a.startsWith(i) && (t.pathname = t.pathname.slice(n.length)),
        t
      );
    },
    output: ({ url: e }) => ((e.pathname = Ze([`/`, t, e.pathname])), e),
  };
}
function Wt(e, t) {
  let n = e?.input?.({ url: t });
  if (n) {
    if (typeof n == `string`) return new URL(n);
    if (n instanceof URL) return n;
  }
  return t;
}
function Gt(e, t) {
  let n = e?.output?.({ url: t });
  if (n) {
    if (typeof n == `string`) return new URL(n);
    if (n instanceof URL) return n;
  }
  return t;
}
function Kt(e, t) {
  let { createMutableStore: n, createReadonlyStore: r, batch: i, init: a } = t,
    o = new Map(),
    s = new Map(),
    c = new Map(),
    l = n(e.status),
    u = n(e.loadedAt),
    d = n(e.isLoading),
    f = n(e.isTransitioning),
    p = n(e.location),
    m = n(e.resolvedLocation),
    h = n(e.statusCode),
    g = n(e.redirect),
    _ = n([]),
    v = n([]),
    y = n([]),
    b = r(() => qt(o, _.get())),
    x = r(() => qt(s, v.get())),
    ee = r(() => qt(c, y.get())),
    S = r(() => _.get()[0]),
    te = r(() => _.get().some((e) => o.get(e)?.get().status === `pending`)),
    ne = r(() => ({
      locationHref: p.get().href,
      resolvedLocationHref: m.get()?.href,
      status: l.get(),
    })),
    re = r(() => ({
      status: l.get(),
      loadedAt: u.get(),
      isLoading: d.get(),
      isTransitioning: f.get(),
      matches: b.get(),
      location: p.get(),
      resolvedLocation: m.get(),
      statusCode: h.get(),
      redirect: g.get(),
    })),
    ie = Ee(64);
  function C(e) {
    let t = ie.get(e);
    return (
      t ||
        ((t = r(() => {
          let t = _.get();
          for (let n of t) {
            let t = o.get(n);
            if (t && t.routeId === e) return t.get();
          }
        })),
        ie.set(e, t)),
      t
    );
  }
  let ae = {
    status: l,
    loadedAt: u,
    isLoading: d,
    isTransitioning: f,
    location: p,
    resolvedLocation: m,
    statusCode: h,
    redirect: g,
    matchesId: _,
    pendingIds: v,
    cachedIds: y,
    matches: b,
    pendingMatches: x,
    cachedMatches: ee,
    firstId: S,
    hasPending: te,
    matchRouteDeps: ne,
    matchStores: o,
    pendingMatchStores: s,
    cachedMatchStores: c,
    __store: re,
    getRouteMatchStore: C,
    setMatches: oe,
    setPending: se,
    setCached: ce,
  };
  (oe(e.matches), a?.(ae));
  function oe(e) {
    Jt(e, o, _, n, i);
  }
  function se(e) {
    Jt(e, s, v, n, i);
  }
  function ce(e) {
    Jt(e, c, y, n, i);
  }
  return ae;
}
function qt(e, t) {
  let n = [];
  for (let r of t) {
    let t = e.get(r);
    t && n.push(t.get());
  }
  return n;
}
function Jt(e, t, n, r, i) {
  let a = e.map((e) => e.id),
    o = new Set(a);
  i(() => {
    for (let e of t.keys()) o.has(e) || t.delete(e);
    for (let n of e) {
      let e = t.get(n.id);
      if (!e) {
        let e = r(n);
        ((e.routeId = n.routeId), t.set(n.id, e));
        continue;
      }
      ((e.routeId = n.routeId), e.get() !== n && e.set(n));
    }
    we(n.get(), a) || n.set(a);
  });
}
var Yt = `__TSR_index`,
  Xt = `popstate`,
  Zt = `beforeunload`;
function Qt(e) {
  let t = e.getLocation(),
    n = new Set(),
    r = (r) => {
      ((t = e.getLocation()), n.forEach((e) => e({ location: t, action: r })));
    },
    i = (n) => {
      (e.notifyOnIndexChange ?? !0) ? r(n) : (t = e.getLocation());
    },
    a = async ({ task: n, navigateOpts: r, ...i }) => {
      if (r?.ignoreBlocker ?? !1) {
        n();
        return;
      }
      let a = e.getBlockers?.() ?? [],
        o = i.type === `PUSH` || i.type === `REPLACE`;
      if (typeof document < `u` && a.length && o)
        for (let n of a) {
          let r = nn(i.path, i.state);
          if (await n.blockerFn({ currentLocation: t, nextLocation: r, action: i.type })) {
            e.onBlocked?.();
            return;
          }
        }
      n();
    };
  return {
    get location() {
      return t;
    },
    get length() {
      return e.getLength();
    },
    subscribers: n,
    subscribe: (e) => (
      n.add(e),
      () => {
        n.delete(e);
      }
    ),
    push: (n, i, o) => {
      let s = t.state[Yt];
      ((i = $t(s + 1, i)),
        a({
          task: () => {
            (e.pushState(n, i), r({ type: `PUSH` }));
          },
          navigateOpts: o,
          type: `PUSH`,
          path: n,
          state: i,
        }));
    },
    replace: (n, i, o) => {
      let s = t.state[Yt];
      ((i = $t(s, i)),
        a({
          task: () => {
            (e.replaceState(n, i), r({ type: `REPLACE` }));
          },
          navigateOpts: o,
          type: `REPLACE`,
          path: n,
          state: i,
        }));
    },
    go: (t, n) => {
      a({
        task: () => {
          (e.go(t), i({ type: `GO`, index: t }));
        },
        navigateOpts: n,
        type: `GO`,
      });
    },
    back: (t) => {
      a({
        task: () => {
          (e.back(t?.ignoreBlocker ?? !1), i({ type: `BACK` }));
        },
        navigateOpts: t,
        type: `BACK`,
      });
    },
    forward: (t) => {
      a({
        task: () => {
          (e.forward(t?.ignoreBlocker ?? !1), i({ type: `FORWARD` }));
        },
        navigateOpts: t,
        type: `FORWARD`,
      });
    },
    canGoBack: () => t.state[Yt] !== 0,
    createHref: (t) => e.createHref(t),
    block: (t) => {
      if (!e.setBlockers) return () => {};
      let n = e.getBlockers?.() ?? [];
      return (
        e.setBlockers([...n, t]),
        () => {
          let n = e.getBlockers?.() ?? [];
          e.setBlockers?.(n.filter((e) => e !== t));
        }
      );
    },
    flush: () => e.flush?.(),
    destroy: () => e.destroy?.(),
    notify: r,
  };
}
function $t(e, t) {
  t ||= {};
  let n = rn();
  return { ...t, key: n, __TSR_key: n, [Yt]: e };
}
function en(e) {
  let t = e?.window ?? (typeof document < `u` ? window : void 0),
    n = t.history.pushState,
    r = t.history.replaceState,
    i = [],
    a = () => i,
    o = (e) => (i = e),
    s = e?.createHref ?? ((e) => e),
    c =
      e?.parseLocation ??
      (() => nn(`${t.location.pathname}${t.location.search}${t.location.hash}`, t.history.state));
  if (!t.history.state?.__TSR_key && !t.history.state?.key) {
    let e = rn();
    t.history.replaceState({ [Yt]: 0, key: e, __TSR_key: e }, ``);
  }
  let l = c(),
    u,
    d = !1,
    f = !1,
    p = !1,
    m = !1,
    h = () => l,
    g,
    _,
    v = () => {
      g &&
        ((S._ignoreSubscribers = !0),
        (g.isPush ? t.history.pushState : t.history.replaceState)(g.state, ``, g.href),
        (S._ignoreSubscribers = !1),
        (g = void 0),
        (_ = void 0),
        (u = void 0));
    },
    y = (e, t, n) => {
      let r = s(t);
      (_ || (u = l),
        (l = nn(t, n)),
        (g = { href: r, state: n, isPush: g?.isPush || e === `push` }),
        (_ ||= Promise.resolve().then(() => v())));
    },
    b = (e) => {
      ((l = c()), S.notify({ type: e }));
    },
    x = async () => {
      if (f) {
        f = !1;
        return;
      }
      let e = c(),
        n = e.state[Yt] - l.state[Yt],
        r = n === 1,
        i = n === -1,
        o = (!r && !i) || d;
      d = !1;
      let s = o ? `GO` : i ? `BACK` : `FORWARD`,
        u = o ? { type: `GO`, index: n } : { type: i ? `BACK` : `FORWARD` };
      if (p) p = !1;
      else {
        let n = a();
        if (typeof document < `u` && n.length) {
          for (let r of n)
            if (await r.blockerFn({ currentLocation: l, nextLocation: e, action: s })) {
              ((f = !0), t.history.go(1), S.notify(u));
              return;
            }
        }
      }
      ((l = c()), S.notify(u));
    },
    ee = (e) => {
      if (m) {
        m = !1;
        return;
      }
      let t = !1,
        n = a();
      if (typeof document < `u` && n.length)
        for (let e of n) {
          let n = e.enableBeforeUnload ?? !0;
          if (n === !0) {
            t = !0;
            break;
          }
          if (typeof n == `function` && n() === !0) {
            t = !0;
            break;
          }
        }
      if (t) return (e.preventDefault(), (e.returnValue = ``));
    },
    S = Qt({
      getLocation: h,
      getLength: () => t.history.length,
      pushState: (e, t) => y(`push`, e, t),
      replaceState: (e, t) => y(`replace`, e, t),
      back: (e) => (e && (p = !0), (m = !0), t.history.back()),
      forward: (e) => {
        (e && (p = !0), (m = !0), t.history.forward());
      },
      go: (e) => {
        ((d = !0), t.history.go(e));
      },
      createHref: (e) => s(e),
      flush: v,
      destroy: () => {
        ((t.history.pushState = n),
          (t.history.replaceState = r),
          t.removeEventListener(Zt, ee, { capture: !0 }),
          t.removeEventListener(Xt, x));
      },
      onBlocked: () => {
        u && l !== u && (l = u);
      },
      getBlockers: a,
      setBlockers: o,
      notifyOnIndexChange: !1,
    });
  return (
    t.addEventListener(Zt, ee, { capture: !0 }),
    t.addEventListener(Xt, x),
    (t.history.pushState = function (...e) {
      let r = n.apply(t.history, e);
      return (S._ignoreSubscribers || b(`PUSH`), r);
    }),
    (t.history.replaceState = function (...e) {
      let n = r.apply(t.history, e);
      return (S._ignoreSubscribers || b(`REPLACE`), n);
    }),
    S
  );
}
function tn(e) {
  let t = e.replace(/[\x00-\x1f\x7f]/g, ``);
  return (t.startsWith(`//`) && (t = `/` + t.replace(/^\/+/, ``)), t);
}
function nn(e, t) {
  let n = tn(e),
    r = n.indexOf(`#`),
    i = n.indexOf(`?`),
    a = rn();
  return {
    href: n,
    pathname: n.substring(0, r > 0 ? (i > 0 ? Math.min(r, i) : r) : i > 0 ? i : n.length),
    hash: r > -1 ? n.substring(r) : ``,
    search: i > -1 ? n.slice(i, r === -1 ? void 0 : r) : ``,
    state: t || { [Yt]: 0, key: a, __TSR_key: a },
  };
}
function rn() {
  return (Math.random() + 1).toString(36).substring(7);
}
function an(e) {
  return e instanceof Error ? { name: e.name, message: e.message } : { data: e };
}
function on(e, t) {
  let n = t,
    r = e;
  return {
    fromLocation: n,
    toLocation: r,
    pathChanged: n?.pathname !== r.pathname,
    hrefChanged: n?.href !== r.href,
    hashChanged: n?.hash !== r.hash,
  };
}
var sn = new WeakMap(),
  cn = class {
    constructor(e, t) {
      ((this.tempLocationKey = `${Math.round(Math.random() * 1e7)}`),
        (this._scroll = { next: !0 }),
        (this.shouldViewTransition = void 0),
        (this.isViewTransitionTypesSupported = void 0),
        (this.subscribers = new Set()),
        (this.routeBranchCache = new WeakMap()),
        (this.startTransition = (e) => e()),
        (this.update = (e) => {
          let t = this.options,
            n = this.basepath ?? t?.basepath ?? `/`,
            r = this.basepath === void 0,
            i = t?.rewrite;
          if (
            ((this.options = { ...t, ...e }),
            (this.isServer = this.options.isServer ?? typeof document > `u`),
            (this.protocolAllowlist = new Set(this.options.protocolAllowlist)),
            this.options.pathParamsAllowedCharacters &&
              (this.pathParamsDecoder = at(this.options.pathParamsAllowedCharacters)),
            (!this.history || (this.options.history && this.options.history !== this.history)) &&
              (this.options.history
                ? (this.history = this.options.history)
                : (this.history = en())),
            (this.origin = this.options.origin),
            this.origin ||
              (window?.origin && window.origin !== `null`
                ? (this.origin = window.origin)
                : (this.origin = `http://localhost`)),
            this.history && this.updateLatestLocation(),
            this.options.routeTree !== this.routeTree)
          ) {
            this.routeTree = this.options.routeTree;
            let e;
            ((this.resolvePathCache = Ee(1e3)), (e = this.buildRouteTree()), this.setRoutes(e));
          }
          if (!this.stores && this.latestLocation) {
            let e = this.getStoreConfig(this);
            ((this.batch = e.batch), (this.stores = Kt(dn(this.latestLocation), e)), jn(this));
          }
          let a = !1,
            o = this.options.basepath ?? `/`,
            s = this.options.rewrite;
          if (r || n !== o || i !== s) {
            this.basepath = o;
            let e = [],
              t = tt(o);
            (t && t !== `/` && e.push(Ut({ basepath: o })),
              s && e.push(s),
              (this.rewrite = e.length === 0 ? void 0 : e.length === 1 ? e[0] : Ht(e)),
              this.history && this.updateLatestLocation(),
              (a = !0));
          }
          (a && this.stores && this.stores.location.set(this.latestLocation),
            typeof window < `u` &&
              `CSS` in window &&
              typeof window.CSS?.supports == `function` &&
              (this.isViewTransitionTypesSupported = window.CSS.supports(
                `selector(:active-view-transition-type(a))`,
              )));
        }),
        (this.updateLatestLocation = () => {
          this.latestLocation = this.parseLocation(this.history.location, this.latestLocation);
        }),
        (this.buildRouteTree = () => {
          let e = Ve(this.routeTree, this.options.caseSensitive, (e, t) => {
            e.init({ originalIndex: t });
          });
          return (this.options.routeMasks && Ie(this.options.routeMasks, e.processedTree), e);
        }),
        (this.subscribe = (e, t) => {
          let n = { eventType: e, fn: t };
          return (
            this.subscribers.add(n),
            () => {
              this.subscribers.delete(n);
            }
          );
        }),
        (this.emit = (e) => {
          this.subscribers.forEach((t) => {
            t.eventType === e.type && t.fn(e);
          });
        }),
        (this.parseLocation = (e, t) => {
          let n = ({ pathname: e, search: n, hash: r, href: i, state: a }) => {
              if (!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(e)) {
                let i = this.options.parseSearch(n),
                  o = this.options.stringifySearch(i);
                return {
                  href: e + o + r,
                  publicHref: e + o + r,
                  pathname: Se(e).path,
                  external: !1,
                  searchStr: o,
                  search: ce(t?.search, i),
                  hash: Se(r.slice(1)).path,
                  state: le(t?.state, a),
                };
              }
              let o = new URL(i, this.origin),
                s = Wt(this.rewrite, o),
                c = this.options.parseSearch(s.search),
                l = this.options.stringifySearch(c);
              return (
                (s.search = l),
                {
                  href: s.href.replace(s.origin, ``),
                  publicHref: i,
                  pathname: Se(s.pathname).path,
                  external: !!this.rewrite && s.origin !== this.origin,
                  searchStr: l,
                  search: ce(t?.search, c),
                  hash: Se(s.hash.slice(1)).path,
                  state: le(t?.state, a),
                }
              );
            },
            r = n(e),
            { __tempLocation: i, __tempKey: a } = r.state;
          if (i && (!a || a === this.tempLocationKey)) {
            let e = n(i);
            return (
              (e.state.key = r.state.key),
              (e.state.__TSR_key = r.state.__TSR_key),
              delete e.state.__tempLocation,
              { ...e, maskedLocation: r }
            );
          }
          return r;
        }),
        (this.resolvePathWithBase = (e, t) =>
          it({
            base: e,
            to: t.includes(`//`) ? Qe(t) : t,
            trailingSlash: this.options.trailingSlash,
            cache: this.resolvePathCache,
          })),
        (this.matchRoutes = (e, t, n) =>
          typeof e == `string`
            ? this.matchRoutesInternal({ pathname: e, search: t }, n)
            : this.matchRoutesInternal(e, t)),
        (this.getMatchedRoutes = (e) =>
          pn({ pathname: e, routesById: this.routesById, processedTree: this.processedTree })),
        (this.cancelMatch = (e) => {
          let t = this.getMatch(e);
          t &&
            (t.abortController.abort(),
            clearTimeout(t._nonReactive.pendingTimeout),
            (t._nonReactive.pendingTimeout = void 0));
        }),
        (this.cancelMatches = () => {
          (this.stores.pendingIds.get().forEach((e) => {
            this.cancelMatch(e);
          }),
            this.stores.matchesId.get().forEach((e) => {
              if (this.stores.pendingMatchStores.has(e)) return;
              let t = this.stores.matchStores.get(e)?.get();
              t && (t.status === `pending` || t.isFetching === `loader`) && this.cancelMatch(e);
            }));
        }),
        (this.buildLocation = (e) => {
          let t = (t = {}) => {
              let n = t._fromLocation || this.pendingBuiltLocation || this.latestLocation,
                r = this.matchRoutesLightweight(n);
              t.from;
              let i = t.unsafeRelative === `path` ? n.pathname : (t.from ?? r.fullPath),
                a = t.to ? `${t.to}` : void 0,
                o = r.search,
                s = Object.assign(Object.create(null), r.params),
                c = a?.charCodeAt(0) === 47 ? `/` : this.resolvePathWithBase(i, `.`),
                l = a ? this.resolvePathWithBase(c, a) : c,
                u =
                  t.params === !1 || t.params === null
                    ? Object.create(null)
                    : (t.params ?? !0) === !0
                      ? s
                      : Object.assign(s, ie(t.params, s)),
                d = this.routesByPath[et(l)],
                f;
              if (d) f = this.getRouteBranch(d);
              else if (l.includes(`$`)) f = [];
              else {
                let e = this.getMatchedRoutes(l);
                ((f = e.matchedRoutes),
                  this.options.notFoundRoute &&
                    (!e.foundRoute || (e.foundRoute.path !== `/` && e.routeParams[`**`])) &&
                    (f = [...f, this.options.notFoundRoute]));
              }
              if (f.length && oe(u))
                for (let e of f) {
                  let t = e.options.params?.stringify ?? e.options.stringifyParams;
                  if (t)
                    try {
                      Object.assign(u, t(u));
                    } catch {}
                }
              let p = e.leaveParams
                  ? l
                  : Se(
                      st({
                        path: l,
                        params: u,
                        decoder: this.pathParamsDecoder,
                        server: this.isServer,
                      }).interpolatedPath,
                    ).path,
                m = o;
              if (e._includeValidateSearch && this.options.search?.strict) {
                let e = {};
                (f.forEach((t) => {
                  if (t.options.validateSearch)
                    try {
                      Object.assign(e, fn(t.options.validateSearch, { ...e, ...m }));
                    } catch {}
                }),
                  (m = e));
              }
              ((m = mn({
                search: m,
                dest: t,
                destRoutes: f,
                _includeValidateSearch: e._includeValidateSearch,
              })),
                (m = ce(o, m)));
              let h = this.options.stringifySearch(m),
                g = t.hash === !0 ? n.hash : t.hash ? ie(t.hash, n.hash) : void 0,
                _ = g ? `#${g}` : ``,
                v = t.state === !0 ? n.state : t.state ? ie(t.state, n.state) : {};
              v = le(n.state, v);
              let y = `${p}${h}${_}`,
                b,
                x,
                ee = !1;
              if (this.rewrite) {
                let e = new URL(y, this.origin),
                  t = Gt(this.rewrite, e);
                ((b = e.href.replace(e.origin, ``)),
                  t.origin === this.origin
                    ? (x = t.pathname + t.search + t.hash)
                    : ((x = t.href), (ee = !0)));
              } else ((b = Ce(y)), (x = b));
              return {
                publicHref: x,
                href: b,
                pathname: p,
                search: m,
                searchStr: h,
                state: v,
                hash: g ?? ``,
                external: ee,
                unmaskOnReload: t.unmaskOnReload,
              };
            },
            n = (n = {}, r) => {
              let i = t(n),
                a = r ? t(r) : void 0;
              if (!a) {
                let n = Object.create(null);
                if (this.options.routeMasks) {
                  let o = Le(i.pathname, this.processedTree);
                  if (o) {
                    Object.assign(n, o.rawParams);
                    let { from: i, params: s, ...c } = o.route,
                      l =
                        s === !1 || s === null
                          ? Object.create(null)
                          : (s ?? !0) === !0
                            ? n
                            : Object.assign(n, ie(s, n));
                    ((r = { from: e.from, ...c, params: l }), (a = t(r)));
                  }
                }
              }
              return (a && (i.maskedLocation = a), i);
            };
          return e.mask ? n(e, { from: e.from, ...e.mask }) : n(e);
        }),
        (this.commitLocation = async ({ viewTransition: e, ignoreBlocker: t, ...n }) => {
          let r,
            i = () => {
              let e = [`key`, `__TSR_key`, `__TSR_index`, `__hashScrollIntoViewOptions`];
              e.forEach((e) => {
                n.state[e] = this.latestLocation.state[e];
              });
              let t = fe(n.state, this.latestLocation.state);
              return (
                e.forEach((e) => {
                  delete n.state[e];
                }),
                t
              );
            },
            a = et(this.latestLocation.href) === et(n.href),
            o = this.commitLocationPromise;
          if (
            ((this.commitLocationPromise = pe(() => {
              (o?.resolve(), (o = void 0));
            })),
            a && i())
          )
            this.load();
          else {
            let { maskedLocation: i, hashScrollIntoView: a, ...o } = n;
            (i &&
              ((o = {
                ...i,
                state: {
                  ...i.state,
                  __tempKey: void 0,
                  __tempLocation: {
                    ...o,
                    search: o.searchStr,
                    state: {
                      ...o.state,
                      __tempKey: void 0,
                      __tempLocation: void 0,
                      __TSR_key: void 0,
                      key: void 0,
                    },
                  },
                },
              }),
              (o.unmaskOnReload ?? this.options.unmaskOnReload ?? !1) &&
                (o.state.__tempKey = this.tempLocationKey)),
              (o.state.__hashScrollIntoViewOptions =
                a ?? this.options.defaultHashScrollIntoView ?? !0),
              (this.shouldViewTransition = e),
              (r = n.replace ? `REPLACE` : `PUSH`),
              this.history[r === `REPLACE` ? `replace` : `push`](o.publicHref, o.state, {
                ignoreBlocker: t,
              }));
          }
          return (
            (this._scroll.next = n.resetScroll ?? !0),
            this.history.subscribers.size || this.load(r ? { action: { type: r } } : void 0),
            this.commitLocationPromise
          );
        }),
        (this.buildAndCommitLocation = ({
          replace: e,
          resetScroll: t,
          hashScrollIntoView: n,
          viewTransition: r,
          ignoreBlocker: i,
          href: a,
          ...o
        } = {}) => {
          if (a) {
            let t = this.history.location.state.__TSR_index,
              n = nn(a, { __TSR_index: e ? t : t + 1 }),
              r = new URL(n.pathname, this.origin);
            ((o.to = Wt(this.rewrite, r).pathname),
              (o.search = this.options.parseSearch(n.search)),
              (o.hash = n.hash.slice(1)));
          }
          let s = this.buildLocation({ ...o, _includeValidateSearch: !0 });
          this.pendingBuiltLocation = s;
          let c = this.commitLocation({
            ...s,
            viewTransition: r,
            replace: e,
            resetScroll: t,
            hashScrollIntoView: n,
            ignoreBlocker: i,
          });
          return (
            Promise.resolve().then(() => {
              this.pendingBuiltLocation === s && (this.pendingBuiltLocation = void 0);
            }),
            c
          );
        }),
        (this.navigate = async ({ to: e, reloadDocument: t, href: n, publicHref: r, ...i }) => {
          let a = !1;
          if (n)
            try {
              (new URL(`${n}`), (a = !0));
            } catch {}
          if ((a && !t && (t = !0), t)) {
            if (e !== void 0 || !n) {
              let t = this.buildLocation({ to: e, ...i });
              ((n ??= t.publicHref), (r ??= t.publicHref));
            }
            let t = !a && r ? r : n;
            if (ve(t, this.protocolAllowlist)) return Promise.resolve();
            if (!i.ignoreBlocker) {
              let e = this.history.getBlockers?.() ?? [];
              for (let t of e)
                if (
                  t?.blockerFn &&
                  (await t.blockerFn({
                    currentLocation: this.latestLocation,
                    nextLocation: this.latestLocation,
                    action: `PUSH`,
                  }))
                )
                  return Promise.resolve();
            }
            return (
              i.replace ? window.location.replace(t) : (window.location.href = t),
              Promise.resolve()
            );
          }
          return this.buildAndCommitLocation({ ...i, href: n, to: e, _isNavigate: !0 });
        }),
        (this.beforeLoad = () => {
          (this.cancelMatches(), this.updateLatestLocation());
          let e = this.matchRoutes(this.latestLocation),
            t = this.stores.cachedMatches.get().filter((t) => !e.some((e) => e.id === t.id));
          this.batch(() => {
            (this.stores.status.set(`pending`),
              this.stores.statusCode.set(200),
              this.stores.isLoading.set(!0),
              this.stores.location.set(this.latestLocation),
              this.stores.setPending(e),
              this.stores.setCached(t));
          });
        }),
        (this.load = async (e) => {
          let t = e?.action?.type,
            n,
            r,
            i,
            a = this.stores.resolvedLocation.get() ?? this.stores.location.get();
          for (
            i = new Promise((o) => {
              this.startTransition(async () => {
                try {
                  (this.beforeLoad(),
                    t ? sn.set(this.latestLocation, t) : sn.delete(this.latestLocation));
                  let n = this.latestLocation,
                    r = on(n, this.stores.resolvedLocation.get());
                  (this.stores.redirect.get() || this.emit({ type: `onBeforeNavigate`, ...r }),
                    this.emit({ type: `onBeforeLoad`, ...r }),
                    await Lt({
                      router: this,
                      sync: e?.sync,
                      forceStaleReload: a.href === n.href,
                      matches: this.stores.pendingMatches.get(),
                      location: n,
                      updateMatch: this.updateMatch,
                      onReady: async () => {
                        this.startTransition(() => {
                          this.startViewTransition(async () => {
                            let e = null,
                              t = null,
                              n = null,
                              r = null;
                            this.batch(() => {
                              let i = this.stores.pendingMatches.get(),
                                a = i.length,
                                o = this.stores.matches.get();
                              e = a
                                ? o.filter((e) => !this.stores.pendingMatchStores.has(e.id))
                                : null;
                              let s = new Set();
                              for (let e of this.stores.pendingMatchStores.values())
                                e.routeId && s.add(e.routeId);
                              let c = new Set();
                              for (let e of this.stores.matchStores.values())
                                e.routeId && c.add(e.routeId);
                              ((t = a ? o.filter((e) => !s.has(e.routeId)) : null),
                                (n = a ? i.filter((e) => !c.has(e.routeId)) : null),
                                (r = a ? i.filter((e) => c.has(e.routeId)) : o),
                                this.stores.isLoading.set(!1),
                                this.stores.loadedAt.set(Date.now()),
                                a &&
                                  (this.stores.setMatches(i),
                                  this.stores.setPending([]),
                                  this.stores.setCached([
                                    ...this.stores.cachedMatches.get(),
                                    ...e.filter(
                                      (e) =>
                                        e.status !== `error` &&
                                        e.status !== `notFound` &&
                                        e.status !== `redirected`,
                                    ),
                                  ]),
                                  this.clearExpiredCache()));
                            });
                            for (let [e, i] of [
                              [t, `onLeave`],
                              [n, `onEnter`],
                              [r, `onStay`],
                            ])
                              if (e)
                                for (let t of e) this.looseRoutesById[t.routeId].options[i]?.(t);
                          });
                        });
                      },
                    }));
                } catch (e) {
                  O(e)
                    ? ((n = e), this.navigate({ ...n.options, replace: !0, ignoreBlocker: !0 }))
                    : lt(e) && (r = e);
                  let t = n
                    ? n.status
                    : r
                      ? 404
                      : this.stores.matches.get().some((e) => e.status === `error`)
                        ? 500
                        : 200;
                  this.batch(() => {
                    (this.stores.statusCode.set(t), this.stores.redirect.set(n));
                  });
                }
                (this.latestLoadPromise === i &&
                  (this.commitLocationPromise?.resolve(),
                  (this.latestLoadPromise = void 0),
                  (this.commitLocationPromise = void 0)),
                  o());
              });
            }),
              this.latestLoadPromise = i,
              await i;
            this.latestLoadPromise && i !== this.latestLoadPromise;
          )
            await this.latestLoadPromise;
          let o;
          (this.hasNotFoundMatch()
            ? (o = 404)
            : this.stores.matches.get().some((e) => e.status === `error`) && (o = 500),
            o !== void 0 && this.stores.statusCode.set(o));
        }),
        (this.startViewTransition = (e) => {
          let t = this.shouldViewTransition ?? this.options.defaultViewTransition;
          if (
            ((this.shouldViewTransition = void 0),
            t &&
              typeof document < `u` &&
              `startViewTransition` in document &&
              typeof document.startViewTransition == `function`)
          ) {
            let n;
            if (typeof t == `object` && this.isViewTransitionTypesSupported) {
              let r = this.latestLocation,
                i = this.stores.resolvedLocation.get(),
                a = typeof t.types == `function` ? t.types(on(r, i)) : t.types;
              if (a === !1) {
                e();
                return;
              }
              n = { update: e, types: a };
            } else n = e;
            document.startViewTransition(n);
          } else e();
        }),
        (this.updateMatch = (e, t) => {
          this.startTransition(() => {
            let n = this.stores.pendingMatchStores.get(e);
            if (n) {
              n.set(t);
              return;
            }
            let r = this.stores.matchStores.get(e);
            if (r) {
              r.set(t);
              return;
            }
            let i = this.stores.cachedMatchStores.get(e);
            if (i) {
              let n = t(i.get());
              n.status === `redirected`
                ? this.stores.cachedMatchStores.delete(e) &&
                  this.stores.cachedIds.set((t) => t.filter((t) => t !== e))
                : i.set(n);
            }
          });
        }),
        (this.getMatch = (e) =>
          this.stores.cachedMatchStores.get(e)?.get() ??
          this.stores.pendingMatchStores.get(e)?.get() ??
          this.stores.matchStores.get(e)?.get()),
        (this.invalidate = (e) => {
          let t = (t) =>
            (e?.filter?.(t) ?? !0)
              ? {
                  ...t,
                  invalid: !0,
                  ...(e?.forcePending || t.status === `error` || t.status === `notFound`
                    ? { status: `pending`, error: void 0 }
                    : void 0),
                }
              : t;
          return (
            this.batch(() => {
              (this.stores.setMatches(this.stores.matches.get().map(t)),
                this.stores.setCached(this.stores.cachedMatches.get().map(t)),
                this.stores.setPending(this.stores.pendingMatches.get().map(t)));
            }),
            (this.shouldViewTransition = !1),
            this.load({ sync: e?.sync })
          );
        }),
        (this.getParsedLocationHref = (e) => e.publicHref || `/`),
        (this.resolveRedirect = (e) => {
          let t = e.headers.get(`Location`);
          if (!e.options.href || e.options._builtLocation) {
            let t = e.options._builtLocation ?? this.buildLocation(e.options),
              n = this.getParsedLocationHref(t);
            ((e.options.href = n), e.headers.set(`Location`, n));
          } else if (t)
            try {
              let n = new URL(t);
              if (this.origin && n.origin === this.origin) {
                let t = n.pathname + n.search + n.hash;
                ((e.options.href = t), e.headers.set(`Location`, t));
              }
            } catch {}
          if (
            e.options.href &&
            !e.options._builtLocation &&
            ve(e.options.href, this.protocolAllowlist)
          )
            throw Error(`Redirect blocked: unsafe protocol`);
          return (e.headers.get(`Location`) || e.headers.set(`Location`, e.options.href), e);
        }),
        (this.clearCache = (e) => {
          let t = e?.filter;
          t === void 0
            ? this.stores.setCached([])
            : this.stores.setCached(this.stores.cachedMatches.get().filter((e) => !t(e)));
        }),
        (this.clearExpiredCache = () => {
          let e = Date.now();
          this.clearCache({
            filter: (t) => {
              let n = this.looseRoutesById[t.routeId];
              if (!n.options.loader) return !0;
              let r =
                (t.preload
                  ? (n.options.preloadGcTime ?? this.options.defaultPreloadGcTime)
                  : (n.options.gcTime ?? this.options.defaultGcTime)) ?? 300 * 1e3;
              return t.status === `error` ? !0 : e - t.updatedAt >= r;
            },
          });
        }),
        (this.loadRouteChunk = zt),
        (this.preloadRoute = async (e) => {
          let t = e._builtLocation ?? this.buildLocation(e),
            n = this.matchRoutes(t, { throwOnError: !0, preload: !0, dest: e }),
            r = new Set([...this.stores.matchesId.get(), ...this.stores.pendingIds.get()]),
            i = new Set([...r, ...this.stores.cachedIds.get()]),
            a = n.filter((e) => !i.has(e.id));
          if (a.length) {
            let e = this.stores.cachedMatches.get();
            this.stores.setCached([...e, ...a]);
          }
          try {
            return (
              (n = await Lt({
                router: this,
                matches: n,
                location: t,
                preload: !0,
                updateMatch: (e, t) => {
                  r.has(e) ? (n = n.map((n) => (n.id === e ? t(n) : n))) : this.updateMatch(e, t);
                },
              })),
              n
            );
          } catch (e) {
            if (O(e))
              return e.options.reloadDocument
                ? void 0
                : await this.preloadRoute({ ...e.options, _fromLocation: t });
            lt(e) || console.error(e);
            return;
          }
        }),
        (this.matchRoute = (e, t) => {
          let n = {
              ...e,
              to: e.to ? this.resolvePathWithBase(e.from || ``, e.to) : void 0,
              params: e.params || {},
              leaveParams: !0,
            },
            r = this.buildLocation(n);
          if (t?.pending && this.stores.status.get() !== `pending`) return !1;
          let i = (t?.pending === void 0 ? !this.stores.isLoading.get() : t.pending)
              ? this.latestLocation
              : this.stores.resolvedLocation.get() || this.stores.location.get(),
            a = Re(
              r.pathname,
              t?.caseSensitive ?? !1,
              t?.fuzzy ?? !1,
              i.pathname,
              this.processedTree,
            );
          return !a || (e.params && !fe(a.rawParams, e.params, { partial: !0 }))
            ? !1
            : (t?.includeSearch ?? !0)
              ? fe(i.search, r.search, { partial: !0 })
                ? a.rawParams
                : !1
              : a.rawParams;
        }),
        (this.hasNotFoundMatch = () =>
          this.stores.matches.get().some((e) => e.status === `notFound` || e.globalNotFound)),
        (this.getStoreConfig = t),
        this.update({
          defaultPreloadDelay: 50,
          defaultPendingMs: 1e3,
          defaultPendingMinMs: 500,
          context: void 0,
          ...e,
          caseSensitive: e.caseSensitive ?? !1,
          notFoundMode: e.notFoundMode ?? `fuzzy`,
          stringifySearch: e.stringifySearch ?? mt,
          parseSearch: e.parseSearch ?? pt,
          protocolAllowlist: e.protocolAllowlist ?? _e,
        }),
        typeof document < `u` && (self.__TSR_ROUTER__ = this));
    }
    isShell() {
      return !!this.options.isShell;
    }
    isPrerendering() {
      return !!this.options.isPrerendering;
    }
    get state() {
      return this.stores.__store.get();
    }
    setRoutes({ routesById: e, routesByPath: t, processedTree: n }) {
      ((this.routesById = e), (this.routesByPath = t), (this.processedTree = n));
      let r = this.options.notFoundRoute;
      r && (r.init({ originalIndex: 99999999999 }), (this.routesById[r.id] = r));
    }
    getRouteBranch(e) {
      let t = this.routeBranchCache.get(e);
      return (t || ((t = We(e)), this.routeBranchCache.set(e, t)), t);
    }
    get looseRoutesById() {
      return this.routesById;
    }
    getParentContext(e) {
      return e?.id
        ? (e.context ?? this.options.context ?? void 0)
        : (this.options.context ?? void 0);
    }
    matchRoutesInternal(e, t) {
      let n = this.getMatchedRoutes(e.pathname),
        { foundRoute: r, routeParams: i } = n,
        { matchedRoutes: a } = n,
        o = !1;
      (r ? r.path !== `/` && i[`**`] : et(e.pathname)) &&
        (this.options.notFoundRoute ? (a = [...a, this.options.notFoundRoute]) : (o = !0));
      let s = o ? gn(this.options.notFoundMode, a) : void 0,
        c = Array(a.length),
        l = new Map();
      for (let e of this.stores.matchStores.values()) e.routeId && l.set(e.routeId, e.get());
      for (let n = 0; n < a.length; n++) {
        let r = a[n],
          o = c[n - 1],
          u,
          d,
          f;
        {
          let n = o?.search ?? e.search,
            i = o?._strictSearch ?? void 0;
          try {
            let e = fn(r.options.validateSearch, { ...n }) ?? void 0;
            ((u = { ...n, ...e }), (d = { ...i, ...e }), (f = void 0));
          } catch (e) {
            let r = e;
            if ((e instanceof ln || (r = new ln(e.message, { cause: e })), t?.throwOnError))
              throw r;
            ((u = n), (d = {}), (f = r));
          }
        }
        let p = r.options.loaderDeps?.({ search: u }) ?? ``,
          m = p ? JSON.stringify(p) : ``,
          { interpolatedPath: h, usedParams: g } = st({
            path: r.fullPath,
            params: i,
            decoder: this.pathParamsDecoder,
            server: this.isServer,
          }),
          _ = r.id + h + m,
          v = this.getMatch(_),
          y = l.get(r.id),
          b = v?._strictParams ?? g,
          x;
        if (!v)
          try {
            _n(r, b);
          } catch (e) {
            if (((x = lt(e) || O(e) ? e : new un(e.message, { cause: e })), t?.throwOnError))
              throw x;
          }
        Object.assign(i, b);
        let ee = y ? `stay` : `enter`,
          S;
        if (v)
          S = {
            ...v,
            cause: ee,
            params: y?.params ?? i,
            _strictParams: b,
            search: ce(y ? y.search : v.search, u),
            _strictSearch: d,
          };
        else {
          let e =
            r.options.loader || r.options.beforeLoad || r.lazyFn || Bt(r) ? `pending` : `success`;
          S = {
            id: _,
            ssr: r.options.ssr,
            index: n,
            routeId: r.id,
            params: y?.params ?? i,
            _strictParams: b,
            pathname: h,
            updatedAt: Date.now(),
            search: y ? ce(y.search, u) : u,
            _strictSearch: d,
            searchError: void 0,
            status: e,
            isFetching: !1,
            error: void 0,
            paramsError: x,
            __routeContext: void 0,
            _nonReactive: { loadPromise: pe() },
            __beforeLoadContext: void 0,
            context: {},
            abortController: new AbortController(),
            fetchCount: 0,
            cause: ee,
            loaderDeps: y ? le(y.loaderDeps, p) : p,
            invalid: !1,
            preload: !1,
            links: void 0,
            scripts: void 0,
            headScripts: void 0,
            meta: void 0,
            staticData: r.options.staticData || {},
            fullPath: r.fullPath,
          };
        }
        (t?.preload || (S.globalNotFound = s === r.id), (S.searchError = f));
        let te = this.getParentContext(o);
        ((S.context = { ...te, ...S.__routeContext, ...S.__beforeLoadContext }), (c[n] = S));
      }
      for (let t = 0; t < c.length; t++) {
        let n = c[t],
          r = this.looseRoutesById[n.routeId],
          a = this.getMatch(n.id),
          o = l.get(n.routeId);
        if (((n.params = o ? ce(o.params, i) : i), !a)) {
          let i = c[t - 1],
            a = this.getParentContext(i);
          if (r.options.context) {
            let t = {
              deps: n.loaderDeps,
              params: n.params,
              context: a ?? {},
              location: e,
              navigate: (t) => this.navigate({ ...t, _fromLocation: e }),
              buildLocation: this.buildLocation,
              cause: n.cause,
              abortController: n.abortController,
              preload: !!n.preload,
              matches: c,
              routeId: r.id,
            };
            n.__routeContext = r.options.context(t) ?? void 0;
          }
          n.context = { ...a, ...n.__routeContext, ...n.__beforeLoadContext };
        }
      }
      return c;
    }
    matchRoutesLightweight(e) {
      let { matchedRoutes: t, routeParams: n } = this.getMatchedRoutes(e.pathname),
        r = ne(t),
        i = { ...e.search };
      for (let e of t)
        try {
          Object.assign(i, fn(e.options.validateSearch, i));
        } catch {}
      let a = ne(this.stores.matchesId.get()),
        o = a && this.stores.matchStores.get(a)?.get(),
        s = o && o.routeId === r.id && o.pathname === e.pathname,
        c;
      if (s) c = o.params;
      else {
        let e = Object.assign(Object.create(null), n);
        for (let n of t)
          try {
            _n(n, e);
          } catch {}
        c = e;
      }
      return { matchedRoutes: t, fullPath: r.fullPath, search: i, params: c };
    }
  },
  ln = class extends Error {},
  un = class extends Error {};
function dn(e) {
  return {
    loadedAt: 0,
    isLoading: !1,
    isTransitioning: !1,
    status: `idle`,
    resolvedLocation: void 0,
    location: e,
    matches: [],
    statusCode: 200,
  };
}
function fn(e, t) {
  if (e == null) return {};
  if (`~standard` in e) {
    let n = e[`~standard`].validate(t);
    if (n instanceof Promise) throw new ln(`Async validation not supported`);
    if (n.issues) throw new ln(JSON.stringify(n.issues, void 0, 2), { cause: n });
    return n.value;
  }
  return `parse` in e ? e.parse(t) : typeof e == `function` ? e(t) : {};
}
function pn({ pathname: e, routesById: t, processedTree: n }) {
  let r = Object.create(null),
    i = et(e),
    a,
    o = ze(i, n, !0);
  return (
    o && ((a = o.route), Object.assign(r, o.rawParams)),
    { matchedRoutes: o?.branch || [t.__root__], routeParams: r, foundRoute: a }
  );
}
function mn({ search: e, dest: t, destRoutes: n, _includeValidateSearch: r }) {
  return hn(n)(e, t, r ?? !1);
}
function hn(e) {
  let t,
    n,
    r = [];
  for (let t of e) {
    let e = t.options;
    `search` in e
      ? e.search?.middlewares && r.push(...e.search.middlewares)
      : (e.preSearchFilters || e.postSearchFilters) &&
        r.push(({ search: t, next: n }) => {
          let r = n(e.preSearchFilters ? e.preSearchFilters.reduce((e, t) => t(e), t) : t);
          return e.postSearchFilters ? e.postSearchFilters.reduce((e, t) => t(e), r) : r;
        });
    let i = e.validateSearch;
    i &&
      r.push(({ search: e, next: t, meta: r }) => {
        let a = t(e);
        if (n)
          try {
            let e = fn(i, a);
            if (r && e) for (let t in e) t in a || (r.defaulted ||= new Map()).set(t, e[t]);
            return { ...a, ...e };
          } catch {}
        return a;
      });
  }
  let i = (e, n, a) => {
    if (e >= r.length) {
      if (!t.search) return {};
      if (t.search === !0) return n;
      let e = ie(t.search, n);
      return (a && (a.explicit = e), e);
    }
    return r[e]({
      search: n,
      next: (t, n) => {
        if (n) {
          let n = a || {};
          return { search: i(e + 1, t, n), meta: n };
        }
        return i(e + 1, t, a);
      },
      meta: a,
    });
  };
  return function (e, r, a) {
    return ((t = r), (n = a), i(0, e));
  };
}
function gn(e, t) {
  if (e !== `root`)
    for (let e = t.length - 1; e >= 0; e--) {
      let n = t[e];
      if (n.children) return n.id;
    }
  return _t;
}
function _n(e, t) {
  let n = e.options.params?.parse ?? e.options.parseParams;
  if (n) {
    let e = n(t);
    if (e === !1) throw Error(`Route params.parse returned false for a matched route`);
    Object.assign(t, e);
  }
}
function vn() {
  try {
    return sessionStorage;
  } catch {
    return;
  }
}
var yn = `tsr-scroll-restoration-v1_3`,
  bn = vn();
function xn() {
  try {
    return JSON.parse(bn?.getItem(`tsr-scroll-restoration-v1_3`) || `{}`);
  } catch {
    return {};
  }
}
function Sn() {
  try {
    bn?.setItem(yn, JSON.stringify(Cn));
  } catch {}
}
var Cn = xn(),
  wn = `data-scroll-restoration-id`,
  Tn = (e) => e.state.__TSR_key || e.href;
function En(e) {
  let t = e.getAttribute(wn);
  if (t) return `[${wn}="${t}"]`;
  let n = ``,
    r = e,
    i;
  for (; (i = r.parentNode); ) {
    let e = 1,
      t = r;
    for (; (t = t.previousElementSibling); ) e++;
    let a = `${r.localName}:nth-child(${e})`;
    ((n = n ? `${a} > ${n}` : a), (r = i));
  }
  return n;
}
var Dn = !1,
  On = `window`;
function kn(e) {
  try {
    return typeof e == `function` ? e() : document.querySelector(e);
  } catch {}
}
function An(e) {
  let t = [];
  for (let n of e) {
    if (n === On) continue;
    let e = kn(n);
    e && t.push(e);
  }
  return t;
}
function jn(e, t) {
  let n = t ?? e.options.scrollRestoration,
    r = e._scroll;
  n && (r.restoring = !0);
  let i = e.options.getScrollRestorationKey || Tn,
    a = new Map(),
    o = (e, t, n) => {
      let r = a.get(e) || {};
      ((r.scrollX = t), (r.scrollY = n), a.set(e, r));
    },
    s = (e) => {
      if (!(Dn || !r.restoring))
        if (e.target === document) o(On, scrollX, scrollY);
        else {
          let t = e.target;
          o(t, t.scrollLeft, t.scrollTop);
        }
    },
    c = (e) => {
      if (!r.restoring) return;
      let t = (Cn[e] ||= {});
      for (let [e, n] of a) e === On ? (t[On] = n) : e.isConnected && (t[En(e)] = n);
    };
  (n &&
    !r.restoration &&
    ((r.restoration = !0),
    (Dn = !1),
    (history.scrollRestoration = `manual`),
    document.addEventListener(`scroll`, s, !0),
    e.subscribe(`onBeforeLoad`, (e) => {
      (e.fromLocation && c(i(e.fromLocation)), a.clear());
    }),
    addEventListener(`pagehide`, () => {
      (c(i(e.stores.resolvedLocation.get() ?? e.stores.location.get())), Sn());
    })),
    !r.reset &&
      ((r.reset = !0),
      e.subscribe(`onRendered`, (t) => {
        let n = e.options.scrollRestorationBehavior,
          o = e.options.scrollToTopSelectors,
          s = r.next,
          c;
        if (
          (a.clear(),
          s || (r.next = !0),
          typeof e.options.scrollRestoration == `function` &&
            !e.options.scrollRestoration({ location: e.latestLocation }))
        )
          return;
        let l = i(t.toLocation),
          u = t.fromLocation && i(t.fromLocation);
        if (r.restoring && u && u !== l) {
          let e = Cn[u];
          if (e) {
            let t = Cn[l];
            for (let n in e) {
              if (n === On) {
                if (s) continue;
              } else {
                let e = kn(n);
                if (!e || (s && o && ((c ??= An(o)), c.includes(e)))) continue;
              }
              ((t ||= Cn[l] = {}), (t[n] ??= e[n]));
            }
          }
        }
        Dn = !0;
        try {
          let e = t.toLocation.hash,
            i = t.toLocation.state.__hashScrollIntoViewOptions ?? !0,
            a = !1;
          if (s) {
            let s = sn.get(t.toLocation),
              u = e && i && (s === `PUSH` || s === `REPLACE`),
              d = r.restoring ? Cn[l] : void 0;
            if (d)
              for (let e in d) {
                let { scrollX: t, scrollY: r } = d[e];
                if (e === On) {
                  if (u) continue;
                  (scrollTo({ top: r, left: t, behavior: n }), (a = !0));
                } else {
                  let n = kn(e);
                  n && ((n.scrollLeft = t), (n.scrollTop = r));
                }
              }
            if (!a && !e) {
              let e = { top: 0, left: 0, behavior: n };
              if ((scrollTo(e), o)) {
                c ??= An(o);
                for (let t of c) t.scrollTo(e);
              }
            }
          }
          !a && e && i && document.getElementById(e)?.scrollIntoView(i);
        } finally {
          Dn = !1;
        }
      })));
}
var Mn = Symbol.for(`TSR_DEFERRED_PROMISE`);
function Nn(e, t) {
  let n = e;
  return n[Mn]
    ? n
    : ((n[Mn] = { status: `pending` }),
      n
        .then((e) => {
          ((n[Mn].status = `success`), (n[Mn].data = e));
        })
        .catch((e) => {
          ((n[Mn].status = `error`),
            (n[Mn].error = { data: (t?.serializeError ?? an)(e), __isServerError: !0 }));
        }),
      n);
}
var Pn = `Error preloading route! ☝️`;
function Fn(e, t) {
  if (e) return typeof e == `string` ? e : e[t];
}
function In(e) {
  return e?.scriptFormat ?? `module`;
}
function Ln(e, t, n) {
  let r = Rn(t),
    i = Fn(n, `script`) ?? r.crossOrigin;
  return {
    ...(In(e) === `iife` ? { rel: `preload`, as: `script` } : { rel: `modulepreload` }),
    href: r.href,
    ...(i ? { crossOrigin: i } : {}),
  };
}
function Rn(e) {
  return typeof e == `string` ? { href: e, crossOrigin: void 0 } : e;
}
function zn(e, t) {
  if (t.length === 0) return;
  if (t.length === 1) {
    e.push(t[0]);
    return;
  }
  let n = new Set();
  for (let r of t) {
    let t = JSON.stringify(r);
    n.has(t) || (n.add(t), e.push(r));
  }
}
function Bn(e) {
  return typeof e == `string` ? { href: e, crossOrigin: void 0 } : e;
}
var Vn = class {
    get to() {
      return this._to;
    }
    get id() {
      return this._id;
    }
    get path() {
      return this._path;
    }
    get fullPath() {
      return this._fullPath;
    }
    constructor(e) {
      if (
        ((this.init = (e) => {
          this.originalIndex = e.originalIndex;
          let t = this.options,
            n = !t?.path && !t?.id;
          ((this.parentRoute = this.options.getParentRoute?.()),
            n ? (this._path = _t) : this.parentRoute || Te());
          let r = n ? _t : t?.path;
          r && r !== `/` && (r = $e(r));
          let i = t?.id || r,
            a = n ? _t : Ze([this.parentRoute.id === `__root__` ? `` : this.parentRoute.id, i]);
          (r === `__root__` && (r = `/`), a !== `__root__` && (a = Ze([`/`, a])));
          let o = a === `__root__` ? `/` : Ze([this.parentRoute.fullPath, r]);
          ((this._path = r), (this._id = a), (this._fullPath = o), (this._to = et(o)));
        }),
        (this.addChildren = (e) => this._addFileChildren(e)),
        (this._addFileChildren = (e) => (
          Array.isArray(e) && (this.children = e),
          typeof e == `object` && e && (this.children = Object.values(e)),
          this
        )),
        (this._addFileTypes = () => this),
        (this.updateLoader = (e) => (Object.assign(this.options, e), this)),
        (this.update = (e) => (Object.assign(this.options, e), this)),
        (this.lazy = (e) => ((this.lazyFn = e), this)),
        (this.redirect = (e) => vt({ from: this.fullPath, ...e })),
        (this.options = e || {}),
        (this.isRoot = !e?.getParentRoute),
        e?.id && e?.path)
      )
        throw Error(`Route cannot have both an 'id' and a 'path' option.`);
    }
  },
  Hn = class extends Vn {
    constructor(e) {
      super(e);
    }
  },
  Un = ((e) => (
    (e[(e.AggregateError = 1)] = `AggregateError`),
    (e[(e.ArrowFunction = 2)] = `ArrowFunction`),
    (e[(e.ErrorPrototypeStack = 4)] = `ErrorPrototypeStack`),
    (e[(e.ObjectAssign = 8)] = `ObjectAssign`),
    (e[(e.BigIntTypedArray = 16)] = `BigIntTypedArray`),
    (e[(e.RegExp = 32)] = `RegExp`),
    e
  ))(Un || {}),
  Wn = Symbol.asyncIterator,
  Gn = Symbol.hasInstance,
  Kn = Symbol.isConcatSpreadable,
  qn = Symbol.iterator,
  Jn = Symbol.match,
  Yn = Symbol.matchAll,
  Xn = Symbol.replace,
  Zn = Symbol.search,
  Qn = Symbol.species,
  $n = Symbol.split,
  er = Symbol.toPrimitive,
  tr = Symbol.toStringTag,
  nr = Symbol.unscopables,
  rr = {
    [Wn]: 0,
    [Gn]: 1,
    [Kn]: 2,
    [qn]: 3,
    [Jn]: 4,
    [Yn]: 5,
    [Xn]: 6,
    [Zn]: 7,
    [Qn]: 8,
    [$n]: 9,
    [er]: 10,
    [tr]: 11,
    [nr]: 12,
  },
  ir = {
    0: Wn,
    1: Gn,
    2: Kn,
    3: qn,
    4: Jn,
    5: Yn,
    6: Xn,
    7: Zn,
    8: Qn,
    9: $n,
    10: er,
    11: tr,
    12: nr,
  },
  k = void 0,
  ar = { 2: !0, 3: !1, 1: k, 0: null, 4: -0, 5: 1 / 0, 6: -1 / 0, 7: NaN },
  or = {
    0: `Error`,
    1: `EvalError`,
    2: `RangeError`,
    3: `ReferenceError`,
    4: `SyntaxError`,
    5: `TypeError`,
    6: `URIError`,
  },
  sr = {
    0: Error,
    1: EvalError,
    2: RangeError,
    3: ReferenceError,
    4: SyntaxError,
    5: TypeError,
    6: URIError,
  };
function A(e, t, n, r, i, a, o, s, c, l, u, d) {
  return { t: e, i: t, s: n, c: r, m: i, p: a, e: o, a: s, f: c, b: l, o: u, l: d };
}
function cr(e) {
  return A(2, k, e, k, k, k, k, k, k, k, k, k);
}
var lr = cr(2),
  ur = cr(3),
  dr = cr(1),
  fr = cr(0),
  pr = cr(4),
  mr = cr(5),
  hr = cr(6),
  gr = cr(7);
function _r(e) {
  switch (e) {
    case `"`:
      return `\\"`;
    case `\\`:
      return `\\\\`;
    case `
`:
      return `\\n`;
    case `\r`:
      return `\\r`;
    case `\b`:
      return `\\b`;
    case `	`:
      return `\\t`;
    case `\f`:
      return `\\f`;
    case `<`:
      return `\\x3C`;
    case `\u2028`:
      return `\\u2028`;
    case `\u2029`:
      return `\\u2029`;
    default:
      return k;
  }
}
function vr(e) {
  let t = ``,
    n = 0,
    r;
  for (let i = 0, a = e.length; i < a; i++)
    ((r = _r(e[i])), r && ((t += e.slice(n, i) + r), (n = i + 1)));
  return (n === 0 ? (t = e) : (t += e.slice(n)), t);
}
function yr(e) {
  switch (e) {
    case `\\\\`:
      return `\\`;
    case `\\"`:
      return `"`;
    case `\\n`:
      return `
`;
    case `\\r`:
      return `\r`;
    case `\\b`:
      return `\b`;
    case `\\t`:
      return `	`;
    case `\\f`:
      return `\f`;
    case `\\x3C`:
      return `<`;
    case `\\u2028`:
      return `\u2028`;
    case `\\u2029`:
      return `\u2029`;
    default:
      return e;
  }
}
function br(e) {
  return e.replace(/(\\\\|\\"|\\n|\\r|\\b|\\t|\\f|\\u2028|\\u2029|\\x3C)/g, yr);
}
var xr = `__SEROVAL_REFS__`,
  Sr = new Map(),
  Cr = new Map();
function wr(e) {
  return Sr.has(e);
}
function Tr(e) {
  return Cr.has(e);
}
function Er(e) {
  if (wr(e)) return Sr.get(e);
  throw new mi(e);
}
function Dr(e) {
  if (Tr(e)) return Cr.get(e);
  throw new hi(e);
}
typeof globalThis < `u`
  ? Object.defineProperty(globalThis, xr, {
      value: Cr,
      configurable: !0,
      writable: !1,
      enumerable: !1,
    })
  : typeof window < `u`
    ? Object.defineProperty(window, xr, {
        value: Cr,
        configurable: !0,
        writable: !1,
        enumerable: !1,
      })
    : typeof self < `u`
      ? Object.defineProperty(self, xr, {
          value: Cr,
          configurable: !0,
          writable: !1,
          enumerable: !1,
        })
      : typeof global < `u` &&
        Object.defineProperty(global, xr, {
          value: Cr,
          configurable: !0,
          writable: !1,
          enumerable: !1,
        });
function Or(e) {
  return e instanceof EvalError
    ? 1
    : e instanceof RangeError
      ? 2
      : e instanceof ReferenceError
        ? 3
        : e instanceof SyntaxError
          ? 4
          : e instanceof TypeError
            ? 5
            : e instanceof URIError
              ? 6
              : 0;
}
function kr(e) {
  let t = or[Or(e)];
  return e.name === t
    ? e.constructor.name === t
      ? {}
      : { name: e.constructor.name }
    : { name: e.name };
}
function Ar(e, t) {
  let n = kr(e),
    r = Object.getOwnPropertyNames(e);
  for (let i = 0, a = r.length, o; i < a; i++)
    ((o = r[i]),
      o !== `name` &&
        o !== `message` &&
        (o === `stack` ? t & 4 && ((n ||= {}), (n[o] = e[o])) : ((n ||= {}), (n[o] = e[o]))));
  return n;
}
function jr(e) {
  return Object.isFrozen(e) ? 3 : Object.isSealed(e) ? 2 : +!Object.isExtensible(e);
}
function Mr(e) {
  switch (e) {
    case 1 / 0:
      return mr;
    case -1 / 0:
      return hr;
  }
  return e === e ? (Object.is(e, -0) ? pr : A(0, k, e, k, k, k, k, k, k, k, k, k)) : gr;
}
function Nr(e) {
  return A(1, k, vr(e), k, k, k, k, k, k, k, k, k);
}
function Pr(e) {
  return A(3, k, `` + e, k, k, k, k, k, k, k, k, k);
}
function Fr(e) {
  return A(4, e, k, k, k, k, k, k, k, k, k, k);
}
function Ir(e, t) {
  let n = t.valueOf();
  return A(5, e, n === n ? t.toISOString() : ``, k, k, k, k, k, k, k, k, k);
}
function Lr(e, t) {
  return A(6, e, k, vr(t.source), t.flags, k, k, k, k, k, k, k);
}
function Rr(e, t) {
  return A(17, e, rr[t], k, k, k, k, k, k, k, k, k);
}
function zr(e, t) {
  return A(18, e, vr(Er(t)), k, k, k, k, k, k, k, k, k);
}
function Br(e, t, n) {
  return A(25, e, n, vr(t), k, k, k, k, k, k, k, k);
}
function Vr(e, t, n) {
  return A(9, e, k, k, k, k, k, n, k, k, jr(t), k);
}
function Hr(e, t) {
  return A(21, e, k, k, k, k, k, k, t, k, k, k);
}
function Ur(e, t, n) {
  return A(15, e, k, t.constructor.name, k, k, k, k, n, t.byteOffset, k, t.length);
}
function Wr(e, t, n) {
  return A(16, e, k, t.constructor.name, k, k, k, k, n, t.byteOffset, k, t.byteLength);
}
function Gr(e, t, n) {
  return A(20, e, k, k, k, k, k, k, n, t.byteOffset, k, t.byteLength);
}
function Kr(e, t, n) {
  return A(13, e, Or(t), k, vr(t.message), n, k, k, k, k, k, k);
}
function qr(e, t, n) {
  return A(14, e, Or(t), k, vr(t.message), n, k, k, k, k, k, k);
}
function Jr(e, t) {
  return A(7, e, k, k, k, k, k, t, k, k, k, k);
}
function Yr(e, t) {
  return A(28, k, k, k, k, k, k, [e, t], k, k, k, k);
}
function Xr(e, t) {
  return A(30, k, k, k, k, k, k, [e, t], k, k, k, k);
}
function Zr(e, t, n) {
  return A(31, e, k, k, k, k, k, n, t, k, k, k);
}
function Qr(e, t) {
  return A(32, e, k, k, k, k, k, k, t, k, k, k);
}
function $r(e, t) {
  return A(33, e, k, k, k, k, k, k, t, k, k, k);
}
function ei(e, t) {
  return A(34, e, k, k, k, k, k, k, t, k, k, k);
}
function ti(e, t, n, r) {
  return A(35, e, n, k, k, k, k, t, k, k, k, r);
}
var { toString: ni } = Object.prototype,
  ri = { parsing: 1, serialization: 2, deserialization: 3 };
function ii(e) {
  return `Seroval Error (step: ${ri[e]})`;
}
var ai = (e, t) => ii(e),
  oi = class extends Error {
    constructor(e, t) {
      (super(ai(e, t)), (this.cause = t));
    }
  },
  si = class extends oi {
    constructor(e) {
      super(`parsing`, e);
    }
  },
  ci = class extends oi {
    constructor(e) {
      super(`deserialization`, e);
    }
  };
function li(e) {
  return `Seroval Error (specific: ${e})`;
}
var ui = class extends Error {
    constructor(e) {
      (super(li(1)), (this.value = e));
    }
  },
  di = class extends Error {
    constructor(e) {
      super(li(2));
    }
  },
  fi = class extends Error {
    constructor(e) {
      super(li(3));
    }
  },
  pi = class extends Error {
    constructor(e) {
      super(li(4));
    }
  },
  mi = class extends Error {
    constructor(e) {
      (super(li(5)), (this.value = e));
    }
  },
  hi = class extends Error {
    constructor(e) {
      super(li(6));
    }
  },
  gi = class extends Error {
    constructor(e) {
      super(li(7));
    }
  },
  _i = class extends Error {
    constructor(e) {
      super(li(8));
    }
  },
  vi = class extends Error {
    constructor(e) {
      super(li(9));
    }
  },
  yi = class {
    constructor(e, t) {
      ((this.value = e), (this.replacement = t));
    }
  },
  bi = () => {
    let e = { p: 0, s: 0, f: 0 };
    return (
      (e.p = new Promise((t, n) => {
        ((e.s = t), (e.f = n));
      })),
      e
    );
  };
(bi.toString(),
  ((e, t) => {
    (e.s(t), (e.p.s = 1), (e.p.v = t));
  }).toString(),
  ((e, t) => {
    (e.f(t), (e.p.s = 2), (e.p.v = t));
  }).toString());
var xi = () => {
  let e = [],
    t = [],
    n = !0,
    r = !1,
    i = 0,
    a = (e, n, r) => {
      for (r = 0; r < i; r++) t[r] && t[r][n](e);
    },
    o = (t, i, a, o) => {
      for (i = 0, a = e.length; i < a; i++)
        ((o = e[i]), !n && i === a - 1 ? t[r ? `return` : `throw`](o) : t.next(o));
    },
    s = (e, r) => (
      n && ((r = i++), (t[r] = e)),
      o(e),
      () => {
        n && ((t[r] = t[i]), (t[i--] = void 0));
      }
    );
  return {
    __SEROVAL_STREAM__: !0,
    on: (e) => s(e),
    next: (t) => {
      n && (e.push(t), a(t, `next`));
    },
    throw: (i) => {
      n && (e.push(i), a(i, `throw`), (n = !1), (r = !1), (t.length = 0));
    },
    return: (i) => {
      n && (e.push(i), a(i, `return`), (n = !1), (r = !0), (t.length = 0));
    },
  };
};
xi.toString();
var Si = (e) => (t) => () => {
  let n = 0,
    r = {
      [e]: () => r,
      next: () => {
        if (n > t.d) return { done: !0, value: void 0 };
        let e = n++,
          r = t.v[e];
        if (e === t.t) throw r;
        return { done: e === t.d, value: r };
      },
    };
  return r;
};
Si.toString();
var Ci = (e, t) => (n) => () => {
  let r = 0,
    i = -1,
    a = !1,
    o = [],
    s = [],
    c = (e = 0, t = s.length) => {
      for (; e < t; e++) s[e].s({ done: !0, value: void 0 });
    };
  n.on({
    next: (e) => {
      let t = s.shift();
      (t && t.s({ done: !1, value: e }), o.push(e));
    },
    throw: (e) => {
      let t = s.shift();
      (t && t.f(e), c(), (i = o.length), (a = !0), o.push(e));
    },
    return: (e) => {
      let t = s.shift();
      (t && t.s({ done: !0, value: e }), c(), (i = o.length), o.push(e));
    },
  });
  let l = {
    [e]: () => l,
    next: () => {
      if (i === -1) {
        let e = r++;
        if (e >= o.length) {
          let e = t();
          return (s.push(e), e.p);
        }
        return { done: !1, value: o[e] };
      }
      if (r > i) return { done: !0, value: void 0 };
      let e = r++,
        n = o[e];
      if (e !== i) return { done: !1, value: n };
      if (a) throw n;
      return { done: !0, value: n };
    },
  };
  return l;
};
Ci.toString();
var wi = (e) => {
  let t = atob(e),
    n = t.length,
    r = new Uint8Array(n);
  for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
  return r.buffer;
};
wi.toString();
function Ti(e) {
  return `__SEROVAL_SEQUENCE__` in e;
}
function Ei(e, t, n) {
  return { __SEROVAL_SEQUENCE__: !0, v: e, t, d: n };
}
function Di(e) {
  let t = [],
    n = -1,
    r = -1,
    i = e[qn]();
  for (;;)
    try {
      let e = i.next();
      if ((t.push(e.value), e.done)) {
        r = t.length - 1;
        break;
      }
    } catch (e) {
      ((n = t.length), t.push(e));
    }
  return Ei(t, n, r);
}
var Oi = Si(qn);
function ki(e) {
  return Oi(e);
}
var Ai = {},
  ji = {},
  Mi = { 0: {}, 1: {}, 2: {}, 3: {}, 4: {}, 5: {} };
function Ni(e) {
  return `__SEROVAL_STREAM__` in e;
}
function Pi() {
  return xi();
}
function Fi(e) {
  let t = Pi(),
    n = e[Wn]();
  async function r() {
    try {
      let e = await n.next();
      e.done ? t.return(e.value) : (t.next(e.value), await r());
    } catch (e) {
      t.throw(e);
    }
  }
  return (r().catch(() => {}), t);
}
var Ii = Ci(Wn, bi);
function Li(e) {
  return Ii(e);
}
async function Ri(e) {
  try {
    return [1, await e];
  } catch (e) {
    return [0, e];
  }
}
function zi(e, t) {
  return {
    plugins: t.plugins,
    mode: e,
    marked: new Set(),
    features: 63 ^ (t.disabledFeatures || 0),
    refs: t.refs || new Map(),
    depthLimit: t.depthLimit || 1e3,
  };
}
function Bi(e, t) {
  e.marked.add(t);
}
function Vi(e, t) {
  let n = e.refs.size;
  return (e.refs.set(t, n), n);
}
function Hi(e, t) {
  let n = e.refs.get(t);
  return n == null ? { type: 0, value: Vi(e, t) } : (Bi(e, n), { type: 1, value: Fr(n) });
}
function j(e, t) {
  let n = Hi(e, t);
  return n.type === 1 ? n : wr(t) ? { type: 2, value: zr(n.value, t) } : n;
}
function M(e, t) {
  let n = j(e, t);
  if (n.type !== 0) return n.value;
  if (t in rr) return Rr(n.value, t);
  throw new ui(t);
}
function Ui(e, t) {
  let n = Hi(e, Mi[t]);
  return n.type === 1 ? n.value : A(26, n.value, t, k, k, k, k, k, k, k, k, k);
}
function Wi(e) {
  let t = Hi(e, Ai);
  return t.type === 1 ? t.value : A(27, t.value, k, k, k, k, k, k, M(e, qn), k, k, k);
}
function Gi(e) {
  let t = Hi(e, ji);
  return t.type === 1 ? t.value : A(29, t.value, k, k, k, k, k, [Ui(e, 1), M(e, Wn)], k, k, k, k);
}
function Ki(e, t, n, r) {
  return A(n ? 11 : 10, e, k, k, k, r, k, k, k, k, jr(t), k);
}
function qi(e, t, n, r) {
  return A(8, t, k, k, k, k, { k: n, v: r }, k, Ui(e, 0), k, k, k);
}
function Ji(e, t, n) {
  let r = new Uint8Array(n),
    i = ``;
  for (let e = 0, t = r.length; e < t; e++) i += String.fromCharCode(r[e]);
  return A(19, t, vr(btoa(i)), k, k, k, k, k, Ui(e, 5), k, k, k);
}
function Yi(e, t) {
  return { base: zi(e, t), child: void 0 };
}
var Xi = class {
  constructor(e, t) {
    ((this._p = e), (this.depth = t));
  }
  parse(e) {
    return ga(this._p, this.depth, e);
  }
};
async function Zi(e, t, n) {
  let r = [];
  for (let i = 0, a = n.length; i < a; i++) i in n ? (r[i] = await ga(e, t, n[i])) : (r[i] = 0);
  return r;
}
async function Qi(e, t, n, r) {
  return Vr(n, r, await Zi(e, t, r));
}
async function $i(e, t, n) {
  let r = Object.entries(n),
    i = [],
    a = [];
  for (let n = 0, o = r.length; n < o; n++) (i.push(vr(r[n][0])), a.push(await ga(e, t, r[n][1])));
  return (
    qn in n && (i.push(M(e.base, qn)), a.push(Yr(Wi(e.base), await ga(e, t, Di(n))))),
    Wn in n && (i.push(M(e.base, Wn)), a.push(Xr(Gi(e.base), await ga(e, t, Fi(n))))),
    tr in n && (i.push(M(e.base, tr)), a.push(Nr(n[tr]))),
    Kn in n && (i.push(M(e.base, Kn)), a.push(n[Kn] ? lr : ur)),
    { k: i, v: a }
  );
}
async function ea(e, t, n, r, i) {
  return Ki(n, r, i, await $i(e, t, r));
}
async function ta(e, t, n, r) {
  return Hr(n, await ga(e, t, r.valueOf()));
}
async function na(e, t, n, r) {
  return Ur(n, r, await ga(e, t, r.buffer));
}
async function ra(e, t, n, r) {
  return Wr(n, r, await ga(e, t, r.buffer));
}
async function ia(e, t, n, r) {
  return Gr(n, r, await ga(e, t, r.buffer));
}
async function aa(e, t, n, r) {
  let i = Ar(r, e.base.features);
  return Kr(n, r, i ? await $i(e, t, i) : k);
}
async function oa(e, t, n, r) {
  let i = Ar(r, e.base.features);
  return qr(n, r, i ? await $i(e, t, i) : k);
}
async function sa(e, t, n, r) {
  let i = [],
    a = [];
  for (let [n, o] of r.entries()) (i.push(await ga(e, t, n)), a.push(await ga(e, t, o)));
  return qi(e.base, n, i, a);
}
async function ca(e, t, n, r) {
  let i = [];
  for (let n of r.keys()) i.push(await ga(e, t, n));
  return Jr(n, i);
}
async function la(e, t, n, r) {
  let i = e.base.plugins;
  if (i)
    for (let a = 0, o = i.length; a < o; a++) {
      let o = i[a];
      if (o.parse.async && o.test(r))
        return Br(n, o.tag, await o.parse.async(r, new Xi(e, t), { id: n }));
    }
  return k;
}
async function ua(e, t, n, r) {
  let [i, a] = await Ri(r);
  return A(12, n, i, k, k, k, k, k, await ga(e, t, a), k, k, k);
}
function da(e, t, n, r, i) {
  let a = [],
    o = n.on({
      next: (n) => {
        (Bi(this.base, t),
          ga(this, e, n).then(
            (e) => {
              a.push(Qr(t, e));
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
      throw: (n) => {
        (Bi(this.base, t),
          ga(this, e, n).then(
            (e) => {
              (a.push($r(t, e)), r(a), o());
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
      return: (n) => {
        (Bi(this.base, t),
          ga(this, e, n).then(
            (e) => {
              (a.push(ei(t, e)), r(a), o());
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
    });
}
async function fa(e, t, n, r) {
  return Zr(n, Ui(e.base, 4), await new Promise(da.bind(e, t, n, r)));
}
async function pa(e, t, n, r) {
  let i = [];
  for (let n = 0, a = r.v.length; n < a; n++) i[n] = await ga(e, t, r.v[n]);
  return ti(n, i, r.t, r.d);
}
async function ma(e, t, n, r) {
  if (Array.isArray(r)) return Qi(e, t, n, r);
  if (Ni(r)) return fa(e, t, n, r);
  if (Ti(r)) return pa(e, t, n, r);
  let i = r.constructor;
  if (i === yi) return ga(e, t, r.replacement);
  let a = await la(e, t, n, r);
  if (a) return a;
  switch (i) {
    case Object:
      return ea(e, t, n, r, !1);
    case k:
      return ea(e, t, n, r, !0);
    case Date:
      return Ir(n, r);
    case Error:
    case EvalError:
    case RangeError:
    case ReferenceError:
    case SyntaxError:
    case TypeError:
    case URIError:
      return aa(e, t, n, r);
    case Number:
    case Boolean:
    case String:
    case BigInt:
      return ta(e, t, n, r);
    case ArrayBuffer:
      return Ji(e.base, n, r);
    case Int8Array:
    case Int16Array:
    case Int32Array:
    case Uint8Array:
    case Uint16Array:
    case Uint32Array:
    case Uint8ClampedArray:
    case Float32Array:
    case Float64Array:
      return na(e, t, n, r);
    case DataView:
      return ia(e, t, n, r);
    case Map:
      return sa(e, t, n, r);
    case Set:
      return ca(e, t, n, r);
    default:
      break;
  }
  if (i === Promise || r instanceof Promise) return ua(e, t, n, r);
  let o = e.base.features;
  if (o & 32 && i === RegExp) return Lr(n, r);
  if (o & 16)
    switch (i) {
      case BigInt64Array:
      case BigUint64Array:
        return ra(e, t, n, r);
      default:
        break;
    }
  if (o & 1 && typeof AggregateError < `u` && (i === AggregateError || r instanceof AggregateError))
    return oa(e, t, n, r);
  if (r instanceof Error) return aa(e, t, n, r);
  if (qn in r || Wn in r) return ea(e, t, n, r, !!i);
  throw new ui(r);
}
async function ha(e, t, n) {
  let r = j(e.base, n);
  if (r.type !== 0) return r.value;
  let i = await la(e, t, r.value, n);
  if (i) return i;
  throw new ui(n);
}
async function ga(e, t, n) {
  switch (typeof n) {
    case `boolean`:
      return n ? lr : ur;
    case `undefined`:
      return dr;
    case `string`:
      return Nr(n);
    case `number`:
      return Mr(n);
    case `bigint`:
      return Pr(n);
    case `object`:
      if (n) {
        let r = j(e.base, n);
        return r.type === 0 ? await ma(e, t + 1, r.value, n) : r.value;
      }
      return fr;
    case `symbol`:
      return M(e.base, n);
    case `function`:
      return ha(e, t, n);
    default:
      throw new ui(n);
  }
}
async function _a(e, t) {
  try {
    return await ga(e, 0, t);
  } catch (e) {
    throw e instanceof si ? e : new si(e);
  }
}
var va = ((e) => ((e[(e.Vanilla = 1)] = `Vanilla`), (e[(e.Cross = 2)] = `Cross`), e))(va || {});
function ya(e) {
  return e;
}
function ba(e, t) {
  for (let n = 0, r = t.length; n < r; n++) {
    let r = t[n];
    e.has(r) || (e.add(r), r.extends && ba(e, r.extends));
  }
}
function xa(e) {
  if (e) {
    let t = new Set();
    return (ba(t, e), [...t]);
  }
}
function Sa(e) {
  switch (e) {
    case `Int8Array`:
      return Int8Array;
    case `Int16Array`:
      return Int16Array;
    case `Int32Array`:
      return Int32Array;
    case `Uint8Array`:
      return Uint8Array;
    case `Uint16Array`:
      return Uint16Array;
    case `Uint32Array`:
      return Uint32Array;
    case `Uint8ClampedArray`:
      return Uint8ClampedArray;
    case `Float32Array`:
      return Float32Array;
    case `Float64Array`:
      return Float64Array;
    case `BigInt64Array`:
      return BigInt64Array;
    case `BigUint64Array`:
      return BigUint64Array;
    default:
      throw new gi(e);
  }
}
var Ca = 1e6,
  wa = 1e4,
  Ta = 2e4;
function Ea(e, t) {
  switch (t) {
    case 3:
      return Object.freeze(e);
    case 1:
      return Object.preventExtensions(e);
    case 2:
      return Object.seal(e);
    default:
      return e;
  }
}
var Da = 1e3;
function Oa(e, t) {
  let n = t.refs || new Map();
  return (
    `types` in n || Object.assign(n, { types: new Map() }),
    {
      mode: e,
      plugins: t.plugins,
      refs: n,
      features: t.features ?? 63 ^ (t.disabledFeatures || 0),
      depthLimit: t.depthLimit || Da,
    }
  );
}
function ka(e) {
  return { mode: 2, base: Oa(2, e), child: k };
}
var Aa = class {
  constructor(e, t) {
    ((this._p = e), (this.depth = t));
  }
  deserialize(e) {
    return N(this._p, this.depth, e);
  }
};
function ja(e, t) {
  if (t < 0 || !Number.isFinite(t) || !Number.isInteger(t)) throw new _i({ t: 4, i: t });
  if (e.refs.has(t)) throw Error(`Conflicted ref id: ` + t);
}
function Ma(e, t, n) {
  return (ja(e.base, t), e.state.marked.has(t) && e.base.refs.set(t, n), n);
}
function Na(e, t, n) {
  return (ja(e.base, t), e.base.refs.set(t, n), n);
}
function Pa(e, t, n) {
  return e.mode === 1 ? Ma(e, t, n) : Na(e, t, n);
}
function Fa(e, t, n) {
  if (Object.hasOwn(t, n)) return t[n];
  throw new _i(e);
}
function Ia(e, t) {
  return Pa(e, t.i, Dr(br(t.s)));
}
function La(e, t, n) {
  let r = n.a,
    i = r.length,
    a = Pa(e, n.i, Array(i));
  for (let n = 0, o; n < i; n++) ((o = r[n]), o && (a[n] = N(e, t, o)));
  return (Ea(a, n.o), a);
}
function Ra(e) {
  switch (e) {
    case `constructor`:
    case `__proto__`:
    case `prototype`:
    case `__defineGetter__`:
    case `__defineSetter__`:
    case `__lookupGetter__`:
    case `__lookupSetter__`:
      return !1;
    default:
      return !0;
  }
}
function za(e) {
  switch (e) {
    case Wn:
    case Kn:
    case tr:
    case qn:
      return !0;
    default:
      return !1;
  }
}
function Ba(e, t, n) {
  Ra(t)
    ? (e[t] = n)
    : Object.defineProperty(e, t, { value: n, configurable: !0, enumerable: !0, writable: !0 });
}
function Va(e, t, n, r, i) {
  if (typeof r == `string`) Ba(n, br(r), N(e, t, i));
  else {
    let a = N(e, t, r);
    switch (typeof a) {
      case `string`:
        Ba(n, a, N(e, t, i));
        break;
      case `symbol`:
        za(a) && (n[a] = N(e, t, i));
        break;
      default:
        throw new _i(r);
    }
  }
}
function Ha(e, t, n) {
  e.base.refs.types.set(t, n);
}
function Ua(e, t, n, r) {
  if (e.base.refs.types.get(n) !== r) throw new _i(t);
}
function Wa(e, t, n, r) {
  let i = n.k;
  if (i.length > 0) for (let a = 0, o = n.v, s = i.length; a < s; a++) Va(e, t, r, i[a], o[a]);
  return r;
}
function Ga(e, t, n) {
  let r = Pa(e, n.i, n.t === 10 ? {} : Object.create(null));
  return (Wa(e, t, n.p, r), Ea(r, n.o), r);
}
function Ka(e, t) {
  return Pa(e, t.i, new Date(t.s));
}
function qa(e, t) {
  if (e.base.features & 32) {
    let n = br(t.c);
    if (n.length > Ta) throw new _i(t);
    return Pa(e, t.i, new RegExp(n, t.m));
  }
  throw new di(t);
}
function Ja(e, t, n) {
  let r = Pa(e, n.i, new Set());
  for (let i = 0, a = n.a, o = a.length; i < o; i++) r.add(N(e, t, a[i]));
  return r;
}
function Ya(e, t, n) {
  let r = Pa(e, n.i, new Map());
  for (let i = 0, a = n.e.k, o = n.e.v, s = a.length; i < s; i++)
    r.set(N(e, t, a[i]), N(e, t, o[i]));
  return r;
}
function Xa(e, t) {
  if (t.s.length > Ca) throw new _i(t);
  return Pa(e, t.i, wi(br(t.s)));
}
function Za(e, t, n) {
  let r = Sa(n.c),
    i = N(e, t, n.f),
    a = n.b ?? 0;
  if (a < 0 || a > i.byteLength) throw new _i(n);
  return Pa(e, n.i, new r(i, a, n.l));
}
function Qa(e, t, n) {
  let r = N(e, t, n.f),
    i = n.b ?? 0;
  if (i < 0 || i > r.byteLength) throw new _i(n);
  return Pa(e, n.i, new DataView(r, i, n.l));
}
function $a(e, t, n, r) {
  if (n.p) {
    let i = Wa(e, t, n.p, {});
    Object.defineProperties(r, Object.getOwnPropertyDescriptors(i));
  }
  return r;
}
function eo(e, t, n) {
  return $a(e, t, n, Pa(e, n.i, AggregateError([], br(n.m))));
}
function to(e, t, n) {
  let r = Fa(n, sr, n.s);
  return $a(e, t, n, Pa(e, n.i, new r(br(n.m))));
}
function no(e, t, n) {
  let r = bi(),
    i = Pa(e, n.i, r.p),
    a = N(e, t, n.f);
  return (n.s ? r.s(a) : r.f(a), i);
}
function ro(e, t, n) {
  return Pa(e, n.i, Object(N(e, t, n.f)));
}
function io(e, t, n) {
  let r = e.base.plugins;
  if (r) {
    let i = br(n.c);
    for (let a = 0, o = r.length; a < o; a++) {
      let o = r[a];
      if (o.tag === i) return Pa(e, n.i, o.deserialize(n.s, new Aa(e, t), { id: n.i }));
    }
  }
  throw new fi(n.c);
}
function ao(e, t) {
  let n = Pa(e, t.i, Pa(e, t.s, bi()).p);
  return (Ha(e, t.s, 22), n);
}
function oo(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) return (Ua(e, n, n.i, 22), r.s(N(e, t, n.a[1])), k);
  throw new pi(`Promise`);
}
function so(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) return (Ua(e, n, n.i, 22), r.f(N(e, t, n.a[1])), k);
  throw new pi(`Promise`);
}
function co(e, t, n) {
  return (N(e, t, n.a[0]), ki(N(e, t, n.a[1])));
}
function lo(e, t, n) {
  return (N(e, t, n.a[0]), Li(N(e, t, n.a[1])));
}
function uo(e, t, n) {
  let r = Pa(e, n.i, Pi());
  Ha(e, n.i, 31);
  let i = n.a,
    a = i.length;
  if (a) for (let n = 0; n < a; n++) N(e, t, i[n]);
  return r;
}
function fo(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) return (Ua(e, n, n.i, 31), r.next(N(e, t, n.f)), k);
  throw new pi(`Stream`);
}
function po(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) return (Ua(e, n, n.i, 31), r.throw(N(e, t, n.f)), k);
  throw new pi(`Stream`);
}
function mo(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) return (Ua(e, n, n.i, 31), r.return(N(e, t, n.f)), k);
  throw new pi(`Stream`);
}
function ho(e, t, n) {
  return (N(e, t, n.f), k);
}
function go(e, t, n) {
  return (N(e, t, n.a[1]), k);
}
function _o(e, t, n) {
  let r = Pa(e, n.i, Ei([], n.s, n.l));
  for (let i = 0, a = n.a.length; i < a; i++) r.v[i] = N(e, t, n.a[i]);
  return r;
}
function N(e, t, n) {
  if (t > e.base.depthLimit) throw new vi(e.base.depthLimit);
  switch (((t += 1), n.t)) {
    case 2:
      return Fa(n, ar, n.s);
    case 0:
      return Number(n.s);
    case 1:
      return br(String(n.s));
    case 3:
      if (String(n.s).length > wa) throw new _i(n);
      return BigInt(n.s);
    case 4:
      return e.base.refs.get(n.i);
    case 18:
      return Ia(e, n);
    case 9:
      return La(e, t, n);
    case 10:
    case 11:
      return Ga(e, t, n);
    case 5:
      return Ka(e, n);
    case 6:
      return qa(e, n);
    case 7:
      return Ja(e, t, n);
    case 8:
      return Ya(e, t, n);
    case 19:
      return Xa(e, n);
    case 16:
    case 15:
      return Za(e, t, n);
    case 20:
      return Qa(e, t, n);
    case 14:
      return eo(e, t, n);
    case 13:
      return to(e, t, n);
    case 12:
      return no(e, t, n);
    case 17:
      return Fa(n, ir, n.s);
    case 21:
      return ro(e, t, n);
    case 25:
      return io(e, t, n);
    case 22:
      return ao(e, n);
    case 23:
      return oo(e, t, n);
    case 24:
      return so(e, t, n);
    case 28:
      return co(e, t, n);
    case 30:
      return lo(e, t, n);
    case 31:
      return uo(e, t, n);
    case 32:
      return fo(e, t, n);
    case 33:
      return po(e, t, n);
    case 34:
      return mo(e, t, n);
    case 27:
      return ho(e, t, n);
    case 29:
      return go(e, t, n);
    case 35:
      return _o(e, t, n);
    default:
      throw new di(n);
  }
}
function vo(e, t) {
  try {
    return N(e, 0, t);
  } catch (e) {
    throw new ci(e);
  }
}
var yo = (() => T).toString();
/=>/.test(yo);
function bo(e, t) {
  return vo(
    ka({
      plugins: xa(t.plugins),
      refs: t.refs,
      features: t.features,
      disabledFeatures: t.disabledFeatures,
      depthLimit: t.depthLimit,
    }),
    e,
  );
}
async function P(e, t = {}) {
  let n = Yi(1, { plugins: xa(t.plugins), disabledFeatures: t.disabledFeatures });
  return { t: await _a(n, e), f: n.base.features, m: Array.from(n.base.marked) };
}
function F(e) {
  return e;
}
function xo(e) {
  return ya({
    tag: `$TSR/t/` + e.key,
    test: e.test,
    parse: {
      sync(t, n, r) {
        return { v: n.parse(e.toSerializable(t)) };
      },
      async async(t, n, r) {
        return { v: await n.parse(e.toSerializable(t)) };
      },
      stream(t, n, r) {
        return { v: n.parse(e.toSerializable(t)) };
      },
    },
    serialize: void 0,
    deserialize(t, n, r) {
      return e.fromSerializable(n.deserialize(t.v));
    },
  });
}
var So = class {
    constructor(e, t) {
      ((this.stream = e), (this.hint = t?.hint ?? `binary`));
    }
  },
  Co = globalThis.Buffer,
  wo = !!Co && typeof Co.from == `function`;
function To(e) {
  if (e.length === 0) return ``;
  if (wo) return Co.from(e).toString(`base64`);
  let t = 32768,
    n = [];
  for (let r = 0; r < e.length; r += t) {
    let i = e.subarray(r, r + t);
    n.push(String.fromCharCode.apply(null, i));
  }
  return btoa(n.join(``));
}
function Eo(e) {
  if (e.length === 0) return new Uint8Array();
  if (wo) {
    let t = Co.from(e, `base64`);
    return new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
  }
  let t = atob(e),
    n = new Uint8Array(t.length);
  for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
  return n;
}
var Do = Object.create(null),
  Oo = Object.create(null),
  ko = (e) =>
    new ReadableStream({
      start(t) {
        e.on({
          next(e) {
            try {
              t.enqueue(Eo(e));
            } catch {}
          },
          throw(e) {
            t.error(e);
          },
          return() {
            try {
              t.close();
            } catch {}
          },
        });
      },
    }),
  Ao = new TextEncoder(),
  jo = (e) =>
    new ReadableStream({
      start(t) {
        e.on({
          next(e) {
            try {
              typeof e == `string` ? t.enqueue(Ao.encode(e)) : t.enqueue(Eo(e.$b64));
            } catch {}
          },
          throw(e) {
            t.error(e);
          },
          return() {
            try {
              t.close();
            } catch {}
          },
        });
      },
    }),
  Mo = `(s=>new ReadableStream({start(c){s.on({next(b){try{const d=atob(b),a=new Uint8Array(d.length);for(let i=0;i<d.length;i++)a[i]=d.charCodeAt(i);c.enqueue(a)}catch(_){}},throw(e){c.error(e)},return(){try{c.close()}catch(_){}}})}}))`,
  No = `(s=>{const e=new TextEncoder();return new ReadableStream({start(c){s.on({next(v){try{if(typeof v==='string'){c.enqueue(e.encode(v))}else{const d=atob(v.$b64),a=new Uint8Array(d.length);for(let i=0;i<d.length;i++)a[i]=d.charCodeAt(i);c.enqueue(a)}}catch(_){}},throw(x){c.error(x)},return(){try{c.close()}catch(_){}}})}})})`;
function Po(e) {
  let t = Pi(),
    n = e.getReader();
  return (
    (async () => {
      try {
        for (;;) {
          let { done: e, value: r } = await n.read();
          if (e) {
            t.return(void 0);
            break;
          }
          t.next(To(r));
        }
      } catch (e) {
        t.throw(e);
      } finally {
        n.releaseLock();
      }
    })(),
    t
  );
}
function Fo(e) {
  let t = Pi(),
    n = e.getReader(),
    r = new TextDecoder(`utf-8`, { fatal: !0 });
  return (
    (async () => {
      try {
        for (;;) {
          let { done: e, value: i } = await n.read();
          if (e) {
            try {
              let e = r.decode();
              e.length > 0 && t.next(e);
            } catch {}
            t.return(void 0);
            break;
          }
          try {
            let e = r.decode(i, { stream: !0 });
            e.length > 0 && t.next(e);
          } catch {
            t.next({ $b64: To(i) });
          }
        }
      } catch (e) {
        t.throw(e);
      } finally {
        n.releaseLock();
      }
    })(),
    t
  );
}
var Io = ya({
  tag: `tss/RawStream`,
  extends: [
    ya({
      tag: `tss/RawStreamFactory`,
      test(e) {
        return e === Do;
      },
      parse: {
        sync(e, t, n) {
          return {};
        },
        async async(e, t, n) {
          return {};
        },
        stream(e, t, n) {
          return {};
        },
      },
      serialize(e, t, n) {
        return Mo;
      },
      deserialize(e, t, n) {
        return Do;
      },
    }),
    ya({
      tag: `tss/RawStreamFactoryText`,
      test(e) {
        return e === Oo;
      },
      parse: {
        sync(e, t, n) {
          return {};
        },
        async async(e, t, n) {
          return {};
        },
        stream(e, t, n) {
          return {};
        },
      },
      serialize(e, t, n) {
        return No;
      },
      deserialize(e, t, n) {
        return Oo;
      },
    }),
  ],
  test(e) {
    return e instanceof So;
  },
  parse: {
    sync(e, t, n) {
      let r = e.hint === `text` ? Oo : Do;
      return { hint: t.parse(e.hint), factory: t.parse(r), stream: t.parse(Pi()) };
    },
    async async(e, t, n) {
      let r = e.hint === `text` ? Oo : Do,
        i = e.hint === `text` ? Fo(e.stream) : Po(e.stream);
      return { hint: await t.parse(e.hint), factory: await t.parse(r), stream: await t.parse(i) };
    },
    stream(e, t, n) {
      let r = e.hint === `text` ? Oo : Do,
        i = e.hint === `text` ? Fo(e.stream) : Po(e.stream);
      return { hint: t.parse(e.hint), factory: t.parse(r), stream: t.parse(i) };
    },
  },
  serialize(e, t, n) {
    return `(` + t.serialize(e.factory) + `)(` + t.serialize(e.stream) + `)`;
  },
  deserialize(e, t, n) {
    let r = t.deserialize(e.stream);
    return t.deserialize(e.hint) === `text` ? jo(r) : ko(r);
  },
});
function Lo(e) {
  return ya({
    tag: `tss/RawStream`,
    test: () => !1,
    parse: {},
    serialize() {
      throw Error(
        `RawStreamDeserializePlugin.serialize should not be called. Client only deserializes.`,
      );
    },
    deserialize(t, n, r) {
      return e(typeof n?.deserialize == `function` ? n.deserialize(t.streamId) : t.streamId);
    },
  });
}
var Ro = ya({
    tag: `$TSR/Error`,
    test(e) {
      return e instanceof Error;
    },
    parse: {
      sync(e, t) {
        return { message: t.parse(e.message) };
      },
      async async(e, t) {
        return { message: await t.parse(e.message) };
      },
      stream(e, t) {
        return { message: t.parse(e.message) };
      },
    },
    serialize(e, t) {
      return `new Error(` + t.serialize(e.message) + `)`;
    },
    deserialize(e, t) {
      return Error(t.deserialize(e.message));
    },
  }),
  I = {},
  zo = (e) =>
    new ReadableStream({
      start: (t) => {
        e.on({
          next: (e) => {
            try {
              t.enqueue(e);
            } catch {}
          },
          throw: (e) => {
            t.error(e);
          },
          return: () => {
            try {
              t.close();
            } catch {}
          },
        });
      },
    }),
  Bo = ya({
    tag: `seroval-plugins/web/ReadableStreamFactory`,
    test(e) {
      return e === I;
    },
    parse: {
      sync() {
        return I;
      },
      async async() {
        return await Promise.resolve(I);
      },
      stream() {
        return I;
      },
    },
    serialize() {
      return zo.toString();
    },
    deserialize() {
      return I;
    },
  });
function Vo(e) {
  let t = Pi(),
    n = e.getReader();
  async function r() {
    try {
      let e = await n.read();
      e.done ? t.return(e.value) : (t.next(e.value), await r());
    } catch (e) {
      t.throw(e);
    }
  }
  return (r().catch(() => {}), t);
}
var Ho = [
  Ro,
  Io,
  ya({
    tag: `seroval/plugins/web/ReadableStream`,
    extends: [Bo],
    test(e) {
      return typeof ReadableStream > `u` ? !1 : e instanceof ReadableStream;
    },
    parse: {
      sync(e, t) {
        return { factory: t.parse(I), stream: t.parse(Pi()) };
      },
      async async(e, t) {
        return { factory: await t.parse(I), stream: await t.parse(Vo(e)) };
      },
      stream(e, t) {
        return { factory: t.parse(I), stream: t.parse(Vo(e)) };
      },
    },
    serialize(e, t) {
      return `(` + t.serialize(e.factory) + `)(` + t.serialize(e.stream) + `)`;
    },
    deserialize(e, t) {
      return zo(t.deserialize(e.stream));
    },
  }),
];
function Uo() {
  return [...(te()?.serializationAdapters?.map(xo) ?? []), ...Ho];
}
var Wo = new TextDecoder(),
  Go = new Uint8Array(),
  Ko = 16 * 1024 * 1024,
  qo = 32 * 1024 * 1024,
  Jo = 1024,
  Yo = 1e5;
function Xo(e) {
  let t = new Map(),
    n = new Map(),
    r = new Set(),
    i = !1,
    a = null,
    o = 0,
    s,
    c = new ReadableStream({
      start(e) {
        s = e;
      },
      cancel() {
        i = !0;
        try {
          a?.cancel();
        } catch {}
        (t.forEach((e) => {
          try {
            e.error(Error(`Framed response cancelled`));
          } catch {}
        }),
          t.clear(),
          n.clear(),
          r.clear());
      },
    });
  function l(e) {
    let i = n.get(e);
    if (i) return i;
    if (r.has(e))
      return new ReadableStream({
        start(e) {
          e.close();
        },
      });
    if (n.size >= Jo) throw Error(`Too many raw streams in framed response (max ${Jo})`);
    let a = new ReadableStream({
      start(n) {
        t.set(e, n);
      },
      cancel() {
        (r.add(e), t.delete(e), n.delete(e));
      },
    });
    return (n.set(e, a), a);
  }
  function u(e) {
    return (l(e), t.get(e));
  }
  return (
    (async () => {
      let n = e.getReader();
      a = n;
      let c = [],
        l = 0;
      function d() {
        if (l < 9) return null;
        let e = c[0];
        if (e.length >= 9)
          return {
            type: e[0],
            streamId: ((e[1] << 24) | (e[2] << 16) | (e[3] << 8) | e[4]) >>> 0,
            length: ((e[5] << 24) | (e[6] << 16) | (e[7] << 8) | e[8]) >>> 0,
          };
        let t = new Uint8Array(9),
          n = 0,
          r = 9;
        for (let e = 0; e < c.length && r > 0; e++) {
          let i = c[e],
            a = Math.min(i.length, r);
          (t.set(i.subarray(0, a), n), (n += a), (r -= a));
        }
        return {
          type: t[0],
          streamId: ((t[1] << 24) | (t[2] << 16) | (t[3] << 8) | t[4]) >>> 0,
          length: ((t[5] << 24) | (t[6] << 16) | (t[7] << 8) | t[8]) >>> 0,
        };
      }
      function f(e) {
        if (e === 0) return Go;
        let t = new Uint8Array(e),
          n = 0,
          r = e;
        for (; r > 0 && c.length > 0; ) {
          let e = c[0];
          if (!e) break;
          let i = Math.min(e.length, r);
          (t.set(e.subarray(0, i), n),
            (n += i),
            (r -= i),
            i === e.length ? c.shift() : (c[0] = e.subarray(i)));
        }
        return ((l -= e), t);
      }
      try {
        for (;;) {
          let { done: e, value: a } = await n.read();
          if (i || e) break;
          if (a) {
            if (l + a.length > qo) throw Error(`Framed response buffer exceeded ${qo} bytes`);
            for (c.push(a), l += a.length; ; ) {
              let e = d();
              if (!e) break;
              let { type: n, streamId: i, length: a } = e;
              if (n !== b.JSON && n !== b.CHUNK && n !== b.END && n !== b.ERROR)
                throw Error(`Unknown frame type: ${n}`);
              if (n === b.JSON) {
                if (i !== 0) throw Error(`Invalid JSON frame streamId (expected 0)`);
              } else if (i === 0) throw Error(`Invalid raw frame streamId (expected non-zero)`);
              if (a > Ko) throw Error(`Frame payload too large: ${a} bytes (max ${Ko})`);
              let c = 9 + a;
              if (l < c) break;
              if (++o > Yo) throw Error(`Too many frames in framed response (max ${Yo})`);
              f(9);
              let p = f(a);
              switch (n) {
                case b.JSON:
                  try {
                    s.enqueue(Wo.decode(p));
                  } catch {}
                  break;
                case b.CHUNK: {
                  let e = u(i);
                  e && e.enqueue(p);
                  break;
                }
                case b.END: {
                  let e = u(i);
                  if ((r.add(i), e)) {
                    try {
                      e.close();
                    } catch {}
                    t.delete(i);
                  }
                  break;
                }
                case b.ERROR: {
                  let e = u(i);
                  if ((r.add(i), e)) {
                    let n = Wo.decode(p);
                    (e.error(Error(n)), t.delete(i));
                  }
                  break;
                }
              }
            }
          }
        }
        if (l !== 0) throw Error(`Incomplete frame at end of framed response`);
        try {
          s.close();
        } catch {}
        (t.forEach((e) => {
          try {
            e.close();
          } catch {}
        }),
          t.clear());
      } catch (e) {
        try {
          s.error(e);
        } catch {}
        (t.forEach((t) => {
          try {
            t.error(e);
          } catch {}
        }),
          t.clear());
      } finally {
        try {
          n.releaseLock();
        } catch {}
        a = null;
      }
    })(),
    { getOrCreateStream: l, jsonChunks: c }
  );
}
var Zo = null;
async function Qo(e) {
  e.length > 0 && (await Promise.allSettled(e));
}
var $o = Object.prototype.hasOwnProperty;
function es(e) {
  for (let t in e) if ($o.call(e, t)) return !0;
  return !1;
}
async function ts(e, t, n) {
  Zo ||= Uo();
  let r = t[0],
    i = r.fetch ?? n,
    a = r.data instanceof FormData ? `formData` : `payload`,
    o = r.headers ? new Headers(r.headers) : new Headers();
  if (
    (o.set(`x-tsr-serverFn`, `true`),
    a === `payload` && o.set(`accept`, `${y}, application/x-ndjson, application/json`),
    r.method === `GET`)
  ) {
    if (a === `formData`) throw Error(`FormData is not supported with GET requests`);
    let t = await ns(r);
    if (t !== void 0) {
      let n = ut({ payload: t });
      e.includes(`?`) ? (e += `&${n}`) : (e += `?${n}`);
    }
  }
  let s;
  if (r.method === `POST`) {
    let e = await is(r);
    (e?.contentType && o.set(`content-type`, e.contentType), (s = e?.body));
  }
  return await as(async () => i(e, { method: r.method, headers: o, signal: r.signal, body: s }));
}
async function ns(e) {
  let t = !1,
    n = {};
  if (
    (e.data !== void 0 && ((t = !0), (n.data = e.data)),
    e.context && es(e.context) && ((t = !0), (n.context = e.context)),
    t)
  )
    return rs(n);
}
async function rs(e) {
  return JSON.stringify(await Promise.resolve(P(e, { plugins: Zo })));
}
async function is(e) {
  if (e.data instanceof FormData) {
    let t;
    return (
      e.context && es(e.context) && (t = await rs(e.context)),
      t !== void 0 && e.data.set(_, t),
      { body: e.data }
    );
  }
  let t = await ns(e);
  if (t) return { body: t, contentType: `application/json` };
}
async function as(e) {
  let t;
  try {
    t = await e();
  } catch (e) {
    if (e instanceof Response) t = e;
    else throw (console.log(e), e);
  }
  if (t.headers.get(`x-tss-raw`) === `true`) return t;
  let n = t.headers.get(`content-type`);
  if ((n || Te(), t.headers.get(`x-tss-serialized`))) {
    let e;
    if (n.includes(`application/x-tss-framed`)) {
      if ((S(n), !t.body)) throw Error(`No response body for framed response`);
      let { getOrCreateStream: r, jsonChunks: i } = Xo(t.body),
        a = [Lo(r), ...(Zo || [])],
        o = new Map();
      e = await os({
        jsonStream: i,
        onMessage: (e) => bo(e, { refs: o, plugins: a }),
        onError(e, t) {
          console.error(e, t);
        },
      });
    } else if (n.includes(`application/json`)) {
      let n = await t.json(),
        r = [];
      try {
        e = bo(n, { plugins: Zo });
      } finally {
      }
      await Qo(r);
    }
    if ((e || Te(), e instanceof Error)) throw e;
    return e;
  }
  if (n.includes(`application/json`)) {
    let e = await t.json(),
      n = yt(e);
    if (n) throw n;
    if (lt(e)) throw e;
    return e;
  }
  if (!t.ok) throw Error(await t.text());
  return t;
}
async function os({ jsonStream: e, onMessage: t, onError: n }) {
  let r = e.getReader(),
    { value: i, done: a } = await r.read();
  if (a || !i) throw Error(`Stream ended before first object`);
  let o = JSON.parse(i),
    s = !1,
    c = (async () => {
      try {
        for (;;) {
          let { value: e, done: i } = await r.read();
          if (i) break;
          if (e)
            try {
              let n = [];
              try {
                t(JSON.parse(e));
              } finally {
              }
              await Qo(n);
            } catch (t) {
              n?.(`Invalid JSON: ${e}`, t);
            }
        }
      } catch (e) {
        s || n?.(`Stream processing error:`, e);
      }
    })(),
    l,
    u = [];
  try {
    l = t(o);
  } catch (e) {
    throw ((s = !0), r.cancel().catch(() => {}), e);
  }
  return (
    await Qo(u),
    Promise.resolve(l).catch(() => {
      ((s = !0), r.cancel().catch(() => {}));
    }),
    c.finally(() => {
      try {
        r.releaseLock();
      } catch {}
    }),
    l
  );
}
function ss(e) {
  let t = `/_serverFn/` + e;
  return Object.assign(
    (...e) => {
      let n = te()?.serverFns?.fetch;
      return ts(t, e, n ?? fetch);
    },
    { url: t, serverFnMeta: { id: e }, [v]: !0 },
  );
}
var cs = F({
  key: `$TSS/serverfn`,
  test: (e) => (typeof e != `function` || !(v in e) ? !1 : !!e[v]),
  toSerializable: ({ serverFnMeta: e }) => ({ functionId: e.id }),
  fromSerializable: ({ functionId: e }) => ss(e),
});
function ls(e) {
  return e.replaceAll(`\0`, `/`).replaceAll(`�`, `/`);
}
function us(e, t) {
  ((e.id = t.i),
    (e.__beforeLoadContext = t.b),
    (e.loaderData = t.l),
    (e.status = t.s),
    (e.ssr = t.ssr),
    (e.updatedAt = t.u),
    (e.error = t.e),
    t.g !== void 0 && (e.globalNotFound = t.g));
}
async function ds(e) {
  window.$_TSR || Te();
  let t = e.options.serializationAdapters;
  if (t?.length) {
    let e = new Map();
    (t.forEach((t) => {
      e.set(t.key, t.fromSerializable);
    }),
      (window.$_TSR.t = e),
      window.$_TSR.buffer.forEach((e) => e()));
  }
  ((window.$_TSR.initialized = !0), window.$_TSR.router || Te());
  let n = window.$_TSR.router;
  (n.matches.forEach((e) => {
    e.i = ls(e.i);
  }),
    (n.lastMatchId &&= ls(n.lastMatchId)));
  let { manifest: r, dehydratedData: i, lastMatchId: a } = n;
  e.ssr = { manifest: r };
  let o = document.querySelector(`meta[property="csp-nonce"]`)?.content;
  ((e.options.ssr = { nonce: o }), await e.options.hydrate?.(i));
  let s = e.matchRoutes(e.stores.location.get()),
    c = Promise.all(s.map((t) => e.loadRouteChunk(e.looseRoutesById[t.routeId])));
  function l(t) {
    let n = e.looseRoutesById[t.routeId].options.pendingMinMs ?? e.options.defaultPendingMinMs;
    if (n) {
      let r = pe();
      ((t._nonReactive.minPendingPromise = r),
        (t._forcePending = !0),
        setTimeout(() => {
          (r.resolve(),
            e.updateMatch(
              t.id,
              (e) => ((e._nonReactive.minPendingPromise = void 0), { ...e, _forcePending: void 0 }),
            ));
        }, n));
    }
  }
  function u(t) {
    let n = e.looseRoutesById[t.routeId];
    n && (n.options.ssr = t.ssr);
  }
  let d;
  (s.forEach((e) => {
    let t = n.matches.find((t) => t.i === e.id);
    if (!t) {
      ((e._nonReactive.dehydrated = !1), (e.ssr = !1), u(e));
      return;
    }
    (us(e, t),
      u(e),
      (e._nonReactive.dehydrated = e.ssr !== !1),
      (e.ssr === `data-only` || e.ssr === !1) && d === void 0 && ((d = e.index), l(e)));
  }),
    e.stores.setMatches(s));
  let f = e.stores.matches.get(),
    p = e.stores.location.get();
  await Promise.all(
    f.map(async (t) => {
      try {
        let n = e.looseRoutesById[t.routeId],
          r = f[t.index - 1]?.context ?? e.options.context;
        if (n.options.context) {
          let i = {
            deps: t.loaderDeps,
            params: t.params,
            context: r ?? {},
            location: p,
            navigate: (t) => e.navigate({ ...t, _fromLocation: p }),
            buildLocation: e.buildLocation,
            cause: t.cause,
            abortController: t.abortController,
            preload: !1,
            matches: s,
            routeId: n.id,
          };
          t.__routeContext = n.options.context(i) ?? void 0;
        }
        t.context = { ...r, ...t.__routeContext, ...t.__beforeLoadContext };
        let i = {
            ssr: e.options.ssr,
            matches: f,
            match: t,
            params: t.params,
            loaderData: t.loaderData,
          },
          a = await n.options.head?.(i),
          o = await n.options.scripts?.(i);
        ((t.meta = a?.meta),
          (t.links = a?.links),
          (t.headScripts = a?.scripts),
          (t.styles = a?.styles),
          (t.scripts = o));
      } catch (e) {
        if (lt(e))
          ((t.error = { isNotFound: !0 }),
            console.error(`NotFound error during hydration for routeId: ${t.routeId}`, e));
        else
          throw (
            (t.error = e),
            console.error(`Error during hydration for route ${t.routeId}:`, e),
            e
          );
      }
    }),
  );
  let m = s[s.length - 1].id !== a;
  if (!s.some((e) => e.ssr === !1) && !m)
    return (
      s.forEach((e) => {
        e._nonReactive.dehydrated = void 0;
      }),
      e.stores.resolvedLocation.set(e.stores.location.get()),
      c
    );
  let h = Promise.resolve()
    .then(() => e.load())
    .catch((e) => {
      console.error(`Error during router hydration:`, e);
    });
  if (m) {
    let t = s[1];
    (t || Te(),
      l(t),
      (t._displayPending = !0),
      (t._nonReactive.displayPendingPromise = h),
      h.then(() => {
        e.batch(() => {
          (e.stores.status.get() === `pending` &&
            (e.stores.status.set(`idle`), e.stores.resolvedLocation.set(e.stores.location.get())),
            e.updateMatch(t.id, (e) => ({
              ...e,
              _displayPending: void 0,
              displayPendingPromise: void 0,
            })));
        });
      }));
  }
  return c;
}
var L = n(i(), 1),
  R = s();
function fs({ promise: e }) {
  if (r) return r(e);
  let t = Nn(e);
  if (t[Mn].status === `pending`) throw t;
  if (t[Mn].status === `error`) throw t[Mn].error;
  return t[Mn].data;
}
function ps(e) {
  let t = (0, R.jsx)(ms, { ...e });
  return e.fallback ? (0, R.jsx)(L.Suspense, { fallback: e.fallback, children: t }) : t;
}
function ms(e) {
  let t = fs(e);
  return e.children(t);
}
function hs(e) {
  let t = e.errorComponent ?? _s;
  return (0, R.jsx)(gs, {
    getResetKey: e.getResetKey,
    onCatch: e.onCatch,
    children: ({ error: n, reset: r }) =>
      n ? L.createElement(t, { error: n, reset: r }) : e.children,
  });
}
var gs = class extends L.Component {
  constructor(...e) {
    (super(...e), (this.state = { error: null }));
  }
  static getDerivedStateFromProps(e, t) {
    let n = e.getResetKey();
    return t.error && t.resetKey !== n ? { resetKey: n, error: null } : { resetKey: n };
  }
  static getDerivedStateFromError(e) {
    return { error: e };
  }
  reset() {
    this.setState({ error: null });
  }
  componentDidCatch(e, t) {
    this.props.onCatch && this.props.onCatch(e, t);
  }
  render() {
    return this.props.children({
      error: this.state.error,
      reset: () => {
        this.reset();
      },
    });
  }
};
function _s({ error: e }) {
  let [t, n] = L.useState(!1);
  return (0, R.jsxs)(`div`, {
    style: { padding: `.5rem`, maxWidth: `100%` },
    children: [
      (0, R.jsxs)(`div`, {
        style: { display: `flex`, alignItems: `center`, gap: `.5rem` },
        children: [
          (0, R.jsx)(`strong`, { style: { fontSize: `1rem` }, children: `Something went wrong!` }),
          (0, R.jsx)(`button`, {
            style: {
              appearance: `none`,
              fontSize: `.6em`,
              border: `1px solid currentColor`,
              padding: `.1rem .2rem`,
              fontWeight: `bold`,
              borderRadius: `.25rem`,
            },
            onClick: () => n((e) => !e),
            children: t ? `Hide Error` : `Show Error`,
          }),
        ],
      }),
      (0, R.jsx)(`div`, { style: { height: `.25rem` } }),
      t
        ? (0, R.jsx)(`div`, {
            children: (0, R.jsx)(`pre`, {
              style: {
                fontSize: `.7em`,
                border: `1px solid red`,
                borderRadius: `.25rem`,
                padding: `.3rem`,
                color: `red`,
                overflow: `auto`,
              },
              children: e.message ? (0, R.jsx)(`code`, { children: e.message }) : null,
            }),
          })
        : null,
    ],
  });
}
function vs({ children: e, fallback: t = null }) {
  return ys() ? (0, R.jsx)(L.Fragment, { children: e }) : (0, R.jsx)(L.Fragment, { children: t });
}
function ys() {
  return L.useSyncExternalStore(
    bs,
    () => !0,
    () => !1,
  );
}
function bs() {
  return () => {};
}
var xs = L.createContext(void 0),
  Ss = L.createContext(void 0),
  z = ((e) => (
    (e[(e.None = 0)] = `None`),
    (e[(e.Mutable = 1)] = `Mutable`),
    (e[(e.Watching = 2)] = `Watching`),
    (e[(e.RecursedCheck = 4)] = `RecursedCheck`),
    (e[(e.Recursed = 8)] = `Recursed`),
    (e[(e.Dirty = 16)] = `Dirty`),
    (e[(e.Pending = 32)] = `Pending`),
    e
  ))(z || {});
function Cs({ update: e, notify: t, unwatched: n }) {
  return { link: r, unlink: i, propagate: a, checkDirty: o, shallowPropagate: s };
  function r(e, t, n) {
    let r = t.depsTail;
    if (r !== void 0 && r.dep === e) return;
    let i = r === void 0 ? t.deps : r.nextDep;
    if (i !== void 0 && i.dep === e) {
      ((i.version = n), (t.depsTail = i));
      return;
    }
    let a = e.subsTail;
    if (a !== void 0 && a.version === n && a.sub === t) return;
    let o =
      (t.depsTail =
      e.subsTail =
        { version: n, dep: e, sub: t, prevDep: r, nextDep: i, prevSub: a, nextSub: void 0 });
    (i !== void 0 && (i.prevDep = o),
      r === void 0 ? (t.deps = o) : (r.nextDep = o),
      a === void 0 ? (e.subs = o) : (a.nextSub = o));
  }
  function i(e, t = e.sub) {
    let r = e.dep,
      i = e.prevDep,
      a = e.nextDep,
      o = e.nextSub,
      s = e.prevSub;
    return (
      a === void 0 ? (t.depsTail = i) : (a.prevDep = i),
      i === void 0 ? (t.deps = a) : (i.nextDep = a),
      o === void 0 ? (r.subsTail = s) : (o.prevSub = s),
      s === void 0 ? (r.subs = o) === void 0 && n(r) : (s.nextSub = o),
      a
    );
  }
  function a(e) {
    let n = e.nextSub,
      r;
    top: do {
      let i = e.sub,
        a = i.flags;
      if (
        (a & 60
          ? a & 12
            ? a & 4
              ? !(a & 48) && c(e, i)
                ? ((i.flags = a | 40), (a &= 1))
                : (a = 0)
              : (i.flags = (a & -9) | 32)
            : (a = 0)
          : (i.flags = a | 32),
        a & 2 && t(i),
        a & 1)
      ) {
        let t = i.subs;
        if (t !== void 0) {
          let i = (e = t).nextSub;
          i !== void 0 && ((r = { value: n, prev: r }), (n = i));
          continue;
        }
      }
      if ((e = n) !== void 0) {
        n = e.nextSub;
        continue;
      }
      for (; r !== void 0; )
        if (((e = r.value), (r = r.prev), e !== void 0)) {
          n = e.nextSub;
          continue top;
        }
      break;
    } while (!0);
  }
  function o(t, n) {
    let r,
      i = 0,
      a = !1;
    top: do {
      let o = t.dep,
        c = o.flags;
      if (n.flags & 16) a = !0;
      else if ((c & 17) == 17) {
        if (e(o)) {
          let e = o.subs;
          (e.nextSub !== void 0 && s(e), (a = !0));
        }
      } else if ((c & 33) == 33) {
        ((t.nextSub !== void 0 || t.prevSub !== void 0) && (r = { value: t, prev: r }),
          (t = o.deps),
          (n = o),
          ++i);
        continue;
      }
      if (!a) {
        let e = t.nextDep;
        if (e !== void 0) {
          t = e;
          continue;
        }
      }
      for (; i--; ) {
        let i = n.subs,
          o = i.nextSub !== void 0;
        if ((o ? ((t = r.value), (r = r.prev)) : (t = i), a)) {
          if (e(n)) {
            (o && s(i), (n = t.sub));
            continue;
          }
          a = !1;
        } else n.flags &= -33;
        n = t.sub;
        let c = t.nextDep;
        if (c !== void 0) {
          t = c;
          continue top;
        }
      }
      return a;
    } while (!0);
  }
  function s(e) {
    do {
      let n = e.sub,
        r = n.flags;
      (r & 48) == 32 && ((n.flags = r | 16), (r & 6) == 2 && t(n));
    } while ((e = e.nextSub) !== void 0);
  }
  function c(e, t) {
    let n = t.depsTail;
    for (; n !== void 0; ) {
      if (n === e) return !0;
      n = n.prevDep;
    }
    return !1;
  }
}
function ws(e, t, n) {
  let r = typeof e == `object`,
    i = r ? e : void 0;
  return {
    next: (r ? e.next : e)?.bind(i),
    error: (r ? e.error : t)?.bind(i),
    complete: (r ? e.complete : n)?.bind(i),
  };
}
var Ts = [],
  Es = 0,
  {
    link: Ds,
    unlink: Os,
    propagate: ks,
    checkDirty: As,
    shallowPropagate: js,
  } = Cs({
    update(e) {
      return e._update();
    },
    notify(e) {
      ((Ts[Ns++] = e), (e.flags &= ~z.Watching));
    },
    unwatched(e) {
      e.depsTail !== void 0 && ((e.depsTail = void 0), (e.flags = z.Mutable | z.Dirty), Ls(e));
    },
  }),
  Ms = 0,
  Ns = 0,
  Ps,
  Fs = 0;
function Is(e) {
  try {
    (++Fs, e());
  } finally {
    --Fs || Rs();
  }
}
function Ls(e) {
  let t = e.depsTail,
    n = t === void 0 ? e.deps : t.nextDep;
  for (; n !== void 0; ) n = Os(n, e);
}
function Rs() {
  if (!(Fs > 0)) {
    for (; Ms < Ns; ) {
      let e = Ts[Ms];
      ((Ts[Ms++] = void 0), e.notify());
    }
    ((Ms = 0), (Ns = 0));
  }
}
function zs(e, t) {
  let n = typeof e == `function`,
    r = e,
    i = {
      _snapshot: n ? void 0 : e,
      subs: void 0,
      subsTail: void 0,
      deps: void 0,
      depsTail: void 0,
      flags: n ? z.None : z.Mutable,
      get() {
        return (Ps !== void 0 && Ds(i, Ps, Es), i._snapshot);
      },
      subscribe(e) {
        let t = ws(e),
          n = { current: !1 },
          r = Bs(() => {
            (i.get(), n.current ? t.next?.(i._snapshot) : (n.current = !0));
          });
        return {
          unsubscribe: () => {
            r.stop();
          },
        };
      },
      _update(e) {
        let a = Ps,
          o = t?.compare ?? Object.is;
        if (n) ((Ps = i), ++Es, (i.depsTail = void 0));
        else if (e === void 0) return !1;
        n && (i.flags = z.Mutable | z.RecursedCheck);
        try {
          let t = i._snapshot,
            a = typeof e == `function` ? e(t) : e === void 0 && n ? r(t) : e;
          return t === void 0 || !o(t, a) ? ((i._snapshot = a), !0) : !1;
        } finally {
          ((Ps = a), n && (i.flags &= ~z.RecursedCheck), Ls(i));
        }
      },
    };
  return (
    n
      ? ((i.flags = z.Mutable | z.Dirty),
        (i.get = function () {
          let e = i.flags;
          if (e & z.Dirty || (e & z.Pending && As(i.deps, i))) {
            if (i._update()) {
              let e = i.subs;
              e !== void 0 && js(e);
            }
          } else e & z.Pending && (i.flags = e & ~z.Pending);
          return (Ps !== void 0 && Ds(i, Ps, Es), i._snapshot);
        }))
      : (i.set = function (e) {
          if (i._update(e)) {
            let e = i.subs;
            e !== void 0 && (ks(e), js(e), Rs());
          }
        }),
    i
  );
}
function Bs(e) {
  let t = () => {
      let t = Ps;
      ((Ps = n), ++Es, (n.depsTail = void 0), (n.flags = z.Watching | z.RecursedCheck));
      try {
        return e();
      } finally {
        ((Ps = t), (n.flags &= ~z.RecursedCheck), Ls(n));
      }
    },
    n = {
      deps: void 0,
      depsTail: void 0,
      subs: void 0,
      subsTail: void 0,
      flags: z.Watching | z.RecursedCheck,
      notify() {
        let e = this.flags;
        e & z.Dirty || (e & z.Pending && As(this.deps, this)) ? t() : (this.flags = z.Watching);
      },
      stop() {
        ((this.flags = z.None), (this.depsTail = void 0), Ls(this));
      },
    };
  return (t(), n);
}
var Vs = u((e) => {
    var t = i();
    function n(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var r = typeof Object.is == `function` ? Object.is : n,
      a = t.useState,
      o = t.useEffect,
      s = t.useLayoutEffect,
      c = t.useDebugValue;
    function l(e, t) {
      var n = t(),
        r = a({ inst: { value: n, getSnapshot: t } }),
        i = r[0].inst,
        l = r[1];
      return (
        s(
          function () {
            ((i.value = n), (i.getSnapshot = t), u(i) && l({ inst: i }));
          },
          [e, n, t],
        ),
        o(
          function () {
            return (
              u(i) && l({ inst: i }),
              e(function () {
                u(i) && l({ inst: i });
              })
            );
          },
          [e],
        ),
        c(n),
        n
      );
    }
    function u(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !r(e, n);
      } catch {
        return !0;
      }
    }
    function d(e, t) {
      return t();
    }
    var f =
      typeof window > `u` || window.document === void 0 || window.document.createElement === void 0
        ? d
        : l;
    e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
  }),
  Hs = u((e, t) => {
    t.exports = Vs();
  }),
  Us = u((e) => {
    var t = i(),
      n = Hs();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var a = typeof Object.is == `function` ? Object.is : r,
      o = n.useSyncExternalStore,
      s = t.useRef,
      c = t.useEffect,
      l = t.useMemo,
      u = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function (e, t, n, r, i) {
      var d = s(null);
      if (d.current === null) {
        var f = { hasValue: !1, value: null };
        d.current = f;
      } else f = d.current;
      d = l(
        function () {
          function e(e) {
            if (!o) {
              if (((o = !0), (s = e), (e = r(e)), i !== void 0 && f.hasValue)) {
                var t = f.value;
                if (i(t, e)) return (c = t);
              }
              return (c = e);
            }
            if (((t = c), a(s, e))) return t;
            var n = r(e);
            return i !== void 0 && i(t, n) ? ((s = e), t) : ((s = e), (c = n));
          }
          var o = !1,
            s,
            c,
            l = n === void 0 ? null : n;
          return [
            function () {
              return e(t());
            },
            l === null
              ? void 0
              : function () {
                  return e(l());
                },
          ];
        },
        [t, n, r, i],
      );
      var p = o(e, d[0], d[1]);
      return (
        c(
          function () {
            ((f.hasValue = !0), (f.value = p));
          },
          [p],
        ),
        u(p),
        p
      );
    };
  }),
  Ws = u((e, t) => {
    t.exports = Us();
  })();
function Gs(e, t) {
  return e === t;
}
function Ks(e, t, n = Gs) {
  let r = (0, L.useCallback)(
      (t) => {
        if (!e) return () => {};
        let { unsubscribe: n } = e.subscribe(t);
        return n;
      },
      [e],
    ),
    i = (0, L.useCallback)(() => e?.get(), [e]);
  return (0, Ws.useSyncExternalStoreWithSelector)(r, i, i, t, n);
}
var qs = { get: () => void 0, subscribe: () => ({ unsubscribe: () => {} }) };
function Js(e) {
  let t = l(),
    n = L.useContext(e.from ? Ss : xs),
    r = e.from ?? n,
    i = r ? (e.from ? t.stores.getRouteMatchStore(r) : t.stores.matchStores.get(r)) : void 0,
    a = L.useRef(void 0);
  return Ks(i ?? qs, (n) => {
    if (((e.shouldThrow ?? !0) && !n && Te(), n === void 0)) return;
    let r = e.select ? e.select(n) : n;
    if (e.structuralSharing ?? t.options.defaultStructuralSharing) {
      let e = le(a.current, r);
      return ((a.current = e), e);
    }
    return r;
  });
}
function Ys(e) {
  return Js({
    from: e.from,
    strict: e.strict,
    structuralSharing: e.structuralSharing,
    select: (t) => (e.select ? e.select(t.loaderData) : t.loaderData),
  });
}
function Xs(e) {
  let { select: t, ...n } = e;
  return Js({ ...n, select: (e) => (t ? t(e.loaderDeps) : e.loaderDeps) });
}
function Zs(e) {
  return Js({
    from: e.from,
    shouldThrow: e.shouldThrow,
    structuralSharing: e.structuralSharing,
    strict: e.strict,
    select: (t) => {
      let n = e.strict === !1 ? t.params : t._strictParams;
      return e.select ? e.select(n) : n;
    },
  });
}
function Qs(e) {
  return Js({
    from: e.from,
    strict: e.strict,
    shouldThrow: e.shouldThrow,
    structuralSharing: e.structuralSharing,
    select: (t) => (e.select ? e.select(t.search) : t.search),
  });
}
function $s(e) {
  let t = l();
  return L.useCallback((n) => t.navigate({ ...n, from: n.from ?? e?.from }), [e?.from, t]);
}
function ec(e) {
  return Js({ ...e, select: (t) => (e.select ? e.select(t.context) : t.context) });
}
var tc = n(m(), 1);
function nc(t, n) {
  let r = l(),
    i = e(n),
    {
      activeProps: a,
      inactiveProps: s,
      activeOptions: c,
      to: u,
      preload: d,
      preloadDelay: f,
      preloadIntentProximity: p,
      hashScrollIntoView: m,
      replace: h,
      startTransition: g,
      resetScroll: _,
      viewTransition: v,
      children: y,
      target: b,
      disabled: x,
      style: ee,
      className: S,
      onClick: te,
      onBlur: ne,
      onFocus: re,
      onMouseEnter: C,
      onMouseLeave: ae,
      onTouchStart: oe,
      ignoreBlocker: se,
      params: ce,
      search: le,
      hash: ue,
      state: de,
      mask: w,
      reloadDocument: E,
      unsafeRelative: pe,
      from: me,
      _fromLocation: he,
      ...ge
    } = t,
    D = ys(),
    _e = L.useMemo(
      () => t,
      [
        r,
        t.from,
        t._fromLocation,
        t.hash,
        t.to,
        t.search,
        t.params,
        t.state,
        t.mask,
        t.unsafeRelative,
      ],
    ),
    ye = Ks(
      r.stores.location,
      (e) => e,
      (e, t) => e.href === t.href,
    ),
    be = L.useMemo(() => {
      let e = { _fromLocation: ye, ..._e };
      return r.buildLocation(e);
    }, [r, ye, _e]),
    xe = be.maskedLocation ? be.maskedLocation.publicHref : be.publicHref,
    Se = be.maskedLocation ? be.maskedLocation.external : be.external,
    Ce = L.useMemo(() => dc(xe, Se, r.history, x), [x, Se, xe, r.history]),
    we = L.useMemo(() => {
      if (Ce?.external) return ve(Ce.href, r.protocolAllowlist) ? void 0 : Ce.href;
      if (!fc(u) && !(typeof u != `string` || u.indexOf(`:`) === -1))
        try {
          return (new URL(u), ve(u, r.protocolAllowlist) ? void 0 : u);
        } catch {}
    }, [u, Ce, r.protocolAllowlist]),
    Te = L.useMemo(() => {
      if (we) return !1;
      if (c?.exact) {
        if (!rt(ye.pathname, be.pathname, r.basepath)) return !1;
      } else {
        let e = nt(ye.pathname, r.basepath),
          t = nt(be.pathname, r.basepath);
        if (!(e.startsWith(t) && (e.length === t.length || e[t.length] === `/`))) return !1;
      }
      return (c?.includeSearch ?? !0) &&
        !fe(ye.search, be.search, { partial: !c?.exact, ignoreUndefined: !c?.explicitUndefined })
        ? !1
        : c?.includeHash
          ? D && ye.hash === be.hash
          : !0;
    }, [
      c?.exact,
      c?.explicitUndefined,
      c?.includeHash,
      c?.includeSearch,
      ye,
      we,
      D,
      be.hash,
      be.pathname,
      be.search,
      r.basepath,
    ]),
    Ee = Te ? (ie(a, {}) ?? ic) : rc,
    De = Te ? rc : (ie(s, {}) ?? rc),
    Oe = [S, Ee.className, De.className].filter(Boolean).join(` `),
    ke = (ee || Ee.style || De.style) && { ...ee, ...Ee.style, ...De.style },
    [Ae, je] = L.useState(!1),
    Me = L.useRef(!1),
    Ne = t.reloadDocument || we ? !1 : (d ?? r.options.defaultPreload),
    Pe = f ?? r.options.defaultPreloadDelay ?? 0,
    Fe = L.useCallback(() => {
      r.preloadRoute({ ..._e, _builtLocation: be }).catch((e) => {
        (console.warn(e), console.warn(Pn));
      });
    }, [r, _e, be]);
  (o(
    i,
    L.useCallback(
      (e) => {
        e?.isIntersecting && Fe();
      },
      [Fe],
    ),
    lc,
    { disabled: !!x || Ne !== `viewport` },
  ),
    L.useEffect(() => {
      Me.current || (!x && Ne === `render` && (Fe(), (Me.current = !0)));
    }, [x, Fe, Ne]));
  let Ie = (e) => {
    let t = e.currentTarget.getAttribute(`target`),
      n = b === void 0 ? t : b;
    if (!x && !mc(e) && !e.defaultPrevented && (!n || n === `_self`) && e.button === 0) {
      (e.preventDefault(),
        (0, tc.flushSync)(() => {
          je(!0);
        }));
      let t = r.subscribe(`onResolved`, () => {
        (t(), je(!1));
      });
      r.navigate({
        ..._e,
        replace: h,
        resetScroll: _,
        hashScrollIntoView: m,
        startTransition: g,
        viewTransition: v,
        ignoreBlocker: se,
      });
    }
  };
  if (we)
    return {
      ...ge,
      ref: i,
      href: we,
      ...(y && { children: y }),
      ...(b && { target: b }),
      ...(x && { disabled: x }),
      ...(ee && { style: ee }),
      ...(S && { className: S }),
      ...(te && { onClick: te }),
      ...(ne && { onBlur: ne }),
      ...(re && { onFocus: re }),
      ...(C && { onMouseEnter: C }),
      ...(ae && { onMouseLeave: ae }),
      ...(oe && { onTouchStart: oe }),
    };
  let Le = (e) => {
      if (x || Ne !== `intent`) return;
      if (!Pe) {
        Fe();
        return;
      }
      let t = e.currentTarget;
      if (cc.has(t)) return;
      let n = setTimeout(() => {
        (cc.delete(t), Fe());
      }, Pe);
      cc.set(t, n);
    },
    Re = (e) => {
      x || Ne !== `intent` || Fe();
    },
    ze = (e) => {
      if (x || !Ne || !Pe) return;
      let t = e.currentTarget,
        n = cc.get(t);
      n && (clearTimeout(n), cc.delete(t));
    };
  return {
    ...ge,
    ...Ee,
    ...De,
    href: Ce?.href,
    ref: i,
    onClick: uc([te, Ie]),
    onBlur: uc([ne, ze]),
    onFocus: uc([re, Le]),
    onMouseEnter: uc([C, Le]),
    onMouseLeave: uc([ae, ze]),
    onTouchStart: uc([oe, Re]),
    disabled: !!x,
    target: b,
    ...(ke && { style: ke }),
    ...(Oe && { className: Oe }),
    ...(x && ac),
    ...(Te && oc),
    ...(D && Ae && sc),
  };
}
var rc = {},
  ic = { className: `active` },
  ac = { role: `link`, "aria-disabled": !0 },
  oc = { "data-status": `active`, "aria-current": `page` },
  sc = { "data-transitioning": `transitioning` },
  cc = new WeakMap(),
  lc = { rootMargin: `100px` },
  uc = (e) => (t) => {
    for (let n of e)
      if (n) {
        if (t.defaultPrevented) return;
        n(t);
      }
  };
function dc(e, t, n, r) {
  if (!r) return t ? { href: e, external: !0 } : { href: n.createHref(e) || `/`, external: !1 };
}
function fc(e) {
  if (typeof e != `string`) return !1;
  let t = e.charCodeAt(0);
  return t === 47 ? e.charCodeAt(1) !== 47 : t === 46;
}
var pc = L.forwardRef((e, t) => {
  let { _asChild: n, ...r } = e,
    { type: i, ...a } = nc(r, t),
    o =
      typeof r.children == `function`
        ? r.children({ isActive: a[`data-status`] === `active` })
        : r.children;
  if (!n) {
    let { disabled: e, ...t } = a;
    return L.createElement(`a`, t, o);
  }
  return L.createElement(n, a, o);
});
function mc(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
var hc = class extends Vn {
  constructor(e) {
    (super(e),
      (this.useMatch = (e) =>
        Js({ select: e?.select, from: this.id, structuralSharing: e?.structuralSharing })),
      (this.useRouteContext = (e) => ec({ ...e, from: this.id })),
      (this.useSearch = (e) =>
        Qs({ select: e?.select, structuralSharing: e?.structuralSharing, from: this.id })),
      (this.useParams = (e) =>
        Zs({ select: e?.select, structuralSharing: e?.structuralSharing, from: this.id })),
      (this.useLoaderDeps = (e) => Xs({ ...e, from: this.id })),
      (this.useLoaderData = (e) => Ys({ ...e, from: this.id })),
      (this.useNavigate = () => $s({ from: this.fullPath })),
      (this.Link = L.forwardRef((e, t) => (0, R.jsx)(pc, { ref: t, from: this.fullPath, ...e }))));
  }
};
function gc(e) {
  return new hc(e);
}
function _c() {
  return (e) => yc(e);
}
var vc = class extends Hn {
  constructor(e) {
    (super(e),
      (this.useMatch = (e) =>
        Js({ select: e?.select, from: this.id, structuralSharing: e?.structuralSharing })),
      (this.useRouteContext = (e) => ec({ ...e, from: this.id })),
      (this.useSearch = (e) =>
        Qs({ select: e?.select, structuralSharing: e?.structuralSharing, from: this.id })),
      (this.useParams = (e) =>
        Zs({ select: e?.select, structuralSharing: e?.structuralSharing, from: this.id })),
      (this.useLoaderDeps = (e) => Xs({ ...e, from: this.id })),
      (this.useLoaderData = (e) => Ys({ ...e, from: this.id })),
      (this.useNavigate = () => $s({ from: this.fullPath })),
      (this.Link = L.forwardRef((e, t) => (0, R.jsx)(pc, { ref: t, from: this.fullPath, ...e }))));
  }
};
function yc(e) {
  return new vc(e);
}
function bc(e) {
  return new xc(e, { silent: !0 }).createRoute;
}
var xc = class {
  constructor(e, t) {
    ((this.path = e),
      (this.createRoute = (e) => {
        let t = gc(e);
        return ((t.isRoot = !1), t);
      }),
      (this.silent = t?.silent));
  }
};
function Sc(e, t) {
  let n,
    i,
    a,
    o,
    s = () => (
      (n ||= e()
        .then((e) => {
          ((n = void 0), (i = e[t ?? `default`]));
        })
        .catch((e) => {
          if (
            ((a = e),
            me(a) && a instanceof Error && typeof window < `u` && typeof sessionStorage < `u`)
          ) {
            let e = `tanstack_router_reload:${a.message}`;
            sessionStorage.getItem(e) || (sessionStorage.setItem(e, `1`), (o = !0));
          }
        })),
      n
    ),
    c = function (e) {
      if (o) throw (window.location.reload(), new Promise(() => {}));
      if (a) throw a;
      if (!i)
        if (r) r(s());
        else throw s();
      return L.createElement(i, e);
    };
  return ((c.preload = s), c);
}
function Cc(e) {
  let t = l(),
    n = `not-found-${Ks(t.stores.location, (e) => e.pathname)}-${Ks(t.stores.status, (e) => e)}`;
  return (0, R.jsx)(hs, {
    getResetKey: () => n,
    onCatch: (t, n) => {
      if (lt(t)) e.onCatch?.(t, n);
      else throw t;
    },
    errorComponent: ({ error: t }) => {
      if (lt(t)) return e.fallback?.(t);
      throw t;
    },
    children: e.children,
  });
}
function wc() {
  return (0, R.jsx)(`p`, { children: `Not Found` });
}
function Tc(e) {
  return (0, R.jsx)(R.Fragment, { children: e.children });
}
function Ec(e, t, n) {
  return t.options.notFoundComponent
    ? (0, R.jsx)(t.options.notFoundComponent, { ...n })
    : e.options.defaultNotFoundComponent
      ? (0, R.jsx)(e.options.defaultNotFoundComponent, { ...n })
      : (0, R.jsx)(wc, {});
}
var Dc = L.memo(function ({ matchId: e }) {
  let t = l(),
    n = t.stores.matchStores.get(e);
  n || Te();
  let r = Ks(t.stores.loadedAt, (e) => e),
    i = Ks(n, (e) => e);
  return (0, R.jsx)(Oc, {
    router: t,
    matchId: e,
    resetKey: r,
    matchState: L.useMemo(() => {
      let e = i.routeId,
        n = t.routesById[e].parentRoute?.id;
      return { routeId: e, ssr: i.ssr, _displayPending: i._displayPending, parentRouteId: n };
    }, [i._displayPending, i.routeId, i.ssr, t.routesById]),
  });
});
function Oc({ router: e, matchId: t, resetKey: n, matchState: r }) {
  let i = e.routesById[r.routeId],
    a = i.options.pendingComponent ?? e.options.defaultPendingComponent,
    o = a ? (0, R.jsx)(a, {}) : null,
    s = i.options.errorComponent ?? e.options.defaultErrorComponent,
    c = i.options.onCatch ?? e.options.defaultOnCatch,
    l = i.isRoot
      ? (i.options.notFoundComponent ?? e.options.notFoundRoute?.options.component)
      : i.options.notFoundComponent,
    u = r.ssr === !1 || r.ssr === `data-only`,
    d =
      (!i.isRoot || i.options.wrapInSuspense || u) &&
      (i.options.wrapInSuspense ?? a ?? (i.options.errorComponent?.preload || u))
        ? L.Suspense
        : Tc,
    f = s ? hs : Tc,
    p = l ? Cc : Tc;
  return (0, R.jsxs)(i.isRoot ? (i.options.shellComponent ?? Tc) : Tc, {
    children: [
      (0, R.jsx)(xs.Provider, {
        value: t,
        children: (0, R.jsx)(d, {
          fallback: o,
          children: (0, R.jsx)(f, {
            getResetKey: () => n,
            errorComponent: s || _s,
            onCatch: (e, t) => {
              if (lt(e)) throw ((e.routeId ??= r.routeId), e);
              c?.(e, t);
            },
            children: (0, R.jsx)(p, {
              fallback: (e) => {
                if (
                  ((e.routeId ??= r.routeId),
                  !l || (e.routeId && e.routeId !== r.routeId) || (!e.routeId && !i.isRoot))
                )
                  throw e;
                return L.createElement(l, e);
              },
              children:
                u || r._displayPending
                  ? (0, R.jsx)(vs, { fallback: o, children: (0, R.jsx)(Ac, { matchId: t }) })
                  : (0, R.jsx)(Ac, { matchId: t }),
            }),
          }),
        }),
      }),
      r.parentRouteId === `__root__`
        ? (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(kc, { resetKey: n }), (e.options.scrollRestoration, null)],
          })
        : null,
    ],
  });
}
function kc({ resetKey: e }) {
  let t = l(),
    n = L.useRef(void 0);
  return (
    c(() => {
      let e = t.latestLocation.href;
      (n.current === void 0 || n.current !== e) &&
        (t.emit({
          type: `onRendered`,
          ...on(t.stores.location.get(), t.stores.resolvedLocation.get()),
        }),
        (n.current = e));
    }, [t.latestLocation.state.__TSR_key, e, t]),
    null
  );
}
var Ac = L.memo(function ({ matchId: e }) {
    let t = l(),
      n = (e, n) => t.getMatch(e.id)?._nonReactive[n] ?? e._nonReactive[n],
      r = t.stores.matchStores.get(e);
    r || Te();
    let i = Ks(r, (e) => e),
      a = i.routeId,
      o = t.routesById[a],
      s = L.useMemo(() => {
        let e = (t.routesById[a].options.remountDeps ?? t.options.defaultRemountDeps)?.({
          routeId: a,
          loaderDeps: i.loaderDeps,
          params: i._strictParams,
          search: i._strictSearch,
        });
        return e ? JSON.stringify(e) : void 0;
      }, [
        a,
        i.loaderDeps,
        i._strictParams,
        i._strictSearch,
        t.options.defaultRemountDeps,
        t.routesById,
      ]),
      c = L.useMemo(() => {
        let e = o.options.component ?? t.options.defaultComponent;
        return e ? (0, R.jsx)(e, {}, s) : (0, R.jsx)(jc, {});
      }, [s, o.options.component, t.options.defaultComponent]);
    if (i._displayPending) throw n(i, `displayPendingPromise`);
    if (i._forcePending) throw n(i, `minPendingPromise`);
    if (i.status === `pending`) {
      let e = o.options.pendingMinMs ?? t.options.defaultPendingMinMs;
      if (e) {
        let n = t.getMatch(i.id);
        if (n && !n._nonReactive.minPendingPromise) {
          let t = pe();
          ((n._nonReactive.minPendingPromise = t),
            setTimeout(() => {
              (t.resolve(), (n._nonReactive.minPendingPromise = void 0));
            }, e));
        }
      }
      throw n(i, `loadPromise`);
    }
    if (i.status === `notFound`) return (lt(i.error) || Te(), Ec(t, o, i.error));
    if (i.status === `redirected`) throw (O(i.error) || Te(), n(i, `loadPromise`));
    if (i.status === `error`) throw i.error;
    return c;
  }),
  jc = L.memo(function () {
    let e = l(),
      t = L.useContext(xs),
      n,
      r = !1,
      i;
    {
      let a = t ? e.stores.matchStores.get(t) : void 0;
      (([n, r] = Ks(a, (e) => [e?.routeId, e?.globalNotFound ?? !1])),
        (i = Ks(e.stores.matchesId, (e) => e[e.findIndex((e) => e === t) + 1])));
    }
    let a = n ? e.routesById[n] : void 0,
      o = e.options.defaultPendingComponent
        ? (0, R.jsx)(e.options.defaultPendingComponent, {})
        : null;
    if (r) return (a || Te(), Ec(e, a, void 0));
    if (!i) return null;
    let s = (0, R.jsx)(Dc, { matchId: i });
    return n === `__root__` ? (0, R.jsx)(L.Suspense, { fallback: o, children: s }) : s;
  });
function Mc() {
  let e = l(),
    n = L.useRef({ router: e, mounted: !1 }),
    [r, i] = L.useState(!1),
    a = Ks(e.stores.isLoading, (e) => e),
    o = Ks(e.stores.hasPending, (e) => e),
    s = t(a),
    u = a || r || o,
    d = t(u),
    f = a || o,
    p = t(f);
  return (
    (e.startTransition = (e) => {
      (i(!0),
        L.startTransition(() => {
          (e(), i(!1));
        }));
    }),
    L.useEffect(() => {
      let t = e.history.subscribe(e.load),
        n = e.buildLocation({
          to: e.latestLocation.pathname,
          search: !0,
          params: !0,
          hash: !0,
          state: !0,
          _includeValidateSearch: !0,
        });
      return (
        et(e.latestLocation.publicHref) !== et(n.publicHref) &&
          e.commitLocation({ ...n, replace: !0 }),
        () => {
          t();
        }
      );
    }, [e, e.history]),
    c(() => {
      (typeof window < `u` && e.ssr) ||
        (n.current.router === e && n.current.mounted) ||
        ((n.current = { router: e, mounted: !0 }),
        (async () => {
          try {
            await e.load();
          } catch (e) {
            console.error(e);
          }
        })());
    }, [e]),
    c(() => {
      s &&
        !a &&
        e.emit({ type: `onLoad`, ...on(e.stores.location.get(), e.stores.resolvedLocation.get()) });
    }, [s, e, a]),
    c(() => {
      p &&
        !f &&
        e.emit({
          type: `onBeforeRouteMount`,
          ...on(e.stores.location.get(), e.stores.resolvedLocation.get()),
        });
    }, [f, p, e]),
    c(() => {
      if (d && !u) {
        let t = on(e.stores.location.get(), e.stores.resolvedLocation.get());
        (e.emit({ type: `onResolved`, ...t }),
          Is(() => {
            (e.stores.status.set(`idle`), e.stores.resolvedLocation.set(e.stores.location.get()));
          }));
      }
    }, [u, d, e]),
    null
  );
}
function Nc() {
  let e = l(),
    t = e.routesById.__root__.options.pendingComponent ?? e.options.defaultPendingComponent,
    n = t ? (0, R.jsx)(t, {}) : null,
    r = (0, R.jsxs)(typeof document < `u` && e.ssr ? Tc : L.Suspense, {
      fallback: n,
      children: [(0, R.jsx)(Mc, {}), (0, R.jsx)(Pc, {})],
    });
  return e.options.InnerWrap ? (0, R.jsx)(e.options.InnerWrap, { children: r }) : r;
}
function Pc() {
  let e = l(),
    t = Ks(e.stores.firstId, (e) => e),
    n = Ks(e.stores.loadedAt, (e) => e),
    r = t ? (0, R.jsx)(Dc, { matchId: t }) : null;
  return (0, R.jsx)(xs.Provider, {
    value: t,
    children: e.options.disableGlobalCatchBoundary
      ? r
      : (0, R.jsx)(hs, { getResetKey: () => n, errorComponent: _s, onCatch: void 0, children: r }),
  });
}
var Fc = (e) => ({ createMutableStore: zs, createReadonlyStore: zs, batch: Is }),
  Ic = (e) => new Lc(e),
  Lc = class extends cn {
    constructor(e) {
      super(e, Fc);
    }
  };
function Rc({ router: e, children: t, ...n }) {
  oe(n) && e.update({ ...e.options, ...n, context: { ...e.options.context, ...n.context } });
  let r = (0, R.jsx)(a.Provider, { value: e, children: t });
  return e.options.Wrap ? (0, R.jsx)(e.options.Wrap, { children: r }) : r;
}
function zc({ router: e, ...t }) {
  return (0, R.jsx)(Rc, { router: e, ...t, children: (0, R.jsx)(Nc, {}) });
}
function Bc(e, t) {
  if (t)
    for (let [n, r] of Object.entries(t))
      n !== `suppressHydrationWarning` &&
        r !== void 0 &&
        r !== !1 &&
        e.setAttribute(n, typeof r == `boolean` ? `` : String(r));
}
function Vc(e) {
  let { attrs: t, children: n, nonce: r, preventScriptHoist: i } = e;
  switch (e.tag) {
    case `title`:
      return (0, R.jsx)(`title`, { ...t, suppressHydrationWarning: !0, children: n });
    case `meta`:
      return (0, R.jsx)(`meta`, { ...t, suppressHydrationWarning: !0 });
    case `link`:
      return (0, R.jsx)(`link`, {
        ...t,
        precedence: t?.precedence ?? (t?.rel === `stylesheet` ? `default` : void 0),
        nonce: r,
        suppressHydrationWarning: !0,
      });
    case `style`:
      return (
        e.inlineCss,
        (0, R.jsx)(`style`, { ...t, dangerouslySetInnerHTML: { __html: n }, nonce: r })
      );
    case `script`:
      return (0, R.jsx)(Hc, { attrs: t, preventScriptHoist: i, children: n });
    default:
      return null;
  }
}
function Hc({ attrs: e, children: t, preventScriptHoist: n }) {
  l();
  let r = ys(),
    i =
      typeof e?.type == `string` &&
      e.type !== `` &&
      e.type !== `text/javascript` &&
      e.type !== `module`;
  if (
    (L.useEffect(() => {
      if (!i) {
        if (e?.src) {
          let t = (() => {
            try {
              let t = document.baseURI || window.location.href;
              return new URL(e.src, t).href;
            } catch {
              return e.src;
            }
          })();
          for (let e of document.querySelectorAll(`script[src]`)) if (e.src === t) return;
          let n = document.createElement(`script`);
          return (Bc(n, e), document.head.appendChild(n), () => n.remove());
        }
        if (typeof t == `string`) {
          let n = typeof e?.type == `string` ? e.type : `text/javascript`,
            r = typeof e?.nonce == `string` ? e.nonce : void 0;
          for (let e of document.querySelectorAll(`script:not([src])`)) {
            if (!(e instanceof HTMLScriptElement)) continue;
            let i = e.getAttribute(`type`) ?? `text/javascript`,
              a = e.getAttribute(`nonce`) ?? void 0;
            if (e.textContent === t && i === n && a === r) return;
          }
          let i = document.createElement(`script`);
          return ((i.textContent = t), Bc(i, e), document.head.appendChild(i), () => i.remove());
        }
      }
    }, [e, t, i]),
    i && typeof t == `string`)
  )
    return (0, R.jsx)(`script`, {
      ...e,
      suppressHydrationWarning: !0,
      dangerouslySetInnerHTML: { __html: t },
    });
  if (!r) {
    if (e?.src) return (0, R.jsx)(`script`, { ...e, suppressHydrationWarning: !0 });
    if (typeof t == `string`)
      return (0, R.jsx)(`script`, {
        ...e,
        dangerouslySetInnerHTML: { __html: t },
        suppressHydrationWarning: !0,
      });
  }
  return null;
}
var B = (e) => {
  let t = l(),
    n = t.options.ssr?.nonce,
    r = Ks(t.stores.matches, (e) => e.map((e) => e.meta).filter((e) => e !== void 0), fe),
    i = L.useMemo(() => {
      let e = [],
        t = {},
        i;
      for (let a = r.length - 1; a >= 0; a--) {
        let o = r[a];
        for (let r = o.length - 1; r >= 0; r--) {
          let a = o[r];
          if (a)
            if (a.title) i ||= { tag: `title`, children: a.title };
            else if (`script:ld+json` in a)
              try {
                let t = JSON.stringify(a[`script:ld+json`]);
                e.push({ tag: `script`, attrs: { type: `application/ld+json` }, children: xe(t) });
              } catch {}
            else {
              let r = a.name ?? a.property;
              if (r) {
                if (t[r]) continue;
                t[r] = !0;
              }
              e.push({ tag: `meta`, attrs: { ...a, nonce: n } });
            }
        }
      }
      return (
        i && e.push(i),
        n && e.push({ tag: `meta`, attrs: { property: `csp-nonce`, content: n } }),
        e.reverse(),
        e
      );
    }, [r, n]),
    a = Ks(
      t.stores.matches,
      (e) =>
        e
          .flatMap((e) => e.links ?? [])
          .filter((e) => e !== void 0)
          .map((e) => ({ tag: `link`, attrs: { ...e, nonce: n } })),
      fe,
    ),
    o = Ks(
      t.stores.matches,
      (r) => {
        let i = t.ssr?.manifest,
          a = [];
        return i
          ? (r.forEach((t) => {
              i.routes[t.routeId]?.css?.forEach((t) => {
                let r = Bn(t);
                a.push({
                  tag: `link`,
                  attrs: {
                    rel: `stylesheet`,
                    ...r,
                    crossOrigin: Fn(e, `stylesheet`) ?? r.crossOrigin,
                    suppressHydrationWarning: !0,
                    nonce: n,
                  },
                });
              });
            }),
            i.inlineStyle &&
              a.push({
                tag: `style`,
                attrs: { ...i.inlineStyle.attrs, nonce: n },
                children: i.inlineStyle.children,
                inlineCss: !0,
              }),
            a)
          : a;
      },
      fe,
    ),
    s = Ks(
      t.stores.matches,
      (r) => {
        let i = [],
          a = t.ssr?.manifest;
        return (
          a &&
            r.forEach((t) => {
              a.routes[t.routeId]?.preloads?.forEach((t) => {
                i.push({ tag: `link`, attrs: { ...Ln(a, t, e), nonce: n } });
              });
            }),
          i
        );
      },
      fe,
    ),
    c = Ks(
      t.stores.matches,
      (e) =>
        e
          .flatMap((e) => e.styles ?? [])
          .filter((e) => e !== void 0)
          .map(({ children: e, ...t }) => ({
            tag: `style`,
            attrs: { ...t, nonce: n },
            children: e,
          })),
      fe,
    ),
    u = Ks(
      t.stores.matches,
      (e) =>
        e
          .flatMap((e) => e.headScripts ?? [])
          .filter((e) => e !== void 0)
          .map(({ children: e, ...t }) => ({
            tag: `script`,
            attrs: { ...t, nonce: n },
            children: e,
          })),
      fe,
    ),
    d = [];
  return (zn(d, i), d.push(...s), zn(d, a), d.push(...o), zn(d, c), zn(d, u), d);
};
function Uc(e) {
  let t = B(e.assetCrossOrigin),
    n = l().options.ssr?.nonce;
  return (0, R.jsx)(R.Fragment, {
    children: t.map((e) =>
      (0, L.createElement)(Vc, { ...e, key: `tsr-meta-${JSON.stringify(e)}`, nonce: n }),
    ),
  });
}
var Wc = () => {
  let e = l(),
    t = e.options.ssr?.nonce,
    n = (n) => {
      let r = [],
        i = e.ssr?.manifest;
      if (!i) return [];
      for (let e of n) {
        let n = i.routes[e.routeId]?.scripts;
        if (n)
          for (let e of n)
            r.push({
              tag: `script`,
              attrs: { ...e.attrs, nonce: t },
              children: e.children,
              ...(typeof e.attrs?.src == `string` ? { preventScriptHoist: !0 } : {}),
            });
      }
      return r;
    },
    r = (e) =>
      e
        .map((e) => e.scripts)
        .flat(1)
        .filter(Boolean)
        .map(({ children: e, ...n }) => ({
          tag: `script`,
          attrs: { ...n, suppressHydrationWarning: !0, nonce: t },
          children: e,
        })),
    i = Ks(e.stores.matches, n, fe);
  return Gc(e, Ks(e.stores.matches, r, fe), i);
};
function Gc(e, t, n) {
  let r = [...t, ...n];
  return (0, R.jsx)(R.Fragment, {
    children: r.map((e, t) => (0, L.createElement)(Vc, { ...e, key: `tsr-scripts-${e.tag}-${t}` })),
  });
}
var Kc = (e, t) => {
  let n = { type: `request`, ...(t || e) },
    r = (e) => Kc({}, Object.assign(n, { validator: e, inputValidator: e }));
  return {
    options: n,
    middleware: (e) => Kc({}, Object.assign(n, { middleware: e })),
    validator: r,
    inputValidator: r,
    client: (e) => Kc({}, Object.assign(n, { client: e })),
    server: (e) => Kc({}, Object.assign(n, { server: e })),
  };
};
function qc(e, t) {
  for (let n = 0, r = t.length; n < r; n++) {
    let r = t[n];
    e.has(r) || (e.add(r), r.extends && qc(e, r.extends));
  }
}
var Jc = (e) => ({
    getOptions: async () => {
      let t = await e();
      if (t.serializationAdapters) {
        let e = new Set();
        (qc(e, t.serializationAdapters), (t.serializationAdapters = Array.from(e)));
      }
      return t;
    },
    createMiddleware: Kc,
  }),
  Yc = function () {
    return (
      (Yc =
        Object.assign ||
        function (e) {
          for (var t, n = 1, r = arguments.length; n < r; n++)
            for (var i in ((t = arguments[n]), t))
              Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
          return e;
        }),
      Yc.apply(this, arguments)
    );
  };
function Xc(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == `function`)
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
        (n[r[i]] = e[r[i]]);
  return n;
}
function Zc(e, t, n, r) {
  function i(e) {
    return e instanceof n
      ? e
      : new n(function (t) {
          t(e);
        });
  }
  return new (n ||= Promise)(function (n, a) {
    function o(e) {
      try {
        c(r.next(e));
      } catch (e) {
        a(e);
      }
    }
    function s(e) {
      try {
        c(r.throw(e));
      } catch (e) {
        a(e);
      }
    }
    function c(e) {
      e.done ? n(e.value) : i(e.value).then(o, s);
    }
    c((r = r.apply(e, t || [])).next());
  });
}
function Qc(e, t, n) {
  if (n || arguments.length === 2)
    for (var r = 0, i = t.length, a; r < i; r++)
      (a || !(r in t)) && ((a ||= Array.prototype.slice.call(t, 0, r)), (a[r] = t[r]));
  return e.concat(a || Array.prototype.slice.call(t));
}
var $c = (e) => (e ? (...t) => e(...t) : (...e) => fetch(...e)),
  el = class extends Error {
    constructor(e, t = `FunctionsError`, n) {
      (super(e), (this.name = t), (this.context = n));
    }
    toJSON() {
      return { name: this.name, message: this.message, context: this.context };
    }
  },
  tl = class extends el {
    constructor(e) {
      super(`Failed to send a request to the Edge Function`, `FunctionsFetchError`, e);
    }
  },
  nl = class extends el {
    constructor(e) {
      super(`Relay Error invoking the Edge Function`, `FunctionsRelayError`, e);
    }
  },
  rl = class extends el {
    constructor(e) {
      super(`Edge Function returned a non-2xx status code`, `FunctionsHttpError`, e);
    }
  },
  il;
(function (e) {
  ((e.Any = `any`),
    (e.ApNortheast1 = `ap-northeast-1`),
    (e.ApNortheast2 = `ap-northeast-2`),
    (e.ApSouth1 = `ap-south-1`),
    (e.ApSoutheast1 = `ap-southeast-1`),
    (e.ApSoutheast2 = `ap-southeast-2`),
    (e.CaCentral1 = `ca-central-1`),
    (e.EuCentral1 = `eu-central-1`),
    (e.EuWest1 = `eu-west-1`),
    (e.EuWest2 = `eu-west-2`),
    (e.EuWest3 = `eu-west-3`),
    (e.SaEast1 = `sa-east-1`),
    (e.UsEast1 = `us-east-1`),
    (e.UsWest1 = `us-west-1`),
    (e.UsWest2 = `us-west-2`));
})((il ||= {}));
var al = class {
    constructor(e, { headers: t = {}, customFetch: n, region: r = il.Any } = {}) {
      ((this.url = e), (this.headers = t), (this.region = r), (this.fetch = $c(n)));
    }
    setAuth(e) {
      this.headers.Authorization = `Bearer ${e}`;
    }
    invoke(e) {
      return Zc(this, arguments, void 0, function* (e, t = {}) {
        let n, r;
        try {
          let { headers: i, method: a, body: o, signal: s, timeout: c } = t,
            l = {},
            { region: u } = t;
          u ||= this.region;
          let d = new URL(`${this.url}/${e}`);
          u && u !== `any` && ((l[`x-region`] = u), d.searchParams.set(`forceFunctionRegion`, u));
          let f;
          o && ((i && !Object.prototype.hasOwnProperty.call(i, `Content-Type`)) || !i)
            ? (typeof Blob < `u` && o instanceof Blob) || o instanceof ArrayBuffer
              ? ((l[`Content-Type`] = `application/octet-stream`), (f = o))
              : typeof o == `string`
                ? ((l[`Content-Type`] = `text/plain`), (f = o))
                : typeof FormData < `u` && o instanceof FormData
                  ? (f = o)
                  : ((l[`Content-Type`] = `application/json`), (f = JSON.stringify(o)))
            : (f =
                o &&
                typeof o != `string` &&
                !(typeof Blob < `u` && o instanceof Blob) &&
                !(o instanceof ArrayBuffer) &&
                !(typeof FormData < `u` && o instanceof FormData)
                  ? JSON.stringify(o)
                  : o);
          let p = s;
          c &&
            ((r = new AbortController()),
            (n = setTimeout(() => r.abort(), c)),
            s ? ((p = r.signal), s.addEventListener(`abort`, () => r.abort())) : (p = r.signal));
          let m = yield this.fetch(d.toString(), {
              method: a || `POST`,
              headers: Object.assign(Object.assign(Object.assign({}, l), this.headers), i),
              body: f,
              signal: p,
            }).catch((e) => {
              throw new tl(e);
            }),
            h = m.headers.get(`x-relay-error`);
          if (h && h === `true`) throw new nl(m);
          if (!m.ok) throw new rl(m);
          let g = (m.headers.get(`Content-Type`) ?? `text/plain`).split(`;`)[0].trim(),
            _;
          return (
            (_ =
              g === `application/json`
                ? yield m.json()
                : g === `application/octet-stream` || g === `application/pdf`
                  ? yield m.blob()
                  : g === `text/event-stream`
                    ? m
                    : g === `multipart/form-data`
                      ? yield m.formData()
                      : yield m.text()),
            { data: _, error: null, response: m }
          );
        } catch (e) {
          return {
            data: null,
            error: e,
            response: e instanceof rl || e instanceof nl ? e.context : void 0,
          };
        } finally {
          n && clearTimeout(n);
        }
      });
    }
  },
  ol = 3,
  sl = (e) => Math.min(1e3 * 2 ** e, 3e4),
  cl = [520, 503],
  ll = [`GET`, `HEAD`, `OPTIONS`],
  ul = class extends Error {
    constructor(e) {
      (super(e.message),
        (this.name = `PostgrestError`),
        (this.details = e.details),
        (this.hint = e.hint),
        (this.code = e.code));
    }
    toJSON() {
      return {
        name: this.name,
        message: this.message,
        details: this.details,
        hint: this.hint,
        code: this.code,
      };
    }
  };
function dl(e, t) {
  return new Promise((n) => {
    if (t?.aborted) {
      n();
      return;
    }
    let r = setTimeout(() => {
      (t?.removeEventListener(`abort`, i), n());
    }, e);
    function i() {
      (clearTimeout(r), n());
    }
    t?.addEventListener(`abort`, i);
  });
}
function fl(e, t, n, r) {
  return !(!r || n >= ol || !ll.includes(e) || !cl.includes(t));
}
var pl = class {
    constructor(e) {
      ((this.shouldThrowOnError = !1),
        (this.retryEnabled = !0),
        (this.method = e.method),
        (this.url = e.url),
        (this.headers = new Headers(e.headers)),
        (this.schema = e.schema),
        (this.body = e.body),
        (this.shouldThrowOnError = e.shouldThrowOnError ?? !1),
        (this.signal = e.signal),
        (this.isMaybeSingle = e.isMaybeSingle ?? !1),
        (this.shouldStripNulls = e.shouldStripNulls ?? !1),
        (this.urlLengthLimit = e.urlLengthLimit ?? 8e3),
        (this.retryEnabled = e.retry ?? !0),
        e.fetch ? (this.fetch = e.fetch) : (this.fetch = fetch));
    }
    throwOnError() {
      return ((this.shouldThrowOnError = !0), this);
    }
    stripNulls() {
      if (this.headers.get(`Accept`) === `text/csv`)
        throw Error(`stripNulls() cannot be used with csv()`);
      return ((this.shouldStripNulls = !0), this);
    }
    setHeader(e, t) {
      return ((this.headers = new Headers(this.headers)), this.headers.set(e, t), this);
    }
    retry(e) {
      return ((this.retryEnabled = e), this);
    }
    then(e, t) {
      var n = this;
      if (
        (this.schema === void 0 ||
          ([`GET`, `HEAD`].includes(this.method)
            ? this.headers.set(`Accept-Profile`, this.schema)
            : this.headers.set(`Content-Profile`, this.schema)),
        this.method !== `GET` &&
          this.method !== `HEAD` &&
          this.headers.set(`Content-Type`, `application/json`),
        this.shouldStripNulls)
      ) {
        let e = this.headers.get(`Accept`);
        e === `application/vnd.pgrst.object+json`
          ? this.headers.set(`Accept`, `application/vnd.pgrst.object+json;nulls=stripped`)
          : (!e || e === `application/json`) &&
            this.headers.set(`Accept`, `application/vnd.pgrst.array+json;nulls=stripped`);
      }
      let r = this.fetch,
        i = (async () => {
          let e = 0;
          for (;;) {
            let t = {};
            (n.headers.forEach((e, n) => {
              t[n] = e;
            }),
              e > 0 && (t[`X-Retry-Count`] = String(e)));
            let i;
            try {
              i = await r(n.url.toString(), {
                method: n.method,
                headers: t,
                body: JSON.stringify(n.body, (e, t) => (typeof t == `bigint` ? t.toString() : t)),
                signal: n.signal,
              });
            } catch (t) {
              if (t?.name === `AbortError` || t?.code === `ABORT_ERR` || !ll.includes(n.method))
                throw t;
              if (n.retryEnabled && e < ol) {
                let t = sl(e);
                (e++, await dl(t, n.signal));
                continue;
              }
              throw t;
            }
            if (fl(n.method, i.status, e, n.retryEnabled)) {
              let t = i.headers?.get(`Retry-After`) ?? null,
                r = t === null ? sl(e) : Math.max(0, parseInt(t, 10) || 0) * 1e3;
              (await i.text(), e++, await dl(r, n.signal));
              continue;
            }
            return await n.processResponse(i);
          }
        })();
      return (
        this.shouldThrowOnError ||
          (i = i.catch((e) => {
            let t = ``,
              n = ``,
              r = ``,
              i = e?.cause;
            if (i) {
              let n = i?.message ?? ``,
                r = i?.code ?? ``;
              ((t = `${e?.name ?? `FetchError`}: ${e?.message}`),
                (t += `\n\nCaused by: ${i?.name ?? `Error`}: ${n}`),
                r && (t += ` (${r})`),
                i?.stack && (t += `\n${i.stack}`));
            } else t = e?.stack ?? ``;
            let a = this.url.toString().length;
            return (
              e?.name === `AbortError` || e?.code === `ABORT_ERR`
                ? ((r = ``),
                  (n = `Request was aborted (timeout or manual cancellation)`),
                  a > this.urlLengthLimit &&
                    (n += `. Note: Your request URL is ${a} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`))
                : (i?.name === `HeadersOverflowError` || i?.code === `UND_ERR_HEADERS_OVERFLOW`) &&
                  ((r = ``),
                  (n = `HTTP headers exceeded server limits (typically 16KB)`),
                  a > this.urlLengthLimit &&
                    (n += `. Your request URL is ${a} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),
              {
                success: !1,
                error: {
                  message: `${e?.name ?? `FetchError`}: ${e?.message}`,
                  details: t,
                  hint: n,
                  code: r,
                },
                data: null,
                count: null,
                status: 0,
                statusText: ``,
              }
            );
          })),
        i.then(e, t)
      );
    }
    async processResponse(e) {
      var t = this;
      let n = null,
        r = null,
        i = null,
        a = e.status,
        o = e.statusText;
      if (e.ok) {
        if (t.method !== `HEAD`) {
          let i = await e.text();
          if (i !== ``)
            if (t.headers.get(`Accept`) === `text/csv`) r = i;
            else if (
              t.headers.get(`Accept`) &&
              t.headers.get(`Accept`)?.includes(`application/vnd.pgrst.plan+text`)
            )
              r = i;
            else
              try {
                r = JSON.parse(i);
              } catch {
                if (((n = { message: i }), (r = null), t.shouldThrowOnError))
                  throw new ul({ message: i, details: ``, hint: ``, code: `` });
              }
        }
        let s = t.headers.get(`Prefer`)?.match(/count=(exact|planned|estimated)/),
          c = e.headers.get(`content-range`)?.split(`/`);
        (s && c && c.length > 1 && (i = parseInt(c[1])),
          t.isMaybeSingle &&
            Array.isArray(r) &&
            (r.length > 1
              ? ((n = {
                  code: `PGRST116`,
                  details: `Results contain ${r.length} rows, application/vnd.pgrst.object+json requires 1 row`,
                  hint: null,
                  message: `JSON object requested, multiple (or no) rows returned`,
                }),
                (r = null),
                (i = null),
                (a = 406),
                (o = `Not Acceptable`))
              : (r = r.length === 1 ? r[0] : null)));
      } else {
        let i = await e.text();
        try {
          ((n = JSON.parse(i)),
            Array.isArray(n) && e.status === 404 && ((r = []), (n = null), (a = 200), (o = `OK`)));
        } catch {
          e.status === 404 && i === `` ? ((a = 204), (o = `No Content`)) : (n = { message: i });
        }
        if (n && t.shouldThrowOnError) throw new ul(n);
      }
      return { success: n === null, error: n, data: r, count: i, status: a, statusText: o };
    }
    returns() {
      return this;
    }
    overrideTypes() {
      return this;
    }
  },
  ml = class extends pl {
    throwOnError() {
      return super.throwOnError();
    }
    select(e) {
      let t = !1,
        n = (e ?? `*`)
          .split(``)
          .map((e) => (/\s/.test(e) && !t ? `` : (e === `"` && (t = !t), e)))
          .join(``);
      return (
        this.url.searchParams.set(`select`, n),
        this.headers.append(`Prefer`, `return=representation`),
        this
      );
    }
    order(e, { ascending: t = !0, nullsFirst: n, foreignTable: r, referencedTable: i = r } = {}) {
      let a = i ? `${i}.order` : `order`,
        o = this.url.searchParams.get(a);
      return (
        this.url.searchParams.set(
          a,
          `${o ? `${o},` : ``}${e}.${t ? `asc` : `desc`}${n === void 0 ? `` : n ? `.nullsfirst` : `.nullslast`}`,
        ),
        this
      );
    }
    limit(e, { foreignTable: t, referencedTable: n = t } = {}) {
      let r = n === void 0 ? `limit` : `${n}.limit`;
      return (this.url.searchParams.set(r, `${e}`), this);
    }
    range(e, t, { foreignTable: n, referencedTable: r = n } = {}) {
      let i = r === void 0 ? `offset` : `${r}.offset`,
        a = r === void 0 ? `limit` : `${r}.limit`;
      return (
        this.url.searchParams.set(i, `${e}`),
        this.url.searchParams.set(a, `${t - e + 1}`),
        this
      );
    }
    abortSignal(e) {
      return ((this.signal = e), this);
    }
    single() {
      return (this.headers.set(`Accept`, `application/vnd.pgrst.object+json`), this);
    }
    maybeSingle() {
      return ((this.isMaybeSingle = !0), this);
    }
    csv() {
      return (this.headers.set(`Accept`, `text/csv`), this);
    }
    geojson() {
      return (this.headers.set(`Accept`, `application/geo+json`), this);
    }
    explain({
      analyze: e = !1,
      verbose: t = !1,
      settings: n = !1,
      buffers: r = !1,
      wal: i = !1,
      format: a = `text`,
    } = {}) {
      let o = [
          e ? `analyze` : null,
          t ? `verbose` : null,
          n ? `settings` : null,
          r ? `buffers` : null,
          i ? `wal` : null,
        ]
          .filter(Boolean)
          .join(`|`),
        s = this.headers.get(`Accept`) ?? `application/json`;
      return (
        this.headers.set(`Accept`, `application/vnd.pgrst.plan+${a}; for="${s}"; options=${o};`),
        this
      );
    }
    rollback() {
      return (this.headers.append(`Prefer`, `tx=rollback`), this);
    }
    returns() {
      return this;
    }
    maxAffected(e) {
      return (
        this.headers.append(`Prefer`, `handling=strict`),
        this.headers.append(`Prefer`, `max-affected=${e}`),
        this
      );
    }
  },
  hl = RegExp(`[,()]`),
  gl = class extends ml {
    throwOnError() {
      return super.throwOnError();
    }
    eq(e, t) {
      return (this.url.searchParams.append(e, `eq.${t}`), this);
    }
    neq(e, t) {
      return (this.url.searchParams.append(e, `neq.${t}`), this);
    }
    gt(e, t) {
      return (this.url.searchParams.append(e, `gt.${t}`), this);
    }
    gte(e, t) {
      return (this.url.searchParams.append(e, `gte.${t}`), this);
    }
    lt(e, t) {
      return (this.url.searchParams.append(e, `lt.${t}`), this);
    }
    lte(e, t) {
      return (this.url.searchParams.append(e, `lte.${t}`), this);
    }
    like(e, t) {
      return (this.url.searchParams.append(e, `like.${t}`), this);
    }
    likeAllOf(e, t) {
      return (this.url.searchParams.append(e, `like(all).{${t.join(`,`)}}`), this);
    }
    likeAnyOf(e, t) {
      return (this.url.searchParams.append(e, `like(any).{${t.join(`,`)}}`), this);
    }
    ilike(e, t) {
      return (this.url.searchParams.append(e, `ilike.${t}`), this);
    }
    ilikeAllOf(e, t) {
      return (this.url.searchParams.append(e, `ilike(all).{${t.join(`,`)}}`), this);
    }
    ilikeAnyOf(e, t) {
      return (this.url.searchParams.append(e, `ilike(any).{${t.join(`,`)}}`), this);
    }
    regexMatch(e, t) {
      return (this.url.searchParams.append(e, `match.${t}`), this);
    }
    regexIMatch(e, t) {
      return (this.url.searchParams.append(e, `imatch.${t}`), this);
    }
    is(e, t) {
      return (this.url.searchParams.append(e, `is.${t}`), this);
    }
    isDistinct(e, t) {
      return (this.url.searchParams.append(e, `isdistinct.${t}`), this);
    }
    in(e, t) {
      let n = Array.from(new Set(t))
        .map((e) => (typeof e == `string` && hl.test(e) ? `"${e}"` : `${e}`))
        .join(`,`);
      return (this.url.searchParams.append(e, `in.(${n})`), this);
    }
    notIn(e, t) {
      let n = Array.from(new Set(t))
        .map((e) => (typeof e == `string` && hl.test(e) ? `"${e}"` : `${e}`))
        .join(`,`);
      return (this.url.searchParams.append(e, `not.in.(${n})`), this);
    }
    contains(e, t) {
      return (
        typeof t == `string`
          ? this.url.searchParams.append(e, `cs.${t}`)
          : Array.isArray(t)
            ? this.url.searchParams.append(e, `cs.{${t.join(`,`)}}`)
            : this.url.searchParams.append(e, `cs.${JSON.stringify(t)}`),
        this
      );
    }
    containedBy(e, t) {
      return (
        typeof t == `string`
          ? this.url.searchParams.append(e, `cd.${t}`)
          : Array.isArray(t)
            ? this.url.searchParams.append(e, `cd.{${t.join(`,`)}}`)
            : this.url.searchParams.append(e, `cd.${JSON.stringify(t)}`),
        this
      );
    }
    rangeGt(e, t) {
      return (this.url.searchParams.append(e, `sr.${t}`), this);
    }
    rangeGte(e, t) {
      return (this.url.searchParams.append(e, `nxl.${t}`), this);
    }
    rangeLt(e, t) {
      return (this.url.searchParams.append(e, `sl.${t}`), this);
    }
    rangeLte(e, t) {
      return (this.url.searchParams.append(e, `nxr.${t}`), this);
    }
    rangeAdjacent(e, t) {
      return (this.url.searchParams.append(e, `adj.${t}`), this);
    }
    overlaps(e, t) {
      return (
        typeof t == `string`
          ? this.url.searchParams.append(e, `ov.${t}`)
          : this.url.searchParams.append(e, `ov.{${t.join(`,`)}}`),
        this
      );
    }
    textSearch(e, t, { config: n, type: r } = {}) {
      let i = ``;
      r === `plain` ? (i = `pl`) : r === `phrase` ? (i = `ph`) : r === `websearch` && (i = `w`);
      let a = n === void 0 ? `` : `(${n})`;
      return (this.url.searchParams.append(e, `${i}fts${a}.${t}`), this);
    }
    match(e) {
      return (
        Object.entries(e)
          .filter(([e, t]) => t !== void 0)
          .forEach(([e, t]) => {
            this.url.searchParams.append(e, `eq.${t}`);
          }),
        this
      );
    }
    not(e, t, n) {
      return (this.url.searchParams.append(e, `not.${t}.${n}`), this);
    }
    or(e, { foreignTable: t, referencedTable: n = t } = {}) {
      let r = n ? `${n}.or` : `or`;
      return (this.url.searchParams.append(r, `(${e})`), this);
    }
    filter(e, t, n) {
      return (this.url.searchParams.append(e, `${t}.${n}`), this);
    }
  },
  _l = class {
    constructor(e, { headers: t = {}, schema: n, fetch: r, urlLengthLimit: i = 8e3, retry: a }) {
      ((this.url = e),
        (this.headers = new Headers(t)),
        (this.schema = n),
        (this.fetch = r),
        (this.urlLengthLimit = i),
        (this.retry = a));
    }
    cloneRequestState() {
      return { url: new URL(this.url.toString()), headers: new Headers(this.headers) };
    }
    select(e, t) {
      let { head: n = !1, count: r } = t ?? {},
        i = n ? `HEAD` : `GET`,
        a = !1,
        o = (e ?? `*`)
          .split(``)
          .map((e) => (/\s/.test(e) && !a ? `` : (e === `"` && (a = !a), e)))
          .join(``),
        { url: s, headers: c } = this.cloneRequestState();
      return (
        s.searchParams.set(`select`, o),
        r && c.append(`Prefer`, `count=${r}`),
        new gl({
          method: i,
          url: s,
          headers: c,
          schema: this.schema,
          fetch: this.fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
    insert(e, { count: t, defaultToNull: n = !0 } = {}) {
      let { url: r, headers: i } = this.cloneRequestState();
      if (
        (t && i.append(`Prefer`, `count=${t}`),
        n || i.append(`Prefer`, `missing=default`),
        Array.isArray(e))
      ) {
        let t = e.reduce((e, t) => e.concat(Object.keys(t)), []);
        if (t.length > 0) {
          let e = [...new Set(t)].map((e) => `"${e}"`);
          r.searchParams.set(`columns`, e.join(`,`));
        }
      }
      return new gl({
        method: `POST`,
        url: r,
        headers: i,
        schema: this.schema,
        body: e,
        fetch: this.fetch ?? fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      });
    }
    upsert(e, { onConflict: t, ignoreDuplicates: n = !1, count: r, defaultToNull: i = !0 } = {}) {
      let { url: a, headers: o } = this.cloneRequestState();
      if (
        (o.append(`Prefer`, `resolution=${n ? `ignore` : `merge`}-duplicates`),
        t !== void 0 && a.searchParams.set(`on_conflict`, t),
        r && o.append(`Prefer`, `count=${r}`),
        i || o.append(`Prefer`, `missing=default`),
        Array.isArray(e))
      ) {
        let t = e.reduce((e, t) => e.concat(Object.keys(t)), []);
        if (t.length > 0) {
          let e = [...new Set(t)].map((e) => `"${e}"`);
          a.searchParams.set(`columns`, e.join(`,`));
        }
      }
      return new gl({
        method: `POST`,
        url: a,
        headers: o,
        schema: this.schema,
        body: e,
        fetch: this.fetch ?? fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      });
    }
    update(e, { count: t } = {}) {
      let { url: n, headers: r } = this.cloneRequestState();
      return (
        t && r.append(`Prefer`, `count=${t}`),
        new gl({
          method: `PATCH`,
          url: n,
          headers: r,
          schema: this.schema,
          body: e,
          fetch: this.fetch ?? fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
    delete({ count: e } = {}) {
      let { url: t, headers: n } = this.cloneRequestState();
      return (
        e && n.append(`Prefer`, `count=${e}`),
        new gl({
          method: `DELETE`,
          url: t,
          headers: n,
          schema: this.schema,
          fetch: this.fetch ?? fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
  };
function vl(e) {
  "@babel/helpers - typeof";
  return (
    (vl =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    vl(e)
  );
}
function yl(e, t) {
  if (vl(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (vl(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function bl(e) {
  var t = yl(e, `string`);
  return vl(t) == `symbol` ? t : t + ``;
}
function xl(e, t, n) {
  return (
    (t = bl(t)) in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function Sl(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Cl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Sl(Object(n), !0).forEach(function (t) {
          xl(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Sl(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
var wl = class e {
    constructor(
      e,
      { headers: t = {}, schema: n, fetch: r, timeout: i, urlLengthLimit: a = 8e3, retry: o } = {},
    ) {
      ((this.url = e),
        (this.headers = new Headers(t)),
        (this.schemaName = n),
        (this.urlLengthLimit = a));
      let s = r ?? globalThis.fetch;
      (i !== void 0 && i > 0
        ? (this.fetch = (e, t) => {
            let n = new AbortController(),
              r = setTimeout(() => n.abort(), i),
              a = t?.signal;
            if (a) {
              if (a.aborted) return (clearTimeout(r), s(e, t));
              let i = () => {
                (clearTimeout(r), n.abort());
              };
              return (
                a.addEventListener(`abort`, i, { once: !0 }),
                s(e, Cl(Cl({}, t), {}, { signal: n.signal })).finally(() => {
                  (clearTimeout(r), a.removeEventListener(`abort`, i));
                })
              );
            }
            return s(e, Cl(Cl({}, t), {}, { signal: n.signal })).finally(() => clearTimeout(r));
          })
        : (this.fetch = s),
        (this.retry = o));
    }
    from(e) {
      if (!e || typeof e != `string` || e.trim() === ``)
        throw Error(`Invalid relation name: relation must be a non-empty string.`);
      return new _l(new URL(`${this.url}/${e}`), {
        headers: new Headers(this.headers),
        schema: this.schemaName,
        fetch: this.fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      });
    }
    schema(t) {
      return new e(this.url, {
        headers: this.headers,
        schema: t,
        fetch: this.fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      });
    }
    rpc(e, t = {}, { head: n = !1, get: r = !1, count: i } = {}) {
      let a,
        o = new URL(`${this.url}/rpc/${e}`),
        s,
        c = (e) => typeof e == `object` && !!e && (!Array.isArray(e) || e.some(c)),
        l = n && Object.values(t).some(c);
      l
        ? ((a = `POST`), (s = t))
        : n || r
          ? ((a = n ? `HEAD` : `GET`),
            Object.entries(t)
              .filter(([e, t]) => t !== void 0)
              .map(([e, t]) => [e, Array.isArray(t) ? `{${t.join(`,`)}}` : `${t}`])
              .forEach(([e, t]) => {
                o.searchParams.append(e, t);
              }))
          : ((a = `POST`), (s = t));
      let u = new Headers(this.headers);
      return (
        l
          ? u.set(`Prefer`, i ? `count=${i},return=minimal` : `return=minimal`)
          : i && u.set(`Prefer`, `count=${i}`),
        new gl({
          method: a,
          url: o,
          headers: u,
          schema: this.schemaName,
          body: s,
          fetch: this.fetch ?? fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
  },
  Tl = class {
    constructor() {}
    static detectEnvironment() {
      if (typeof WebSocket < `u`) return { type: `native`, wsConstructor: WebSocket };
      let e = globalThis;
      if (typeof globalThis < `u` && e.WebSocket !== void 0)
        return { type: `native`, wsConstructor: e.WebSocket };
      let t = typeof global < `u` ? global : void 0;
      if (t && t.WebSocket !== void 0) return { type: `native`, wsConstructor: t.WebSocket };
      if (typeof globalThis < `u` && e.WebSocketPair !== void 0 && globalThis.WebSocket === void 0)
        return {
          type: `cloudflare`,
          error: `Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.`,
          workaround: `Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime.`,
        };
      if (
        (typeof globalThis < `u` && e.EdgeRuntime) ||
        (typeof navigator < `u` && navigator.userAgent?.includes(`Vercel-Edge`))
      )
        return {
          type: `unsupported`,
          error: `Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.`,
          workaround: `Use serverless functions or a different deployment target for WebSocket functionality.`,
        };
      let n = globalThis.process;
      if (n) {
        let e = n.versions;
        if (e && e.node) {
          let t = e.node,
            n = parseInt(t.replace(/^v/, ``).split(`.`)[0]);
          return n >= 22
            ? globalThis.WebSocket === void 0
              ? {
                  type: `unsupported`,
                  error: `Node.js ${n} detected but native WebSocket not found.`,
                  workaround: `Provide a WebSocket implementation via the transport option.`,
                }
              : { type: `native`, wsConstructor: globalThis.WebSocket }
            : {
                type: `unsupported`,
                error: `Node.js ${n} detected without native WebSocket support.`,
                workaround: `For Node.js < 22, install "ws" package and provide it via the transport option:
import ws from "ws"
new RealtimeClient(url, { transport: ws })`,
              };
        }
      }
      return {
        type: `unsupported`,
        error: `Unknown JavaScript runtime without WebSocket support.`,
        workaround: `Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation.`,
      };
    }
    static getWebSocketConstructor() {
      let e = this.detectEnvironment();
      if (e.wsConstructor) return e.wsConstructor;
      let t = e.error || `WebSocket not supported in this environment.`;
      throw (e.workaround && (t += `\n\nSuggested solution: ${e.workaround}`), Error(t));
    }
    static isWebSocketSupported() {
      try {
        let e = this.detectEnvironment();
        return e.type === `native` || e.type === `ws`;
      } catch {
        return !1;
      }
    }
  },
  El = `realtime-js/2.108.1`,
  Dl = `1.0.0`,
  Ol = `2.0.0`,
  kl = Ol,
  Al = 1e4,
  jl = {
    closed: `closed`,
    errored: `errored`,
    joined: `joined`,
    joining: `joining`,
    leaving: `leaving`,
  },
  Ml = {
    close: `phx_close`,
    error: `phx_error`,
    join: `phx_join`,
    reply: `phx_reply`,
    leave: `phx_leave`,
    access_token: `access_token`,
  },
  Nl = { connecting: `connecting`, open: `open`, closing: `closing`, closed: `closed` },
  Pl = class {
    constructor(e) {
      ((this.HEADER_LENGTH = 1),
        (this.USER_BROADCAST_PUSH_META_LENGTH = 6),
        (this.KINDS = { userBroadcastPush: 3, userBroadcast: 4 }),
        (this.BINARY_ENCODING = 0),
        (this.JSON_ENCODING = 1),
        (this.BROADCAST_EVENT = `broadcast`),
        (this.allowedMetadataKeys = []),
        (this.allowedMetadataKeys = e ?? []));
    }
    encode(e, t) {
      if (
        e.event === this.BROADCAST_EVENT &&
        !(e.payload instanceof ArrayBuffer) &&
        typeof e.payload.event == `string`
      )
        return t(this._binaryEncodeUserBroadcastPush(e));
      let n = [e.join_ref, e.ref, e.topic, e.event, e.payload];
      return t(JSON.stringify(n));
    }
    _binaryEncodeUserBroadcastPush(e) {
      return this._isArrayBuffer(e.payload?.payload)
        ? this._encodeBinaryUserBroadcastPush(e)
        : this._encodeJsonUserBroadcastPush(e);
    }
    _encodeBinaryUserBroadcastPush(e) {
      let t = e.payload?.payload ?? new ArrayBuffer(0);
      return this._encodeUserBroadcastPush(e, this.BINARY_ENCODING, t);
    }
    _encodeJsonUserBroadcastPush(e) {
      let t = e.payload?.payload ?? {},
        n = new TextEncoder().encode(JSON.stringify(t)).buffer;
      return this._encodeUserBroadcastPush(e, this.JSON_ENCODING, n);
    }
    _encodeUserBroadcastPush(e, t, n) {
      let r = e.topic,
        i = e.ref ?? ``,
        a = e.join_ref ?? ``,
        o = e.payload.event,
        s = this.allowedMetadataKeys ? this._pick(e.payload, this.allowedMetadataKeys) : {},
        c = Object.keys(s).length === 0 ? `` : JSON.stringify(s);
      if (a.length > 255) throw Error(`joinRef length ${a.length} exceeds maximum of 255`);
      if (i.length > 255) throw Error(`ref length ${i.length} exceeds maximum of 255`);
      if (r.length > 255) throw Error(`topic length ${r.length} exceeds maximum of 255`);
      if (o.length > 255) throw Error(`userEvent length ${o.length} exceeds maximum of 255`);
      if (c.length > 255) throw Error(`metadata length ${c.length} exceeds maximum of 255`);
      let l =
          this.USER_BROADCAST_PUSH_META_LENGTH +
          a.length +
          i.length +
          r.length +
          o.length +
          c.length,
        u = new ArrayBuffer(this.HEADER_LENGTH + l),
        d = new DataView(u),
        f = 0;
      (d.setUint8(f++, this.KINDS.userBroadcastPush),
        d.setUint8(f++, a.length),
        d.setUint8(f++, i.length),
        d.setUint8(f++, r.length),
        d.setUint8(f++, o.length),
        d.setUint8(f++, c.length),
        d.setUint8(f++, t),
        Array.from(a, (e) => d.setUint8(f++, e.charCodeAt(0))),
        Array.from(i, (e) => d.setUint8(f++, e.charCodeAt(0))),
        Array.from(r, (e) => d.setUint8(f++, e.charCodeAt(0))),
        Array.from(o, (e) => d.setUint8(f++, e.charCodeAt(0))),
        Array.from(c, (e) => d.setUint8(f++, e.charCodeAt(0))));
      var p = new Uint8Array(u.byteLength + n.byteLength);
      return (p.set(new Uint8Array(u), 0), p.set(new Uint8Array(n), u.byteLength), p.buffer);
    }
    decode(e, t) {
      if (this._isArrayBuffer(e)) return t(this._binaryDecode(e));
      if (typeof e == `string`) {
        let [n, r, i, a, o] = JSON.parse(e);
        return t({ join_ref: n, ref: r, topic: i, event: a, payload: o });
      }
      return t({});
    }
    _binaryDecode(e) {
      let t = new DataView(e),
        n = t.getUint8(0),
        r = new TextDecoder();
      switch (n) {
        case this.KINDS.userBroadcast:
          return this._decodeUserBroadcast(e, t, r);
      }
    }
    _decodeUserBroadcast(e, t, n) {
      let r = t.getUint8(1),
        i = t.getUint8(2),
        a = t.getUint8(3),
        o = t.getUint8(4),
        s = this.HEADER_LENGTH + 4,
        c = n.decode(e.slice(s, s + r));
      s += r;
      let l = n.decode(e.slice(s, s + i));
      s += i;
      let u = n.decode(e.slice(s, s + a));
      s += a;
      let d = e.slice(s, e.byteLength),
        f = o === this.JSON_ENCODING ? JSON.parse(n.decode(d)) : d,
        p = { type: this.BROADCAST_EVENT, event: l, payload: f };
      return (
        a > 0 && (p.meta = JSON.parse(u)),
        { join_ref: null, ref: null, topic: c, event: this.BROADCAST_EVENT, payload: p }
      );
    }
    _isArrayBuffer(e) {
      return e instanceof ArrayBuffer || e?.constructor?.name === `ArrayBuffer`;
    }
    _pick(e, t) {
      return !e || typeof e != `object`
        ? {}
        : Object.fromEntries(Object.entries(e).filter(([e]) => t.includes(e)));
    }
  },
  V;
(function (e) {
  ((e.abstime = `abstime`),
    (e.bool = `bool`),
    (e.date = `date`),
    (e.daterange = `daterange`),
    (e.float4 = `float4`),
    (e.float8 = `float8`),
    (e.int2 = `int2`),
    (e.int4 = `int4`),
    (e.int4range = `int4range`),
    (e.int8 = `int8`),
    (e.int8range = `int8range`),
    (e.json = `json`),
    (e.jsonb = `jsonb`),
    (e.money = `money`),
    (e.numeric = `numeric`),
    (e.oid = `oid`),
    (e.reltime = `reltime`),
    (e.text = `text`),
    (e.time = `time`),
    (e.timestamp = `timestamp`),
    (e.timestamptz = `timestamptz`),
    (e.timetz = `timetz`),
    (e.tsrange = `tsrange`),
    (e.tstzrange = `tstzrange`));
})((V ||= {}));
var Fl = (e, t, n = {}) => {
    let r = n.skipTypes ?? [];
    return t ? Object.keys(t).reduce((n, i) => ((n[i] = Il(i, e, t, r)), n), {}) : {};
  },
  Il = (e, t, n, r) => {
    let i = t.find((t) => t.name === e)?.type,
      a = n[e];
    return i && !r.includes(i) ? Ll(i, a) : Rl(a);
  },
  Ll = (e, t) => {
    if (e.charAt(0) === `_`) return Hl(t, e.slice(1, e.length));
    switch (e) {
      case V.bool:
        return zl(t);
      case V.float4:
      case V.float8:
      case V.int2:
      case V.int4:
      case V.int8:
      case V.numeric:
      case V.oid:
        return Bl(t);
      case V.json:
      case V.jsonb:
        return Vl(t);
      case V.timestamp:
        return Ul(t);
      case V.abstime:
      case V.date:
      case V.daterange:
      case V.int4range:
      case V.int8range:
      case V.money:
      case V.reltime:
      case V.text:
      case V.time:
      case V.timestamptz:
      case V.timetz:
      case V.tsrange:
      case V.tstzrange:
        return Rl(t);
      default:
        return Rl(t);
    }
  },
  Rl = (e) => e,
  zl = (e) => {
    switch (e) {
      case `t`:
        return !0;
      case `f`:
        return !1;
      default:
        return e;
    }
  },
  Bl = (e) => {
    if (typeof e == `string`) {
      let t = parseFloat(e);
      if (!Number.isNaN(t)) return t;
    }
    return e;
  },
  Vl = (e) => {
    if (typeof e == `string`)
      try {
        return JSON.parse(e);
      } catch {
        return e;
      }
    return e;
  },
  Hl = (e, t) => {
    if (typeof e != `string`) return e;
    let n = e.length - 1,
      r = e[n];
    if (e[0] === `{` && r === `}`) {
      let r,
        i = e.slice(1, n);
      try {
        r = JSON.parse(`[` + i + `]`);
      } catch {
        r = i ? i.split(`,`) : [];
      }
      return r.map((e) => Ll(t, e));
    }
    return e;
  },
  Ul = (e) => (typeof e == `string` ? e.replace(` `, `T`) : e),
  H = (e) => {
    let t = new URL(e);
    return (
      (t.protocol = t.protocol.replace(/^ws/i, `http`)),
      (t.pathname = t.pathname
        .replace(/\/+$/, ``)
        .replace(/\/socket\/websocket$/i, ``)
        .replace(/\/socket$/i, ``)
        .replace(/\/websocket$/i, ``)),
      t.pathname === `` || t.pathname === `/`
        ? (t.pathname = `/api/broadcast`)
        : (t.pathname += `/api/broadcast`),
      t.href
    );
  },
  U = (e) =>
    typeof e == `function`
      ? e
      : function () {
          return e;
        },
  W = typeof self < `u` ? self : null,
  G = typeof window < `u` ? window : null,
  K = W || G || globalThis,
  Wl = `2.0.0`,
  Gl = 1e4,
  Kl = 1e3,
  ql = { connecting: 0, open: 1, closing: 2, closed: 3 },
  Jl = {
    closed: `closed`,
    errored: `errored`,
    joined: `joined`,
    joining: `joining`,
    leaving: `leaving`,
  },
  q = {
    close: `phx_close`,
    error: `phx_error`,
    join: `phx_join`,
    reply: `phx_reply`,
    leave: `phx_leave`,
  },
  Yl = { longpoll: `longpoll`, websocket: `websocket` },
  Xl = { complete: 4 },
  Zl = `base64url.bearer.phx.`,
  Ql = class {
    constructor(e, t, n, r) {
      ((this.channel = e),
        (this.event = t),
        (this.payload =
          n ||
          function () {
            return {};
          }),
        (this.receivedResp = null),
        (this.timeout = r),
        (this.timeoutTimer = null),
        (this.recHooks = []),
        (this.sent = !1),
        (this.ref = void 0));
    }
    resend(e) {
      ((this.timeout = e), this.reset(), this.send());
    }
    send() {
      this.hasReceived(`timeout`) ||
        (this.startTimeout(),
        (this.sent = !0),
        this.channel.socket.push({
          topic: this.channel.topic,
          event: this.event,
          payload: this.payload(),
          ref: this.ref,
          join_ref: this.channel.joinRef(),
        }));
    }
    receive(e, t) {
      return (
        this.hasReceived(e) && t(this.receivedResp.response),
        this.recHooks.push({ status: e, callback: t }),
        this
      );
    }
    reset() {
      (this.cancelRefEvent(),
        (this.ref = null),
        (this.refEvent = null),
        (this.receivedResp = null),
        (this.sent = !1));
    }
    destroy() {
      (this.cancelRefEvent(), this.cancelTimeout());
    }
    matchReceive({ status: e, response: t, _ref: n }) {
      this.recHooks.filter((t) => t.status === e).forEach((e) => e.callback(t));
    }
    cancelRefEvent() {
      this.refEvent && this.channel.off(this.refEvent);
    }
    cancelTimeout() {
      (clearTimeout(this.timeoutTimer), (this.timeoutTimer = null));
    }
    startTimeout() {
      (this.timeoutTimer && this.cancelTimeout(),
        (this.ref = this.channel.socket.makeRef()),
        (this.refEvent = this.channel.replyEventName(this.ref)),
        this.channel.on(this.refEvent, (e) => {
          (this.cancelRefEvent(),
            this.cancelTimeout(),
            (this.receivedResp = e),
            this.matchReceive(e));
        }),
        (this.timeoutTimer = setTimeout(() => {
          this.trigger(`timeout`, {});
        }, this.timeout)));
    }
    hasReceived(e) {
      return this.receivedResp && this.receivedResp.status === e;
    }
    trigger(e, t) {
      this.channel.trigger(this.refEvent, { status: e, response: t });
    }
  },
  $l = class {
    constructor(e, t) {
      ((this.callback = e), (this.timerCalc = t), (this.timer = void 0), (this.tries = 0));
    }
    reset() {
      ((this.tries = 0), clearTimeout(this.timer));
    }
    scheduleTimeout() {
      (clearTimeout(this.timer),
        (this.timer = setTimeout(
          () => {
            ((this.tries += 1), this.callback());
          },
          this.timerCalc(this.tries + 1),
        )));
    }
  },
  eu = class {
    constructor(e, t, n) {
      ((this.state = Jl.closed),
        (this.topic = e),
        (this.params = U(t || {})),
        (this.socket = n),
        (this.bindings = []),
        (this.bindingRef = 0),
        (this.timeout = this.socket.timeout),
        (this.joinedOnce = !1),
        (this.joinPush = new Ql(this, q.join, this.params, this.timeout)),
        (this.pushBuffer = []),
        (this.stateChangeRefs = []),
        (this.rejoinTimer = new $l(() => {
          this.socket.isConnected() && this.rejoin();
        }, this.socket.rejoinAfterMs)),
        this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset())),
        this.stateChangeRefs.push(
          this.socket.onOpen(() => {
            (this.rejoinTimer.reset(), this.isErrored() && this.rejoin());
          }),
        ),
        this.joinPush.receive(`ok`, () => {
          ((this.state = Jl.joined),
            this.rejoinTimer.reset(),
            this.pushBuffer.forEach((e) => e.send()),
            (this.pushBuffer = []));
        }),
        this.joinPush.receive(`error`, (e) => {
          ((this.state = Jl.errored),
            this.socket.hasLogger() && this.socket.log(`channel`, `error ${this.topic}`, e),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout());
        }),
        this.onClose(() => {
          (this.rejoinTimer.reset(),
            this.socket.hasLogger() && this.socket.log(`channel`, `close ${this.topic}`),
            (this.state = Jl.closed),
            this.socket.remove(this));
        }),
        this.onError((e) => {
          (this.socket.hasLogger() && this.socket.log(`channel`, `error ${this.topic}`, e),
            this.isJoining() && this.joinPush.reset(),
            (this.state = Jl.errored),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout());
        }),
        this.joinPush.receive(`timeout`, () => {
          (this.socket.hasLogger() &&
            this.socket.log(`channel`, `timeout ${this.topic}`, this.joinPush.timeout),
            new Ql(this, q.leave, U({}), this.timeout).send(),
            (this.state = Jl.errored),
            this.joinPush.reset(),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout());
        }),
        this.on(q.reply, (e, t) => {
          this.trigger(this.replyEventName(t), e);
        }));
    }
    join(e = this.timeout) {
      if (this.joinedOnce)
        throw Error(
          `tried to join multiple times. 'join' can only be called a single time per channel instance`,
        );
      return ((this.timeout = e), (this.joinedOnce = !0), this.rejoin(), this.joinPush);
    }
    teardown() {
      (this.pushBuffer.forEach((e) => e.destroy()),
        (this.pushBuffer = []),
        this.rejoinTimer.reset(),
        this.joinPush.destroy(),
        (this.state = Jl.closed),
        (this.bindings = []));
    }
    onClose(e) {
      this.on(q.close, e);
    }
    onError(e) {
      return this.on(q.error, (t) => e(t));
    }
    on(e, t) {
      let n = this.bindingRef++;
      return (this.bindings.push({ event: e, ref: n, callback: t }), n);
    }
    off(e, t) {
      this.bindings = this.bindings.filter(
        (n) => !(n.event === e && (t === void 0 || t === n.ref)),
      );
    }
    canPush() {
      return this.socket.isConnected() && this.isJoined();
    }
    push(e, t, n = this.timeout) {
      if (((t ||= {}), !this.joinedOnce))
        throw Error(
          `tried to push '${e}' to '${this.topic}' before joining. Use channel.join() before pushing events`,
        );
      let r = new Ql(
        this,
        e,
        function () {
          return t;
        },
        n,
      );
      return (this.canPush() ? r.send() : (r.startTimeout(), this.pushBuffer.push(r)), r);
    }
    leave(e = this.timeout) {
      (this.rejoinTimer.reset(), this.joinPush.cancelTimeout(), (this.state = Jl.leaving));
      let t = () => {
          (this.socket.hasLogger() && this.socket.log(`channel`, `leave ${this.topic}`),
            this.trigger(q.close, `leave`));
        },
        n = new Ql(this, q.leave, U({}), e);
      return (
        n.receive(`ok`, () => t()).receive(`timeout`, () => t()),
        n.send(),
        this.canPush() || n.trigger(`ok`, {}),
        n
      );
    }
    onMessage(e, t, n) {
      return t;
    }
    filterBindings(e, t, n) {
      return !0;
    }
    isMember(e, t, n, r) {
      return this.topic === e
        ? r && r !== this.joinRef()
          ? (this.socket.hasLogger() &&
              this.socket.log(`channel`, `dropping outdated message`, {
                topic: e,
                event: t,
                payload: n,
                joinRef: r,
              }),
            !1)
          : !0
        : !1;
    }
    joinRef() {
      return this.joinPush.ref;
    }
    rejoin(e = this.timeout) {
      this.isLeaving() ||
        (this.socket.leaveOpenTopic(this.topic),
        (this.state = Jl.joining),
        this.joinPush.resend(e));
    }
    trigger(e, t, n, r) {
      let i = this.onMessage(e, t, n, r);
      if (t && !i)
        throw Error(`channel onMessage callbacks must return the payload, modified or unmodified`);
      let a = this.bindings.filter((r) => r.event === e && this.filterBindings(r, t, n));
      for (let e = 0; e < a.length; e++) a[e].callback(i, n, r || this.joinRef());
    }
    replyEventName(e) {
      return `chan_reply_${e}`;
    }
    isClosed() {
      return this.state === Jl.closed;
    }
    isErrored() {
      return this.state === Jl.errored;
    }
    isJoined() {
      return this.state === Jl.joined;
    }
    isJoining() {
      return this.state === Jl.joining;
    }
    isLeaving() {
      return this.state === Jl.leaving;
    }
  },
  tu = class {
    static request(e, t, n, r, i, a, o) {
      if (K.XDomainRequest) {
        let n = new K.XDomainRequest();
        return this.xdomainRequest(n, e, t, r, i, a, o);
      } else if (K.XMLHttpRequest) {
        let s = new K.XMLHttpRequest();
        return this.xhrRequest(s, e, t, n, r, i, a, o);
      } else if (K.fetch && K.AbortController) return this.fetchRequest(e, t, n, r, i, a, o);
      else throw Error(`No suitable XMLHttpRequest implementation found`);
    }
    static fetchRequest(e, t, n, r, i, a, o) {
      let s = { method: e, headers: n, body: r },
        c = null;
      return (
        i && ((c = new AbortController()), setTimeout(() => c.abort(), i), (s.signal = c.signal)),
        K.fetch(t, s)
          .then((e) => e.text())
          .then((e) => this.parseJSON(e))
          .then((e) => o && o(e))
          .catch((e) => {
            e.name === `AbortError` && a ? a() : o && o(null);
          }),
        c
      );
    }
    static xdomainRequest(e, t, n, r, i, a, o) {
      return (
        (e.timeout = i),
        e.open(t, n),
        (e.onload = () => {
          let t = this.parseJSON(e.responseText);
          o && o(t);
        }),
        a && (e.ontimeout = a),
        (e.onprogress = () => {}),
        e.send(r),
        e
      );
    }
    static xhrRequest(e, t, n, r, i, a, o, s) {
      (e.open(t, n, !0), (e.timeout = a));
      for (let [t, n] of Object.entries(r)) e.setRequestHeader(t, n);
      return (
        (e.onerror = () => s && s(null)),
        (e.onreadystatechange = () => {
          e.readyState === Xl.complete && s && s(this.parseJSON(e.responseText));
        }),
        o && (e.ontimeout = o),
        e.send(i),
        e
      );
    }
    static parseJSON(e) {
      if (!e || e === ``) return null;
      try {
        return JSON.parse(e);
      } catch {
        return (console && console.log(`failed to parse JSON response`, e), null);
      }
    }
    static serialize(e, t) {
      let n = [];
      for (var r in e) {
        if (!Object.prototype.hasOwnProperty.call(e, r)) continue;
        let i = t ? `${t}[${r}]` : r,
          a = e[r];
        typeof a == `object`
          ? n.push(this.serialize(a, i))
          : n.push(encodeURIComponent(i) + `=` + encodeURIComponent(a));
      }
      return n.join(`&`);
    }
    static appendParams(e, t) {
      return Object.keys(t).length === 0
        ? e
        : `${e}${e.match(/\?/) ? `&` : `?`}${this.serialize(t)}`;
    }
  },
  nu = (e) => {
    let t = ``,
      n = new Uint8Array(e),
      r = n.byteLength;
    for (let e = 0; e < r; e++) t += String.fromCharCode(n[e]);
    return btoa(t);
  },
  ru = class {
    constructor(e, t) {
      (t && t.length === 2 && t[1].startsWith(Zl) && (this.authToken = atob(t[1].slice(Zl.length))),
        (this.endPoint = null),
        (this.token = null),
        (this.skipHeartbeat = !0),
        (this.reqs = new Set()),
        (this.awaitingBatchAck = !1),
        (this.currentBatch = null),
        (this.currentBatchTimer = null),
        (this.batchBuffer = []),
        (this.onopen = function () {}),
        (this.onerror = function () {}),
        (this.onmessage = function () {}),
        (this.onclose = function () {}),
        (this.pollEndpoint = this.normalizeEndpoint(e)),
        (this.readyState = ql.connecting),
        setTimeout(() => this.poll(), 0));
    }
    normalizeEndpoint(e) {
      return e
        .replace(`ws://`, `http://`)
        .replace(`wss://`, `https://`)
        .replace(RegExp(`(.*)/` + Yl.websocket), `$1/` + Yl.longpoll);
    }
    endpointURL() {
      return tu.appendParams(this.pollEndpoint, { token: this.token });
    }
    closeAndRetry(e, t, n) {
      (this.close(e, t, n), (this.readyState = ql.connecting));
    }
    ontimeout() {
      (this.onerror(`timeout`), this.closeAndRetry(1005, `timeout`, !1));
    }
    isActive() {
      return this.readyState === ql.open || this.readyState === ql.connecting;
    }
    poll() {
      let e = { Accept: `application/json` };
      (this.authToken && (e[`X-Phoenix-AuthToken`] = this.authToken),
        this.ajax(
          `GET`,
          e,
          null,
          () => this.ontimeout(),
          (e) => {
            if (e) {
              var { status: t, token: n, messages: r } = e;
              if (t === 410 && this.token !== null) {
                (this.onerror(410), this.closeAndRetry(3410, `session_gone`, !1));
                return;
              }
              this.token = n;
            } else t = 0;
            switch (t) {
              case 200:
                (r.forEach((e) => {
                  setTimeout(() => this.onmessage({ data: e }), 0);
                }),
                  this.poll());
                break;
              case 204:
                this.poll();
                break;
              case 410:
                ((this.readyState = ql.open), this.onopen({}), this.poll());
                break;
              case 403:
                (this.onerror(403), this.close(1008, `forbidden`, !1));
                break;
              case 0:
              case 500:
                (this.onerror(500), this.closeAndRetry(1011, `internal server error`, 500));
                break;
              default:
                throw Error(`unhandled poll status ${t}`);
            }
          },
        ));
    }
    send(e) {
      (typeof e != `string` && (e = nu(e)),
        this.currentBatch
          ? this.currentBatch.push(e)
          : this.awaitingBatchAck
            ? this.batchBuffer.push(e)
            : ((this.currentBatch = [e]),
              (this.currentBatchTimer = setTimeout(() => {
                (this.batchSend(this.currentBatch), (this.currentBatch = null));
              }, 0))));
    }
    batchSend(e) {
      ((this.awaitingBatchAck = !0),
        this.ajax(
          `POST`,
          { "Content-Type": `application/x-ndjson` },
          e.join(`
`),
          () => this.onerror(`timeout`),
          (e) => {
            ((this.awaitingBatchAck = !1),
              !e || e.status !== 200
                ? (this.onerror(e && e.status),
                  this.closeAndRetry(1011, `internal server error`, !1))
                : this.batchBuffer.length > 0 &&
                  (this.batchSend(this.batchBuffer), (this.batchBuffer = [])));
          },
        ));
    }
    close(e, t, n) {
      for (let e of this.reqs) e.abort();
      this.readyState = ql.closed;
      let r = Object.assign(
        { code: 1e3, reason: void 0, wasClean: !0 },
        { code: e, reason: t, wasClean: n },
      );
      ((this.batchBuffer = []),
        clearTimeout(this.currentBatchTimer),
        (this.currentBatchTimer = null),
        typeof CloseEvent < `u` ? this.onclose(new CloseEvent(`close`, r)) : this.onclose(r));
    }
    ajax(e, t, n, r, i) {
      let a;
      ((a = tu.request(
        e,
        this.endpointURL(),
        t,
        n,
        this.timeout,
        () => {
          (this.reqs.delete(a), r());
        },
        (e) => {
          (this.reqs.delete(a), this.isActive() && i(e));
        },
      )),
        this.reqs.add(a));
    }
  },
  iu = class e {
    constructor(t, n = {}) {
      let r = n.events || { state: `presence_state`, diff: `presence_diff` };
      ((this.state = {}),
        (this.pendingDiffs = []),
        (this.channel = t),
        (this.joinRef = null),
        (this.caller = { onJoin: function () {}, onLeave: function () {}, onSync: function () {} }),
        this.channel.on(r.state, (t) => {
          let { onJoin: n, onLeave: r, onSync: i } = this.caller;
          ((this.joinRef = this.channel.joinRef()),
            (this.state = e.syncState(this.state, t, n, r)),
            this.pendingDiffs.forEach((t) => {
              this.state = e.syncDiff(this.state, t, n, r);
            }),
            (this.pendingDiffs = []),
            i());
        }),
        this.channel.on(r.diff, (t) => {
          let { onJoin: n, onLeave: r, onSync: i } = this.caller;
          this.inPendingSyncState()
            ? this.pendingDiffs.push(t)
            : ((this.state = e.syncDiff(this.state, t, n, r)), i());
        }));
    }
    onJoin(e) {
      this.caller.onJoin = e;
    }
    onLeave(e) {
      this.caller.onLeave = e;
    }
    onSync(e) {
      this.caller.onSync = e;
    }
    list(t) {
      return e.list(this.state, t);
    }
    inPendingSyncState() {
      return !this.joinRef || this.joinRef !== this.channel.joinRef();
    }
    static syncState(e, t, n, r) {
      let i = this.clone(e),
        a = {},
        o = {};
      return (
        this.map(i, (e, n) => {
          t[e] || (o[e] = n);
        }),
        this.map(t, (e, t) => {
          let n = i[e];
          if (n) {
            let r = t.metas.map((e) => e.phx_ref),
              i = n.metas.map((e) => e.phx_ref),
              s = t.metas.filter((e) => i.indexOf(e.phx_ref) < 0),
              c = n.metas.filter((e) => r.indexOf(e.phx_ref) < 0);
            (s.length > 0 && ((a[e] = t), (a[e].metas = s)),
              c.length > 0 && ((o[e] = this.clone(n)), (o[e].metas = c)));
          } else a[e] = t;
        }),
        this.syncDiff(i, { joins: a, leaves: o }, n, r)
      );
    }
    static syncDiff(e, t, n, r) {
      let { joins: i, leaves: a } = this.clone(t);
      return (
        (n ||= function () {}),
        (r ||= function () {}),
        this.map(i, (t, r) => {
          let i = e[t];
          if (((e[t] = this.clone(r)), i)) {
            let n = e[t].metas.map((e) => e.phx_ref),
              r = i.metas.filter((e) => n.indexOf(e.phx_ref) < 0);
            e[t].metas.unshift(...r);
          }
          n(t, i, r);
        }),
        this.map(a, (t, n) => {
          let i = e[t];
          if (!i) return;
          let a = n.metas.map((e) => e.phx_ref);
          ((i.metas = i.metas.filter((e) => a.indexOf(e.phx_ref) < 0)),
            r(t, i, n),
            i.metas.length === 0 && delete e[t]);
        }),
        e
      );
    }
    static list(e, t) {
      return (
        (t ||= function (e, t) {
          return t;
        }),
        this.map(e, (e, n) => t(e, n))
      );
    }
    static map(e, t) {
      return Object.getOwnPropertyNames(e).map((n) => t(n, e[n]));
    }
    static clone(e) {
      return JSON.parse(JSON.stringify(e));
    }
  },
  au = {
    HEADER_LENGTH: 1,
    META_LENGTH: 4,
    KINDS: { push: 0, reply: 1, broadcast: 2 },
    encode(e, t) {
      if (e.payload.constructor === ArrayBuffer) return t(this.binaryEncode(e));
      {
        let n = [e.join_ref, e.ref, e.topic, e.event, e.payload];
        return t(JSON.stringify(n));
      }
    },
    decode(e, t) {
      if (e.constructor === ArrayBuffer) return t(this.binaryDecode(e));
      {
        let [n, r, i, a, o] = JSON.parse(e);
        return t({ join_ref: n, ref: r, topic: i, event: a, payload: o });
      }
    },
    binaryEncode(e) {
      let { join_ref: t, ref: n, event: r, topic: i, payload: a } = e,
        o = this.META_LENGTH + t.length + n.length + i.length + r.length,
        s = new ArrayBuffer(this.HEADER_LENGTH + o),
        c = new DataView(s),
        l = 0;
      (c.setUint8(l++, this.KINDS.push),
        c.setUint8(l++, t.length),
        c.setUint8(l++, n.length),
        c.setUint8(l++, i.length),
        c.setUint8(l++, r.length),
        Array.from(t, (e) => c.setUint8(l++, e.charCodeAt(0))),
        Array.from(n, (e) => c.setUint8(l++, e.charCodeAt(0))),
        Array.from(i, (e) => c.setUint8(l++, e.charCodeAt(0))),
        Array.from(r, (e) => c.setUint8(l++, e.charCodeAt(0))));
      var u = new Uint8Array(s.byteLength + a.byteLength);
      return (u.set(new Uint8Array(s), 0), u.set(new Uint8Array(a), s.byteLength), u.buffer);
    },
    binaryDecode(e) {
      let t = new DataView(e),
        n = t.getUint8(0),
        r = new TextDecoder();
      switch (n) {
        case this.KINDS.push:
          return this.decodePush(e, t, r);
        case this.KINDS.reply:
          return this.decodeReply(e, t, r);
        case this.KINDS.broadcast:
          return this.decodeBroadcast(e, t, r);
      }
    },
    decodePush(e, t, n) {
      let r = t.getUint8(1),
        i = t.getUint8(2),
        a = t.getUint8(3),
        o = this.HEADER_LENGTH + this.META_LENGTH - 1,
        s = n.decode(e.slice(o, o + r));
      o += r;
      let c = n.decode(e.slice(o, o + i));
      o += i;
      let l = n.decode(e.slice(o, o + a));
      return (
        (o += a),
        { join_ref: s, ref: null, topic: c, event: l, payload: e.slice(o, e.byteLength) }
      );
    },
    decodeReply(e, t, n) {
      let r = t.getUint8(1),
        i = t.getUint8(2),
        a = t.getUint8(3),
        o = t.getUint8(4),
        s = this.HEADER_LENGTH + this.META_LENGTH,
        c = n.decode(e.slice(s, s + r));
      s += r;
      let l = n.decode(e.slice(s, s + i));
      s += i;
      let u = n.decode(e.slice(s, s + a));
      s += a;
      let d = n.decode(e.slice(s, s + o));
      s += o;
      let f = { status: d, response: e.slice(s, e.byteLength) };
      return { join_ref: c, ref: l, topic: u, event: q.reply, payload: f };
    },
    decodeBroadcast(e, t, n) {
      let r = t.getUint8(1),
        i = t.getUint8(2),
        a = this.HEADER_LENGTH + 2,
        o = n.decode(e.slice(a, a + r));
      a += r;
      let s = n.decode(e.slice(a, a + i));
      return (
        (a += i),
        { join_ref: null, ref: null, topic: o, event: s, payload: e.slice(a, e.byteLength) }
      );
    },
  },
  ou = class {
    constructor(e, t = {}) {
      ((this.stateChangeCallbacks = { open: [], close: [], error: [], message: [] }),
        (this.channels = []),
        (this.sendBuffer = []),
        (this.ref = 0),
        (this.fallbackRef = null),
        (this.timeout = t.timeout || Gl),
        (this.transport = t.transport || K.WebSocket || ru),
        (this.conn = void 0),
        (this.primaryPassedHealthCheck = !1),
        (this.longPollFallbackMs = t.longPollFallbackMs),
        (this.fallbackTimer = null));
      let n = null;
      try {
        n = K && K.sessionStorage;
      } catch {}
      ((this.sessionStore = t.sessionStorage || n),
        (this.establishedConnections = 0),
        (this.defaultEncoder = au.encode.bind(au)),
        (this.defaultDecoder = au.decode.bind(au)),
        (this.closeWasClean = !0),
        (this.disconnecting = !1),
        (this.binaryType = t.binaryType || `arraybuffer`),
        (this.connectClock = 1),
        (this.pageHidden = !1),
        (this.encode = void 0),
        (this.decode = void 0),
        this.transport === ru
          ? ((this.encode = this.defaultEncoder), (this.decode = this.defaultDecoder))
          : ((this.encode = t.encode || this.defaultEncoder),
            (this.decode = t.decode || this.defaultDecoder)));
      let r = null;
      (G &&
        G.addEventListener &&
        (G.addEventListener(`pagehide`, (e) => {
          this.conn && (this.disconnect(), (r = this.connectClock));
        }),
        G.addEventListener(`pageshow`, (e) => {
          r === this.connectClock && ((r = null), this.connect());
        }),
        G.addEventListener(`visibilitychange`, () => {
          document.visibilityState === `hidden`
            ? (this.pageHidden = !0)
            : ((this.pageHidden = !1),
              !this.isConnected() && !this.closeWasClean && this.teardown(() => this.connect()));
        })),
        (this.heartbeatIntervalMs = t.heartbeatIntervalMs || 3e4),
        (this.autoSendHeartbeat = t.autoSendHeartbeat ?? !0),
        (this.heartbeatCallback = t.heartbeatCallback ?? (() => {})),
        (this.rejoinAfterMs = (e) =>
          t.rejoinAfterMs ? t.rejoinAfterMs(e) : [1e3, 2e3, 5e3][e - 1] || 1e4),
        (this.reconnectAfterMs = (e) =>
          t.reconnectAfterMs
            ? t.reconnectAfterMs(e)
            : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][e - 1] || 5e3),
        (this.logger = t.logger || null),
        !this.logger &&
          t.debug &&
          (this.logger = (e, t, n) => {
            console.log(`${e}: ${t}`, n);
          }),
        (this.longpollerTimeout = t.longpollerTimeout || 2e4),
        (this.params = U(t.params || {})),
        (this.endPoint = `${e}/${Yl.websocket}`),
        (this.vsn = t.vsn || Wl),
        (this.heartbeatTimeoutTimer = null),
        (this.heartbeatTimer = null),
        (this.heartbeatSentAt = null),
        (this.pendingHeartbeatRef = null),
        (this.reconnectTimer = new $l(() => {
          if (this.pageHidden) {
            (this.log(`Not reconnecting as page is hidden!`), this.teardown());
            return;
          }
          this.teardown(async () => {
            (t.beforeReconnect && (await t.beforeReconnect()), this.connect());
          });
        }, this.reconnectAfterMs)),
        (this.authToken = t.authToken));
    }
    getLongPollTransport() {
      return ru;
    }
    replaceTransport(e) {
      (this.connectClock++,
        (this.closeWasClean = !0),
        clearTimeout(this.fallbackTimer),
        this.reconnectTimer.reset(),
        (this.conn &&= (this.conn.close(), null)),
        (this.transport = e));
    }
    protocol() {
      return location.protocol.match(/^https/) ? `wss` : `ws`;
    }
    endPointURL() {
      let e = tu.appendParams(tu.appendParams(this.endPoint, this.params()), { vsn: this.vsn });
      return e.charAt(0) === `/`
        ? e.charAt(1) === `/`
          ? `${this.protocol()}:${e}`
          : `${this.protocol()}://${location.host}${e}`
        : e;
    }
    disconnect(e, t, n) {
      (this.connectClock++,
        (this.disconnecting = !0),
        (this.closeWasClean = !0),
        clearTimeout(this.fallbackTimer),
        this.reconnectTimer.reset(),
        this.teardown(
          () => {
            ((this.disconnecting = !1), e && e());
          },
          t,
          n,
        ));
    }
    connect(e) {
      (e &&
        (console &&
          console.log(
            `passing params to connect is deprecated. Instead pass :params to the Socket constructor`,
          ),
        (this.params = U(e))),
        !(this.conn && !this.disconnecting) &&
          (this.longPollFallbackMs && this.transport !== ru
            ? this.connectWithFallback(ru, this.longPollFallbackMs)
            : this.transportConnect()));
    }
    log(e, t, n) {
      this.logger && this.logger(e, t, n);
    }
    hasLogger() {
      return this.logger !== null;
    }
    onOpen(e) {
      let t = this.makeRef();
      return (this.stateChangeCallbacks.open.push([t, e]), t);
    }
    onClose(e) {
      let t = this.makeRef();
      return (this.stateChangeCallbacks.close.push([t, e]), t);
    }
    onError(e) {
      let t = this.makeRef();
      return (this.stateChangeCallbacks.error.push([t, e]), t);
    }
    onMessage(e) {
      let t = this.makeRef();
      return (this.stateChangeCallbacks.message.push([t, e]), t);
    }
    onHeartbeat(e) {
      this.heartbeatCallback = e;
    }
    ping(e) {
      if (!this.isConnected()) return !1;
      let t = this.makeRef(),
        n = Date.now();
      this.push({ topic: `phoenix`, event: `heartbeat`, payload: {}, ref: t });
      let r = this.onMessage((i) => {
        i.ref === t && (this.off([r]), e(Date.now() - n));
      });
      return !0;
    }
    transportName(e) {
      switch (e) {
        case ru:
          return `LongPoll`;
        default:
          return e.name;
      }
    }
    transportConnect() {
      (this.connectClock++, (this.closeWasClean = !1));
      let e;
      (this.authToken && (e = [`phoenix`, `${Zl}${btoa(this.authToken).replace(/=/g, ``)}`]),
        (this.conn = new this.transport(this.endPointURL(), e)),
        (this.conn.binaryType = this.binaryType),
        (this.conn.timeout = this.longpollerTimeout),
        (this.conn.onopen = () => this.onConnOpen()),
        (this.conn.onerror = (e) => this.onConnError(e)),
        (this.conn.onmessage = (e) => this.onConnMessage(e)),
        (this.conn.onclose = (e) => this.onConnClose(e)));
    }
    getSession(e) {
      return this.sessionStore && this.sessionStore.getItem(e);
    }
    storeSession(e, t) {
      this.sessionStore && this.sessionStore.setItem(e, t);
    }
    connectWithFallback(e, t = 2500) {
      clearTimeout(this.fallbackTimer);
      let n = !1,
        r = !0,
        i,
        a = this.transportName(e),
        o = (t) => {
          (this.log(`transport`, `falling back to ${a}...`, t),
            this.off([void 0, i]),
            (r = !1),
            this.replaceTransport(e),
            this.transportConnect());
        };
      if (this.getSession(`phx:fallback:${a}`)) return o(`memorized`);
      ((this.fallbackTimer = setTimeout(o, t)),
        (i = this.onError((e) => {
          (this.log(`transport`, `error`, e), r && !n && (clearTimeout(this.fallbackTimer), o(e)));
        })),
        this.fallbackRef && this.off([this.fallbackRef]),
        (this.fallbackRef = this.onOpen(() => {
          if (((n = !0), !r)) {
            let t = this.transportName(e);
            return (
              this.primaryPassedHealthCheck || this.storeSession(`phx:fallback:${t}`, `true`),
              this.log(`transport`, `established ${t} fallback`)
            );
          }
          (clearTimeout(this.fallbackTimer),
            (this.fallbackTimer = setTimeout(o, t)),
            this.ping((e) => {
              (this.log(`transport`, `connected to primary after`, e),
                (this.primaryPassedHealthCheck = !0),
                clearTimeout(this.fallbackTimer));
            }));
        })),
        this.transportConnect());
    }
    clearHeartbeats() {
      (clearTimeout(this.heartbeatTimer), clearTimeout(this.heartbeatTimeoutTimer));
    }
    onConnOpen() {
      (this.hasLogger() && this.log(`transport`, `connected to ${this.endPointURL()}`),
        (this.closeWasClean = !1),
        (this.disconnecting = !1),
        this.establishedConnections++,
        this.flushSendBuffer(),
        this.reconnectTimer.reset(),
        this.autoSendHeartbeat && this.resetHeartbeat(),
        this.triggerStateCallbacks(`open`));
    }
    heartbeatTimeout() {
      if (this.pendingHeartbeatRef) {
        ((this.pendingHeartbeatRef = null),
          (this.heartbeatSentAt = null),
          this.hasLogger() &&
            this.log(`transport`, `heartbeat timeout. Attempting to re-establish connection`));
        try {
          this.heartbeatCallback(`timeout`);
        } catch (e) {
          this.log(`error`, `error in heartbeat callback`, e);
        }
        (this.triggerChanError(Error(`heartbeat timeout`)),
          (this.closeWasClean = !1),
          this.teardown(() => this.reconnectTimer.scheduleTimeout(), Kl, `heartbeat timeout`));
      }
    }
    resetHeartbeat() {
      (this.conn && this.conn.skipHeartbeat) ||
        ((this.pendingHeartbeatRef = null),
        this.clearHeartbeats(),
        (this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs)));
    }
    teardown(e, t, n) {
      if (!this.conn) return e && e();
      let r = this.conn;
      this.waitForBufferDone(r, () => {
        (t ? r.close(t, n || ``) : r.close(),
          this.waitForSocketClosed(r, () => {
            (this.conn === r &&
              ((this.conn.onopen = function () {}),
              (this.conn.onerror = function () {}),
              (this.conn.onmessage = function () {}),
              (this.conn.onclose = function () {}),
              (this.conn = null)),
              e && e());
          }));
      });
    }
    waitForBufferDone(e, t, n = 1) {
      if (n === 5 || !e.bufferedAmount) {
        t();
        return;
      }
      setTimeout(() => {
        this.waitForBufferDone(e, t, n + 1);
      }, 150 * n);
    }
    waitForSocketClosed(e, t, n = 1) {
      if (n === 5 || e.readyState === ql.closed) {
        t();
        return;
      }
      setTimeout(() => {
        this.waitForSocketClosed(e, t, n + 1);
      }, 150 * n);
    }
    onConnClose(e) {
      (this.conn && (this.conn.onclose = () => {}),
        this.hasLogger() && this.log(`transport`, `close`, e),
        this.triggerChanError(e),
        this.clearHeartbeats(),
        this.closeWasClean || this.reconnectTimer.scheduleTimeout(),
        this.triggerStateCallbacks(`close`, e));
    }
    onConnError(e) {
      this.hasLogger() && this.log(`transport`, `error`, e);
      let t = this.transport,
        n = this.establishedConnections;
      (this.triggerStateCallbacks(`error`, e, t, n),
        (t === this.transport || n > 0) && this.triggerChanError(e));
    }
    triggerChanError(e) {
      this.channels.forEach((t) => {
        t.isErrored() || t.isLeaving() || t.isClosed() || t.trigger(q.error, e);
      });
    }
    connectionState() {
      switch (this.conn && this.conn.readyState) {
        case ql.connecting:
          return `connecting`;
        case ql.open:
          return `open`;
        case ql.closing:
          return `closing`;
        default:
          return `closed`;
      }
    }
    isConnected() {
      return this.connectionState() === `open`;
    }
    remove(e) {
      (this.off(e.stateChangeRefs), (this.channels = this.channels.filter((t) => t !== e)));
    }
    off(e) {
      for (let t in this.stateChangeCallbacks)
        this.stateChangeCallbacks[t] = this.stateChangeCallbacks[t].filter(
          ([t]) => e.indexOf(t) === -1,
        );
    }
    channel(e, t = {}) {
      let n = new eu(e, t, this);
      return (this.channels.push(n), n);
    }
    push(e) {
      if (this.hasLogger()) {
        let { topic: t, event: n, payload: r, ref: i, join_ref: a } = e;
        this.log(`push`, `${t} ${n} (${a}, ${i})`, r);
      }
      this.isConnected()
        ? this.encode(e, (e) => this.conn.send(e))
        : this.sendBuffer.push(() => this.encode(e, (e) => this.conn.send(e)));
    }
    makeRef() {
      let e = this.ref + 1;
      return (e === this.ref ? (this.ref = 0) : (this.ref = e), this.ref.toString());
    }
    sendHeartbeat() {
      if (!this.isConnected()) {
        try {
          this.heartbeatCallback(`disconnected`);
        } catch (e) {
          this.log(`error`, `error in heartbeat callback`, e);
        }
        return;
      }
      if (this.pendingHeartbeatRef) {
        this.heartbeatTimeout();
        return;
      }
      ((this.pendingHeartbeatRef = this.makeRef()),
        (this.heartbeatSentAt = Date.now()),
        this.push({
          topic: `phoenix`,
          event: `heartbeat`,
          payload: {},
          ref: this.pendingHeartbeatRef,
        }));
      try {
        this.heartbeatCallback(`sent`);
      } catch (e) {
        this.log(`error`, `error in heartbeat callback`, e);
      }
      this.heartbeatTimeoutTimer = setTimeout(
        () => this.heartbeatTimeout(),
        this.heartbeatIntervalMs,
      );
    }
    flushSendBuffer() {
      this.isConnected() &&
        this.sendBuffer.length > 0 &&
        (this.sendBuffer.forEach((e) => e()), (this.sendBuffer = []));
    }
    onConnMessage(e) {
      this.decode(e.data, (e) => {
        let { topic: t, event: n, payload: r, ref: i, join_ref: a } = e;
        if (i && i === this.pendingHeartbeatRef) {
          let e = this.heartbeatSentAt ? Date.now() - this.heartbeatSentAt : void 0;
          this.clearHeartbeats();
          try {
            this.heartbeatCallback(r.status === `ok` ? `ok` : `error`, e);
          } catch (e) {
            this.log(`error`, `error in heartbeat callback`, e);
          }
          ((this.pendingHeartbeatRef = null),
            (this.heartbeatSentAt = null),
            this.autoSendHeartbeat &&
              (this.heartbeatTimer = setTimeout(
                () => this.sendHeartbeat(),
                this.heartbeatIntervalMs,
              )));
        }
        this.hasLogger() &&
          this.log(
            `receive`,
            `${r.status || ``} ${t} ${n} ${(i && `(` + i + `)`) || ``}`.trim(),
            r,
          );
        for (let e = 0; e < this.channels.length; e++) {
          let o = this.channels[e];
          o.isMember(t, n, r, a) && o.trigger(n, r, i, a);
        }
        this.triggerStateCallbacks(`message`, e);
      });
    }
    triggerStateCallbacks(e, ...t) {
      try {
        this.stateChangeCallbacks[e].forEach(([n, r]) => {
          try {
            r(...t);
          } catch (t) {
            this.log(`error`, `error in ${e} callback`, t);
          }
        });
      } catch (t) {
        this.log(`error`, `error triggering ${e} callbacks`, t);
      }
    }
    leaveOpenTopic(e) {
      let t = this.channels.find((t) => t.topic === e && (t.isJoined() || t.isJoining()));
      t && (this.hasLogger() && this.log(`transport`, `leaving duplicate topic "${e}"`), t.leave());
    }
  },
  su = class e {
    constructor(t, n) {
      let r = uu(n);
      ((this.presence = new iu(t.getChannel(), r)),
        this.presence.onJoin((n, r, i) => {
          let a = e.onJoinPayload(n, r, i);
          t.getChannel().trigger(`presence`, a);
        }),
        this.presence.onLeave((n, r, i) => {
          let a = e.onLeavePayload(n, r, i);
          t.getChannel().trigger(`presence`, a);
        }),
        this.presence.onSync(() => {
          t.getChannel().trigger(`presence`, { event: `sync` });
        }));
    }
    get state() {
      return e.transformState(this.presence.state);
    }
    static transformState(e) {
      return (
        (e = lu(e)),
        Object.getOwnPropertyNames(e).reduce((t, n) => {
          let r = e[n];
          return ((t[n] = cu(r)), t);
        }, {})
      );
    }
    static onJoinPayload(e, t, n) {
      return { event: `join`, key: e, currentPresences: du(t), newPresences: cu(n) };
    }
    static onLeavePayload(e, t, n) {
      return { event: `leave`, key: e, currentPresences: du(t), leftPresences: cu(n) };
    }
  };
function cu(e) {
  return e.metas.map(
    (e) => ((e.presence_ref = e.phx_ref), delete e.phx_ref, delete e.phx_ref_prev, e),
  );
}
function lu(e) {
  return JSON.parse(JSON.stringify(e));
}
function uu(e) {
  return e?.events && { events: e.events };
}
function du(e) {
  return e?.metas ? cu(e) : [];
}
var fu;
(function (e) {
  ((e.SYNC = `sync`), (e.JOIN = `join`), (e.LEAVE = `leave`));
})((fu ||= {}));
var pu = class {
  get state() {
    return this.presenceAdapter.state;
  }
  constructor(e, t) {
    ((this.channel = e), (this.presenceAdapter = new su(this.channel.channelAdapter, t)));
  }
};
function mu(e) {
  if (e instanceof Error) return e;
  if (typeof e == `string`) return Error(e);
  if (e && typeof e == `object`) {
    let t = e;
    if (typeof t.code == `number`) {
      let n = typeof t.reason == `string` && t.reason ? ` (${t.reason})` : ``;
      return Error(`socket closed: ${t.code}${n}`, { cause: e });
    }
    return Error(`channel error: transport failure`, { cause: e });
  }
  return Error(`channel error: connection lost`);
}
var hu = class {
  constructor(e, t, n) {
    let r = gu(n);
    ((this.channel = e.getSocket().channel(t, r)), (this.socket = e));
  }
  get state() {
    return this.channel.state;
  }
  set state(e) {
    this.channel.state = e;
  }
  get joinedOnce() {
    return this.channel.joinedOnce;
  }
  get joinPush() {
    return this.channel.joinPush;
  }
  get rejoinTimer() {
    return this.channel.rejoinTimer;
  }
  on(e, t) {
    return this.channel.on(e, t);
  }
  off(e, t) {
    this.channel.off(e, t);
  }
  subscribe(e) {
    return this.channel.join(e);
  }
  unsubscribe(e) {
    return this.channel.leave(e);
  }
  teardown() {
    this.channel.teardown();
  }
  onClose(e) {
    this.channel.onClose(e);
  }
  onError(e) {
    return this.channel.onError(e);
  }
  push(e, t, n) {
    let r;
    try {
      r = this.channel.push(e, t, n);
    } catch {
      throw Error(
        `tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`,
      );
    }
    if (this.channel.pushBuffer.length > 100) {
      let e = this.channel.pushBuffer.shift();
      (e.cancelTimeout(),
        this.socket.log(
          `channel`,
          `discarded push due to buffer overflow: ${e.event}`,
          e.payload(),
        ));
    }
    return r;
  }
  updateJoinPayload(e) {
    let t = this.channel.joinPush.payload();
    this.channel.joinPush.payload = () => Object.assign(Object.assign({}, t), e);
  }
  canPush() {
    return this.socket.isConnected() && this.state === jl.joined;
  }
  isJoined() {
    return this.state === jl.joined;
  }
  isJoining() {
    return this.state === jl.joining;
  }
  isClosed() {
    return this.state === jl.closed;
  }
  isLeaving() {
    return this.state === jl.leaving;
  }
  updateFilterBindings(e) {
    this.channel.filterBindings = e;
  }
  updatePayloadTransform(e) {
    this.channel.onMessage = e;
  }
  getChannel() {
    return this.channel;
  }
};
function gu(e) {
  return {
    config: Object.assign(
      { broadcast: { ack: !1, self: !1 }, presence: { key: ``, enabled: !1 }, private: !1 },
      e.config,
    ),
  };
}
var _u;
(function (e) {
  ((e.ALL = `*`), (e.INSERT = `INSERT`), (e.UPDATE = `UPDATE`), (e.DELETE = `DELETE`));
})((_u ||= {}));
var vu;
(function (e) {
  ((e.BROADCAST = `broadcast`),
    (e.PRESENCE = `presence`),
    (e.POSTGRES_CHANGES = `postgres_changes`),
    (e.SYSTEM = `system`));
})((vu ||= {}));
var yu;
(function (e) {
  ((e.SUBSCRIBED = `SUBSCRIBED`),
    (e.TIMED_OUT = `TIMED_OUT`),
    (e.CLOSED = `CLOSED`),
    (e.CHANNEL_ERROR = `CHANNEL_ERROR`));
})((yu ||= {}));
var bu = class e {
    get state() {
      return this.channelAdapter.state;
    }
    set state(e) {
      this.channelAdapter.state = e;
    }
    get joinedOnce() {
      return this.channelAdapter.joinedOnce;
    }
    get timeout() {
      return this.socket.timeout;
    }
    get joinPush() {
      return this.channelAdapter.joinPush;
    }
    get rejoinTimer() {
      return this.channelAdapter.rejoinTimer;
    }
    constructor(e, t = { config: {} }, n) {
      if (
        ((this.topic = e),
        (this.params = t),
        (this.socket = n),
        (this.bindings = {}),
        (this.subTopic = e.replace(/^realtime:/i, ``)),
        (this.params.config = Object.assign(
          { broadcast: { ack: !1, self: !1 }, presence: { key: ``, enabled: !1 }, private: !1 },
          t.config,
        )),
        (this.channelAdapter = new hu(this.socket.socketAdapter, e, this.params)),
        (this.presence = new pu(this)),
        this._onClose(() => {
          this.socket._remove(this);
        }),
        this._updateFilterTransform(),
        (this.broadcastEndpointURL = H(this.socket.socketAdapter.endPointURL())),
        (this.private = this.params.config.private || !1),
        !this.private && this.params.config?.broadcast?.replay)
      )
        throw Error(
          `tried to use replay on public channel '${this.topic}'. It must be a private channel.`,
        );
    }
    subscribe(e, t = this.timeout) {
      if ((this.socket.isConnected() || this.socket.connect(), this.channelAdapter.isClosed())) {
        let {
            config: { broadcast: n, presence: r, private: i },
          } = this.params,
          a = this.bindings.postgres_changes?.map((e) => e.filter) ?? [],
          o =
            (!!this.bindings[vu.PRESENCE] && this.bindings[vu.PRESENCE].length > 0) ||
            this.params.config.presence?.enabled === !0,
          s = {},
          c = {
            broadcast: n,
            presence: Object.assign(Object.assign({}, r), { enabled: o }),
            postgres_changes: a,
            private: i,
          };
        (this.socket.accessTokenValue && (s.access_token = this.socket.accessTokenValue),
          this._onError((t) => {
            e?.(yu.CHANNEL_ERROR, mu(t));
          }),
          this._onClose(() => e?.(yu.CLOSED)),
          this.updateJoinPayload(Object.assign({ config: c }, s)),
          this._updateFilterMessage(),
          this.channelAdapter
            .subscribe(t)
            .receive(`ok`, async ({ postgres_changes: t }) => {
              if ((this.socket._isManualToken() || this.socket.setAuth(), t === void 0)) {
                e?.(yu.SUBSCRIBED);
                return;
              }
              this._updatePostgresBindings(t, e);
            })
            .receive(`error`, (t) => {
              this.state = jl.errored;
              let n = Object.values(t).join(`, `) || `error`;
              e?.(yu.CHANNEL_ERROR, Error(n, { cause: t }));
            })
            .receive(`timeout`, () => {
              e?.(yu.TIMED_OUT);
            }));
      }
      return this;
    }
    _updatePostgresBindings(t, n) {
      let r = this.bindings.postgres_changes,
        i = r?.length ?? 0,
        a = [];
      for (let o = 0; o < i; o++) {
        let i = r[o],
          {
            filter: { event: s, schema: c, table: l, filter: u },
          } = i,
          d = t && t[o];
        if (
          d &&
          d.event === s &&
          e.isFilterValueEqual(d.schema, c) &&
          e.isFilterValueEqual(d.table, l) &&
          e.isFilterValueEqual(d.filter, u)
        )
          a.push(Object.assign(Object.assign({}, i), { id: d.id }));
        else {
          (this.unsubscribe(),
            (this.state = jl.errored),
            n?.(
              yu.CHANNEL_ERROR,
              Error(`mismatch between server and client bindings for postgres changes`),
            ));
          return;
        }
      }
      ((this.bindings.postgres_changes = a), this.state != jl.errored && n && n(yu.SUBSCRIBED));
    }
    presenceState() {
      return this.presence.state;
    }
    async track(e, t = {}) {
      return await this.send(
        { type: `presence`, event: `track`, payload: e },
        t.timeout || this.timeout,
      );
    }
    async untrack(e = {}) {
      return await this.send({ type: `presence`, event: `untrack` }, e);
    }
    on(e, t, n) {
      let r = this.channelAdapter.isJoined() || this.channelAdapter.isJoining(),
        i = e === vu.PRESENCE || e === vu.POSTGRES_CHANGES;
      if (r && i)
        throw (
          this.socket.log(
            `channel`,
            `cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`,
          ),
          Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`)
        );
      return this._on(e, t, n);
    }
    async httpSend(e, t, n = {}) {
      if (t == null) return Promise.reject(Error(`Payload is required for httpSend()`));
      let r = t instanceof ArrayBuffer || ArrayBuffer.isView(t),
        i = {
          apikey: this.socket.apiKey ? this.socket.apiKey : ``,
          "Content-Type": r ? `application/octet-stream` : `application/json`,
        };
      this.socket.accessTokenValue && (i.Authorization = `Bearer ${this.socket.accessTokenValue}`);
      let a = new URL(this.broadcastEndpointURL);
      ((a.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`),
        this.private && a.searchParams.set(`private`, `true`));
      let o = { method: `POST`, headers: i, body: r ? t : JSON.stringify(t) },
        s = await this._fetchWithTimeout(a.toString(), o, n.timeout ?? this.timeout);
      if (s.status === 202) return { success: !0 };
      let c = s.statusText;
      try {
        let e = await s.json();
        c = e.error || e.message || c;
      } catch {}
      return Promise.reject(Error(c));
    }
    async send(e, t = {}) {
      if (!this.channelAdapter.canPush() && e.type === `broadcast`) {
        console.warn(
          `Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.`,
        );
        let { event: n, payload: r } = e,
          i = {
            apikey: this.socket.apiKey ? this.socket.apiKey : ``,
            "Content-Type": `application/json`,
          };
        this.socket.accessTokenValue &&
          (i.Authorization = `Bearer ${this.socket.accessTokenValue}`);
        let a = {
          method: `POST`,
          headers: i,
          body: JSON.stringify({
            messages: [{ topic: this.subTopic, event: n, payload: r, private: this.private }],
          }),
        };
        try {
          let e = await this._fetchWithTimeout(
            this.broadcastEndpointURL,
            a,
            t.timeout ?? this.timeout,
          );
          return (await e.body?.cancel(), e.ok ? `ok` : `error`);
        } catch (e) {
          return e instanceof Error && e.name === `AbortError` ? `timed out` : `error`;
        }
      } else
        return new Promise((n) => {
          let r = this.channelAdapter.push(e.type, e, t.timeout || this.timeout);
          (e.type === `broadcast` && !this.params?.config?.broadcast?.ack && n(`ok`),
            r.receive(`ok`, () => n(`ok`)),
            r.receive(`error`, () => n(`error`)),
            r.receive(`timeout`, () => n(`timed out`)));
        });
    }
    updateJoinPayload(e) {
      this.channelAdapter.updateJoinPayload(e);
    }
    async unsubscribe(e = this.timeout) {
      return new Promise((t) => {
        this.channelAdapter
          .unsubscribe(e)
          .receive(`ok`, () => t(`ok`))
          .receive(`timeout`, () => t(`timed out`))
          .receive(`error`, () => t(`error`));
      });
    }
    teardown() {
      this.channelAdapter.teardown();
    }
    async _fetchWithTimeout(e, t, n) {
      let r = new AbortController(),
        i = setTimeout(() => r.abort(), n),
        a = await this.socket.fetch(e, Object.assign(Object.assign({}, t), { signal: r.signal }));
      return (clearTimeout(i), a);
    }
    _on(e, t, n) {
      let r = e.toLocaleLowerCase(),
        i = { type: r, filter: t, callback: n, ref: this.channelAdapter.on(e, n) };
      return (
        this.bindings[r] ? this.bindings[r].push(i) : (this.bindings[r] = [i]),
        this._updateFilterMessage(),
        this
      );
    }
    _onClose(e) {
      this.channelAdapter.onClose(e);
    }
    _onError(e) {
      this.channelAdapter.onError(e);
    }
    _updateFilterMessage() {
      this.channelAdapter.updateFilterBindings((e, t, n) => {
        let r = e.event.toLocaleLowerCase();
        if (this._notThisChannelEvent(r, n)) return !1;
        let i = this.bindings[r]?.find((t) => t.ref === e.ref);
        if (!i) return !0;
        if ([`broadcast`, `presence`, `postgres_changes`].includes(r))
          if (`id` in i) {
            let e = i.id,
              n = i.filter?.event;
            return (
              e &&
              t.ids?.includes(e) &&
              (n === `*` || n?.toLocaleLowerCase() === t.data?.type.toLocaleLowerCase())
            );
          } else {
            let e = i?.filter?.event?.toLocaleLowerCase();
            return e === `*` || e === t?.event?.toLocaleLowerCase();
          }
        else return i.type.toLocaleLowerCase() === r;
      });
    }
    _notThisChannelEvent(e, t) {
      let { close: n, error: r, leave: i, join: a } = Ml;
      return t && [n, r, i, a].includes(e) && t !== this.joinPush.ref;
    }
    _updateFilterTransform() {
      this.channelAdapter.updatePayloadTransform((e, t, n) => {
        if (typeof t == `object` && `ids` in t) {
          let e = t.data,
            { schema: n, table: r, commit_timestamp: i, type: a, errors: o } = e;
          return Object.assign(
            Object.assign(
              {},
              {
                schema: n,
                table: r,
                commit_timestamp: i,
                eventType: a,
                new: {},
                old: {},
                errors: o,
              },
            ),
            this._getPayloadRecords(e),
          );
        }
        return t;
      });
    }
    copyBindings(e) {
      if (this.joinedOnce) throw Error(`cannot copy bindings into joined channel`);
      for (let t in e.bindings) for (let n of e.bindings[t]) this._on(n.type, n.filter, n.callback);
    }
    static isFilterValueEqual(e, t) {
      return (e ?? void 0) === (t ?? void 0);
    }
    _getPayloadRecords(e) {
      let t = { new: {}, old: {} };
      return (
        (e.type === `INSERT` || e.type === `UPDATE`) && (t.new = Fl(e.columns, e.record)),
        (e.type === `UPDATE` || e.type === `DELETE`) && (t.old = Fl(e.columns, e.old_record)),
        t
      );
    }
  },
  xu = class {
    constructor(e, t) {
      this.socket = new ou(e, t);
    }
    get timeout() {
      return this.socket.timeout;
    }
    get endPoint() {
      return this.socket.endPoint;
    }
    get transport() {
      return this.socket.transport;
    }
    get heartbeatIntervalMs() {
      return this.socket.heartbeatIntervalMs;
    }
    get heartbeatCallback() {
      return this.socket.heartbeatCallback;
    }
    set heartbeatCallback(e) {
      this.socket.heartbeatCallback = e;
    }
    get heartbeatTimer() {
      return this.socket.heartbeatTimer;
    }
    get pendingHeartbeatRef() {
      return this.socket.pendingHeartbeatRef;
    }
    get reconnectTimer() {
      return this.socket.reconnectTimer;
    }
    get vsn() {
      return this.socket.vsn;
    }
    get encode() {
      return this.socket.encode;
    }
    get decode() {
      return this.socket.decode;
    }
    get reconnectAfterMs() {
      return this.socket.reconnectAfterMs;
    }
    get sendBuffer() {
      return this.socket.sendBuffer;
    }
    get stateChangeCallbacks() {
      return this.socket.stateChangeCallbacks;
    }
    connect() {
      this.socket.connect();
    }
    disconnect(e, t, n, r = 1e4) {
      return new Promise((i) => {
        (setTimeout(() => i(`timeout`), r),
          this.socket.disconnect(
            () => {
              (e(), i(`ok`));
            },
            t,
            n,
          ));
      });
    }
    push(e) {
      this.socket.push(e);
    }
    log(e, t, n) {
      this.socket.log(e, t, n);
    }
    makeRef() {
      return this.socket.makeRef();
    }
    onOpen(e) {
      this.socket.onOpen(e);
    }
    onClose(e) {
      this.socket.onClose(e);
    }
    onError(e) {
      this.socket.onError(e);
    }
    onMessage(e) {
      this.socket.onMessage(e);
    }
    isConnected() {
      return this.socket.isConnected();
    }
    isConnecting() {
      return this.socket.connectionState() == Nl.connecting;
    }
    isDisconnecting() {
      return this.socket.connectionState() == Nl.closing;
    }
    connectionState() {
      return this.socket.connectionState();
    }
    endPointURL() {
      return this.socket.endPointURL();
    }
    sendHeartbeat() {
      this.socket.sendHeartbeat();
    }
    getSocket() {
      return this.socket;
    }
  },
  Su = { HEARTBEAT_INTERVAL: 25e3, RECONNECT_DELAY: 10, HEARTBEAT_TIMEOUT_FALLBACK: 100 },
  Cu = [1e3, 2e3, 5e3, 1e4],
  wu = 1e4;
function Tu() {
  let e = new Map();
  return {
    get length() {
      return e.size;
    },
    clear() {
      e.clear();
    },
    getItem(t) {
      return e.has(t) ? e.get(t) : null;
    },
    key(t) {
      return Array.from(e.keys())[t] ?? null;
    },
    removeItem(t) {
      e.delete(t);
    },
    setItem(t, n) {
      e.set(t, String(n));
    },
  };
}
function Eu() {
  try {
    if (typeof globalThis < `u` && globalThis.sessionStorage) return globalThis.sessionStorage;
  } catch {}
  return Tu();
}
var Du = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`,
  Ou = class {
    get endPoint() {
      return this.socketAdapter.endPoint;
    }
    get timeout() {
      return this.socketAdapter.timeout;
    }
    get transport() {
      return this.socketAdapter.transport;
    }
    get heartbeatCallback() {
      return this.socketAdapter.heartbeatCallback;
    }
    get heartbeatIntervalMs() {
      return this.socketAdapter.heartbeatIntervalMs;
    }
    get heartbeatTimer() {
      return this.worker ? this._workerHeartbeatTimer : this.socketAdapter.heartbeatTimer;
    }
    get pendingHeartbeatRef() {
      return this.worker ? this._pendingWorkerHeartbeatRef : this.socketAdapter.pendingHeartbeatRef;
    }
    get reconnectTimer() {
      return this.socketAdapter.reconnectTimer;
    }
    get vsn() {
      return this.socketAdapter.vsn;
    }
    get encode() {
      return this.socketAdapter.encode;
    }
    get decode() {
      return this.socketAdapter.decode;
    }
    get reconnectAfterMs() {
      return this.socketAdapter.reconnectAfterMs;
    }
    get sendBuffer() {
      return this.socketAdapter.sendBuffer;
    }
    get stateChangeCallbacks() {
      return this.socketAdapter.stateChangeCallbacks;
    }
    constructor(e, t) {
      if (
        ((this.channels = []),
        (this.accessTokenValue = null),
        (this.accessToken = null),
        (this.apiKey = null),
        (this.httpEndpoint = ``),
        (this.headers = {}),
        (this.params = {}),
        (this.ref = 0),
        (this.serializer = new Pl()),
        (this._manuallySetToken = !1),
        (this._authPromise = null),
        (this._workerHeartbeatTimer = void 0),
        (this._pendingWorkerHeartbeatRef = null),
        (this._pendingDisconnectTimer = null),
        (this._disconnectOnEmptyChannelsAfterMs = 0),
        (this._resolveFetch = (e) => (e ? (...t) => e(...t) : (...e) => fetch(...e))),
        !t?.params?.apikey)
      )
        throw Error(`API key is required to connect to Realtime`);
      this.apiKey = t.params.apikey;
      let n = this._initializeOptions(t);
      ((this.socketAdapter = new xu(e, n)),
        (this.httpEndpoint = H(e)),
        (this.fetch = this._resolveFetch(t?.fetch)));
    }
    connect() {
      if (!(this.isConnecting() || this.isDisconnecting() || this.isConnected())) {
        (this.accessToken && !this._authPromise && this._setAuthSafely(`connect`),
          this._setupConnectionHandlers());
        try {
          this.socketAdapter.connect();
        } catch (e) {
          let t = e.message;
          throw t.includes(`Node.js`)
            ? Error(`${t}\n\nTo use Realtime in Node.js, you need to provide a WebSocket implementation:

Option 1: Use Node.js 22+ which has native WebSocket support
Option 2: Install and provide the "ws" package:

  npm install ws

  import ws from "ws"
  const client = new RealtimeClient(url, {
    ...options,
    transport: ws
  })`)
            : Error(`WebSocket not available: ${t}`);
        }
        this._handleNodeJsRaceCondition();
      }
    }
    endpointURL() {
      return this.socketAdapter.endPointURL();
    }
    async disconnect(e, t) {
      return (
        this._cancelPendingDisconnect(),
        this.isDisconnecting()
          ? `ok`
          : await this.socketAdapter.disconnect(
              () => {
                (clearInterval(this._workerHeartbeatTimer), this._terminateWorker());
              },
              e,
              t,
            )
      );
    }
    getChannels() {
      return this.channels;
    }
    async removeChannel(e) {
      let t = await e.unsubscribe();
      return (t === `ok` && e.teardown(), t);
    }
    async removeAllChannels() {
      let e = this.channels.map(async (e) => {
          let t = await e.unsubscribe();
          return (e.teardown(), t);
        }),
        t = await Promise.all(e);
      return (await this.disconnect(), t);
    }
    log(e, t, n) {
      this.socketAdapter.log(e, t, n);
    }
    connectionState() {
      return this.socketAdapter.connectionState() || Nl.closed;
    }
    isConnected() {
      return this.socketAdapter.isConnected();
    }
    isConnecting() {
      return this.socketAdapter.isConnecting();
    }
    isDisconnecting() {
      return this.socketAdapter.isDisconnecting();
    }
    channel(e, t = { config: {} }) {
      let n = `realtime:${e}`,
        r = this.getChannels().find((e) => e.topic === n);
      if (r) return r;
      {
        let n = new bu(`realtime:${e}`, t, this);
        return (this._cancelPendingDisconnect(), this.channels.push(n), n);
      }
    }
    push(e) {
      this.socketAdapter.push(e);
    }
    async setAuth(e = null) {
      this._authPromise = this._performAuth(e);
      try {
        await this._authPromise;
      } finally {
        this._authPromise = null;
      }
    }
    _isManualToken() {
      return this._manuallySetToken;
    }
    async sendHeartbeat() {
      this.socketAdapter.sendHeartbeat();
    }
    onHeartbeat(e) {
      this.socketAdapter.heartbeatCallback = this._wrapHeartbeatCallback(e);
    }
    _makeRef() {
      return this.socketAdapter.makeRef();
    }
    _remove(e) {
      ((this.channels = this.channels.filter((t) => t.topic !== e.topic)),
        this.channels.length === 0 &&
          (this.log(`transport`, `no channels remaining, scheduling disconnect`),
          this._schedulePendingDisconnect()));
    }
    _schedulePendingDisconnect() {
      if ((this._cancelPendingDisconnect(), this._disconnectOnEmptyChannelsAfterMs === 0)) {
        (this.log(`transport`, `disconnecting immediately - no channels`), this.disconnect());
        return;
      }
      ((this._pendingDisconnectTimer = setTimeout(() => {
        ((this._pendingDisconnectTimer = null),
          this.channels.length === 0 &&
            (this.log(`transport`, `deferred disconnect fired - no channels, disconnecting`),
            this.disconnect()));
      }, this._disconnectOnEmptyChannelsAfterMs)),
        this.log(
          `transport`,
          `deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`,
        ));
    }
    _cancelPendingDisconnect() {
      this._pendingDisconnectTimer !== null &&
        (this.log(`transport`, `pending disconnect cancelled - channel activity detected`),
        clearTimeout(this._pendingDisconnectTimer),
        (this._pendingDisconnectTimer = null));
    }
    async _performAuth(e = null) {
      let t,
        n = !1;
      if (e) ((t = e), (n = !0));
      else if (this.accessToken)
        try {
          t = await this.accessToken();
        } catch (e) {
          (this.log(`error`, `Error fetching access token from callback`, e),
            (t = this.accessTokenValue));
        }
      else t = this.accessTokenValue;
      (n ? (this._manuallySetToken = !0) : this.accessToken && (this._manuallySetToken = !1),
        this.accessTokenValue != t &&
          ((this.accessTokenValue = t),
          this.channels.forEach((e) => {
            let n = { access_token: t, version: El };
            (t && e.updateJoinPayload(n),
              e.joinedOnce &&
                e.channelAdapter.isJoined() &&
                e.channelAdapter.push(Ml.access_token, { access_token: t }));
          })));
    }
    async _waitForAuthIfNeeded() {
      this._authPromise && (await this._authPromise);
    }
    _setAuthSafely(e = `general`) {
      this._isManualToken() ||
        this.setAuth().catch((t) => {
          this.log(`error`, `Error setting auth in ${e}`, t);
        });
    }
    _setupConnectionHandlers() {
      (this.socketAdapter.onOpen(() => {
        ((
          this._authPromise ||
          (this.accessToken && !this.accessTokenValue ? this.setAuth() : Promise.resolve())
        ).catch((e) => {
          this.log(`error`, `error waiting for auth on connect`, e);
        }),
          this.worker && !this.workerRef && this._startWorkerHeartbeat());
      }),
        this.socketAdapter.onClose(() => {
          this.worker && this.workerRef && this._terminateWorker();
        }),
        this.socketAdapter.onMessage((e) => {
          e.ref &&
            e.ref === this._pendingWorkerHeartbeatRef &&
            (this._pendingWorkerHeartbeatRef = null);
        }));
    }
    _handleNodeJsRaceCondition() {
      this.socketAdapter.isConnected() && this.socketAdapter.getSocket().onConnOpen();
    }
    _wrapHeartbeatCallback(e) {
      return (t, n) => {
        (t == `sent` && this._setAuthSafely(), e && e(t, n));
      };
    }
    _startWorkerHeartbeat() {
      this.workerUrl
        ? this.log(`worker`, `starting worker for from ${this.workerUrl}`)
        : this.log(`worker`, `starting default worker`);
      let e = this._workerObjectUrl(this.workerUrl);
      ((this.workerRef = new Worker(e)),
        (this.workerRef.onerror = (e) => {
          (this.log(`worker`, `worker error`, e.message),
            this._terminateWorker(),
            this.disconnect());
        }),
        (this.workerRef.onmessage = (e) => {
          e.data.event === `keepAlive` && this.sendHeartbeat();
        }),
        this.workerRef.postMessage({ event: `start`, interval: this.heartbeatIntervalMs }));
    }
    _terminateWorker() {
      this.workerRef &&=
        (this.log(`worker`, `terminating worker`), this.workerRef.terminate(), void 0);
    }
    _workerObjectUrl(e) {
      let t;
      if (e) t = e;
      else {
        let e = new Blob([Du], { type: `application/javascript` });
        t = URL.createObjectURL(e);
      }
      return t;
    }
    _initializeOptions(e) {
      ((this.worker = e?.worker ?? !1), (this.accessToken = e?.accessToken ?? null));
      let t = {};
      ((t.timeout = e?.timeout ?? Al),
        (t.heartbeatIntervalMs = e?.heartbeatIntervalMs ?? Su.HEARTBEAT_INTERVAL),
        (this._disconnectOnEmptyChannelsAfterMs =
          e?.disconnectOnEmptyChannelsAfterMs ??
          2 * (e?.heartbeatIntervalMs ?? Su.HEARTBEAT_INTERVAL)),
        (t.transport = e?.transport ?? Tl.getWebSocketConstructor()),
        (t.params = e?.params),
        (t.logger = e?.logger),
        (t.heartbeatCallback = this._wrapHeartbeatCallback(e?.heartbeatCallback)),
        (t.sessionStorage = e?.sessionStorage ?? Eu()),
        (t.reconnectAfterMs = e?.reconnectAfterMs ?? ((e) => Cu[e - 1] || wu)));
      let n,
        r,
        i = e?.vsn ?? kl;
      switch (i) {
        case Dl:
          ((n = (e, t) => t(JSON.stringify(e))), (r = (e, t) => t(JSON.parse(e))));
          break;
        case Ol:
          ((n = this.serializer.encode.bind(this.serializer)),
            (r = this.serializer.decode.bind(this.serializer)));
          break;
        default:
          throw Error(`Unsupported serializer version: ${t.vsn}`);
      }
      if (
        ((t.vsn = i),
        (t.encode = e?.encode ?? n),
        (t.decode = e?.decode ?? r),
        (t.beforeReconnect = this._reconnectAuth.bind(this)),
        (e?.logLevel || e?.log_level) &&
          ((this.logLevel = e.logLevel || e.log_level),
          (t.params = Object.assign(Object.assign({}, t.params), { log_level: this.logLevel }))),
        this.worker)
      ) {
        if (typeof window < `u` && !window.Worker) throw Error(`Web Worker is not supported`);
        ((this.workerUrl = e?.workerUrl), (t.autoSendHeartbeat = !this.worker));
      }
      return t;
    }
    async _reconnectAuth() {
      (await this._waitForAuthIfNeeded(), this.isConnected() || this.connect());
    }
  },
  ku = class extends Error {
    constructor(e, t) {
      (super(e),
        (this.name = `IcebergError`),
        (this.status = t.status),
        (this.icebergType = t.icebergType),
        (this.icebergCode = t.icebergCode),
        (this.details = t.details),
        (this.isCommitStateUnknown =
          t.icebergType === `CommitStateUnknownException` ||
          ([500, 502, 504].includes(t.status) && t.icebergType?.includes(`CommitState`) === !0)));
    }
    isNotFound() {
      return this.status === 404;
    }
    isConflict() {
      return this.status === 409;
    }
    isAuthenticationTimeout() {
      return this.status === 419;
    }
  };
function Au(e, t, n) {
  let r = new URL(t, e);
  if (n) for (let [e, t] of Object.entries(n)) t !== void 0 && r.searchParams.set(e, t);
  return r.toString();
}
async function ju(e) {
  return !e || e.type === `none`
    ? {}
    : e.type === `bearer`
      ? { Authorization: `Bearer ${e.token}` }
      : e.type === `header`
        ? { [e.name]: e.value }
        : e.type === `custom`
          ? await e.getHeaders()
          : {};
}
function Mu(e) {
  let t = e.fetchImpl ?? globalThis.fetch;
  return {
    async request({ method: n, path: r, query: i, body: a, headers: o }) {
      let s = Au(e.baseUrl, r, i),
        c = await ju(e.auth),
        l = await t(s, {
          method: n,
          headers: { ...(a ? { "Content-Type": `application/json` } : {}), ...c, ...o },
          body: a ? JSON.stringify(a) : void 0,
        }),
        u = await l.text(),
        d = (l.headers.get(`content-type`) || ``).includes(`application/json`),
        f = d && u ? JSON.parse(u) : u;
      if (!l.ok) {
        let e = d ? f : void 0,
          t = e?.error;
        throw new ku(t?.message ?? `Request failed with status ${l.status}`, {
          status: l.status,
          icebergType: t?.type,
          icebergCode: t?.code,
          details: e,
        });
      }
      return { status: l.status, headers: l.headers, data: f };
    },
  };
}
function Nu(e) {
  return e.join(``);
}
var Pu = class {
  constructor(e, t = ``) {
    ((this.client = e), (this.prefix = t));
  }
  async listNamespaces(e) {
    let t = e ? { parent: Nu(e.namespace) } : void 0;
    return (
      await this.client.request({ method: `GET`, path: `${this.prefix}/namespaces`, query: t })
    ).data.namespaces.map((e) => ({ namespace: e }));
  }
  async createNamespace(e, t) {
    let n = { namespace: e.namespace, properties: t?.properties };
    return (
      await this.client.request({ method: `POST`, path: `${this.prefix}/namespaces`, body: n })
    ).data;
  }
  async dropNamespace(e) {
    await this.client.request({
      method: `DELETE`,
      path: `${this.prefix}/namespaces/${Nu(e.namespace)}`,
    });
  }
  async loadNamespaceMetadata(e) {
    return {
      properties: (
        await this.client.request({
          method: `GET`,
          path: `${this.prefix}/namespaces/${Nu(e.namespace)}`,
        })
      ).data.properties,
    };
  }
  async namespaceExists(e) {
    try {
      return (
        await this.client.request({
          method: `HEAD`,
          path: `${this.prefix}/namespaces/${Nu(e.namespace)}`,
        }),
        !0
      );
    } catch (e) {
      if (e instanceof ku && e.status === 404) return !1;
      throw e;
    }
  }
  async createNamespaceIfNotExists(e, t) {
    try {
      return await this.createNamespace(e, t);
    } catch (e) {
      if (e instanceof ku && e.status === 409) return;
      throw e;
    }
  }
};
function Fu(e) {
  return e.join(``);
}
var Iu = class {
    constructor(e, t = ``, n) {
      ((this.client = e), (this.prefix = t), (this.accessDelegation = n));
    }
    async listTables(e) {
      return (
        await this.client.request({
          method: `GET`,
          path: `${this.prefix}/namespaces/${Fu(e.namespace)}/tables`,
        })
      ).data.identifiers;
    }
    async createTable(e, t) {
      let n = {};
      return (
        this.accessDelegation && (n[`X-Iceberg-Access-Delegation`] = this.accessDelegation),
        (
          await this.client.request({
            method: `POST`,
            path: `${this.prefix}/namespaces/${Fu(e.namespace)}/tables`,
            body: t,
            headers: n,
          })
        ).data.metadata
      );
    }
    async updateTable(e, t) {
      let n = await this.client.request({
        method: `POST`,
        path: `${this.prefix}/namespaces/${Fu(e.namespace)}/tables/${e.name}`,
        body: t,
      });
      return { "metadata-location": n.data[`metadata-location`], metadata: n.data.metadata };
    }
    async dropTable(e, t) {
      await this.client.request({
        method: `DELETE`,
        path: `${this.prefix}/namespaces/${Fu(e.namespace)}/tables/${e.name}`,
        query: { purgeRequested: String(t?.purge ?? !1) },
      });
    }
    async loadTable(e) {
      let t = {};
      return (
        this.accessDelegation && (t[`X-Iceberg-Access-Delegation`] = this.accessDelegation),
        (
          await this.client.request({
            method: `GET`,
            path: `${this.prefix}/namespaces/${Fu(e.namespace)}/tables/${e.name}`,
            headers: t,
          })
        ).data.metadata
      );
    }
    async tableExists(e) {
      let t = {};
      this.accessDelegation && (t[`X-Iceberg-Access-Delegation`] = this.accessDelegation);
      try {
        return (
          await this.client.request({
            method: `HEAD`,
            path: `${this.prefix}/namespaces/${Fu(e.namespace)}/tables/${e.name}`,
            headers: t,
          }),
          !0
        );
      } catch (e) {
        if (e instanceof ku && e.status === 404) return !1;
        throw e;
      }
    }
    async createTableIfNotExists(e, t) {
      try {
        return await this.createTable(e, t);
      } catch (n) {
        if (n instanceof ku && n.status === 409)
          return await this.loadTable({ namespace: e.namespace, name: t.name });
        throw n;
      }
    }
  },
  Lu = class {
    constructor(e) {
      let t = `v1`;
      e.catalogName && (t += `/${e.catalogName}`);
      let n = e.baseUrl.endsWith(`/`) ? e.baseUrl : `${e.baseUrl}/`;
      ((this.client = Mu({ baseUrl: n, auth: e.auth, fetchImpl: e.fetch })),
        (this.accessDelegation = e.accessDelegation?.join(`,`)),
        (this.namespaceOps = new Pu(this.client, t)),
        (this.tableOps = new Iu(this.client, t, this.accessDelegation)));
    }
    async listNamespaces(e) {
      return this.namespaceOps.listNamespaces(e);
    }
    async createNamespace(e, t) {
      return this.namespaceOps.createNamespace(e, t);
    }
    async dropNamespace(e) {
      await this.namespaceOps.dropNamespace(e);
    }
    async loadNamespaceMetadata(e) {
      return this.namespaceOps.loadNamespaceMetadata(e);
    }
    async listTables(e) {
      return this.tableOps.listTables(e);
    }
    async createTable(e, t) {
      return this.tableOps.createTable(e, t);
    }
    async updateTable(e, t) {
      return this.tableOps.updateTable(e, t);
    }
    async dropTable(e, t) {
      await this.tableOps.dropTable(e, t);
    }
    async loadTable(e) {
      return this.tableOps.loadTable(e);
    }
    async namespaceExists(e) {
      return this.namespaceOps.namespaceExists(e);
    }
    async tableExists(e) {
      return this.tableOps.tableExists(e);
    }
    async createNamespaceIfNotExists(e, t) {
      return this.namespaceOps.createNamespaceIfNotExists(e, t);
    }
    async createTableIfNotExists(e, t) {
      return this.tableOps.createTableIfNotExists(e, t);
    }
  };
function Ru(e) {
  "@babel/helpers - typeof";
  return (
    (Ru =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    Ru(e)
  );
}
function zu(e, t) {
  if (Ru(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (Ru(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Bu(e) {
  var t = zu(e, `string`);
  return Ru(t) == `symbol` ? t : t + ``;
}
function Vu(e, t, n) {
  return (
    (t = Bu(t)) in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function Hu(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function J(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Hu(Object(n), !0).forEach(function (t) {
          Vu(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Hu(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
var Uu = class extends Error {
  constructor(e, t = `storage`, n, r) {
    (super(e),
      (this.__isStorageError = !0),
      (this.namespace = t),
      (this.name = t === `vectors` ? `StorageVectorsError` : `StorageError`),
      (this.status = n),
      (this.statusCode = r));
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      statusCode: this.statusCode,
    };
  }
};
function Wu(e) {
  return typeof e == `object` && !!e && `__isStorageError` in e;
}
var Gu = class extends Uu {
    constructor(e, t, n, r = `storage`) {
      (super(e, r, t, n),
        (this.name = r === `vectors` ? `StorageVectorsApiError` : `StorageApiError`),
        (this.status = t),
        (this.statusCode = n));
    }
    toJSON() {
      return J({}, super.toJSON());
    }
  },
  Ku = class extends Uu {
    constructor(e, t, n = `storage`) {
      (super(e, n),
        (this.name = n === `vectors` ? `StorageVectorsUnknownError` : `StorageUnknownError`),
        (this.originalError = t));
    }
  };
function qu(e, t, n) {
  let r = J({}, e),
    i = t.toLowerCase();
  for (let e of Object.keys(r)) e.toLowerCase() === i && delete r[e];
  return ((r[i] = n), r);
}
function Y(e) {
  let t = {};
  for (let [n, r] of Object.entries(e)) t[n.toLowerCase()] = r;
  return t;
}
var Ju = (e) => (e ? (...t) => e(...t) : (...e) => fetch(...e)),
  Yu = (e) => {
    if (typeof e != `object` || !e) return !1;
    let t = Object.getPrototypeOf(e);
    return (
      (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) &&
      !(Symbol.toStringTag in e) &&
      !(Symbol.iterator in e)
    );
  },
  Xu = (e) => {
    if (Array.isArray(e)) return e.map((e) => Xu(e));
    if (typeof e == `function` || e !== Object(e)) return e;
    let t = {};
    return (
      Object.entries(e).forEach(([e, n]) => {
        let r = e.replace(/([-_][a-z])/gi, (e) => e.toUpperCase().replace(/[-_]/g, ``));
        t[r] = Xu(n);
      }),
      t
    );
  },
  Zu = (e) =>
    !e ||
    typeof e != `string` ||
    e.length === 0 ||
    e.length > 100 ||
    e.trim() !== e ||
    e.includes(`/`) ||
    e.includes(`\\`)
      ? !1
      : /^[\w!.\*'() &$@=;:+,?-]+$/.test(e),
  Qu = (e) => {
    if (typeof e == `object` && e) {
      let t = e;
      if (typeof t.msg == `string`) return t.msg;
      if (typeof t.message == `string`) return t.message;
      if (typeof t.error_description == `string`) return t.error_description;
      if (typeof t.error == `string`) return t.error;
      if (typeof t.error == `object` && t.error !== null) {
        let e = t.error;
        if (typeof e.message == `string`) return e.message;
      }
    }
    return JSON.stringify(e);
  },
  $u = async (e, t, n, r) => {
    if (typeof e == `object` && e && `json` in e && typeof e.json == `function`) {
      let n = e,
        i = parseInt(String(n.status), 10);
      (Number.isFinite(i) || (i = 500),
        n
          .json()
          .then((e) => {
            let n = e?.statusCode || e?.code || i + ``;
            t(new Gu(Qu(e), i, n, r));
          })
          .catch(() => {
            let e = i + ``;
            t(new Gu(n.statusText || `HTTP ${i} error`, i, e, r));
          }));
    } else t(new Ku(Qu(e), e, r));
  },
  ed = (e, t, n, r) => {
    let i = { method: e, headers: t?.headers || {} };
    if (e === `GET` || e === `HEAD` || !r) return J(J({}, i), n);
    if (Yu(r)) {
      let e = t?.headers || {},
        n;
      for (let [t, r] of Object.entries(e)) t.toLowerCase() === `content-type` && (n = r);
      ((i.headers = qu(e, `Content-Type`, n ?? `application/json`)), (i.body = JSON.stringify(r)));
    } else i.body = r;
    return (t?.duplex && (i.duplex = t.duplex), J(J({}, i), n));
  };
async function td(e, t, n, r, i, a, o) {
  return new Promise((s, c) => {
    e(n, ed(t, r, i, a))
      .then((e) => {
        if (!e.ok) throw e;
        if (r?.noResolveJson) return e;
        if (o === `vectors`) {
          let t = e.headers.get(`content-type`);
          if (
            e.headers.get(`content-length`) === `0` ||
            e.status === 204 ||
            !t ||
            !t.includes(`application/json`)
          )
            return {};
        }
        return e.json();
      })
      .then((e) => s(e))
      .catch((e) => $u(e, c, r, o));
  });
}
function nd(e = `storage`) {
  return {
    get: async (t, n, r, i) => td(t, `GET`, n, r, i, void 0, e),
    post: async (t, n, r, i, a) => td(t, `POST`, n, i, a, r, e),
    put: async (t, n, r, i, a) => td(t, `PUT`, n, i, a, r, e),
    head: async (t, n, r, i) =>
      td(t, `HEAD`, n, J(J({}, r), {}, { noResolveJson: !0 }), i, void 0, e),
    remove: async (t, n, r, i, a) => td(t, `DELETE`, n, i, a, r, e),
  };
}
var { get: rd, post: id, put: ad, head: od, remove: sd } = nd(`storage`),
  cd = nd(`vectors`),
  ld = class {
    constructor(e, t = {}, n, r = `storage`) {
      ((this.shouldThrowOnError = !1),
        (this.url = e),
        (this.headers = Y(t)),
        (this.fetch = Ju(n)),
        (this.namespace = r));
    }
    throwOnError() {
      return ((this.shouldThrowOnError = !0), this);
    }
    setHeader(e, t) {
      return ((this.headers = qu(this.headers, e, t)), this);
    }
    async handleOperation(e) {
      var t = this;
      try {
        return { data: await e(), error: null };
      } catch (e) {
        if (t.shouldThrowOnError) throw e;
        if (Wu(e)) return { data: null, error: e };
        throw e;
      }
    }
  },
  ud = Symbol.toStringTag,
  dd = class {
    constructor(e, t) {
      ((this.downloadFn = e),
        (this.shouldThrowOnError = t),
        (this[ud] = `StreamDownloadBuilder`),
        (this.promise = null));
    }
    then(e, t) {
      return this.getPromise().then(e, t);
    }
    catch(e) {
      return this.getPromise().catch(e);
    }
    finally(e) {
      return this.getPromise().finally(e);
    }
    getPromise() {
      return ((this.promise ||= this.execute()), this.promise);
    }
    async execute() {
      var e = this;
      try {
        return { data: (await e.downloadFn()).body, error: null };
      } catch (t) {
        if (e.shouldThrowOnError) throw t;
        if (Wu(t)) return { data: null, error: t };
        throw t;
      }
    }
  },
  fd = Symbol.toStringTag,
  pd = class {
    constructor(e, t) {
      ((this.downloadFn = e),
        (this.shouldThrowOnError = t),
        (this[fd] = `BlobDownloadBuilder`),
        (this.promise = null));
    }
    asStream() {
      return new dd(this.downloadFn, this.shouldThrowOnError);
    }
    then(e, t) {
      return this.getPromise().then(e, t);
    }
    catch(e) {
      return this.getPromise().catch(e);
    }
    finally(e) {
      return this.getPromise().finally(e);
    }
    getPromise() {
      return ((this.promise ||= this.execute()), this.promise);
    }
    async execute() {
      var e = this;
      try {
        return { data: await (await e.downloadFn()).blob(), error: null };
      } catch (t) {
        if (e.shouldThrowOnError) throw t;
        if (Wu(t)) return { data: null, error: t };
        throw t;
      }
    }
  },
  md = { limit: 100, offset: 0, sortBy: { column: `name`, order: `asc` } },
  hd = { cacheControl: `3600`, contentType: `text/plain;charset=UTF-8`, upsert: !1 },
  gd = class extends ld {
    constructor(e, t = {}, n, r) {
      (super(e, t, r, `storage`), (this.bucketId = n));
    }
    async uploadOrUpdate(e, t, n, r) {
      var i = this;
      return i.handleOperation(async () => {
        let a,
          o = J(J({}, hd), r),
          s = J(J({}, i.headers), e === `POST` && { "x-upsert": String(o.upsert) }),
          c = o.metadata;
        if (
          (typeof Blob < `u` && n instanceof Blob
            ? ((a = new FormData()),
              a.append(`cacheControl`, o.cacheControl),
              c && a.append(`metadata`, i.encodeMetadata(c)),
              a.append(``, n))
            : typeof FormData < `u` && n instanceof FormData
              ? ((a = n),
                a.has(`cacheControl`) || a.append(`cacheControl`, o.cacheControl),
                c && !a.has(`metadata`) && a.append(`metadata`, i.encodeMetadata(c)))
              : ((a = n),
                (s[`cache-control`] = `max-age=${o.cacheControl}`),
                (s[`content-type`] = o.contentType),
                c && (s[`x-metadata`] = i.toBase64(i.encodeMetadata(c))),
                ((typeof ReadableStream < `u` && a instanceof ReadableStream) ||
                  (a && typeof a == `object` && `pipe` in a && typeof a.pipe == `function`)) &&
                  !o.duplex &&
                  (o.duplex = `half`)),
          r?.headers)
        )
          for (let [e, t] of Object.entries(r.headers)) s = qu(s, e, t);
        let l = i._removeEmptyFolders(t),
          u = i._getFinalPath(l),
          d = await (e == `PUT` ? ad : id)(
            i.fetch,
            `${i.url}/object/${u}`,
            a,
            J({ headers: s }, o?.duplex ? { duplex: o.duplex } : {}),
          );
        return { path: l, id: d.Id, fullPath: d.Key };
      });
    }
    async upload(e, t, n) {
      return this.uploadOrUpdate(`POST`, e, t, n);
    }
    async uploadToSignedUrl(e, t, n, r) {
      var i = this;
      let a = i._removeEmptyFolders(e),
        o = i._getFinalPath(a),
        s = new URL(i.url + `/object/upload/sign/${o}`);
      return (
        s.searchParams.set(`token`, t),
        i.handleOperation(async () => {
          let e,
            t = J(J({}, hd), r),
            o = J(J({}, i.headers), { "x-upsert": String(t.upsert) }),
            c = t.metadata;
          if (
            (typeof Blob < `u` && n instanceof Blob
              ? ((e = new FormData()),
                e.append(`cacheControl`, t.cacheControl),
                c && e.append(`metadata`, i.encodeMetadata(c)),
                e.append(``, n))
              : typeof FormData < `u` && n instanceof FormData
                ? ((e = n),
                  e.has(`cacheControl`) || e.append(`cacheControl`, t.cacheControl),
                  c && !e.has(`metadata`) && e.append(`metadata`, i.encodeMetadata(c)))
                : ((e = n),
                  (o[`cache-control`] = `max-age=${t.cacheControl}`),
                  (o[`content-type`] = t.contentType),
                  c && (o[`x-metadata`] = i.toBase64(i.encodeMetadata(c))),
                  ((typeof ReadableStream < `u` && e instanceof ReadableStream) ||
                    (e && typeof e == `object` && `pipe` in e && typeof e.pipe == `function`)) &&
                    !t.duplex &&
                    (t.duplex = `half`)),
            r?.headers)
          )
            for (let [e, t] of Object.entries(r.headers)) o = qu(o, e, t);
          return {
            path: a,
            fullPath: (
              await ad(
                i.fetch,
                s.toString(),
                e,
                J({ headers: o }, t?.duplex ? { duplex: t.duplex } : {}),
              )
            ).Key,
          };
        })
      );
    }
    async createSignedUploadUrl(e, t) {
      var n = this;
      return n.handleOperation(async () => {
        let r = n._getFinalPath(e),
          i = J({}, n.headers);
        t?.upsert && (i[`x-upsert`] = `true`);
        let a = await id(n.fetch, `${n.url}/object/upload/sign/${r}`, {}, { headers: i }),
          o = new URL(n.url + a.url),
          s = o.searchParams.get(`token`);
        if (!s) throw new Uu(`No token returned by API`);
        return { signedUrl: o.toString(), path: e, token: s };
      });
    }
    async update(e, t, n) {
      return this.uploadOrUpdate(`PUT`, e, t, n);
    }
    async move(e, t, n) {
      var r = this;
      return r.handleOperation(
        async () =>
          await id(
            r.fetch,
            `${r.url}/object/move`,
            {
              bucketId: r.bucketId,
              sourceKey: e,
              destinationKey: t,
              destinationBucket: n?.destinationBucket,
            },
            { headers: r.headers },
          ),
      );
    }
    async copy(e, t, n) {
      var r = this;
      return r.handleOperation(async () => ({
        path: (
          await id(
            r.fetch,
            `${r.url}/object/copy`,
            {
              bucketId: r.bucketId,
              sourceKey: e,
              destinationKey: t,
              destinationBucket: n?.destinationBucket,
            },
            { headers: r.headers },
          )
        ).Key,
      }));
    }
    async createSignedUrl(e, t, n) {
      var r = this;
      return r.handleOperation(async () => {
        let i = r._getFinalPath(e),
          a =
            typeof n?.transform == `object` &&
            n.transform !== null &&
            Object.keys(n.transform).length > 0,
          o = await id(
            r.fetch,
            `${r.url}/object/sign/${i}`,
            J({ expiresIn: t }, a ? { transform: n.transform } : {}),
            { headers: r.headers },
          ),
          s = new URLSearchParams();
        (n?.download && s.set(`download`, n.download === !0 ? `` : n.download),
          n?.cacheNonce != null && s.set(`cacheNonce`, String(n.cacheNonce)));
        let c = s.toString();
        return { signedUrl: encodeURI(`${r.url}${o.signedURL}${c ? `&${c}` : ``}`) };
      });
    }
    async createSignedUrls(e, t, n) {
      var r = this;
      return r.handleOperation(async () => {
        let i = await id(
            r.fetch,
            `${r.url}/object/sign/${r.bucketId}`,
            { expiresIn: t, paths: e },
            { headers: r.headers },
          ),
          a = new URLSearchParams();
        (n?.download && a.set(`download`, n.download === !0 ? `` : n.download),
          n?.cacheNonce != null && a.set(`cacheNonce`, String(n.cacheNonce)));
        let o = a.toString();
        return i.map((e) =>
          J(
            J({}, e),
            {},
            {
              signedUrl: e.signedURL
                ? encodeURI(`${r.url}${e.signedURL}${o ? `&${o}` : ``}`)
                : null,
            },
          ),
        );
      });
    }
    download(e, t, n) {
      let r =
          typeof t?.transform == `object` &&
          t.transform !== null &&
          Object.keys(t.transform).length > 0
            ? `render/image/authenticated`
            : `object`,
        i = new URLSearchParams();
      (t?.transform && this.applyTransformOptsToQuery(i, t.transform),
        t?.cacheNonce != null && i.set(`cacheNonce`, String(t.cacheNonce)));
      let a = i.toString(),
        o = this._getFinalPath(e);
      return new pd(
        () =>
          rd(
            this.fetch,
            `${this.url}/${r}/${o}${a ? `?${a}` : ``}`,
            { headers: this.headers, noResolveJson: !0 },
            n,
          ),
        this.shouldThrowOnError,
      );
    }
    async info(e) {
      var t = this;
      let n = t._getFinalPath(e);
      return t.handleOperation(async () =>
        Xu(await rd(t.fetch, `${t.url}/object/info/${n}`, { headers: t.headers })),
      );
    }
    async exists(e) {
      var t = this;
      let n = t._getFinalPath(e);
      try {
        return (
          await od(t.fetch, `${t.url}/object/${n}`, { headers: t.headers }),
          { data: !0, error: null }
        );
      } catch (e) {
        if (t.shouldThrowOnError) throw e;
        if (Wu(e)) {
          let t = e instanceof Gu ? e.status : e instanceof Ku ? e.originalError?.status : void 0;
          if (t !== void 0 && [400, 404].includes(t)) return { data: !1, error: e };
        }
        throw e;
      }
    }
    getPublicUrl(e, t) {
      let n = this._getFinalPath(e),
        r = new URLSearchParams();
      (t?.download && r.set(`download`, t.download === !0 ? `` : t.download),
        t?.transform && this.applyTransformOptsToQuery(r, t.transform),
        t?.cacheNonce != null && r.set(`cacheNonce`, String(t.cacheNonce)));
      let i = r.toString(),
        a =
          typeof t?.transform == `object` &&
          t.transform !== null &&
          Object.keys(t.transform).length > 0
            ? `render/image`
            : `object`;
      return {
        data: { publicUrl: encodeURI(`${this.url}/${a}/public/${n}`) + (i ? `?${i}` : ``) },
      };
    }
    async remove(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await sd(
            t.fetch,
            `${t.url}/object/${t.bucketId}`,
            { prefixes: e },
            { headers: t.headers },
          ),
      );
    }
    async list(e, t, n) {
      var r = this;
      return r.handleOperation(async () => {
        let i = J(J(J({}, md), t), {}, { prefix: e || `` });
        return await id(
          r.fetch,
          `${r.url}/object/list/${r.bucketId}`,
          i,
          { headers: r.headers },
          n,
        );
      });
    }
    async listV2(e, t) {
      var n = this;
      return n.handleOperation(async () => {
        let r = J({}, e);
        return await id(
          n.fetch,
          `${n.url}/object/list-v2/${n.bucketId}`,
          r,
          { headers: n.headers },
          t,
        );
      });
    }
    encodeMetadata(e) {
      return JSON.stringify(e);
    }
    toBase64(e) {
      return typeof Buffer < `u` ? Buffer.from(e).toString(`base64`) : btoa(e);
    }
    _getFinalPath(e) {
      return `${this.bucketId}/${e.replace(/^\/+/, ``)}`;
    }
    _removeEmptyFolders(e) {
      return e.replace(/^\/|\/$/g, ``).replace(/\/+/g, `/`);
    }
    applyTransformOptsToQuery(e, t) {
      return (
        t.width && e.set(`width`, t.width.toString()),
        t.height && e.set(`height`, t.height.toString()),
        t.resize && e.set(`resize`, t.resize),
        t.format && e.set(`format`, t.format),
        t.quality && e.set(`quality`, t.quality.toString()),
        e
      );
    }
  },
  _d = { "X-Client-Info": `storage-js/2.108.1` },
  vd = class extends ld {
    constructor(e, t = {}, n, r) {
      let i = new URL(e);
      r?.useNewHostname &&
        /supabase\.(co|in|red)$/.test(i.hostname) &&
        !i.hostname.includes(`storage.supabase.`) &&
        (i.hostname = i.hostname.replace(`supabase.`, `storage.supabase.`));
      let a = i.href.replace(/\/$/, ``),
        o = J(J({}, _d), t);
      super(a, o, n, `storage`);
    }
    async listBuckets(e) {
      var t = this;
      return t.handleOperation(async () => {
        let n = t.listBucketOptionsToQueryString(e);
        return await rd(t.fetch, `${t.url}/bucket${n}`, { headers: t.headers });
      });
    }
    async getBucket(e) {
      var t = this;
      return t.handleOperation(
        async () => await rd(t.fetch, `${t.url}/bucket/${e}`, { headers: t.headers }),
      );
    }
    async createBucket(e, t = { public: !1 }) {
      var n = this;
      return n.handleOperation(
        async () =>
          await id(
            n.fetch,
            `${n.url}/bucket`,
            {
              id: e,
              name: e,
              type: t.type,
              public: t.public,
              file_size_limit: t.fileSizeLimit,
              allowed_mime_types: t.allowedMimeTypes,
            },
            { headers: n.headers },
          ),
      );
    }
    async updateBucket(e, t) {
      var n = this;
      return n.handleOperation(
        async () =>
          await ad(
            n.fetch,
            `${n.url}/bucket/${e}`,
            {
              id: e,
              name: e,
              public: t.public,
              file_size_limit: t.fileSizeLimit,
              allowed_mime_types: t.allowedMimeTypes,
            },
            { headers: n.headers },
          ),
      );
    }
    async emptyBucket(e) {
      var t = this;
      return t.handleOperation(
        async () => await id(t.fetch, `${t.url}/bucket/${e}/empty`, {}, { headers: t.headers }),
      );
    }
    async deleteBucket(e) {
      var t = this;
      return t.handleOperation(
        async () => await sd(t.fetch, `${t.url}/bucket/${e}`, {}, { headers: t.headers }),
      );
    }
    listBucketOptionsToQueryString(e) {
      let t = {};
      return (
        e &&
          (`limit` in e && (t.limit = String(e.limit)),
          `offset` in e && (t.offset = String(e.offset)),
          e.search && (t.search = e.search),
          e.sortColumn && (t.sortColumn = e.sortColumn),
          e.sortOrder && (t.sortOrder = e.sortOrder)),
        Object.keys(t).length > 0 ? `?` + new URLSearchParams(t).toString() : ``
      );
    }
  },
  yd = class extends ld {
    constructor(e, t = {}, n) {
      let r = e.replace(/\/$/, ``),
        i = J(J({}, _d), t);
      super(r, i, n, `storage`);
    }
    async createBucket(e) {
      var t = this;
      return t.handleOperation(
        async () => await id(t.fetch, `${t.url}/bucket`, { name: e }, { headers: t.headers }),
      );
    }
    async listBuckets(e) {
      var t = this;
      return t.handleOperation(async () => {
        let n = new URLSearchParams();
        (e?.limit !== void 0 && n.set(`limit`, e.limit.toString()),
          e?.offset !== void 0 && n.set(`offset`, e.offset.toString()),
          e?.sortColumn && n.set(`sortColumn`, e.sortColumn),
          e?.sortOrder && n.set(`sortOrder`, e.sortOrder),
          e?.search && n.set(`search`, e.search));
        let r = n.toString(),
          i = r ? `${t.url}/bucket?${r}` : `${t.url}/bucket`;
        return await rd(t.fetch, i, { headers: t.headers });
      });
    }
    async deleteBucket(e) {
      var t = this;
      return t.handleOperation(
        async () => await sd(t.fetch, `${t.url}/bucket/${e}`, {}, { headers: t.headers }),
      );
    }
    from(e) {
      var t = this;
      if (!Zu(e))
        throw new Uu(
          `Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.`,
        );
      let n = new Lu({
          baseUrl: this.url,
          catalogName: e,
          auth: { type: `custom`, getHeaders: async () => t.headers },
          fetch: this.fetch,
        }),
        r = this.shouldThrowOnError;
      return new Proxy(n, {
        get(e, t) {
          let n = e[t];
          return typeof n == `function`
            ? async (...t) => {
                try {
                  return { data: await n.apply(e, t), error: null };
                } catch (e) {
                  if (r) throw e;
                  return { data: null, error: e };
                }
              }
            : n;
        },
      });
    }
  },
  bd = class extends ld {
    constructor(e, t = {}, n) {
      let r = e.replace(/\/$/, ``),
        i = J(J({}, _d), {}, { "Content-Type": `application/json` }, t);
      super(r, i, n, `vectors`);
    }
    async createIndex(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          (await cd.post(t.fetch, `${t.url}/CreateIndex`, e, { headers: t.headers })) || {},
      );
    }
    async getIndex(e, t) {
      var n = this;
      return n.handleOperation(
        async () =>
          await cd.post(
            n.fetch,
            `${n.url}/GetIndex`,
            { vectorBucketName: e, indexName: t },
            { headers: n.headers },
          ),
      );
    }
    async listIndexes(e) {
      var t = this;
      return t.handleOperation(
        async () => await cd.post(t.fetch, `${t.url}/ListIndexes`, e, { headers: t.headers }),
      );
    }
    async deleteIndex(e, t) {
      var n = this;
      return n.handleOperation(
        async () =>
          (await cd.post(
            n.fetch,
            `${n.url}/DeleteIndex`,
            { vectorBucketName: e, indexName: t },
            { headers: n.headers },
          )) || {},
      );
    }
  },
  xd = class extends ld {
    constructor(e, t = {}, n) {
      let r = e.replace(/\/$/, ``),
        i = J(J({}, _d), {}, { "Content-Type": `application/json` }, t);
      super(r, i, n, `vectors`);
    }
    async putVectors(e) {
      var t = this;
      if (e.vectors.length < 1 || e.vectors.length > 500)
        throw Error(`Vector batch size must be between 1 and 500 items`);
      return t.handleOperation(
        async () =>
          (await cd.post(t.fetch, `${t.url}/PutVectors`, e, { headers: t.headers })) || {},
      );
    }
    async getVectors(e) {
      var t = this;
      return t.handleOperation(
        async () => await cd.post(t.fetch, `${t.url}/GetVectors`, e, { headers: t.headers }),
      );
    }
    async listVectors(e) {
      var t = this;
      if (e.segmentCount !== void 0) {
        if (e.segmentCount < 1 || e.segmentCount > 16)
          throw Error(`segmentCount must be between 1 and 16`);
        if (e.segmentIndex !== void 0 && (e.segmentIndex < 0 || e.segmentIndex >= e.segmentCount))
          throw Error(`segmentIndex must be between 0 and ${e.segmentCount - 1}`);
      }
      return t.handleOperation(
        async () => await cd.post(t.fetch, `${t.url}/ListVectors`, e, { headers: t.headers }),
      );
    }
    async queryVectors(e) {
      var t = this;
      return t.handleOperation(
        async () => await cd.post(t.fetch, `${t.url}/QueryVectors`, e, { headers: t.headers }),
      );
    }
    async deleteVectors(e) {
      var t = this;
      if (e.keys.length < 1 || e.keys.length > 500)
        throw Error(`Keys batch size must be between 1 and 500 items`);
      return t.handleOperation(
        async () =>
          (await cd.post(t.fetch, `${t.url}/DeleteVectors`, e, { headers: t.headers })) || {},
      );
    }
  },
  Sd = class extends ld {
    constructor(e, t = {}, n) {
      let r = e.replace(/\/$/, ``),
        i = J(J({}, _d), {}, { "Content-Type": `application/json` }, t);
      super(r, i, n, `vectors`);
    }
    async createBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          (await cd.post(
            t.fetch,
            `${t.url}/CreateVectorBucket`,
            { vectorBucketName: e },
            { headers: t.headers },
          )) || {},
      );
    }
    async getBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await cd.post(
            t.fetch,
            `${t.url}/GetVectorBucket`,
            { vectorBucketName: e },
            { headers: t.headers },
          ),
      );
    }
    async listBuckets(e = {}) {
      var t = this;
      return t.handleOperation(
        async () => await cd.post(t.fetch, `${t.url}/ListVectorBuckets`, e, { headers: t.headers }),
      );
    }
    async deleteBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          (await cd.post(
            t.fetch,
            `${t.url}/DeleteVectorBucket`,
            { vectorBucketName: e },
            { headers: t.headers },
          )) || {},
      );
    }
  },
  X = class extends Sd {
    constructor(e, t = {}) {
      super(e, t.headers || {}, t.fetch);
    }
    from(e) {
      return new Cd(this.url, this.headers, e, this.fetch);
    }
    async createBucket(e) {
      var t = () => super.createBucket,
        n = this;
      return t().call(n, e);
    }
    async getBucket(e) {
      var t = () => super.getBucket,
        n = this;
      return t().call(n, e);
    }
    async listBuckets(e = {}) {
      var t = () => super.listBuckets,
        n = this;
      return t().call(n, e);
    }
    async deleteBucket(e) {
      var t = () => super.deleteBucket,
        n = this;
      return t().call(n, e);
    }
  },
  Cd = class extends bd {
    constructor(e, t, n, r) {
      (super(e, t, r), (this.vectorBucketName = n));
    }
    async createIndex(e) {
      var t = () => super.createIndex,
        n = this;
      return t().call(n, J(J({}, e), {}, { vectorBucketName: n.vectorBucketName }));
    }
    async listIndexes(e = {}) {
      var t = () => super.listIndexes,
        n = this;
      return t().call(n, J(J({}, e), {}, { vectorBucketName: n.vectorBucketName }));
    }
    async getIndex(e) {
      var t = () => super.getIndex,
        n = this;
      return t().call(n, n.vectorBucketName, e);
    }
    async deleteIndex(e) {
      var t = () => super.deleteIndex,
        n = this;
      return t().call(n, n.vectorBucketName, e);
    }
    index(e) {
      return new wd(this.url, this.headers, this.vectorBucketName, e, this.fetch);
    }
  },
  wd = class extends xd {
    constructor(e, t, n, r, i) {
      (super(e, t, i), (this.vectorBucketName = n), (this.indexName = r));
    }
    async putVectors(e) {
      var t = () => super.putVectors,
        n = this;
      return t().call(
        n,
        J(J({}, e), {}, { vectorBucketName: n.vectorBucketName, indexName: n.indexName }),
      );
    }
    async getVectors(e) {
      var t = () => super.getVectors,
        n = this;
      return t().call(
        n,
        J(J({}, e), {}, { vectorBucketName: n.vectorBucketName, indexName: n.indexName }),
      );
    }
    async listVectors(e = {}) {
      var t = () => super.listVectors,
        n = this;
      return t().call(
        n,
        J(J({}, e), {}, { vectorBucketName: n.vectorBucketName, indexName: n.indexName }),
      );
    }
    async queryVectors(e) {
      var t = () => super.queryVectors,
        n = this;
      return t().call(
        n,
        J(J({}, e), {}, { vectorBucketName: n.vectorBucketName, indexName: n.indexName }),
      );
    }
    async deleteVectors(e) {
      var t = () => super.deleteVectors,
        n = this;
      return t().call(
        n,
        J(J({}, e), {}, { vectorBucketName: n.vectorBucketName, indexName: n.indexName }),
      );
    }
  },
  Td = class extends vd {
    constructor(e, t = {}, n, r) {
      super(e, t, n, r);
    }
    from(e) {
      return new gd(this.url, this.headers, e, this.fetch);
    }
    get vectors() {
      return new X(this.url + `/vector`, { headers: this.headers, fetch: this.fetch });
    }
    get analytics() {
      return new yd(this.url + `/iceberg`, this.headers, this.fetch);
    }
  },
  Ed = `2.108.1`,
  Dd = 30 * 1e3,
  Od = 3 * Dd,
  kd = `http://localhost:9999`,
  Ad = `supabase.auth.token`,
  jd = { "X-Client-Info": `gotrue-js/${Ed}` },
  Md = `X-Supabase-Api-Version`,
  Nd = { "2024-01-01": { timestamp: Date.parse(`2024-01-01T00:00:00.0Z`), name: `2024-01-01` } },
  Pd = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,
  Fd = class extends Error {
    constructor(e, t, n) {
      (super(e),
        (this.__isAuthError = !0),
        (this.name = `AuthError`),
        (this.status = t),
        (this.code = n));
    }
    toJSON() {
      return { name: this.name, message: this.message, status: this.status, code: this.code };
    }
  };
function Z(e) {
  return typeof e == `object` && !!e && `__isAuthError` in e;
}
var Id = class extends Fd {
  constructor(e, t, n) {
    (super(e, t, n), (this.name = `AuthApiError`), (this.status = t), (this.code = n));
  }
};
function Ld(e) {
  return Z(e) && e.name === `AuthApiError`;
}
var Rd = class extends Fd {
    constructor(e, t) {
      (super(e), (this.name = `AuthUnknownError`), (this.originalError = t));
    }
  },
  zd = class extends Fd {
    constructor(e, t, n, r) {
      (super(e, n, r), (this.name = t), (this.status = n));
    }
  },
  Bd = class extends zd {
    constructor() {
      super(`Auth session missing!`, `AuthSessionMissingError`, 400, void 0);
    }
  };
function Vd(e) {
  return Z(e) && e.name === `AuthSessionMissingError`;
}
var Hd = class extends zd {
    constructor() {
      super(`Auth session or user missing`, `AuthInvalidTokenResponseError`, 500, void 0);
    }
  },
  Ud = class extends zd {
    constructor(e) {
      super(e, `AuthInvalidCredentialsError`, 400, void 0);
    }
  },
  Wd = class extends zd {
    constructor(e, t = null) {
      (super(e, `AuthImplicitGrantRedirectError`, 500, void 0),
        (this.details = null),
        (this.details = t));
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
    }
  };
function Gd(e) {
  return Z(e) && e.name === `AuthImplicitGrantRedirectError`;
}
var Kd = class extends zd {
    constructor(e, t = null) {
      (super(e, `AuthPKCEGrantCodeExchangeError`, 500, void 0),
        (this.details = null),
        (this.details = t));
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
    }
  },
  qd = class extends zd {
    constructor() {
      super(
        `PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.`,
        `AuthPKCECodeVerifierMissingError`,
        400,
        `pkce_code_verifier_not_found`,
      );
    }
  },
  Jd = class extends zd {
    constructor(e, t) {
      super(e, `AuthRetryableFetchError`, t, void 0);
    }
  };
function Yd(e) {
  return Z(e) && e.name === `AuthRetryableFetchError`;
}
var Xd = class extends zd {
  constructor(
    e = `Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)`,
  ) {
    super(e, `AuthRefreshDiscardedError`, 409, void 0);
  }
};
function Zd(e) {
  return Z(e) && e.name === `AuthRefreshDiscardedError`;
}
var Qd = class extends zd {
    constructor(e, t, n) {
      (super(e, `AuthWeakPasswordError`, t, `weak_password`), (this.reasons = n));
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { reasons: this.reasons });
    }
  },
  $d = class extends zd {
    constructor(e) {
      super(e, `AuthInvalidJwtError`, 400, `invalid_jwt`);
    }
  },
  ef = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`.split(``),
  tf = ` 	
\r=`.split(``),
  nf = (() => {
    let e = Array(128);
    for (let t = 0; t < e.length; t += 1) e[t] = -1;
    for (let t = 0; t < tf.length; t += 1) e[tf[t].charCodeAt(0)] = -2;
    for (let t = 0; t < ef.length; t += 1) e[ef[t].charCodeAt(0)] = t;
    return e;
  })();
function rf(e, t, n) {
  if (e !== null)
    for (t.queue = (t.queue << 8) | e, t.queuedBits += 8; t.queuedBits >= 6; )
      (n(ef[(t.queue >> (t.queuedBits - 6)) & 63]), (t.queuedBits -= 6));
  else if (t.queuedBits > 0)
    for (t.queue <<= 6 - t.queuedBits, t.queuedBits = 6; t.queuedBits >= 6; )
      (n(ef[(t.queue >> (t.queuedBits - 6)) & 63]), (t.queuedBits -= 6));
}
function af(e, t, n) {
  let r = nf[e];
  if (r > -1)
    for (t.queue = (t.queue << 6) | r, t.queuedBits += 6; t.queuedBits >= 8; )
      (n((t.queue >> (t.queuedBits - 8)) & 255), (t.queuedBits -= 8));
  else if (r === -2) return;
  else throw Error(`Invalid Base64-URL character "${String.fromCharCode(e)}"`);
}
function of(e) {
  let t = [],
    n = (e) => {
      t.push(String.fromCodePoint(e));
    },
    r = { utf8seq: 0, codepoint: 0 },
    i = { queue: 0, queuedBits: 0 },
    a = (e) => {
      lf(e, r, n);
    };
  for (let t = 0; t < e.length; t += 1) af(e.charCodeAt(t), i, a);
  return t.join(``);
}
function sf(e, t) {
  if (e <= 127) {
    t(e);
    return;
  } else if (e <= 2047) {
    (t(192 | (e >> 6)), t(128 | (e & 63)));
    return;
  } else if (e <= 65535) {
    (t(224 | (e >> 12)), t(128 | ((e >> 6) & 63)), t(128 | (e & 63)));
    return;
  } else if (e <= 1114111) {
    (t(240 | (e >> 18)), t(128 | ((e >> 12) & 63)), t(128 | ((e >> 6) & 63)), t(128 | (e & 63)));
    return;
  }
  throw Error(`Unrecognized Unicode codepoint: ${e.toString(16)}`);
}
function cf(e, t) {
  for (let n = 0; n < e.length; n += 1) {
    let r = e.charCodeAt(n);
    if (r > 55295 && r <= 56319) {
      let t = ((r - 55296) * 1024) & 65535;
      ((r = (((e.charCodeAt(n + 1) - 56320) & 65535) | t) + 65536), (n += 1));
    }
    sf(r, t);
  }
}
function lf(e, t, n) {
  if (t.utf8seq === 0) {
    if (e <= 127) {
      n(e);
      return;
    }
    for (let n = 1; n < 6; n += 1)
      if (!((e >> (7 - n)) & 1)) {
        t.utf8seq = n;
        break;
      }
    if (t.utf8seq === 2) t.codepoint = e & 31;
    else if (t.utf8seq === 3) t.codepoint = e & 15;
    else if (t.utf8seq === 4) t.codepoint = e & 7;
    else throw Error(`Invalid UTF-8 sequence`);
    --t.utf8seq;
  } else if (t.utf8seq > 0) {
    if (e <= 127) throw Error(`Invalid UTF-8 sequence`);
    ((t.codepoint = (t.codepoint << 6) | (e & 63)), --t.utf8seq, t.utf8seq === 0 && n(t.codepoint));
  }
}
function uf(e) {
  let t = [],
    n = { queue: 0, queuedBits: 0 },
    r = (e) => {
      t.push(e);
    };
  for (let t = 0; t < e.length; t += 1) af(e.charCodeAt(t), n, r);
  return new Uint8Array(t);
}
function df(e) {
  let t = [];
  return (cf(e, (e) => t.push(e)), new Uint8Array(t));
}
function ff(e) {
  let t = [],
    n = { queue: 0, queuedBits: 0 },
    r = (e) => {
      t.push(e);
    };
  return (e.forEach((e) => rf(e, n, r)), rf(null, n, r), t.join(``));
}
function pf(e) {
  return Math.round(Date.now() / 1e3) + e;
}
function mf() {
  return Symbol(`auth-callback`);
}
var hf = () => typeof window < `u` && typeof document < `u`,
  gf = { tested: !1, writable: !1 },
  _f = () => {
    if (!hf()) return !1;
    try {
      if (typeof globalThis.localStorage != `object`) return !1;
    } catch {
      return !1;
    }
    if (gf.tested) return gf.writable;
    let e = `lswt-${Math.random()}${Math.random()}`;
    try {
      (globalThis.localStorage.setItem(e, e),
        globalThis.localStorage.removeItem(e),
        (gf.tested = !0),
        (gf.writable = !0));
    } catch {
      ((gf.tested = !0), (gf.writable = !1));
    }
    return gf.writable;
  };
function vf(e) {
  let t = {},
    n = new URL(e);
  if (n.hash && n.hash[0] === `#`)
    try {
      new URLSearchParams(n.hash.substring(1)).forEach((e, n) => {
        t[n] = e;
      });
    } catch {}
  return (
    n.searchParams.forEach((e, n) => {
      t[n] = e;
    }),
    t
  );
}
var yf = (e) => (e ? (...t) => e(...t) : (...e) => fetch(...e)),
  bf = (e) =>
    typeof e == `object` &&
    !!e &&
    `status` in e &&
    `ok` in e &&
    `json` in e &&
    typeof e.json == `function`,
  xf = async (e, t, n) => {
    await e.setItem(t, JSON.stringify(n));
  },
  Sf = async (e, t) => {
    let n = await e.getItem(t);
    if (!n) return null;
    try {
      return JSON.parse(n);
    } catch {
      return null;
    }
  },
  Q = async (e, t) => {
    await e.removeItem(t);
  },
  Cf = class e {
    constructor() {
      this.promise = new e.promiseConstructor((e, t) => {
        ((this.resolve = e), (this.reject = t));
      });
    }
  };
Cf.promiseConstructor = Promise;
function wf(e) {
  let t = e.split(`.`);
  if (t.length !== 3) throw new $d(`Invalid JWT structure`);
  for (let e = 0; e < t.length; e++)
    if (!Pd.test(t[e])) throw new $d(`JWT not in base64url format`);
  return {
    header: JSON.parse(of(t[0])),
    payload: JSON.parse(of(t[1])),
    signature: uf(t[2]),
    raw: { header: t[0], payload: t[1] },
  };
}
async function Tf(e) {
  return await new Promise((t) => {
    setTimeout(() => t(null), e);
  });
}
function Ef(e, t) {
  return new Promise((n, r) => {
    (async () => {
      for (let i = 0; i < 1 / 0; i++)
        try {
          let r = await e(i);
          if (!t(i, null, r)) {
            n(r);
            return;
          }
        } catch (e) {
          if (!t(i, e)) {
            r(e);
            return;
          }
        }
    })();
  });
}
function Df(e) {
  return (`0` + e.toString(16)).substr(-2);
}
function Of() {
  let e = new Uint32Array(56);
  if (typeof crypto > `u`) {
    let e = ``;
    for (let t = 0; t < 56; t++)
      e += `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~`.charAt(
        Math.floor(Math.random() * 66),
      );
    return e;
  }
  return (crypto.getRandomValues(e), Array.from(e, Df).join(``));
}
async function kf(e) {
  let t = new TextEncoder().encode(e),
    n = await crypto.subtle.digest(`SHA-256`, t),
    r = new Uint8Array(n);
  return Array.from(r)
    .map((e) => String.fromCharCode(e))
    .join(``);
}
async function Af(e) {
  if (!(typeof crypto < `u` && crypto.subtle !== void 0 && typeof TextEncoder < `u`))
    return (
      console.warn(
        `WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256.`,
      ),
      e
    );
  let t = await kf(e);
  return btoa(t).replace(/\+/g, `-`).replace(/\//g, `_`).replace(/=+$/, ``);
}
async function jf(e, t, n = !1) {
  let r = Of(),
    i = r;
  (n && (i += `/recovery`), await xf(e, `${t}-code-verifier`, i));
  let a = await Af(r);
  return [a, r === a ? `plain` : `s256`];
}
var Mf = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
function Nf(e) {
  let t = e.headers.get(Md);
  if (!t || !t.match(Mf)) return null;
  try {
    return new Date(`${t}T00:00:00.0Z`);
  } catch {
    return null;
  }
}
function Pf(e) {
  if (!e) throw Error(`Missing exp claim`);
  if (e <= Math.floor(Date.now() / 1e3)) throw Error(`JWT has expired`);
}
function Ff(e) {
  switch (e) {
    case `RS256`:
      return { name: `RSASSA-PKCS1-v1_5`, hash: { name: `SHA-256` } };
    case `ES256`:
      return { name: `ECDSA`, namedCurve: `P-256`, hash: { name: `SHA-256` } };
    default:
      throw Error(`Invalid alg claim`);
  }
}
var If = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
function Lf(e) {
  if (!If.test(e)) throw Error(`@supabase/auth-js: Expected parameter to be UUID but is not`);
}
function Rf(e) {
  if (!e.passkey)
    throw Error(
      "@supabase/auth-js: the passkey API is experimental and disabled by default. Enable it by passing `auth: { experimental: { passkey: true } }` to createClient (or to the GoTrueClient constructor).",
    );
}
function zf() {
  return new Proxy(
    {},
    {
      get: (e, t) => {
        if (t === `__isUserNotAvailableProxy`) return !0;
        if (typeof t == `symbol`) {
          let e = t.toString();
          if (
            e === `Symbol(Symbol.toPrimitive)` ||
            e === `Symbol(Symbol.toStringTag)` ||
            e === `Symbol(util.inspect.custom)`
          )
            return;
        }
        throw Error(
          `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`,
        );
      },
      set: (e, t) => {
        throw Error(
          `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`,
        );
      },
      deleteProperty: (e, t) => {
        throw Error(
          `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`,
        );
      },
    },
  );
}
function Bf(e, t) {
  return new Proxy(e, {
    get: (e, n, r) => {
      if (n === `__isInsecureUserWarningProxy`) return !0;
      if (typeof n == `symbol`) {
        let t = n.toString();
        if (
          t === `Symbol(Symbol.toPrimitive)` ||
          t === `Symbol(Symbol.toStringTag)` ||
          t === `Symbol(util.inspect.custom)` ||
          t === `Symbol(nodejs.util.inspect.custom)`
        )
          return Reflect.get(e, n, r);
      }
      return (
        !t.value &&
          typeof n == `string` &&
          (console.warn(
            `Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server.`,
          ),
          (t.value = !0)),
        Reflect.get(e, n, r)
      );
    },
  });
}
function Vf(e) {
  return JSON.parse(JSON.stringify(e));
}
var Hf = (e) => {
    if (typeof e == `object` && e) {
      let t = e;
      if (typeof t.msg == `string`) return t.msg;
      if (typeof t.message == `string`) return t.message;
      if (typeof t.error_description == `string`) return t.error_description;
      if (typeof t.error == `string`) return t.error;
    }
    return JSON.stringify(e);
  },
  Uf = [502, 503, 504, 520, 521, 522, 523, 524, 530];
async function Wf(e) {
  if (!bf(e)) throw new Jd(Hf(e), 0);
  if (Uf.includes(e.status)) throw new Jd(Hf(e), e.status);
  let t;
  try {
    t = await e.json();
  } catch (e) {
    throw new Rd(Hf(e), e);
  }
  let n,
    r = Nf(e);
  if (
    (r &&
    r.getTime() >= Nd[`2024-01-01`].timestamp &&
    typeof t == `object` &&
    t &&
    typeof t.code == `string`
      ? (n = t.code)
      : typeof t == `object` && t && typeof t.error_code == `string` && (n = t.error_code),
    !n)
  ) {
    if (
      typeof t == `object` &&
      t &&
      typeof t.weak_password == `object` &&
      t.weak_password &&
      Array.isArray(t.weak_password.reasons) &&
      t.weak_password.reasons.length &&
      t.weak_password.reasons.reduce((e, t) => e && typeof t == `string`, !0)
    )
      throw new Qd(Hf(t), e.status, t.weak_password.reasons);
  } else if (n === `weak_password`) throw new Qd(Hf(t), e.status, t.weak_password?.reasons || []);
  else if (n === `session_not_found`) throw new Bd();
  throw new Id(Hf(t), e.status || 500, n);
}
var Gf = (e, t, n, r) => {
  let i = { method: e, headers: t?.headers || {} };
  return e === `GET`
    ? i
    : ((i.headers = Object.assign(
        { "Content-Type": `application/json;charset=UTF-8` },
        t?.headers,
      )),
      (i.body = JSON.stringify(r)),
      Object.assign(Object.assign({}, i), n));
};
async function $(e, t, n, r) {
  let i = Object.assign({}, r?.headers);
  (i[`X-Supabase-Api-Version`] || (i[Md] = Nd[`2024-01-01`].name),
    r?.jwt && (i.Authorization = `Bearer ${r.jwt}`));
  let a = r?.query ?? {};
  r?.redirectTo && (a.redirect_to = r.redirectTo);
  let o = await Kf(
    e,
    t,
    n + (Object.keys(a).length ? `?` + new URLSearchParams(a).toString() : ``),
    { headers: i, noResolveJson: r?.noResolveJson },
    {},
    r?.body,
  );
  return r?.xform ? r?.xform(o) : { data: Object.assign({}, o), error: null };
}
async function Kf(e, t, n, r, i, a) {
  let o = Gf(t, r, i, a),
    s;
  try {
    s = await e(n, Object.assign({}, o));
  } catch (e) {
    throw (console.error(e), new Jd(Hf(e), 0));
  }
  if ((s.ok || (await Wf(s)), r?.noResolveJson)) return s;
  try {
    return await s.json();
  } catch (e) {
    await Wf(e);
  }
}
function qf(e) {
  let t = null;
  $f(e) && ((t = Object.assign({}, e)), e.expires_at || (t.expires_at = pf(e.expires_in)));
  let n = e.user ?? (typeof e?.id == `string` ? e : null);
  return { data: { session: t, user: n }, error: null };
}
function Jf(e) {
  let t = qf(e);
  return (
    !t.error &&
      e.weak_password &&
      typeof e.weak_password == `object` &&
      Array.isArray(e.weak_password.reasons) &&
      e.weak_password.reasons.length &&
      e.weak_password.message &&
      typeof e.weak_password.message == `string` &&
      e.weak_password.reasons.reduce((e, t) => e && typeof t == `string`, !0) &&
      (t.data.weak_password = e.weak_password),
    t
  );
}
function Yf(e) {
  return { data: { user: e.user ?? e }, error: null };
}
function Xf(e) {
  return { data: e, error: null };
}
function Zf(e) {
  let { action_link: t, email_otp: n, hashed_token: r, redirect_to: i, verification_type: a } = e,
    o = Xc(e, [`action_link`, `email_otp`, `hashed_token`, `redirect_to`, `verification_type`]);
  return {
    data: {
      properties: {
        action_link: t,
        email_otp: n,
        hashed_token: r,
        redirect_to: i,
        verification_type: a,
      },
      user: Object.assign({}, o),
    },
    error: null,
  };
}
function Qf(e) {
  return e;
}
function $f(e) {
  return !!e.access_token && !!e.refresh_token && !!e.expires_in;
}
var ep = [`global`, `local`, `others`],
  tp = class {
    constructor({ url: e = ``, headers: t = {}, fetch: n, experimental: r }) {
      ((this.url = e),
        (this.headers = t),
        (this.fetch = yf(n)),
        (this.experimental = r ?? {}),
        (this.mfa = {
          listFactors: this._listFactors.bind(this),
          deleteFactor: this._deleteFactor.bind(this),
        }),
        (this.oauth = {
          listClients: this._listOAuthClients.bind(this),
          createClient: this._createOAuthClient.bind(this),
          getClient: this._getOAuthClient.bind(this),
          updateClient: this._updateOAuthClient.bind(this),
          deleteClient: this._deleteOAuthClient.bind(this),
          regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this),
        }),
        (this.customProviders = {
          listProviders: this._listCustomProviders.bind(this),
          createProvider: this._createCustomProvider.bind(this),
          getProvider: this._getCustomProvider.bind(this),
          updateProvider: this._updateCustomProvider.bind(this),
          deleteProvider: this._deleteCustomProvider.bind(this),
        }),
        (this.passkey = {
          listPasskeys: this._adminListPasskeys.bind(this),
          deletePasskey: this._adminDeletePasskey.bind(this),
        }));
    }
    async signOut(e, t = ep[0]) {
      if (ep.indexOf(t) < 0)
        throw Error(`@supabase/auth-js: Parameter scope must be one of ${ep.join(`, `)}`);
      try {
        return (
          await $(this.fetch, `POST`, `${this.url}/logout?scope=${t}`, {
            headers: this.headers,
            jwt: e,
            noResolveJson: !0,
          }),
          { data: null, error: null }
        );
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async inviteUserByEmail(e, t = {}) {
      try {
        return await $(this.fetch, `POST`, `${this.url}/invite`, {
          body: { email: e, data: t.data },
          headers: this.headers,
          redirectTo: t.redirectTo,
          xform: Yf,
        });
      } catch (e) {
        if (Z(e)) return { data: { user: null }, error: e };
        throw e;
      }
    }
    async generateLink(e) {
      try {
        let { options: t } = e,
          n = Xc(e, [`options`]),
          r = Object.assign(Object.assign({}, n), t);
        return (
          `newEmail` in n && ((r.new_email = n?.newEmail), delete r.newEmail),
          await $(this.fetch, `POST`, `${this.url}/admin/generate_link`, {
            body: r,
            headers: this.headers,
            xform: Zf,
            redirectTo: t?.redirectTo,
          })
        );
      } catch (e) {
        if (Z(e)) return { data: { properties: null, user: null }, error: e };
        throw e;
      }
    }
    async createUser(e) {
      try {
        return await $(this.fetch, `POST`, `${this.url}/admin/users`, {
          body: e,
          headers: this.headers,
          xform: Yf,
        });
      } catch (e) {
        if (Z(e)) return { data: { user: null }, error: e };
        throw e;
      }
    }
    async listUsers(e) {
      try {
        let t = { nextPage: null, lastPage: 0, total: 0 },
          n = await $(this.fetch, `GET`, `${this.url}/admin/users`, {
            headers: this.headers,
            noResolveJson: !0,
            query: { page: e?.page?.toString() ?? ``, per_page: e?.perPage?.toString() ?? `` },
            xform: Qf,
          });
        if (n.error) throw n.error;
        let r = await n.json(),
          i = n.headers.get(`x-total-count`) ?? 0,
          a = n.headers.get(`link`)?.split(`,`) ?? [];
        return (
          a.length > 0 &&
            (a.forEach((e) => {
              let n = parseInt(e.split(`;`)[0].split(`=`)[1].substring(0, 1)),
                r = JSON.parse(e.split(`;`)[1].split(`=`)[1]);
              t[`${r}Page`] = n;
            }),
            (t.total = parseInt(i))),
          { data: Object.assign(Object.assign({}, r), t), error: null }
        );
      } catch (e) {
        if (Z(e)) return { data: { users: [] }, error: e };
        throw e;
      }
    }
    async getUserById(e) {
      Lf(e);
      try {
        return await $(this.fetch, `GET`, `${this.url}/admin/users/${e}`, {
          headers: this.headers,
          xform: Yf,
        });
      } catch (e) {
        if (Z(e)) return { data: { user: null }, error: e };
        throw e;
      }
    }
    async updateUserById(e, t) {
      Lf(e);
      try {
        return await $(this.fetch, `PUT`, `${this.url}/admin/users/${e}`, {
          body: t,
          headers: this.headers,
          xform: Yf,
        });
      } catch (e) {
        if (Z(e)) return { data: { user: null }, error: e };
        throw e;
      }
    }
    async deleteUser(e, t = !1) {
      Lf(e);
      try {
        return await $(this.fetch, `DELETE`, `${this.url}/admin/users/${e}`, {
          headers: this.headers,
          body: { should_soft_delete: t },
          xform: Yf,
        });
      } catch (e) {
        if (Z(e)) return { data: { user: null }, error: e };
        throw e;
      }
    }
    async _listFactors(e) {
      Lf(e.userId);
      try {
        let { data: t, error: n } = await $(
          this.fetch,
          `GET`,
          `${this.url}/admin/users/${e.userId}/factors`,
          { headers: this.headers, xform: (e) => ({ data: { factors: e }, error: null }) },
        );
        return { data: t, error: n };
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _deleteFactor(e) {
      (Lf(e.userId), Lf(e.id));
      try {
        return {
          data: await $(
            this.fetch,
            `DELETE`,
            `${this.url}/admin/users/${e.userId}/factors/${e.id}`,
            { headers: this.headers },
          ),
          error: null,
        };
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _listOAuthClients(e) {
      try {
        let t = { nextPage: null, lastPage: 0, total: 0 },
          n = await $(this.fetch, `GET`, `${this.url}/admin/oauth/clients`, {
            headers: this.headers,
            noResolveJson: !0,
            query: { page: e?.page?.toString() ?? ``, per_page: e?.perPage?.toString() ?? `` },
            xform: Qf,
          });
        if (n.error) throw n.error;
        let r = await n.json(),
          i = n.headers.get(`x-total-count`) ?? 0,
          a = n.headers.get(`link`)?.split(`,`) ?? [];
        return (
          a.length > 0 &&
            (a.forEach((e) => {
              let n = parseInt(e.split(`;`)[0].split(`=`)[1].substring(0, 1)),
                r = JSON.parse(e.split(`;`)[1].split(`=`)[1]);
              t[`${r}Page`] = n;
            }),
            (t.total = parseInt(i))),
          { data: Object.assign(Object.assign({}, r), t), error: null }
        );
      } catch (e) {
        if (Z(e)) return { data: { clients: [] }, error: e };
        throw e;
      }
    }
    async _createOAuthClient(e) {
      try {
        return await $(this.fetch, `POST`, `${this.url}/admin/oauth/clients`, {
          body: e,
          headers: this.headers,
          xform: (e) => ({ data: e, error: null }),
        });
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _getOAuthClient(e) {
      try {
        return await $(this.fetch, `GET`, `${this.url}/admin/oauth/clients/${e}`, {
          headers: this.headers,
          xform: (e) => ({ data: e, error: null }),
        });
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _updateOAuthClient(e, t) {
      try {
        return await $(this.fetch, `PUT`, `${this.url}/admin/oauth/clients/${e}`, {
          body: t,
          headers: this.headers,
          xform: (e) => ({ data: e, error: null }),
        });
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _deleteOAuthClient(e) {
      try {
        return (
          await $(this.fetch, `DELETE`, `${this.url}/admin/oauth/clients/${e}`, {
            headers: this.headers,
            noResolveJson: !0,
          }),
          { data: null, error: null }
        );
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _regenerateOAuthClientSecret(e) {
      try {
        return await $(
          this.fetch,
          `POST`,
          `${this.url}/admin/oauth/clients/${e}/regenerate_secret`,
          { headers: this.headers, xform: (e) => ({ data: e, error: null }) },
        );
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _listCustomProviders(e) {
      try {
        let t = {};
        return (
          e?.type && (t.type = e.type),
          await $(this.fetch, `GET`, `${this.url}/admin/custom-providers`, {
            headers: this.headers,
            query: t,
            xform: (e) => ({ data: { providers: e?.providers ?? [] }, error: null }),
          })
        );
      } catch (e) {
        if (Z(e)) return { data: { providers: [] }, error: e };
        throw e;
      }
    }
    async _createCustomProvider(e) {
      try {
        return await $(this.fetch, `POST`, `${this.url}/admin/custom-providers`, {
          body: e,
          headers: this.headers,
          xform: (e) => ({ data: e, error: null }),
        });
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _getCustomProvider(e) {
      try {
        return await $(this.fetch, `GET`, `${this.url}/admin/custom-providers/${e}`, {
          headers: this.headers,
          xform: (e) => ({ data: e, error: null }),
        });
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _updateCustomProvider(e, t) {
      try {
        return await $(this.fetch, `PUT`, `${this.url}/admin/custom-providers/${e}`, {
          body: t,
          headers: this.headers,
          xform: (e) => ({ data: e, error: null }),
        });
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _deleteCustomProvider(e) {
      try {
        return (
          await $(this.fetch, `DELETE`, `${this.url}/admin/custom-providers/${e}`, {
            headers: this.headers,
            noResolveJson: !0,
          }),
          { data: null, error: null }
        );
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _adminListPasskeys(e) {
      (Rf(this.experimental), Lf(e.userId));
      try {
        return await $(this.fetch, `GET`, `${this.url}/admin/users/${e.userId}/passkeys`, {
          headers: this.headers,
          xform: (e) => ({ data: e, error: null }),
        });
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
    async _adminDeletePasskey(e) {
      (Rf(this.experimental), Lf(e.userId), Lf(e.passkeyId));
      try {
        return (
          await $(
            this.fetch,
            `DELETE`,
            `${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,
            { headers: this.headers, noResolveJson: !0 },
          ),
          { data: null, error: null }
        );
      } catch (e) {
        if (Z(e)) return { data: null, error: e };
        throw e;
      }
    }
  };
function np(e = {}) {
  return {
    getItem: (t) => e[t] || null,
    setItem: (t, n) => {
      e[t] = n;
    },
    removeItem: (t) => {
      delete e[t];
    },
  };
}
globalThis &&
  _f() &&
  globalThis.localStorage &&
  globalThis.localStorage.getItem(`supabase.gotrue-js.locks.debug`);
var rp = class extends Error {
  constructor(e) {
    (super(e), (this.isAcquireTimeout = !0));
  }
};
function ip() {
  if (typeof globalThis != `object`)
    try {
      (Object.defineProperty(Object.prototype, "__magic__", {
        get: function () {
          return this;
        },
        configurable: !0,
      }),
        (__magic__.globalThis = __magic__),
        delete Object.prototype.__magic__);
    } catch {
      typeof self < `u` && (self.globalThis = self);
    }
}
function ap(e) {
  if (!/^0x[a-fA-F0-9]{40}$/.test(e)) throw Error(`@supabase/auth-js: Address "${e}" is invalid.`);
  return e.toLowerCase();
}
function op(e) {
  return parseInt(e, 16);
}
function sp(e) {
  let t = new TextEncoder().encode(e);
  return `0x` + Array.from(t, (e) => e.toString(16).padStart(2, `0`)).join(``);
}
function cp(e) {
  let {
    chainId: t,
    domain: n,
    expirationTime: r,
    issuedAt: i = new Date(),
    nonce: a,
    notBefore: o,
    requestId: s,
    resources: c,
    scheme: l,
    uri: u,
    version: d,
  } = e;
  if (!Number.isInteger(t))
    throw Error(
      `@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`,
    );
  if (!n)
    throw Error(`@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.`);
  if (a && a.length < 8)
    throw Error(
      `@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`,
    );
  if (!u) throw Error(`@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.`);
  if (d !== `1`)
    throw Error(
      `@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${d}`,
    );
  if (
    e.statement?.includes(`
`)
  )
    throw Error(
      `@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${e.statement}`,
    );
  let f = ap(e.address),
    p = `${l ? `${l}://${n}` : n} wants you to sign in with your Ethereum account:\n${f}\n\n${e.statement ? `${e.statement}\n` : ``}`,
    m = `URI: ${u}\nVersion: ${d}\nChain ID: ${t}${a ? `\nNonce: ${a}` : ``}\nIssued At: ${i.toISOString()}`;
  if (
    (r && (m += `\nExpiration Time: ${r.toISOString()}`),
    o && (m += `\nNot Before: ${o.toISOString()}`),
    s && (m += `\nRequest ID: ${s}`),
    c)
  ) {
    let e = `
Resources:`;
    for (let t of c) {
      if (!t || typeof t != `string`)
        throw Error(
          `@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${t}`,
        );
      e += `\n- ${t}`;
    }
    m += e;
  }
  return `${p}\n${m}`;
}
var lp = class extends Error {
    constructor({ message: e, code: t, cause: n, name: r }) {
      (super(e, { cause: n }),
        (this.__isWebAuthnError = !0),
        (this.name = r ?? (n instanceof Error ? n.name : void 0) ?? `Unknown Error`),
        (this.code = t));
    }
    toJSON() {
      return { name: this.name, message: this.message, code: this.code };
    }
  },
  up = class extends lp {
    constructor(e, t) {
      (super({ code: `ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`, cause: t, message: e }),
        (this.name = `WebAuthnUnknownError`),
        (this.originalError = t));
    }
  };
function dp({ error: e, options: t }) {
  let { publicKey: n } = t;
  if (!n) throw Error(`options was missing required publicKey property`);
  if (e.name === `AbortError`) {
    if (t.signal instanceof AbortSignal)
      return new lp({
        message: `Registration ceremony was sent an abort signal`,
        code: `ERROR_CEREMONY_ABORTED`,
        cause: e,
      });
  } else if (e.name === `ConstraintError`) {
    if (n.authenticatorSelection?.requireResidentKey === !0)
      return new lp({
        message: `Discoverable credentials were required but no available authenticator supported it`,
        code: `ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT`,
        cause: e,
      });
    if (t.mediation === `conditional` && n.authenticatorSelection?.userVerification === `required`)
      return new lp({
        message: `User verification was required during automatic registration but it could not be performed`,
        code: `ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE`,
        cause: e,
      });
    if (n.authenticatorSelection?.userVerification === `required`)
      return new lp({
        message: `User verification was required but no available authenticator supported it`,
        code: `ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT`,
        cause: e,
      });
  } else if (e.name === `InvalidStateError`)
    return new lp({
      message: `The authenticator was previously registered`,
      code: `ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED`,
      cause: e,
    });
  else if (e.name === `NotAllowedError`)
    return new lp({ message: e.message, code: `ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`, cause: e });
  else if (e.name === `NotSupportedError`)
    return n.pubKeyCredParams.filter((e) => e.type === `public-key`).length === 0
      ? new lp({
          message: `No entry in pubKeyCredParams was of type "public-key"`,
          code: `ERROR_MALFORMED_PUBKEYCREDPARAMS`,
          cause: e,
        })
      : new lp({
          message: `No available authenticator supported any of the specified pubKeyCredParams algorithms`,
          code: `ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG`,
          cause: e,
        });
  else if (e.name === `SecurityError`) {
    let t = window.location.hostname;
    if (!vp(t))
      return new lp({
        message: `${window.location.hostname} is an invalid domain`,
        code: `ERROR_INVALID_DOMAIN`,
        cause: e,
      });
    if (n.rp.id !== t)
      return new lp({
        message: `The RP ID "${n.rp.id}" is invalid for this domain`,
        code: `ERROR_INVALID_RP_ID`,
        cause: e,
      });
  } else if (e.name === `TypeError`) {
    if (n.user.id.byteLength < 1 || n.user.id.byteLength > 64)
      return new lp({
        message: `User ID was not between 1 and 64 characters`,
        code: `ERROR_INVALID_USER_ID_LENGTH`,
        cause: e,
      });
  } else if (e.name === `UnknownError`)
    return new lp({
      message: `The authenticator was unable to process the specified options, or could not create a new credential`,
      code: `ERROR_AUTHENTICATOR_GENERAL_ERROR`,
      cause: e,
    });
  return new lp({
    message: `a Non-Webauthn related error has occurred`,
    code: `ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,
    cause: e,
  });
}
function fp({ error: e, options: t }) {
  let { publicKey: n } = t;
  if (!n) throw Error(`options was missing required publicKey property`);
  if (e.name === `AbortError`) {
    if (t.signal instanceof AbortSignal)
      return new lp({
        message: `Authentication ceremony was sent an abort signal`,
        code: `ERROR_CEREMONY_ABORTED`,
        cause: e,
      });
  } else if (e.name === `NotAllowedError`)
    return new lp({ message: e.message, code: `ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`, cause: e });
  else if (e.name === `SecurityError`) {
    let t = window.location.hostname;
    if (!vp(t))
      return new lp({
        message: `${window.location.hostname} is an invalid domain`,
        code: `ERROR_INVALID_DOMAIN`,
        cause: e,
      });
    if (n.rpId !== t)
      return new lp({
        message: `The RP ID "${n.rpId}" is invalid for this domain`,
        code: `ERROR_INVALID_RP_ID`,
        cause: e,
      });
  } else if (e.name === `UnknownError`)
    return new lp({
      message: `The authenticator was unable to process the specified options, or could not create a new assertion signature`,
      code: `ERROR_AUTHENTICATOR_GENERAL_ERROR`,
      cause: e,
    });
  return new lp({
    message: `a Non-Webauthn related error has occurred`,
    code: `ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,
    cause: e,
  });
}
var pp = new (class {
  createNewAbortSignal() {
    if (this.controller) {
      let e = Error(`Cancelling existing WebAuthn API call for new one`);
      ((e.name = `AbortError`), this.controller.abort(e));
    }
    let e = new AbortController();
    return ((this.controller = e), e.signal);
  }
  cancelCeremony() {
    if (this.controller) {
      let e = Error(`Manually cancelling existing WebAuthn API call`);
      ((e.name = `AbortError`), this.controller.abort(e), (this.controller = void 0));
    }
  }
})();
function mp(e) {
  if (!e) throw Error(`Credential creation options are required`);
  if (
    typeof PublicKeyCredential < `u` &&
    `parseCreationOptionsFromJSON` in PublicKeyCredential &&
    typeof PublicKeyCredential.parseCreationOptionsFromJSON == `function`
  )
    return PublicKeyCredential.parseCreationOptionsFromJSON(e);
  let { challenge: t, user: n, excludeCredentials: r } = e,
    i = Xc(e, [`challenge`, `user`, `excludeCredentials`]),
    a = uf(t).buffer,
    o = Object.assign(Object.assign({}, n), { id: uf(n.id).buffer }),
    s = Object.assign(Object.assign({}, i), { challenge: a, user: o });
  if (r && r.length > 0) {
    s.excludeCredentials = Array(r.length);
    for (let e = 0; e < r.length; e++) {
      let t = r[e];
      s.excludeCredentials[e] = Object.assign(Object.assign({}, t), {
        id: uf(t.id).buffer,
        type: t.type || `public-key`,
        transports: t.transports,
      });
    }
  }
  return s;
}
function hp(e) {
  if (!e) throw Error(`Credential request options are required`);
  if (
    typeof PublicKeyCredential < `u` &&
    `parseRequestOptionsFromJSON` in PublicKeyCredential &&
    typeof PublicKeyCredential.parseRequestOptionsFromJSON == `function`
  )
    return PublicKeyCredential.parseRequestOptionsFromJSON(e);
  let { challenge: t, allowCredentials: n } = e,
    r = Xc(e, [`challenge`, `allowCredentials`]),
    i = uf(t).buffer,
    a = Object.assign(Object.assign({}, r), { challenge: i });
  if (n && n.length > 0) {
    a.allowCredentials = Array(n.length);
    for (let e = 0; e < n.length; e++) {
      let t = n[e];
      a.allowCredentials[e] = Object.assign(Object.assign({}, t), {
        id: uf(t.id).buffer,
        type: t.type || `public-key`,
        transports: t.transports,
      });
    }
  }
  return a;
}
function gp(e) {
  if (`toJSON` in e && typeof e.toJSON == `function`) return e.toJSON();
  let t = e;
  return {
    id: e.id,
    rawId: e.id,
    response: {
      attestationObject: ff(new Uint8Array(e.response.attestationObject)),
      clientDataJSON: ff(new Uint8Array(e.response.clientDataJSON)),
    },
    type: `public-key`,
    clientExtensionResults: e.getClientExtensionResults(),
    authenticatorAttachment: t.authenticatorAttachment ?? void 0,
  };
}
function _p(e) {
  if (`toJSON` in e && typeof e.toJSON == `function`) return e.toJSON();
  let t = e,
    n = e.getClientExtensionResults(),
    r = e.response;
  return {
    id: e.id,
    rawId: e.id,
    response: {
      authenticatorData: ff(new Uint8Array(r.authenticatorData)),
      clientDataJSON: ff(new Uint8Array(r.clientDataJSON)),
      signature: ff(new Uint8Array(r.signature)),
      userHandle: r.userHandle ? ff(new Uint8Array(r.userHandle)) : void 0,
    },
    type: `public-key`,
    clientExtensionResults: n,
    authenticatorAttachment: t.authenticatorAttachment ?? void 0,
  };
}
function vp(e) {
  return e === `localhost` || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(e);
}
function yp() {
  return !!(
    hf() &&
    `PublicKeyCredential` in window &&
    window.PublicKeyCredential &&
    `credentials` in navigator &&
    typeof (navigator == null ? void 0 : navigator.credentials)?.create == `function` &&
    typeof (navigator == null ? void 0 : navigator.credentials)?.get == `function`
  );
}
async function bp(e) {
  try {
    let t = await navigator.credentials.create(e);
    return t
      ? t instanceof PublicKeyCredential
        ? { data: t, error: null }
        : { data: null, error: new up(`Browser returned unexpected credential type`, t) }
      : { data: null, error: new up(`Empty credential response`, t) };
  } catch (t) {
    return { data: null, error: dp({ error: t, options: e }) };
  }
}
async function xp(e) {
  try {
    let t = await navigator.credentials.get(e);
    return t
      ? t instanceof PublicKeyCredential
        ? { data: t, error: null }
        : { data: null, error: new up(`Browser returned unexpected credential type`, t) }
      : { data: null, error: new up(`Empty credential response`, t) };
  } catch (t) {
    return { data: null, error: fp({ error: t, options: e }) };
  }
}
var Sp = {
    hints: [`security-key`],
    authenticatorSelection: {
      authenticatorAttachment: `cross-platform`,
      requireResidentKey: !1,
      userVerification: `preferred`,
      residentKey: `discouraged`,
    },
    attestation: `direct`,
  },
  Cp = { userVerification: `preferred`, hints: [`security-key`], attestation: `direct` };
function wp(...e) {
  let t = (e) => typeof e == `object` && !!e && !Array.isArray(e),
    n = (e) => e instanceof ArrayBuffer || ArrayBuffer.isView(e),
    r = {};
  for (let i of e)
    if (i)
      for (let e in i) {
        let a = i[e];
        if (a !== void 0)
          if (Array.isArray(a)) r[e] = a;
          else if (n(a)) r[e] = a;
          else if (t(a)) {
            let n = r[e];
            t(n) ? (r[e] = wp(n, a)) : (r[e] = wp(a));
          } else r[e] = a;
      }
  return r;
}
function Tp(e, t) {
  return wp(Sp, e, t || {});
}
function Ep(e, t) {
  return wp(Cp, e, t || {});
}
var Dp = class {
  constructor(e) {
    ((this.client = e),
      (this.enroll = this._enroll.bind(this)),
      (this.challenge = this._challenge.bind(this)),
      (this.verify = this._verify.bind(this)),
      (this.authenticate = this._authenticate.bind(this)),
      (this.register = this._register.bind(this)));
  }
  async _enroll(e) {
    return this.client.mfa.enroll(Object.assign(Object.assign({}, e), { factorType: `webauthn` }));
  }
  async _challenge({ factorId: e, webauthn: t, friendlyName: n, signal: r }, i) {
    try {
      let { data: a, error: o } = await this.client.mfa.challenge({ factorId: e, webauthn: t });
      if (!a) return { data: null, error: o };
      let s = r ?? pp.createNewAbortSignal();
      if (a.webauthn.type === `create`) {
        let { user: e } = a.webauthn.credential_options.publicKey;
        if (!e.name) {
          let t = n;
          if (t) e.name = `${e.id}:${t}`;
          else {
            let t = (await this.client.getUser()).data.user,
              n = t?.user_metadata?.name || t?.email || t?.id || `User`;
            e.name = `${e.id}:${n}`;
          }
        }
        e.displayName ||= e.name;
      }
      switch (a.webauthn.type) {
        case `create`: {
          let { data: t, error: n } = await bp({
            publicKey: Tp(a.webauthn.credential_options.publicKey, i?.create),
            signal: s,
          });
          return t
            ? {
                data: {
                  factorId: e,
                  challengeId: a.id,
                  webauthn: { type: a.webauthn.type, credential_response: t },
                },
                error: null,
              }
            : { data: null, error: n };
        }
        case `request`: {
          let t = Ep(a.webauthn.credential_options.publicKey, i?.request),
            { data: n, error: r } = await xp(
              Object.assign(Object.assign({}, a.webauthn.credential_options), {
                publicKey: t,
                signal: s,
              }),
            );
          return n
            ? {
                data: {
                  factorId: e,
                  challengeId: a.id,
                  webauthn: { type: a.webauthn.type, credential_response: n },
                },
                error: null,
              }
            : { data: null, error: r };
        }
      }
    } catch (e) {
      return Z(e)
        ? { data: null, error: e }
        : { data: null, error: new Rd(`Unexpected error in challenge`, e) };
    }
  }
  async _verify({ challengeId: e, factorId: t, webauthn: n }) {
    return this.client.mfa.verify({ factorId: t, challengeId: e, webauthn: n });
  }
  async _authenticate(
    {
      factorId: e,
      webauthn: {
        rpId: t = typeof window < `u` ? window.location.hostname : void 0,
        rpOrigins: n = typeof window < `u` ? [window.location.origin] : void 0,
        signal: r,
      } = {},
    },
    i,
  ) {
    if (!t) return { data: null, error: new Fd(`rpId is required for WebAuthn authentication`) };
    try {
      if (!yp()) return { data: null, error: new Rd(`Browser does not support WebAuthn`, null) };
      let { data: a, error: o } = await this.challenge(
        { factorId: e, webauthn: { rpId: t, rpOrigins: n }, signal: r },
        { request: i },
      );
      if (!a) return { data: null, error: o };
      let { webauthn: s } = a;
      return this._verify({
        factorId: e,
        challengeId: a.challengeId,
        webauthn: {
          type: s.type,
          rpId: t,
          rpOrigins: n,
          credential_response: s.credential_response,
        },
      });
    } catch (e) {
      return Z(e)
        ? { data: null, error: e }
        : { data: null, error: new Rd(`Unexpected error in authenticate`, e) };
    }
  }
  async _register(
    {
      friendlyName: e,
      webauthn: {
        rpId: t = typeof window < `u` ? window.location.hostname : void 0,
        rpOrigins: n = typeof window < `u` ? [window.location.origin] : void 0,
        signal: r,
      } = {},
    },
    i,
  ) {
    if (!t) return { data: null, error: new Fd(`rpId is required for WebAuthn registration`) };
    try {
      if (!yp()) return { data: null, error: new Rd(`Browser does not support WebAuthn`, null) };
      let { data: a, error: o } = await this._enroll({ friendlyName: e });
      if (!a)
        return (
          await this.client.mfa
            .listFactors()
            .then((t) =>
              t.data?.all.find(
                (t) =>
                  t.factor_type === `webauthn` &&
                  t.friendly_name === e &&
                  t.status !== `unverified`,
              ),
            )
            .then((e) => (e ? this.client.mfa.unenroll({ factorId: e?.id }) : void 0)),
          { data: null, error: o }
        );
      let { data: s, error: c } = await this._challenge(
        {
          factorId: a.id,
          friendlyName: a.friendly_name,
          webauthn: { rpId: t, rpOrigins: n },
          signal: r,
        },
        { create: i },
      );
      return s
        ? this._verify({
            factorId: a.id,
            challengeId: s.challengeId,
            webauthn: {
              rpId: t,
              rpOrigins: n,
              type: s.webauthn.type,
              credential_response: s.webauthn.credential_response,
            },
          })
        : { data: null, error: c };
    } catch (e) {
      return Z(e)
        ? { data: null, error: e }
        : { data: null, error: new Rd(`Unexpected error in register`, e) };
    }
  }
};
ip();
var Op = {
    url: kd,
    storageKey: Ad,
    autoRefreshToken: !0,
    persistSession: !0,
    detectSessionInUrl: !0,
    headers: jd,
    flowType: `implicit`,
    debug: !1,
    hasCustomAuthorizationHeader: !1,
    throwOnError: !1,
    lockAcquireTimeout: 5e3,
    skipAutoInitialize: !1,
    experimental: {},
  },
  kp = {},
  Ap = class e {
    get jwks() {
      return kp[this.storageKey]?.jwks ?? { keys: [] };
    }
    set jwks(e) {
      kp[this.storageKey] = Object.assign(Object.assign({}, kp[this.storageKey]), { jwks: e });
    }
    get jwks_cached_at() {
      return kp[this.storageKey]?.cachedAt ?? -(2 ** 53 - 1);
    }
    set jwks_cached_at(e) {
      kp[this.storageKey] = Object.assign(Object.assign({}, kp[this.storageKey]), { cachedAt: e });
    }
    constructor(t) {
      var n;
      ((this.userStorage = null),
        (this.memoryStorage = null),
        (this.stateChangeEmitters = new Map()),
        (this.autoRefreshTicker = null),
        (this.autoRefreshTickTimeout = null),
        (this.visibilityChangedCallback = null),
        (this.refreshingDeferred = null),
        (this._sessionRemovalEpoch = 0),
        (this.initializePromise = null),
        (this.detectSessionInUrl = !0),
        (this.hasCustomAuthorizationHeader = !1),
        (this.suppressGetSessionWarning = !1),
        (this.lock = null),
        (this.lockAcquired = !1),
        (this.pendingInLock = []),
        (this.broadcastChannel = null),
        (this.logger = console.log));
      let r = Object.assign(Object.assign({}, Op), t);
      if (
        ((this.storageKey = r.storageKey),
        (this.instanceID = e.nextInstanceID[this.storageKey] ?? 0),
        (e.nextInstanceID[this.storageKey] = this.instanceID + 1),
        (this.logDebugMessages = !!r.debug),
        typeof r.debug == `function` && (this.logger = r.debug),
        this.instanceID > 0 && hf())
      ) {
        let e = `${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;
        (console.warn(e), this.logDebugMessages && console.trace(e));
      }
      if (
        ((this.persistSession = r.persistSession),
        (this.autoRefreshToken = r.autoRefreshToken),
        (this.experimental = r.experimental ?? {}),
        (this.admin = new tp({
          url: r.url,
          headers: r.headers,
          fetch: r.fetch,
          experimental: this.experimental,
        })),
        (this.url = r.url),
        (this.headers = r.headers),
        (this.fetch = yf(r.fetch)),
        (this.detectSessionInUrl = r.detectSessionInUrl),
        (this.flowType = r.flowType),
        (this.hasCustomAuthorizationHeader = r.hasCustomAuthorizationHeader),
        (this.throwOnError = r.throwOnError),
        (this.lockAcquireTimeout = r.lockAcquireTimeout),
        r.lock != null && (this.lock = r.lock),
        this.jwks || ((this.jwks = { keys: [] }), (this.jwks_cached_at = -(2 ** 53 - 1))),
        (this.mfa = {
          verify: this._verify.bind(this),
          enroll: this._enroll.bind(this),
          unenroll: this._unenroll.bind(this),
          challenge: this._challenge.bind(this),
          listFactors: this._listFactors.bind(this),
          challengeAndVerify: this._challengeAndVerify.bind(this),
          getAuthenticatorAssuranceLevel: this._getAuthenticatorAssuranceLevel.bind(this),
          webauthn: new Dp(this),
        }),
        (this.oauth = {
          getAuthorizationDetails: this._getAuthorizationDetails.bind(this),
          approveAuthorization: this._approveAuthorization.bind(this),
          denyAuthorization: this._denyAuthorization.bind(this),
          listGrants: this._listOAuthGrants.bind(this),
          revokeGrant: this._revokeOAuthGrant.bind(this),
        }),
        (this.passkey = {
          startRegistration: this._startPasskeyRegistration.bind(this),
          verifyRegistration: this._verifyPasskeyRegistration.bind(this),
          startAuthentication: this._startPasskeyAuthentication.bind(this),
          verifyAuthentication: this._verifyPasskeyAuthentication.bind(this),
          list: this._listPasskeys.bind(this),
          update: this._updatePasskey.bind(this),
          delete: this._deletePasskey.bind(this),
        }),
        this.persistSession
          ? (r.storage
              ? (this.storage = r.storage)
              : _f()
                ? (this.storage = globalThis.localStorage)
                : ((this.memoryStorage = {}), (this.storage = np(this.memoryStorage))),
            r.userStorage && (this.userStorage = r.userStorage))
          : ((this.memoryStorage = {}), (this.storage = np(this.memoryStorage))),
        hf() && globalThis.BroadcastChannel && this.persistSession && this.storageKey)
      ) {
        try {
          this.broadcastChannel = new globalThis.BroadcastChannel(this.storageKey);
        } catch (e) {
          console.error(
            `Failed to create a new BroadcastChannel, multi-tab state changes will not be available`,
            e,
          );
        }
        (n = this.broadcastChannel) == null ||
          n.addEventListener(`message`, async (e) => {
            this._debug(`received broadcast notification from other tab or client`, e);
            try {
              await this._notifyAllSubscribers(e.data.event, e.data.session, !1);
            } catch (e) {
              this._debug(`#broadcastChannel`, `error`, e);
            }
          });
      }
      r.skipAutoInitialize ||
        this.initialize().catch((e) => {
          this._debug(`#initialize()`, `error`, e);
        });
    }
    isThrowOnErrorEnabled() {
      return this.throwOnError;
    }
    _returnResult(e) {
      if (this.throwOnError && e && e.error) throw e.error;
      return e;
    }
    _logPrefix() {
      return `GoTrueClient@${this.storageKey}:${this.instanceID} (${Ed}) ${new Date().toISOString()}`;
    }
    _debug(...e) {
      return (this.logDebugMessages && this.logger(this._logPrefix(), ...e), this);
    }
    async initialize() {
      return (
        (this.initializePromise ||= (async () =>
          this.lock == null
            ? await this._initialize()
            : await this._acquireLock(
                this.lockAcquireTimeout,
                async () => await this._initialize(),
              ))()),
        await this.initializePromise
      );
    }
    async _initialize() {
      try {
        let e = {},
          t = `none`;
        if (
          (hf() &&
            ((e = vf(window.location.href)),
            this._isImplicitGrantCallback(e)
              ? (t = `implicit`)
              : (await this._isPKCECallback(e)) && (t = `pkce`)),
          hf() && this.detectSessionInUrl && t !== `none`)
        ) {
          let { data: n, error: r } = await this._getSessionFromURL(e, t);
          if (r) {
            if ((this._debug(`#_initialize()`, `error detecting session from URL`, r), Gd(r))) {
              let e = r.details?.code;
              if (
                e === `identity_already_exists` ||
                e === `identity_not_found` ||
                e === `single_identity_not_deletable`
              )
                return { error: r };
            }
            return { error: r };
          }
          let { session: i, redirectType: a } = n;
          return (
            this._debug(`#_initialize()`, `detected session in URL`, i, `redirect type`, a),
            await this._saveSession(i),
            setTimeout(async () => {
              a === `recovery`
                ? await this._notifyAllSubscribers(`PASSWORD_RECOVERY`, i)
                : await this._notifyAllSubscribers(`SIGNED_IN`, i);
            }, 0),
            { error: null }
          );
        }
        return (await this._recoverAndRefresh(), { error: null });
      } catch (e) {
        return Z(e)
          ? this._returnResult({ error: e })
          : this._returnResult({ error: new Rd(`Unexpected error during initialization`, e) });
      } finally {
        (await this._handleVisibilityChange(), this._debug(`#_initialize()`, `end`));
      }
    }
    async signInAnonymously(e) {
      try {
        let { data: t, error: n } = await $(this.fetch, `POST`, `${this.url}/signup`, {
          headers: this.headers,
          body: {
            data: e?.options?.data ?? {},
            gotrue_meta_security: { captcha_token: e?.options?.captchaToken },
          },
          xform: qf,
        });
        if (n || !t) return this._returnResult({ data: { user: null, session: null }, error: n });
        let r = t.session,
          i = t.user;
        return (
          t.session &&
            (await this._saveSession(t.session), await this._notifyAllSubscribers(`SIGNED_IN`, r)),
          this._returnResult({ data: { user: i, session: r }, error: null })
        );
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async signUp(e) {
      try {
        let t;
        if (`email` in e) {
          let { email: n, password: r, options: i } = e,
            a = null,
            o = null;
          (this.flowType === `pkce` && ([a, o] = await jf(this.storage, this.storageKey)),
            (t = await $(this.fetch, `POST`, `${this.url}/signup`, {
              headers: this.headers,
              redirectTo: i?.emailRedirectTo,
              body: {
                email: n,
                password: r,
                data: i?.data ?? {},
                gotrue_meta_security: { captcha_token: i?.captchaToken },
                code_challenge: a,
                code_challenge_method: o,
              },
              xform: qf,
            })));
        } else if (`phone` in e) {
          let { phone: n, password: r, options: i } = e;
          t = await $(this.fetch, `POST`, `${this.url}/signup`, {
            headers: this.headers,
            body: {
              phone: n,
              password: r,
              data: i?.data ?? {},
              channel: i?.channel ?? `sms`,
              gotrue_meta_security: { captcha_token: i?.captchaToken },
            },
            xform: qf,
          });
        } else throw new Ud(`You must provide either an email or phone number and a password`);
        let { data: n, error: r } = t;
        if (r || !n)
          return (
            await Q(this.storage, `${this.storageKey}-code-verifier`),
            this._returnResult({ data: { user: null, session: null }, error: r })
          );
        let i = n.session,
          a = n.user;
        return (
          n.session &&
            (await this._saveSession(n.session), await this._notifyAllSubscribers(`SIGNED_IN`, i)),
          this._returnResult({ data: { user: a, session: i }, error: null })
        );
      } catch (e) {
        if ((await Q(this.storage, `${this.storageKey}-code-verifier`), Z(e)))
          return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async signInWithPassword(e) {
      try {
        let t;
        if (`email` in e) {
          let { email: n, password: r, options: i } = e;
          t = await $(this.fetch, `POST`, `${this.url}/token?grant_type=password`, {
            headers: this.headers,
            body: {
              email: n,
              password: r,
              gotrue_meta_security: { captcha_token: i?.captchaToken },
            },
            xform: Jf,
          });
        } else if (`phone` in e) {
          let { phone: n, password: r, options: i } = e;
          t = await $(this.fetch, `POST`, `${this.url}/token?grant_type=password`, {
            headers: this.headers,
            body: {
              phone: n,
              password: r,
              gotrue_meta_security: { captcha_token: i?.captchaToken },
            },
            xform: Jf,
          });
        } else throw new Ud(`You must provide either an email or phone number and a password`);
        let { data: n, error: r } = t;
        if (r) return this._returnResult({ data: { user: null, session: null }, error: r });
        if (!n || !n.session || !n.user) {
          let e = new Hd();
          return this._returnResult({ data: { user: null, session: null }, error: e });
        }
        return (
          n.session &&
            (await this._saveSession(n.session),
            await this._notifyAllSubscribers(`SIGNED_IN`, n.session)),
          this._returnResult({
            data: Object.assign(
              { user: n.user, session: n.session },
              n.weak_password ? { weakPassword: n.weak_password } : null,
            ),
            error: r,
          })
        );
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async signInWithOAuth(e) {
      return await this._handleProviderSignIn(e.provider, {
        redirectTo: e.options?.redirectTo,
        scopes: e.options?.scopes,
        queryParams: e.options?.queryParams,
        skipBrowserRedirect: e.options?.skipBrowserRedirect,
      });
    }
    async exchangeCodeForSession(e) {
      return (
        await this.initializePromise,
        this.lock == null
          ? this._exchangeCodeForSession(e)
          : this._acquireLock(this.lockAcquireTimeout, async () => this._exchangeCodeForSession(e))
      );
    }
    async signInWithWeb3(e) {
      let { chain: t } = e;
      switch (t) {
        case `ethereum`:
          return await this.signInWithEthereum(e);
        case `solana`:
          return await this.signInWithSolana(e);
        default:
          throw Error(`@supabase/auth-js: Unsupported chain "${t}"`);
      }
    }
    async signInWithEthereum(e) {
      let t, n;
      if (`message` in e) ((t = e.message), (n = e.signature));
      else {
        let { chain: r, wallet: i, statement: a, options: o } = e,
          s;
        if (!hf()) {
          if (typeof i != `object` || !o?.url)
            throw Error(
              `@supabase/auth-js: Both wallet and url must be specified in non-browser environments.`,
            );
          s = i;
        } else if (typeof i == `object`) s = i;
        else {
          let e = window;
          if (
            `ethereum` in e &&
            typeof e.ethereum == `object` &&
            `request` in e.ethereum &&
            typeof e.ethereum.request == `function`
          )
            s = e.ethereum;
          else
            throw Error(
              `@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.`,
            );
        }
        let c = new URL(o?.url ?? window.location.href),
          l = await s
            .request({ method: `eth_requestAccounts` })
            .then((e) => e)
            .catch(() => {
              throw Error(
                `@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid`,
              );
            });
        if (!l || l.length === 0)
          throw Error(
            `@supabase/auth-js: No accounts available. Please ensure the wallet is connected.`,
          );
        let u = ap(l[0]),
          d = o?.signInWithEthereum?.chainId;
        ((d ||= op(await s.request({ method: `eth_chainId` }))),
          (t = cp({
            domain: c.host,
            address: u,
            statement: a,
            uri: c.href,
            version: `1`,
            chainId: d,
            nonce: o?.signInWithEthereum?.nonce,
            issuedAt: o?.signInWithEthereum?.issuedAt ?? new Date(),
            expirationTime: o?.signInWithEthereum?.expirationTime,
            notBefore: o?.signInWithEthereum?.notBefore,
            requestId: o?.signInWithEthereum?.requestId,
            resources: o?.signInWithEthereum?.resources,
          })),
          (n = await s.request({ method: `personal_sign`, params: [sp(t), u] })));
      }
      try {
        let { data: r, error: i } = await $(
          this.fetch,
          `POST`,
          `${this.url}/token?grant_type=web3`,
          {
            headers: this.headers,
            body: Object.assign(
              { chain: `ethereum`, message: t, signature: n },
              e.options?.captchaToken
                ? { gotrue_meta_security: { captcha_token: e.options?.captchaToken } }
                : null,
            ),
            xform: qf,
          },
        );
        if (i) throw i;
        if (!r || !r.session || !r.user) {
          let e = new Hd();
          return this._returnResult({ data: { user: null, session: null }, error: e });
        }
        return (
          r.session &&
            (await this._saveSession(r.session),
            await this._notifyAllSubscribers(`SIGNED_IN`, r.session)),
          this._returnResult({ data: Object.assign({}, r), error: i })
        );
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async signInWithSolana(e) {
      let t, n;
      if (`message` in e) ((t = e.message), (n = e.signature));
      else {
        let { chain: r, wallet: i, statement: a, options: o } = e,
          s;
        if (!hf()) {
          if (typeof i != `object` || !o?.url)
            throw Error(
              `@supabase/auth-js: Both wallet and url must be specified in non-browser environments.`,
            );
          s = i;
        } else if (typeof i == `object`) s = i;
        else {
          let e = window;
          if (
            `solana` in e &&
            typeof e.solana == `object` &&
            ((`signIn` in e.solana && typeof e.solana.signIn == `function`) ||
              (`signMessage` in e.solana && typeof e.solana.signMessage == `function`))
          )
            s = e.solana;
          else
            throw Error(
              `@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.`,
            );
        }
        let c = new URL(o?.url ?? window.location.href);
        if (`signIn` in s && s.signIn) {
          let e = await s.signIn(
              Object.assign(
                Object.assign(
                  Object.assign({ issuedAt: new Date().toISOString() }, o?.signInWithSolana),
                  { version: `1`, domain: c.host, uri: c.href },
                ),
                a ? { statement: a } : null,
              ),
            ),
            r;
          if (Array.isArray(e) && e[0] && typeof e[0] == `object`) r = e[0];
          else if (e && typeof e == `object` && `signedMessage` in e && `signature` in e) r = e;
          else throw Error(`@supabase/auth-js: Wallet method signIn() returned unrecognized value`);
          if (
            `signedMessage` in r &&
            `signature` in r &&
            (typeof r.signedMessage == `string` || r.signedMessage instanceof Uint8Array) &&
            r.signature instanceof Uint8Array
          )
            ((t =
              typeof r.signedMessage == `string`
                ? r.signedMessage
                : new TextDecoder().decode(r.signedMessage)),
              (n = r.signature));
          else
            throw Error(
              `@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields`,
            );
        } else {
          if (
            !(`signMessage` in s) ||
            typeof s.signMessage != `function` ||
            !(`publicKey` in s) ||
            typeof s != `object` ||
            !s.publicKey ||
            !(`toBase58` in s.publicKey) ||
            typeof s.publicKey.toBase58 != `function`
          )
            throw Error(
              `@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API`,
            );
          t = [
            `${c.host} wants you to sign in with your Solana account:`,
            s.publicKey.toBase58(),
            ...(a ? [``, a, ``] : [``]),
            `Version: 1`,
            `URI: ${c.href}`,
            `Issued At: ${o?.signInWithSolana?.issuedAt ?? new Date().toISOString()}`,
            ...(o?.signInWithSolana?.notBefore
              ? [`Not Before: ${o.signInWithSolana.notBefore}`]
              : []),
            ...(o?.signInWithSolana?.expirationTime
              ? [`Expiration Time: ${o.signInWithSolana.expirationTime}`]
              : []),
            ...(o?.signInWithSolana?.chainId ? [`Chain ID: ${o.signInWithSolana.chainId}`] : []),
            ...(o?.signInWithSolana?.nonce ? [`Nonce: ${o.signInWithSolana.nonce}`] : []),
            ...(o?.signInWithSolana?.requestId
              ? [`Request ID: ${o.signInWithSolana.requestId}`]
              : []),
            ...(o?.signInWithSolana?.resources?.length
              ? [`Resources`, ...o.signInWithSolana.resources.map((e) => `- ${e}`)]
              : []),
          ].join(`
`);
          let e = await s.signMessage(new TextEncoder().encode(t), `utf8`);
          if (!e || !(e instanceof Uint8Array))
            throw Error(`@supabase/auth-js: Wallet signMessage() API returned an recognized value`);
          n = e;
        }
      }
      try {
        let { data: r, error: i } = await $(
          this.fetch,
          `POST`,
          `${this.url}/token?grant_type=web3`,
          {
            headers: this.headers,
            body: Object.assign(
              { chain: `solana`, message: t, signature: ff(n) },
              e.options?.captchaToken
                ? { gotrue_meta_security: { captcha_token: e.options?.captchaToken } }
                : null,
            ),
            xform: qf,
          },
        );
        if (i) throw i;
        if (!r || !r.session || !r.user) {
          let e = new Hd();
          return this._returnResult({ data: { user: null, session: null }, error: e });
        }
        return (
          r.session &&
            (await this._saveSession(r.session),
            await this._notifyAllSubscribers(`SIGNED_IN`, r.session)),
          this._returnResult({ data: Object.assign({}, r), error: i })
        );
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async _exchangeCodeForSession(e) {
      let [t, n] = ((await Sf(this.storage, `${this.storageKey}-code-verifier`)) ?? ``).split(`/`);
      try {
        if (!t && this.flowType === `pkce`) throw new qd();
        let { data: r, error: i } = await $(
          this.fetch,
          `POST`,
          `${this.url}/token?grant_type=pkce`,
          { headers: this.headers, body: { auth_code: e, code_verifier: t }, xform: qf },
        );
        if ((await Q(this.storage, `${this.storageKey}-code-verifier`), i)) throw i;
        if (!r || !r.session || !r.user) {
          let e = new Hd();
          return this._returnResult({
            data: { user: null, session: null, redirectType: null },
            error: e,
          });
        }
        return (
          r.session &&
            (await this._saveSession(r.session),
            await this._notifyAllSubscribers(
              n === `recovery` ? `PASSWORD_RECOVERY` : `SIGNED_IN`,
              r.session,
            )),
          this._returnResult({
            data: Object.assign(Object.assign({}, r), { redirectType: n ?? null }),
            error: i,
          })
        );
      } catch (e) {
        if ((await Q(this.storage, `${this.storageKey}-code-verifier`), Z(e)))
          return this._returnResult({
            data: { user: null, session: null, redirectType: null },
            error: e,
          });
        throw e;
      }
    }
    async signInWithIdToken(e) {
      try {
        let { options: t, provider: n, token: r, access_token: i, nonce: a } = e,
          { data: o, error: s } = await $(
            this.fetch,
            `POST`,
            `${this.url}/token?grant_type=id_token`,
            {
              headers: this.headers,
              body: {
                provider: n,
                id_token: r,
                access_token: i,
                nonce: a,
                gotrue_meta_security: { captcha_token: t?.captchaToken },
              },
              xform: qf,
            },
          );
        if (s) return this._returnResult({ data: { user: null, session: null }, error: s });
        if (!o || !o.session || !o.user) {
          let e = new Hd();
          return this._returnResult({ data: { user: null, session: null }, error: e });
        }
        return (
          o.session &&
            (await this._saveSession(o.session),
            await this._notifyAllSubscribers(`SIGNED_IN`, o.session)),
          this._returnResult({ data: o, error: s })
        );
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async signInWithOtp(e) {
      try {
        if (`email` in e) {
          let { email: t, options: n } = e,
            r = null,
            i = null;
          this.flowType === `pkce` && ([r, i] = await jf(this.storage, this.storageKey));
          let { error: a } = await $(this.fetch, `POST`, `${this.url}/otp`, {
            headers: this.headers,
            body: {
              email: t,
              data: n?.data ?? {},
              create_user: n?.shouldCreateUser ?? !0,
              gotrue_meta_security: { captcha_token: n?.captchaToken },
              code_challenge: r,
              code_challenge_method: i,
            },
            redirectTo: n?.emailRedirectTo,
          });
          return this._returnResult({ data: { user: null, session: null }, error: a });
        }
        if (`phone` in e) {
          let { phone: t, options: n } = e,
            { data: r, error: i } = await $(this.fetch, `POST`, `${this.url}/otp`, {
              headers: this.headers,
              body: {
                phone: t,
                data: n?.data ?? {},
                create_user: n?.shouldCreateUser ?? !0,
                gotrue_meta_security: { captcha_token: n?.captchaToken },
                channel: n?.channel ?? `sms`,
              },
            });
          return this._returnResult({
            data: { user: null, session: null, messageId: r?.message_id },
            error: i,
          });
        }
        throw new Ud(`You must provide either an email or phone number.`);
      } catch (e) {
        if ((await Q(this.storage, `${this.storageKey}-code-verifier`), Z(e)))
          return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async verifyOtp(e) {
      try {
        let t, n;
        `options` in e && ((t = e.options?.redirectTo), (n = e.options?.captchaToken));
        let { data: r, error: i } = await $(this.fetch, `POST`, `${this.url}/verify`, {
          headers: this.headers,
          body: Object.assign(Object.assign({}, e), { gotrue_meta_security: { captcha_token: n } }),
          redirectTo: t,
          xform: qf,
        });
        if (i) throw i;
        if (!r) throw Error(`An error occurred on token verification.`);
        let a = r.session,
          o = r.user;
        return (
          a?.access_token &&
            (await this._saveSession(a),
            await this._notifyAllSubscribers(
              e.type == `recovery` ? `PASSWORD_RECOVERY` : `SIGNED_IN`,
              a,
            )),
          this._returnResult({ data: { user: o, session: a }, error: null })
        );
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async signInWithSSO(e) {
      try {
        let t = null,
          n = null;
        this.flowType === `pkce` && ([t, n] = await jf(this.storage, this.storageKey));
        let r = await $(this.fetch, `POST`, `${this.url}/sso`, {
          body: Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign({}, `providerId` in e ? { provider_id: e.providerId } : null),
                  `domain` in e ? { domain: e.domain } : null,
                ),
                { redirect_to: e.options?.redirectTo ?? void 0 },
              ),
              e?.options?.captchaToken
                ? { gotrue_meta_security: { captcha_token: e.options.captchaToken } }
                : null,
            ),
            { skip_http_redirect: !0, code_challenge: t, code_challenge_method: n },
          ),
          headers: this.headers,
          xform: Xf,
        });
        return (
          r.data?.url &&
            hf() &&
            !e.options?.skipBrowserRedirect &&
            window.location.assign(r.data.url),
          this._returnResult(r)
        );
      } catch (e) {
        if ((await Q(this.storage, `${this.storageKey}-code-verifier`), Z(e)))
          return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async reauthenticate() {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._reauthenticate()
          : await this._acquireLock(
              this.lockAcquireTimeout,
              async () => await this._reauthenticate(),
            )
      );
    }
    async _reauthenticate() {
      try {
        return await this._useSession(async (e) => {
          let {
            data: { session: t },
            error: n,
          } = e;
          if (n) throw n;
          if (!t) throw new Bd();
          let { error: r } = await $(this.fetch, `GET`, `${this.url}/reauthenticate`, {
            headers: this.headers,
            jwt: t.access_token,
          });
          return this._returnResult({ data: { user: null, session: null }, error: r });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async resend(e) {
      try {
        let t = `${this.url}/resend`;
        if (`email` in e) {
          let { email: n, type: r, options: i } = e,
            a = null,
            o = null;
          this.flowType === `pkce` && ([a, o] = await jf(this.storage, this.storageKey));
          let { error: s } = await $(this.fetch, `POST`, t, {
            headers: this.headers,
            body: {
              email: n,
              type: r,
              gotrue_meta_security: { captcha_token: i?.captchaToken },
              code_challenge: a,
              code_challenge_method: o,
            },
            redirectTo: i?.emailRedirectTo,
          });
          return (
            s && (await Q(this.storage, `${this.storageKey}-code-verifier`)),
            this._returnResult({ data: { user: null, session: null }, error: s })
          );
        } else if (`phone` in e) {
          let { phone: n, type: r, options: i } = e,
            { data: a, error: o } = await $(this.fetch, `POST`, t, {
              headers: this.headers,
              body: { phone: n, type: r, gotrue_meta_security: { captcha_token: i?.captchaToken } },
            });
          return this._returnResult({
            data: { user: null, session: null, messageId: a?.message_id },
            error: o,
          });
        }
        throw new Ud(`You must provide either an email or phone number and a type`);
      } catch (e) {
        if ((await Q(this.storage, `${this.storageKey}-code-verifier`), Z(e)))
          return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async getSession() {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._useSession(async (e) => e)
          : await this._acquireLock(this.lockAcquireTimeout, async () =>
              this._useSession(async (e) => e),
            )
      );
    }
    async _acquireLock(e, t) {
      this._debug(`#_acquireLock`, `begin`, e);
      try {
        if (this.lockAcquired) {
          let e = this.pendingInLock.length
              ? this.pendingInLock[this.pendingInLock.length - 1]
              : Promise.resolve(),
            n = (async () => (await e, await t()))();
          return (
            this.pendingInLock.push(
              (async () => {
                try {
                  await n;
                } catch {}
              })(),
            ),
            n
          );
        }
        return await this.lock(`lock:${this.storageKey}`, e, async () => {
          this._debug(`#_acquireLock`, `lock acquired for storage key`, this.storageKey);
          try {
            this.lockAcquired = !0;
            let e = t();
            for (
              this.pendingInLock.push(
                (async () => {
                  try {
                    await e;
                  } catch {}
                })(),
              ),
                await e;
              this.pendingInLock.length;
            ) {
              let e = [...this.pendingInLock];
              (await Promise.all(e), this.pendingInLock.splice(0, e.length));
            }
            return await e;
          } finally {
            (this._debug(`#_acquireLock`, `lock released for storage key`, this.storageKey),
              (this.lockAcquired = !1));
          }
        });
      } finally {
        this._debug(`#_acquireLock`, `end`);
      }
    }
    async _useSession(e) {
      this._debug(`#_useSession`, `begin`);
      try {
        return await e(await this.__loadSession());
      } finally {
        this._debug(`#_useSession`, `end`);
      }
    }
    async __loadSession() {
      (this._debug(`#__loadSession()`, `begin`),
        this.lock != null &&
          !this.lockAcquired &&
          this._debug(`#__loadSession()`, `used outside of an acquired lock!`, Error().stack));
      try {
        let e = null,
          t = await Sf(this.storage, this.storageKey);
        if (
          (this._debug(`#getSession()`, `session from storage`, t),
          t !== null &&
            (this._isValidSession(t)
              ? (e = t)
              : (this._debug(`#getSession()`, `session from storage is not valid`),
                await this._removeSession())),
          !e)
        )
          return { data: { session: null }, error: null };
        let n = e.expires_at ? e.expires_at * 1e3 - Date.now() < Od : !1;
        if (
          (this._debug(
            `#__loadSession()`,
            `session has${n ? `` : ` not`} expired`,
            `expires_at`,
            e.expires_at,
          ),
          !n)
        ) {
          if (this.userStorage) {
            let t = await Sf(this.userStorage, this.storageKey + `-user`);
            t?.user ? (e.user = t.user) : (e.user = zf());
          }
          if (this.storage.isServer && e.user && !e.user.__isUserNotAvailableProxy) {
            let t = { value: this.suppressGetSessionWarning };
            ((e.user = Bf(e.user, t)), t.value && (this.suppressGetSessionWarning = !0));
          }
          return { data: { session: e }, error: null };
        }
        let { data: r, error: i } = await this._callRefreshToken(e.refresh_token);
        return i
          ? this._returnResult({ data: { session: null }, error: i })
          : this._returnResult({ data: { session: r }, error: null });
      } finally {
        this._debug(`#__loadSession()`, `end`);
      }
    }
    async getUser(e) {
      if (e) return await this._getUser(e);
      await this.initializePromise;
      let t;
      return (
        (t =
          this.lock == null
            ? await this._getUser()
            : await this._acquireLock(this.lockAcquireTimeout, async () => await this._getUser())),
        t.data.user && (this.suppressGetSessionWarning = !0),
        t
      );
    }
    async _getUser(e) {
      try {
        return e
          ? await $(this.fetch, `GET`, `${this.url}/user`, {
              headers: this.headers,
              jwt: e,
              xform: Yf,
            })
          : await this._useSession(async (e) => {
              let { data: t, error: n } = e;
              if (n) throw n;
              return !t.session?.access_token && !this.hasCustomAuthorizationHeader
                ? { data: { user: null }, error: new Bd() }
                : await $(this.fetch, `GET`, `${this.url}/user`, {
                    headers: this.headers,
                    jwt: t.session?.access_token ?? void 0,
                    xform: Yf,
                  });
            });
      } catch (e) {
        if (Z(e))
          return (
            Vd(e) &&
              (await this._removeSession(),
              await Q(this.storage, `${this.storageKey}-code-verifier`)),
            this._returnResult({ data: { user: null }, error: e })
          );
        throw e;
      }
    }
    async updateUser(e, t = {}) {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._updateUser(e, t)
          : await this._acquireLock(
              this.lockAcquireTimeout,
              async () => await this._updateUser(e, t),
            )
      );
    }
    async _updateUser(e, t = {}) {
      try {
        return await this._useSession(async (n) => {
          let { data: r, error: i } = n;
          if (i) throw i;
          if (!r.session) throw new Bd();
          let a = r.session,
            o = null,
            s = null;
          this.flowType === `pkce` &&
            e.email != null &&
            ([o, s] = await jf(this.storage, this.storageKey));
          let { data: c, error: l } = await $(this.fetch, `PUT`, `${this.url}/user`, {
            headers: this.headers,
            redirectTo: t?.emailRedirectTo,
            body: Object.assign(Object.assign({}, e), {
              code_challenge: o,
              code_challenge_method: s,
            }),
            jwt: a.access_token,
            xform: Yf,
          });
          if (l) throw l;
          return (
            (a.user = c.user),
            await this._saveSession(a),
            await this._notifyAllSubscribers(`USER_UPDATED`, a),
            this._returnResult({ data: { user: a.user }, error: null })
          );
        });
      } catch (e) {
        if ((await Q(this.storage, `${this.storageKey}-code-verifier`), Z(e)))
          return this._returnResult({ data: { user: null }, error: e });
        throw e;
      }
    }
    async setSession(e) {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._setSession(e)
          : await this._acquireLock(this.lockAcquireTimeout, async () => await this._setSession(e))
      );
    }
    async _setSession(e) {
      try {
        if (!e.access_token || !e.refresh_token) throw new Bd();
        let t = Date.now() / 1e3,
          n = t,
          r = !0,
          i = null,
          { payload: a } = wf(e.access_token);
        if ((a.exp && ((n = a.exp), (r = n <= t)), r)) {
          let { data: t, error: n } = await this._callRefreshToken(e.refresh_token);
          if (n) return this._returnResult({ data: { user: null, session: null }, error: n });
          if (!t) return { data: { user: null, session: null }, error: null };
          i = t;
        } else {
          let { data: r, error: a } = await this._getUser(e.access_token);
          if (a) return this._returnResult({ data: { user: null, session: null }, error: a });
          ((i = {
            access_token: e.access_token,
            refresh_token: e.refresh_token,
            user: r.user,
            token_type: `bearer`,
            expires_in: n - t,
            expires_at: n,
          }),
            await this._saveSession(i),
            await this._notifyAllSubscribers(`SIGNED_IN`, i));
        }
        return this._returnResult({ data: { user: i.user, session: i }, error: null });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: { session: null, user: null }, error: e });
        throw e;
      }
    }
    async refreshSession(e) {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._refreshSession(e)
          : await this._acquireLock(
              this.lockAcquireTimeout,
              async () => await this._refreshSession(e),
            )
      );
    }
    async _refreshSession(e) {
      try {
        return await this._useSession(async (t) => {
          if (!e) {
            let { data: n, error: r } = t;
            if (r) throw r;
            e = n.session ?? void 0;
          }
          if (!e?.refresh_token) throw new Bd();
          let { data: n, error: r } = await this._callRefreshToken(e.refresh_token);
          return r
            ? this._returnResult({ data: { user: null, session: null }, error: r })
            : n
              ? this._returnResult({ data: { user: n.user, session: n }, error: null })
              : this._returnResult({ data: { user: null, session: null }, error: null });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: { user: null, session: null }, error: e });
        throw e;
      }
    }
    async _getSessionFromURL(e, t) {
      try {
        if (!hf()) throw new Wd(`No browser detected.`);
        if (e.error || e.error_description || e.error_code)
          throw new Wd(e.error_description || `Error in URL with unspecified error_description`, {
            error: e.error || `unspecified_error`,
            code: e.error_code || `unspecified_code`,
          });
        switch (t) {
          case `implicit`:
            if (this.flowType === `pkce`) throw new Kd(`Not a valid PKCE flow url.`);
            break;
          case `pkce`:
            if (this.flowType === `implicit`) throw new Wd(`Not a valid implicit grant flow url.`);
            break;
          default:
        }
        if (t === `pkce`) {
          if ((this._debug(`#_initialize()`, `begin`, `is PKCE flow`, !0), !e.code))
            throw new Kd(`No code detected.`);
          let { data: t, error: n } = await this._exchangeCodeForSession(e.code);
          if (n) throw n;
          let r = new URL(window.location.href);
          return (
            r.searchParams.delete(`code`),
            window.history.replaceState(window.history.state, ``, r.toString()),
            { data: { session: t.session, redirectType: t.redirectType ?? null }, error: null }
          );
        }
        let {
          provider_token: n,
          provider_refresh_token: r,
          access_token: i,
          refresh_token: a,
          expires_in: o,
          expires_at: s,
          token_type: c,
        } = e;
        if (!i || !o || !a || !c) throw new Wd(`No session defined in URL`);
        let l = Math.round(Date.now() / 1e3),
          u = parseInt(o),
          d = l + u;
        s && (d = parseInt(s));
        let f = d - l;
        f * 1e3 <= 3e4 &&
          console.warn(
            `@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${u}s`,
          );
        let p = d - u;
        l - p >= 120
          ? console.warn(
              `@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale`,
              p,
              d,
              l,
            )
          : l - p < 0 &&
            console.warn(
              `@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew`,
              p,
              d,
              l,
            );
        let { data: m, error: h } = await this._getUser(i);
        if (h) throw h;
        let g = {
          provider_token: n,
          provider_refresh_token: r,
          access_token: i,
          expires_in: u,
          expires_at: d,
          refresh_token: a,
          token_type: c,
          user: m.user,
        };
        return (
          (window.location.hash = ``),
          this._debug(`#_getSessionFromURL()`, `clearing window.location.hash`),
          this._returnResult({ data: { session: g, redirectType: e.type }, error: null })
        );
      } catch (e) {
        if (Z(e))
          return this._returnResult({ data: { session: null, redirectType: null }, error: e });
        throw e;
      }
    }
    _isImplicitGrantCallback(e) {
      return typeof this.detectSessionInUrl == `function`
        ? this.detectSessionInUrl(new URL(window.location.href), e)
        : !!(e.access_token || e.error || e.error_description || e.error_code);
    }
    async _isPKCECallback(e) {
      let t = await Sf(this.storage, `${this.storageKey}-code-verifier`);
      return !!(e.code && t);
    }
    async signOut(e = { scope: `global` }) {
      return (
        await this.initializePromise,
        this.lock == null
          ? await this._signOut(e)
          : await this._acquireLock(this.lockAcquireTimeout, async () => await this._signOut(e))
      );
    }
    async _signOut({ scope: e } = { scope: `global` }) {
      return await this._useSession(async (t) => {
        let { data: n, error: r } = t;
        if (r && !Vd(r)) return this._returnResult({ error: r });
        let i = n.session?.access_token;
        if (i) {
          let { error: t } = await this.admin.signOut(i, e);
          if (
            t &&
            !((Ld(t) && (t.status === 404 || t.status === 401 || t.status === 403)) || Vd(t))
          )
            return this._returnResult({ error: t });
        }
        return (
          e !== `others` &&
            (await this._removeSession(),
            await Q(this.storage, `${this.storageKey}-code-verifier`)),
          this._returnResult({ error: null })
        );
      });
    }
    onAuthStateChange(e) {
      let t = mf(),
        n = {
          id: t,
          callback: e,
          unsubscribe: () => {
            (this._debug(`#unsubscribe()`, `state change callback with id removed`, t),
              this.stateChangeEmitters.delete(t));
          },
        };
      return (
        this._debug(`#onAuthStateChange()`, `registered callback with id`, t),
        this.stateChangeEmitters.set(t, n),
        (async () => {
          (await this.initializePromise,
            this.lock == null
              ? await this._emitInitialSession(t)
              : await this._acquireLock(this.lockAcquireTimeout, async () => {
                  this._emitInitialSession(t);
                }));
        })(),
        { data: { subscription: n } }
      );
    }
    async _emitInitialSession(e) {
      return await this._useSession(async (t) => {
        try {
          let {
            data: { session: n },
            error: r,
          } = t;
          if (r) throw r;
          (await this.stateChangeEmitters.get(e)?.callback(`INITIAL_SESSION`, n),
            this._debug(`INITIAL_SESSION`, `callback id`, e, `session`, n));
        } catch (t) {
          (await this.stateChangeEmitters.get(e)?.callback(`INITIAL_SESSION`, null),
            this._debug(`INITIAL_SESSION`, `callback id`, e, `error`, t),
            Vd(t) ? console.warn(t) : console.error(t));
        }
      });
    }
    async resetPasswordForEmail(e, t = {}) {
      let n = null,
        r = null;
      this.flowType === `pkce` && ([n, r] = await jf(this.storage, this.storageKey, !0));
      try {
        return await $(this.fetch, `POST`, `${this.url}/recover`, {
          body: {
            email: e,
            code_challenge: n,
            code_challenge_method: r,
            gotrue_meta_security: { captcha_token: t.captchaToken },
          },
          headers: this.headers,
          redirectTo: t.redirectTo,
        });
      } catch (e) {
        if ((await Q(this.storage, `${this.storageKey}-code-verifier`), Z(e)))
          return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async getUserIdentities() {
      try {
        let { data: e, error: t } = await this.getUser();
        if (t) throw t;
        return this._returnResult({ data: { identities: e.user.identities ?? [] }, error: null });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async linkIdentity(e) {
      return `token` in e ? this.linkIdentityIdToken(e) : this.linkIdentityOAuth(e);
    }
    async linkIdentityOAuth(e) {
      try {
        let { data: t, error: n } = await this._useSession(async (t) => {
          let { data: n, error: r } = t;
          if (r) throw r;
          let i = await this._getUrlForProvider(
            `${this.url}/user/identities/authorize`,
            e.provider,
            {
              redirectTo: e.options?.redirectTo,
              scopes: e.options?.scopes,
              queryParams: e.options?.queryParams,
              skipBrowserRedirect: !0,
            },
          );
          return await $(this.fetch, `GET`, i, {
            headers: this.headers,
            jwt: n.session?.access_token ?? void 0,
          });
        });
        if (n) throw n;
        return (
          hf() && !e.options?.skipBrowserRedirect && window.location.assign(t?.url),
          this._returnResult({ data: { provider: e.provider, url: t?.url }, error: null })
        );
      } catch (t) {
        if (Z(t))
          return this._returnResult({ data: { provider: e.provider, url: null }, error: t });
        throw t;
      }
    }
    async linkIdentityIdToken(e) {
      return await this._useSession(async (t) => {
        try {
          let {
            error: n,
            data: { session: r },
          } = t;
          if (n) throw n;
          let { options: i, provider: a, token: o, access_token: s, nonce: c } = e,
            { data: l, error: u } = await $(
              this.fetch,
              `POST`,
              `${this.url}/token?grant_type=id_token`,
              {
                headers: this.headers,
                jwt: r?.access_token ?? void 0,
                body: {
                  provider: a,
                  id_token: o,
                  access_token: s,
                  nonce: c,
                  link_identity: !0,
                  gotrue_meta_security: { captcha_token: i?.captchaToken },
                },
                xform: qf,
              },
            );
          return u
            ? this._returnResult({ data: { user: null, session: null }, error: u })
            : !l || !l.session || !l.user
              ? this._returnResult({ data: { user: null, session: null }, error: new Hd() })
              : (l.session &&
                  (await this._saveSession(l.session),
                  await this._notifyAllSubscribers(`USER_UPDATED`, l.session)),
                this._returnResult({ data: l, error: u }));
        } catch (e) {
          if ((await Q(this.storage, `${this.storageKey}-code-verifier`), Z(e)))
            return this._returnResult({ data: { user: null, session: null }, error: e });
          throw e;
        }
      });
    }
    async unlinkIdentity(e) {
      try {
        return await this._useSession(async (t) => {
          let { data: n, error: r } = t;
          if (r) throw r;
          return await $(this.fetch, `DELETE`, `${this.url}/user/identities/${e.identity_id}`, {
            headers: this.headers,
            jwt: n.session?.access_token ?? void 0,
          });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _refreshAccessToken(e) {
      let t = `#_refreshAccessToken()`;
      this._debug(t, `begin`);
      try {
        let n = Date.now();
        return await Ef(
          async (n) => (
            n > 0 && (await Tf(200 * 2 ** (n - 1))),
            this._debug(t, `refreshing attempt`, n),
            await $(this.fetch, `POST`, `${this.url}/token?grant_type=refresh_token`, {
              body: { refresh_token: e },
              headers: this.headers,
              xform: qf,
            })
          ),
          (e, t) => {
            let r = 200 * 2 ** e;
            return t && Yd(t) && Date.now() + r - n < 3e4;
          },
        );
      } catch (e) {
        if ((this._debug(t, `error`, e), Z(e)))
          return this._returnResult({ data: { session: null, user: null }, error: e });
        throw e;
      } finally {
        this._debug(t, `end`);
      }
    }
    _isValidSession(e) {
      return (
        typeof e == `object` &&
        !!e &&
        `access_token` in e &&
        `refresh_token` in e &&
        `expires_at` in e
      );
    }
    async _handleProviderSignIn(e, t) {
      let n = await this._getUrlForProvider(`${this.url}/authorize`, e, {
        redirectTo: t.redirectTo,
        scopes: t.scopes,
        queryParams: t.queryParams,
      });
      return (
        this._debug(`#_handleProviderSignIn()`, `provider`, e, `options`, t, `url`, n),
        hf() && !t.skipBrowserRedirect && window.location.assign(n),
        { data: { provider: e, url: n }, error: null }
      );
    }
    async _recoverAndRefresh() {
      let e = `#_recoverAndRefresh()`;
      this._debug(e, `begin`);
      try {
        let t = await Sf(this.storage, this.storageKey);
        if (t && this.userStorage) {
          let e = await Sf(this.userStorage, this.storageKey + `-user`);
          (!this.storage.isServer &&
            Object.is(this.storage, this.userStorage) &&
            !e &&
            ((e = { user: t.user }), await xf(this.userStorage, this.storageKey + `-user`, e)),
            (t.user = e?.user ?? zf()));
        } else if (t && !t.user && !t.user) {
          let e = await Sf(this.storage, this.storageKey + `-user`);
          e && e?.user
            ? ((t.user = e.user),
              await Q(this.storage, this.storageKey + `-user`),
              await xf(this.storage, this.storageKey, t))
            : (t.user = zf());
        }
        if ((this._debug(e, `session from storage`, t), !this._isValidSession(t))) {
          (this._debug(e, `session is not valid`), t !== null && (await this._removeSession()));
          return;
        }
        let n = (t.expires_at ?? 1 / 0) * 1e3 - Date.now() < Od;
        if ((this._debug(e, `session has${n ? `` : ` not`} expired with margin of ${Od}s`), n)) {
          if (this.autoRefreshToken && t.refresh_token) {
            let { error: n } = await this._callRefreshToken(t.refresh_token);
            n &&
              (Zd(n)
                ? this._debug(e, `refresh discarded by commit guard`, n)
                : (this._debug(e, `refresh failed`, n),
                  Yd(n) ||
                    (this._debug(
                      e,
                      `refresh failed with a non-retryable error, removing the session`,
                      n,
                    ),
                    await this._removeSession())));
          }
        } else if (t.user && t.user.__isUserNotAvailableProxy === !0)
          try {
            let { data: n, error: r } = await this._getUser(t.access_token);
            !r && n?.user
              ? ((t.user = n.user),
                await this._saveSession(t),
                await this._notifyAllSubscribers(`SIGNED_IN`, t))
              : this._debug(e, `could not get user data, skipping SIGNED_IN notification`);
          } catch (t) {
            (console.error(`Error getting user data:`, t),
              this._debug(e, `error getting user data, skipping SIGNED_IN notification`, t));
          }
        else await this._notifyAllSubscribers(`SIGNED_IN`, t);
      } catch (t) {
        (this._debug(e, `error`, t), console.error(t));
        return;
      } finally {
        this._debug(e, `end`);
      }
    }
    async _callRefreshToken(e) {
      var t, n;
      if (!e) throw new Bd();
      if (this.refreshingDeferred) return this.refreshingDeferred.promise;
      let r = `#_callRefreshToken()`;
      this._debug(r, `begin`);
      try {
        this.refreshingDeferred = new Cf();
        let t = await Sf(this.storage, this.storageKey),
          { data: n, error: i } = await this._refreshAccessToken(e);
        if (i) throw i;
        if (!n.session) throw new Bd();
        let a = await Sf(this.storage, this.storageKey);
        if (t !== null && (a === null || a.refresh_token !== t.refresh_token)) {
          this._debug(
            r,
            `commit guard: storage changed since refresh started, discarding rotated tokens`,
            { startedWith: `present`, nowHolds: a ? `replaced` : `cleared` },
          );
          let e = { data: null, error: new Xd() };
          return (this.refreshingDeferred.resolve(e), e);
        }
        let o = this._sessionRemovalEpoch;
        if ((await this._saveSession(n.session), this._sessionRemovalEpoch !== o)) {
          (this._debug(
            r,
            `commit guard (post-save): _removeSession ran during _saveSession, undoing write`,
          ),
            await Q(this.storage, this.storageKey),
            this.userStorage && (await Q(this.userStorage, this.storageKey + `-user`)));
          let e = { data: null, error: new Xd() };
          return (this.refreshingDeferred.resolve(e), e);
        }
        await this._notifyAllSubscribers(`TOKEN_REFRESHED`, n.session);
        let s = { data: n.session, error: null };
        return (this.refreshingDeferred.resolve(s), s);
      } catch (e) {
        if ((this._debug(r, `error`, e), Z(e))) {
          let n = { data: null, error: e };
          return (
            Yd(e) || (await this._removeSession()),
            (t = this.refreshingDeferred) == null || t.resolve(n),
            n
          );
        }
        throw ((n = this.refreshingDeferred) == null || n.reject(e), e);
      } finally {
        ((this.refreshingDeferred = null), this._debug(r, `end`));
      }
    }
    async _notifyAllSubscribers(e, t, n = !0) {
      let r = `#_notifyAllSubscribers(${e})`;
      this._debug(r, `begin`, t, `broadcast = ${n}`);
      try {
        this.broadcastChannel && n && this.broadcastChannel.postMessage({ event: e, session: t });
        let r = [],
          i = Array.from(this.stateChangeEmitters.values()).map(async (n) => {
            try {
              await n.callback(e, t);
            } catch (e) {
              r.push(e);
            }
          });
        if ((await Promise.all(i), r.length > 0)) {
          for (let e = 0; e < r.length; e += 1) console.error(r[e]);
          throw r[0];
        }
      } finally {
        this._debug(r, `end`);
      }
    }
    async _saveSession(e) {
      (this._debug(`#_saveSession()`, e),
        (this.suppressGetSessionWarning = !0),
        await Q(this.storage, `${this.storageKey}-code-verifier`));
      let t = Object.assign({}, e),
        n = t.user && t.user.__isUserNotAvailableProxy === !0;
      if (this.userStorage) {
        !n && t.user && (await xf(this.userStorage, this.storageKey + `-user`, { user: t.user }));
        let e = Object.assign({}, t);
        delete e.user;
        let r = Vf(e);
        await xf(this.storage, this.storageKey, r);
      } else {
        let e = Vf(t);
        await xf(this.storage, this.storageKey, e);
      }
    }
    async _removeSession() {
      ((this._sessionRemovalEpoch += 1),
        this._debug(`#_removeSession()`),
        (this.suppressGetSessionWarning = !1),
        await Q(this.storage, this.storageKey),
        await Q(this.storage, this.storageKey + `-code-verifier`),
        await Q(this.storage, this.storageKey + `-user`),
        this.userStorage && (await Q(this.userStorage, this.storageKey + `-user`)),
        await this._notifyAllSubscribers(`SIGNED_OUT`, null));
    }
    _removeVisibilityChangedCallback() {
      this._debug(`#_removeVisibilityChangedCallback()`);
      let e = this.visibilityChangedCallback;
      this.visibilityChangedCallback = null;
      try {
        e &&
          hf() &&
          window != null &&
          window.removeEventListener &&
          window.removeEventListener(`visibilitychange`, e);
      } catch (e) {
        console.error(`removing visibilitychange callback failed`, e);
      }
    }
    async _startAutoRefresh() {
      (await this._stopAutoRefresh(), this._debug(`#_startAutoRefresh()`));
      let e = setInterval(() => this._autoRefreshTokenTick(), Dd);
      ((this.autoRefreshTicker = e),
        e && typeof e == `object` && typeof e.unref == `function`
          ? e.unref()
          : typeof Deno < `u` && typeof Deno.unrefTimer == `function` && Deno.unrefTimer(e));
      let t = setTimeout(async () => {
        (await this.initializePromise, await this._autoRefreshTokenTick());
      }, 0);
      ((this.autoRefreshTickTimeout = t),
        t && typeof t == `object` && typeof t.unref == `function`
          ? t.unref()
          : typeof Deno < `u` && typeof Deno.unrefTimer == `function` && Deno.unrefTimer(t));
    }
    async _stopAutoRefresh() {
      this._debug(`#_stopAutoRefresh()`);
      let e = this.autoRefreshTicker;
      ((this.autoRefreshTicker = null), e && clearInterval(e));
      let t = this.autoRefreshTickTimeout;
      ((this.autoRefreshTickTimeout = null), t && clearTimeout(t));
    }
    async startAutoRefresh() {
      (this._removeVisibilityChangedCallback(), await this._startAutoRefresh());
    }
    async stopAutoRefresh() {
      (this._removeVisibilityChangedCallback(), await this._stopAutoRefresh());
    }
    async dispose() {
      var e;
      (this._removeVisibilityChangedCallback(),
        await this._stopAutoRefresh(),
        (e = this.broadcastChannel) == null || e.close(),
        (this.broadcastChannel = null),
        this.stateChangeEmitters.clear());
    }
    async _autoRefreshTokenTick() {
      if ((this._debug(`#_autoRefreshTokenTick()`, `begin`), this.lock != null)) {
        try {
          await this._acquireLock(0, async () => {
            try {
              let e = Date.now();
              try {
                return await this._useSession(async (t) => {
                  let {
                    data: { session: n },
                  } = t;
                  if (!n || !n.refresh_token || !n.expires_at) {
                    this._debug(`#_autoRefreshTokenTick()`, `no session`);
                    return;
                  }
                  let r = Math.floor((n.expires_at * 1e3 - e) / Dd);
                  (this._debug(
                    `#_autoRefreshTokenTick()`,
                    `access token expires in ${r} ticks, a tick lasts ${Dd}ms, refresh threshold is 3 ticks`,
                  ),
                    r <= 3 && (await this._callRefreshToken(n.refresh_token)));
                });
              } catch (e) {
                console.error(
                  `Auto refresh tick failed with error. This is likely a transient error.`,
                  e,
                );
              }
            } finally {
              this._debug(`#_autoRefreshTokenTick()`, `end`);
            }
          });
        } catch (e) {
          if (e instanceof rp) this._debug(`auto refresh token tick lock not available`);
          else throw e;
        }
        return;
      }
      if (this.refreshingDeferred !== null) {
        this._debug(`#_autoRefreshTokenTick()`, `refresh already in flight, skipping`);
        return;
      }
      try {
        let e = Date.now();
        try {
          await this._useSession(async (t) => {
            let {
              data: { session: n },
            } = t;
            if (!n || !n.refresh_token || !n.expires_at) {
              this._debug(`#_autoRefreshTokenTick()`, `no session`);
              return;
            }
            let r = Math.floor((n.expires_at * 1e3 - e) / Dd);
            (this._debug(
              `#_autoRefreshTokenTick()`,
              `access token expires in ${r} ticks, a tick lasts ${Dd}ms, refresh threshold is 3 ticks`,
            ),
              r <= 3 && (await this._callRefreshToken(n.refresh_token)));
          });
        } catch (e) {
          console.error(
            `Auto refresh tick failed with error. This is likely a transient error.`,
            e,
          );
        }
      } finally {
        this._debug(`#_autoRefreshTokenTick()`, `end`);
      }
    }
    async _handleVisibilityChange() {
      if (
        (this._debug(`#_handleVisibilityChange()`),
        !hf() || !(window != null && window.addEventListener))
      )
        return (this.autoRefreshToken && this.startAutoRefresh(), !1);
      try {
        ((this.visibilityChangedCallback = async () => {
          try {
            await this._onVisibilityChanged(!1);
          } catch (e) {
            this._debug(`#visibilityChangedCallback`, `error`, e);
          }
        }),
          window == null ||
            window.addEventListener(`visibilitychange`, this.visibilityChangedCallback),
          await this._onVisibilityChanged(!0));
      } catch (e) {
        console.error(`_handleVisibilityChange`, e);
      }
    }
    async _onVisibilityChanged(e) {
      let t = `#_onVisibilityChanged(${e})`;
      if (
        (this._debug(t, `visibilityState`, document.visibilityState),
        document.visibilityState === `visible`)
      ) {
        if ((this.autoRefreshToken && this._startAutoRefresh(), !e))
          if ((await this.initializePromise, this.lock != null))
            await this._acquireLock(this.lockAcquireTimeout, async () => {
              if (document.visibilityState !== `visible`) {
                this._debug(
                  t,
                  `acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting`,
                );
                return;
              }
              await this._recoverAndRefresh();
            });
          else {
            if (document.visibilityState !== `visible`) {
              this._debug(t, `visibilityState is no longer visible, skipping recovery`);
              return;
            }
            await this._recoverAndRefresh();
          }
      } else
        document.visibilityState === `hidden` && this.autoRefreshToken && this._stopAutoRefresh();
    }
    async _getUrlForProvider(e, t, n) {
      let r = [`provider=${encodeURIComponent(t)}`];
      if (
        (n?.redirectTo && r.push(`redirect_to=${encodeURIComponent(n.redirectTo)}`),
        n?.scopes && r.push(`scopes=${encodeURIComponent(n.scopes)}`),
        this.flowType === `pkce`)
      ) {
        let [e, t] = await jf(this.storage, this.storageKey),
          n = new URLSearchParams({
            code_challenge: `${encodeURIComponent(e)}`,
            code_challenge_method: `${encodeURIComponent(t)}`,
          });
        r.push(n.toString());
      }
      if (n?.queryParams) {
        let e = new URLSearchParams(n.queryParams);
        r.push(e.toString());
      }
      return (
        n?.skipBrowserRedirect && r.push(`skip_http_redirect=${n.skipBrowserRedirect}`),
        `${e}?${r.join(`&`)}`
      );
    }
    async _unenroll(e) {
      try {
        return await this._useSession(async (t) => {
          let { data: n, error: r } = t;
          return r
            ? this._returnResult({ data: null, error: r })
            : await $(this.fetch, `DELETE`, `${this.url}/factors/${e.factorId}`, {
                headers: this.headers,
                jwt: n?.session?.access_token,
              });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _enroll(e) {
      try {
        return await this._useSession(async (t) => {
          let { data: n, error: r } = t;
          if (r) return this._returnResult({ data: null, error: r });
          let i = Object.assign(
              { friendly_name: e.friendlyName, factor_type: e.factorType },
              e.factorType === `phone`
                ? { phone: e.phone }
                : e.factorType === `totp`
                  ? { issuer: e.issuer }
                  : {},
            ),
            { data: a, error: o } = await $(this.fetch, `POST`, `${this.url}/factors`, {
              body: i,
              headers: this.headers,
              jwt: n?.session?.access_token,
            });
          return o
            ? this._returnResult({ data: null, error: o })
            : (e.factorType === `totp` &&
                a.type === `totp` &&
                a?.totp?.qr_code &&
                (a.totp.qr_code = `data:image/svg+xml;utf-8,${a.totp.qr_code}`),
              this._returnResult({ data: a, error: null }));
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _verify(e) {
      let t = async () => {
        try {
          return await this._useSession(async (t) => {
            let { data: n, error: r } = t;
            if (r) return this._returnResult({ data: null, error: r });
            let i = Object.assign(
                { challenge_id: e.challengeId },
                `webauthn` in e
                  ? {
                      webauthn: Object.assign(Object.assign({}, e.webauthn), {
                        credential_response:
                          e.webauthn.type === `create`
                            ? gp(e.webauthn.credential_response)
                            : _p(e.webauthn.credential_response),
                      }),
                    }
                  : { code: e.code },
              ),
              { data: a, error: o } = await $(
                this.fetch,
                `POST`,
                `${this.url}/factors/${e.factorId}/verify`,
                { body: i, headers: this.headers, jwt: n?.session?.access_token },
              );
            return o
              ? this._returnResult({ data: null, error: o })
              : (await this._saveSession(
                  Object.assign({ expires_at: Math.round(Date.now() / 1e3) + a.expires_in }, a),
                ),
                await this._notifyAllSubscribers(`MFA_CHALLENGE_VERIFIED`, a),
                this._returnResult({ data: a, error: o }));
          });
        } catch (e) {
          if (Z(e)) return this._returnResult({ data: null, error: e });
          throw e;
        }
      };
      return this.lock == null ? t() : this._acquireLock(this.lockAcquireTimeout, t);
    }
    async _challenge(e) {
      let t = async () => {
        try {
          return await this._useSession(async (t) => {
            let { data: n, error: r } = t;
            if (r) return this._returnResult({ data: null, error: r });
            let i = await $(this.fetch, `POST`, `${this.url}/factors/${e.factorId}/challenge`, {
              body: e,
              headers: this.headers,
              jwt: n?.session?.access_token,
            });
            if (i.error) return i;
            let { data: a } = i;
            if (a.type !== `webauthn`) return { data: a, error: null };
            switch (a.webauthn.type) {
              case `create`:
                return {
                  data: Object.assign(Object.assign({}, a), {
                    webauthn: Object.assign(Object.assign({}, a.webauthn), {
                      credential_options: Object.assign(
                        Object.assign({}, a.webauthn.credential_options),
                        { publicKey: mp(a.webauthn.credential_options.publicKey) },
                      ),
                    }),
                  }),
                  error: null,
                };
              case `request`:
                return {
                  data: Object.assign(Object.assign({}, a), {
                    webauthn: Object.assign(Object.assign({}, a.webauthn), {
                      credential_options: Object.assign(
                        Object.assign({}, a.webauthn.credential_options),
                        { publicKey: hp(a.webauthn.credential_options.publicKey) },
                      ),
                    }),
                  }),
                  error: null,
                };
            }
          });
        } catch (e) {
          if (Z(e)) return this._returnResult({ data: null, error: e });
          throw e;
        }
      };
      return this.lock == null ? t() : this._acquireLock(this.lockAcquireTimeout, t);
    }
    async _challengeAndVerify(e) {
      let { data: t, error: n } = await this._challenge({ factorId: e.factorId });
      return n
        ? this._returnResult({ data: null, error: n })
        : await this._verify({ factorId: e.factorId, challengeId: t.id, code: e.code });
    }
    async _listFactors() {
      let {
        data: { user: e },
        error: t,
      } = await this.getUser();
      if (t) return { data: null, error: t };
      let n = { all: [], phone: [], totp: [], webauthn: [] };
      for (let t of e?.factors ?? [])
        (n.all.push(t), t.status === `verified` && n[t.factor_type].push(t));
      return { data: n, error: null };
    }
    async _getAuthenticatorAssuranceLevel(e) {
      if (e)
        try {
          let { payload: t } = wf(e),
            n = null;
          t.aal && (n = t.aal);
          let r = n,
            {
              data: { user: i },
              error: a,
            } = await this.getUser(e);
          if (a) return this._returnResult({ data: null, error: a });
          (i?.factors?.filter((e) => e.status === `verified`) ?? []).length > 0 && (r = `aal2`);
          let o = t.amr || [];
          return {
            data: { currentLevel: n, nextLevel: r, currentAuthenticationMethods: o },
            error: null,
          };
        } catch (e) {
          if (Z(e)) return this._returnResult({ data: null, error: e });
          throw e;
        }
      let {
        data: { session: t },
        error: n,
      } = await this.getSession();
      if (n) return this._returnResult({ data: null, error: n });
      if (!t)
        return {
          data: { currentLevel: null, nextLevel: null, currentAuthenticationMethods: [] },
          error: null,
        };
      let { payload: r } = wf(t.access_token),
        i = null;
      r.aal && (i = r.aal);
      let a = i;
      (t.user.factors?.filter((e) => e.status === `verified`) ?? []).length > 0 && (a = `aal2`);
      let o = r.amr || [];
      return {
        data: { currentLevel: i, nextLevel: a, currentAuthenticationMethods: o },
        error: null,
      };
    }
    async _getAuthorizationDetails(e) {
      try {
        return await this._useSession(async (t) => {
          let {
            data: { session: n },
            error: r,
          } = t;
          return r
            ? this._returnResult({ data: null, error: r })
            : n
              ? await $(this.fetch, `GET`, `${this.url}/oauth/authorizations/${e}`, {
                  headers: this.headers,
                  jwt: n.access_token,
                  xform: (e) => ({ data: e, error: null }),
                })
              : this._returnResult({ data: null, error: new Bd() });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _approveAuthorization(e, t) {
      try {
        return await this._useSession(async (n) => {
          let {
            data: { session: r },
            error: i,
          } = n;
          if (i) return this._returnResult({ data: null, error: i });
          if (!r) return this._returnResult({ data: null, error: new Bd() });
          let a = await $(this.fetch, `POST`, `${this.url}/oauth/authorizations/${e}/consent`, {
            headers: this.headers,
            jwt: r.access_token,
            body: { action: `approve` },
            xform: (e) => ({ data: e, error: null }),
          });
          return (
            a.data &&
              a.data.redirect_url &&
              hf() &&
              !t?.skipBrowserRedirect &&
              window.location.assign(a.data.redirect_url),
            a
          );
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _denyAuthorization(e, t) {
      try {
        return await this._useSession(async (n) => {
          let {
            data: { session: r },
            error: i,
          } = n;
          if (i) return this._returnResult({ data: null, error: i });
          if (!r) return this._returnResult({ data: null, error: new Bd() });
          let a = await $(this.fetch, `POST`, `${this.url}/oauth/authorizations/${e}/consent`, {
            headers: this.headers,
            jwt: r.access_token,
            body: { action: `deny` },
            xform: (e) => ({ data: e, error: null }),
          });
          return (
            a.data &&
              a.data.redirect_url &&
              hf() &&
              !t?.skipBrowserRedirect &&
              window.location.assign(a.data.redirect_url),
            a
          );
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _listOAuthGrants() {
      try {
        return await this._useSession(async (e) => {
          let {
            data: { session: t },
            error: n,
          } = e;
          return n
            ? this._returnResult({ data: null, error: n })
            : t
              ? await $(this.fetch, `GET`, `${this.url}/user/oauth/grants`, {
                  headers: this.headers,
                  jwt: t.access_token,
                  xform: (e) => ({ data: e, error: null }),
                })
              : this._returnResult({ data: null, error: new Bd() });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _revokeOAuthGrant(e) {
      try {
        return await this._useSession(async (t) => {
          let {
            data: { session: n },
            error: r,
          } = t;
          return r
            ? this._returnResult({ data: null, error: r })
            : n
              ? (await $(this.fetch, `DELETE`, `${this.url}/user/oauth/grants`, {
                  headers: this.headers,
                  jwt: n.access_token,
                  query: { client_id: e.clientId },
                  noResolveJson: !0,
                }),
                { data: {}, error: null })
              : this._returnResult({ data: null, error: new Bd() });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async fetchJwk(e, t = { keys: [] }) {
      let n = t.keys.find((t) => t.kid === e);
      if (n) return n;
      let r = Date.now();
      if (((n = this.jwks.keys.find((t) => t.kid === e)), n && this.jwks_cached_at + 6e5 > r))
        return n;
      let { data: i, error: a } = await $(this.fetch, `GET`, `${this.url}/.well-known/jwks.json`, {
        headers: this.headers,
      });
      if (a) throw a;
      return !i.keys ||
        i.keys.length === 0 ||
        ((this.jwks = i), (this.jwks_cached_at = r), (n = i.keys.find((t) => t.kid === e)), !n)
        ? null
        : n;
    }
    async getClaims(e, t = {}) {
      try {
        let n = e;
        if (!n) {
          let { data: e, error: t } = await this.getSession();
          if (t || !e.session) return this._returnResult({ data: null, error: t });
          n = e.session.access_token;
        }
        let {
          header: r,
          payload: i,
          signature: a,
          raw: { header: o, payload: s },
        } = wf(n);
        if (!t?.allowExpired)
          try {
            Pf(i.exp);
          } catch (e) {
            throw new $d(e instanceof Error ? e.message : `JWT validation failed`);
          }
        let c =
          !r.alg ||
          r.alg.startsWith(`HS`) ||
          !r.kid ||
          !(`crypto` in globalThis && `subtle` in globalThis.crypto)
            ? null
            : await this.fetchJwk(r.kid, t?.keys ? { keys: t.keys } : t?.jwks);
        if (!c) {
          let { error: e } = await this.getUser(n);
          if (e) throw e;
          return { data: { claims: i, header: r, signature: a }, error: null };
        }
        let l = Ff(r.alg),
          u = await crypto.subtle.importKey(`jwk`, c, l, !0, [`verify`]);
        if (!(await crypto.subtle.verify(l, u, a, df(`${o}.${s}`))))
          throw new $d(`Invalid JWT signature`);
        return { data: { claims: i, header: r, signature: a }, error: null };
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async signInWithPasskey(e) {
      Rf(this.experimental);
      try {
        if (!yp())
          return this._returnResult({
            data: null,
            error: new Rd(`Browser does not support WebAuthn`, null),
          });
        let { data: t, error: n } = await this._startPasskeyAuthentication({
          options: { captchaToken: e?.options?.captchaToken },
        });
        if (n || !t) return this._returnResult({ data: null, error: n });
        let { data: r, error: i } = await xp({
          publicKey: hp(t.options),
          signal: e?.options?.signal ?? pp.createNewAbortSignal(),
        });
        if (i || !r)
          return this._returnResult({
            data: null,
            error: i ?? new Rd(`WebAuthn ceremony failed`, null),
          });
        let a = _p(r);
        return this._verifyPasskeyAuthentication({ challengeId: t.challenge_id, credential: a });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async registerPasskey(e) {
      Rf(this.experimental);
      try {
        if (!yp())
          return this._returnResult({
            data: null,
            error: new Rd(`Browser does not support WebAuthn`, null),
          });
        let { data: t, error: n } = await this._startPasskeyRegistration();
        if (n || !t) return this._returnResult({ data: null, error: n });
        let { data: r, error: i } = await bp({
          publicKey: mp(t.options),
          signal: e?.options?.signal ?? pp.createNewAbortSignal(),
        });
        if (i || !r)
          return this._returnResult({
            data: null,
            error: i ?? new Rd(`WebAuthn ceremony failed`, null),
          });
        let a = gp(r);
        return this._verifyPasskeyRegistration({ challengeId: t.challenge_id, credential: a });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _startPasskeyRegistration() {
      Rf(this.experimental);
      try {
        return await this._useSession(async (e) => {
          let {
            data: { session: t },
            error: n,
          } = e;
          if (n) return this._returnResult({ data: null, error: n });
          if (!t) return this._returnResult({ data: null, error: new Bd() });
          let { data: r, error: i } = await $(
            this.fetch,
            `POST`,
            `${this.url}/passkeys/registration/options`,
            { headers: this.headers, jwt: t.access_token, body: {} },
          );
          return i
            ? this._returnResult({ data: null, error: i })
            : this._returnResult({ data: r, error: null });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _verifyPasskeyRegistration(e) {
      Rf(this.experimental);
      try {
        return await this._useSession(async (t) => {
          let {
            data: { session: n },
            error: r,
          } = t;
          if (r) return this._returnResult({ data: null, error: r });
          if (!n) return this._returnResult({ data: null, error: new Bd() });
          let { data: i, error: a } = await $(
            this.fetch,
            `POST`,
            `${this.url}/passkeys/registration/verify`,
            {
              headers: this.headers,
              jwt: n.access_token,
              body: { challenge_id: e.challengeId, credential: e.credential },
            },
          );
          return a
            ? this._returnResult({ data: null, error: a })
            : this._returnResult({ data: i, error: null });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _startPasskeyAuthentication(e) {
      Rf(this.experimental);
      try {
        let { data: t, error: n } = await $(
          this.fetch,
          `POST`,
          `${this.url}/passkeys/authentication/options`,
          {
            headers: this.headers,
            body: { gotrue_meta_security: { captcha_token: e?.options?.captchaToken } },
          },
        );
        return n
          ? this._returnResult({ data: null, error: n })
          : this._returnResult({ data: t, error: null });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _verifyPasskeyAuthentication(e) {
      Rf(this.experimental);
      try {
        let { data: t, error: n } = await $(
          this.fetch,
          `POST`,
          `${this.url}/passkeys/authentication/verify`,
          {
            headers: this.headers,
            body: { challenge_id: e.challengeId, credential: e.credential },
            xform: qf,
          },
        );
        return n
          ? this._returnResult({ data: null, error: n })
          : (t.session &&
              (await this._saveSession(t.session),
              await this._notifyAllSubscribers(`SIGNED_IN`, t.session)),
            this._returnResult({ data: t, error: null }));
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _listPasskeys() {
      Rf(this.experimental);
      try {
        return await this._useSession(async (e) => {
          let {
            data: { session: t },
            error: n,
          } = e;
          if (n) return this._returnResult({ data: null, error: n });
          if (!t) return this._returnResult({ data: null, error: new Bd() });
          let { data: r, error: i } = await $(this.fetch, `GET`, `${this.url}/passkeys`, {
            headers: this.headers,
            jwt: t.access_token,
            xform: (e) => ({ data: e, error: null }),
          });
          return i
            ? this._returnResult({ data: null, error: i })
            : this._returnResult({ data: r, error: null });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _updatePasskey(e) {
      Rf(this.experimental);
      try {
        return await this._useSession(async (t) => {
          let {
            data: { session: n },
            error: r,
          } = t;
          if (r) return this._returnResult({ data: null, error: r });
          if (!n) return this._returnResult({ data: null, error: new Bd() });
          let { data: i, error: a } = await $(
            this.fetch,
            `PATCH`,
            `${this.url}/passkeys/${e.passkeyId}`,
            { headers: this.headers, jwt: n.access_token, body: { friendly_name: e.friendlyName } },
          );
          return a
            ? this._returnResult({ data: null, error: a })
            : this._returnResult({ data: i, error: null });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
    async _deletePasskey(e) {
      Rf(this.experimental);
      try {
        return await this._useSession(async (t) => {
          let {
            data: { session: n },
            error: r,
          } = t;
          if (r) return this._returnResult({ data: null, error: r });
          if (!n) return this._returnResult({ data: null, error: new Bd() });
          let { error: i } = await $(this.fetch, `DELETE`, `${this.url}/passkeys/${e.passkeyId}`, {
            headers: this.headers,
            jwt: n.access_token,
            noResolveJson: !0,
          });
          return i
            ? this._returnResult({ data: null, error: i })
            : this._returnResult({ data: null, error: null });
        });
      } catch (e) {
        if (Z(e)) return this._returnResult({ data: null, error: e });
        throw e;
      }
    }
  };
Ap.nextInstanceID = {};
var jp = Ap,
  Mp = `modulepreload`,
  Np = function (e) {
    return `/` + e;
  },
  Pp = {},
  Fp = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e = document.getElementsByTagName(`link`),
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      r = o(
        t.map((t) => {
          if (((t = Np(t, n)), t in Pp)) return;
          Pp[t] = !0;
          let r = t.endsWith(`.css`),
            i = r ? `[rel="stylesheet"]` : ``;
          if (n)
            for (let n = e.length - 1; n >= 0; n--) {
              let i = e[n];
              if (i.href === t && (!r || i.rel === `stylesheet`)) return;
            }
          else if (document.querySelector(`link[href="${t}"]${i}`)) return;
          let o = document.createElement(`link`);
          if (
            ((o.rel = r ? `stylesheet` : Mp),
            r || (o.as = `script`),
            (o.crossOrigin = ``),
            (o.href = t),
            a && o.setAttribute(`nonce`, a),
            document.head.appendChild(o),
            r)
          )
            return new Promise((e, n) => {
              (o.addEventListener(`load`, e),
                o.addEventListener(`error`, () => n(Error(`Unable to preload CSS for ${t}`))));
            });
        }),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented)) throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  },
  Ip = `2.108.1`,
  Lp = ``,
  Rp;
typeof Deno < `u`
  ? ((Lp = `deno`), (Rp = Deno.version?.deno))
  : typeof document < `u`
    ? (Lp = `web`)
    : typeof navigator < `u` && navigator.product === `ReactNative`
      ? (Lp = `react-native`)
      : ((Lp = `node`), (Rp = typeof process < `u` ? process.version?.replace(/^v/, ``) : void 0));
var zp = [`runtime=${Lp}`];
Rp && zp.push(`runtime-version=${Rp}`);
var Bp = { headers: { "X-Client-Info": `supabase-js/${Ip}; ${zp.join(`; `)}` } },
  Vp = { schema: `public` },
  Hp = { autoRefreshToken: !0, persistSession: !0, detectSessionInUrl: !0, flowType: `implicit` },
  Up = {},
  Wp = { enabled: !1, respectSamplingDecision: !0 };
function Gp(e, t, n, r) {
  function i(e) {
    return e instanceof n
      ? e
      : new n(function (t) {
          t(e);
        });
  }
  return new (n ||= Promise)(function (n, a) {
    function o(e) {
      try {
        c(r.next(e));
      } catch (e) {
        a(e);
      }
    }
    function s(e) {
      try {
        c(r.throw(e));
      } catch (e) {
        a(e);
      }
    }
    function c(e) {
      e.done ? n(e.value) : i(e.value).then(o, s);
    }
    c((r = r.apply(e, t || [])).next());
  });
}
var Kp = null,
  qp = `@opentelemetry/api`;
function Jp() {
  return (Kp === null && (Kp = Fp(() => import(qp), []).catch(() => null)), Kp);
}
function Yp() {
  return Gp(this, void 0, void 0, function* () {
    try {
      let e = yield Jp();
      if (!e || !e.propagation || !e.context) return null;
      let t = {};
      e.propagation.inject(e.context.active(), t);
      let n = t.traceparent;
      return n ? { traceparent: n, tracestate: t.tracestate, baggage: t.baggage } : null;
    } catch {
      return null;
    }
  });
}
function Xp(e) {
  if (!e || typeof e != `string`) return null;
  let t = e.split(`-`);
  if (t.length !== 4) return null;
  let [n, r, i, a] = t;
  if (n.length !== 2 || r.length !== 32 || i.length !== 16 || a.length !== 2) return null;
  let o = /^[0-9a-f]+$/i;
  return !o.test(n) ||
    !o.test(r) ||
    !o.test(i) ||
    !o.test(a) ||
    r === `00000000000000000000000000000000` ||
    i === `0000000000000000`
    ? null
    : { version: n, traceId: r, parentId: i, traceFlags: a, isSampled: (parseInt(a, 16) & 1) == 1 };
}
function Zp(e, t) {
  if (!e || !t || t.length === 0) return !1;
  let n;
  if (e instanceof URL) n = e;
  else
    try {
      n = new URL(e);
    } catch {
      return !1;
    }
  for (let e of t)
    try {
      if (typeof e == `string`) {
        if (Qp(n.hostname, e)) return !0;
      } else if (e instanceof RegExp) {
        if (e.test(n.hostname)) return !0;
      } else if (typeof e == `function` && e(n)) return !0;
    } catch {
      continue;
    }
  return !1;
}
function Qp(e, t) {
  if (t === e) return !0;
  if (t.startsWith(`*.`)) {
    let n = t.slice(2);
    if (e.endsWith(n) && (e === n || e.endsWith(`.` + n))) return !0;
  }
  return !1;
}
function $p(e) {
  let t = [];
  try {
    let n = new URL(e);
    t.push(n.hostname);
  } catch {}
  return (t.push(`*.supabase.co`, `*.supabase.in`), t.push(`localhost`, `127.0.0.1`, `[::1]`), t);
}
function em(e) {
  "@babel/helpers - typeof";
  return (
    (em =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    em(e)
  );
}
function tm(e, t) {
  if (em(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (em(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function nm(e) {
  var t = tm(e, `string`);
  return em(t) == `symbol` ? t : t + ``;
}
function rm(e, t, n) {
  return (
    (t = nm(t)) in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function im(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function am(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? im(Object(n), !0).forEach(function (t) {
          rm(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : im(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
var om = (e) => (e ? (...t) => e(...t) : (...e) => fetch(...e)),
  sm = () => Headers,
  cm = (e, t, n, r, i) => {
    let a = om(r),
      o = sm(),
      s = i?.enabled === !0,
      c = i?.respectSamplingDecision !== !1,
      l = s ? $p(t) : null;
    return async (t, r) => {
      let i = (await n()) ?? e,
        s = new o(r?.headers);
      if (
        (s.has(`apikey`) || s.set(`apikey`, e),
        s.has(`Authorization`) || s.set(`Authorization`, `Bearer ${i}`),
        l)
      ) {
        let e = await lm(t, l, c);
        e &&
          (e.traceparent && !s.has(`traceparent`) && s.set(`traceparent`, e.traceparent),
          e.tracestate && !s.has(`tracestate`) && s.set(`tracestate`, e.tracestate),
          e.baggage && !s.has(`baggage`) && s.set(`baggage`, e.baggage));
      }
      return a(t, am(am({}, r), {}, { headers: s }));
    };
  };
async function lm(e, t, n) {
  if (!Zp(typeof e == `string` || e instanceof URL ? e : e.url, t)) return null;
  let r = await Yp();
  if (!r || !r.traceparent) return null;
  if (n) {
    let e = Xp(r.traceparent);
    if (e && !e.isSampled) return null;
  }
  return r;
}
function um(e) {
  return typeof e == `boolean` ? { enabled: e } : e;
}
function dm(e) {
  return e.endsWith(`/`) ? e : e + `/`;
}
function fm(e, t) {
  let { db: n, auth: r, realtime: i, global: a } = e,
    { db: o, auth: s, realtime: c, global: l } = t,
    u = um(e.tracePropagation),
    d = um(t.tracePropagation),
    f = {
      db: am(am({}, o), n),
      auth: am(am({}, s), r),
      realtime: am(am({}, c), i),
      storage: {},
      global: am(am(am({}, l), a), {}, { headers: am(am({}, l?.headers ?? {}), a?.headers ?? {}) }),
      tracePropagation: {
        enabled: u?.enabled ?? d?.enabled ?? !1,
        respectSamplingDecision: u?.respectSamplingDecision ?? d?.respectSamplingDecision ?? !0,
      },
      accessToken: async () => ``,
    };
  return (e.accessToken ? (f.accessToken = e.accessToken) : delete f.accessToken, f);
}
function pm(e) {
  let t = e?.trim();
  if (!t) throw Error(`supabaseUrl is required.`);
  if (!t.match(/^https?:\/\//i))
    throw Error(`Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.`);
  try {
    return new URL(dm(t));
  } catch {
    throw Error(`Invalid supabaseUrl: Provided URL is malformed.`);
  }
}
var mm = class extends jp {
    constructor(e) {
      super(e);
    }
  },
  hm = class {
    constructor(e, t, n) {
      ((this.supabaseUrl = e), (this.supabaseKey = t));
      let r = pm(e);
      if (!t) throw Error(`supabaseKey is required.`);
      ((this.realtimeUrl = new URL(`realtime/v1`, r)),
        (this.realtimeUrl.protocol = this.realtimeUrl.protocol.replace(`http`, `ws`)),
        (this.authUrl = new URL(`auth/v1`, r)),
        (this.storageUrl = new URL(`storage/v1`, r)),
        (this.functionsUrl = new URL(`functions/v1`, r)));
      let i = `sb-${r.hostname.split(`.`)[0]}-auth-token`,
        a = {
          db: Vp,
          realtime: Up,
          auth: am(am({}, Hp), {}, { storageKey: i }),
          global: Bp,
          tracePropagation: Wp,
        },
        o = fm(n ?? {}, a);
      ((this.settings = o),
        (this.storageKey = o.auth.storageKey ?? ``),
        (this.headers = o.global.headers ?? {}),
        o.accessToken
          ? ((this.accessToken = o.accessToken),
            (this.auth = new Proxy(
              {},
              {
                get: (e, t) => {
                  throw Error(
                    `@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(t)} is not possible`,
                  );
                },
              },
            )))
          : (this.auth = this._initSupabaseAuthClient(o.auth ?? {}, this.headers, o.global.fetch)),
        (this.fetch = cm(
          t,
          e,
          this._getAccessToken.bind(this),
          o.global.fetch,
          o.tracePropagation,
        )),
        (this.realtime = this._initRealtimeClient(
          am(
            {
              headers: this.headers,
              accessToken: this._getAccessToken.bind(this),
              fetch: this.fetch,
            },
            o.realtime,
          ),
        )),
        this.accessToken &&
          Promise.resolve(this.accessToken())
            .then((e) => this.realtime.setAuth(e))
            .catch((e) => console.warn(`Failed to set initial Realtime auth token:`, e)),
        (this.rest = new wl(new URL(`rest/v1`, r).href, {
          headers: this.headers,
          schema: o.db.schema,
          fetch: this.fetch,
          timeout: o.db.timeout,
          urlLengthLimit: o.db.urlLengthLimit,
        })),
        (this.storage = new Td(this.storageUrl.href, this.headers, this.fetch, n?.storage)),
        o.accessToken || this._listenForAuthEvents());
    }
    get functions() {
      return new al(this.functionsUrl.href, { headers: this.headers, customFetch: this.fetch });
    }
    from(e) {
      return this.rest.from(e);
    }
    schema(e) {
      return this.rest.schema(e);
    }
    rpc(e, t = {}, n = { head: !1, get: !1, count: void 0 }) {
      return this.rest.rpc(e, t, n);
    }
    channel(e, t = { config: {} }) {
      return this.realtime.channel(e, t);
    }
    getChannels() {
      return this.realtime.getChannels();
    }
    removeChannel(e) {
      return this.realtime.removeChannel(e);
    }
    removeAllChannels() {
      return this.realtime.removeAllChannels();
    }
    async _getAccessToken() {
      var e = this;
      if (e.accessToken) return await e.accessToken();
      let { data: t } = await e.auth.getSession();
      return t.session?.access_token ?? e.supabaseKey;
    }
    _initSupabaseAuthClient(
      {
        autoRefreshToken: e,
        persistSession: t,
        detectSessionInUrl: n,
        storage: r,
        userStorage: i,
        storageKey: a,
        flowType: o,
        lock: s,
        debug: c,
        throwOnError: l,
        experimental: u,
        lockAcquireTimeout: d,
        skipAutoInitialize: f,
      },
      p,
      m,
    ) {
      let h = { Authorization: `Bearer ${this.supabaseKey}`, apikey: `${this.supabaseKey}` };
      return new mm({
        url: this.authUrl.href,
        headers: am(am({}, h), p),
        storageKey: a,
        autoRefreshToken: e,
        persistSession: t,
        detectSessionInUrl: n,
        storage: r,
        userStorage: i,
        flowType: o,
        lock: s,
        debug: c,
        throwOnError: l,
        experimental: u,
        fetch: m,
        lockAcquireTimeout: d,
        skipAutoInitialize: f,
        hasCustomAuthorizationHeader: Object.keys(this.headers).some(
          (e) => e.toLowerCase() === `authorization`,
        ),
      });
    }
    _initRealtimeClient(e) {
      return new Ou(
        this.realtimeUrl.href,
        am(am({}, e), {}, { params: am(am({}, { apikey: this.supabaseKey }), e?.params) }),
      );
    }
    _listenForAuthEvents() {
      return this.auth.onAuthStateChange((e, t) => {
        this._handleTokenChanged(e, `CLIENT`, t?.access_token);
      });
    }
    _handleTokenChanged(e, t, n) {
      (e === `TOKEN_REFRESHED` || e === `SIGNED_IN`) && this.changedAccessToken !== n
        ? ((this.changedAccessToken = n), this.realtime.setAuth(n))
        : e === `SIGNED_OUT` &&
          (this.realtime.setAuth(),
          t == `STORAGE` && this.auth.signOut(),
          (this.changedAccessToken = void 0));
    }
  },
  gm = (e, t, n) => new hm(e, t, n);
function _m() {
  if (typeof window < `u`) return !1;
  let e = globalThis.process;
  if (!e) return !1;
  let t = e.version;
  if (t == null) return !1;
  let n = t.match(/^v(\d+)\./);
  return n ? parseInt(n[1], 10) <= 18 : !1;
}
_m() &&
  console.warn(
    `⚠️  Node.js 18 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 20 or later. For more information, visit: https://github.com/orgs/supabase/discussions/37217`,
  );
function vm() {
  let e = `https://fpkwtudvgiwcojuykkmm.supabase.co`;
  e &&= e.replace(/^"|"$/g, ``).replace(/^'|'$/g, ``);
  let t = `sb_publishable_DER1A5oSTBty6LQwRfx6KQ_6A6-3R2H`;
  t &&= t.replace(/^"|"$/g, ``).replace(/^'|'$/g, ``);
  try {
    return gm(e, t, {
      auth: {
        storage: typeof window < `u` ? localStorage : void 0,
        persistSession: !0,
        autoRefreshToken: !0,
      },
    });
  } catch (e) {
    throw (console.error(`[Supabase] createClient threw:`, e), e);
  }
}
var ym,
  bm = new Proxy(
    {},
    {
      get(e, t, n) {
        return ((ym ||= vm()), Reflect.get(ym, t, n));
      },
    },
  ),
  xm = Kc({ type: `function` }).client(async ({ next: e }) => {
    let { data: t } = await bm.auth.getSession(),
      n = t.session?.access_token;
    return e({ headers: n ? { Authorization: `Bearer ${n}` } : {} });
  }),
  Sm = Kc(),
  Cm = Jc(() => ({ functionMiddleware: [xm], requestMiddleware: [Sm] })),
  wm = class {
    constructor() {
      ((this.listeners = new Set()), (this.subscribe = this.subscribe.bind(this)));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          (this.listeners.delete(e), this.onUnsubscribe());
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  Tm = new (class extends wm {
    #e;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (e) => {
          if (typeof window < `u` && window.addEventListener) {
            let t = () => e();
            return (
              window.addEventListener(`visibilitychange`, t, !1),
              () => {
                window.removeEventListener(`visibilitychange`, t);
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      ((this.#n = e),
        this.#t?.(),
        (this.#t = e((e) => {
          typeof e == `boolean` ? this.setFocused(e) : this.onFocus();
        })));
    }
    setFocused(e) {
      this.#e !== e && ((this.#e = e), this.onFocus());
    }
    onFocus() {
      let e = this.isFocused();
      this.listeners.forEach((t) => {
        t(e);
      });
    }
    isFocused() {
      return typeof this.#e == `boolean`
        ? this.#e
        : globalThis.document?.visibilityState !== `hidden`;
    }
  })(),
  Em = {
    setTimeout: (e, t) => setTimeout(e, t),
    clearTimeout: (e) => clearTimeout(e),
    setInterval: (e, t) => setInterval(e, t),
    clearInterval: (e) => clearInterval(e),
  },
  Dm = new (class {
    #e = Em;
    setTimeoutProvider(e) {
      this.#e = e;
    }
    setTimeout(e, t) {
      return this.#e.setTimeout(e, t);
    }
    clearTimeout(e) {
      this.#e.clearTimeout(e);
    }
    setInterval(e, t) {
      return this.#e.setInterval(e, t);
    }
    clearInterval(e) {
      this.#e.clearInterval(e);
    }
  })();
function Om(e) {
  setTimeout(e, 0);
}
var km = typeof window > `u` || `Deno` in globalThis;
function Am() {}
function jm(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function Mm(e) {
  return typeof e == `number` && e >= 0 && e !== 1 / 0;
}
function Nm(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function Pm(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function Fm(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function Im(e, t) {
  let { type: n = `all`, exact: r, fetchStatus: i, predicate: a, queryKey: o, stale: s } = e;
  if (o) {
    if (r) {
      if (t.queryHash !== Rm(o, t.options)) return !1;
    } else if (!Bm(t.queryKey, o)) return !1;
  }
  if (n !== `all`) {
    let e = t.isActive();
    if ((n === `active` && !e) || (n === `inactive` && e)) return !1;
  }
  return !(
    (typeof s == `boolean` && t.isStale() !== s) ||
    (i && i !== t.state.fetchStatus) ||
    (a && !a(t))
  );
}
function Lm(e, t) {
  let { exact: n, status: r, predicate: i, mutationKey: a } = e;
  if (a) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (zm(t.options.mutationKey) !== zm(a)) return !1;
    } else if (!Bm(t.options.mutationKey, a)) return !1;
  }
  return !((r && t.state.status !== r) || (i && !i(t)));
}
function Rm(e, t) {
  return (t?.queryKeyHashFn || zm)(e);
}
function zm(e) {
  return JSON.stringify(e, (e, t) =>
    Gm(t)
      ? Object.keys(t)
          .sort()
          .reduce((e, n) => ((e[n] = t[n]), e), {})
      : t,
  );
}
function Bm(e, t) {
  return e === t
    ? !0
    : typeof e == typeof t && e && t && typeof e == `object` && typeof t == `object`
      ? Object.keys(t).every((n) => Bm(e[n], t[n]))
      : !1;
}
var Vm = Object.prototype.hasOwnProperty;
function Hm(e, t, n = 0) {
  if (e === t) return e;
  if (n > 500) return t;
  let r = Wm(e) && Wm(t);
  if (!r && !(Gm(e) && Gm(t))) return t;
  let i = (r ? e : Object.keys(e)).length,
    a = r ? t : Object.keys(t),
    o = a.length,
    s = r ? Array(o) : {},
    c = 0;
  for (let l = 0; l < o; l++) {
    let o = r ? l : a[l],
      u = e[o],
      d = t[o];
    if (u === d) {
      ((s[o] = u), (r ? l < i : Vm.call(e, o)) && c++);
      continue;
    }
    if (u === null || d === null || typeof u != `object` || typeof d != `object`) {
      s[o] = d;
      continue;
    }
    let f = Hm(u, d, n + 1);
    ((s[o] = f), f === u && c++);
  }
  return i === o && c === i ? e : s;
}
function Um(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (let n in e) if (e[n] !== t[n]) return !1;
  return !0;
}
function Wm(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function Gm(e) {
  if (!Km(e)) return !1;
  let t = e.constructor;
  if (t === void 0) return !0;
  let n = t.prototype;
  return !(
    !Km(n) ||
    !n.hasOwnProperty(`isPrototypeOf`) ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function Km(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function qm(e) {
  return new Promise((t) => {
    Dm.setTimeout(t, e);
  });
}
function Jm(e, t, n) {
  return typeof n.structuralSharing == `function`
    ? n.structuralSharing(e, t)
    : n.structuralSharing === !1
      ? t
      : Hm(e, t);
}
function Ym(e, t, n = 0) {
  let r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function Xm(e, t, n = 0) {
  let r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
var Zm = Symbol();
function Qm(e, t) {
  return !e.queryFn && t?.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === Zm
      ? () => Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`))
      : e.queryFn;
}
function $m(e, t) {
  return typeof e == `function` ? e(...t) : !!e;
}
function eh(e, t, n) {
  let r = !1,
    i;
  return (
    Object.defineProperty(e, "signal", {
      enumerable: !0,
      get: () => (
        (i ??= t()),
        r ? i : ((r = !0), i.aborted ? n() : i.addEventListener(`abort`, n, { once: !0 }), i)
      ),
    }),
    e
  );
}
var th = (() => {
  let e = () => km;
  return {
    isServer() {
      return e();
    },
    setIsServer(t) {
      e = t;
    },
  };
})();
function nh() {
  let e,
    t,
    n = new Promise((n, r) => {
      ((e = n), (t = r));
    });
  ((n.status = `pending`), n.catch(() => {}));
  function r(e) {
    (Object.assign(n, e), delete n.resolve, delete n.reject);
  }
  return (
    (n.resolve = (t) => {
      (r({ status: `fulfilled`, value: t }), e(t));
    }),
    (n.reject = (e) => {
      (r({ status: `rejected`, reason: e }), t(e));
    }),
    n
  );
}
var rh = Om;
function ih() {
  let e = [],
    t = 0,
    n = (e) => {
      e();
    },
    r = (e) => {
      e();
    },
    i = rh,
    a = (r) => {
      t
        ? e.push(r)
        : i(() => {
            n(r);
          });
    },
    o = () => {
      let t = e;
      ((e = []),
        t.length &&
          i(() => {
            r(() => {
              t.forEach((e) => {
                n(e);
              });
            });
          }));
    };
  return {
    batch: (e) => {
      let n;
      t++;
      try {
        n = e();
      } finally {
        (t--, t || o());
      }
      return n;
    },
    batchCalls:
      (e) =>
      (...t) => {
        a(() => {
          e(...t);
        });
      },
    schedule: a,
    setNotifyFunction: (e) => {
      n = e;
    },
    setBatchNotifyFunction: (e) => {
      r = e;
    },
    setScheduler: (e) => {
      i = e;
    },
  };
}
var ah = ih(),
  oh = new (class extends wm {
    #e = !0;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (e) => {
          if (typeof window < `u` && window.addEventListener) {
            let t = () => e(!0),
              n = () => e(!1);
            return (
              window.addEventListener(`online`, t, !1),
              window.addEventListener(`offline`, n, !1),
              () => {
                (window.removeEventListener(`online`, t), window.removeEventListener(`offline`, n));
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      ((this.#n = e), this.#t?.(), (this.#t = e(this.setOnline.bind(this))));
    }
    setOnline(e) {
      this.#e !== e &&
        ((this.#e = e),
        this.listeners.forEach((t) => {
          t(e);
        }));
    }
    isOnline() {
      return this.#e;
    }
  })();
function sh(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function ch(e) {
  return (e ?? `online`) === `online` ? oh.isOnline() : !0;
}
var lh = class extends Error {
  constructor(e) {
    (super(`CancelledError`), (this.revert = e?.revert), (this.silent = e?.silent));
  }
};
function uh(e) {
  let t = !1,
    n = 0,
    r,
    i = nh(),
    a = () => i.status !== `pending`,
    o = (t) => {
      if (!a()) {
        let n = new lh(t);
        (f(n), e.onCancel?.(n));
      }
    },
    s = () => {
      t = !0;
    },
    c = () => {
      t = !1;
    },
    l = () => Tm.isFocused() && (e.networkMode === `always` || oh.isOnline()) && e.canRun(),
    u = () => ch(e.networkMode) && e.canRun(),
    d = (e) => {
      a() || (r?.(), i.resolve(e));
    },
    f = (e) => {
      a() || (r?.(), i.reject(e));
    },
    p = () =>
      new Promise((t) => {
        ((r = (e) => {
          (a() || l()) && t(e);
        }),
          e.onPause?.());
      }).then(() => {
        ((r = void 0), a() || e.onContinue?.());
      }),
    m = () => {
      if (a()) return;
      let r,
        i = n === 0 ? e.initialPromise : void 0;
      try {
        r = i ?? e.fn();
      } catch (e) {
        r = Promise.reject(e);
      }
      Promise.resolve(r)
        .then(d)
        .catch((r) => {
          if (a()) return;
          let i = e.retry ?? (th.isServer() ? 0 : 3),
            o = e.retryDelay ?? sh,
            s = typeof o == `function` ? o(n, r) : o,
            c = i === !0 || (typeof i == `number` && n < i) || (typeof i == `function` && i(n, r));
          if (t || !c) {
            f(r);
            return;
          }
          (n++,
            e.onFail?.(n, r),
            qm(s)
              .then(() => (l() ? void 0 : p()))
              .then(() => {
                t ? f(r) : m();
              }));
        });
    };
  return {
    promise: i,
    status: () => i.status,
    cancel: o,
    continue: () => (r?.(), i),
    cancelRetry: s,
    continueRetry: c,
    canStart: u,
    start: () => (u() ? m() : p().then(m), i),
  };
}
var dh = class {
  #e;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    (this.clearGcTimeout(),
      Mm(this.gcTime) &&
        (this.#e = Dm.setTimeout(() => {
          this.optionalRemove();
        }, this.gcTime)));
  }
  updateGcTime(e) {
    this.gcTime = Math.max(this.gcTime || 0, e ?? (th.isServer() ? 1 / 0 : 300 * 1e3));
  }
  clearGcTimeout() {
    this.#e !== void 0 && (Dm.clearTimeout(this.#e), (this.#e = void 0));
  }
};
function fh(e) {
  return {
    onFetch: (t, n) => {
      let r = t.options,
        i = t.fetchOptions?.meta?.fetchMore?.direction,
        a = t.state.data?.pages || [],
        o = t.state.data?.pageParams || [],
        s = { pages: [], pageParams: [] },
        c = 0,
        l = async () => {
          let n = !1,
            l = (e) => {
              eh(
                e,
                () => t.signal,
                () => (n = !0),
              );
            },
            u = Qm(t.options, t.fetchOptions),
            d = async (e, r, i) => {
              if (n) return Promise.reject(t.signal.reason);
              if (r == null && e.pages.length) return Promise.resolve(e);
              let a = await u(
                  (() => {
                    let e = {
                      client: t.client,
                      queryKey: t.queryKey,
                      pageParam: r,
                      direction: i ? `backward` : `forward`,
                      meta: t.options.meta,
                    };
                    return (l(e), e);
                  })(),
                ),
                { maxPages: o } = t.options,
                s = i ? Xm : Ym;
              return { pages: s(e.pages, a, o), pageParams: s(e.pageParams, r, o) };
            };
          if (i && a.length) {
            let e = i === `backward`,
              t = e ? mh : ph,
              n = { pages: a, pageParams: o };
            s = await d(n, t(r, n), e);
          } else {
            let t = e ?? a.length;
            do {
              let e = c === 0 ? (o[0] ?? r.initialPageParam) : ph(r, s);
              if (c > 0 && e == null) break;
              ((s = await d(s, e)), c++);
            } while (c < t);
          }
          return s;
        };
      t.options.persister
        ? (t.fetchFn = () =>
            t.options.persister?.(
              l,
              { client: t.client, queryKey: t.queryKey, meta: t.options.meta, signal: t.signal },
              n,
            ))
        : (t.fetchFn = l);
    },
  };
}
function ph(e, { pages: t, pageParams: n }) {
  let r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function mh(e, { pages: t, pageParams: n }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
var hh = class extends dh {
  #e;
  #t;
  #n;
  #r;
  #i;
  #a;
  #o;
  #s;
  constructor(e) {
    (super(),
      (this.#s = !1),
      (this.#o = e.defaultOptions),
      this.setOptions(e.options),
      (this.observers = []),
      (this.#i = e.client),
      (this.#r = this.#i.getQueryCache()),
      (this.queryKey = e.queryKey),
      (this.queryHash = e.queryHash),
      (this.#t = vh(this.options)),
      (this.state = e.state ?? this.#t),
      this.scheduleGc());
  }
  get meta() {
    return this.options.meta;
  }
  get queryType() {
    return this.#e;
  }
  get promise() {
    return this.#a?.promise;
  }
  setOptions(e) {
    if (
      ((this.options = { ...this.#o, ...e }),
      e?._type && (this.#e = e._type),
      this.updateGcTime(this.options.gcTime),
      this.state && this.state.data === void 0)
    ) {
      let e = vh(this.options);
      e.data !== void 0 && (this.setState(_h(e.data, e.dataUpdatedAt)), (this.#t = e));
    }
  }
  optionalRemove() {
    !this.observers.length && this.state.fetchStatus === `idle` && this.#r.remove(this);
  }
  setData(e, t) {
    let n = Jm(this.state.data, e, this.options);
    return (
      this.#l({ data: n, type: `success`, dataUpdatedAt: t?.updatedAt, manual: t?.manual }),
      n
    );
  }
  setState(e) {
    this.#l({ type: `setState`, state: e });
  }
  cancel(e) {
    let t = this.#a?.promise;
    return (this.#a?.cancel(e), t ? t.then(Am).catch(Am) : Promise.resolve());
  }
  destroy() {
    (super.destroy(), this.cancel({ silent: !0 }));
  }
  get resetState() {
    return this.#t;
  }
  reset() {
    (this.destroy(), this.setState(this.resetState));
  }
  isActive() {
    return this.observers.some((e) => Fm(e.options.enabled, this) !== !1);
  }
  isDisabled() {
    return this.getObserversCount() > 0
      ? !this.isActive()
      : this.options.queryFn === Zm || !this.isFetched();
  }
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  isStatic() {
    return this.getObserversCount() > 0
      ? this.observers.some((e) => Pm(e.options.staleTime, this) === `static`)
      : !1;
  }
  isStale() {
    return this.getObserversCount() > 0
      ? this.observers.some((e) => e.getCurrentResult().isStale)
      : this.state.data === void 0 || this.state.isInvalidated;
  }
  isStaleByTime(e = 0) {
    return this.state.data === void 0
      ? !0
      : e === `static`
        ? !1
        : this.state.isInvalidated
          ? !0
          : !Nm(this.state.dataUpdatedAt, e);
  }
  onFocus() {
    (this.observers.find((e) => e.shouldFetchOnWindowFocus())?.refetch({ cancelRefetch: !1 }),
      this.#a?.continue());
  }
  onOnline() {
    (this.observers.find((e) => e.shouldFetchOnReconnect())?.refetch({ cancelRefetch: !1 }),
      this.#a?.continue());
  }
  addObserver(e) {
    this.observers.includes(e) ||
      (this.observers.push(e),
      this.clearGcTimeout(),
      this.#r.notify({ type: `observerAdded`, query: this, observer: e }));
  }
  removeObserver(e) {
    this.observers.includes(e) &&
      ((this.observers = this.observers.filter((t) => t !== e)),
      this.observers.length ||
        (this.#a && (this.#s || this.#c() ? this.#a.cancel({ revert: !0 }) : this.#a.cancelRetry()),
        this.scheduleGc()),
      this.#r.notify({ type: `observerRemoved`, query: this, observer: e }));
  }
  getObserversCount() {
    return this.observers.length;
  }
  #c() {
    return this.state.fetchStatus === `paused` && this.state.status === `pending`;
  }
  invalidate() {
    this.state.isInvalidated || this.#l({ type: `invalidate` });
  }
  async fetch(e, t) {
    if (this.state.fetchStatus !== `idle` && this.#a?.status() !== `rejected`) {
      if (this.state.data !== void 0 && t?.cancelRefetch) this.cancel({ silent: !0 });
      else if (this.#a) return (this.#a.continueRetry(), this.#a.promise);
    }
    if ((e && this.setOptions(e), !this.options.queryFn)) {
      let e = this.observers.find((e) => e.options.queryFn);
      e && this.setOptions(e.options);
    }
    let n = new AbortController(),
      r = (e) => {
        Object.defineProperty(e, "signal", {
          enumerable: !0,
          get: () => ((this.#s = !0), n.signal),
        });
      },
      i = () => {
        let e = Qm(this.options, t),
          n = (() => {
            let e = { client: this.#i, queryKey: this.queryKey, meta: this.meta };
            return (r(e), e);
          })();
        return ((this.#s = !1), this.options.persister ? this.options.persister(e, n, this) : e(n));
      },
      a = (() => {
        let e = {
          fetchOptions: t,
          options: this.options,
          queryKey: this.queryKey,
          client: this.#i,
          state: this.state,
          fetchFn: i,
        };
        return (r(e), e);
      })();
    ((this.#e === `infinite` ? fh(this.options.pages) : this.options.behavior)?.onFetch(a, this),
      (this.#n = this.state),
      (this.state.fetchStatus === `idle` || this.state.fetchMeta !== a.fetchOptions?.meta) &&
        this.#l({ type: `fetch`, meta: a.fetchOptions?.meta }),
      (this.#a = uh({
        initialPromise: t?.initialPromise,
        fn: a.fetchFn,
        onCancel: (e) => {
          (e instanceof lh && e.revert && this.setState({ ...this.#n, fetchStatus: `idle` }),
            n.abort());
        },
        onFail: (e, t) => {
          this.#l({ type: `failed`, failureCount: e, error: t });
        },
        onPause: () => {
          this.#l({ type: `pause` });
        },
        onContinue: () => {
          this.#l({ type: `continue` });
        },
        retry: a.options.retry,
        retryDelay: a.options.retryDelay,
        networkMode: a.options.networkMode,
        canRun: () => !0,
      })));
    try {
      let e = await this.#a.start();
      if (e === void 0) throw Error(`${this.queryHash} data is undefined`);
      return (
        this.setData(e),
        this.#r.config.onSuccess?.(e, this),
        this.#r.config.onSettled?.(e, this.state.error, this),
        e
      );
    } catch (e) {
      if (e instanceof lh) {
        if (e.silent) return this.#a.promise;
        if (e.revert) {
          if (this.state.data === void 0) throw e;
          return this.state.data;
        }
      }
      throw (
        this.#l({ type: `error`, error: e }),
        this.#r.config.onError?.(e, this),
        this.#r.config.onSettled?.(this.state.data, e, this),
        e
      );
    } finally {
      this.scheduleGc();
    }
  }
  #l(e) {
    let t = (t) => {
      switch (e.type) {
        case `failed`:
          return { ...t, fetchFailureCount: e.failureCount, fetchFailureReason: e.error };
        case `pause`:
          return { ...t, fetchStatus: `paused` };
        case `continue`:
          return { ...t, fetchStatus: `fetching` };
        case `fetch`:
          return { ...t, ...gh(t.data, this.options), fetchMeta: e.meta ?? null };
        case `success`:
          let n = {
            ...t,
            ..._h(e.data, e.dataUpdatedAt),
            dataUpdateCount: t.dataUpdateCount + 1,
            ...(!e.manual && {
              fetchStatus: `idle`,
              fetchFailureCount: 0,
              fetchFailureReason: null,
            }),
          };
          return ((this.#n = e.manual ? n : void 0), n);
        case `error`:
          let r = e.error;
          return {
            ...t,
            error: r,
            errorUpdateCount: t.errorUpdateCount + 1,
            errorUpdatedAt: Date.now(),
            fetchFailureCount: t.fetchFailureCount + 1,
            fetchFailureReason: r,
            fetchStatus: `idle`,
            status: `error`,
            isInvalidated: !0,
          };
        case `invalidate`:
          return { ...t, isInvalidated: !0 };
        case `setState`:
          return { ...t, ...e.state };
      }
    };
    ((this.state = t(this.state)),
      ah.batch(() => {
        (this.observers.forEach((e) => {
          e.onQueryUpdate();
        }),
          this.#r.notify({ query: this, type: `updated`, action: e }));
      }));
  }
};
function gh(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: ch(t.networkMode) ? `fetching` : `paused`,
    ...(e === void 0 && { error: null, status: `pending` }),
  };
}
function _h(e, t) {
  return {
    data: e,
    dataUpdatedAt: t ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: `success`,
  };
}
function vh(e) {
  let t = typeof e.initialData == `function` ? e.initialData() : e.initialData,
    n = t !== void 0,
    r = n
      ? typeof e.initialDataUpdatedAt == `function`
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? (r ?? Date.now()) : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? `success` : `pending`,
    fetchStatus: `idle`,
  };
}
var yh = class extends dh {
  #e;
  #t;
  #n;
  #r;
  constructor(e) {
    (super(),
      (this.#e = e.client),
      (this.mutationId = e.mutationId),
      (this.#n = e.mutationCache),
      (this.#t = []),
      (this.state = e.state || bh()),
      this.setOptions(e.options),
      this.scheduleGc());
  }
  setOptions(e) {
    ((this.options = e), this.updateGcTime(this.options.gcTime));
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(e) {
    this.#t.includes(e) ||
      (this.#t.push(e),
      this.clearGcTimeout(),
      this.#n.notify({ type: `observerAdded`, mutation: this, observer: e }));
  }
  removeObserver(e) {
    ((this.#t = this.#t.filter((t) => t !== e)),
      this.scheduleGc(),
      this.#n.notify({ type: `observerRemoved`, mutation: this, observer: e }));
  }
  optionalRemove() {
    this.#t.length || (this.state.status === `pending` ? this.scheduleGc() : this.#n.remove(this));
  }
  continue() {
    return this.#r?.continue() ?? this.execute(this.state.variables);
  }
  async execute(e) {
    let t = () => {
        this.#i({ type: `continue` });
      },
      n = { client: this.#e, meta: this.options.meta, mutationKey: this.options.mutationKey };
    this.#r = uh({
      fn: () =>
        this.options.mutationFn
          ? this.options.mutationFn(e, n)
          : Promise.reject(Error(`No mutationFn found`)),
      onFail: (e, t) => {
        this.#i({ type: `failed`, failureCount: e, error: t });
      },
      onPause: () => {
        this.#i({ type: `pause` });
      },
      onContinue: t,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => this.#n.canRun(this),
    });
    let r = this.state.status === `pending`,
      i = !this.#r.canStart();
    try {
      if (r) t();
      else {
        (this.#i({ type: `pending`, variables: e, isPaused: i }),
          this.#n.config.onMutate && (await this.#n.config.onMutate(e, this, n)));
        let t = await this.options.onMutate?.(e, n);
        t !== this.state.context &&
          this.#i({ type: `pending`, context: t, variables: e, isPaused: i });
      }
      let a = await this.#r.start();
      return (
        await this.#n.config.onSuccess?.(a, e, this.state.context, this, n),
        await this.options.onSuccess?.(a, e, this.state.context, n),
        await this.#n.config.onSettled?.(
          a,
          null,
          this.state.variables,
          this.state.context,
          this,
          n,
        ),
        await this.options.onSettled?.(a, null, e, this.state.context, n),
        this.#i({ type: `success`, data: a }),
        a
      );
    } catch (t) {
      try {
        await this.#n.config.onError?.(t, e, this.state.context, this, n);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.options.onError?.(t, e, this.state.context, n);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.#n.config.onSettled?.(
          void 0,
          t,
          this.state.variables,
          this.state.context,
          this,
          n,
        );
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.options.onSettled?.(void 0, t, e, this.state.context, n);
      } catch (e) {
        Promise.reject(e);
      }
      throw (this.#i({ type: `error`, error: t }), t);
    } finally {
      this.#n.runNext(this);
    }
  }
  #i(e) {
    let t = (t) => {
      switch (e.type) {
        case `failed`:
          return { ...t, failureCount: e.failureCount, failureReason: e.error };
        case `pause`:
          return { ...t, isPaused: !0 };
        case `continue`:
          return { ...t, isPaused: !1 };
        case `pending`:
          return {
            ...t,
            context: e.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: e.isPaused,
            status: `pending`,
            variables: e.variables,
            submittedAt: Date.now(),
          };
        case `success`:
          return {
            ...t,
            data: e.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: `success`,
            isPaused: !1,
          };
        case `error`:
          return {
            ...t,
            data: void 0,
            error: e.error,
            failureCount: t.failureCount + 1,
            failureReason: e.error,
            isPaused: !1,
            status: `error`,
          };
      }
    };
    ((this.state = t(this.state)),
      ah.batch(() => {
        (this.#t.forEach((t) => {
          t.onMutationUpdate(e);
        }),
          this.#n.notify({ mutation: this, type: `updated`, action: e }));
      }));
  }
};
function bh() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: `idle`,
    variables: void 0,
    submittedAt: 0,
  };
}
var xh = class extends wm {
  constructor(e = {}) {
    (super(), (this.config = e), (this.#e = new Set()), (this.#t = new Map()), (this.#n = 0));
  }
  #e;
  #t;
  #n;
  build(e, t, n) {
    let r = new yh({
      client: e,
      mutationCache: this,
      mutationId: ++this.#n,
      options: e.defaultMutationOptions(t),
      state: n,
    });
    return (this.add(r), r);
  }
  add(e) {
    this.#e.add(e);
    let t = Sh(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t);
      n ? n.push(e) : this.#t.set(t, [e]);
    }
    this.notify({ type: `added`, mutation: e });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      let t = Sh(e);
      if (typeof t == `string`) {
        let n = this.#t.get(t);
        if (n)
          if (n.length > 1) {
            let t = n.indexOf(e);
            t !== -1 && n.splice(t, 1);
          } else n[0] === e && this.#t.delete(t);
      }
    }
    this.notify({ type: `removed`, mutation: e });
  }
  canRun(e) {
    let t = Sh(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t)?.find((e) => e.state.status === `pending`);
      return !n || n === e;
    } else return !0;
  }
  runNext(e) {
    let t = Sh(e);
    return typeof t == `string`
      ? (this.#t
          .get(t)
          ?.find((t) => t !== e && t.state.isPaused)
          ?.continue() ?? Promise.resolve())
      : Promise.resolve();
  }
  clear() {
    ah.batch(() => {
      (this.#e.forEach((e) => {
        this.notify({ type: `removed`, mutation: e });
      }),
        this.#e.clear(),
        this.#t.clear());
    });
  }
  getAll() {
    return Array.from(this.#e);
  }
  find(e) {
    let t = { exact: !0, ...e };
    return this.getAll().find((e) => Lm(t, e));
  }
  findAll(e = {}) {
    return this.getAll().filter((t) => Lm(e, t));
  }
  notify(e) {
    ah.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    let e = this.getAll().filter((e) => e.state.isPaused);
    return ah.batch(() => Promise.all(e.map((e) => e.continue().catch(Am))));
  }
};
function Sh(e) {
  return e.options.scope?.id;
}
var Ch = class extends wm {
    constructor(e = {}) {
      (super(), (this.config = e), (this.#e = new Map()));
    }
    #e;
    build(e, t, n) {
      let r = t.queryKey,
        i = t.queryHash ?? Rm(r, t),
        a = this.get(i);
      return (
        a ||
          ((a = new hh({
            client: e,
            queryKey: r,
            queryHash: i,
            options: e.defaultQueryOptions(t),
            state: n,
            defaultOptions: e.getQueryDefaults(r),
          })),
          this.add(a)),
        a
      );
    }
    add(e) {
      this.#e.has(e.queryHash) ||
        (this.#e.set(e.queryHash, e), this.notify({ type: `added`, query: e }));
    }
    remove(e) {
      let t = this.#e.get(e.queryHash);
      t &&
        (e.destroy(),
        t === e && this.#e.delete(e.queryHash),
        this.notify({ type: `removed`, query: e }));
    }
    clear() {
      ah.batch(() => {
        this.getAll().forEach((e) => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#e.get(e);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(e) {
      let t = { exact: !0, ...e };
      return this.getAll().find((e) => Im(t, e));
    }
    findAll(e = {}) {
      let t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter((t) => Im(e, t)) : t;
    }
    notify(e) {
      ah.batch(() => {
        this.listeners.forEach((t) => {
          t(e);
        });
      });
    }
    onFocus() {
      ah.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      ah.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  wh = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    constructor(e = {}) {
      ((this.#e = e.queryCache || new Ch()),
        (this.#t = e.mutationCache || new xh()),
        (this.#n = e.defaultOptions || {}),
        (this.#r = new Map()),
        (this.#i = new Map()),
        (this.#a = 0));
    }
    mount() {
      (this.#a++,
        this.#a === 1 &&
          ((this.#o = Tm.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          })),
          (this.#s = oh.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onOnline());
          }))));
    }
    unmount() {
      (this.#a--,
        this.#a === 0 && (this.#o?.(), (this.#o = void 0), this.#s?.(), (this.#s = void 0)));
    }
    isFetching(e) {
      return this.#e.findAll({ ...e, fetchStatus: `fetching` }).length;
    }
    isMutating(e) {
      return this.#t.findAll({ ...e, status: `pending` }).length;
    }
    getQueryData(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      let t = this.defaultQueryOptions(e),
        n = this.#e.build(this, t),
        r = n.state.data;
      return r === void 0
        ? this.fetchQuery(e)
        : (e.revalidateIfStale && n.isStaleByTime(Pm(t.staleTime, n)) && this.prefetchQuery(t),
          Promise.resolve(r));
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({ queryKey: e, state: t }) => [e, t.data]);
    }
    setQueryData(e, t, n) {
      let r = this.defaultQueryOptions({ queryKey: e }),
        i = this.#e.get(r.queryHash)?.state.data,
        a = jm(t, i);
      if (a !== void 0) return this.#e.build(this, r).setData(a, { ...n, manual: !0 });
    }
    setQueriesData(e, t, n) {
      return ah.batch(() =>
        this.#e.findAll(e).map(({ queryKey: e }) => [e, this.setQueryData(e, t, n)]),
      );
    }
    getQueryState(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      let t = this.#e;
      ah.batch(() => {
        t.findAll(e).forEach((e) => {
          t.remove(e);
        });
      });
    }
    resetQueries(e, t) {
      let n = this.#e;
      return ah.batch(
        () => (
          n.findAll(e).forEach((e) => {
            e.reset();
          }),
          this.refetchQueries({ type: `active`, ...e }, t)
        ),
      );
    }
    cancelQueries(e, t = {}) {
      let n = { revert: !0, ...t },
        r = ah.batch(() => this.#e.findAll(e).map((e) => e.cancel(n)));
      return Promise.all(r).then(Am).catch(Am);
    }
    invalidateQueries(e, t = {}) {
      return ah.batch(
        () => (
          this.#e.findAll(e).forEach((e) => {
            e.invalidate();
          }),
          e?.refetchType === `none`
            ? Promise.resolve()
            : this.refetchQueries({ ...e, type: e?.refetchType ?? e?.type ?? `active` }, t)
        ),
      );
    }
    refetchQueries(e, t = {}) {
      let n = { ...t, cancelRefetch: t.cancelRefetch ?? !0 },
        r = ah.batch(() =>
          this.#e
            .findAll(e)
            .filter((e) => !e.isDisabled() && !e.isStatic())
            .map((e) => {
              let t = e.fetch(void 0, n);
              return (
                n.throwOnError || (t = t.catch(Am)),
                e.state.fetchStatus === `paused` ? Promise.resolve() : t
              );
            }),
        );
      return Promise.all(r).then(Am);
    }
    fetchQuery(e) {
      let t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      let n = this.#e.build(this, t);
      return n.isStaleByTime(Pm(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(Am).catch(Am);
    }
    fetchInfiniteQuery(e) {
      return ((e._type = `infinite`), this.fetchQuery(e));
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(Am).catch(Am);
    }
    ensureInfiniteQueryData(e) {
      return ((e._type = `infinite`), this.ensureQueryData(e));
    }
    resumePausedMutations() {
      return oh.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve();
    }
    getQueryCache() {
      return this.#e;
    }
    getMutationCache() {
      return this.#t;
    }
    getDefaultOptions() {
      return this.#n;
    }
    setDefaultOptions(e) {
      this.#n = e;
    }
    setQueryDefaults(e, t) {
      this.#r.set(zm(e), { queryKey: e, defaultOptions: t });
    }
    getQueryDefaults(e) {
      let t = [...this.#r.values()],
        n = {};
      return (
        t.forEach((t) => {
          Bm(e, t.queryKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    setMutationDefaults(e, t) {
      this.#i.set(zm(e), { mutationKey: e, defaultOptions: t });
    }
    getMutationDefaults(e) {
      let t = [...this.#i.values()],
        n = {};
      return (
        t.forEach((t) => {
          Bm(e, t.mutationKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      let t = { ...this.#n.queries, ...this.getQueryDefaults(e.queryKey), ...e, _defaulted: !0 };
      return (
        (t.queryHash ||= Rm(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== `always`),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = `offlineFirst`),
        t.queryFn === Zm && (t.enabled = !1),
        t
      );
    }
    defaultMutationOptions(e) {
      return e?._defaulted
        ? e
        : {
            ...this.#n.mutations,
            ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
            ...e,
            _defaulted: !0,
          };
    }
    clear() {
      (this.#e.clear(), this.#t.clear());
    }
  },
  Th = L.createContext(void 0),
  Eh = (e) => {
    let t = L.useContext(Th);
    if (e) return e;
    if (!t) throw Error(`No QueryClient set, use QueryClientProvider to set one`);
    return t;
  },
  Dh = ({ client: e, children: t }) => (
    L.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e],
    ),
    (0, R.jsx)(Th.Provider, { value: e, children: t })
  ),
  Oh = `/assets/styles-DpWqWtNY.css`;
function kh(e, t = {}) {
  typeof window > `u` ||
    window.__lovableEvents?.captureException?.(
      e,
      { source: `react_error_boundary`, route: window.location.pathname, ...t },
      { mechanism: `react_error_boundary`, handled: !1, severity: `error` },
    );
}
function Ah(e) {
  if (!e || typeof document > `u`) return;
  let t = document.head || document.getElementsByTagName(`head`)[0],
    n = document.createElement(`style`);
  ((n.type = `text/css`),
    t.appendChild(n),
    n.styleSheet ? (n.styleSheet.cssText = e) : n.appendChild(document.createTextNode(e)));
}
var jh = (e) => {
    switch (e) {
      case `success`:
        return Ph;
      case `info`:
        return Ih;
      case `warning`:
        return Fh;
      case `error`:
        return Lh;
      default:
        return null;
    }
  },
  Mh = Array(12).fill(0),
  Nh = ({ visible: e, className: t }) =>
    L.createElement(
      `div`,
      { className: [`sonner-loading-wrapper`, t].filter(Boolean).join(` `), "data-visible": e },
      L.createElement(
        `div`,
        { className: `sonner-spinner` },
        Mh.map((e, t) =>
          L.createElement(`div`, { className: `sonner-loading-bar`, key: `spinner-bar-${t}` }),
        ),
      ),
    ),
  Ph = L.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 20 20`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    L.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z`,
      clipRule: `evenodd`,
    }),
  ),
  Fh = L.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    L.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z`,
      clipRule: `evenodd`,
    }),
  ),
  Ih = L.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 20 20`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    L.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z`,
      clipRule: `evenodd`,
    }),
  ),
  Lh = L.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 20 20`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    L.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z`,
      clipRule: `evenodd`,
    }),
  ),
  Rh = L.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
    },
    L.createElement(`line`, { x1: `18`, y1: `6`, x2: `6`, y2: `18` }),
    L.createElement(`line`, { x1: `6`, y1: `6`, x2: `18`, y2: `18` }),
  ),
  zh = () => {
    let [e, t] = L.useState(document.hidden);
    return (
      L.useEffect(() => {
        let e = () => {
          t(document.hidden);
        };
        return (
          document.addEventListener(`visibilitychange`, e),
          () => window.removeEventListener(`visibilitychange`, e)
        );
      }, []),
      e
    );
  },
  Bh = 1,
  Vh = new (class {
    constructor() {
      ((this.subscribe = (e) => (
        this.subscribers.push(e),
        () => {
          let t = this.subscribers.indexOf(e);
          this.subscribers.splice(t, 1);
        }
      )),
        (this.publish = (e) => {
          this.subscribers.forEach((t) => t(e));
        }),
        (this.addToast = (e) => {
          (this.publish(e), (this.toasts = [...this.toasts, e]));
        }),
        (this.create = (e) => {
          let { message: t, ...n } = e,
            r = typeof e?.id == `number` || e.id?.length > 0 ? e.id : Bh++,
            i = this.toasts.find((e) => e.id === r),
            a = e.dismissible === void 0 ? !0 : e.dismissible;
          return (
            this.dismissedToasts.has(r) && this.dismissedToasts.delete(r),
            i
              ? (this.toasts = this.toasts.map((n) =>
                  n.id === r
                    ? (this.publish({ ...n, ...e, id: r, title: t }),
                      { ...n, ...e, id: r, dismissible: a, title: t })
                    : n,
                ))
              : this.addToast({ title: t, ...n, dismissible: a, id: r }),
            r
          );
        }),
        (this.dismiss = (e) => (
          e
            ? (this.dismissedToasts.add(e),
              requestAnimationFrame(() =>
                this.subscribers.forEach((t) => t({ id: e, dismiss: !0 })),
              ))
            : this.toasts.forEach((e) => {
                this.subscribers.forEach((t) => t({ id: e.id, dismiss: !0 }));
              }),
          e
        )),
        (this.message = (e, t) => this.create({ ...t, message: e })),
        (this.error = (e, t) => this.create({ ...t, message: e, type: `error` })),
        (this.success = (e, t) => this.create({ ...t, type: `success`, message: e })),
        (this.info = (e, t) => this.create({ ...t, type: `info`, message: e })),
        (this.warning = (e, t) => this.create({ ...t, type: `warning`, message: e })),
        (this.loading = (e, t) => this.create({ ...t, type: `loading`, message: e })),
        (this.promise = (e, t) => {
          if (!t) return;
          let n;
          t.loading !== void 0 &&
            (n = this.create({
              ...t,
              promise: e,
              type: `loading`,
              message: t.loading,
              description: typeof t.description == `function` ? void 0 : t.description,
            }));
          let r = Promise.resolve(e instanceof Function ? e() : e),
            i = n !== void 0,
            a,
            o = r
              .then(async (e) => {
                if (((a = [`resolve`, e]), L.isValidElement(e)))
                  ((i = !1), this.create({ id: n, type: `default`, message: e }));
                else if (Uh(e) && !e.ok) {
                  i = !1;
                  let r =
                      typeof t.error == `function`
                        ? await t.error(`HTTP error! status: ${e.status}`)
                        : t.error,
                    a =
                      typeof t.description == `function`
                        ? await t.description(`HTTP error! status: ${e.status}`)
                        : t.description,
                    o = typeof r == `object` && !L.isValidElement(r) ? r : { message: r };
                  this.create({ id: n, type: `error`, description: a, ...o });
                } else if (e instanceof Error) {
                  i = !1;
                  let r = typeof t.error == `function` ? await t.error(e) : t.error,
                    a = typeof t.description == `function` ? await t.description(e) : t.description,
                    o = typeof r == `object` && !L.isValidElement(r) ? r : { message: r };
                  this.create({ id: n, type: `error`, description: a, ...o });
                } else if (t.success !== void 0) {
                  i = !1;
                  let r = typeof t.success == `function` ? await t.success(e) : t.success,
                    a = typeof t.description == `function` ? await t.description(e) : t.description,
                    o = typeof r == `object` && !L.isValidElement(r) ? r : { message: r };
                  this.create({ id: n, type: `success`, description: a, ...o });
                }
              })
              .catch(async (e) => {
                if (((a = [`reject`, e]), t.error !== void 0)) {
                  i = !1;
                  let r = typeof t.error == `function` ? await t.error(e) : t.error,
                    a = typeof t.description == `function` ? await t.description(e) : t.description,
                    o = typeof r == `object` && !L.isValidElement(r) ? r : { message: r };
                  this.create({ id: n, type: `error`, description: a, ...o });
                }
              })
              .finally(() => {
                (i && (this.dismiss(n), (n = void 0)), t.finally == null || t.finally.call(t));
              }),
            s = () =>
              new Promise((e, t) => o.then(() => (a[0] === `reject` ? t(a[1]) : e(a[1]))).catch(t));
          return typeof n != `string` && typeof n != `number`
            ? { unwrap: s }
            : Object.assign(n, { unwrap: s });
        }),
        (this.custom = (e, t) => {
          let n = t?.id || Bh++;
          return (this.create({ jsx: e(n), id: n, ...t }), n);
        }),
        (this.getActiveToasts = () => this.toasts.filter((e) => !this.dismissedToasts.has(e.id))),
        (this.subscribers = []),
        (this.toasts = []),
        (this.dismissedToasts = new Set()));
    }
  })(),
  Hh = (e, t) => {
    let n = t?.id || Bh++;
    return (Vh.addToast({ title: e, ...t, id: n }), n);
  },
  Uh = (e) =>
    e &&
    typeof e == `object` &&
    `ok` in e &&
    typeof e.ok == `boolean` &&
    `status` in e &&
    typeof e.status == `number`,
  Wh = Object.assign(
    Hh,
    {
      success: Vh.success,
      info: Vh.info,
      warning: Vh.warning,
      error: Vh.error,
      custom: Vh.custom,
      message: Vh.message,
      promise: Vh.promise,
      dismiss: Vh.dismiss,
      loading: Vh.loading,
    },
    { getHistory: () => Vh.toasts, getToasts: () => Vh.getActiveToasts() },
  );
Ah(
  `[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}`,
);
function Gh(e) {
  return e.label !== void 0;
}
var Kh = 3,
  qh = `24px`,
  Jh = `16px`,
  Yh = 4e3,
  Xh = 356,
  Zh = 14,
  Qh = 45,
  $h = 200;
function eg(...e) {
  return e.filter(Boolean).join(` `);
}
function tg(e) {
  let [t, n] = e.split(`-`),
    r = [];
  return (t && r.push(t), n && r.push(n), r);
}
var ng = (e) => {
  let {
      invert: t,
      toast: n,
      unstyled: r,
      interacting: i,
      setHeights: a,
      visibleToasts: o,
      heights: s,
      index: c,
      toasts: l,
      expanded: u,
      removeToast: d,
      defaultRichColors: f,
      closeButton: p,
      style: m,
      cancelButtonStyle: h,
      actionButtonStyle: g,
      className: _ = ``,
      descriptionClassName: v = ``,
      duration: y,
      position: b,
      gap: x,
      expandByDefault: ee,
      classNames: S,
      icons: te,
      closeButtonAriaLabel: ne = `Close toast`,
    } = e,
    [re, ie] = L.useState(null),
    [C, ae] = L.useState(null),
    [oe, se] = L.useState(!1),
    [ce, le] = L.useState(!1),
    [ue, de] = L.useState(!1),
    [w, E] = L.useState(!1),
    [fe, pe] = L.useState(!1),
    [me, he] = L.useState(0),
    [ge, D] = L.useState(0),
    _e = L.useRef(n.duration || y || Yh),
    ve = L.useRef(null),
    ye = L.useRef(null),
    be = c === 0,
    xe = c + 1 <= o,
    Se = n.type,
    Ce = n.dismissible !== !1,
    we = n.className || ``,
    Te = n.descriptionClassName || ``,
    Ee = L.useMemo(() => s.findIndex((e) => e.toastId === n.id) || 0, [s, n.id]),
    De = L.useMemo(() => n.closeButton ?? p, [n.closeButton, p]),
    Oe = L.useMemo(() => n.duration || y || Yh, [n.duration, y]),
    ke = L.useRef(0),
    Ae = L.useRef(0),
    je = L.useRef(0),
    Me = L.useRef(null),
    [Ne, Pe] = b.split(`-`),
    Fe = L.useMemo(() => s.reduce((e, t, n) => (n >= Ee ? e : e + t.height), 0), [s, Ee]),
    Ie = zh(),
    Le = n.invert || t,
    Re = Se === `loading`;
  ((Ae.current = L.useMemo(() => Ee * x + Fe, [Ee, Fe])),
    L.useEffect(() => {
      _e.current = Oe;
    }, [Oe]),
    L.useEffect(() => {
      se(!0);
    }, []),
    L.useEffect(() => {
      let e = ye.current;
      if (e) {
        let t = e.getBoundingClientRect().height;
        return (
          D(t),
          a((e) => [{ toastId: n.id, height: t, position: n.position }, ...e]),
          () => a((e) => e.filter((e) => e.toastId !== n.id))
        );
      }
    }, [a, n.id]),
    L.useLayoutEffect(() => {
      if (!oe) return;
      let e = ye.current,
        t = e.style.height;
      e.style.height = `auto`;
      let r = e.getBoundingClientRect().height;
      ((e.style.height = t),
        D(r),
        a((e) =>
          e.find((e) => e.toastId === n.id)
            ? e.map((e) => (e.toastId === n.id ? { ...e, height: r } : e))
            : [{ toastId: n.id, height: r, position: n.position }, ...e],
        ));
    }, [oe, n.title, n.description, a, n.id, n.jsx, n.action, n.cancel]));
  let ze = L.useCallback(() => {
    (le(!0),
      he(Ae.current),
      a((e) => e.filter((e) => e.toastId !== n.id)),
      setTimeout(() => {
        d(n);
      }, $h));
  }, [n, d, a, Ae]);
  (L.useEffect(() => {
    if ((n.promise && Se === `loading`) || n.duration === 1 / 0 || n.type === `loading`) return;
    let e;
    return (
      u || i || Ie
        ? (() => {
            if (je.current < ke.current) {
              let e = new Date().getTime() - ke.current;
              _e.current -= e;
            }
            je.current = new Date().getTime();
          })()
        : _e.current !== 1 / 0 &&
          ((ke.current = new Date().getTime()),
          (e = setTimeout(() => {
            (n.onAutoClose == null || n.onAutoClose.call(n, n), ze());
          }, _e.current))),
      () => clearTimeout(e)
    );
  }, [u, i, n, Se, Ie, ze]),
    L.useEffect(() => {
      n.delete && (ze(), n.onDismiss == null || n.onDismiss.call(n, n));
    }, [ze, n.delete]));
  function Be() {
    return te?.loading
      ? L.createElement(
          `div`,
          {
            className: eg(S?.loader, n?.classNames?.loader, `sonner-loader`),
            "data-visible": Se === `loading`,
          },
          te.loading,
        )
      : L.createElement(Nh, {
          className: eg(S?.loader, n?.classNames?.loader),
          visible: Se === `loading`,
        });
  }
  let Ve = n.icon || te?.[Se] || jh(Se);
  return L.createElement(
    `li`,
    {
      tabIndex: 0,
      ref: ye,
      className: eg(
        _,
        we,
        S?.toast,
        n?.classNames?.toast,
        S?.default,
        S?.[Se],
        n?.classNames?.[Se],
      ),
      "data-sonner-toast": ``,
      "data-rich-colors": n.richColors ?? f,
      "data-styled": !(n.jsx || n.unstyled || r),
      "data-mounted": oe,
      "data-promise": !!n.promise,
      "data-swiped": fe,
      "data-removed": ce,
      "data-visible": xe,
      "data-y-position": Ne,
      "data-x-position": Pe,
      "data-index": c,
      "data-front": be,
      "data-swiping": ue,
      "data-dismissible": Ce,
      "data-type": Se,
      "data-invert": Le,
      "data-swipe-out": w,
      "data-swipe-direction": C,
      "data-expanded": !!(u || (ee && oe)),
      "data-testid": n.testId,
      style: {
        "--index": c,
        "--toasts-before": c,
        "--z-index": l.length - c,
        "--offset": `${ce ? me : Ae.current}px`,
        "--initial-height": ee ? `auto` : `${ge}px`,
        ...m,
        ...n.style,
      },
      onDragEnd: () => {
        (de(!1), ie(null), (Me.current = null));
      },
      onPointerDown: (e) => {
        e.button !== 2 &&
          (Re ||
            !Ce ||
            ((ve.current = new Date()),
            he(Ae.current),
            e.target.setPointerCapture(e.pointerId),
            e.target.tagName !== `BUTTON` &&
              (de(!0), (Me.current = { x: e.clientX, y: e.clientY }))));
      },
      onPointerUp: () => {
        if (w || !Ce) return;
        Me.current = null;
        let e = Number(
            ye.current?.style.getPropertyValue(`--swipe-amount-x`).replace(`px`, ``) || 0,
          ),
          t = Number(ye.current?.style.getPropertyValue(`--swipe-amount-y`).replace(`px`, ``) || 0),
          r = new Date().getTime() - ve.current?.getTime(),
          i = re === `x` ? e : t,
          a = Math.abs(i) / r;
        if (Math.abs(i) >= Qh || a > 0.11) {
          (he(Ae.current),
            n.onDismiss == null || n.onDismiss.call(n, n),
            ae(re === `x` ? (e > 0 ? `right` : `left`) : t > 0 ? `down` : `up`),
            ze(),
            E(!0));
          return;
        } else {
          var o, s;
          ((o = ye.current) == null || o.style.setProperty(`--swipe-amount-x`, `0px`),
            (s = ye.current) == null || s.style.setProperty(`--swipe-amount-y`, `0px`));
        }
        (pe(!1), de(!1), ie(null));
      },
      onPointerMove: (t) => {
        var n, r;
        if (!Me.current || !Ce || window.getSelection()?.toString().length > 0) return;
        let i = t.clientY - Me.current.y,
          a = t.clientX - Me.current.x,
          o = e.swipeDirections ?? tg(b);
        !re && (Math.abs(a) > 1 || Math.abs(i) > 1) && ie(Math.abs(a) > Math.abs(i) ? `x` : `y`);
        let s = { x: 0, y: 0 },
          c = (e) => 1 / (1.5 + Math.abs(e) / 20);
        if (re === `y`) {
          if (o.includes(`top`) || o.includes(`bottom`))
            if ((o.includes(`top`) && i < 0) || (o.includes(`bottom`) && i > 0)) s.y = i;
            else {
              let e = i * c(i);
              s.y = Math.abs(e) < Math.abs(i) ? e : i;
            }
        } else if (re === `x` && (o.includes(`left`) || o.includes(`right`)))
          if ((o.includes(`left`) && a < 0) || (o.includes(`right`) && a > 0)) s.x = a;
          else {
            let e = a * c(a);
            s.x = Math.abs(e) < Math.abs(a) ? e : a;
          }
        ((Math.abs(s.x) > 0 || Math.abs(s.y) > 0) && pe(!0),
          (n = ye.current) == null || n.style.setProperty(`--swipe-amount-x`, `${s.x}px`),
          (r = ye.current) == null || r.style.setProperty(`--swipe-amount-y`, `${s.y}px`));
      },
    },
    De && !n.jsx && Se !== `loading`
      ? L.createElement(
          `button`,
          {
            "aria-label": ne,
            "data-disabled": Re,
            "data-close-button": !0,
            onClick:
              Re || !Ce
                ? () => {}
                : () => {
                    (ze(), n.onDismiss == null || n.onDismiss.call(n, n));
                  },
            className: eg(S?.closeButton, n?.classNames?.closeButton),
          },
          te?.close ?? Rh,
        )
      : null,
    (Se || n.icon || n.promise) && n.icon !== null && (te?.[Se] !== null || n.icon)
      ? L.createElement(
          `div`,
          { "data-icon": ``, className: eg(S?.icon, n?.classNames?.icon) },
          n.promise || (n.type === `loading` && !n.icon) ? n.icon || Be() : null,
          n.type === `loading` ? null : Ve,
        )
      : null,
    L.createElement(
      `div`,
      { "data-content": ``, className: eg(S?.content, n?.classNames?.content) },
      L.createElement(
        `div`,
        { "data-title": ``, className: eg(S?.title, n?.classNames?.title) },
        n.jsx ? n.jsx : typeof n.title == `function` ? n.title() : n.title,
      ),
      n.description
        ? L.createElement(
            `div`,
            {
              "data-description": ``,
              className: eg(v, Te, S?.description, n?.classNames?.description),
            },
            typeof n.description == `function` ? n.description() : n.description,
          )
        : null,
    ),
    L.isValidElement(n.cancel)
      ? n.cancel
      : n.cancel && Gh(n.cancel)
        ? L.createElement(
            `button`,
            {
              "data-button": !0,
              "data-cancel": !0,
              style: n.cancelButtonStyle || h,
              onClick: (e) => {
                Gh(n.cancel) &&
                  Ce &&
                  (n.cancel.onClick == null || n.cancel.onClick.call(n.cancel, e), ze());
              },
              className: eg(S?.cancelButton, n?.classNames?.cancelButton),
            },
            n.cancel.label,
          )
        : null,
    L.isValidElement(n.action)
      ? n.action
      : n.action && Gh(n.action)
        ? L.createElement(
            `button`,
            {
              "data-button": !0,
              "data-action": !0,
              style: n.actionButtonStyle || g,
              onClick: (e) => {
                Gh(n.action) &&
                  (n.action.onClick == null || n.action.onClick.call(n.action, e),
                  !e.defaultPrevented && ze());
              },
              className: eg(S?.actionButton, n?.classNames?.actionButton),
            },
            n.action.label,
          )
        : null,
  );
};
function rg() {
  if (typeof window > `u` || typeof document > `u`) return `ltr`;
  let e = document.documentElement.getAttribute(`dir`);
  return e === `auto` || !e ? window.getComputedStyle(document.documentElement).direction : e;
}
function ig(e, t) {
  let n = {};
  return (
    [e, t].forEach((e, t) => {
      let r = t === 1,
        i = r ? `--mobile-offset` : `--offset`,
        a = r ? Jh : qh;
      function o(e) {
        [`top`, `right`, `bottom`, `left`].forEach((t) => {
          n[`${i}-${t}`] = typeof e == `number` ? `${e}px` : e;
        });
      }
      typeof e == `number` || typeof e == `string`
        ? o(e)
        : typeof e == `object`
          ? [`top`, `right`, `bottom`, `left`].forEach((t) => {
              e[t] === void 0
                ? (n[`${i}-${t}`] = a)
                : (n[`${i}-${t}`] = typeof e[t] == `number` ? `${e[t]}px` : e[t]);
            })
          : o(a);
    }),
    n
  );
}
var ag = L.forwardRef(function (e, t) {
  let {
      id: n,
      invert: r,
      position: i = `bottom-right`,
      hotkey: a = [`altKey`, `KeyT`],
      expand: o,
      closeButton: s,
      className: c,
      offset: l,
      mobileOffset: u,
      theme: d = `light`,
      richColors: f,
      duration: p,
      style: m,
      visibleToasts: h = Kh,
      toastOptions: g,
      dir: _ = rg(),
      gap: v = Zh,
      icons: y,
      containerAriaLabel: b = `Notifications`,
    } = e,
    [x, ee] = L.useState([]),
    S = L.useMemo(
      () => (n ? x.filter((e) => e.toasterId === n) : x.filter((e) => !e.toasterId)),
      [x, n],
    ),
    te = L.useMemo(
      () => Array.from(new Set([i].concat(S.filter((e) => e.position).map((e) => e.position)))),
      [S, i],
    ),
    [ne, re] = L.useState([]),
    [ie, C] = L.useState(!1),
    [ae, oe] = L.useState(!1),
    [se, ce] = L.useState(
      d === `system`
        ? typeof window < `u` &&
          window.matchMedia &&
          window.matchMedia(`(prefers-color-scheme: dark)`).matches
          ? `dark`
          : `light`
        : d,
    ),
    le = L.useRef(null),
    ue = a.join(`+`).replace(/Key/g, ``).replace(/Digit/g, ``),
    de = L.useRef(null),
    w = L.useRef(!1),
    E = L.useCallback((e) => {
      ee(
        (t) => (
          t.find((t) => t.id === e.id)?.delete || Vh.dismiss(e.id),
          t.filter(({ id: t }) => t !== e.id)
        ),
      );
    }, []);
  return (
    L.useEffect(
      () =>
        Vh.subscribe((e) => {
          if (e.dismiss) {
            requestAnimationFrame(() => {
              ee((t) => t.map((t) => (t.id === e.id ? { ...t, delete: !0 } : t)));
            });
            return;
          }
          setTimeout(() => {
            tc.flushSync(() => {
              ee((t) => {
                let n = t.findIndex((t) => t.id === e.id);
                return n === -1
                  ? [e, ...t]
                  : [...t.slice(0, n), { ...t[n], ...e }, ...t.slice(n + 1)];
              });
            });
          });
        }),
      [x],
    ),
    L.useEffect(() => {
      if (d !== `system`) {
        ce(d);
        return;
      }
      if (
        (d === `system` &&
          (window.matchMedia && window.matchMedia(`(prefers-color-scheme: dark)`).matches
            ? ce(`dark`)
            : ce(`light`)),
        typeof window > `u`)
      )
        return;
      let e = window.matchMedia(`(prefers-color-scheme: dark)`);
      try {
        e.addEventListener(`change`, ({ matches: e }) => {
          ce(e ? `dark` : `light`);
        });
      } catch {
        e.addListener(({ matches: e }) => {
          try {
            ce(e ? `dark` : `light`);
          } catch (e) {
            console.error(e);
          }
        });
      }
    }, [d]),
    L.useEffect(() => {
      x.length <= 1 && C(!1);
    }, [x]),
    L.useEffect(() => {
      let e = (e) => {
        if (a.every((t) => e[t] || e.code === t)) {
          var t;
          (C(!0), (t = le.current) == null || t.focus());
        }
        e.code === `Escape` &&
          (document.activeElement === le.current || le.current?.contains(document.activeElement)) &&
          C(!1);
      };
      return (
        document.addEventListener(`keydown`, e),
        () => document.removeEventListener(`keydown`, e)
      );
    }, [a]),
    L.useEffect(() => {
      if (le.current)
        return () => {
          de.current &&
            (de.current.focus({ preventScroll: !0 }), (de.current = null), (w.current = !1));
        };
    }, [le.current]),
    L.createElement(
      `section`,
      {
        ref: t,
        "aria-label": `${b} ${ue}`,
        tabIndex: -1,
        "aria-live": `polite`,
        "aria-relevant": `additions text`,
        "aria-atomic": `false`,
        suppressHydrationWarning: !0,
      },
      te.map((t, n) => {
        let [i, a] = t.split(`-`);
        return S.length
          ? L.createElement(
              `ol`,
              {
                key: t,
                dir: _ === `auto` ? rg() : _,
                tabIndex: -1,
                ref: le,
                className: c,
                "data-sonner-toaster": !0,
                "data-sonner-theme": se,
                "data-y-position": i,
                "data-x-position": a,
                style: {
                  "--front-toast-height": `${ne[0]?.height || 0}px`,
                  "--width": `${Xh}px`,
                  "--gap": `${v}px`,
                  ...m,
                  ...ig(l, u),
                },
                onBlur: (e) => {
                  w.current &&
                    !e.currentTarget.contains(e.relatedTarget) &&
                    ((w.current = !1),
                    (de.current &&= (de.current.focus({ preventScroll: !0 }), null)));
                },
                onFocus: (e) => {
                  (e.target instanceof HTMLElement && e.target.dataset.dismissible === `false`) ||
                    w.current ||
                    ((w.current = !0), (de.current = e.relatedTarget));
                },
                onMouseEnter: () => C(!0),
                onMouseMove: () => C(!0),
                onMouseLeave: () => {
                  ae || C(!1);
                },
                onDragEnd: () => C(!1),
                onPointerDown: (e) => {
                  (e.target instanceof HTMLElement && e.target.dataset.dismissible === `false`) ||
                    oe(!0);
                },
                onPointerUp: () => oe(!1),
              },
              S.filter((e) => (!e.position && n === 0) || e.position === t).map((n, i) =>
                L.createElement(ng, {
                  key: n.id,
                  icons: y,
                  index: i,
                  toast: n,
                  defaultRichColors: f,
                  duration: g?.duration ?? p,
                  className: g?.className,
                  descriptionClassName: g?.descriptionClassName,
                  invert: r,
                  visibleToasts: h,
                  closeButton: g?.closeButton ?? s,
                  interacting: ae,
                  position: t,
                  style: g?.style,
                  unstyled: g?.unstyled,
                  classNames: g?.classNames,
                  cancelButtonStyle: g?.cancelButtonStyle,
                  actionButtonStyle: g?.actionButtonStyle,
                  closeButtonAriaLabel: g?.closeButtonAriaLabel,
                  removeToast: E,
                  toasts: S.filter((e) => e.position == n.position),
                  heights: ne.filter((e) => e.position == n.position),
                  setHeights: re,
                  expandByDefault: o,
                  gap: v,
                  expanded: ie,
                  swipeDirections: e.swipeDirections,
                }),
              ),
            )
          : null;
      }),
    )
  );
});
function og() {
  return (0, R.jsx)(`div`, {
    className: `flex min-h-screen items-center justify-center bg-background px-4`,
    children: (0, R.jsxs)(`div`, {
      className: `max-w-md text-center`,
      children: [
        (0, R.jsx)(`h1`, { className: `text-7xl font-bold text-foreground`, children: `404` }),
        (0, R.jsx)(`h2`, {
          className: `mt-4 text-xl font-semibold text-foreground`,
          children: `Page not found`,
        }),
        (0, R.jsx)(`p`, {
          className: `mt-2 text-sm text-muted-foreground`,
          children: `The page you're looking for doesn't exist or has been moved.`,
        }),
        (0, R.jsx)(`div`, {
          className: `mt-6`,
          children: (0, R.jsx)(pc, {
            to: `/`,
            className: `inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90`,
            children: `Go home`,
          }),
        }),
      ],
    }),
  });
}
function sg({ error: e, reset: t }) {
  console.error(e);
  let n = l();
  return (
    (0, L.useEffect)(() => {
      kh(e, { boundary: `tanstack_root_error_component` });
    }, [e]),
    (0, R.jsx)(`div`, {
      className: `flex min-h-screen items-center justify-center bg-background px-4`,
      children: (0, R.jsxs)(`div`, {
        className: `max-w-md text-center`,
        children: [
          (0, R.jsx)(`h1`, {
            className: `text-xl font-semibold tracking-tight text-foreground`,
            children: `This page didn't load`,
          }),
          (0, R.jsxs)(`p`, {
            className: `mt-2 text-sm text-muted-foreground`,
            children: [`Something went wrong on our end. `, e?.message || `Unknown error occurred`],
          }),
          (0, R.jsxs)(`div`, {
            className: `mt-6 flex flex-wrap justify-center gap-2`,
            children: [
              (0, R.jsx)(`button`, {
                onClick: () => {
                  (n.invalidate(), t());
                },
                className: `inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90`,
                children: `Try again`,
              }),
              (0, R.jsx)(`a`, {
                href: `/`,
                className: `inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent`,
                children: `Go home`,
              }),
            ],
          }),
        ],
      }),
    })
  );
}
var cg = _c()({
  head: () => ({
    meta: [
      { charSet: `utf-8` },
      { name: `viewport`, content: `width=device-width, initial-scale=1` },
      { title: `Muhammad Salman | Software Engineer` },
      {
        name: `description`,
        content: `Portfolio of Muhammad Salman, a Full-Stack Software Engineer specializing in MERN stack, Next.js, and modern web applications.`,
      },
      { name: `author`, content: `Muhammad Salman` },
      { property: `og:title`, content: `Muhammad Salman | Software Engineer Portfolio` },
      {
        property: `og:description`,
        content: `Explore the projects, skills, and professional experience of Muhammad Salman, Full-Stack Developer.`,
      },
      { property: `og:type`, content: `website` },
      { property: `og:url`, content: `https://your-production-url-here.com` },
      { property: `og:image`, content: `/og-image.png` },
      { name: `twitter:card`, content: `summary_large_image` },
    ],
    links: [
      { rel: `icon`, type: `image/svg+xml`, href: `/favicon.ico?v=2` },
      { rel: `stylesheet`, href: Oh },
    ],
  }),
  shellComponent: lg,
  component: ug,
  notFoundComponent: og,
  errorComponent: sg,
});
function lg({ children: e }) {
  return (0, R.jsxs)(`html`, {
    lang: `en`,
    children: [
      (0, R.jsx)(`head`, { children: (0, R.jsx)(Uc, {}) }),
      (0, R.jsxs)(`body`, { children: [e, (0, R.jsx)(Wc, {})] }),
    ],
  });
}
function ug() {
  let { queryClient: e } = cg.useRouteContext();
  return (0, R.jsxs)(Dh, {
    client: e,
    children: [
      (0, R.jsx)(jc, {}),
      (0, R.jsx)(ag, { position: `top-right`, theme: `system`, richColors: !0 }),
    ],
  });
}
async function dg() {
  try {
    let { data: e, error: t } = await bm.from(`profile`).select(`*`).limit(1).single();
    if (t) throw t;
    return e;
  } catch (e) {
    return { full_name: `ERR: ${e.message || e}`, bio: `ERROR`, title: `ERROR` };
  }
}
async function fg() {
  try {
    let { data: e, error: t } = await bm.from(`academics`).select(`*`);
    if (t) throw t;
    return e ?? [];
  } catch (e) {
    return [
      {
        id: `1`,
        degree: `ERR: ${e.message || e}`,
        institution: `ERROR`,
        start_date: `ERROR`,
        end_date: `ERROR`,
        sort_order: 0,
      },
    ];
  }
}
async function pg() {
  try {
    let { data: e, error: t } = await bm.from(`skills`).select(`*`);
    if (t) throw t;
    return e ?? [];
  } catch (e) {
    return [{ id: `1`, name: `ERR: ${e.message || e}` }];
  }
}
async function mg() {
  try {
    let { data: e, error: t } = await bm.from(`projects`).select(`*, category:categories(name)`);
    if (t) throw t;
    return e ?? [];
  } catch (e) {
    return [{ id: `1`, title: `ERR: ${e.message || e}`, description: `ERROR`, sort_order: 0 }];
  }
}
async function hg() {
  try {
    let { data: e, error: t } = await bm.from(`categories`).select(`*`).order(`name`);
    if (t) throw t;
    return e ?? [];
  } catch (e) {
    return [{ id: `1`, name: `ERR: ${e.message || e}` }];
  }
}
async function gg() {
  try {
    let { data: e, error: t } = await bm.from(`work_experience`).select(`*`);
    if (t) throw t;
    return e ?? [];
  } catch (e) {
    throw e;
  }
}
var _g = bc(`/cv`)({
    head: () => ({
      meta: [{ title: `CV / Resume` }, { name: `description`, content: `Professional CV` }],
    }),
    loader: async ({ context: { queryClient: e } }) => {
      await Promise.all([
        e.ensureQueryData({ queryKey: [`profile`], queryFn: dg }),
        e.ensureQueryData({ queryKey: [`academics`], queryFn: fg }),
        e.ensureQueryData({ queryKey: [`work`], queryFn: gg }),
        e.ensureQueryData({ queryKey: [`skills`], queryFn: pg }),
        e.ensureQueryData({ queryKey: [`projects`], queryFn: mg }),
      ]);
    },
    component: Sc(
      () => Fp(() => import(`./cv-ClcRvSq0.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5])),
      `component`,
    ),
  }),
  vg = bc(`/auth`)({
    component: Sc(
      () => Fp(() => import(`./auth-oIpT6iuq.js`), __vite__mapDeps([6, 1, 5, 4, 7, 8])),
      `component`,
    ),
  }),
  yg = bc(`/_authenticated`)({
    beforeLoad: async () => {
      let { data: e, error: t } = await bm.auth.getUser();
      if (t || !e.user) throw vt({ to: `/auth` });
      return { user: e.user };
    },
    component: Sc(
      () => Fp(() => import(`./route-CZBpeJV5.js`), __vite__mapDeps([9, 1])),
      `component`,
    ),
  }),
  bg = bc(`/`)({
    head: () => ({
      meta: [
        { title: `Muhammad Salman | Portfolio` },
        {
          name: `description`,
          content: `Personal portfolio: selected projects, skills, and how to get in touch.`,
        },
        { property: `og:title`, content: `Muhammad Salman | Portfolio` },
        {
          property: `og:description`,
          content: `Selected projects, skills, and ways to collaborate.`,
        },
      ],
    }),
    loader: async ({ context: { queryClient: e } }) => {
      await Promise.all([
        e.ensureQueryData({ queryKey: [`profile`], queryFn: dg }),
        e.ensureQueryData({ queryKey: [`academics`], queryFn: fg }),
        e.ensureQueryData({ queryKey: [`work`], queryFn: gg }),
        e.ensureQueryData({ queryKey: [`skills`], queryFn: pg }),
        e.ensureQueryData({ queryKey: [`projects`], queryFn: mg }),
      ]);
    },
    component: Sc(
      () => Fp(() => import(`./routes-BOmjfJfv.js`), __vite__mapDeps([10, 1, 2, 3, 11, 4, 8])),
      `component`,
    ),
  }),
  xg = bc(`/_authenticated/admin`)({
    component: Sc(
      () => Fp(() => import(`./admin-DkUCe3SC.js`), __vite__mapDeps([12, 1, 2, 11, 4, 5, 7])),
      `component`,
    ),
    head: () => ({ meta: [{ title: `Admin Dashboard | Muhammad Salman` }] }),
  }),
  Sg = _g.update({ id: `/cv`, path: `/cv`, getParentRoute: () => cg }),
  Cg = vg.update({ id: `/auth`, path: `/auth`, getParentRoute: () => cg }),
  wg = yg.update({ id: `/_authenticated`, getParentRoute: () => cg }),
  Tg = bg.update({ id: `/`, path: `/`, getParentRoute: () => cg }),
  Eg = {
    AuthenticatedAdminRoute: xg.update({ id: `/admin`, path: `/admin`, getParentRoute: () => wg }),
  },
  Dg = {
    IndexRoute: Tg,
    AuthenticatedRouteRoute: wg._addFileChildren(Eg),
    AuthRoute: Cg,
    CvRoute: Sg,
  },
  Og = cg._addFileChildren(Dg),
  kg = () =>
    Ic({
      routeTree: Og,
      context: { queryClient: new wh() },
      scrollRestoration: !0,
      defaultPreloadStaleTime: 0,
    });
async function Ag() {
  let e = await kg(),
    t;
  if (Cm) {
    let n = await Cm.getOptions();
    ((n.serializationAdapters = n.serializationAdapters ?? []),
      (window.__TSS_START_OPTIONS__ = n),
      (t = n.serializationAdapters),
      (e.options.defaultSsr = n.defaultSsr));
  } else ((t = []), (window.__TSS_START_OPTIONS__ = { serializationAdapters: t }));
  return (
    t.push(cs),
    e.options.serializationAdapters && t.push(...e.options.serializationAdapters),
    e.update({ basepath: ``, serializationAdapters: t }),
    e.stores.matchesId.get().length || (await ds(e)),
    e
  );
}
var jg = Ag;
async function Mg() {
  let e = await jg();
  return (window.$_TSR?.h(), e);
}
var Ng;
function Pg() {
  return (
    (Ng ||= Mg()),
    (0, R.jsx)(ps, { promise: Ng, children: (e) => (0, R.jsx)(zc, { router: e }) })
  );
}
var Fg = g();
(0, L.startTransition)(() => {
  (0, Fg.hydrateRoot)(document, (0, R.jsx)(L.StrictMode, { children: (0, R.jsx)(Pg, {}) }));
});
export {
  $s as A,
  wm as C,
  Qc as D,
  Xc as E,
  jc as O,
  Tm as S,
  Yc as T,
  Pm as _,
  pg as a,
  Nm as b,
  Eh as c,
  nh as d,
  th as f,
  Fm as g,
  Jm as h,
  mg as i,
  m as j,
  pc as k,
  gh as l,
  Am as m,
  hg as n,
  gg as o,
  Mm as p,
  dg as r,
  Wh as s,
  fg as t,
  ah as u,
  Um as v,
  bm as w,
  Dm as x,
  $m as y,
};
