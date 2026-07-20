(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [738], {
        3454: function(t, e, i) {
            "use strict";
            var r, s;
            t.exports = (null == (r = i.g.process) ? void 0 : r.env) && "object" == typeof(null == (s = i.g.process) ? void 0 : s.env) ? i.g.process : i(7663)
        },
        4080: function(t, e, i) {
            "use strict";
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), Object.defineProperty(e, "Image", {
                enumerable: !0,
                get: function() {
                    return x
                }
            });
            let r = i(8754),
                s = i(1757),
                n = i(5893),
                o = s._(i(7294)),
                a = r._(i(3935)),
                l = r._(i(3867)),
                u = i(5283),
                h = i(6594),
                d = i(3945);
            i(3179);
            let c = i(1928),
                p = r._(i(3872)),
                m = {
                    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
                    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
                    path: "/_next/image",
                    loader: "default",
                    dangerouslyAllowSVG: !1,
                    unoptimized: !1
                };

            function f(t, e, i, r, s, n, o) {
                let a = null == t ? void 0 : t.src;
                t && t["data-loaded-src"] !== a && (t["data-loaded-src"] = a, ("decode" in t ? t.decode() : Promise.resolve()).catch(() => {}).then(() => {
                    if (t.parentElement && t.isConnected) {
                        if ("empty" !== e && s(!0), null == i ? void 0 : i.current) {
                            let e = new Event("load");
                            Object.defineProperty(e, "target", {
                                writable: !1,
                                value: t
                            });
                            let r = !1,
                                s = !1;
                            i.current({ ...e,
                                nativeEvent: e,
                                currentTarget: t,
                                target: t,
                                isDefaultPrevented: () => r,
                                isPropagationStopped: () => s,
                                persist: () => {},
                                preventDefault: () => {
                                    r = !0, e.preventDefault()
                                },
                                stopPropagation: () => {
                                    s = !0, e.stopPropagation()
                                }
                            })
                        }(null == r ? void 0 : r.current) && r.current(t)
                    }
                }))
            }

            function v(t) {
                return o.use ? {
                    fetchPriority: t
                } : {
                    fetchpriority: t
                }
            }
            let g = (0, o.forwardRef)((t, e) => {
                let {
                    src: i,
                    srcSet: r,
                    sizes: s,
                    height: a,
                    width: l,
                    decoding: u,
                    className: h,
                    style: d,
                    fetchPriority: c,
                    placeholder: p,
                    loading: m,
                    unoptimized: g,
                    fill: y,
                    onLoadRef: x,
                    onLoadingCompleteRef: P,
                    setBlurComplete: b,
                    setShowAltText: w,
                    sizesInput: T,
                    onLoad: S,
                    onError: A,
                    ...E
                } = t;
                return (0, n.jsx)("img", { ...E,
                    ...v(c),
                    loading: m,
                    width: l,
                    height: a,
                    decoding: u,
                    "data-nimg": y ? "fill" : "1",
                    className: h,
                    style: d,
                    sizes: s,
                    srcSet: r,
                    src: i,
                    ref: (0, o.useCallback)(t => {
                        e && ("function" == typeof e ? e(t) : "object" == typeof e && (e.current = t)), t && (A && (t.src = t.src), t.complete && f(t, p, x, P, b, g, T))
                    }, [i, p, x, P, b, A, g, T, e]),
                    onLoad: t => {
                        f(t.currentTarget, p, x, P, b, g, T)
                    },
                    onError: t => {
                        w(!0), "empty" !== p && b(!0), A && A(t)
                    }
                })
            });

            function y(t) {
                let {
                    isAppRouter: e,
                    imgAttributes: i
                } = t, r = {
                    as: "image",
                    imageSrcSet: i.srcSet,
                    imageSizes: i.sizes,
                    crossOrigin: i.crossOrigin,
                    referrerPolicy: i.referrerPolicy,
                    ...v(i.fetchPriority)
                };
                return e && a.default.preload ? (a.default.preload(i.src, r), null) : (0, n.jsx)(l.default, {
                    children: (0, n.jsx)("link", {
                        rel: "preload",
                        href: i.srcSet ? void 0 : i.src,
                        ...r
                    }, "__nimg-" + i.src + i.srcSet + i.sizes)
                })
            }
            let x = (0, o.forwardRef)((t, e) => {
                let i = (0, o.useContext)(c.RouterContext),
                    r = (0, o.useContext)(d.ImageConfigContext),
                    s = (0, o.useMemo)(() => {
                        var t;
                        let e = m || r || h.imageConfigDefault,
                            i = [...e.deviceSizes, ...e.imageSizes].sort((t, e) => t - e),
                            s = e.deviceSizes.sort((t, e) => t - e),
                            n = null == (t = e.qualities) ? void 0 : t.sort((t, e) => t - e);
                        return { ...e,
                            allSizes: i,
                            deviceSizes: s,
                            qualities: n
                        }
                    }, [r]),
                    {
                        onLoad: a,
                        onLoadingComplete: l
                    } = t,
                    f = (0, o.useRef)(a);
                (0, o.useEffect)(() => {
                    f.current = a
                }, [a]);
                let v = (0, o.useRef)(l);
                (0, o.useEffect)(() => {
                    v.current = l
                }, [l]);
                let [x, P] = (0, o.useState)(!1), [b, w] = (0, o.useState)(!1), {
                    props: T,
                    meta: S
                } = (0, u.getImgProps)(t, {
                    defaultLoader: p.default,
                    imgConf: s,
                    blurComplete: x,
                    showAltText: b
                });
                return (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(g, { ...T,
                        unoptimized: S.unoptimized,
                        placeholder: S.placeholder,
                        fill: S.fill,
                        onLoadRef: f,
                        onLoadingCompleteRef: v,
                        setBlurComplete: P,
                        setShowAltText: w,
                        sizesInput: t.sizes,
                        ref: e
                    }), S.priority ? (0, n.jsx)(y, {
                        isAppRouter: !i,
                        imgAttributes: T
                    }) : null]
                })
            });
            ("function" == typeof e.default || "object" == typeof e.default && null !== e.default) && void 0 === e.default.__esModule && (Object.defineProperty(e.default, "__esModule", {
                value: !0
            }), Object.assign(e.default, e), t.exports = e.default)
        },
        5283: function(t, e, i) {
            "use strict";
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), Object.defineProperty(e, "getImgProps", {
                enumerable: !0,
                get: function() {
                    return a
                }
            }), i(3179);
            let r = i(6630),
                s = i(6594);

            function n(t) {
                return void 0 !== t.default
            }

            function o(t) {
                return void 0 === t ? t : "number" == typeof t ? Number.isFinite(t) ? t : NaN : "string" == typeof t && /^[0-9]+$/.test(t) ? parseInt(t, 10) : NaN
            }

            function a(t, e) {
                var i, a;
                let l, u, h, {
                        src: d,
                        sizes: c,
                        unoptimized: p = !1,
                        priority: m = !1,
                        loading: f,
                        className: v,
                        quality: g,
                        width: y,
                        height: x,
                        fill: P = !1,
                        style: b,
                        overrideSrc: w,
                        onLoad: T,
                        onLoadingComplete: S,
                        placeholder: A = "empty",
                        blurDataURL: E,
                        fetchPriority: C,
                        decoding: V = "async",
                        layout: M,
                        objectFit: R,
                        objectPosition: D,
                        lazyBoundary: k,
                        lazyRoot: j,
                        ...L
                    } = t,
                    {
                        imgConf: F,
                        showAltText: B,
                        blurComplete: O,
                        defaultLoader: I
                    } = e,
                    U = F || s.imageConfigDefault;
                if ("allSizes" in U) l = U;
                else {
                    let t = [...U.deviceSizes, ...U.imageSizes].sort((t, e) => t - e),
                        e = U.deviceSizes.sort((t, e) => t - e),
                        r = null == (i = U.qualities) ? void 0 : i.sort((t, e) => t - e);
                    l = { ...U,
                        allSizes: t,
                        deviceSizes: e,
                        qualities: r
                    }
                }
                if (void 0 === I) throw Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config");
                let W = L.loader || I;
                delete L.loader, delete L.srcSet;
                let z = "__next_img_default" in W;
                if (z) {
                    if ("custom" === l.loader) throw Error('Image with src "' + d + '" is missing "loader" prop.\nRead more: https://nextjs.org/docs/messages/next-image-missing-loader')
                } else {
                    let t = W;
                    W = e => {
                        let {
                            config: i,
                            ...r
                        } = e;
                        return t(r)
                    }
                }
                if (M) {
                    "fill" === M && (P = !0);
                    let t = {
                        intrinsic: {
                            maxWidth: "100%",
                            height: "auto"
                        },
                        responsive: {
                            width: "100%",
                            height: "auto"
                        }
                    }[M];
                    t && (b = { ...b,
                        ...t
                    });
                    let e = {
                        responsive: "100vw",
                        fill: "100vw"
                    }[M];
                    e && !c && (c = e)
                }
                let N = "",
                    $ = o(y),
                    _ = o(x);
                if ("object" == typeof(a = d) && (n(a) || void 0 !== a.src)) {
                    let t = n(d) ? d.default : d;
                    if (!t.src) throw Error("An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received " + JSON.stringify(t));
                    if (!t.height || !t.width) throw Error("An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received " + JSON.stringify(t));
                    if (u = t.blurWidth, h = t.blurHeight, E = E || t.blurDataURL, N = t.src, !P) {
                        if ($ || _) {
                            if ($ && !_) {
                                let e = $ / t.width;
                                _ = Math.round(t.height * e)
                            } else if (!$ && _) {
                                let e = _ / t.height;
                                $ = Math.round(t.width * e)
                            }
                        } else $ = t.width, _ = t.height
                    }
                }
                let H = !m && ("lazy" === f || void 0 === f);
                (!(d = "string" == typeof d ? d : N) || d.startsWith("data:") || d.startsWith("blob:")) && (p = !0, H = !1), l.unoptimized && (p = !0), z && d.endsWith(".svg") && !l.dangerouslyAllowSVG && (p = !0), m && (C = "high");
                let Z = o(g),
                    Y = Object.assign(P ? {
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        left: 0,
                        top: 0,
                        right: 0,
                        bottom: 0,
                        objectFit: R,
                        objectPosition: D
                    } : {}, B ? {} : {
                        color: "transparent"
                    }, b),
                    G = O || "empty" === A ? null : "blur" === A ? 'url("data:image/svg+xml;charset=utf-8,' + (0, r.getImageBlurSvg)({
                        widthInt: $,
                        heightInt: _,
                        blurWidth: u,
                        blurHeight: h,
                        blurDataURL: E || "",
                        objectFit: Y.objectFit
                    }) + '")' : 'url("' + A + '")',
                    K = G ? {
                        backgroundSize: Y.objectFit || "cover",
                        backgroundPosition: Y.objectPosition || "50% 50%",
                        backgroundRepeat: "no-repeat",
                        backgroundImage: G
                    } : {},
                    q = function(t) {
                        let {
                            config: e,
                            src: i,
                            unoptimized: r,
                            width: s,
                            quality: n,
                            sizes: o,
                            loader: a
                        } = t;
                        if (r) return {
                            src: i,
                            srcSet: void 0,
                            sizes: void 0
                        };
                        let {
                            widths: l,
                            kind: u
                        } = function(t, e, i) {
                            let {
                                deviceSizes: r,
                                allSizes: s
                            } = t;
                            if (i) {
                                let t = /(^|\s)(1?\d?\d)vw/g,
                                    e = [];
                                for (let r; r = t.exec(i); r) e.push(parseInt(r[2]));
                                if (e.length) {
                                    let t = .01 * Math.min(...e);
                                    return {
                                        widths: s.filter(e => e >= r[0] * t),
                                        kind: "w"
                                    }
                                }
                                return {
                                    widths: s,
                                    kind: "w"
                                }
                            }
                            return "number" != typeof e ? {
                                widths: r,
                                kind: "w"
                            } : {
                                widths: [...new Set([e, 2 * e].map(t => s.find(e => e >= t) || s[s.length - 1]))],
                                kind: "x"
                            }
                        }(e, s, o), h = l.length - 1;
                        return {
                            sizes: o || "w" !== u ? o : "100vw",
                            srcSet: l.map((t, r) => a({
                                config: e,
                                src: i,
                                quality: n,
                                width: t
                            }) + " " + ("w" === u ? t : r + 1) + u).join(", "),
                            src: a({
                                config: e,
                                src: i,
                                quality: n,
                                width: l[h]
                            })
                        }
                    }({
                        config: l,
                        src: d,
                        unoptimized: p,
                        width: $,
                        quality: Z,
                        sizes: c,
                        loader: W
                    });
                return {
                    props: { ...L,
                        loading: H ? "lazy" : f,
                        fetchPriority: C,
                        width: $,
                        height: _,
                        decoding: V,
                        className: v,
                        style: { ...Y,
                            ...K
                        },
                        sizes: q.sizes,
                        srcSet: q.srcSet,
                        src: w || q.src
                    },
                    meta: {
                        unoptimized: p,
                        priority: m,
                        placeholder: A,
                        fill: P
                    }
                }
            }
        },
        6630: function(t, e) {
            "use strict";

            function i(t) {
                let {
                    widthInt: e,
                    heightInt: i,
                    blurWidth: r,
                    blurHeight: s,
                    blurDataURL: n,
                    objectFit: o
                } = t, a = r ? 40 * r : e, l = s ? 40 * s : i, u = a && l ? "viewBox='0 0 " + a + " " + l + "'" : "";
                return "%3Csvg xmlns='http://www.w3.org/2000/svg' " + u + "%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='" + (u ? "none" : "contain" === o ? "xMidYMid" : "cover" === o ? "xMidYMid slice" : "none") + "' style='filter: url(%23b);' href='" + n + "'/%3E%3C/svg%3E"
            }
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), Object.defineProperty(e, "getImageBlurSvg", {
                enumerable: !0,
                get: function() {
                    return i
                }
            })
        },
        6210: function(t, e, i) {
            "use strict";
            Object.defineProperty(e, "__esModule", {
                    value: !0
                }),
                function(t, e) {
                    for (var i in e) Object.defineProperty(t, i, {
                        enumerable: !0,
                        get: e[i]
                    })
                }(e, {
                    default: function() {
                        return l
                    },
                    getImageProps: function() {
                        return a
                    }
                });
            let r = i(8754),
                s = i(5283),
                n = i(4080),
                o = r._(i(3872));

            function a(t) {
                let {
                    props: e
                } = (0, s.getImgProps)(t, {
                    defaultLoader: o.default,
                    imgConf: {
                        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
                        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
                        path: "/_next/image",
                        loader: "default",
                        dangerouslyAllowSVG: !1,
                        unoptimized: !1
                    }
                });
                for (let [t, i] of Object.entries(e)) void 0 === i && delete e[t];
                return {
                    props: e
                }
            }
            let l = n.Image
        },
        3872: function(t, e) {
            "use strict";

            function i(t) {
                var e;
                let {
                    config: i,
                    src: r,
                    width: s,
                    quality: n
                } = t, o = n || (null == (e = i.qualities) ? void 0 : e.reduce((t, e) => Math.abs(e - 75) < Math.abs(t - 75) ? e : t)) || 75;
                return i.path + "?url=" + encodeURIComponent(r) + "&w=" + s + "&q=" + o
            }
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), Object.defineProperty(e, "default", {
                enumerable: !0,
                get: function() {
                    return r
                }
            }), i.__next_img_default = !0;
            let r = i
        },
        7663: function(t) {
            ! function() {
                var e = {
                        229: function(t) {
                            var e, i, r, s = t.exports = {};

                            function n() {
                                throw Error("setTimeout has not been defined")
                            }

                            function o() {
                                throw Error("clearTimeout has not been defined")
                            }

                            function a(t) {
                                if (e === setTimeout) return setTimeout(t, 0);
                                if ((e === n || !e) && setTimeout) return e = setTimeout, setTimeout(t, 0);
                                try {
                                    return e(t, 0)
                                } catch (i) {
                                    try {
                                        return e.call(null, t, 0)
                                    } catch (i) {
                                        return e.call(this, t, 0)
                                    }
                                }
                            }! function() {
                                try {
                                    e = "function" == typeof setTimeout ? setTimeout : n
                                } catch (t) {
                                    e = n
                                }
                                try {
                                    i = "function" == typeof clearTimeout ? clearTimeout : o
                                } catch (t) {
                                    i = o
                                }
                            }();
                            var l = [],
                                u = !1,
                                h = -1;

                            function d() {
                                u && r && (u = !1, r.length ? l = r.concat(l) : h = -1, l.length && c())
                            }

                            function c() {
                                if (!u) {
                                    var t = a(d);
                                    u = !0;
                                    for (var e = l.length; e;) {
                                        for (r = l, l = []; ++h < e;) r && r[h].run();
                                        h = -1, e = l.length
                                    }
                                    r = null, u = !1,
                                        function(t) {
                                            if (i === clearTimeout) return clearTimeout(t);
                                            if ((i === o || !i) && clearTimeout) return i = clearTimeout, clearTimeout(t);
                                            try {
                                                i(t)
                                            } catch (e) {
                                                try {
                                                    return i.call(null, t)
                                                } catch (e) {
                                                    return i.call(this, t)
                                                }
                                            }
                                        }(t)
                                }
                            }

                            function p(t, e) {
                                this.fun = t, this.array = e
                            }

                            function m() {}
                            s.nextTick = function(t) {
                                var e = Array(arguments.length - 1);
                                if (arguments.length > 1)
                                    for (var i = 1; i < arguments.length; i++) e[i - 1] = arguments[i];
                                l.push(new p(t, e)), 1 !== l.length || u || a(c)
                            }, p.prototype.run = function() {
                                this.fun.apply(null, this.array)
                            }, s.title = "browser", s.browser = !0, s.env = {}, s.argv = [], s.version = "", s.versions = {}, s.on = m, s.addListener = m, s.once = m, s.off = m, s.removeListener = m, s.removeAllListeners = m, s.emit = m, s.prependListener = m, s.prependOnceListener = m, s.listeners = function(t) {
                                return []
                            }, s.binding = function(t) {
                                throw Error("process.binding is not supported")
                            }, s.cwd = function() {
                                return "/"
                            }, s.chdir = function(t) {
                                throw Error("process.chdir is not supported")
                            }, s.umask = function() {
                                return 0
                            }
                        }
                    },
                    i = {};

                function r(t) {
                    var s = i[t];
                    if (void 0 !== s) return s.exports;
                    var n = i[t] = {
                            exports: {}
                        },
                        o = !0;
                    try {
                        e[t](n, n.exports, r), o = !1
                    } finally {
                        o && delete i[t]
                    }
                    return n.exports
                }
                r.ab = "//";
                var s = r(229);
                t.exports = s
            }()
        },
        9008: function(t, e, i) {
            t.exports = i(3867)
        },
        5675: function(t, e, i) {
            t.exports = i(6210)
        },
        512: function(t, e, i) {
            "use strict";
            e.Z = function() {
                for (var t, e, i = 0, r = "", s = arguments.length; i < s; i++)(t = arguments[i]) && (e = function t(e) {
                    var i, r, s = "";
                    if ("string" == typeof e || "number" == typeof e) s += e;
                    else if ("object" == typeof e) {
                        if (Array.isArray(e)) {
                            var n = e.length;
                            for (i = 0; i < n; i++) e[i] && (r = t(e[i])) && (s && (s += " "), s += r)
                        } else
                            for (r in e) e[r] && (s && (s += " "), s += r)
                    }
                    return s
                }(t)) && (r && (r += " "), r += e);
                return r
            }
        },
        1526: function(t, e, i) {
            "use strict";
            i.d(e, {
                M: function() {
                    return g
                }
            });
            var r = i(7294),
                s = i(8868);

            function n() {
                let t = (0, r.useRef)(!1);
                return (0, s.L)(() => (t.current = !0, () => {
                    t.current = !1
                }), []), t
            }
            var o = i(6166),
                a = i(240),
                l = i(6681),
                u = i(6014);
            class h extends r.Component {
                getSnapshotBeforeUpdate(t) {
                    let e = this.props.childRef.current;
                    if (e && t.isPresent && !this.props.isPresent) {
                        let t = this.props.sizeRef.current;
                        t.height = e.offsetHeight || 0, t.width = e.offsetWidth || 0, t.top = e.offsetTop, t.left = e.offsetLeft
                    }
                    return null
                }
                componentDidUpdate() {}
                render() {
                    return this.props.children
                }
            }

            function d({
                children: t,
                isPresent: e
            }) {
                let i = (0, r.useId)(),
                    s = (0, r.useRef)(null),
                    n = (0, r.useRef)({
                        width: 0,
                        height: 0,
                        top: 0,
                        left: 0
                    }),
                    {
                        nonce: o
                    } = (0, r.useContext)(u._);
                return (0, r.useInsertionEffect)(() => {
                    let {
                        width: t,
                        height: r,
                        top: a,
                        left: l
                    } = n.current;
                    if (e || !s.current || !t || !r) return;
                    s.current.dataset.motionPopId = i;
                    let u = document.createElement("style");
                    return o && (u.nonce = o), document.head.appendChild(u), u.sheet && u.sheet.insertRule(`
          [data-motion-pop-id="${i}"] {
            position: absolute !important;
            width: ${t}px !important;
            height: ${r}px !important;
            top: ${a}px !important;
            left: ${l}px !important;
          }
        `), () => {
                        document.head.removeChild(u)
                    }
                }, [e]), r.createElement(h, {
                    isPresent: e,
                    childRef: s,
                    sizeRef: n
                }, r.cloneElement(t, {
                    ref: s
                }))
            }
            let c = ({
                children: t,
                initial: e,
                isPresent: i,
                onExitComplete: s,
                custom: n,
                presenceAffectsLayout: o,
                mode: u
            }) => {
                let h = (0, l.h)(p),
                    c = (0, r.useId)(),
                    m = (0, r.useMemo)(() => ({
                        id: c,
                        initial: e,
                        isPresent: i,
                        custom: n,
                        onExitComplete: t => {
                            for (let e of (h.set(t, !0), h.values()))
                                if (!e) return;
                            s && s()
                        },
                        register: t => (h.set(t, !1), () => h.delete(t))
                    }), o ? void 0 : [i]);
                return (0, r.useMemo)(() => {
                    h.forEach((t, e) => h.set(e, !1))
                }, [i]), r.useEffect(() => {
                    i || h.size || !s || s()
                }, [i]), "popLayout" === u && (t = r.createElement(d, {
                    isPresent: i
                }, t)), r.createElement(a.O.Provider, {
                    value: m
                }, t)
            };

            function p() {
                return new Map
            }
            var m = i(5364),
                f = i(5487);
            let v = t => t.key || "",
                g = ({
                    children: t,
                    custom: e,
                    initial: i = !0,
                    onExitComplete: a,
                    exitBeforeEnter: l,
                    presenceAffectsLayout: u = !0,
                    mode: h = "sync"
                }) => {
                    var d;
                    (0, f.k)(!l, "Replace exitBeforeEnter with mode='wait'");
                    let p = (0, r.useContext)(m.p).forceRender || function() {
                            let t = n(),
                                [e, i] = (0, r.useState)(0),
                                s = (0, r.useCallback)(() => {
                                    t.current && i(e + 1)
                                }, [e]);
                            return [(0, r.useCallback)(() => o.Wi.postRender(s), [s]), e]
                        }()[0],
                        g = n(),
                        y = function(t) {
                            let e = [];
                            return r.Children.forEach(t, t => {
                                (0, r.isValidElement)(t) && e.push(t)
                            }), e
                        }(t),
                        x = y,
                        P = (0, r.useRef)(new Map).current,
                        b = (0, r.useRef)(x),
                        w = (0, r.useRef)(new Map).current,
                        T = (0, r.useRef)(!0);
                    if ((0, s.L)(() => {
                            T.current = !1,
                                function(t, e) {
                                    t.forEach(t => {
                                        let i = v(t);
                                        e.set(i, t)
                                    })
                                }(y, w), b.current = x
                        }), d = () => {
                            T.current = !0, w.clear(), P.clear()
                        }, (0, r.useEffect)(() => () => d(), []), T.current) return r.createElement(r.Fragment, null, x.map(t => r.createElement(c, {
                        key: v(t),
                        isPresent: !0,
                        initial: !!i && void 0,
                        presenceAffectsLayout: u,
                        mode: h
                    }, t)));
                    x = [...x];
                    let S = b.current.map(v),
                        A = y.map(v),
                        E = S.length;
                    for (let t = 0; t < E; t++) {
                        let e = S[t]; - 1 !== A.indexOf(e) || P.has(e) || P.set(e, void 0)
                    }
                    return "wait" === h && P.size && (x = []), P.forEach((t, i) => {
                        if (-1 !== A.indexOf(i)) return;
                        let s = w.get(i);
                        if (!s) return;
                        let n = S.indexOf(i),
                            o = t;
                        o || (o = r.createElement(c, {
                            key: v(s),
                            isPresent: !1,
                            onExitComplete: () => {
                                P.delete(i);
                                let t = Array.from(w.keys()).filter(t => !A.includes(t));
                                if (t.forEach(t => w.delete(t)), b.current = y.filter(e => {
                                        let r = v(e);
                                        return r === i || t.includes(r)
                                    }), !P.size) {
                                    if (!1 === g.current) return;
                                    p(), a && a()
                                }
                            },
                            custom: e,
                            presenceAffectsLayout: u,
                            mode: h
                        }, s), P.set(i, o)), x.splice(n, 0, o)
                    }), x = x.map(t => {
                        let e = t.key;
                        return P.has(e) ? t : r.createElement(c, {
                            key: v(t),
                            isPresent: !0,
                            presenceAffectsLayout: u,
                            mode: h
                        }, t)
                    }), r.createElement(r.Fragment, null, P.size ? x : x.map(t => (0, r.cloneElement)(t)))
                }
        },
        5364: function(t, e, i) {
            "use strict";
            i.d(e, {
                p: function() {
                    return r
                }
            });
            let r = (0, i(7294).createContext)({})
        },
        6014: function(t, e, i) {
            "use strict";
            i.d(e, {
                _: function() {
                    return r
                }
            });
            let r = (0, i(7294).createContext)({
                transformPagePoint: t => t,
                isStatic: !1,
                reducedMotion: "never"
            })
        },
        240: function(t, e, i) {
            "use strict";
            i.d(e, {
                O: function() {
                    return r
                }
            });
            let r = (0, i(7294).createContext)(null)
        },
        9727: function(t, e, i) {
            "use strict";
            i.d(e, {
                Z: function() {
                    return o
                }
            });
            var r = i(2081);
            class s {
                constructor() {
                    this.order = [], this.scheduled = new Set
                }
                add(t) {
                    if (!this.scheduled.has(t)) return this.scheduled.add(t), this.order.push(t), !0
                }
                remove(t) {
                    let e = this.order.indexOf(t); - 1 !== e && (this.order.splice(e, 1), this.scheduled.delete(t))
                }
                clear() {
                    this.order.length = 0, this.scheduled.clear()
                }
            }
            let n = ["read", "resolveKeyframes", "update", "preRender", "render", "postRender"];

            function o(t, e) {
                let i = !1,
                    o = !0,
                    a = {
                        delta: 0,
                        timestamp: 0,
                        isProcessing: !1
                    },
                    l = n.reduce((t, e) => (t[e] = function(t) {
                        let e = new s,
                            i = new s,
                            r = 0,
                            n = !1,
                            o = !1,
                            a = new WeakSet,
                            l = {
                                schedule: (t, s = !1, o = !1) => {
                                    let l = o && n,
                                        u = l ? e : i;
                                    return s && a.add(t), u.add(t) && l && n && (r = e.order.length), t
                                },
                                cancel: t => {
                                    i.remove(t), a.delete(t)
                                },
                                process: s => {
                                    if (n) {
                                        o = !0;
                                        return
                                    }
                                    if (n = !0, [e, i] = [i, e], i.clear(), r = e.order.length)
                                        for (let i = 0; i < r; i++) {
                                            let r = e.order[i];
                                            a.has(r) && (l.schedule(r), t()), r(s)
                                        }
                                    n = !1, o && (o = !1, l.process(s))
                                }
                            };
                        return l
                    }(() => i = !0), t), {}),
                    u = t => {
                        l[t].process(a)
                    },
                    h = () => {
                        let s = r.c.useManualTiming ? a.timestamp : performance.now();
                        i = !1, a.delta = o ? 1e3 / 60 : Math.max(Math.min(s - a.timestamp, 40), 1), a.timestamp = s, a.isProcessing = !0, n.forEach(u), a.isProcessing = !1, i && e && (o = !1, t(h))
                    },
                    d = () => {
                        i = !0, o = !0, a.isProcessing || t(h)
                    };
                return {
                    schedule: n.reduce((t, e) => {
                        let r = l[e];
                        return t[e] = (t, e = !1, s = !1) => (i || d(), r.schedule(t, e, s)), t
                    }, {}),
                    cancel: t => n.forEach(e => l[e].cancel(t)),
                    state: a,
                    steps: l
                }
            }
        },
        6166: function(t, e, i) {
            "use strict";
            i.d(e, {
                Pn: function() {
                    return n
                },
                S6: function() {
                    return a
                },
                Wi: function() {
                    return s
                },
                frameData: function() {
                    return o
                }
            });
            var r = i(1662);
            let {
                schedule: s,
                cancel: n,
                state: o,
                steps: a
            } = (0, i(9727).Z)("undefined" != typeof requestAnimationFrame ? requestAnimationFrame : r.Z, !0)
        },
        6521: function(t, e, i) {
            "use strict";
            let r, s;
            i.d(e, {
                E: function() {
                    return s1
                }
            });
            var n, o, a = i(7294),
                l = i(6014);
            let u = (0, a.createContext)({});
            var h = i(240),
                d = i(8868);
            let c = (0, a.createContext)({
                    strict: !1
                }),
                p = t => t.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
                m = "data-" + p("framerAppearId"),
                {
                    schedule: f,
                    cancel: v
                } = (0, i(9727).Z)(queueMicrotask, !1);

            function g(t) {
                return t && "object" == typeof t && Object.prototype.hasOwnProperty.call(t, "current")
            }

            function y(t) {
                return "string" == typeof t || Array.isArray(t)
            }

            function x(t) {
                return null !== t && "object" == typeof t && "function" == typeof t.start
            }
            let P = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
                b = ["initial", ...P];

            function w(t) {
                return x(t.animate) || b.some(e => y(t[e]))
            }

            function T(t) {
                return !!(w(t) || t.variants)
            }

            function S(t) {
                return Array.isArray(t) ? t.join(" ") : t
            }
            let A = {
                    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
                    exit: ["exit"],
                    drag: ["drag", "dragControls"],
                    focus: ["whileFocus"],
                    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
                    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
                    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
                    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
                    layout: ["layout", "layoutId"]
                },
                E = {};
            for (let t in A) E[t] = {
                isEnabled: e => A[t].some(t => !!e[t])
            };
            var C = i(1741),
                V = i(5364);
            let M = (0, a.createContext)({}),
                R = Symbol.for("motionComponentSymbol"),
                D = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

            function k(t) {
                if ("string" != typeof t || t.includes("-"));
                else if (D.indexOf(t) > -1 || /[A-Z]/u.test(t)) return !0;
                return !1
            }
            let j = {},
                L = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
                F = new Set(L);

            function B(t, {
                layout: e,
                layoutId: i
            }) {
                return F.has(t) || t.startsWith("origin") || (e || void 0 !== i) && (!!j[t] || "opacity" === t)
            }
            let O = t => !!(t && t.getVelocity),
                I = {
                    x: "translateX",
                    y: "translateY",
                    z: "translateZ",
                    transformPerspective: "perspective"
                },
                U = L.length,
                W = t => e => "string" == typeof e && e.startsWith(t),
                z = W("--"),
                N = W("var(--"),
                $ = t => !!N(t) && _.test(t.split("/*")[0].trim()),
                _ = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
                H = (t, e) => e && "number" == typeof t ? e.transform(t) : t,
                Z = (t, e, i) => i > e ? e : i < t ? t : i,
                Y = {
                    test: t => "number" == typeof t,
                    parse: parseFloat,
                    transform: t => t
                },
                G = { ...Y,
                    transform: t => Z(0, 1, t)
                },
                K = { ...Y,
                    default: 1
                },
                q = t => Math.round(1e5 * t) / 1e5,
                X = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu,
                J = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
                Q = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;

            function tt(t) {
                return "string" == typeof t
            }
            let te = t => ({
                    test: e => tt(e) && e.endsWith(t) && 1 === e.split(" ").length,
                    parse: parseFloat,
                    transform: e => `${e}${t}`
                }),
                ti = te("deg"),
                tr = te("%"),
                ts = te("px"),
                tn = te("vh"),
                to = te("vw"),
                ta = { ...tr,
                    parse: t => tr.parse(t) / 100,
                    transform: t => tr.transform(100 * t)
                },
                tl = { ...Y,
                    transform: Math.round
                },
                tu = {
                    borderWidth: ts,
                    borderTopWidth: ts,
                    borderRightWidth: ts,
                    borderBottomWidth: ts,
                    borderLeftWidth: ts,
                    borderRadius: ts,
                    radius: ts,
                    borderTopLeftRadius: ts,
                    borderTopRightRadius: ts,
                    borderBottomRightRadius: ts,
                    borderBottomLeftRadius: ts,
                    width: ts,
                    maxWidth: ts,
                    height: ts,
                    maxHeight: ts,
                    size: ts,
                    top: ts,
                    right: ts,
                    bottom: ts,
                    left: ts,
                    padding: ts,
                    paddingTop: ts,
                    paddingRight: ts,
                    paddingBottom: ts,
                    paddingLeft: ts,
                    margin: ts,
                    marginTop: ts,
                    marginRight: ts,
                    marginBottom: ts,
                    marginLeft: ts,
                    rotate: ti,
                    rotateX: ti,
                    rotateY: ti,
                    rotateZ: ti,
                    scale: K,
                    scaleX: K,
                    scaleY: K,
                    scaleZ: K,
                    skew: ti,
                    skewX: ti,
                    skewY: ti,
                    distance: ts,
                    translateX: ts,
                    translateY: ts,
                    translateZ: ts,
                    x: ts,
                    y: ts,
                    z: ts,
                    perspective: ts,
                    transformPerspective: ts,
                    opacity: G,
                    originX: ta,
                    originY: ta,
                    originZ: ts,
                    zIndex: tl,
                    fillOpacity: G,
                    strokeOpacity: G,
                    numOctaves: tl
                };

            function th(t, e, i, r) {
                let {
                    style: s,
                    vars: n,
                    transform: o,
                    transformOrigin: a
                } = t, l = !1, u = !1, h = !0;
                for (let t in e) {
                    let i = e[t];
                    if (z(t)) {
                        n[t] = i;
                        continue
                    }
                    let r = tu[t],
                        d = H(i, r);
                    if (F.has(t)) {
                        if (l = !0, o[t] = d, !h) continue;
                        i !== (r.default || 0) && (h = !1)
                    } else t.startsWith("origin") ? (u = !0, a[t] = d) : s[t] = d
                }
                if (!e.transform && (l || r ? s.transform = function(t, {
                        enableHardwareAcceleration: e = !0,
                        allowTransformNone: i = !0
                    }, r, s) {
                        let n = "";
                        for (let e = 0; e < U; e++) {
                            let i = L[e];
                            if (void 0 !== t[i]) {
                                let e = I[i] || i;
                                n += `${e}(${t[i]}) `
                            }
                        }
                        return e && !t.z && (n += "translateZ(0)"), n = n.trim(), s ? n = s(t, r ? "" : n) : i && r && (n = "none"), n
                    }(t.transform, i, h, r) : s.transform && (s.transform = "none")), u) {
                    let {
                        originX: t = "50%",
                        originY: e = "50%",
                        originZ: i = 0
                    } = a;
                    s.transformOrigin = `${t} ${e} ${i}`
                }
            }
            let td = () => ({
                style: {},
                transform: {},
                transformOrigin: {},
                vars: {}
            });

            function tc(t, e, i) {
                for (let r in e) O(e[r]) || B(r, i) || (t[r] = e[r])
            }
            let tp = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);

            function tm(t) {
                return t.startsWith("while") || t.startsWith("drag") && "draggable" !== t || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || tp.has(t)
            }
            let tf = t => !tm(t);
            try {
                (n = require("@emotion/is-prop-valid").default) && (tf = t => t.startsWith("on") ? !tm(t) : n(t))
            } catch (t) {}

            function tv(t, e, i) {
                return "string" == typeof t ? t : ts.transform(e + i * t)
            }
            let tg = {
                    offset: "stroke-dashoffset",
                    array: "stroke-dasharray"
                },
                ty = {
                    offset: "strokeDashoffset",
                    array: "strokeDasharray"
                };

            function tx(t, {
                attrX: e,
                attrY: i,
                attrScale: r,
                originX: s,
                originY: n,
                pathLength: o,
                pathSpacing: a = 1,
                pathOffset: l = 0,
                ...u
            }, h, d, c) {
                if (th(t, u, h, c), d) {
                    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
                    return
                }
                t.attrs = t.style, t.style = {};
                let {
                    attrs: p,
                    style: m,
                    dimensions: f
                } = t;
                p.transform && (f && (m.transform = p.transform), delete p.transform), f && (void 0 !== s || void 0 !== n || m.transform) && (m.transformOrigin = function(t, e, i) {
                    let r = tv(e, t.x, t.width),
                        s = tv(i, t.y, t.height);
                    return `${r} ${s}`
                }(f, void 0 !== s ? s : .5, void 0 !== n ? n : .5)), void 0 !== e && (p.x = e), void 0 !== i && (p.y = i), void 0 !== r && (p.scale = r), void 0 !== o && function(t, e, i = 1, r = 0, s = !0) {
                    t.pathLength = 1;
                    let n = s ? tg : ty;
                    t[n.offset] = ts.transform(-r);
                    let o = ts.transform(e),
                        a = ts.transform(i);
                    t[n.array] = `${o} ${a}`
                }(p, o, a, l, !1)
            }
            let tP = () => ({ ...td(),
                    attrs: {}
                }),
                tb = t => "string" == typeof t && "svg" === t.toLowerCase();

            function tw(t, {
                style: e,
                vars: i
            }, r, s) {
                for (let n in Object.assign(t.style, e, s && s.getProjectionStyles(r)), i) t.style.setProperty(n, i[n])
            }
            let tT = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);

            function tS(t, e, i, r) {
                for (let i in tw(t, e, void 0, r), e.attrs) t.setAttribute(tT.has(i) ? i : p(i), e.attrs[i])
            }

            function tA(t, e) {
                let {
                    style: i
                } = t, r = {};
                for (let s in i)(O(i[s]) || e.style && O(e.style[s]) || B(s, t)) && (r[s] = i[s]);
                return r
            }

            function tE(t, e) {
                let i = tA(t, e);
                for (let r in t)(O(t[r]) || O(e[r])) && (i[-1 !== L.indexOf(r) ? "attr" + r.charAt(0).toUpperCase() + r.substring(1) : r] = t[r]);
                return i
            }

            function tC(t, e, i, r = {}, s = {}) {
                return "function" == typeof e && (e = e(void 0 !== i ? i : t.custom, r, s)), "string" == typeof e && (e = t.variants && t.variants[e]), "function" == typeof e && (e = e(void 0 !== i ? i : t.custom, r, s)), e
            }
            var tV = i(6681);
            let tM = t => Array.isArray(t),
                tR = t => !!(t && "object" == typeof t && t.mix && t.toValue),
                tD = t => tM(t) ? t[t.length - 1] || 0 : t;

            function tk(t) {
                let e = O(t) ? t.get() : t;
                return tR(e) ? e.toValue() : e
            }
            let tj = t => (e, i) => {
                let r = (0, a.useContext)(u),
                    s = (0, a.useContext)(h.O),
                    n = () => (function({
                        scrapeMotionValuesFromProps: t,
                        createRenderState: e,
                        onMount: i
                    }, r, s, n) {
                        let o = {
                            latestValues: function(t, e, i, r) {
                                let s = {},
                                    n = r(t, {});
                                for (let t in n) s[t] = tk(n[t]);
                                let {
                                    initial: o,
                                    animate: a
                                } = t, l = w(t), u = T(t);
                                e && u && !l && !1 !== t.inherit && (void 0 === o && (o = e.initial), void 0 === a && (a = e.animate));
                                let h = !!i && !1 === i.initial,
                                    d = (h = h || !1 === o) ? a : o;
                                return d && "boolean" != typeof d && !x(d) && (Array.isArray(d) ? d : [d]).forEach(e => {
                                    let i = tC(t, e);
                                    if (!i) return;
                                    let {
                                        transitionEnd: r,
                                        transition: n,
                                        ...o
                                    } = i;
                                    for (let t in o) {
                                        let e = o[t];
                                        if (Array.isArray(e)) {
                                            let t = h ? e.length - 1 : 0;
                                            e = e[t]
                                        }
                                        null !== e && (s[t] = e)
                                    }
                                    for (let t in r) s[t] = r[t]
                                }), s
                            }(r, s, n, t),
                            renderState: e()
                        };
                        return i && (o.mount = t => i(r, t, o)), o
                    })(t, e, r, s);
                return i ? n() : (0, tV.h)(n)
            };
            var tL = i(6166);
            let tF = {
                    useVisualState: tj({
                        scrapeMotionValuesFromProps: tE,
                        createRenderState: tP,
                        onMount: (t, e, {
                            renderState: i,
                            latestValues: r
                        }) => {
                            tL.Wi.read(() => {
                                try {
                                    i.dimensions = "function" == typeof e.getBBox ? e.getBBox() : e.getBoundingClientRect()
                                } catch (t) {
                                    i.dimensions = {
                                        x: 0,
                                        y: 0,
                                        width: 0,
                                        height: 0
                                    }
                                }
                            }), tL.Wi.render(() => {
                                tx(i, r, {
                                    enableHardwareAcceleration: !1
                                }, tb(e.tagName), t.transformTemplate), tS(e, i)
                            })
                        }
                    })
                },
                tB = {
                    useVisualState: tj({
                        scrapeMotionValuesFromProps: tA,
                        createRenderState: td
                    })
                };

            function tO(t, e, i, r = {
                passive: !0
            }) {
                return t.addEventListener(e, i, r), () => t.removeEventListener(e, i)
            }
            let tI = t => "mouse" === t.pointerType ? "number" != typeof t.button || t.button <= 0 : !1 !== t.isPrimary;

            function tU(t, e = "page") {
                return {
                    point: {
                        x: t[e + "X"],
                        y: t[e + "Y"]
                    }
                }
            }
            let tW = t => e => tI(e) && t(e, tU(e));

            function tz(t, e, i, r) {
                return tO(t, e, tW(i), r)
            }
            let tN = (t, e) => i => e(t(i)),
                t$ = (...t) => t.reduce(tN);

            function t_(t) {
                let e = null;
                return () => null === e && (e = t, () => {
                    e = null
                })
            }
            let tH = t_("dragHorizontal"),
                tZ = t_("dragVertical");

            function tY(t) {
                let e = !1;
                if ("y" === t) e = tZ();
                else if ("x" === t) e = tH();
                else {
                    let t = tH(),
                        i = tZ();
                    t && i ? e = () => {
                        t(), i()
                    } : (t && t(), i && i())
                }
                return e
            }

            function tG() {
                let t = tY(!0);
                return !t || (t(), !1)
            }
            class tK {
                constructor(t) {
                    this.isMounted = !1, this.node = t
                }
                update() {}
            }

            function tq(t, e) {
                let i = "onHover" + (e ? "Start" : "End");
                return tz(t.current, "pointer" + (e ? "enter" : "leave"), (r, s) => {
                    if ("touch" === r.pointerType || tG()) return;
                    let n = t.getProps();
                    t.animationState && n.whileHover && t.animationState.setActive("whileHover", e), n[i] && n[i](r, s)
                }, {
                    passive: !t.getProps()[i]
                })
            }
            class tX extends tK {
                mount() {
                    this.unmount = t$(tq(this.node, !0), tq(this.node, !1))
                }
                unmount() {}
            }
            class tJ extends tK {
                constructor() {
                    super(...arguments), this.isActive = !1
                }
                onFocus() {
                    let t = !1;
                    try {
                        t = this.node.current.matches(":focus-visible")
                    } catch (e) {
                        t = !0
                    }
                    t && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
                }
                onBlur() {
                    this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
                }
                mount() {
                    this.unmount = t$(tO(this.node.current, "focus", () => this.onFocus()), tO(this.node.current, "blur", () => this.onBlur()))
                }
                unmount() {}
            }
            let tQ = (t, e) => !!e && (t === e || tQ(t, e.parentElement));
            var t0 = i(1662);

            function t1(t, e) {
                if (!e) return;
                let i = new PointerEvent("pointer" + t);
                e(i, tU(i))
            }
            class t2 extends tK {
                constructor() {
                    super(...arguments), this.removeStartListeners = t0.Z, this.removeEndListeners = t0.Z, this.removeAccessibleListeners = t0.Z, this.startPointerPress = (t, e) => {
                        if (this.isPressing) return;
                        this.removeEndListeners();
                        let i = this.node.getProps(),
                            r = tz(window, "pointerup", (t, e) => {
                                if (!this.checkPressEnd()) return;
                                let {
                                    onTap: i,
                                    onTapCancel: r,
                                    globalTapTarget: s
                                } = this.node.getProps();
                                s || tQ(this.node.current, t.target) ? i && i(t, e) : r && r(t, e)
                            }, {
                                passive: !(i.onTap || i.onPointerUp)
                            }),
                            s = tz(window, "pointercancel", (t, e) => this.cancelPress(t, e), {
                                passive: !(i.onTapCancel || i.onPointerCancel)
                            });
                        this.removeEndListeners = t$(r, s), this.startPress(t, e)
                    }, this.startAccessiblePress = () => {
                        let t = tO(this.node.current, "keydown", t => {
                                "Enter" !== t.key || this.isPressing || (this.removeEndListeners(), this.removeEndListeners = tO(this.node.current, "keyup", t => {
                                    "Enter" === t.key && this.checkPressEnd() && t1("up", (t, e) => {
                                        let {
                                            onTap: i
                                        } = this.node.getProps();
                                        i && i(t, e)
                                    })
                                }), t1("down", (t, e) => {
                                    this.startPress(t, e)
                                }))
                            }),
                            e = tO(this.node.current, "blur", () => {
                                this.isPressing && t1("cancel", (t, e) => this.cancelPress(t, e))
                            });
                        this.removeAccessibleListeners = t$(t, e)
                    }
                }
                startPress(t, e) {
                    this.isPressing = !0;
                    let {
                        onTapStart: i,
                        whileTap: r
                    } = this.node.getProps();
                    r && this.node.animationState && this.node.animationState.setActive("whileTap", !0), i && i(t, e)
                }
                checkPressEnd() {
                    return this.removeEndListeners(), this.isPressing = !1, this.node.getProps().whileTap && this.node.animationState && this.node.animationState.setActive("whileTap", !1), !tG()
                }
                cancelPress(t, e) {
                    if (!this.checkPressEnd()) return;
                    let {
                        onTapCancel: i
                    } = this.node.getProps();
                    i && i(t, e)
                }
                mount() {
                    let t = this.node.getProps(),
                        e = tz(t.globalTapTarget ? window : this.node.current, "pointerdown", this.startPointerPress, {
                            passive: !(t.onTapStart || t.onPointerStart)
                        }),
                        i = tO(this.node.current, "focus", this.startAccessiblePress);
                    this.removeStartListeners = t$(e, i)
                }
                unmount() {
                    this.removeStartListeners(), this.removeEndListeners(), this.removeAccessibleListeners()
                }
            }
            let t5 = new WeakMap,
                t3 = new WeakMap,
                t6 = t => {
                    let e = t5.get(t.target);
                    e && e(t)
                },
                t4 = t => {
                    t.forEach(t6)
                },
                t8 = {
                    some: 0,
                    all: 1
                };
            class t9 extends tK {
                constructor() {
                    super(...arguments), this.hasEnteredView = !1, this.isInView = !1
                }
                startObserver() {
                    this.unmount();
                    let {
                        viewport: t = {}
                    } = this.node.getProps(), {
                        root: e,
                        margin: i,
                        amount: r = "some",
                        once: s
                    } = t, n = {
                        root: e ? e.current : void 0,
                        rootMargin: i,
                        threshold: "number" == typeof r ? r : t8[r]
                    };
                    return function(t, e, i) {
                        let r = function({
                            root: t,
                            ...e
                        }) {
                            let i = t || document;
                            t3.has(i) || t3.set(i, {});
                            let r = t3.get(i),
                                s = JSON.stringify(e);
                            return r[s] || (r[s] = new IntersectionObserver(t4, {
                                root: t,
                                ...e
                            })), r[s]
                        }(e);
                        return t5.set(t, i), r.observe(t), () => {
                            t5.delete(t), r.unobserve(t)
                        }
                    }(this.node.current, n, t => {
                        let {
                            isIntersecting: e
                        } = t;
                        if (this.isInView === e || (this.isInView = e, s && !e && this.hasEnteredView)) return;
                        e && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", e);
                        let {
                            onViewportEnter: i,
                            onViewportLeave: r
                        } = this.node.getProps(), n = e ? i : r;
                        n && n(t)
                    })
                }
                mount() {
                    this.startObserver()
                }
                update() {
                    if ("undefined" == typeof IntersectionObserver) return;
                    let {
                        props: t,
                        prevProps: e
                    } = this.node;
                    ["amount", "margin", "root"].some(function({
                        viewport: t = {}
                    }, {
                        viewport: e = {}
                    } = {}) {
                        return i => t[i] !== e[i]
                    }(t, e)) && this.startObserver()
                }
                unmount() {}
            }

            function t7(t, e) {
                if (!Array.isArray(e)) return !1;
                let i = e.length;
                if (i !== t.length) return !1;
                for (let r = 0; r < i; r++)
                    if (e[r] !== t[r]) return !1;
                return !0
            }

            function et(t, e, i) {
                let r = t.getProps();
                return tC(r, e, void 0 !== i ? i : r.custom, function(t) {
                    let e = {};
                    return t.values.forEach((t, i) => e[i] = t.get()), e
                }(t), function(t) {
                    let e = {};
                    return t.values.forEach((t, i) => e[i] = t.getVelocity()), e
                }(t))
            }
            let ee = t => 1e3 * t,
                ei = t => t / 1e3,
                er = {
                    type: "spring",
                    stiffness: 500,
                    damping: 25,
                    restSpeed: 10
                },
                es = t => ({
                    type: "spring",
                    stiffness: 550,
                    damping: 0 === t ? 2 * Math.sqrt(550) : 30,
                    restSpeed: 10
                }),
                en = {
                    type: "keyframes",
                    duration: .8
                },
                eo = {
                    type: "keyframes",
                    ease: [.25, .1, .35, 1],
                    duration: .3
                },
                ea = (t, {
                    keyframes: e
                }) => e.length > 2 ? en : F.has(t) ? t.startsWith("scale") ? es(e[1]) : er : eo;

            function el(t, e) {
                return t[e] || t.default || t
            }
            var eu = i(2081);
            let eh = {
                    current: !1
                },
                ed = t => null !== t;

            function ec(t, {
                repeat: e,
                repeatType: i = "loop"
            }) {
                let r = t.filter(ed),
                    s = e && "loop" !== i && e % 2 == 1 ? 0 : r.length - 1;
                return r[s]
            }

            function ep() {
                r = void 0
            }
            let em = {
                    now: () => (void 0 === r && em.set(tL.frameData.isProcessing || eu.c.useManualTiming ? tL.frameData.timestamp : performance.now()), r),
                    set: t => {
                        r = t, queueMicrotask(ep)
                    }
                },
                ef = t => /^0[^.\s]+$/u.test(t);
            var ev = i(5487);
            let eg = t => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t),
                ey = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u,
                ex = new Set(["width", "height", "top", "left", "right", "bottom", "x", "y", "translateX", "translateY"]),
                eP = t => t === Y || t === ts,
                eb = (t, e) => parseFloat(t.split(", ")[e]),
                ew = (t, e) => (i, {
                    transform: r
                }) => {
                    if ("none" === r || !r) return 0;
                    let s = r.match(/^matrix3d\((.+)\)$/u);
                    if (s) return eb(s[1], e); {
                        let e = r.match(/^matrix\((.+)\)$/u);
                        return e ? eb(e[1], t) : 0
                    }
                },
                eT = new Set(["x", "y", "z"]),
                eS = L.filter(t => !eT.has(t)),
                eA = {
                    width: ({
                        x: t
                    }, {
                        paddingLeft: e = "0",
                        paddingRight: i = "0"
                    }) => t.max - t.min - parseFloat(e) - parseFloat(i),
                    height: ({
                        y: t
                    }, {
                        paddingTop: e = "0",
                        paddingBottom: i = "0"
                    }) => t.max - t.min - parseFloat(e) - parseFloat(i),
                    top: (t, {
                        top: e
                    }) => parseFloat(e),
                    left: (t, {
                        left: e
                    }) => parseFloat(e),
                    bottom: ({
                        y: t
                    }, {
                        top: e
                    }) => parseFloat(e) + (t.max - t.min),
                    right: ({
                        x: t
                    }, {
                        left: e
                    }) => parseFloat(e) + (t.max - t.min),
                    x: ew(4, 13),
                    y: ew(5, 14)
                };
            eA.translateX = eA.x, eA.translateY = eA.y;
            let eE = t => e => e.test(t),
                eC = [Y, ts, tr, ti, to, tn, {
                    test: t => "auto" === t,
                    parse: t => t
                }],
                eV = t => eC.find(eE(t)),
                eM = new Set,
                eR = !1,
                eD = !1;

            function ek() {
                eD && (eM.forEach(t => {
                    t.needsMeasurement && t.unsetTransforms()
                }), eM.forEach(t => {
                    t.needsMeasurement && t.measureInitialState()
                }), eM.forEach(t => {
                    t.needsMeasurement && t.renderEndStyles()
                }), eM.forEach(t => {
                    t.needsMeasurement && t.measureEndState()
                })), eD = !1, eR = !1, eM.forEach(t => t.complete()), eM.clear()
            }

            function ej() {
                eM.forEach(t => {
                    t.readKeyframes(), t.needsMeasurement && (eD = !0)
                }), tL.Wi.resolveKeyframes(ek)
            }
            class eL {
                constructor(t, e, i, r, s, n = !1) {
                    this.isComplete = !1, this.isAsync = !1, this.needsMeasurement = !1, this.isScheduled = !1, this.unresolvedKeyframes = [...t], this.onComplete = e, this.name = i, this.motionValue = r, this.element = s, this.isAsync = n
                }
                scheduleResolve() {
                    this.isScheduled = !0, this.isAsync ? (eM.add(this), eR || (eR = !0, tL.Wi.read(ej))) : (this.readKeyframes(), this.complete())
                }
                readKeyframes() {
                    let {
                        unresolvedKeyframes: t,
                        name: e,
                        element: i,
                        motionValue: r
                    } = this;
                    for (let s = 0; s < t.length; s++)
                        if (null === t[s]) {
                            if (0 === s) {
                                let s = null == r ? void 0 : r.get(),
                                    n = t[t.length - 1];
                                if (void 0 !== s) t[0] = s;
                                else if (i && e) {
                                    let r = i.readValue(e, n);
                                    null != r && (t[0] = r)
                                }
                                void 0 === t[0] && (t[0] = n), r && void 0 === s && r.set(t[0])
                            } else t[s] = t[s - 1]
                        }
                }
                unsetTransforms() {}
                measureInitialState() {}
                renderEndStyles() {}
                measureEndState() {}
                complete() {
                    this.isComplete = !0, this.onComplete(this.unresolvedKeyframes), eM.delete(this)
                }
                cancel() {
                    this.isComplete || (this.isScheduled = !1, eM.delete(this))
                }
                resume() {
                    this.isComplete || this.scheduleResolve()
                }
            }
            let eF = (t, e) => i => !!(tt(i) && Q.test(i) && i.startsWith(t) || e && Object.prototype.hasOwnProperty.call(i, e)),
                eB = (t, e, i) => r => {
                    if (!tt(r)) return r;
                    let [s, n, o, a] = r.match(X);
                    return {
                        [t]: parseFloat(s),
                        [e]: parseFloat(n),
                        [i]: parseFloat(o),
                        alpha: void 0 !== a ? parseFloat(a) : 1
                    }
                },
                eO = t => Z(0, 255, t),
                eI = { ...Y,
                    transform: t => Math.round(eO(t))
                },
                eU = {
                    test: eF("rgb", "red"),
                    parse: eB("red", "green", "blue"),
                    transform: ({
                        red: t,
                        green: e,
                        blue: i,
                        alpha: r = 1
                    }) => "rgba(" + eI.transform(t) + ", " + eI.transform(e) + ", " + eI.transform(i) + ", " + q(G.transform(r)) + ")"
                },
                eW = {
                    test: eF("#"),
                    parse: function(t) {
                        let e = "",
                            i = "",
                            r = "",
                            s = "";
                        return t.length > 5 ? (e = t.substring(1, 3), i = t.substring(3, 5), r = t.substring(5, 7), s = t.substring(7, 9)) : (e = t.substring(1, 2), i = t.substring(2, 3), r = t.substring(3, 4), s = t.substring(4, 5), e += e, i += i, r += r, s += s), {
                            red: parseInt(e, 16),
                            green: parseInt(i, 16),
                            blue: parseInt(r, 16),
                            alpha: s ? parseInt(s, 16) / 255 : 1
                        }
                    },
                    transform: eU.transform
                },
                ez = {
                    test: eF("hsl", "hue"),
                    parse: eB("hue", "saturation", "lightness"),
                    transform: ({
                        hue: t,
                        saturation: e,
                        lightness: i,
                        alpha: r = 1
                    }) => "hsla(" + Math.round(t) + ", " + tr.transform(q(e)) + ", " + tr.transform(q(i)) + ", " + q(G.transform(r)) + ")"
                },
                eN = {
                    test: t => eU.test(t) || eW.test(t) || ez.test(t),
                    parse: t => eU.test(t) ? eU.parse(t) : ez.test(t) ? ez.parse(t) : eW.parse(t),
                    transform: t => tt(t) ? t : t.hasOwnProperty("red") ? eU.transform(t) : ez.transform(t)
                },
                e$ = "number",
                e_ = "color",
                eH = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

            function eZ(t) {
                let e = t.toString(),
                    i = [],
                    r = {
                        color: [],
                        number: [],
                        var: []
                    },
                    s = [],
                    n = 0,
                    o = e.replace(eH, t => (eN.test(t) ? (r.color.push(n), s.push(e_), i.push(eN.parse(t))) : t.startsWith("var(") ? (r.var.push(n), s.push("var"), i.push(t)) : (r.number.push(n), s.push(e$), i.push(parseFloat(t))), ++n, "${}")).split("${}");
                return {
                    values: i,
                    split: o,
                    indexes: r,
                    types: s
                }
            }

            function eY(t) {
                return eZ(t).values
            }

            function eG(t) {
                let {
                    split: e,
                    types: i
                } = eZ(t), r = e.length;
                return t => {
                    let s = "";
                    for (let n = 0; n < r; n++)
                        if (s += e[n], void 0 !== t[n]) {
                            let e = i[n];
                            e === e$ ? s += q(t[n]) : e === e_ ? s += eN.transform(t[n]) : s += t[n]
                        }
                    return s
                }
            }
            let eK = t => "number" == typeof t ? 0 : t,
                eq = {
                    test: function(t) {
                        var e, i;
                        return isNaN(t) && tt(t) && ((null === (e = t.match(X)) || void 0 === e ? void 0 : e.length) || 0) + ((null === (i = t.match(J)) || void 0 === i ? void 0 : i.length) || 0) > 0
                    },
                    parse: eY,
                    createTransformer: eG,
                    getAnimatableNone: function(t) {
                        let e = eY(t);
                        return eG(t)(e.map(eK))
                    }
                },
                eX = new Set(["brightness", "contrast", "saturate", "opacity"]);

            function eJ(t) {
                let [e, i] = t.slice(0, -1).split("(");
                if ("drop-shadow" === e) return t;
                let [r] = i.match(X) || [];
                if (!r) return t;
                let s = i.replace(r, ""),
                    n = eX.has(e) ? 1 : 0;
                return r !== i && (n *= 100), e + "(" + n + s + ")"
            }
            let eQ = /\b([a-z-]*)\(.*?\)/gu,
                e0 = { ...eq,
                    getAnimatableNone: t => {
                        let e = t.match(eQ);
                        return e ? e.map(eJ).join(" ") : t
                    }
                },
                e1 = { ...tu,
                    color: eN,
                    backgroundColor: eN,
                    outlineColor: eN,
                    fill: eN,
                    stroke: eN,
                    borderColor: eN,
                    borderTopColor: eN,
                    borderRightColor: eN,
                    borderBottomColor: eN,
                    borderLeftColor: eN,
                    filter: e0,
                    WebkitFilter: e0
                },
                e2 = t => e1[t];

            function e5(t, e) {
                let i = e2(t);
                return i !== e0 && (i = eq), i.getAnimatableNone ? i.getAnimatableNone(e) : void 0
            }
            class e3 extends eL {
                constructor(t, e, i, r) {
                    super(t, e, i, r, null == r ? void 0 : r.owner, !0)
                }
                readKeyframes() {
                    let {
                        unresolvedKeyframes: t,
                        element: e,
                        name: i
                    } = this;
                    if (!e.current) return;
                    let r = [];
                    super.readKeyframes();
                    for (let i = 0; i < t.length; i++) {
                        var s;
                        let n = t[i];
                        if ("string" == typeof n && $(n)) {
                            let r = function t(e, i, r = 1) {
                                (0, ev.k)(r <= 4, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`);
                                let [s, n] = function(t) {
                                    let e = ey.exec(t);
                                    if (!e) return [, ];
                                    let [, i, r, s] = e;
                                    return [`--${null!=i?i:r}`, s]
                                }(e);
                                if (!s) return;
                                let o = window.getComputedStyle(i).getPropertyValue(s);
                                if (o) {
                                    let t = o.trim();
                                    return eg(t) ? parseFloat(t) : t
                                }
                                return $(n) ? t(n, i, r + 1) : n
                            }(n, e.current);
                            void 0 !== r && (t[i] = r)
                        }("number" == typeof(s = t[i]) ? 0 === s : null === s || "none" === s || "0" === s || ef(s)) && r.push(i)
                    }
                    if (r.length && function(t, e, i) {
                            let r, s = 0;
                            for (; s < t.length && !r;) "string" == typeof t[s] && "none" !== t[s] && "0" !== t[s] && (r = t[s]), s++;
                            if (r && i)
                                for (let s of e) t[s] = e5(i, r)
                        }(t, r, i), !ex.has(i) || 2 !== t.length) return;
                    let [n, o] = t, a = eV(n), l = eV(o);
                    if (a && l && a !== l) {
                        if (eP(a) && eP(l))
                            for (let e = 0; e < t.length; e++) {
                                let i = t[e];
                                "string" == typeof i && (t[e] = parseFloat(i))
                            } else this.needsMeasurement = !0
                    }
                }
                unsetTransforms() {
                    let {
                        element: t,
                        name: e,
                        unresolvedKeyframes: i
                    } = this;
                    if (!t.current) return;
                    this.removedTransforms = function(t) {
                        let e = [];
                        return eS.forEach(i => {
                            let r = t.getValue(i);
                            void 0 !== r && (e.push([i, r.get()]), r.set(i.startsWith("scale") ? 1 : 0))
                        }), e.length && t.render(), e
                    }(t);
                    let r = i[i.length - 1];
                    t.getValue(e, r).jump(r, !1)
                }
                measureInitialState() {
                    let {
                        element: t,
                        unresolvedKeyframes: e,
                        name: i
                    } = this;
                    t.current && ("height" === i && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = eA[i](t.measureViewportBox(), window.getComputedStyle(t.current)), e[0] = this.measuredOrigin)
                }
                renderEndStyles() {
                    this.element.render()
                }
                measureEndState() {
                    var t;
                    let {
                        element: e,
                        name: i,
                        unresolvedKeyframes: r
                    } = this;
                    if (!e.current) return;
                    let s = e.getValue(i);
                    s && s.jump(this.measuredOrigin, !1), r[r.length - 1] = eA[i](e.measureViewportBox(), window.getComputedStyle(e.current)), "height" === i && void 0 !== this.suspendedScrollY && window.scrollTo(0, this.suspendedScrollY), (null === (t = this.removedTransforms) || void 0 === t ? void 0 : t.length) && this.removedTransforms.forEach(([t, i]) => {
                        e.getValue(t).set(i)
                    })
                }
            }
            let e6 = (t, e) => "zIndex" !== e && !!("number" == typeof t || Array.isArray(t) || "string" == typeof t && (eq.test(t) || "0" === t) && !t.startsWith("url("));
            class e4 {
                constructor({
                    autoplay: t = !0,
                    delay: e = 0,
                    type: i = "keyframes",
                    repeat: r = 0,
                    repeatDelay: s = 0,
                    repeatType: n = "loop",
                    ...o
                }) {
                    this.isStopped = !1, this.options = {
                        autoplay: t,
                        delay: e,
                        type: i,
                        repeat: r,
                        repeatDelay: s,
                        repeatType: n,
                        ...o
                    }, this.updateFinishedPromise()
                }
                get resolved() {
                    return this._resolved || (ej(), ek(), (0, tL.Pn)(ej), (0, tL.Pn)(ek)), this._resolved
                }
                onKeyframesResolved(t) {
                    let {
                        name: e,
                        type: i,
                        velocity: r,
                        delay: s,
                        onComplete: n,
                        onUpdate: o
                    } = this.options;
                    if (! function(t, e, i, r) {
                            let s = t[0];
                            if (null === s) return !1;
                            let n = t[t.length - 1],
                                o = e6(s, e),
                                a = e6(n, e);
                            return (0, ev.K)(o === a, `You are trying to animate ${e} from "${s}" to "${n}". ${s} is not an animatable value - to enable this animation set ${s} to a value animatable to ${n} via the \`style\` property.`), !!o && !!a && (function(t) {
                                let e = t[0];
                                if (1 === t.length) return !0;
                                for (let i = 0; i < t.length; i++)
                                    if (t[i] !== e) return !0
                            }(t) || "spring" === i && r)
                        }(t, e, i, r)) {
                        if (eh.current || !s) {
                            let e = ec(t, this.options);
                            null == o || o(e), null == n || n(), this.resolveFinishedPromise(), this.updateFinishedPromise();
                            return
                        }
                        this.options.duration = 0
                    }
                    this._resolved = {
                        keyframes: t,
                        ...this.initPlayback(t)
                    }, this.onPostResolved()
                }
                onPostResolved() {}
                then(t, e) {
                    return this.currentFinishedPromise.then(t, e)
                }
                updateFinishedPromise() {
                    this.currentFinishedPromise = new Promise(t => {
                        this.resolveFinishedPromise = () => {
                            t(), this.updateFinishedPromise()
                        }
                    })
                }
            }

            function e8(t, e, i) {
                var r, s;
                let n = Math.max(e - 5, 0);
                return r = i - t(n), (s = e - n) ? 1e3 / s * r : 0
            }

            function e9(t, e) {
                return t * Math.sqrt(1 - e * e)
            }
            let e7 = ["duration", "bounce"],
                it = ["stiffness", "damping", "mass"];

            function ie(t, e) {
                return e.some(e => void 0 !== t[e])
            }

            function ii({
                keyframes: t,
                restDelta: e,
                restSpeed: i,
                ...r
            }) {
                let s;
                let n = t[0],
                    o = t[t.length - 1],
                    a = {
                        done: !1,
                        value: n
                    },
                    {
                        stiffness: l,
                        damping: u,
                        mass: h,
                        duration: d,
                        velocity: c,
                        isResolvedFromDuration: p
                    } = function(t) {
                        let e = {
                            velocity: 0,
                            stiffness: 100,
                            damping: 10,
                            mass: 1,
                            isResolvedFromDuration: !1,
                            ...t
                        };
                        if (!ie(t, it) && ie(t, e7)) {
                            let i = function({
                                duration: t = 800,
                                bounce: e = .25,
                                velocity: i = 0,
                                mass: r = 1
                            }) {
                                let s, n;
                                (0, ev.K)(t <= ee(10), "Spring duration must be 10 seconds or less");
                                let o = 1 - e;
                                o = Z(.05, 1, o), t = Z(.01, 10, ei(t)), o < 1 ? (s = e => {
                                    let r = e * o,
                                        s = r * t;
                                    return .001 - (r - i) / e9(e, o) * Math.exp(-s)
                                }, n = e => {
                                    let r = e * o * t,
                                        n = Math.pow(o, 2) * Math.pow(e, 2) * t,
                                        a = e9(Math.pow(e, 2), o);
                                    return (r * i + i - n) * Math.exp(-r) * (-s(e) + .001 > 0 ? -1 : 1) / a
                                }) : (s = e => -.001 + Math.exp(-e * t) * ((e - i) * t + 1), n = e => t * t * (i - e) * Math.exp(-e * t));
                                let a = function(t, e, i) {
                                    let r = i;
                                    for (let i = 1; i < 12; i++) r -= t(r) / e(r);
                                    return r
                                }(s, n, 5 / t);
                                if (t = ee(t), isNaN(a)) return {
                                    stiffness: 100,
                                    damping: 10,
                                    duration: t
                                }; {
                                    let e = Math.pow(a, 2) * r;
                                    return {
                                        stiffness: e,
                                        damping: 2 * o * Math.sqrt(r * e),
                                        duration: t
                                    }
                                }
                            }(t);
                            (e = { ...e,
                                ...i,
                                mass: 1
                            }).isResolvedFromDuration = !0
                        }
                        return e
                    }({ ...r,
                        velocity: -ei(r.velocity || 0)
                    }),
                    m = c || 0,
                    f = u / (2 * Math.sqrt(l * h)),
                    v = o - n,
                    g = ei(Math.sqrt(l / h)),
                    y = 5 > Math.abs(v);
                if (i || (i = y ? .01 : 2), e || (e = y ? .005 : .5), f < 1) {
                    let t = e9(g, f);
                    s = e => o - Math.exp(-f * g * e) * ((m + f * g * v) / t * Math.sin(t * e) + v * Math.cos(t * e))
                } else if (1 === f) s = t => o - Math.exp(-g * t) * (v + (m + g * v) * t);
                else {
                    let t = g * Math.sqrt(f * f - 1);
                    s = e => {
                        let i = Math.exp(-f * g * e),
                            r = Math.min(t * e, 300);
                        return o - i * ((m + f * g * v) * Math.sinh(r) + t * v * Math.cosh(r)) / t
                    }
                }
                return {
                    calculatedDuration: p && d || null,
                    next: t => {
                        let r = s(t);
                        if (p) a.done = t >= d;
                        else {
                            let n = m;
                            0 !== t && (n = f < 1 ? e8(s, t, r) : 0);
                            let l = Math.abs(n) <= i,
                                u = Math.abs(o - r) <= e;
                            a.done = l && u
                        }
                        return a.value = a.done ? o : r, a
                    }
                }
            }

            function ir({
                keyframes: t,
                velocity: e = 0,
                power: i = .8,
                timeConstant: r = 325,
                bounceDamping: s = 10,
                bounceStiffness: n = 500,
                modifyTarget: o,
                min: a,
                max: l,
                restDelta: u = .5,
                restSpeed: h
            }) {
                let d, c;
                let p = t[0],
                    m = {
                        done: !1,
                        value: p
                    },
                    f = t => void 0 !== a && t < a || void 0 !== l && t > l,
                    v = t => void 0 === a ? l : void 0 === l ? a : Math.abs(a - t) < Math.abs(l - t) ? a : l,
                    g = i * e,
                    y = p + g,
                    x = void 0 === o ? y : o(y);
                x !== y && (g = x - p);
                let P = t => -g * Math.exp(-t / r),
                    b = t => x + P(t),
                    w = t => {
                        let e = P(t),
                            i = b(t);
                        m.done = Math.abs(e) <= u, m.value = m.done ? x : i
                    },
                    T = t => {
                        f(m.value) && (d = t, c = ii({
                            keyframes: [m.value, v(m.value)],
                            velocity: e8(b, t, m.value),
                            damping: s,
                            stiffness: n,
                            restDelta: u,
                            restSpeed: h
                        }))
                    };
                return T(0), {
                    calculatedDuration: null,
                    next: t => {
                        let e = !1;
                        return (c || void 0 !== d || (e = !0, w(t), T(t)), void 0 !== d && t >= d) ? c.next(t - d) : (e || w(t), m)
                    }
                }
            }
            let is = (t, e, i) => (((1 - 3 * i + 3 * e) * t + (3 * i - 6 * e)) * t + 3 * e) * t;

            function io(t, e, i, r) {
                if (t === e && i === r) return t0.Z;
                let s = e => (function(t, e, i, r, s) {
                    let n, o;
                    let a = 0;
                    do(n = is(o = e + (i - e) / 2, r, s) - t) > 0 ? i = o : e = o; while (Math.abs(n) > 1e-7 && ++a < 12);
                    return o
                })(e, 0, 1, t, i);
                return t => 0 === t || 1 === t ? t : is(s(t), e, r)
            }
            let ia = io(.42, 0, 1, 1),
                il = io(0, 0, .58, 1),
                iu = io(.42, 0, .58, 1),
                ih = t => Array.isArray(t) && "number" != typeof t[0],
                id = t => e => e <= .5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2,
                ic = t => e => 1 - t(1 - e),
                ip = t => 1 - Math.sin(Math.acos(t)),
                im = ic(ip),
                iv = id(ip),
                ig = io(.33, 1.53, .69, .99),
                iy = ic(ig),
                ix = id(iy),
                iP = {
                    linear: t0.Z,
                    easeIn: ia,
                    easeInOut: iu,
                    easeOut: il,
                    circIn: ip,
                    circInOut: iv,
                    circOut: im,
                    backIn: iy,
                    backInOut: ix,
                    backOut: ig,
                    anticipate: t => (t *= 2) < 1 ? .5 * iy(t) : .5 * (2 - Math.pow(2, -10 * (t - 1)))
                },
                ib = t => {
                    if (Array.isArray(t)) {
                        (0, ev.k)(4 === t.length, "Cubic bezier arrays must contain four numerical values.");
                        let [e, i, r, s] = t;
                        return io(e, i, r, s)
                    }
                    return "string" == typeof t ? ((0, ev.k)(void 0 !== iP[t], `Invalid easing type '${t}'`), iP[t]) : t
                },
                iw = (t, e, i) => {
                    let r = e - t;
                    return 0 === r ? 1 : (i - t) / r
                },
                iT = (t, e, i) => t + (e - t) * i;

            function iS(t, e, i) {
                return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6) ? t + (e - t) * 6 * i : i < .5 ? e : i < 2 / 3 ? t + (e - t) * (2 / 3 - i) * 6 : t
            }
            let iA = (t, e, i) => {
                    let r = t * t,
                        s = i * (e * e - r) + r;
                    return s < 0 ? 0 : Math.sqrt(s)
                },
                iE = [eW, eU, ez],
                iC = t => iE.find(e => e.test(t));

            function iV(t) {
                let e = iC(t);
                (0, ev.k)(!!e, `'${t}' is not an animatable color. Use the equivalent color code instead.`);
                let i = e.parse(t);
                return e === ez && (i = function({
                    hue: t,
                    saturation: e,
                    lightness: i,
                    alpha: r
                }) {
                    t /= 360, i /= 100;
                    let s = 0,
                        n = 0,
                        o = 0;
                    if (e /= 100) {
                        let r = i < .5 ? i * (1 + e) : i + e - i * e,
                            a = 2 * i - r;
                        s = iS(a, r, t + 1 / 3), n = iS(a, r, t), o = iS(a, r, t - 1 / 3)
                    } else s = n = o = i;
                    return {
                        red: Math.round(255 * s),
                        green: Math.round(255 * n),
                        blue: Math.round(255 * o),
                        alpha: r
                    }
                }(i)), i
            }
            let iM = (t, e) => {
                let i = iV(t),
                    r = iV(e),
                    s = { ...i
                    };
                return t => (s.red = iA(i.red, r.red, t), s.green = iA(i.green, r.green, t), s.blue = iA(i.blue, r.blue, t), s.alpha = iT(i.alpha, r.alpha, t), eU.transform(s))
            };

            function iR(t, e) {
                return i => i > 0 ? e : t
            }

            function iD(t, e) {
                return i => iT(t, e, i)
            }

            function ik(t) {
                return "number" == typeof t ? iD : "string" == typeof t ? $(t) ? iR : eN.test(t) ? iM : iF : Array.isArray(t) ? ij : "object" == typeof t ? eN.test(t) ? iM : iL : iR
            }

            function ij(t, e) {
                let i = [...t],
                    r = i.length,
                    s = t.map((t, i) => ik(t)(t, e[i]));
                return t => {
                    for (let e = 0; e < r; e++) i[e] = s[e](t);
                    return i
                }
            }

            function iL(t, e) {
                let i = { ...t,
                        ...e
                    },
                    r = {};
                for (let s in i) void 0 !== t[s] && void 0 !== e[s] && (r[s] = ik(t[s])(t[s], e[s]));
                return t => {
                    for (let e in r) i[e] = r[e](t);
                    return i
                }
            }
            let iF = (t, e) => {
                let i = eq.createTransformer(e),
                    r = eZ(t),
                    s = eZ(e);
                return r.indexes.var.length === s.indexes.var.length && r.indexes.color.length === s.indexes.color.length && r.indexes.number.length >= s.indexes.number.length ? t$(ij(function(t, e) {
                    var i;
                    let r = [],
                        s = {
                            color: 0,
                            var: 0,
                            number: 0
                        };
                    for (let n = 0; n < e.values.length; n++) {
                        let o = e.types[n],
                            a = t.indexes[o][s[o]],
                            l = null !== (i = t.values[a]) && void 0 !== i ? i : 0;
                        r[n] = l, s[o]++
                    }
                    return r
                }(r, s), s.values), i) : ((0, ev.K)(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`), iR(t, e))
            };

            function iB(t, e, i) {
                return "number" == typeof t && "number" == typeof e && "number" == typeof i ? iT(t, e, i) : ik(t)(t, e)
            }

            function iO({
                duration: t = 300,
                keyframes: e,
                times: i,
                ease: r = "easeInOut"
            }) {
                let s = ih(r) ? r.map(ib) : ib(r),
                    n = {
                        done: !1,
                        value: e[0]
                    },
                    o = function(t, e, {
                        clamp: i = !0,
                        ease: r,
                        mixer: s
                    } = {}) {
                        let n = t.length;
                        if ((0, ev.k)(n === e.length, "Both input and output ranges must be the same length"), 1 === n) return () => e[0];
                        if (2 === n && t[0] === t[1]) return () => e[1];
                        t[0] > t[n - 1] && (t = [...t].reverse(), e = [...e].reverse());
                        let o = function(t, e, i) {
                                let r = [],
                                    s = i || iB,
                                    n = t.length - 1;
                                for (let i = 0; i < n; i++) {
                                    let n = s(t[i], t[i + 1]);
                                    e && (n = t$(Array.isArray(e) ? e[i] || t0.Z : e, n)), r.push(n)
                                }
                                return r
                            }(e, r, s),
                            a = o.length,
                            l = e => {
                                let i = 0;
                                if (a > 1)
                                    for (; i < t.length - 2 && !(e < t[i + 1]); i++);
                                let r = iw(t[i], t[i + 1], e);
                                return o[i](r)
                            };
                        return i ? e => l(Z(t[0], t[n - 1], e)) : l
                    }((i && i.length === e.length ? i : function(t) {
                        let e = [0];
                        return function(t, e) {
                            let i = t[t.length - 1];
                            for (let r = 1; r <= e; r++) {
                                let s = iw(0, e, r);
                                t.push(iT(i, 1, s))
                            }
                        }(e, t.length - 1), e
                    }(e)).map(e => e * t), e, {
                        ease: Array.isArray(s) ? s : e.map(() => s || iu).splice(0, e.length - 1)
                    });
                return {
                    calculatedDuration: t,
                    next: e => (n.value = o(e), n.done = e >= t, n)
                }
            }
            let iI = t => {
                    let e = ({
                        timestamp: e
                    }) => t(e);
                    return {
                        start: () => tL.Wi.update(e, !0),
                        stop: () => (0, tL.Pn)(e),
                        now: () => tL.frameData.isProcessing ? tL.frameData.timestamp : em.now()
                    }
                },
                iU = {
                    decay: ir,
                    inertia: ir,
                    tween: iO,
                    keyframes: iO,
                    spring: ii
                },
                iW = t => t / 100;
            class iz extends e4 {
                constructor({
                    KeyframeResolver: t = eL,
                    ...e
                }) {
                    super(e), this.holdTime = null, this.startTime = null, this.cancelTime = null, this.currentTime = 0, this.playbackSpeed = 1, this.pendingPlayState = "running", this.state = "idle";
                    let {
                        name: i,
                        motionValue: r,
                        keyframes: s
                    } = this.options, n = t => this.onKeyframesResolved(t);
                    i && r && r.owner ? this.resolver = r.owner.resolveKeyframes(s, n, i, r) : this.resolver = new t(s, n, i, r), this.resolver.scheduleResolve()
                }
                initPlayback(t) {
                    let e, i;
                    let {
                        type: r = "keyframes",
                        repeat: s = 0,
                        repeatDelay: n = 0,
                        repeatType: o,
                        velocity: a = 0
                    } = this.options, l = iU[r] || iO;
                    l !== iO && "number" != typeof t[0] && (e = t$(iW, iB(t[0], t[1])), t = [0, 100]);
                    let u = l({ ...this.options,
                        keyframes: t
                    });
                    "mirror" === o && (i = l({ ...this.options,
                        keyframes: [...t].reverse(),
                        velocity: -a
                    })), null === u.calculatedDuration && (u.calculatedDuration = function(t) {
                        let e = 0,
                            i = t.next(e);
                        for (; !i.done && e < 2e4;) e += 50, i = t.next(e);
                        return e >= 2e4 ? 1 / 0 : e
                    }(u));
                    let {
                        calculatedDuration: h
                    } = u, d = h + n;
                    return {
                        generator: u,
                        mirroredGenerator: i,
                        mapPercentToKeyframes: e,
                        calculatedDuration: h,
                        resolvedDuration: d,
                        totalDuration: d * (s + 1) - n
                    }
                }
                onPostResolved() {
                    let {
                        autoplay: t = !0
                    } = this.options;
                    this.play(), "paused" !== this.pendingPlayState && t ? this.state = this.pendingPlayState : this.pause()
                }
                tick(t, e = !1) {
                    let {
                        generator: i,
                        mirroredGenerator: r,
                        mapPercentToKeyframes: s,
                        keyframes: n,
                        calculatedDuration: o,
                        totalDuration: a,
                        resolvedDuration: l
                    } = this.resolved;
                    if (null === this.startTime) return i.next(0);
                    let {
                        delay: u,
                        repeat: h,
                        repeatType: d,
                        repeatDelay: c,
                        onUpdate: p
                    } = this.options;
                    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - a / this.speed, this.startTime)), e ? this.currentTime = t : null !== this.holdTime ? this.currentTime = this.holdTime : this.currentTime = Math.round(t - this.startTime) * this.speed;
                    let m = this.currentTime - u * (this.speed >= 0 ? 1 : -1),
                        f = this.speed >= 0 ? m < 0 : m > a;
                    this.currentTime = Math.max(m, 0), "finished" === this.state && null === this.holdTime && (this.currentTime = a);
                    let v = this.currentTime,
                        g = i;
                    if (h) {
                        let t = Math.min(this.currentTime, a) / l,
                            e = Math.floor(t),
                            i = t % 1;
                        !i && t >= 1 && (i = 1), 1 === i && e--, (e = Math.min(e, h + 1)) % 2 && ("reverse" === d ? (i = 1 - i, c && (i -= c / l)) : "mirror" === d && (g = r)), v = Z(0, 1, i) * l
                    }
                    let y = f ? {
                        done: !1,
                        value: n[0]
                    } : g.next(v);
                    s && (y.value = s(y.value));
                    let {
                        done: x
                    } = y;
                    f || null === o || (x = this.speed >= 0 ? this.currentTime >= a : this.currentTime <= 0);
                    let P = null === this.holdTime && ("finished" === this.state || "running" === this.state && x);
                    return p && p(y.value), P && this.finish(), y
                }
                get duration() {
                    return ei(this.resolved.calculatedDuration)
                }
                get time() {
                    return ei(this.currentTime)
                }
                set time(t) {
                    t = ee(t), this.currentTime = t, null !== this.holdTime || 0 === this.speed ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.speed)
                }
                get speed() {
                    return this.playbackSpeed
                }
                set speed(t) {
                    let e = this.playbackSpeed !== t;
                    this.playbackSpeed = t, e && (this.time = ei(this.currentTime))
                }
                play() {
                    if (this.resolver.isScheduled || this.resolver.resume(), !this._resolved) {
                        this.pendingPlayState = "running";
                        return
                    }
                    if (this.isStopped) return;
                    let {
                        driver: t = iI,
                        onPlay: e
                    } = this.options;
                    this.driver || (this.driver = t(t => this.tick(t))), e && e();
                    let i = this.driver.now();
                    null !== this.holdTime ? this.startTime = i - this.holdTime : this.startTime && "finished" !== this.state || (this.startTime = i), "finished" === this.state && this.updateFinishedPromise(), this.cancelTime = this.startTime, this.holdTime = null, this.state = "running", this.driver.start()
                }
                pause() {
                    var t;
                    if (!this._resolved) {
                        this.pendingPlayState = "paused";
                        return
                    }
                    this.state = "paused", this.holdTime = null !== (t = this.currentTime) && void 0 !== t ? t : 0
                }
                stop() {
                    if (this.isStopped = !0, "idle" === this.state) return;
                    this.state = "idle";
                    let {
                        onStop: t
                    } = this.options;
                    t && t(), this.teardown()
                }
                complete() {
                    "running" !== this.state && this.play(), this.pendingPlayState = this.state = "finished", this.holdTime = null
                }
                finish() {
                    this.teardown(), this.state = "finished";
                    let {
                        onComplete: t
                    } = this.options;
                    t && t()
                }
                cancel() {
                    null !== this.cancelTime && this.tick(this.cancelTime), this.teardown()
                }
                teardown() {
                    this.state = "idle", this.stopDriver(), this.resolveFinishedPromise(), this.updateFinishedPromise(), this.startTime = this.cancelTime = null, this.resolver.cancel()
                }
                stopDriver() {
                    this.driver && (this.driver.stop(), this.driver = void 0)
                }
                sample(t) {
                    return this.startTime = 0, this.tick(t, !0)
                }
            }
            let iN = t => Array.isArray(t) && "number" == typeof t[0],
                i$ = ([t, e, i, r]) => `cubic-bezier(${t}, ${e}, ${i}, ${r})`,
                i_ = {
                    linear: "linear",
                    ease: "ease",
                    easeIn: "ease-in",
                    easeOut: "ease-out",
                    easeInOut: "ease-in-out",
                    circIn: i$([0, .65, .55, 1]),
                    circOut: i$([.55, 0, 1, .45]),
                    backIn: i$([.31, .01, .66, -.59]),
                    backOut: i$([.33, 1.53, .69, .99])
                },
                iH = (o = () => Object.hasOwnProperty.call(Element.prototype, "animate"), () => (void 0 === s && (s = o()), s)),
                iZ = new Set(["opacity", "clipPath", "filter", "transform"]);
            class iY extends e4 {
                constructor(t) {
                    super(t);
                    let {
                        name: e,
                        motionValue: i,
                        keyframes: r
                    } = this.options;
                    this.resolver = new e3(r, t => this.onKeyframesResolved(t), e, i), this.resolver.scheduleResolve()
                }
                initPlayback(t) {
                    var e;
                    let i = this.options.duration || 300;
                    if ("spring" === (e = this.options).type || "backgroundColor" === e.name || ! function t(e) {
                            return !!(!e || "string" == typeof e && i_[e] || iN(e) || Array.isArray(e) && e.every(t))
                        }(e.ease)) {
                        let {
                            onComplete: e,
                            onUpdate: r,
                            motionValue: s,
                            ...n
                        } = this.options, o = function(t, e) {
                            let i = new iz({ ...e,
                                    keyframes: t,
                                    repeat: 0,
                                    delay: 0
                                }),
                                r = {
                                    done: !1,
                                    value: t[0]
                                },
                                s = [],
                                n = 0;
                            for (; !r.done && n < 2e4;) s.push((r = i.sample(n)).value), n += 10;
                            return {
                                times: void 0,
                                keyframes: s,
                                duration: n - 10,
                                ease: "linear"
                            }
                        }(t, n);
                        t = o.keyframes, i = o.duration, this.options.times = o.times, this.options.ease = o.ease
                    }
                    let {
                        motionValue: r,
                        name: s
                    } = this.options, n = function(t, e, i, {
                        delay: r = 0,
                        duration: s = 300,
                        repeat: n = 0,
                        repeatType: o = "loop",
                        ease: a,
                        times: l
                    } = {}) {
                        let u = {
                            [e]: i
                        };
                        l && (u.offset = l);
                        let h = function t(e) {
                            if (e) return iN(e) ? i$(e) : Array.isArray(e) ? e.map(t) : i_[e]
                        }(a);
                        return Array.isArray(h) && (u.easing = h), t.animate(u, {
                            delay: r,
                            duration: s,
                            easing: Array.isArray(h) ? "linear" : h,
                            fill: "both",
                            iterations: n + 1,
                            direction: "reverse" === o ? "alternate" : "normal"
                        })
                    }(r.owner.current, s, t, { ...this.options,
                        duration: i
                    });
                    return n.startTime = em.now(), this.pendingTimeline ? (n.timeline = this.pendingTimeline, this.pendingTimeline = void 0) : n.onfinish = () => {
                        let {
                            onComplete: e
                        } = this.options;
                        r.set(ec(t, this.options)), e && e(), this.cancel(), this.resolveFinishedPromise(), this.updateFinishedPromise()
                    }, {
                        animation: n,
                        duration: i,
                        keyframes: t
                    }
                }
                get duration() {
                    let {
                        duration: t
                    } = this.resolved;
                    return ei(t)
                }
                get time() {
                    let {
                        animation: t
                    } = this.resolved;
                    return ei(t.currentTime || 0)
                }
                set time(t) {
                    let {
                        animation: e
                    } = this.resolved;
                    e.currentTime = ee(t)
                }
                get speed() {
                    let {
                        animation: t
                    } = this.resolved;
                    return t.playbackRate
                }
                set speed(t) {
                    let {
                        animation: e
                    } = this.resolved;
                    e.playbackRate = t
                }
                get state() {
                    let {
                        animation: t
                    } = this.resolved;
                    return t.playState
                }
                attachTimeline(t) {
                    if (this._resolved) {
                        let {
                            animation: e
                        } = this.resolved;
                        e.timeline = t, e.onfinish = null
                    } else this.pendingTimeline = t;
                    return t0.Z
                }
                play() {
                    if (this.isStopped) return;
                    let {
                        animation: t
                    } = this.resolved;
                    t.play()
                }
                pause() {
                    let {
                        animation: t
                    } = this.resolved;
                    t.pause()
                }
                stop() {
                    this.isStopped = !0;
                    let {
                        animation: t,
                        keyframes: e
                    } = this.resolved;
                    if ("idle" !== t.playState && "finished" !== t.playState) {
                        if (this.time) {
                            let {
                                motionValue: t,
                                onUpdate: i,
                                onComplete: r,
                                ...s
                            } = this.options, n = new iz({ ...s,
                                keyframes: e
                            });
                            t.setWithVelocity(n.sample(this.time - 10).value, n.sample(this.time).value, 10)
                        }
                        this.cancel()
                    }
                }
                complete() {
                    this.resolved.animation.finish()
                }
                cancel() {
                    this.resolved.animation.cancel()
                }
                static supports(t) {
                    let {
                        motionValue: e,
                        name: i,
                        repeatDelay: r,
                        repeatType: s,
                        damping: n,
                        type: o
                    } = t;
                    return iH() && i && iZ.has(i) && e && e.owner && e.owner.current instanceof HTMLElement && !e.owner.getProps().onUpdate && !r && "mirror" !== s && 0 !== n && "inertia" !== o
                }
            }
            let iG = (t, e, i, r = {}, s, n) => o => {
                let a = el(r, t) || {},
                    l = a.delay || r.delay || 0,
                    {
                        elapsed: u = 0
                    } = r;
                u -= ee(l);
                let h = {
                    keyframes: Array.isArray(i) ? i : [null, i],
                    ease: "easeOut",
                    velocity: e.getVelocity(),
                    ...a,
                    delay: -u,
                    onUpdate: t => {
                        e.set(t), a.onUpdate && a.onUpdate(t)
                    },
                    onComplete: () => {
                        o(), a.onComplete && a.onComplete()
                    },
                    name: t,
                    motionValue: e,
                    element: n ? void 0 : s
                };
                ! function({
                    when: t,
                    delay: e,
                    delayChildren: i,
                    staggerChildren: r,
                    staggerDirection: s,
                    repeat: n,
                    repeatType: o,
                    repeatDelay: a,
                    from: l,
                    elapsed: u,
                    ...h
                }) {
                    return !!Object.keys(h).length
                }(a) && (h = { ...h,
                    ...ea(t, h)
                }), h.duration && (h.duration = ee(h.duration)), h.repeatDelay && (h.repeatDelay = ee(h.repeatDelay)), void 0 !== h.from && (h.keyframes[0] = h.from);
                let d = !1;
                if (!1 === h.type && (h.duration = 0, 0 === h.delay && (d = !0)), (eh.current || eu.c.skipAnimations) && (d = !0, h.duration = 0, h.delay = 0), d && !n && void 0 !== e.get()) {
                    let t = ec(h.keyframes, a);
                    if (void 0 !== t) {
                        tL.Wi.update(() => {
                            h.onUpdate(t), h.onComplete()
                        });
                        return
                    }
                }
                return !n && iY.supports(h) ? new iY(h) : new iz(h)
            };

            function iK(t) {
                return !!(O(t) && t.add)
            }

            function iq(t, e) {
                -1 === t.indexOf(e) && t.push(e)
            }

            function iX(t, e) {
                let i = t.indexOf(e);
                i > -1 && t.splice(i, 1)
            }
            class iJ {
                constructor() {
                    this.subscriptions = []
                }
                add(t) {
                    return iq(this.subscriptions, t), () => iX(this.subscriptions, t)
                }
                notify(t, e, i) {
                    let r = this.subscriptions.length;
                    if (r) {
                        if (1 === r) this.subscriptions[0](t, e, i);
                        else
                            for (let s = 0; s < r; s++) {
                                let r = this.subscriptions[s];
                                r && r(t, e, i)
                            }
                    }
                }
                getSize() {
                    return this.subscriptions.length
                }
                clear() {
                    this.subscriptions.length = 0
                }
            }
            let iQ = t => !isNaN(parseFloat(t)),
                i0 = {
                    current: void 0
                };
            class i1 {
                constructor(t, e = {}) {
                    this.version = "11.0.12", this.canTrackVelocity = !1, this.events = {}, this.updateAndNotify = (t, e = !0) => {
                        let i = em.now();
                        this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(t), this.current !== this.prev && this.events.change && this.events.change.notify(this.current), e && this.events.renderRequest && this.events.renderRequest.notify(this.current)
                    }, this.hasAnimated = !1, this.setCurrent(t), this.canTrackVelocity = iQ(this.current), this.owner = e.owner
                }
                setCurrent(t) {
                    this.current = t, this.updatedAt = em.now()
                }
                setPrevFrameValue(t = this.current) {
                    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt
                }
                onChange(t) {
                    return this.on("change", t)
                }
                on(t, e) {
                    this.events[t] || (this.events[t] = new iJ);
                    let i = this.events[t].add(e);
                    return "change" === t ? () => {
                        i(), tL.Wi.read(() => {
                            this.events.change.getSize() || this.stop()
                        })
                    } : i
                }
                clearListeners() {
                    for (let t in this.events) this.events[t].clear()
                }
                attach(t, e) {
                    this.passiveEffect = t, this.stopPassiveEffect = e
                }
                set(t, e = !0) {
                    e && this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t, e)
                }
                setWithVelocity(t, e, i) {
                    this.set(e), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - i
                }
                jump(t, e = !0) {
                    this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, e && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
                }
                get() {
                    return i0.current && i0.current.push(this), this.current
                }
                getPrevious() {
                    return this.prev
                }
                getVelocity() {
                    var t;
                    let e = em.now();
                    if (!this.canTrackVelocity || void 0 === this.prevFrameValue || e - this.updatedAt > 30) return 0;
                    let i = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
                    return t = parseFloat(this.current) - parseFloat(this.prevFrameValue), i ? 1e3 / i * t : 0
                }
                start(t) {
                    return this.stop(), new Promise(e => {
                        this.hasAnimated = !0, this.animation = t(e), this.events.animationStart && this.events.animationStart.notify()
                    }).then(() => {
                        this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
                    })
                }
                stop() {
                    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
                }
                isAnimating() {
                    return !!this.animation
                }
                clearAnimation() {
                    delete this.animation
                }
                destroy() {
                    this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
                }
            }

            function i2(t, e) {
                return new i1(t, e)
            }

            function i5(t, e, {
                delay: i = 0,
                transitionOverride: r,
                type: s
            } = {}) {
                var n;
                let {
                    transition: o = t.getDefaultTransition(),
                    transitionEnd: a,
                    ...l
                } = e, u = t.getValue("willChange");
                r && (o = r);
                let h = [],
                    d = s && t.animationState && t.animationState.getState()[s];
                for (let e in l) {
                    let r = t.getValue(e, null !== (n = t.latestValues[e]) && void 0 !== n ? n : null),
                        s = l[e];
                    if (void 0 === s || d && function({
                            protectedKeys: t,
                            needsAnimating: e
                        }, i) {
                            let r = t.hasOwnProperty(i) && !0 !== e[i];
                            return e[i] = !1, r
                        }(d, e)) continue;
                    let a = {
                            delay: i,
                            elapsed: 0,
                            ...el(o || {}, e)
                        },
                        c = !1;
                    if (window.HandoffAppearAnimations) {
                        let i = t.getProps()[m];
                        if (i) {
                            let t = window.HandoffAppearAnimations(i, e);
                            null !== t && (a.elapsed = t, c = !0)
                        }
                    }
                    r.start(iG(e, r, s, t.shouldReduceMotion && F.has(e) ? {
                        type: !1
                    } : a, t, c));
                    let p = r.animation;
                    p && (iK(u) && (u.add(e), p.then(() => u.remove(e))), h.push(p))
                }
                return a && Promise.all(h).then(() => {
                    tL.Wi.update(() => {
                        a && function(t, e) {
                            let {
                                transitionEnd: i = {},
                                transition: r = {},
                                ...s
                            } = et(t, e) || {};
                            for (let e in s = { ...s,
                                    ...i
                                }) {
                                let i = tD(s[e]);
                                t.hasValue(e) ? t.getValue(e).set(i) : t.addValue(e, i2(i))
                            }
                        }(t, a)
                    })
                }), h
            }

            function i3(t, e, i = {}) {
                var r;
                let s = et(t, e, "exit" === i.type ? null === (r = t.presenceContext) || void 0 === r ? void 0 : r.custom : void 0),
                    {
                        transition: n = t.getDefaultTransition() || {}
                    } = s || {};
                i.transitionOverride && (n = i.transitionOverride);
                let o = s ? () => Promise.all(i5(t, s, i)) : () => Promise.resolve(),
                    a = t.variantChildren && t.variantChildren.size ? (r = 0) => {
                        let {
                            delayChildren: s = 0,
                            staggerChildren: o,
                            staggerDirection: a
                        } = n;
                        return function(t, e, i = 0, r = 0, s = 1, n) {
                            let o = [],
                                a = (t.variantChildren.size - 1) * r,
                                l = 1 === s ? (t = 0) => t * r : (t = 0) => a - t * r;
                            return Array.from(t.variantChildren).sort(i6).forEach((t, r) => {
                                t.notify("AnimationStart", e), o.push(i3(t, e, { ...n,
                                    delay: i + l(r)
                                }).then(() => t.notify("AnimationComplete", e)))
                            }), Promise.all(o)
                        }(t, e, s + r, o, a, i)
                    } : () => Promise.resolve(),
                    {
                        when: l
                    } = n;
                if (!l) return Promise.all([o(), a(i.delay)]); {
                    let [t, e] = "beforeChildren" === l ? [o, a] : [a, o];
                    return t().then(() => e())
                }
            }

            function i6(t, e) {
                return t.sortNodePosition(e)
            }
            let i4 = [...P].reverse(),
                i8 = P.length;

            function i9(t = !1) {
                return {
                    isActive: t,
                    protectedKeys: {},
                    needsAnimating: {},
                    prevResolvedValues: {}
                }
            }
            class i7 extends tK {
                constructor(t) {
                    super(t), t.animationState || (t.animationState = function(t) {
                        let e = e => Promise.all(e.map(({
                                animation: e,
                                options: i
                            }) => (function(t, e, i = {}) {
                                let r;
                                if (t.notify("AnimationStart", e), Array.isArray(e)) r = Promise.all(e.map(e => i3(t, e, i)));
                                else if ("string" == typeof e) r = i3(t, e, i);
                                else {
                                    let s = "function" == typeof e ? et(t, e, i.custom) : e;
                                    r = Promise.all(i5(t, s, i))
                                }
                                return r.then(() => {
                                    tL.Wi.postRender(() => {
                                        t.notify("AnimationComplete", e)
                                    })
                                })
                            })(t, e, i))),
                            i = {
                                animate: i9(!0),
                                whileInView: i9(),
                                whileHover: i9(),
                                whileTap: i9(),
                                whileDrag: i9(),
                                whileFocus: i9(),
                                exit: i9()
                            },
                            r = !0,
                            s = e => (i, r) => {
                                var s;
                                let n = et(t, r, "exit" === e ? null === (s = t.presenceContext) || void 0 === s ? void 0 : s.custom : void 0);
                                if (n) {
                                    let {
                                        transition: t,
                                        transitionEnd: e,
                                        ...r
                                    } = n;
                                    i = { ...i,
                                        ...r,
                                        ...e
                                    }
                                }
                                return i
                            };

                        function n(n) {
                            let o = t.getProps(),
                                a = t.getVariantContext(!0) || {},
                                l = [],
                                u = new Set,
                                h = {},
                                d = 1 / 0;
                            for (let e = 0; e < i8; e++) {
                                var c;
                                let p = i4[e],
                                    m = i[p],
                                    f = void 0 !== o[p] ? o[p] : a[p],
                                    v = y(f),
                                    g = p === n ? m.isActive : null;
                                !1 === g && (d = e);
                                let P = f === a[p] && f !== o[p] && v;
                                if (P && r && t.manuallyAnimateOnMount && (P = !1), m.protectedKeys = { ...h
                                    }, !m.isActive && null === g || !f && !m.prevProp || x(f) || "boolean" == typeof f) continue;
                                let b = (c = m.prevProp, ("string" == typeof f ? f !== c : !!Array.isArray(f) && !t7(f, c)) || p === n && m.isActive && !P && v || e > d && v),
                                    w = !1,
                                    T = Array.isArray(f) ? f : [f],
                                    S = T.reduce(s(p), {});
                                !1 === g && (S = {});
                                let {
                                    prevResolvedValues: A = {}
                                } = m, E = { ...A,
                                    ...S
                                }, C = t => {
                                    b = !0, u.has(t) && (w = !0, u.delete(t)), m.needsAnimating[t] = !0
                                };
                                for (let t in E) {
                                    let e = S[t],
                                        i = A[t];
                                    if (!h.hasOwnProperty(t))(tM(e) && tM(i) ? t7(e, i) : e === i) ? void 0 !== e && u.has(t) ? C(t) : m.protectedKeys[t] = !0 : null != e ? C(t) : u.add(t)
                                }
                                m.prevProp = f, m.prevResolvedValues = S, m.isActive && (h = { ...h,
                                    ...S
                                }), r && t.blockInitialAnimation && (b = !1), b && (!P || w) && l.push(...T.map(t => ({
                                    animation: t,
                                    options: {
                                        type: p
                                    }
                                })))
                            }
                            if (u.size) {
                                let e = {};
                                u.forEach(i => {
                                    let r = t.getBaseTarget(i);
                                    e[i] = void 0 === r ? null : r
                                }), l.push({
                                    animation: e
                                })
                            }
                            let p = !!l.length;
                            return r && (!1 === o.initial || o.initial === o.animate) && !t.manuallyAnimateOnMount && (p = !1), r = !1, p ? e(l) : Promise.resolve()
                        }
                        return {
                            animateChanges: n,
                            setActive: function(e, r) {
                                var s;
                                if (i[e].isActive === r) return Promise.resolve();
                                null === (s = t.variantChildren) || void 0 === s || s.forEach(t => {
                                    var i;
                                    return null === (i = t.animationState) || void 0 === i ? void 0 : i.setActive(e, r)
                                }), i[e].isActive = r;
                                let o = n(e);
                                for (let t in i) i[t].protectedKeys = {};
                                return o
                            },
                            setAnimateFunction: function(i) {
                                e = i(t)
                            },
                            getState: () => i
                        }
                    }(t))
                }
                updateAnimationControlsSubscription() {
                    let {
                        animate: t
                    } = this.node.getProps();
                    this.unmount(), x(t) && (this.unmount = t.subscribe(this.node))
                }
                mount() {
                    this.updateAnimationControlsSubscription()
                }
                update() {
                    let {
                        animate: t
                    } = this.node.getProps(), {
                        animate: e
                    } = this.node.prevProps || {};
                    t !== e && this.updateAnimationControlsSubscription()
                }
                unmount() {}
            }
            let rt = 0;
            class re extends tK {
                constructor() {
                    super(...arguments), this.id = rt++
                }
                update() {
                    if (!this.node.presenceContext) return;
                    let {
                        isPresent: t,
                        onExitComplete: e
                    } = this.node.presenceContext, {
                        isPresent: i
                    } = this.node.prevPresenceContext || {};
                    if (!this.node.animationState || t === i) return;
                    let r = this.node.animationState.setActive("exit", !t);
                    e && !t && r.then(() => e(this.id))
                }
                mount() {
                    let {
                        register: t
                    } = this.node.presenceContext || {};
                    t && (this.unmount = t(this.id))
                }
                unmount() {}
            }
            let ri = (t, e) => Math.abs(t - e);
            class rr {
                constructor(t, e, {
                    transformPagePoint: i,
                    contextWindow: r,
                    dragSnapToOrigin: s = !1
                } = {}) {
                    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
                            var t, e;
                            if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                            let i = ro(this.lastMoveEventInfo, this.history),
                                r = null !== this.startEvent,
                                s = (t = i.offset, e = {
                                    x: 0,
                                    y: 0
                                }, Math.sqrt(ri(t.x, e.x) ** 2 + ri(t.y, e.y) ** 2) >= 3);
                            if (!r && !s) return;
                            let {
                                point: n
                            } = i, {
                                timestamp: o
                            } = tL.frameData;
                            this.history.push({ ...n,
                                timestamp: o
                            });
                            let {
                                onStart: a,
                                onMove: l
                            } = this.handlers;
                            r || (a && a(this.lastMoveEvent, i), this.startEvent = this.lastMoveEvent), l && l(this.lastMoveEvent, i)
                        }, this.handlePointerMove = (t, e) => {
                            this.lastMoveEvent = t, this.lastMoveEventInfo = rs(e, this.transformPagePoint), tL.Wi.update(this.updatePoint, !0)
                        }, this.handlePointerUp = (t, e) => {
                            this.end();
                            let {
                                onEnd: i,
                                onSessionEnd: r,
                                resumeAnimation: s
                            } = this.handlers;
                            if (this.dragSnapToOrigin && s && s(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                            let n = ro("pointercancel" === t.type ? this.lastMoveEventInfo : rs(e, this.transformPagePoint), this.history);
                            this.startEvent && i && i(t, n), r && r(t, n)
                        }, !tI(t)) return;
                    this.dragSnapToOrigin = s, this.handlers = e, this.transformPagePoint = i, this.contextWindow = r || window;
                    let n = rs(tU(t), this.transformPagePoint),
                        {
                            point: o
                        } = n,
                        {
                            timestamp: a
                        } = tL.frameData;
                    this.history = [{ ...o,
                        timestamp: a
                    }];
                    let {
                        onSessionStart: l
                    } = e;
                    l && l(t, ro(n, this.history)), this.removeListeners = t$(tz(this.contextWindow, "pointermove", this.handlePointerMove), tz(this.contextWindow, "pointerup", this.handlePointerUp), tz(this.contextWindow, "pointercancel", this.handlePointerUp))
                }
                updateHandlers(t) {
                    this.handlers = t
                }
                end() {
                    this.removeListeners && this.removeListeners(), (0, tL.Pn)(this.updatePoint)
                }
            }

            function rs(t, e) {
                return e ? {
                    point: e(t.point)
                } : t
            }

            function rn(t, e) {
                return {
                    x: t.x - e.x,
                    y: t.y - e.y
                }
            }

            function ro({
                point: t
            }, e) {
                return {
                    point: t,
                    delta: rn(t, ra(e)),
                    offset: rn(t, e[0]),
                    velocity: function(t, e) {
                        if (t.length < 2) return {
                            x: 0,
                            y: 0
                        };
                        let i = t.length - 1,
                            r = null,
                            s = ra(t);
                        for (; i >= 0 && (r = t[i], !(s.timestamp - r.timestamp > ee(.1)));) i--;
                        if (!r) return {
                            x: 0,
                            y: 0
                        };
                        let n = ei(s.timestamp - r.timestamp);
                        if (0 === n) return {
                            x: 0,
                            y: 0
                        };
                        let o = {
                            x: (s.x - r.x) / n,
                            y: (s.y - r.y) / n
                        };
                        return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o
                    }(e, 0)
                }
            }

            function ra(t) {
                return t[t.length - 1]
            }

            function rl(t) {
                return t.max - t.min
            }

            function ru(t, e = 0, i = .01) {
                return Math.abs(t - e) <= i
            }

            function rh(t, e, i, r = .5) {
                t.origin = r, t.originPoint = iT(e.min, e.max, t.origin), t.scale = rl(i) / rl(e), (ru(t.scale, 1, 1e-4) || isNaN(t.scale)) && (t.scale = 1), t.translate = iT(i.min, i.max, t.origin) - t.originPoint, (ru(t.translate) || isNaN(t.translate)) && (t.translate = 0)
            }

            function rd(t, e, i, r) {
                rh(t.x, e.x, i.x, r ? r.originX : void 0), rh(t.y, e.y, i.y, r ? r.originY : void 0)
            }

            function rc(t, e, i) {
                t.min = i.min + e.min, t.max = t.min + rl(e)
            }

            function rp(t, e, i) {
                t.min = e.min - i.min, t.max = t.min + rl(e)
            }

            function rm(t, e, i) {
                rp(t.x, e.x, i.x), rp(t.y, e.y, i.y)
            }

            function rf(t, e, i) {
                return {
                    min: void 0 !== e ? t.min + e : void 0,
                    max: void 0 !== i ? t.max + i - (t.max - t.min) : void 0
                }
            }

            function rv(t, e) {
                let i = e.min - t.min,
                    r = e.max - t.max;
                return e.max - e.min < t.max - t.min && ([i, r] = [r, i]), {
                    min: i,
                    max: r
                }
            }

            function rg(t, e, i) {
                return {
                    min: ry(t, e),
                    max: ry(t, i)
                }
            }

            function ry(t, e) {
                return "number" == typeof t ? t : t[e] || 0
            }
            let rx = () => ({
                    translate: 0,
                    scale: 1,
                    origin: 0,
                    originPoint: 0
                }),
                rP = () => ({
                    x: rx(),
                    y: rx()
                }),
                rb = () => ({
                    min: 0,
                    max: 0
                }),
                rw = () => ({
                    x: rb(),
                    y: rb()
                });

            function rT(t) {
                return [t("x"), t("y")]
            }

            function rS({
                top: t,
                left: e,
                right: i,
                bottom: r
            }) {
                return {
                    x: {
                        min: e,
                        max: i
                    },
                    y: {
                        min: t,
                        max: r
                    }
                }
            }

            function rA(t) {
                return void 0 === t || 1 === t
            }

            function rE({
                scale: t,
                scaleX: e,
                scaleY: i
            }) {
                return !rA(t) || !rA(e) || !rA(i)
            }

            function rC(t) {
                return rE(t) || rV(t) || t.z || t.rotate || t.rotateX || t.rotateY
            }

            function rV(t) {
                var e, i;
                return (e = t.x) && "0%" !== e || (i = t.y) && "0%" !== i
            }

            function rM(t, e, i, r, s) {
                return void 0 !== s && (t = r + s * (t - r)), r + i * (t - r) + e
            }

            function rR(t, e = 0, i = 1, r, s) {
                t.min = rM(t.min, e, i, r, s), t.max = rM(t.max, e, i, r, s)
            }

            function rD(t, {
                x: e,
                y: i
            }) {
                rR(t.x, e.translate, e.scale, e.originPoint), rR(t.y, i.translate, i.scale, i.originPoint)
            }

            function rk(t) {
                return Number.isInteger(t) ? t : t > 1.0000000000001 || t < .999999999999 ? t : 1
            }

            function rj(t, e) {
                t.min = t.min + e, t.max = t.max + e
            }

            function rL(t, e, [i, r, s]) {
                let n = void 0 !== e[s] ? e[s] : .5,
                    o = iT(t.min, t.max, n);
                rR(t, e[i], e[r], o, e.scale)
            }
            let rF = ["x", "scaleX", "originX"],
                rB = ["y", "scaleY", "originY"];

            function rO(t, e) {
                rL(t.x, e, rF), rL(t.y, e, rB)
            }

            function rI(t, e) {
                return rS(function(t, e) {
                    if (!e) return t;
                    let i = e({
                            x: t.left,
                            y: t.top
                        }),
                        r = e({
                            x: t.right,
                            y: t.bottom
                        });
                    return {
                        top: i.y,
                        left: i.x,
                        bottom: r.y,
                        right: r.x
                    }
                }(t.getBoundingClientRect(), e))
            }
            let rU = ({
                    current: t
                }) => t ? t.ownerDocument.defaultView : null,
                rW = new WeakMap;
            class rz {
                constructor(t) {
                    this.openGlobalLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
                        x: 0,
                        y: 0
                    }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = rw(), this.visualElement = t
                }
                start(t, {
                    snapToCursor: e = !1
                } = {}) {
                    let {
                        presenceContext: i
                    } = this.visualElement;
                    if (i && !1 === i.isPresent) return;
                    let {
                        dragSnapToOrigin: r
                    } = this.getProps();
                    this.panSession = new rr(t, {
                        onSessionStart: t => {
                            let {
                                dragSnapToOrigin: i
                            } = this.getProps();
                            i ? this.pauseAnimation() : this.stopAnimation(), e && this.snapToCursor(tU(t, "page").point)
                        },
                        onStart: (t, e) => {
                            let {
                                drag: i,
                                dragPropagation: r,
                                onDragStart: s
                            } = this.getProps();
                            if (i && !r && (this.openGlobalLock && this.openGlobalLock(), this.openGlobalLock = tY(i), !this.openGlobalLock)) return;
                            this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), rT(t => {
                                let e = this.getAxisMotionValue(t).get() || 0;
                                if (tr.test(e)) {
                                    let {
                                        projection: i
                                    } = this.visualElement;
                                    if (i && i.layout) {
                                        let r = i.layout.layoutBox[t];
                                        if (r) {
                                            let t = rl(r);
                                            e = parseFloat(e) / 100 * t
                                        }
                                    }
                                }
                                this.originPoint[t] = e
                            }), s && s(t, e);
                            let {
                                animationState: n
                            } = this.visualElement;
                            n && n.setActive("whileDrag", !0)
                        },
                        onMove: (t, e) => {
                            let {
                                dragPropagation: i,
                                dragDirectionLock: r,
                                onDirectionLock: s,
                                onDrag: n
                            } = this.getProps();
                            if (!i && !this.openGlobalLock) return;
                            let {
                                offset: o
                            } = e;
                            if (r && null === this.currentDirection) {
                                this.currentDirection = function(t, e = 10) {
                                    let i = null;
                                    return Math.abs(t.y) > e ? i = "y" : Math.abs(t.x) > e && (i = "x"), i
                                }(o), null !== this.currentDirection && s && s(this.currentDirection);
                                return
                            }
                            this.updateAxis("x", e.point, o), this.updateAxis("y", e.point, o), this.visualElement.render(), n && n(t, e)
                        },
                        onSessionEnd: (t, e) => this.stop(t, e),
                        resumeAnimation: () => rT(t => {
                            var e;
                            return "paused" === this.getAnimationState(t) && (null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.play())
                        })
                    }, {
                        transformPagePoint: this.visualElement.getTransformPagePoint(),
                        dragSnapToOrigin: r,
                        contextWindow: rU(this.visualElement)
                    })
                }
                stop(t, e) {
                    let i = this.isDragging;
                    if (this.cancel(), !i) return;
                    let {
                        velocity: r
                    } = e;
                    this.startAnimation(r);
                    let {
                        onDragEnd: s
                    } = this.getProps();
                    s && s(t, e)
                }
                cancel() {
                    this.isDragging = !1;
                    let {
                        projection: t,
                        animationState: e
                    } = this.visualElement;
                    t && (t.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
                    let {
                        dragPropagation: i
                    } = this.getProps();
                    !i && this.openGlobalLock && (this.openGlobalLock(), this.openGlobalLock = null), e && e.setActive("whileDrag", !1)
                }
                updateAxis(t, e, i) {
                    let {
                        drag: r
                    } = this.getProps();
                    if (!i || !rN(t, r, this.currentDirection)) return;
                    let s = this.getAxisMotionValue(t),
                        n = this.originPoint[t] + i[t];
                    this.constraints && this.constraints[t] && (n = function(t, {
                        min: e,
                        max: i
                    }, r) {
                        return void 0 !== e && t < e ? t = r ? iT(e, t, r.min) : Math.max(t, e) : void 0 !== i && t > i && (t = r ? iT(i, t, r.max) : Math.min(t, i)), t
                    }(n, this.constraints[t], this.elastic[t])), s.set(n)
                }
                resolveConstraints() {
                    var t;
                    let {
                        dragConstraints: e,
                        dragElastic: i
                    } = this.getProps(), r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : null === (t = this.visualElement.projection) || void 0 === t ? void 0 : t.layout, s = this.constraints;
                    e && g(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && r ? this.constraints = function(t, {
                        top: e,
                        left: i,
                        bottom: r,
                        right: s
                    }) {
                        return {
                            x: rf(t.x, i, s),
                            y: rf(t.y, e, r)
                        }
                    }(r.layoutBox, e) : this.constraints = !1, this.elastic = function(t = .35) {
                        return !1 === t ? t = 0 : !0 === t && (t = .35), {
                            x: rg(t, "left", "right"),
                            y: rg(t, "top", "bottom")
                        }
                    }(i), s !== this.constraints && r && this.constraints && !this.hasMutatedConstraints && rT(t => {
                        this.getAxisMotionValue(t) && (this.constraints[t] = function(t, e) {
                            let i = {};
                            return void 0 !== e.min && (i.min = e.min - t.min), void 0 !== e.max && (i.max = e.max - t.min), i
                        }(r.layoutBox[t], this.constraints[t]))
                    })
                }
                resolveRefConstraints() {
                    var t;
                    let {
                        dragConstraints: e,
                        onMeasureDragConstraints: i
                    } = this.getProps();
                    if (!e || !g(e)) return !1;
                    let r = e.current;
                    (0, ev.k)(null !== r, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");
                    let {
                        projection: s
                    } = this.visualElement;
                    if (!s || !s.layout) return !1;
                    let n = function(t, e, i) {
                            let r = rI(t, i),
                                {
                                    scroll: s
                                } = e;
                            return s && (rj(r.x, s.offset.x), rj(r.y, s.offset.y)), r
                        }(r, s.root, this.visualElement.getTransformPagePoint()),
                        o = {
                            x: rv((t = s.layout.layoutBox).x, n.x),
                            y: rv(t.y, n.y)
                        };
                    if (i) {
                        let t = i(function({
                            x: t,
                            y: e
                        }) {
                            return {
                                top: e.min,
                                right: t.max,
                                bottom: e.max,
                                left: t.min
                            }
                        }(o));
                        this.hasMutatedConstraints = !!t, t && (o = rS(t))
                    }
                    return o
                }
                startAnimation(t) {
                    let {
                        drag: e,
                        dragMomentum: i,
                        dragElastic: r,
                        dragTransition: s,
                        dragSnapToOrigin: n,
                        onDragTransitionEnd: o
                    } = this.getProps(), a = this.constraints || {};
                    return Promise.all(rT(o => {
                        if (!rN(o, e, this.currentDirection)) return;
                        let l = a && a[o] || {};
                        n && (l = {
                            min: 0,
                            max: 0
                        });
                        let u = {
                            type: "inertia",
                            velocity: i ? t[o] : 0,
                            bounceStiffness: r ? 200 : 1e6,
                            bounceDamping: r ? 40 : 1e7,
                            timeConstant: 750,
                            restDelta: 1,
                            restSpeed: 10,
                            ...s,
                            ...l
                        };
                        return this.startAxisValueAnimation(o, u)
                    })).then(o)
                }
                startAxisValueAnimation(t, e) {
                    let i = this.getAxisMotionValue(t);
                    return i.start(iG(t, i, 0, e, this.visualElement))
                }
                stopAnimation() {
                    rT(t => this.getAxisMotionValue(t).stop())
                }
                pauseAnimation() {
                    rT(t => {
                        var e;
                        return null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.pause()
                    })
                }
                getAnimationState(t) {
                    var e;
                    return null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.state
                }
                getAxisMotionValue(t) {
                    let e = "_drag" + t.toUpperCase(),
                        i = this.visualElement.getProps();
                    return i[e] || this.visualElement.getValue(t, (i.initial ? i.initial[t] : void 0) || 0)
                }
                snapToCursor(t) {
                    rT(e => {
                        let {
                            drag: i
                        } = this.getProps();
                        if (!rN(e, i, this.currentDirection)) return;
                        let {
                            projection: r
                        } = this.visualElement, s = this.getAxisMotionValue(e);
                        if (r && r.layout) {
                            let {
                                min: i,
                                max: n
                            } = r.layout.layoutBox[e];
                            s.set(t[e] - iT(i, n, .5))
                        }
                    })
                }
                scalePositionWithinConstraints() {
                    if (!this.visualElement.current) return;
                    let {
                        drag: t,
                        dragConstraints: e
                    } = this.getProps(), {
                        projection: i
                    } = this.visualElement;
                    if (!g(e) || !i || !this.constraints) return;
                    this.stopAnimation();
                    let r = {
                        x: 0,
                        y: 0
                    };
                    rT(t => {
                        let e = this.getAxisMotionValue(t);
                        if (e) {
                            let i = e.get();
                            r[t] = function(t, e) {
                                let i = .5,
                                    r = rl(t),
                                    s = rl(e);
                                return s > r ? i = iw(e.min, e.max - r, t.min) : r > s && (i = iw(t.min, t.max - s, e.min)), Z(0, 1, i)
                            }({
                                min: i,
                                max: i
                            }, this.constraints[t])
                        }
                    });
                    let {
                        transformTemplate: s
                    } = this.visualElement.getProps();
                    this.visualElement.current.style.transform = s ? s({}, "") : "none", i.root && i.root.updateScroll(), i.updateLayout(), this.resolveConstraints(), rT(e => {
                        if (!rN(e, t, null)) return;
                        let i = this.getAxisMotionValue(e),
                            {
                                min: s,
                                max: n
                            } = this.constraints[e];
                        i.set(iT(s, n, r[e]))
                    })
                }
                addListeners() {
                    if (!this.visualElement.current) return;
                    rW.set(this.visualElement, this);
                    let t = tz(this.visualElement.current, "pointerdown", t => {
                            let {
                                drag: e,
                                dragListener: i = !0
                            } = this.getProps();
                            e && i && this.start(t)
                        }),
                        e = () => {
                            let {
                                dragConstraints: t
                            } = this.getProps();
                            g(t) && (this.constraints = this.resolveRefConstraints())
                        },
                        {
                            projection: i
                        } = this.visualElement,
                        r = i.addEventListener("measure", e);
                    i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), e();
                    let s = tO(window, "resize", () => this.scalePositionWithinConstraints()),
                        n = i.addEventListener("didUpdate", ({
                            delta: t,
                            hasLayoutChanged: e
                        }) => {
                            this.isDragging && e && (rT(e => {
                                let i = this.getAxisMotionValue(e);
                                i && (this.originPoint[e] += t[e].translate, i.set(i.get() + t[e].translate))
                            }), this.visualElement.render())
                        });
                    return () => {
                        s(), t(), r(), n && n()
                    }
                }
                getProps() {
                    let t = this.visualElement.getProps(),
                        {
                            drag: e = !1,
                            dragDirectionLock: i = !1,
                            dragPropagation: r = !1,
                            dragConstraints: s = !1,
                            dragElastic: n = .35,
                            dragMomentum: o = !0
                        } = t;
                    return { ...t,
                        drag: e,
                        dragDirectionLock: i,
                        dragPropagation: r,
                        dragConstraints: s,
                        dragElastic: n,
                        dragMomentum: o
                    }
                }
            }

            function rN(t, e, i) {
                return (!0 === e || e === t) && (null === i || i === t)
            }
            class r$ extends tK {
                constructor(t) {
                    super(t), this.removeGroupControls = t0.Z, this.removeListeners = t0.Z, this.controls = new rz(t)
                }
                mount() {
                    let {
                        dragControls: t
                    } = this.node.getProps();
                    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || t0.Z
                }
                unmount() {
                    this.removeGroupControls(), this.removeListeners()
                }
            }
            let r_ = t => (e, i) => {
                t && t(e, i)
            };
            class rH extends tK {
                constructor() {
                    super(...arguments), this.removePointerDownListener = t0.Z
                }
                onPointerDown(t) {
                    this.session = new rr(t, this.createPanHandlers(), {
                        transformPagePoint: this.node.getTransformPagePoint(),
                        contextWindow: rU(this.node)
                    })
                }
                createPanHandlers() {
                    let {
                        onPanSessionStart: t,
                        onPanStart: e,
                        onPan: i,
                        onPanEnd: r
                    } = this.node.getProps();
                    return {
                        onSessionStart: r_(t),
                        onStart: r_(e),
                        onMove: i,
                        onEnd: (t, e) => {
                            delete this.session, r && r(t, e)
                        }
                    }
                }
                mount() {
                    this.removePointerDownListener = tz(this.node.current, "pointerdown", t => this.onPointerDown(t))
                }
                update() {
                    this.session && this.session.updateHandlers(this.createPanHandlers())
                }
                unmount() {
                    this.removePointerDownListener(), this.session && this.session.end()
                }
            }
            let rZ = {
                hasAnimatedSinceResize: !0,
                hasEverUpdated: !1
            };

            function rY(t, e) {
                return e.max === e.min ? 0 : t / (e.max - e.min) * 100
            }
            let rG = {
                correct: (t, e) => {
                    if (!e.target) return t;
                    if ("string" == typeof t) {
                        if (!ts.test(t)) return t;
                        t = parseFloat(t)
                    }
                    let i = rY(t, e.target.x),
                        r = rY(t, e.target.y);
                    return `${i}% ${r}%`
                }
            };
            class rK extends a.Component {
                componentDidMount() {
                    let {
                        visualElement: t,
                        layoutGroup: e,
                        switchLayoutGroup: i,
                        layoutId: r
                    } = this.props, {
                        projection: s
                    } = t;
                    Object.assign(j, rX), s && (e.group && e.group.add(s), i && i.register && r && i.register(s), s.root.didUpdate(), s.addEventListener("animationComplete", () => {
                        this.safeToRemove()
                    }), s.setOptions({ ...s.options,
                        onExitComplete: () => this.safeToRemove()
                    })), rZ.hasEverUpdated = !0
                }
                getSnapshotBeforeUpdate(t) {
                    let {
                        layoutDependency: e,
                        visualElement: i,
                        drag: r,
                        isPresent: s
                    } = this.props, n = i.projection;
                    return n && (n.isPresent = s, r || t.layoutDependency !== e || void 0 === e ? n.willUpdate() : this.safeToRemove(), t.isPresent === s || (s ? n.promote() : n.relegate() || tL.Wi.postRender(() => {
                        let t = n.getStack();
                        t && t.members.length || this.safeToRemove()
                    }))), null
                }
                componentDidUpdate() {
                    let {
                        projection: t
                    } = this.props.visualElement;
                    t && (t.root.didUpdate(), f.postRender(() => {
                        !t.currentAnimation && t.isLead() && this.safeToRemove()
                    }))
                }
                componentWillUnmount() {
                    let {
                        visualElement: t,
                        layoutGroup: e,
                        switchLayoutGroup: i
                    } = this.props, {
                        projection: r
                    } = t;
                    r && (r.scheduleCheckAfterUnmount(), e && e.group && e.group.remove(r), i && i.deregister && i.deregister(r))
                }
                safeToRemove() {
                    let {
                        safeToRemove: t
                    } = this.props;
                    t && t()
                }
                render() {
                    return null
                }
            }

            function rq(t) {
                let [e, i] = function() {
                    let t = (0, a.useContext)(h.O);
                    if (null === t) return [!0, null];
                    let {
                        isPresent: e,
                        onExitComplete: i,
                        register: r
                    } = t, s = (0, a.useId)();
                    return (0, a.useEffect)(() => r(s), []), !e && i ? [!1, () => i && i(s)] : [!0]
                }(), r = (0, a.useContext)(V.p);
                return a.createElement(rK, { ...t,
                    layoutGroup: r,
                    switchLayoutGroup: (0, a.useContext)(M),
                    isPresent: e,
                    safeToRemove: i
                })
            }
            let rX = {
                    borderRadius: { ...rG,
                        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
                    },
                    borderTopLeftRadius: rG,
                    borderTopRightRadius: rG,
                    borderBottomLeftRadius: rG,
                    borderBottomRightRadius: rG,
                    boxShadow: {
                        correct: (t, {
                            treeScale: e,
                            projectionDelta: i
                        }) => {
                            let r = eq.parse(t);
                            if (r.length > 5) return t;
                            let s = eq.createTransformer(t),
                                n = "number" != typeof r[0] ? 1 : 0,
                                o = i.x.scale * e.x,
                                a = i.y.scale * e.y;
                            r[0 + n] /= o, r[1 + n] /= a;
                            let l = iT(o, a, .5);
                            return "number" == typeof r[2 + n] && (r[2 + n] /= l), "number" == typeof r[3 + n] && (r[3 + n] /= l), s(r)
                        }
                    }
                },
                rJ = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
                rQ = rJ.length,
                r0 = t => "string" == typeof t ? parseFloat(t) : t,
                r1 = t => "number" == typeof t || ts.test(t);

            function r2(t, e) {
                return void 0 !== t[e] ? t[e] : t.borderRadius
            }
            let r5 = r6(0, .5, im),
                r3 = r6(.5, .95, t0.Z);

            function r6(t, e, i) {
                return r => r < t ? 0 : r > e ? 1 : i(iw(t, e, r))
            }

            function r4(t, e) {
                t.min = e.min, t.max = e.max
            }

            function r8(t, e) {
                r4(t.x, e.x), r4(t.y, e.y)
            }

            function r9(t, e, i, r, s) {
                return t -= e, t = r + 1 / i * (t - r), void 0 !== s && (t = r + 1 / s * (t - r)), t
            }

            function r7(t, e, [i, r, s], n, o) {
                ! function(t, e = 0, i = 1, r = .5, s, n = t, o = t) {
                    if (tr.test(e) && (e = parseFloat(e), e = iT(o.min, o.max, e / 100) - o.min), "number" != typeof e) return;
                    let a = iT(n.min, n.max, r);
                    t === n && (a -= e), t.min = r9(t.min, e, i, a, s), t.max = r9(t.max, e, i, a, s)
                }(t, e[i], e[r], e[s], e.scale, n, o)
            }
            let st = ["x", "scaleX", "originX"],
                se = ["y", "scaleY", "originY"];

            function si(t, e, i, r) {
                r7(t.x, e, st, i ? i.x : void 0, r ? r.x : void 0), r7(t.y, e, se, i ? i.y : void 0, r ? r.y : void 0)
            }

            function sr(t) {
                return 0 === t.translate && 1 === t.scale
            }

            function ss(t) {
                return sr(t.x) && sr(t.y)
            }

            function sn(t, e) {
                return Math.round(t.x.min) === Math.round(e.x.min) && Math.round(t.x.max) === Math.round(e.x.max) && Math.round(t.y.min) === Math.round(e.y.min) && Math.round(t.y.max) === Math.round(e.y.max)
            }

            function so(t) {
                return rl(t.x) / rl(t.y)
            }
            class sa {
                constructor() {
                    this.members = []
                }
                add(t) {
                    iq(this.members, t), t.scheduleRender()
                }
                remove(t) {
                    if (iX(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
                        let t = this.members[this.members.length - 1];
                        t && this.promote(t)
                    }
                }
                relegate(t) {
                    let e;
                    let i = this.members.findIndex(e => t === e);
                    if (0 === i) return !1;
                    for (let t = i; t >= 0; t--) {
                        let i = this.members[t];
                        if (!1 !== i.isPresent) {
                            e = i;
                            break
                        }
                    }
                    return !!e && (this.promote(e), !0)
                }
                promote(t, e) {
                    let i = this.lead;
                    if (t !== i && (this.prevLead = i, this.lead = t, t.show(), i)) {
                        i.instance && i.scheduleRender(), t.scheduleRender(), t.resumeFrom = i, e && (t.resumeFrom.preserveOpacity = !0), i.snapshot && (t.snapshot = i.snapshot, t.snapshot.latestValues = i.animationValues || i.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
                        let {
                            crossfade: r
                        } = t.options;
                        !1 === r && i.hide()
                    }
                }
                exitAnimationComplete() {
                    this.members.forEach(t => {
                        let {
                            options: e,
                            resumingFrom: i
                        } = t;
                        e.onExitComplete && e.onExitComplete(), i && i.options.onExitComplete && i.options.onExitComplete()
                    })
                }
                scheduleRender() {
                    this.members.forEach(t => {
                        t.instance && t.scheduleRender(!1)
                    })
                }
                removeLeadSnapshot() {
                    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
                }
            }

            function sl(t, e, i) {
                let r = "",
                    s = t.x.translate / e.x,
                    n = t.y.translate / e.y;
                if ((s || n) && (r = `translate3d(${s}px, ${n}px, 0) `), (1 !== e.x || 1 !== e.y) && (r += `scale(${1/e.x}, ${1/e.y}) `), i) {
                    let {
                        rotate: t,
                        rotateX: e,
                        rotateY: s
                    } = i;
                    t && (r += `rotate(${t}deg) `), e && (r += `rotateX(${e}deg) `), s && (r += `rotateY(${s}deg) `)
                }
                let o = t.x.scale * e.x,
                    a = t.y.scale * e.y;
                return (1 !== o || 1 !== a) && (r += `scale(${o}, ${a})`), r || "none"
            }
            let su = (t, e) => t.depth - e.depth;
            class sh {
                constructor() {
                    this.children = [], this.isDirty = !1
                }
                add(t) {
                    iq(this.children, t), this.isDirty = !0
                }
                remove(t) {
                    iX(this.children, t), this.isDirty = !0
                }
                forEach(t) {
                    this.isDirty && this.children.sort(su), this.isDirty = !1, this.children.forEach(t)
                }
            }
            let sd = ["", "X", "Y", "Z"],
                sc = {
                    visibility: "hidden"
                },
                sp = 0,
                sm = {
                    type: "projectionFrame",
                    totalNodes: 0,
                    resolvedTargetDeltas: 0,
                    recalculatedProjection: 0
                };

            function sf({
                attachResizeListener: t,
                defaultParent: e,
                measureScroll: i,
                checkIsScrollRoot: r,
                resetTransform: s
            }) {
                return class {
                    constructor(t = {}, i = null == e ? void 0 : e()) {
                        this.id = sp++, this.animationId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.treeScale = {
                            x: 1,
                            y: 1
                        }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.updateScheduled = !1, this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                            this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
                        }, this.updateProjection = () => {
                            this.projectionUpdateScheduled = !1, sm.totalNodes = sm.resolvedTargetDeltas = sm.recalculatedProjection = 0, this.nodes.forEach(sy), this.nodes.forEach(sA), this.nodes.forEach(sE), this.nodes.forEach(sx), window.MotionDebug && window.MotionDebug.record(sm)
                        }, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = t, this.root = i ? i.root || i : this, this.path = i ? [...i.path, i] : [], this.parent = i, this.depth = i ? i.depth + 1 : 0;
                        for (let t = 0; t < this.path.length; t++) this.path[t].shouldResetTransform = !0;
                        this.root === this && (this.nodes = new sh)
                    }
                    addEventListener(t, e) {
                        return this.eventHandlers.has(t) || this.eventHandlers.set(t, new iJ), this.eventHandlers.get(t).add(e)
                    }
                    notifyListeners(t, ...e) {
                        let i = this.eventHandlers.get(t);
                        i && i.notify(...e)
                    }
                    hasListeners(t) {
                        return this.eventHandlers.has(t)
                    }
                    mount(e, i = this.root.hasTreeAnimated) {
                        if (this.instance) return;
                        this.isSVG = e instanceof SVGElement && "svg" !== e.tagName, this.instance = e;
                        let {
                            layoutId: r,
                            layout: s,
                            visualElement: n
                        } = this.options;
                        if (n && !n.current && n.mount(e), this.root.nodes.add(this), this.parent && this.parent.children.add(this), i && (s || r) && (this.isLayoutDirty = !0), t) {
                            let i;
                            let r = () => this.root.updateBlockedByResize = !1;
                            t(e, () => {
                                this.root.updateBlockedByResize = !0, i && i(), i = function(t, e) {
                                    let i = em.now(),
                                        r = ({
                                            timestamp: e
                                        }) => {
                                            let s = e - i;
                                            s >= 250 && ((0, tL.Pn)(r), t(s - 250))
                                        };
                                    return tL.Wi.read(r, !0), () => (0, tL.Pn)(r)
                                }(r, 0), rZ.hasAnimatedSinceResize && (rZ.hasAnimatedSinceResize = !1, this.nodes.forEach(sS))
                            })
                        }
                        r && this.root.registerSharedNode(r, this), !1 !== this.options.animate && n && (r || s) && this.addEventListener("didUpdate", ({
                            delta: t,
                            hasLayoutChanged: e,
                            hasRelativeTargetChanged: i,
                            layout: r
                        }) => {
                            if (this.isTreeAnimationBlocked()) {
                                this.target = void 0, this.relativeTarget = void 0;
                                return
                            }
                            let s = this.options.transition || n.getDefaultTransition() || sk,
                                {
                                    onLayoutAnimationStart: o,
                                    onLayoutAnimationComplete: a
                                } = n.getProps(),
                                l = !this.targetLayout || !sn(this.targetLayout, r) || i,
                                u = !e && i;
                            if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || u || e && (l || !this.currentAnimation)) {
                                this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0), this.setAnimationOrigin(t, u);
                                let e = { ...el(s, "layout"),
                                    onPlay: o,
                                    onComplete: a
                                };
                                (n.shouldReduceMotion || this.options.layoutRoot) && (e.delay = 0, e.type = !1), this.startAnimation(e)
                            } else e || sS(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                            this.targetLayout = r
                        })
                    }
                    unmount() {
                        this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
                        let t = this.getStack();
                        t && t.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, (0, tL.Pn)(this.updateProjection)
                    }
                    blockUpdate() {
                        this.updateManuallyBlocked = !0
                    }
                    unblockUpdate() {
                        this.updateManuallyBlocked = !1
                    }
                    isUpdateBlocked() {
                        return this.updateManuallyBlocked || this.updateBlockedByResize
                    }
                    isTreeAnimationBlocked() {
                        return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
                    }
                    startUpdate() {
                        !this.isUpdateBlocked() && (this.isUpdating = !0, this.nodes && this.nodes.forEach(sC), this.animationId++)
                    }
                    getTransformTemplate() {
                        let {
                            visualElement: t
                        } = this.options;
                        return t && t.getProps().transformTemplate
                    }
                    willUpdate(t = !0) {
                        if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                            this.options.onExitComplete && this.options.onExitComplete();
                            return
                        }
                        if (this.root.isUpdating || this.root.startUpdate(), this.isLayoutDirty) return;
                        this.isLayoutDirty = !0;
                        for (let t = 0; t < this.path.length; t++) {
                            let e = this.path[t];
                            e.shouldResetTransform = !0, e.updateScroll("snapshot"), e.options.layoutRoot && e.willUpdate(!1)
                        }
                        let {
                            layoutId: e,
                            layout: i
                        } = this.options;
                        if (void 0 === e && !i) return;
                        let r = this.getTransformTemplate();
                        this.prevTransformTemplateValue = r ? r(this.latestValues, "") : void 0, this.updateSnapshot(), t && this.notifyListeners("willUpdate")
                    }
                    update() {
                        if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                            this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(sb);
                            return
                        }
                        this.isUpdating || this.nodes.forEach(sw), this.isUpdating = !1, window.HandoffCancelAllAnimations && window.HandoffCancelAllAnimations(), this.nodes.forEach(sT), this.nodes.forEach(sv), this.nodes.forEach(sg), this.clearAllSnapshots();
                        let t = em.now();
                        tL.frameData.delta = Z(0, 1e3 / 60, t - tL.frameData.timestamp), tL.frameData.timestamp = t, tL.frameData.isProcessing = !0, tL.S6.update.process(tL.frameData), tL.S6.preRender.process(tL.frameData), tL.S6.render.process(tL.frameData), tL.frameData.isProcessing = !1
                    }
                    didUpdate() {
                        this.updateScheduled || (this.updateScheduled = !0, f.read(() => this.update()))
                    }
                    clearAllSnapshots() {
                        this.nodes.forEach(sP), this.sharedNodes.forEach(sV)
                    }
                    scheduleUpdateProjection() {
                        this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, tL.Wi.preRender(this.updateProjection, !1, !0))
                    }
                    scheduleCheckAfterUnmount() {
                        tL.Wi.postRender(() => {
                            this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
                        })
                    }
                    updateSnapshot() {
                        !this.snapshot && this.instance && (this.snapshot = this.measure())
                    }
                    updateLayout() {
                        if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
                        if (this.resumeFrom && !this.resumeFrom.instance)
                            for (let t = 0; t < this.path.length; t++) this.path[t].updateScroll();
                        let t = this.layout;
                        this.layout = this.measure(!1), this.layoutCorrected = rw(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
                        let {
                            visualElement: e
                        } = this.options;
                        e && e.notify("LayoutMeasure", this.layout.layoutBox, t ? t.layoutBox : void 0)
                    }
                    updateScroll(t = "measure") {
                        let e = !!(this.options.layoutScroll && this.instance);
                        this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === t && (e = !1), e && (this.scroll = {
                            animationId: this.root.animationId,
                            phase: t,
                            isRoot: r(this.instance),
                            offset: i(this.instance)
                        })
                    }
                    resetTransform() {
                        if (!s) return;
                        let t = this.isLayoutDirty || this.shouldResetTransform,
                            e = this.projectionDelta && !ss(this.projectionDelta),
                            i = this.getTransformTemplate(),
                            r = i ? i(this.latestValues, "") : void 0,
                            n = r !== this.prevTransformTemplateValue;
                        t && (e || rC(this.latestValues) || n) && (s(this.instance, r), this.shouldResetTransform = !1, this.scheduleRender())
                    }
                    measure(t = !0) {
                        var e;
                        let i = this.measurePageBox(),
                            r = this.removeElementScroll(i);
                        return t && (r = this.removeTransform(r)), sF((e = r).x), sF(e.y), {
                            animationId: this.root.animationId,
                            measuredBox: i,
                            layoutBox: r,
                            latestValues: {},
                            source: this.id
                        }
                    }
                    measurePageBox() {
                        let {
                            visualElement: t
                        } = this.options;
                        if (!t) return rw();
                        let e = t.measureViewportBox(),
                            {
                                scroll: i
                            } = this.root;
                        return i && (rj(e.x, i.offset.x), rj(e.y, i.offset.y)), e
                    }
                    removeElementScroll(t) {
                        let e = rw();
                        r8(e, t);
                        for (let i = 0; i < this.path.length; i++) {
                            let r = this.path[i],
                                {
                                    scroll: s,
                                    options: n
                                } = r;
                            if (r !== this.root && s && n.layoutScroll) {
                                if (s.isRoot) {
                                    r8(e, t);
                                    let {
                                        scroll: i
                                    } = this.root;
                                    i && (rj(e.x, -i.offset.x), rj(e.y, -i.offset.y))
                                }
                                rj(e.x, s.offset.x), rj(e.y, s.offset.y)
                            }
                        }
                        return e
                    }
                    applyTransform(t, e = !1) {
                        let i = rw();
                        r8(i, t);
                        for (let t = 0; t < this.path.length; t++) {
                            let r = this.path[t];
                            !e && r.options.layoutScroll && r.scroll && r !== r.root && rO(i, {
                                x: -r.scroll.offset.x,
                                y: -r.scroll.offset.y
                            }), rC(r.latestValues) && rO(i, r.latestValues)
                        }
                        return rC(this.latestValues) && rO(i, this.latestValues), i
                    }
                    removeTransform(t) {
                        let e = rw();
                        r8(e, t);
                        for (let t = 0; t < this.path.length; t++) {
                            let i = this.path[t];
                            if (!i.instance || !rC(i.latestValues)) continue;
                            rE(i.latestValues) && i.updateSnapshot();
                            let r = rw();
                            r8(r, i.measurePageBox()), si(e, i.latestValues, i.snapshot ? i.snapshot.layoutBox : void 0, r)
                        }
                        return rC(this.latestValues) && si(e, this.latestValues), e
                    }
                    setTargetDelta(t) {
                        this.targetDelta = t, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
                    }
                    setOptions(t) {
                        this.options = { ...this.options,
                            ...t,
                            crossfade: void 0 === t.crossfade || t.crossfade
                        }
                    }
                    clearMeasurements() {
                        this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
                    }
                    forceRelativeParentToResolveTarget() {
                        this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== tL.frameData.timestamp && this.relativeParent.resolveTargetDelta(!0)
                    }
                    resolveTargetDelta(t = !1) {
                        var e, i, r, s;
                        let n = this.getLead();
                        this.isProjectionDirty || (this.isProjectionDirty = n.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = n.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = n.isSharedProjectionDirty);
                        let o = !!this.resumingFrom || this !== n;
                        if (!(t || o && this.isSharedProjectionDirty || this.isProjectionDirty || (null === (e = this.parent) || void 0 === e ? void 0 : e.isProjectionDirty) || this.attemptToResolveRelativeTarget)) return;
                        let {
                            layout: a,
                            layoutId: l
                        } = this.options;
                        if (this.layout && (a || l)) {
                            if (this.resolvedRelativeTargetAt = tL.frameData.timestamp, !this.targetDelta && !this.relativeTarget) {
                                let t = this.getClosestProjectingParent();
                                t && t.layout && 1 !== this.animationProgress ? (this.relativeParent = t, this.forceRelativeParentToResolveTarget(), this.relativeTarget = rw(), this.relativeTargetOrigin = rw(), rm(this.relativeTargetOrigin, this.layout.layoutBox, t.layout.layoutBox), r8(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                            }
                            if (this.relativeTarget || this.targetDelta) {
                                if ((this.target || (this.target = rw(), this.targetWithTransforms = rw()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) ? (this.forceRelativeParentToResolveTarget(), i = this.target, r = this.relativeTarget, s = this.relativeParent.target, rc(i.x, r.x, s.x), rc(i.y, r.y, s.y)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : r8(this.target, this.layout.layoutBox), rD(this.target, this.targetDelta)) : r8(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget) {
                                    this.attemptToResolveRelativeTarget = !1;
                                    let t = this.getClosestProjectingParent();
                                    t && !!t.resumingFrom == !!this.resumingFrom && !t.options.layoutScroll && t.target && 1 !== this.animationProgress ? (this.relativeParent = t, this.forceRelativeParentToResolveTarget(), this.relativeTarget = rw(), this.relativeTargetOrigin = rw(), rm(this.relativeTargetOrigin, this.target, t.target), r8(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                                }
                                sm.resolvedTargetDeltas++
                            }
                        }
                    }
                    getClosestProjectingParent() {
                        return !this.parent || rE(this.parent.latestValues) || rV(this.parent.latestValues) ? void 0 : this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
                    }
                    isProjecting() {
                        return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
                    }
                    calcProjection() {
                        var t;
                        let e = this.getLead(),
                            i = !!this.resumingFrom || this !== e,
                            r = !0;
                        if ((this.isProjectionDirty || (null === (t = this.parent) || void 0 === t ? void 0 : t.isProjectionDirty)) && (r = !1), i && (this.isSharedProjectionDirty || this.isTransformDirty) && (r = !1), this.resolvedRelativeTargetAt === tL.frameData.timestamp && (r = !1), r) return;
                        let {
                            layout: s,
                            layoutId: n
                        } = this.options;
                        if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(s || n)) return;
                        r8(this.layoutCorrected, this.layout.layoutBox);
                        let o = this.treeScale.x,
                            a = this.treeScale.y;
                        ! function(t, e, i, r = !1) {
                            let s, n;
                            let o = i.length;
                            if (o) {
                                e.x = e.y = 1;
                                for (let a = 0; a < o; a++) {
                                    n = (s = i[a]).projectionDelta;
                                    let o = s.instance;
                                    (!o || !o.style || "contents" !== o.style.display) && (r && s.options.layoutScroll && s.scroll && s !== s.root && rO(t, {
                                        x: -s.scroll.offset.x,
                                        y: -s.scroll.offset.y
                                    }), n && (e.x *= n.x.scale, e.y *= n.y.scale, rD(t, n)), r && rC(s.latestValues) && rO(t, s.latestValues))
                                }
                                e.x = rk(e.x), e.y = rk(e.y)
                            }
                        }(this.layoutCorrected, this.treeScale, this.path, i), e.layout && !e.target && (1 !== this.treeScale.x || 1 !== this.treeScale.y) && (e.target = e.layout.layoutBox, e.targetWithTransforms = rw());
                        let {
                            target: l
                        } = e;
                        if (!l) {
                            this.projectionTransform && (this.projectionDelta = rP(), this.projectionTransform = "none", this.scheduleRender());
                            return
                        }
                        this.projectionDelta || (this.projectionDelta = rP(), this.projectionDeltaWithTransform = rP());
                        let u = this.projectionTransform;
                        rd(this.projectionDelta, this.layoutCorrected, l, this.latestValues), this.projectionTransform = sl(this.projectionDelta, this.treeScale), (this.projectionTransform !== u || this.treeScale.x !== o || this.treeScale.y !== a) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", l)), sm.recalculatedProjection++
                    }
                    hide() {
                        this.isVisible = !1
                    }
                    show() {
                        this.isVisible = !0
                    }
                    scheduleRender(t = !0) {
                        if (this.options.scheduleRender && this.options.scheduleRender(), t) {
                            let t = this.getStack();
                            t && t.scheduleRender()
                        }
                        this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
                    }
                    setAnimationOrigin(t, e = !1) {
                        let i;
                        let r = this.snapshot,
                            s = r ? r.latestValues : {},
                            n = { ...this.latestValues
                            },
                            o = rP();
                        this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !e;
                        let a = rw(),
                            l = (r ? r.source : void 0) !== (this.layout ? this.layout.source : void 0),
                            u = this.getStack(),
                            h = !u || u.members.length <= 1,
                            d = !!(l && !h && !0 === this.options.crossfade && !this.path.some(sD));
                        this.animationProgress = 0, this.mixTargetDelta = e => {
                            let r = e / 1e3;
                            if (sM(o.x, t.x, r), sM(o.y, t.y, r), this.setTargetDelta(o), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
                                var u, c, p, m;
                                rm(a, this.layout.layoutBox, this.relativeParent.layout.layoutBox), p = this.relativeTarget, m = this.relativeTargetOrigin, sR(p.x, m.x, a.x, r), sR(p.y, m.y, a.y, r), i && (u = this.relativeTarget, c = i, u.x.min === c.x.min && u.x.max === c.x.max && u.y.min === c.y.min && u.y.max === c.y.max) && (this.isProjectionDirty = !1), i || (i = rw()), r8(i, this.relativeTarget)
                            }
                            l && (this.animationValues = n, function(t, e, i, r, s, n) {
                                s ? (t.opacity = iT(0, void 0 !== i.opacity ? i.opacity : 1, r5(r)), t.opacityExit = iT(void 0 !== e.opacity ? e.opacity : 1, 0, r3(r))) : n && (t.opacity = iT(void 0 !== e.opacity ? e.opacity : 1, void 0 !== i.opacity ? i.opacity : 1, r));
                                for (let s = 0; s < rQ; s++) {
                                    let n = `border${rJ[s]}Radius`,
                                        o = r2(e, n),
                                        a = r2(i, n);
                                    (void 0 !== o || void 0 !== a) && (o || (o = 0), a || (a = 0), 0 === o || 0 === a || r1(o) === r1(a) ? (t[n] = Math.max(iT(r0(o), r0(a), r), 0), (tr.test(a) || tr.test(o)) && (t[n] += "%")) : t[n] = a)
                                }(e.rotate || i.rotate) && (t.rotate = iT(e.rotate || 0, i.rotate || 0, r))
                            }(n, s, this.latestValues, r, d, h)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = r
                        }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
                    }
                    startAnimation(t) {
                        this.notifyListeners("animationStart"), this.currentAnimation && this.currentAnimation.stop(), this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(), this.pendingAnimation && ((0, tL.Pn)(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = tL.Wi.update(() => {
                            rZ.hasAnimatedSinceResize = !0, this.currentAnimation = function(t, e, i) {
                                let r = O(0) ? 0 : i2(0);
                                return r.start(iG("", r, 1e3, i)), r.animation
                            }(0, 0, { ...t,
                                onUpdate: e => {
                                    this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e)
                                },
                                onComplete: () => {
                                    t.onComplete && t.onComplete(), this.completeAnimation()
                                }
                            }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
                        })
                    }
                    completeAnimation() {
                        this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
                        let t = this.getStack();
                        t && t.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
                    }
                    finishAnimation() {
                        this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation()
                    }
                    applyTransformsToTarget() {
                        let t = this.getLead(),
                            {
                                targetWithTransforms: e,
                                target: i,
                                layout: r,
                                latestValues: s
                            } = t;
                        if (e && i && r) {
                            if (this !== t && this.layout && r && sB(this.options.animationType, this.layout.layoutBox, r.layoutBox)) {
                                i = this.target || rw();
                                let e = rl(this.layout.layoutBox.x);
                                i.x.min = t.target.x.min, i.x.max = i.x.min + e;
                                let r = rl(this.layout.layoutBox.y);
                                i.y.min = t.target.y.min, i.y.max = i.y.min + r
                            }
                            r8(e, i), rO(e, s), rd(this.projectionDeltaWithTransform, this.layoutCorrected, e, s)
                        }
                    }
                    registerSharedNode(t, e) {
                        this.sharedNodes.has(t) || this.sharedNodes.set(t, new sa), this.sharedNodes.get(t).add(e);
                        let i = e.options.initialPromotionConfig;
                        e.promote({
                            transition: i ? i.transition : void 0,
                            preserveFollowOpacity: i && i.shouldPreserveFollowOpacity ? i.shouldPreserveFollowOpacity(e) : void 0
                        })
                    }
                    isLead() {
                        let t = this.getStack();
                        return !t || t.lead === this
                    }
                    getLead() {
                        var t;
                        let {
                            layoutId: e
                        } = this.options;
                        return e && (null === (t = this.getStack()) || void 0 === t ? void 0 : t.lead) || this
                    }
                    getPrevLead() {
                        var t;
                        let {
                            layoutId: e
                        } = this.options;
                        return e ? null === (t = this.getStack()) || void 0 === t ? void 0 : t.prevLead : void 0
                    }
                    getStack() {
                        let {
                            layoutId: t
                        } = this.options;
                        if (t) return this.root.sharedNodes.get(t)
                    }
                    promote({
                        needsReset: t,
                        transition: e,
                        preserveFollowOpacity: i
                    } = {}) {
                        let r = this.getStack();
                        r && r.promote(this, i), t && (this.projectionDelta = void 0, this.needsReset = !0), e && this.setOptions({
                            transition: e
                        })
                    }
                    relegate() {
                        let t = this.getStack();
                        return !!t && t.relegate(this)
                    }
                    resetRotation() {
                        let {
                            visualElement: t
                        } = this.options;
                        if (!t) return;
                        let e = !1,
                            {
                                latestValues: i
                            } = t;
                        if ((i.rotate || i.rotateX || i.rotateY || i.rotateZ) && (e = !0), !e) return;
                        let r = {};
                        for (let e = 0; e < sd.length; e++) {
                            let s = "rotate" + sd[e];
                            i[s] && (r[s] = i[s], t.setStaticValue(s, 0))
                        }
                        for (let e in t.render(), r) t.setStaticValue(e, r[e]);
                        t.scheduleRender()
                    }
                    getProjectionStyles(t) {
                        var e, i;
                        if (!this.instance || this.isSVG) return;
                        if (!this.isVisible) return sc;
                        let r = {
                                visibility: ""
                            },
                            s = this.getTransformTemplate();
                        if (this.needsReset) return this.needsReset = !1, r.opacity = "", r.pointerEvents = tk(null == t ? void 0 : t.pointerEvents) || "", r.transform = s ? s(this.latestValues, "") : "none", r;
                        let n = this.getLead();
                        if (!this.projectionDelta || !this.layout || !n.target) {
                            let e = {};
                            return this.options.layoutId && (e.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, e.pointerEvents = tk(null == t ? void 0 : t.pointerEvents) || ""), this.hasProjected && !rC(this.latestValues) && (e.transform = s ? s({}, "") : "none", this.hasProjected = !1), e
                        }
                        let o = n.animationValues || n.latestValues;
                        this.applyTransformsToTarget(), r.transform = sl(this.projectionDeltaWithTransform, this.treeScale, o), s && (r.transform = s(o, r.transform));
                        let {
                            x: a,
                            y: l
                        } = this.projectionDelta;
                        for (let t in r.transformOrigin = `${100*a.origin}% ${100*l.origin}% 0`, n.animationValues ? r.opacity = n === this ? null !== (i = null !== (e = o.opacity) && void 0 !== e ? e : this.latestValues.opacity) && void 0 !== i ? i : 1 : this.preserveOpacity ? this.latestValues.opacity : o.opacityExit : r.opacity = n === this ? void 0 !== o.opacity ? o.opacity : "" : void 0 !== o.opacityExit ? o.opacityExit : 0, j) {
                            if (void 0 === o[t]) continue;
                            let {
                                correct: e,
                                applyTo: i
                            } = j[t], s = "none" === r.transform ? o[t] : e(o[t], n);
                            if (i) {
                                let t = i.length;
                                for (let e = 0; e < t; e++) r[i[e]] = s
                            } else r[t] = s
                        }
                        return this.options.layoutId && (r.pointerEvents = n === this ? tk(null == t ? void 0 : t.pointerEvents) || "" : "none"), r
                    }
                    clearSnapshot() {
                        this.resumeFrom = this.snapshot = void 0
                    }
                    resetTree() {
                        this.root.nodes.forEach(t => {
                            var e;
                            return null === (e = t.currentAnimation) || void 0 === e ? void 0 : e.stop()
                        }), this.root.nodes.forEach(sb), this.root.sharedNodes.clear()
                    }
                }
            }

            function sv(t) {
                t.updateLayout()
            }

            function sg(t) {
                var e;
                let i = (null === (e = t.resumeFrom) || void 0 === e ? void 0 : e.snapshot) || t.snapshot;
                if (t.isLead() && t.layout && i && t.hasListeners("didUpdate")) {
                    let {
                        layoutBox: e,
                        measuredBox: r
                    } = t.layout, {
                        animationType: s
                    } = t.options, n = i.source !== t.layout.source;
                    "size" === s ? rT(t => {
                        let r = n ? i.measuredBox[t] : i.layoutBox[t],
                            s = rl(r);
                        r.min = e[t].min, r.max = r.min + s
                    }) : sB(s, i.layoutBox, e) && rT(r => {
                        let s = n ? i.measuredBox[r] : i.layoutBox[r],
                            o = rl(e[r]);
                        s.max = s.min + o, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[r].max = t.relativeTarget[r].min + o)
                    });
                    let o = rP();
                    rd(o, e, i.layoutBox);
                    let a = rP();
                    n ? rd(a, t.applyTransform(r, !0), i.measuredBox) : rd(a, e, i.layoutBox);
                    let l = !ss(o),
                        u = !1;
                    if (!t.resumeFrom) {
                        let r = t.getClosestProjectingParent();
                        if (r && !r.resumeFrom) {
                            let {
                                snapshot: s,
                                layout: n
                            } = r;
                            if (s && n) {
                                let o = rw();
                                rm(o, i.layoutBox, s.layoutBox);
                                let a = rw();
                                rm(a, e, n.layoutBox), sn(o, a) || (u = !0), r.options.layoutRoot && (t.relativeTarget = a, t.relativeTargetOrigin = o, t.relativeParent = r)
                            }
                        }
                    }
                    t.notifyListeners("didUpdate", {
                        layout: e,
                        snapshot: i,
                        delta: a,
                        layoutDelta: o,
                        hasLayoutChanged: l,
                        hasRelativeTargetChanged: u
                    })
                } else if (t.isLead()) {
                    let {
                        onExitComplete: e
                    } = t.options;
                    e && e()
                }
                t.options.transition = void 0
            }

            function sy(t) {
                sm.totalNodes++, t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty))
            }

            function sx(t) {
                t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1
            }

            function sP(t) {
                t.clearSnapshot()
            }

            function sb(t) {
                t.clearMeasurements()
            }

            function sw(t) {
                t.isLayoutDirty = !1
            }

            function sT(t) {
                let {
                    visualElement: e
                } = t.options;
                e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform()
            }

            function sS(t) {
                t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0
            }

            function sA(t) {
                t.resolveTargetDelta()
            }

            function sE(t) {
                t.calcProjection()
            }

            function sC(t) {
                t.resetRotation()
            }

            function sV(t) {
                t.removeLeadSnapshot()
            }

            function sM(t, e, i) {
                t.translate = iT(e.translate, 0, i), t.scale = iT(e.scale, 1, i), t.origin = e.origin, t.originPoint = e.originPoint
            }

            function sR(t, e, i, r) {
                t.min = iT(e.min, i.min, r), t.max = iT(e.max, i.max, r)
            }

            function sD(t) {
                return t.animationValues && void 0 !== t.animationValues.opacityExit
            }
            let sk = {
                    duration: .45,
                    ease: [.4, 0, .1, 1]
                },
                sj = t => "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t),
                sL = sj("applewebkit/") && !sj("chrome/") ? Math.round : t0.Z;

            function sF(t) {
                t.min = sL(t.min), t.max = sL(t.max)
            }

            function sB(t, e, i) {
                return "position" === t || "preserve-aspect" === t && !ru(so(e), so(i), .2)
            }
            let sO = sf({
                    attachResizeListener: (t, e) => tO(t, "resize", e),
                    measureScroll: () => ({
                        x: document.documentElement.scrollLeft || document.body.scrollLeft,
                        y: document.documentElement.scrollTop || document.body.scrollTop
                    }),
                    checkIsScrollRoot: () => !0
                }),
                sI = {
                    current: void 0
                },
                sU = sf({
                    measureScroll: t => ({
                        x: t.scrollLeft,
                        y: t.scrollTop
                    }),
                    defaultParent: () => {
                        if (!sI.current) {
                            let t = new sO({});
                            t.mount(window), t.setOptions({
                                layoutScroll: !0
                            }), sI.current = t
                        }
                        return sI.current
                    },
                    resetTransform: (t, e) => {
                        t.style.transform = void 0 !== e ? e : "none"
                    },
                    checkIsScrollRoot: t => "fixed" === window.getComputedStyle(t).position
                }),
                sW = {
                    current: null
                },
                sz = {
                    current: !1
                },
                sN = new WeakMap,
                s$ = [...eC, eN, eq],
                s_ = t => s$.find(eE(t)),
                sH = Object.keys(E),
                sZ = sH.length,
                sY = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"],
                sG = b.length;
            class sK {
                constructor({
                    parent: t,
                    props: e,
                    presenceContext: i,
                    reducedMotionConfig: r,
                    blockInitialAnimation: s,
                    visualState: n
                }, o = {}) {
                    this.resolveKeyframes = (t, e, i, r) => new this.KeyframeResolver(t, e, i, r, this), this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.KeyframeResolver = eL, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
                        this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
                    }, this.scheduleRender = () => tL.Wi.render(this.render, !1, !0);
                    let {
                        latestValues: a,
                        renderState: l
                    } = n;
                    this.latestValues = a, this.baseTarget = { ...a
                    }, this.initialValues = e.initial ? { ...a
                    } : {}, this.renderState = l, this.parent = t, this.props = e, this.presenceContext = i, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = r, this.options = o, this.blockInitialAnimation = !!s, this.isControllingVariants = w(e), this.isVariantNode = T(e), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
                    let {
                        willChange: u,
                        ...h
                    } = this.scrapeMotionValuesFromProps(e, {});
                    for (let t in h) {
                        let e = h[t];
                        void 0 !== a[t] && O(e) && (e.set(a[t], !1), iK(u) && u.add(t))
                    }
                }
                scrapeMotionValuesFromProps(t, e) {
                    return {}
                }
                mount(t) {
                    this.current = t, sN.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((t, e) => this.bindToMotionValue(e, t)), sz.current || function() {
                        if (sz.current = !0, C.j) {
                            if (window.matchMedia) {
                                let t = window.matchMedia("(prefers-reduced-motion)"),
                                    e = () => sW.current = t.matches;
                                t.addListener(e), e()
                            } else sW.current = !1
                        }
                    }(), this.shouldReduceMotion = "never" !== this.reducedMotionConfig && ("always" === this.reducedMotionConfig || sW.current), this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext)
                }
                unmount() {
                    for (let t in sN.delete(this.current), this.projection && this.projection.unmount(), (0, tL.Pn)(this.notifyUpdate), (0, tL.Pn)(this.render), this.valueSubscriptions.forEach(t => t()), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this), this.events) this.events[t].clear();
                    for (let t in this.features) this.features[t].unmount();
                    this.current = null
                }
                bindToMotionValue(t, e) {
                    let i = F.has(t),
                        r = e.on("change", e => {
                            this.latestValues[t] = e, this.props.onUpdate && tL.Wi.preRender(this.notifyUpdate), i && this.projection && (this.projection.isTransformDirty = !0)
                        }),
                        s = e.on("renderRequest", this.scheduleRender);
                    this.valueSubscriptions.set(t, () => {
                        r(), s()
                    })
                }
                sortNodePosition(t) {
                    return this.current && this.sortInstanceNodePosition && this.type === t.type ? this.sortInstanceNodePosition(this.current, t.current) : 0
                }
                loadFeatures({
                    children: t,
                    ...e
                }, i, r, s) {
                    let n, o;
                    for (let t = 0; t < sZ; t++) {
                        let i = sH[t],
                            {
                                isEnabled: r,
                                Feature: s,
                                ProjectionNode: a,
                                MeasureLayout: l
                            } = E[i];
                        a && (n = a), r(e) && (!this.features[i] && s && (this.features[i] = new s(this)), l && (o = l))
                    }
                    if (("html" === this.type || "svg" === this.type) && !this.projection && n) {
                        this.projection = new n(this.latestValues, this.parent && this.parent.projection);
                        let {
                            layoutId: t,
                            layout: i,
                            drag: r,
                            dragConstraints: o,
                            layoutScroll: a,
                            layoutRoot: l
                        } = e;
                        this.projection.setOptions({
                            layoutId: t,
                            layout: i,
                            alwaysMeasureLayout: !!r || o && g(o),
                            visualElement: this,
                            scheduleRender: () => this.scheduleRender(),
                            animationType: "string" == typeof i ? i : "both",
                            initialPromotionConfig: s,
                            layoutScroll: a,
                            layoutRoot: l
                        })
                    }
                    return o
                }
                updateFeatures() {
                    for (let t in this.features) {
                        let e = this.features[t];
                        e.isMounted ? e.update() : (e.mount(), e.isMounted = !0)
                    }
                }
                triggerBuild() {
                    this.build(this.renderState, this.latestValues, this.options, this.props)
                }
                measureViewportBox() {
                    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : rw()
                }
                getStaticValue(t) {
                    return this.latestValues[t]
                }
                setStaticValue(t, e) {
                    this.latestValues[t] = e
                }
                update(t, e) {
                    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = e;
                    for (let e = 0; e < sY.length; e++) {
                        let i = sY[e];
                        this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
                        let r = t["on" + i];
                        r && (this.propEventSubscriptions[i] = this.on(i, r))
                    }
                    this.prevMotionValues = function(t, e, i) {
                        let {
                            willChange: r
                        } = e;
                        for (let s in e) {
                            let n = e[s],
                                o = i[s];
                            if (O(n)) t.addValue(s, n), iK(r) && r.add(s);
                            else if (O(o)) t.addValue(s, i2(n, {
                                owner: t
                            })), iK(r) && r.remove(s);
                            else if (o !== n) {
                                if (t.hasValue(s)) {
                                    let e = t.getValue(s);
                                    e.hasAnimated || e.set(n)
                                } else {
                                    let e = t.getStaticValue(s);
                                    t.addValue(s, i2(void 0 !== e ? e : n, {
                                        owner: t
                                    }))
                                }
                            }
                        }
                        for (let r in i) void 0 === e[r] && t.removeValue(r);
                        return e
                    }(this, this.scrapeMotionValuesFromProps(t, this.prevProps), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
                }
                getProps() {
                    return this.props
                }
                getVariant(t) {
                    return this.props.variants ? this.props.variants[t] : void 0
                }
                getDefaultTransition() {
                    return this.props.transition
                }
                getTransformPagePoint() {
                    return this.props.transformPagePoint
                }
                getClosestVariantNode() {
                    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
                }
                getVariantContext(t = !1) {
                    if (t) return this.parent ? this.parent.getVariantContext() : void 0;
                    if (!this.isControllingVariants) {
                        let t = this.parent && this.parent.getVariantContext() || {};
                        return void 0 !== this.props.initial && (t.initial = this.props.initial), t
                    }
                    let e = {};
                    for (let t = 0; t < sG; t++) {
                        let i = b[t],
                            r = this.props[i];
                        (y(r) || !1 === r) && (e[i] = r)
                    }
                    return e
                }
                addVariantChild(t) {
                    let e = this.getClosestVariantNode();
                    if (e) return e.variantChildren && e.variantChildren.add(t), () => e.variantChildren.delete(t)
                }
                addValue(t, e) {
                    e !== this.values.get(t) && (this.removeValue(t), this.bindToMotionValue(t, e)), this.values.set(t, e), this.latestValues[t] = e.get()
                }
                removeValue(t) {
                    this.values.delete(t);
                    let e = this.valueSubscriptions.get(t);
                    e && (e(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
                }
                hasValue(t) {
                    return this.values.has(t)
                }
                getValue(t, e) {
                    if (this.props.values && this.props.values[t]) return this.props.values[t];
                    let i = this.values.get(t);
                    return void 0 === i && void 0 !== e && (i = i2(null === e ? void 0 : e, {
                        owner: this
                    }), this.addValue(t, i)), i
                }
                readValue(t, e) {
                    var i;
                    let r = void 0 === this.latestValues[t] && this.current ? null !== (i = this.getBaseTargetFromProps(this.props, t)) && void 0 !== i ? i : this.readValueFromInstance(this.current, t, this.options) : this.latestValues[t];
                    return null != r && ("string" == typeof r && (eg(r) || ef(r)) ? r = parseFloat(r) : !s_(r) && eq.test(e) && (r = e5(t, e)), this.setBaseTarget(t, O(r) ? r.get() : r)), O(r) ? r.get() : r
                }
                setBaseTarget(t, e) {
                    this.baseTarget[t] = e
                }
                getBaseTarget(t) {
                    var e, i;
                    let {
                        initial: r
                    } = this.props, s = "string" == typeof r || "object" == typeof r ? null === (i = tC(this.props, r, null === (e = this.presenceContext) || void 0 === e ? void 0 : e.custom)) || void 0 === i ? void 0 : i[t] : void 0;
                    if (r && void 0 !== s) return s;
                    let n = this.getBaseTargetFromProps(this.props, t);
                    return void 0 === n || O(n) ? void 0 !== this.initialValues[t] && void 0 === s ? void 0 : this.baseTarget[t] : n
                }
                on(t, e) {
                    return this.events[t] || (this.events[t] = new iJ), this.events[t].add(e)
                }
                notify(t, ...e) {
                    this.events[t] && this.events[t].notify(...e)
                }
            }
            class sq extends sK {
                constructor() {
                    super(...arguments), this.KeyframeResolver = e3
                }
                sortInstanceNodePosition(t, e) {
                    return 2 & t.compareDocumentPosition(e) ? 1 : -1
                }
                getBaseTargetFromProps(t, e) {
                    return t.style ? t.style[e] : void 0
                }
                removeValueFromRenderState(t, {
                    vars: e,
                    style: i
                }) {
                    delete e[t], delete i[t]
                }
            }
            class sX extends sq {
                constructor() {
                    super(...arguments), this.type = "html"
                }
                readValueFromInstance(t, e) {
                    if (F.has(e)) {
                        let t = e2(e);
                        return t && t.default || 0
                    } {
                        let i = window.getComputedStyle(t),
                            r = (z(e) ? i.getPropertyValue(e) : i[e]) || 0;
                        return "string" == typeof r ? r.trim() : r
                    }
                }
                measureInstanceViewportBox(t, {
                    transformPagePoint: e
                }) {
                    return rI(t, e)
                }
                build(t, e, i, r) {
                    th(t, e, i, r.transformTemplate)
                }
                scrapeMotionValuesFromProps(t, e) {
                    return tA(t, e)
                }
                handleChildMotionValue() {
                    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
                    let {
                        children: t
                    } = this.props;
                    O(t) && (this.childSubscription = t.on("change", t => {
                        this.current && (this.current.textContent = `${t}`)
                    }))
                }
                renderInstance(t, e, i, r) {
                    tw(t, e, i, r)
                }
            }
            class sJ extends sq {
                constructor() {
                    super(...arguments), this.type = "svg", this.isSVGTag = !1
                }
                getBaseTargetFromProps(t, e) {
                    return t[e]
                }
                readValueFromInstance(t, e) {
                    if (F.has(e)) {
                        let t = e2(e);
                        return t && t.default || 0
                    }
                    return e = tT.has(e) ? e : p(e), t.getAttribute(e)
                }
                measureInstanceViewportBox() {
                    return rw()
                }
                scrapeMotionValuesFromProps(t, e) {
                    return tE(t, e)
                }
                build(t, e, i, r) {
                    tx(t, e, i, this.isSVGTag, r.transformTemplate)
                }
                renderInstance(t, e, i, r) {
                    tS(t, e, i, r)
                }
                mount(t) {
                    this.isSVGTag = tb(t.tagName), super.mount(t)
                }
            }
            let sQ = (t, e) => k(t) ? new sJ(e, {
                    enableHardwareAcceleration: !1
                }) : new sX(e, {
                    enableHardwareAcceleration: !0
                }),
                s0 = {
                    animation: {
                        Feature: i7
                    },
                    exit: {
                        Feature: re
                    },
                    inView: {
                        Feature: t9
                    },
                    tap: {
                        Feature: t2
                    },
                    focus: {
                        Feature: tJ
                    },
                    hover: {
                        Feature: tX
                    },
                    pan: {
                        Feature: rH
                    },
                    drag: {
                        Feature: r$,
                        ProjectionNode: sU,
                        MeasureLayout: rq
                    },
                    layout: {
                        ProjectionNode: sU,
                        MeasureLayout: rq
                    }
                },
                s1 = function(t) {
                    function e(e, i = {}) {
                        return function({
                            preloadedFeatures: t,
                            createVisualElement: e,
                            useRender: i,
                            useVisualState: r,
                            Component: s
                        }) {
                            t && function(t) {
                                for (let e in t) E[e] = { ...E[e],
                                    ...t[e]
                                }
                            }(t);
                            let n = (0, a.forwardRef)(function(n, o) {
                                var p;
                                let v;
                                let x = { ...(0, a.useContext)(l._),
                                        ...n,
                                        layoutId: function({
                                            layoutId: t
                                        }) {
                                            let e = (0, a.useContext)(V.p).id;
                                            return e && void 0 !== t ? e + "-" + t : t
                                        }(n)
                                    },
                                    {
                                        isStatic: P
                                    } = x,
                                    b = function(t) {
                                        let {
                                            initial: e,
                                            animate: i
                                        } = function(t, e) {
                                            if (w(t)) {
                                                let {
                                                    initial: e,
                                                    animate: i
                                                } = t;
                                                return {
                                                    initial: !1 === e || y(e) ? e : void 0,
                                                    animate: y(i) ? i : void 0
                                                }
                                            }
                                            return !1 !== t.inherit ? e : {}
                                        }(t, (0, a.useContext)(u));
                                        return (0, a.useMemo)(() => ({
                                            initial: e,
                                            animate: i
                                        }), [S(e), S(i)])
                                    }(n),
                                    T = r(n, P);
                                if (!P && C.j) {
                                    b.visualElement = function(t, e, i, r) {
                                        let {
                                            visualElement: s
                                        } = (0, a.useContext)(u), n = (0, a.useContext)(c), o = (0, a.useContext)(h.O), p = (0, a.useContext)(l._).reducedMotion, v = (0, a.useRef)();
                                        r = r || n.renderer, !v.current && r && (v.current = r(t, {
                                            visualState: e,
                                            parent: s,
                                            props: i,
                                            presenceContext: o,
                                            blockInitialAnimation: !!o && !1 === o.initial,
                                            reducedMotionConfig: p
                                        }));
                                        let g = v.current;
                                        (0, a.useInsertionEffect)(() => {
                                            g && g.update(i, o)
                                        });
                                        let y = (0, a.useRef)(!!(i[m] && !window.HandoffComplete));
                                        return (0, d.L)(() => {
                                            g && (f.postRender(g.render), y.current && g.animationState && g.animationState.animateChanges())
                                        }), (0, a.useEffect)(() => {
                                            g && (g.updateFeatures(), !y.current && g.animationState && g.animationState.animateChanges(), y.current && (y.current = !1, window.HandoffComplete = !0))
                                        }), g
                                    }(s, T, x, e);
                                    let i = (0, a.useContext)(M),
                                        r = (0, a.useContext)(c).strict;
                                    b.visualElement && (v = b.visualElement.loadFeatures(x, r, t, i))
                                }
                                return a.createElement(u.Provider, {
                                    value: b
                                }, v && b.visualElement ? a.createElement(v, {
                                    visualElement: b.visualElement,
                                    ...x
                                }) : null, i(s, n, (p = b.visualElement, (0, a.useCallback)(t => {
                                    t && T.mount && T.mount(t), p && (t ? p.mount(t) : p.unmount()), o && ("function" == typeof o ? o(t) : g(o) && (o.current = t))
                                }, [p])), T, P, b.visualElement))
                            });
                            return n[R] = s, n
                        }(t(e, i))
                    }
                    if ("undefined" == typeof Proxy) return e;
                    let i = new Map;
                    return new Proxy(e, {
                        get: (t, r) => (i.has(r) || i.set(r, e(r)), i.get(r))
                    })
                }((t, e) => (function(t, {
                    forwardMotionProps: e = !1
                }, i, r) {
                    return { ...k(t) ? tF : tB,
                        preloadedFeatures: i,
                        useRender: function(t = !1) {
                            return (e, i, r, {
                                latestValues: s
                            }, n) => {
                                let o = (k(e) ? function(t, e, i, r) {
                                        let s = (0, a.useMemo)(() => {
                                            let i = tP();
                                            return tx(i, e, {
                                                enableHardwareAcceleration: !1
                                            }, tb(r), t.transformTemplate), { ...i.attrs,
                                                style: { ...i.style
                                                }
                                            }
                                        }, [e]);
                                        if (t.style) {
                                            let e = {};
                                            tc(e, t.style, t), s.style = { ...e,
                                                ...s.style
                                            }
                                        }
                                        return s
                                    } : function(t, e, i) {
                                        let r = {},
                                            s = function(t, e, i) {
                                                let r = t.style || {},
                                                    s = {};
                                                return tc(s, r, t), Object.assign(s, function({
                                                    transformTemplate: t
                                                }, e, i) {
                                                    return (0, a.useMemo)(() => {
                                                        let r = td();
                                                        return th(r, e, {
                                                            enableHardwareAcceleration: !i
                                                        }, t), Object.assign({}, r.vars, r.style)
                                                    }, [e])
                                                }(t, e, i)), s
                                            }(t, e, i);
                                        return t.drag && !1 !== t.dragListener && (r.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = !0 === t.drag ? "none" : `pan-${"x"===t.drag?"y":"x"}`), void 0 === t.tabIndex && (t.onTap || t.onTapStart || t.whileTap) && (r.tabIndex = 0), r.style = s, r
                                    })(i, s, n, e),
                                    l = function(t, e, i) {
                                        let r = {};
                                        for (let s in t)("values" !== s || "object" != typeof t.values) && (tf(s) || !0 === i && tm(s) || !e && !tm(s) || t.draggable && s.startsWith("onDrag")) && (r[s] = t[s]);
                                        return r
                                    }(i, "string" == typeof e, t),
                                    u = e !== a.Fragment ? { ...l,
                                        ...o,
                                        ref: r
                                    } : {},
                                    {
                                        children: h
                                    } = i,
                                    d = (0, a.useMemo)(() => O(h) ? h.get() : h, [h]);
                                return (0, a.createElement)(e, { ...u,
                                    children: d
                                })
                            }
                        }(e),
                        createVisualElement: r,
                        Component: t
                    }
                })(t, e, s0, sQ))
        },
        2081: function(t, e, i) {
            "use strict";
            i.d(e, {
                c: function() {
                    return r
                }
            });
            let r = {
                skipAnimations: !1,
                useManualTiming: !1
            }
        },
        5487: function(t, e, i) {
            "use strict";
            i.d(e, {
                K: function() {
                    return s
                },
                k: function() {
                    return n
                }
            });
            var r = i(1662);
            let s = r.Z,
                n = r.Z
        },
        1741: function(t, e, i) {
            "use strict";
            i.d(e, {
                j: function() {
                    return r
                }
            });
            let r = "undefined" != typeof document
        },
        1662: function(t, e, i) {
            "use strict";
            i.d(e, {
                Z: function() {
                    return r
                }
            });
            let r = t => t
        },
        6681: function(t, e, i) {
            "use strict";
            i.d(e, {
                h: function() {
                    return s
                }
            });
            var r = i(7294);

            function s(t) {
                let e = (0, r.useRef)(null);
                return null === e.current && (e.current = t()), e.current
            }
        },
        8868: function(t, e, i) {
            "use strict";
            i.d(e, {
                L: function() {
                    return s
                }
            });
            var r = i(7294);
            let s = i(1741).j ? r.useLayoutEffect : r.useEffect
        }
    }
]);