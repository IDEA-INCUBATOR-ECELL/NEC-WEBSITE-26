(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [888], {
        1118: function(e, t, n) {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/_app", function() {
                return n(7373)
            }])
        },
        8199: function(e, t) {
            "use strict";
            var n, r, o, l;
            Object.defineProperty(t, "__esModule", {
                    value: !0
                }),
                function(e, t) {
                    for (var n in t) Object.defineProperty(e, n, {
                        enumerable: !0,
                        get: t[n]
                    })
                }(t, {
                    ACTION_FAST_REFRESH: function() {
                        return d
                    },
                    ACTION_NAVIGATE: function() {
                        return a
                    },
                    ACTION_PREFETCH: function() {
                        return c
                    },
                    ACTION_REFRESH: function() {
                        return u
                    },
                    ACTION_RESTORE: function() {
                        return i
                    },
                    ACTION_SERVER_ACTION: function() {
                        return f
                    },
                    ACTION_SERVER_PATCH: function() {
                        return s
                    },
                    PrefetchCacheEntryStatus: function() {
                        return r
                    },
                    PrefetchKind: function() {
                        return n
                    },
                    isThenable: function() {
                        return p
                    }
                });
            let u = "refresh",
                a = "navigate",
                i = "restore",
                s = "server-patch",
                c = "prefetch",
                d = "fast-refresh",
                f = "server-action";

            function p(e) {
                return e && ("object" == typeof e || "function" == typeof e) && "function" == typeof e.then
            }(o = n || (n = {})).AUTO = "auto", o.FULL = "full", o.TEMPORARY = "temporary", (l = r || (r = {})).fresh = "fresh", l.reusable = "reusable", l.expired = "expired", l.stale = "stale", ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        7195: function(e, t, n) {
            "use strict";

            function r(e, t, n, r) {
                return !1
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "getDomainLocale", {
                enumerable: !0,
                get: function() {
                    return r
                }
            }), n(8337), ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        8342: function(e, t, n) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "default", {
                enumerable: !0,
                get: function() {
                    return m
                }
            });
            let r = n(8754),
                o = n(5893),
                l = r._(n(7294)),
                u = n(6075),
                a = n(3955),
                i = n(8041),
                s = n(9903),
                c = n(5490),
                d = n(1928),
                f = n(257),
                p = n(4229),
                b = n(7195),
                h = n(9470),
                g = n(8199),
                v = new Set;

            function y(e, t, n, r, o, l) {
                if (l || (0, a.isLocalURL)(t)) {
                    if (!r.bypassPrefetchedCheck) {
                        let o = t + "%" + n + "%" + (void 0 !== r.locale ? r.locale : "locale" in e ? e.locale : void 0);
                        if (v.has(o)) return;
                        v.add(o)
                    }(async () => l ? e.prefetch(t, o) : e.prefetch(t, n, r))().catch(e => {})
                }
            }

            function _(e) {
                return "string" == typeof e ? e : (0, i.formatUrl)(e)
            }
            let m = l.default.forwardRef(function(e, t) {
                let n, r;
                let {
                    href: i,
                    as: v,
                    children: m,
                    prefetch: E = null,
                    passHref: w,
                    replace: j,
                    shallow: x,
                    scroll: O,
                    locale: S,
                    onClick: P,
                    onMouseEnter: C,
                    onTouchStart: k,
                    legacyBehavior: T = !1,
                    ...R
                } = e;
                n = m, T && ("string" == typeof n || "number" == typeof n) && (n = (0, o.jsx)("a", {
                    children: n
                }));
                let L = l.default.useContext(d.RouterContext),
                    M = l.default.useContext(f.AppRouterContext),
                    A = null != L ? L : M,
                    I = !L,
                    N = !1 !== E,
                    D = null === E ? g.PrefetchKind.AUTO : g.PrefetchKind.FULL,
                    {
                        href: V,
                        as: q
                    } = l.default.useMemo(() => {
                        if (!L) {
                            let e = _(i);
                            return {
                                href: e,
                                as: v ? _(v) : e
                            }
                        }
                        let [e, t] = (0, u.resolveHref)(L, i, !0);
                        return {
                            href: e,
                            as: v ? (0, u.resolveHref)(L, v) : t || e
                        }
                    }, [L, i, v]),
                    F = l.default.useRef(V),
                    z = l.default.useRef(q);
                T && (r = l.default.Children.only(n));
                let G = T ? r && "object" == typeof r && r.ref : t,
                    [H, U, W] = (0, p.useIntersection)({
                        rootMargin: "200px"
                    }),
                    K = l.default.useCallback(e => {
                        (z.current !== q || F.current !== V) && (W(), z.current = q, F.current = V), H(e), G && ("function" == typeof G ? G(e) : "object" == typeof G && (G.current = e))
                    }, [q, G, V, W, H]);
                l.default.useEffect(() => {
                    A && U && N && y(A, V, q, {
                        locale: S
                    }, {
                        kind: D
                    }, I)
                }, [q, V, U, S, N, null == L ? void 0 : L.locale, A, I, D]);
                let B = {
                    ref: K,
                    onClick(e) {
                        T || "function" != typeof P || P(e), T && r.props && "function" == typeof r.props.onClick && r.props.onClick(e), A && !e.defaultPrevented && function(e, t, n, r, o, u, i, s, c) {
                            let {
                                nodeName: d
                            } = e.currentTarget;
                            if ("A" === d.toUpperCase() && (function(e) {
                                    let t = e.currentTarget.getAttribute("target");
                                    return t && "_self" !== t || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.nativeEvent && 2 === e.nativeEvent.which
                                }(e) || !c && !(0, a.isLocalURL)(n))) return;
                            e.preventDefault();
                            let f = () => {
                                let e = null == i || i;
                                "beforePopState" in t ? t[o ? "replace" : "push"](n, r, {
                                    shallow: u,
                                    locale: s,
                                    scroll: e
                                }) : t[o ? "replace" : "push"](r || n, {
                                    scroll: e
                                })
                            };
                            c ? l.default.startTransition(f) : f()
                        }(e, A, V, q, j, x, O, S, I)
                    },
                    onMouseEnter(e) {
                        T || "function" != typeof C || C(e), T && r.props && "function" == typeof r.props.onMouseEnter && r.props.onMouseEnter(e), A && (N || !I) && y(A, V, q, {
                            locale: S,
                            priority: !0,
                            bypassPrefetchedCheck: !0
                        }, {
                            kind: D
                        }, I)
                    },
                    onTouchStart: function(e) {
                        T || "function" != typeof k || k(e), T && r.props && "function" == typeof r.props.onTouchStart && r.props.onTouchStart(e), A && (N || !I) && y(A, V, q, {
                            locale: S,
                            priority: !0,
                            bypassPrefetchedCheck: !0
                        }, {
                            kind: D
                        }, I)
                    }
                };
                if ((0, s.isAbsoluteUrl)(q)) B.href = q;
                else if (!T || w || "a" === r.type && !("href" in r.props)) {
                    let e = void 0 !== S ? S : null == L ? void 0 : L.locale,
                        t = (null == L ? void 0 : L.isLocaleDomain) && (0, b.getDomainLocale)(q, e, null == L ? void 0 : L.locales, null == L ? void 0 : L.domainLocales);
                    B.href = t || (0, h.addBasePath)((0, c.addLocale)(q, e, null == L ? void 0 : L.defaultLocale))
                }
                return T ? l.default.cloneElement(r, B) : (0, o.jsx)("a", { ...R,
                    ...B,
                    children: n
                })
            });
            ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        4229: function(e, t, n) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "useIntersection", {
                enumerable: !0,
                get: function() {
                    return i
                }
            });
            let r = n(7294),
                o = n(4474),
                l = "function" == typeof IntersectionObserver,
                u = new Map,
                a = [];

            function i(e) {
                let {
                    rootRef: t,
                    rootMargin: n,
                    disabled: i
                } = e, s = i || !l, [c, d] = (0, r.useState)(!1), f = (0, r.useRef)(null), p = (0, r.useCallback)(e => {
                    f.current = e
                }, []);
                return (0, r.useEffect)(() => {
                    if (l) {
                        if (s || c) return;
                        let e = f.current;
                        if (e && e.tagName) return function(e, t, n) {
                            let {
                                id: r,
                                observer: o,
                                elements: l
                            } = function(e) {
                                let t;
                                let n = {
                                        root: e.root || null,
                                        margin: e.rootMargin || ""
                                    },
                                    r = a.find(e => e.root === n.root && e.margin === n.margin);
                                if (r && (t = u.get(r))) return t;
                                let o = new Map;
                                return t = {
                                    id: n,
                                    observer: new IntersectionObserver(e => {
                                        e.forEach(e => {
                                            let t = o.get(e.target),
                                                n = e.isIntersecting || e.intersectionRatio > 0;
                                            t && n && t(n)
                                        })
                                    }, e),
                                    elements: o
                                }, a.push(n), u.set(n, t), t
                            }(n);
                            return l.set(e, t), o.observe(e),
                                function() {
                                    if (l.delete(e), o.unobserve(e), 0 === l.size) {
                                        o.disconnect(), u.delete(r);
                                        let e = a.findIndex(e => e.root === r.root && e.margin === r.margin);
                                        e > -1 && a.splice(e, 1)
                                    }
                                }
                        }(e, e => e && d(e), {
                            root: null == t ? void 0 : t.current,
                            rootMargin: n
                        })
                    } else if (!c) {
                        let e = (0, o.requestIdleCallback)(() => d(!0));
                        return () => (0, o.cancelIdleCallback)(e)
                    }
                }, [s, n, t, c, f.current]), [p, c, (0, r.useCallback)(() => {
                    d(!1)
                }, [])]
            }("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        2602: function(e, t, n) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                    value: !0
                }),
                function(e, t) {
                    for (var n in t) Object.defineProperty(e, n, {
                        enumerable: !0,
                        get: t[n]
                    })
                }(t, {
                    default: function() {
                        return a
                    },
                    noSSR: function() {
                        return u
                    }
                });
            let r = n(8754);
            n(5893), n(7294);
            let o = r._(n(5491));

            function l(e) {
                return {
                    default: (null == e ? void 0 : e.default) || e
                }
            }

            function u(e, t) {
                return delete t.webpack, delete t.modules, e(t)
            }

            function a(e, t) {
                let n = o.default,
                    r = {
                        loading: e => {
                            let {
                                error: t,
                                isLoading: n,
                                pastDelay: r
                            } = e;
                            return null
                        }
                    };
                e instanceof Promise ? r.loader = () => e : "function" == typeof e ? r.loader = e : "object" == typeof e && (r = { ...r,
                    ...e
                });
                let a = (r = { ...r,
                    ...t
                }).loader;
                return (r.loadableGenerated && (r = { ...r,
                    ...r.loadableGenerated
                }, delete r.loadableGenerated), "boolean" != typeof r.ssr || r.ssr) ? n({ ...r,
                    loader: () => null != a ? a().then(l) : Promise.resolve(l(() => null))
                }) : (delete r.webpack, delete r.modules, u(n, r))
            }("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        1159: function(e, t, n) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "LoadableContext", {
                enumerable: !0,
                get: function() {
                    return r
                }
            });
            let r = n(8754)._(n(7294)).default.createContext(null)
        },
        5491: function(e, t, n) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "default", {
                enumerable: !0,
                get: function() {
                    return f
                }
            });
            let r = n(8754)._(n(7294)),
                o = n(1159),
                l = [],
                u = [],
                a = !1;

            function i(e) {
                let t = e(),
                    n = {
                        loading: !0,
                        loaded: null,
                        error: null
                    };
                return n.promise = t.then(e => (n.loading = !1, n.loaded = e, e)).catch(e => {
                    throw n.loading = !1, n.error = e, e
                }), n
            }
            class s {
                promise() {
                    return this._res.promise
                }
                retry() {
                    this._clearTimeouts(), this._res = this._loadFn(this._opts.loader), this._state = {
                        pastDelay: !1,
                        timedOut: !1
                    };
                    let {
                        _res: e,
                        _opts: t
                    } = this;
                    e.loading && ("number" == typeof t.delay && (0 === t.delay ? this._state.pastDelay = !0 : this._delay = setTimeout(() => {
                        this._update({
                            pastDelay: !0
                        })
                    }, t.delay)), "number" == typeof t.timeout && (this._timeout = setTimeout(() => {
                        this._update({
                            timedOut: !0
                        })
                    }, t.timeout))), this._res.promise.then(() => {
                        this._update({}), this._clearTimeouts()
                    }).catch(e => {
                        this._update({}), this._clearTimeouts()
                    }), this._update({})
                }
                _update(e) {
                    this._state = { ...this._state,
                        error: this._res.error,
                        loaded: this._res.loaded,
                        loading: this._res.loading,
                        ...e
                    }, this._callbacks.forEach(e => e())
                }
                _clearTimeouts() {
                    clearTimeout(this._delay), clearTimeout(this._timeout)
                }
                getCurrentValue() {
                    return this._state
                }
                subscribe(e) {
                    return this._callbacks.add(e), () => {
                        this._callbacks.delete(e)
                    }
                }
                constructor(e, t) {
                    this._loadFn = e, this._opts = t, this._callbacks = new Set, this._delay = null, this._timeout = null, this.retry()
                }
            }

            function c(e) {
                return function(e, t) {
                    let n = Object.assign({
                            loader: null,
                            loading: null,
                            delay: 200,
                            timeout: null,
                            webpack: null,
                            modules: null
                        }, t),
                        l = null;

                    function i() {
                        if (!l) {
                            let t = new s(e, n);
                            l = {
                                getCurrentValue: t.getCurrentValue.bind(t),
                                subscribe: t.subscribe.bind(t),
                                retry: t.retry.bind(t),
                                promise: t.promise.bind(t)
                            }
                        }
                        return l.promise()
                    }
                    if (!a) {
                        let e = n.webpack ? n.webpack() : n.modules;
                        e && u.push(t => {
                            for (let n of e)
                                if (t.includes(n)) return i()
                        })
                    }

                    function c(e, t) {
                        ! function() {
                            i();
                            let e = r.default.useContext(o.LoadableContext);
                            e && Array.isArray(n.modules) && n.modules.forEach(t => {
                                e(t)
                            })
                        }();
                        let u = r.default.useSyncExternalStore(l.subscribe, l.getCurrentValue, l.getCurrentValue);
                        return r.default.useImperativeHandle(t, () => ({
                            retry: l.retry
                        }), []), r.default.useMemo(() => {
                            var t;
                            return u.loading || u.error ? r.default.createElement(n.loading, {
                                isLoading: u.loading,
                                pastDelay: u.pastDelay,
                                timedOut: u.timedOut,
                                error: u.error,
                                retry: l.retry
                            }) : u.loaded ? r.default.createElement((t = u.loaded) && t.default ? t.default : t, e) : null
                        }, [e, u])
                    }
                    return c.preload = () => i(), c.displayName = "LoadableComponent", r.default.forwardRef(c)
                }(i, e)
            }

            function d(e, t) {
                let n = [];
                for (; e.length;) {
                    let r = e.pop();
                    n.push(r(t))
                }
                return Promise.all(n).then(() => {
                    if (e.length) return d(e, t)
                })
            }
            c.preloadAll = () => new Promise((e, t) => {
                d(l).then(e, t)
            }), c.preloadReady = e => (void 0 === e && (e = []), new Promise(t => {
                let n = () => (a = !0, t());
                d(u, e).then(n, n)
            })), window.__NEXT_PRELOADREADY = c.preloadReady;
            let f = c
        },
        7373: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function() {
                    return R
                }
            });
            var r, o = n(5893);
            n(4389), n(8987);
            var l = n(5152),
                u = n.n(l),
                a = n(2607),
                i = n(7294),
                s = n(1664),
                c = n.n(s);

            function d() {
                return (d = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(this, arguments)
            }
            var f = function(e) {
                    return i.createElement("svg", d({
                        xmlns: "http://www.w3.org/2000/svg",
                        fill: "none",
                        viewBox: "0 0 80 28"
                    }, e), r || (r = i.createElement("path", {
                        fill: "currentColor",
                        fillRule: "evenodd",
                        d: "M19.571 0a2.334 2.334 0 0 0-1.669 3.966l7.795 7.974H13.646c-.613 0-1.2.241-1.637.67L.697 23.744A2.334 2.334 0 1 0 3.97 27.07L14.602 16.61h16.64a2.334 2.334 0 0 0 1.67-3.966l-7.795-7.975h26.145a2.334 2.334 0 0 0 0-4.668zm44.81 12.869v-2.686h-2.567V9.32q0-.654.31-1.015.31-.37 1.1-.37.319 0 .62.06.311.057.52.125l.638-2.685a10 10 0 0 0-1.023-.227 8.3 8.3 0 0 0-1.502-.126q-1.217 0-2.174.462a3.5 3.5 0 0 0-1.51 1.384q-.546.923-.546 2.325v.931h-1.82v2.686h1.82v10.204h3.567V12.869zm4.535 14.928q.597.109 1.276.109 1.327 0 2.266-.428a4 4 0 0 0 1.552-1.2 6 6 0 0 0 .982-1.813l5.01-14.282h-3.785l-2.694 9.466h-.134l-2.668-9.466h-3.76l4.624 13.259-.21.545q-.234.604-.612.856-.37.252-.882.235a4.4 4.4 0 0 1-1.132-.21l-.806 2.669q.386.16.974.26m-24.52.109q-.68 0-1.276-.11a4.6 4.6 0 0 1-.973-.26l.806-2.668q.63.194 1.133.21.511.017.88-.235.379-.252.613-.856l.21-.545-4.624-13.259h3.76l2.668 9.466h.134l2.694-9.466h3.785l-5.01 14.282a6 6 0 0 1-.982 1.813q-.613.78-1.552 1.2-.94.428-2.266.428",
                        clipRule: "evenodd"
                    })))
                },
                p = n(7361),
                b = n.n(p),
                h = () => {
                    let e = (0, a.Z)(e => e.selectedCube);
                    return (0, o.jsx)(c(), {
                        href: "/",
                        onClick: t => {
                            t.preventDefault(), e && (a.Z.setState({
                                selectedCube: null
                            }), a.Z.setState({
                                activeIndex: -1
                            }))
                        },
                        children: (0, o.jsx)(f, {
                            className: b().logo
                        })
                    })
                },
                g = n(7272),
                v = n.n(g),
                y = () => (0, o.jsx)("nav", {
                    className: v().navigation
                }),
                _ = n(1030),
                m = n.n(_);
            let E = u()(() => Promise.all([n.e(388), n.e(737), n.e(782), n.e(769), n.e(961), n.e(333)]).then(n.bind(n, 1333)), {
                loadableGenerated: {
                    webpack: () => [1333]
                },
                ssr: !1
            });
            var w = e => {
                    let {
                        children: t
                    } = e, n = (0, i.useRef)();
                    return (0, o.jsxs)(o.Fragment, {
                        children: [(0, o.jsx)(y, {}), (0, o.jsxs)("div", {
                            className: m().pageWrapper,
                            ref: n,
                            children: [(0, o.jsx)(E, {
                                eventSource: n,
                                eventPrefix: "client"
                            }), t]
                        })]
                    })
                },
                j = n(1163),
                x = n(8696),
                O = n.n(x);
            let S = Array(12).fill("");
            var P = () => {
                let e = (0, j.useRouter)().query;
                return e && Object.keys(e).includes("guide") ? (0, o.jsx)("div", {
                    className: O().guide,
                    children: S.map((e, t) => (0, o.jsx)("div", {
                        className: O().col
                    }, t))
                }) : null
            };
            let C = u()(() => Promise.all([n.e(727), n.e(213)]).then(n.bind(n, 7213)), {
                    loadableGenerated: {
                        webpack: () => [7213]
                    },
                    ssr: !0
                }),
                k = u()(() => Promise.all([n.e(737), n.e(769), n.e(977), n.e(579)]).then(n.bind(n, 4579)), {
                    loadableGenerated: {
                        webpack: () => [4579]
                    },
                    ssr: !1
                }),
                T = u()(() => Promise.all([n.e(913), n.e(25)]).then(n.bind(n, 1025)), {
                    loadableGenerated: {
                        webpack: () => [1025]
                    },
                    ssr: !1
                });

            function R(e) {
                let {
                    Component: t,
                    pageProps: n
                } = e;
                return (0, o.jsxs)(o.Fragment, {
                    children: [(0, o.jsx)(C, {}), (0, o.jsx)(k, {}), (0, o.jsx)(T, {}), (0, o.jsx)(w, {
                        children: (0, o.jsx)(t, { ...n
                        })
                    }), (0, o.jsx)(a.r, {}), (0, o.jsx)(P, {})]
                })
            }
        },
        2607: function(e, t, n) {
            "use strict";
            let r;
            n.d(t, {
                r: function() {
                    return _
                },
                Z: function() {
                    return y
                }
            });
            var o = n(7294);
            let l = e => {
                    let t;
                    let n = new Set,
                        r = (e, r) => {
                            let o = "function" == typeof e ? e(t) : e;
                            if (!Object.is(o, t)) {
                                let e = t;
                                t = (null != r ? r : "object" != typeof o || null === o) ? o : Object.assign({}, t, o), n.forEach(n => n(t, e))
                            }
                        },
                        o = () => t,
                        l = {
                            setState: r,
                            getState: o,
                            getInitialState: () => u,
                            subscribe: e => (n.add(e), () => n.delete(e)),
                            destroy: () => {
                                console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."), n.clear()
                            }
                        },
                        u = t = e(r, o, l);
                    return l
                },
                u = e => e ? l(e) : l;
            var a = n(2798);
            let {
                useDebugValue: i
            } = o, {
                useSyncExternalStoreWithSelector: s
            } = a, c = !1, d = e => e, f = e => {
                "function" != typeof e && console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");
                let t = "function" == typeof e ? u(e) : e,
                    n = (e, n) => (function(e, t = d, n) {
                        n && !c && (console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"), c = !0);
                        let r = s(e.subscribe, e.getState, e.getServerState || e.getInitialState, t, n);
                        return i(r), r
                    })(t, e, n);
                return Object.assign(n, t), n
            };
            var p = n(2370),
                b = n.n(p);
            let h = parseInt(b()["breakpoint-medium"]),
                g = parseInt(b()["breakpoint-desktop"]),
                v = (r = (e, t) => ({
                    hasSiteLoaded: !0,
                    loadingProgress: 100,
                    selectedCube: null,
                    hasHovered: !1,
                    activeIndex: -1,
                    carouselDirection: 0,
                    carouselState: "idle",
                    isExpandedView: !1,
                    cameraFocus: "scene",
                    isDesktop: null,
                    imageBlobs: {}
                })) ? f(r) : f;
            var y = v;
            let _ = () => {
                let e = v(e => e.loadingProgress),
                    t = v(e => e.hasSiteLoaded),
                    n = v(e => e.selectedCube),
                    r = v(e => e.isExpandedView);
                return (0, o.useEffect)(() => {
                    document.body.classList.toggle("ready", 100 === e)
                }, [e]), (0, o.useEffect)(() => {
                    document.body.classList.toggle("loaded", t)
                }, [t]), (0, o.useEffect)(() => {
                    document.body.classList.toggle("cube", !!n)
                }, [n]), (0, o.useEffect)(() => {
                    let e = () => {
                        let e = window.innerWidth > h || window.innerWidth > window.innerHeight;
                        v.setState({
                            isExpandedView: e
                        })
                    };
                    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                }, []), (0, o.useEffect)(() => {
                    let e = () => {
                        let e = window.innerWidth > g;
                        v.setState({
                            isDesktop: e
                        })
                    };
                    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                }, []), (0, o.useEffect)(() => {
                    let e = () => {
                        n && r && (v.setState({
                            selectedCube: null
                        }), v.setState({
                            activeIndex: -1
                        }))
                    };
                    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                }, [n, r]), null
            }
        },
        1030: function(e) {
            e.exports = {
                pageWrapper: "Layout_pageWrapper__7SEgk"
            }
        },
        8696: function(e) {
            e.exports = {
                guide: "Guide_guide__EfOst",
                col: "Guide_col__78og3"
            }
        },
        7361: function(e) {
            e.exports = {
                logo: "Logo_logo__QBNah"
            }
        },
        7272: function(e) {
            e.exports = {
                navigation: "Navigation_navigation__JTBXP"
            }
        },
        2370: function(e) {
            e.exports = {
                "breakpoint-medium": "700px",
                "breakpoint-desktop": "1000px",
                "breakpoint-large": "1400px",
                "color-white": "#fff",
                "color-black": "#000",
                "color-dark-grey": "#2f2f2f",
                "color-grey": "#969696",
                "color-green-lending-protocol": "#5bf1b0",
                "color-blue-liquid-staking": "#1779f9",
                "color-blue": "#0081ff",
                "color-red-tao-bridge": "#e3473e",
                "color-green-soul": "#71e975",
                "color-light-blue-ush-stablecoin": "#72afff",
                "color-booster": "#e04040",
                "color-orange": "#f7931a",
                "gradient-lending-protocol": "linear-gradient(155.65deg, #6cf1b0 7.65%, #16d0f9 112.15%)",
                "gradient-liquid-staking": "linear-gradient(155.65deg, #6c79f9 7.65%, #16d0f9 112.15%)",
                "gradient-tao-bridge": "linear-gradient(180deg, #f37b6a 4.79%, #df0d00 102.08%)",
                "gradient-soul": "linear-gradient(180deg, #71e975 0%, #14ac1a 100%)",
                "gradient-ush-stablecoin": "linear-gradient(155.65deg, #72cfff 7.65%, #168cf9 112.15%)",
                "gradient-detail-stroke": "linear-gradient(142.91deg, #a3b2ff 10.13%, rgba(122, 255, 207, 0.45) 60.6%, rgba(188, 122, 255, 0) 102.97%)"
            }
        },
        4389: function() {},
        8987: function() {},
        5152: function(e, t, n) {
            e.exports = n(2602)
        },
        1664: function(e, t, n) {
            e.exports = n(8342)
        },
        1163: function(e, t, n) {
            e.exports = n(3079)
        },
        3250: function(e, t, n) {
            "use strict";
            var r = n(7294),
                o = "function" == typeof Object.is ? Object.is : function(e, t) {
                    return e === t && (0 !== e || 1 / e == 1 / t) || e != e && t != t
                },
                l = r.useState,
                u = r.useEffect,
                a = r.useLayoutEffect,
                i = r.useDebugValue;

            function s(e) {
                var t = e.getSnapshot;
                e = e.value;
                try {
                    var n = t();
                    return !o(e, n)
                } catch (e) {
                    return !0
                }
            }
            var c = "undefined" == typeof window || void 0 === window.document || void 0 === window.document.createElement ? function(e, t) {
                return t()
            } : function(e, t) {
                var n = t(),
                    r = l({
                        inst: {
                            value: n,
                            getSnapshot: t
                        }
                    }),
                    o = r[0].inst,
                    c = r[1];
                return a(function() {
                    o.value = n, o.getSnapshot = t, s(o) && c({
                        inst: o
                    })
                }, [e, n, t]), u(function() {
                    return s(o) && c({
                        inst: o
                    }), e(function() {
                        s(o) && c({
                            inst: o
                        })
                    })
                }, [e]), i(n), n
            };
            t.useSyncExternalStore = void 0 !== r.useSyncExternalStore ? r.useSyncExternalStore : c
        },
        139: function(e, t, n) {
            "use strict";
            var r = n(7294),
                o = n(1688),
                l = "function" == typeof Object.is ? Object.is : function(e, t) {
                    return e === t && (0 !== e || 1 / e == 1 / t) || e != e && t != t
                },
                u = o.useSyncExternalStore,
                a = r.useRef,
                i = r.useEffect,
                s = r.useMemo,
                c = r.useDebugValue;
            t.useSyncExternalStoreWithSelector = function(e, t, n, r, o) {
                var d = a(null);
                if (null === d.current) {
                    var f = {
                        hasValue: !1,
                        value: null
                    };
                    d.current = f
                } else f = d.current;
                var p = u(e, (d = s(function() {
                    function e(e) {
                        if (!i) {
                            if (i = !0, u = e, e = r(e), void 0 !== o && f.hasValue) {
                                var t = f.value;
                                if (o(t, e)) return a = t
                            }
                            return a = e
                        }
                        if (t = a, l(u, e)) return t;
                        var n = r(e);
                        return void 0 !== o && o(t, n) ? t : (u = e, a = n)
                    }
                    var u, a, i = !1,
                        s = void 0 === n ? null : n;
                    return [function() {
                        return e(t())
                    }, null === s ? void 0 : function() {
                        return e(s())
                    }]
                }, [t, n, r, o]))[0], d[1]);
                return i(function() {
                    f.hasValue = !0, f.value = p
                }, [p]), c(p), p
            }
        },
        1688: function(e, t, n) {
            "use strict";
            e.exports = n(3250)
        },
        2798: function(e, t, n) {
            "use strict";
            e.exports = n(139)
        }
    },
    function(e) {
        var t = function(t) {
            return e(e.s = t)
        };
        e.O(0, [774, 179], function() {
            return t(1118), t(3079)
        }), _N_E = e.O()
    }
]);