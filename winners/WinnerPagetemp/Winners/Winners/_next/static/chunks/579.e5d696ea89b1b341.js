"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [579], {
        4579: function(e, t, r) {
            r.r(t), r.d(t, {
                default: function() {
                    return f
                }
            });
            var n = r(7294),
                a = r(5769),
                u = r(9477);
            let s = "undefined" == typeof window || !window.navigator || /ServerSideRendering|^Deno\//.test(window.navigator.userAgent) ? n.useEffect : n.useLayoutEffect,
                o = 0,
                c = function(e) {
                    let t = "function" == typeof e ? function(e) {
                            let t;
                            let r = new Set,
                                n = (e, n) => {
                                    let a = "function" == typeof e ? e(t) : e;
                                    if (a !== t) {
                                        let e = t;
                                        t = n ? a : Object.assign({}, t, a), r.forEach(r => r(t, e))
                                    }
                                },
                                a = () => t,
                                u = (e, n = a, u = Object.is) => {
                                    console.warn("[DEPRECATED] Please use `subscribeWithSelector` middleware");
                                    let s = n(t);

                                    function o() {
                                        let r = n(t);
                                        if (!u(s, r)) {
                                            let t = s;
                                            e(s = r, t)
                                        }
                                    }
                                    return r.add(o), () => r.delete(o)
                                },
                                s = {
                                    setState: n,
                                    getState: a,
                                    subscribe: (e, t, n) => t || n ? u(e, t, n) : (r.add(e), () => r.delete(e)),
                                    destroy: () => r.clear()
                                };
                            return t = e(n, a, s), s
                        }(e) : e,
                        r = (e = t.getState, r = Object.is) => {
                            let a;
                            let [, u] = (0, n.useReducer)(e => e + 1, 0), o = t.getState(), c = (0, n.useRef)(o), l = (0, n.useRef)(e), i = (0, n.useRef)(r), d = (0, n.useRef)(!1), f = (0, n.useRef)();
                            void 0 === f.current && (f.current = e(o));
                            let g = !1;
                            (c.current !== o || l.current !== e || i.current !== r || d.current) && (a = e(o), g = !r(f.current, a)), s(() => {
                                g && (f.current = a), c.current = o, l.current = e, i.current = r, d.current = !1
                            });
                            let b = (0, n.useRef)(o);
                            s(() => {
                                let e = () => {
                                        try {
                                            let e = t.getState(),
                                                r = l.current(e);
                                            i.current(f.current, r) || (c.current = e, f.current = r, u())
                                        } catch (e) {
                                            d.current = !0, u()
                                        }
                                    },
                                    r = t.subscribe(e);
                                return t.getState() !== b.current && e(), r
                            }, []);
                            let h = g ? a : f.current;
                            return (0, n.useDebugValue)(h), h
                        };
                    return Object.assign(r, t), r[Symbol.iterator] = function() {
                        console.warn("[useStore, api] = create() is deprecated and will be removed in v4");
                        let e = [r, t];
                        return {
                            next() {
                                let t = e.length <= 0;
                                return {
                                    value: e.shift(),
                                    done: t
                                }
                            }
                        }
                    }, r
                }(e => (u.DefaultLoadingManager.onStart = (t, r, n) => {
                    e({
                        active: !0,
                        item: t,
                        loaded: r,
                        total: n,
                        progress: (r - o) / (n - o) * 100
                    })
                }, u.DefaultLoadingManager.onLoad = () => {
                    e({
                        active: !1
                    })
                }, u.DefaultLoadingManager.onError = t => e(e => ({
                    errors: [...e.errors, t]
                })), u.DefaultLoadingManager.onProgress = (t, r, n) => {
                    r === n && (o = n), e({
                        active: !0,
                        item: t,
                        loaded: r,
                        total: n,
                        progress: (r - o) / (n - o) * 100 || 100
                    })
                }, {
                    errors: [],
                    active: !1,
                    progress: 0,
                    item: "",
                    loaded: 0,
                    total: 0
                }));
            var l = r(2607),
                i = r(2977);
            let d = Object.keys(i.W).length;
            a.m.preload("images/emoji-tech.svg"), a.m.preload("images/emoji-marketing.svg"), a.m.preload("images/emoji-design.svg"), a.m.preload("images/emoji-events.svg"), a.m.preload("images/emoji-pr.svg"), a.m.preload("images/emoji-content.svg"), a.m.preload("images/emoji-finance.svg");
            var f = () => {
                let e = (0, l.Z)(e => e.imageBlobs);
                (0, n.useEffect)(() => {
                    let e = async (e, t) => {
                        let r = await fetch(t),
                            n = await r.blob(),
                            a = URL.createObjectURL(n);
                        l.Z.setState({
                            imageBlobs: { ...l.Z.getState().imageBlobs,
                                [e]: a
                            }
                        })
                    };
                    Object.keys(i.W).forEach(t => e(t, i.W[t]))
                }, []);
                let t = c(),
                    r = (0, n.useRef)(null).current,
                    a = (0, n.useRef)(0);
                return (0, n.useEffect)(() => {
                    if (!Object.keys(e)) return;
                    let n = (Object.keys(e).length / d * 100 + t.progress) * .5;
                    return r = setInterval(() => {
                        if (100 == n && a.current >= 99) {
                            clearInterval(r), l.Z.setState({
                                loadingProgress: 100
                            });
                            let e = document.querySelector("#loader-icon"),
                                t = () => l.Z.setState({
                                    hasSiteLoaded: !0
                                });
                            e.addEventListener("animationiteration", () => {
                                e.classList.add("done"), e.addEventListener("animationend", t, {
                                    once: !0
                                })
                            }, {
                                once: !0
                            });
                            return
                        }
                        a.current += 2 + Math.floor(10 * Math.random()), a.current = Math.min(a.current, 99), l.Z.setState({
                            loadingProgress: a.current
                        })
                    }, 1e3 / 60), () => clearInterval(r)
                }, [t, e]), null
            }
        }
    }
]);