(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [213], {
        1190: function(e, t, a) {
            "use strict";
            a.d(t, {
                Z: function() {
                    return _
                }
            });
            var n, r, s, o = a(5893),
                i = a(7294);

            function l() {
                return (l = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(this, arguments)
            }

            function c() {
                return (c = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(this, arguments)
            }

            function d() {
                return (d = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(this, arguments)
            }
            var u = a(2613),
                f = a.n(u);
            let p = {
                square: function(e) {
                    return i.createElement("svg", l({
                        xmlns: "http://www.w3.org/2000/svg",
                        fill: "none",
                        viewBox: "0 0 8 8"
                    }, e), n || (n = i.createElement("path", {
                        fill: "#D9D9D9",
                        d: "M0 0h8v8H0z"
                    })))
                },
                dashes: function(e) {
                    return i.createElement("svg", c({
                        xmlns: "http://www.w3.org/2000/svg",
                        width: 76,
                        height: 8,
                        fill: "none"
                    }, e), r || (r = i.createElement("path", {
                        stroke: "#fff",
                        d: "m5.407.291-5 7M10.407.291l-5 7M15.407.291l-5 7M20.407.291l-5 7M25.407.291l-5 7M30.407.291l-5 7M35.407.291l-5 7M40.407.291l-5 7M45.407.291l-5 7M50.407.291l-5 7M55.407.291l-5 7M60.407.291l-5 7M65.407.291l-5 7M70.407.291l-5 7M75.407.291l-5 7"
                    })))
                },
                plus: function(e) {
                    return i.createElement("svg", d({
                        xmlns: "http://www.w3.org/2000/svg",
                        fill: "none",
                        viewBox: "0 0 7 7"
                    }, e), s || (s = i.createElement("path", {
                        stroke: "#fff",
                        strokeWidth: .798,
                        d: "M3.195 0v6.383M0 3.192h6.383"
                    })))
                }
            };
            var _ = e => {
                let {
                    name: t,
                    className: a
                } = e, n = p[t];
                return (0, o.jsx)("div", {
                    className: f().icon,
                    "data-icon": !0,
                    children: (0, o.jsx)(n, {
                        className: a
                    })
                })
            }
        },
        7213: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, {
                default: function() {
                    return h
                }
            });
            var n, r = a(5893),
                s = a(512),
                o = a(2607),
                i = a(3695),
                l = a(1190),
                c = a(7294);

            function d() {
                return (d = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(this, arguments)
            }
            var u = function(e) {
                    return c.createElement("svg", d({
                        xmlns: "http://www.w3.org/2000/svg",
                        fill: "none",
                        viewBox: "0 0 128 67"
                    }, e), n || (n = c.createElement("path", {
                        stroke: "#fff",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 11.027,
                        d: "m6 60.5 26.72-26.296h41.564L46.716 6h74.858"
                    })))
                },
                f = a(3919),
                p = a.n(f);
            let _ = () => {
                let e = (0, o.Z)(e => e.loadingProgress);
                return (0, r.jsx)("div", {
                    className: p().progress,
                    children: (0, r.jsxs)(i.vy, {
                        className: p().progressLabel,
                        children: [e, "%"]
                    })
                })
            };
            var h = () => null; var h_old = () => (0, r.jsxs)("div", {
                className: p().siteLoader,
                children: [(0, r.jsx)(_, {}), (0, r.jsx)("div", {
                    className: p().loaderIconWrapper,
                    children: (0, r.jsx)(u, {
                        className: p().loaderIcon,
                        id: "loader-icon"
                    })
                }), (0, r.jsxs)("div", {
                    className: (0, s.Z)(p().topLeft, p().part),
                    children: [(0, r.jsx)(l.Z, {
                        name: "square",
                        className: p().square
                    }), (0, r.jsx)(i.Oh, {
                        className: p().tag,
                        children: "Syfy corporation"
                    })]
                }), (0, r.jsxs)("div", {
                    className: (0, s.Z)(p().topRight, p().part),
                    children: [(0, r.jsx)(l.Z, {
                        name: "dashes",
                        className: p().dashes
                    }), (0, r.jsx)(l.Z, {
                        name: "plus",
                        className: p().plus
                    }), (0, r.jsx)(l.Z, {
                        name: "square",
                        className: p().square
                    }), (0, r.jsx)(l.Z, {
                        name: "plus",
                        className: p().plus,
                        "data-1": !0
                    })]
                }), (0, r.jsxs)("div", {
                    className: (0, s.Z)(p().bottomLeft, p().part),
                    children: [(0, r.jsx)(l.Z, {
                        name: "dashes",
                        className: p().dashes
                    }), (0, r.jsx)(l.Z, {
                        name: "plus",
                        className: p().plus
                    }), (0, r.jsx)(l.Z, {
                        name: "square",
                        className: p().square
                    }), (0, r.jsx)(l.Z, {
                        name: "plus",
                        className: p().plus
                    })]
                })]
            })
        },
        1919: function(e, t, a) {
            "use strict";
            a.d(t, {
                AP: function() {
                    return d
                },
                Iy: function() {
                    return u
                },
                Oh: function() {
                    return p
                },
                Vt: function() {
                    return _
                },
                vy: function() {
                    return c
                },
                x3: function() {
                    return f
                }
            });
            var n = a(5893),
                r = a(512),
                s = a(1477),
                o = a.n(s);
            let i = {
                    homeHeadline: "homeHeadline",
                    cubeDetailHeadline: "cubeDetailHeadline",
                    bodyCopy: "bodyCopy",
                    techDetail: "techDetail",
                    panelLeftHeader: "panelLeftHeader",
                    additionalInfoTitle: "additionalInfoTitle"
                },
                l = e => {
                    let {
                        as: t = "span",
                        scale: a = "body",
                        children: s,
                        className: l,
                        ...c
                    } = e;
                    return (0, n.jsx)(t, { ...c,
                        className: (0, r.Z)(o()[i["".concat(a)]], l),
                        children: s
                    })
                },
                c = e => (0, n.jsx)(l, {
                    as: "h1",
                    scale: "homeHeadline",
                    ...e
                }),
                d = e => (0, n.jsx)(l, {
                    as: "h1",
                    scale: "cubeDetailHeadline",
                    ...e
                }),
                u = e => (0, n.jsx)(l, {
                    as: "p",
                    scale: "bodyCopy",
                    ...e
                }),
                f = e => (0, n.jsx)(l, {
                    as: "p",
                    scale: "additionalInfoTitle",
                    ...e
                }),
                p = e => (0, n.jsx)(l, {
                    as: "span",
                    scale: "techDetail",
                    ...e
                }),
                _ = e => (0, n.jsx)(l, {
                    as: "span",
                    scale: "panelLeftHeader",
                    ...e
                })
        },
        3695: function(e, t, a) {
            "use strict";
            a.d(t, {
                AP: function() {
                    return n.AP
                },
                Iy: function() {
                    return n.Iy
                },
                Oh: function() {
                    return n.Oh
                },
                vy: function() {
                    return n.vy
                }
            });
            var n = a(1919)
        },
        2613: function(e) {
            e.exports = {
                icon: "Icon_icon__Q2_q3"
            }
        },
        3919: function(e) {
            e.exports = {
                siteLoader: "SiteLoader_siteLoader___3iBQ",
                progress: "SiteLoader_progress__hwDxX",
                progressLabel: "SiteLoader_progressLabel__AN7DO",
                fade: "SiteLoader_fade__vSxbn",
                loaderIconWrapper: "SiteLoader_loaderIconWrapper__QJ9_N",
                loaderIcon: "SiteLoader_loaderIcon__HUZwy",
                stroke: "SiteLoader_stroke___ub46",
                done: "SiteLoader_done__JC1cj",
                square: "SiteLoader_square__UkCrL",
                fadeIn: "SiteLoader_fadeIn__2_uvj",
                plus: "SiteLoader_plus__XfrWz",
                crossfade: "SiteLoader_crossfade__jDina",
                dashes: "SiteLoader_dashes__QnQSU",
                tag: "SiteLoader_tag__wWqiq",
                part: "SiteLoader_part__f7TnG",
                topLeft: "SiteLoader_topLeft__1Dpv1",
                topRight: "SiteLoader_topRight__gCIed",
                bottomLeft: "SiteLoader_bottomLeft__K9QYR"
            }
        },
        1477: function(e) {
            e.exports = {
                homeHeadline: "Text_homeHeadline__TbO2W",
                cubeDetailHeadline: "Text_cubeDetailHeadline__AbPIh",
                bodyCopy: "Text_bodyCopy__p6Xhs",
                additionalInfoTitle: "Text_additionalInfoTitle__uL4ci",
                techDetail: "Text_techDetail__y56dw",
                panelLeftHeader: "Text_panelLeftHeader__f7RLF"
            }
        },
        512: function(e, t, a) {
            "use strict";
            t.Z = function() {
                for (var e, t, a = 0, n = "", r = arguments.length; a < r; a++)(e = arguments[a]) && (t = function e(t) {
                    var a, n, r = "";
                    if ("string" == typeof t || "number" == typeof t) r += t;
                    else if ("object" == typeof t) {
                        if (Array.isArray(t)) {
                            var s = t.length;
                            for (a = 0; a < s; a++) t[a] && (n = e(t[a])) && (r && (r += " "), r += n)
                        } else
                            for (n in t) t[n] && (r && (r += " "), r += n)
                    }
                    return r
                }(e)) && (n && (n += " "), n += t);
                return n
            }
        }
    }
]);