"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [25], {
        1025: function(e, u, l) {
            l.r(u), l.d(u, {
                default: function() {
                    return c
                }
            });
            var r = l(5893),
                n = l(7294),
                t = l(8913),
                s = l.n(t),
                a = l(2607),
                c = () => {
                    let e = (0, a.Z)(e => e.activeIndex),
                        u = (0, a.Z)(e => e.selectedCube),
                        l = (0, n.useRef)(null),
                        t = (0, n.useRef)(null),
                        c = (0, n.useRef)(null),
                        i = (0, n.useRef)(!1);
                    return (0, n.useEffect)(() => {
                        var r, n, s, a;
                        if (u && e > -1) {
                            if (!i.current) {
                                null == l || null === (r = l.current) || void 0 === r || r.play(), i.current = !0;
                                return
                            }
                            setTimeout(() => {
                                var e;
                                u && i.current && (null == t || null === (e = t.current) || void 0 === e || e.play())
                            }, 330)
                        } else null == l || null === (n = l.current) || void 0 === n || n.stop(), null == t || null === (s = t.current) || void 0 === s || s.stop(), null == c || null === (a = c.current) || void 0 === a || a.play(), i.current = !1
                    }, [e, u]), (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)(s(), {
                            ref: l,
                            src: "/audio/cube_2.mp3",
                            playing: !1,
                            preload: !0,
                            volume: .25
                        }), (0, r.jsx)(s(), {
                            ref: c,
                            src: "/audio/grid_2.mp3",
                            playing: !1,
                            preload: !0,
                            volume: .25
                        }), (0, r.jsx)(s(), {
                            ref: t,
                            src: "/audio/navigate_2.mp3",
                            playing: !1,
                            preload: !0,
                            volume: .25
                        })]
                    })
                }
        }
    }
]);