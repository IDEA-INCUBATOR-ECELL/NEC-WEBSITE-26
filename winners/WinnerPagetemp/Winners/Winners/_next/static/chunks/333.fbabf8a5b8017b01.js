(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [333], {
        1333: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function() {
                    return Y
                }
            });
            var r = n(5893),
                o = n(7294),
                s = n(5029),
                i = n(587),
                a = n(5621),
                u = n(2607),
                l = n(9662),
                c = n(5449),
                p = n(1632),
                m = () => {
                    let e = (0, u.Z)(e => e.selectedCube),
                        t = !!e,
                        {
                            camera: n,
                            viewport: r
                        } = (0, l.A)(),
                        s = r.getCurrentViewport().width,
                        i = (0, o.useRef)({
                            position: n.position.clone(),
                            up: n.up.clone()
                        }).current,
                        a = (0, o.useRef)({
                            x: 0,
                            y: 0,
                            z: 0
                        });
                    (0, o.useEffect)(() => {
                        e && (a.current = e.position)
                    }, [e]);
                    let m = {
                            expanded: {
                                offsetX: .68 * s,
                                offsetZ: 0,
                                cameraYFactor: .8
                            },
                            collapsed: {
                                offsetX: 0,
                                offsetZ: .2 * s,
                                cameraYFactor: .66
                            }
                        },
                        h = (0, u.Z)(e => e.isExpandedView) ? m.expanded : m.collapsed;
                    return (0, c.useSpring)({
                        progress: t ? 1 : 0,
                        onStart: () => {
                            u.Z.setState({
                                cameraFocus: !1
                            })
                        },
                        onChange: e => {
                            let {
                                value: t
                            } = e, r = t.progress, {
                                offsetX: o,
                                offsetZ: s,
                                cameraYFactor: u
                            } = h;
                            n.position.set(i.position.x * (1 - r) + a.current.x * r + o * r, i.position.y * (1 - r) + i.position.y * u * r, i.position.z * (1 - r) + a.current.z * r + s * r), n.lookAt(a.current.x * r + o * r, 0, a.current.z * r + s * r), n.up.set(i.up.x * (1 - r), i.up.y * (1 - r), i.up.z * (1 - r) - r)
                        },
                        onRest: e => {
                            let {
                                value: t
                            } = e;
                            u.Z.setState({
                                cameraFocus: 1 === t.progress ? "cube" : "scene"
                            })
                        },
                        config: {
                            duration: 2e3,
                            easing: e ? p.Oo : p.M4
                        }
                    }), null
                },
                h = n(9477),
                f = n(5769),
                d = n(4834),
                x = n(7714),
                g = n(718),
                v = n(7597),
                b = n(4338),
                y = n(1228);
            let M = y.Rt.map(e => e.name),
                C = y.Rt.map(e => e.bloomColor);
            var j = e => {
                    let { ...t
                    } = e, {
                        radius: n,
                        positionY: s,
                        ...i
                    } = (0, a.M4)("material.glass", {
                        color: "#fff",
                        positionY: {
                            value: .2,
                            min: 0,
                            max: 1
                        },
                        radius: {
                            value: .1,
                            min: 0,
                            max: .3,
                            step: .01
                        },
                        roughness: {
                            value: .04,
                            min: 0,
                            max: 1
                        },
                        metalness: {
                            value: .11,
                            min: 0,
                            max: 1
                        },
                        transmission: {
                            value: 1,
                            min: 0,
                            max: 1
                        },
                        thickness: {
                            value: .65,
                            min: 0,
                            max: 5
                        },
                        envMapIntensity: {
                            value: .1,
                            min: 0,
                            max: 1
                        },
                        chromaticAberration: {
                            value: .1,
                            min: 0,
                            max: 10
                        },
                        distortion: {
                            value: .28,
                            min: 0,
                            max: 2
                        },
                        distortionScale: {
                            value: 1,
                            min: .01,
                            max: 10,
                            step: .01
                        },
                        temporalDistortion: {
                            value: .2,
                            min: 0,
                            max: 1,
                            step: .01
                        },
                        anisotropicBlur: {
                            value: 0,
                            min: 0,
                            max: 1
                        }
                    }), {
                        floatIntensity: m,
                        floatSpeed: y
                    } = (0, a.M4)("material.logo", {
                        floatIntensity: {
                            value: .5,
                            min: 0,
                            max: 1
                        },
                        floatSpeed: {
                            value: 5,
                            min: 0,
                            max: 10
                        }
                    }), j = [1, 1, 1], texTech = (0, f.m)("images/emoji-tech.svg"), texMarketing = (0, f.m)("images/emoji-marketing.svg"), texDesign = (0, f.m)("images/emoji-design.svg"), texEvents = (0, f.m)("images/emoji-events.svg"), texPr = (0, f.m)("images/emoji-pr.svg"), texContent = (0, f.m)("images/emoji-content.svg"), texFinance = (0, f.m)("images/emoji-finance.svg"), P = e => "tech" === e ? texTech : "marketing" === e ? texMarketing : "design" === e ? texDesign : "events" === e ? texEvents : "pr" === e ? texPr : "content" === e ? texContent : texFinance, [k, z] = (0, o.useState)(() => P(t.logoName)), E = (0, u.Z)(e => e.hasSiteLoaded), _ = (0, u.Z)(e => e.selectedCube), F = (null == _ ? void 0 : _.name) === t.identifier, T = !_ || F, [D, N] = (0, o.useState)(!1);
                    (0, d.j)(T && D);
                    let V = (0, o.useRef)(),
                        U = i.color,
                        A = "#050505",
                        O = (0, o.useRef)(new h.Color(A));
                    (0, c.useSpring)({
                        roughness: T ? i.roughness : 1,
                        color: T ? U : A,
                        onChange: e => {
                            let {
                                value: t
                            } = e;
                            O.current = O.current.set(t.color), V.current.color = O.current, V.current.roughness = t.roughness
                        },
                        config: {
                            duration: 400,
                            ease: b.u4
                        },
                        delay: T ? 0 : 200
                    });
                    let B = (0, o.useRef)(i.roughness);
                    (0, c.useSpring)({
                        intensity: D && !F ? .3 : F ? .01 : 1,
                        onChange: e => {
                            let {
                                value: t
                            } = e;
                            V.current.distortion = i.distortion * t.intensity, V.current.chromaticAberration = i.chromaticAberration * t.intensity, V.current.anisotropicBlur = i.anisotropicBlur * t.intensity, V.current.roughness = i.roughness * t.intensity, B.current = i.roughness * t.intensity
                        },
                        config: {
                            friction: 40,
                            tension: 400
                        }
                    });
                    let L = (0, o.useRef)(i.envMapIntensity),
                        G = (0, o.useRef)(i.thickness);
                    (0, c.useSpring)({
                        envIntensity: D || F ? 1.2 : 1,
                        thickness: D && !F ? .5 : 1,
                        onChange: e => {
                            let {
                                value: t
                            } = e;
                            V.current.envMapIntensity = i.envMapIntensity * t.envIntensity, L.current = i.envMapIntensity * t.envIntensity, V.current.thickness = i.thickness * t.thickness, G.current = i.thickness * t.thickness
                        },
                        config: {
                            friction: 40,
                            tension: 200
                        }
                    });
                    let H = (0, c.a)(x.Z),
                        q = -1 - 4 * Math.random(),
                        W = [0, 0, 0],
                        X = [Math.PI * Math.random(), 0, 0],
                        Y = 200 * Math.random(),
                        [J, K] = (0, c.useSpring)(() => ({
                            "position-y": q,
                            rotation: X,
                            scale: 0
                        }));
                    (0, o.useEffect)(() => {
                        E && K.start({
                            "position-y": T ? 0 : q,
                            rotation: T ? F ? [-(2.2 * Math.PI), -(.12 * Math.PI), .05 * Math.PI] : W : X,
                            scale: T ? 1 : 0,
                            activeProgress: F ? 1 : 0,
                            onChange: e => {
                                let {
                                    value: t
                                } = e;
                                if (!T) return;
                                let n = Math.abs((t.activeProgress - .5) * 2);
                                er.current.scale.setScalar(.4 * n + .6), V.current.roughness = Math.pow(n, 6) * B.current + (1 - n) * i.roughness
                            },
                            config: {
                                duration: T ? F ? 2e3 : 800 : 1500,
                                easing: F ? p.Oo : b.u4
                            },
                            delay: T ? F ? 0 : .5 * Y : Y
                        })
                    }, [T, K, F, E]);
                    let Q = (0, c.useSpring)({
                            "position-y": T && (D || F) ? F ? 1 : .5 : s,
                            config: {
                                tension: 400,
                                friction: 40
                            }
                        }),
                        $ = (0, c.useSpring)({
                            "position-y": D || F ? F ? .2 : .1 : 0,
                            config: {
                                tension: 400,
                                friction: 40
                            }
                        }),
                        ee = (0, c.useSpring)({
                            "position-x": F ? -.125 : 0,
                            "position-z": F ? -.175 : 0,
                            thickness: F ? .05 : 1,
                            onChange: e => {
                                let {
                                    value: t
                                } = e;
                                V.current.thickness = i.thickness * t.thickness, G.current = i.thickness * t.thickness
                            },
                            config: {
                                duration: F ? 1e3 : 200
                            },
                            delay: F ? 300 : 200
                        }),
                        et = (0, o.useRef)(),
                        en = (0, o.useRef)(new h.Color(...j));
                    (0, c.useSpring)({
                        color: F || !F && D ? t.bloomColor : j,
                        onChange: e => {
                            let {
                                value: t
                            } = e;
                            en.current = en.current.set(...t.color), et.current.color = en.current
                        },
                        config: {
                            tension: 400,
                            friction: 40
                        }
                    });
                    let er = (0, o.useRef)(null),
                        eo = (0, u.Z)(e => e.activeIndex),
                        [es, ei] = (0, c.useSpring)(() => ({})),
                        ea = (0, u.Z)(e => e.carouselDirection),
                        eu = (0, o.useRef)(!1),
                        el = (0, o.useRef)(!1),
                        ec = (0, o.useRef)(-1),
                        ep = () => {
                            eu.current = !1, el.current = !1, en.current.set(...j), et.current.color = en.current, z(P(t.logoName)), N(!1), u.Z.setState({
                                hasHovered: !1
                            }), em.current.position.z = 0
                        };
                    (0, o.useEffect)(() => {
                        if (-1 === eo || !F) {
                            ep();
                            return
                        }
                        if (eo > -1 && !eu.current) {
                            eu.current = !0;
                            return
                        }
                        return ei.start({
                            from: {
                                progress: 0
                            },
                            to: {
                                progress: 1
                            },
                            config: {
                                duration: 1e3
                            },
                            onStart: () => {
                                u.Z.setState({
                                    carouselState: "active"
                                })
                            },
                            onChange: e => {
                                let {
                                    value: t
                                } = e, n = t.progress, r = Math.abs((n - .5) * 2);
                                er.current.rotation.z = 2 * Math.PI * n * ea, er.current.scale.setScalar(.4 * r + .6), V.current.roughness = Math.pow(r, 6) * B.current + (1 - r) * .5, V.current.thickness = G.current + (1 - r) * 2, V.current.distortion = i.distortion * (1 - r), V.current.envMapIntensity = L.current + (1 - r) * .5, em.current.position.z = (1 - r) * .5, eu.current && n >= .5 && !el.current && (el.current = !0, en.current.set(...C[eo]), et.current.color = en.current, z(P(M[eo])))
                            },
                            onRest: () => {
                                el.current = !1, ec.current = eo, u.Z.setState({
                                    carouselState: "idle"
                                })
                            },
                            config: {
                                duration: 1e3,
                                easing: p.Oo
                            }
                        }), () => {}
                    }, [F, eo, ea, z]);
                    let em = (0, o.useRef)(),
                        eh = (0, o.useRef)({
                            x: 0,
                            y: 0
                        });
                    return (0, l.C)((e, t) => {
                        let {
                            clock: n
                        } = e;
                        F && em.current && (em.current.position.z = .025 * Math.sin(n.getElapsedTime()))
                    }), (0, r.jsx)(c.a.group, {
                        ref: er,
                        name: t.identifier,
                        ...Q,
                        ...t,
                        children: (0, r.jsx)("group", {
                            ref: em,
                            children: (0, r.jsxs)(H, {
                                bevelSegments: 4,
                                radius: n,
                                onPointerEnter: e => {
                                    T && (e.stopPropagation(), N(!0), u.Z.setState({
                                        hasHovered: !0
                                    }))
                                },
                                onPointerLeave: e => {
                                    N(!1), u.Z.setState({
                                        hasHovered: !1
                                    })
                                },
                                onClick: () => eu.current && ep(),
                                onPointerMove: e => {
                                    F && (eh.current.x = e.point.x, eh.current.y = e.point.z)
                                },
                                ...J,
                                children: [(0, r.jsx)(g.z, {
                                    ref: V,
                                    transmissionSampler: !0,
                                    ...i
                                }), (0, r.jsx)(v.b, {
                                    floatIntensity: F ? 0 : m,
                                    rotationIntensity: F ? 0 : m,
                                    floatSpeed: F ? .1 : y,
                                    children: (0, r.jsxs)(c.a.mesh, {
                                        scale: .5,
                                        "rotation-x": -.5 * Math.PI,
                                        ...ee,
                                        ...$,
                                        children: [(0, r.jsx)("planeGeometry", {
                                            args: [1, 1, 1]
                                        }), (0, r.jsx)("meshBasicMaterial", {
                                            ref: et,
                                            color: j,
                                            map: k,
                                            alphaToCoverage: !0
                                        })]
                                    })
                                })]
                            })
                        })
                    })
                },
                S = n(8727),
                R = n(3703),
                Z = n.n(R),
                I = n(5438),
                w = function(e) {
                    let {
                        args: [t = 1, n = 1, s = 1] = [],
                        radius: i = .05,
                        steps: a = 1,
                        smoothness: u = 4,
                        bevelSegments: l = 4,
                        creaseAngle: c = .4
                    } = e, p = o.useMemo(() => (function(e, t, n) {
                        let r = new h.Shape,
                            o = n - 1e-5;
                        return r.absarc(1e-5, 1e-5, 1e-5, -Math.PI / 2, -Math.PI, !0), r.absarc(1e-5, t - 2 * o, 1e-5, Math.PI, Math.PI / 2, !0), r.absarc(e - 2 * o, t - 2 * o, 1e-5, Math.PI / 2, 0, !0), r.absarc(e - 2 * o, 1e-5, 1e-5, 0, -Math.PI / 2, !0), r
                    })(t, n, i), [t, n, i]), m = o.useMemo(() => ({
                        depth: s - 2 * i,
                        bevelEnabled: !0,
                        bevelSegments: 2 * l,
                        steps: a,
                        bevelSize: i - 1e-5,
                        bevelThickness: i,
                        curveSegments: u
                    }), [s, i, u]), f = o.useRef(null);
                    return o.useLayoutEffect(() => {
                        f.current && (f.current.center(), (0, I.LZ)(f.current, c))
                    }, [p, m]), (0, r.jsx)("extrudeGeometry", {
                        ref: f,
                        args: [p, m]
                    })
                };
            let P = (e, t, n, r) => Math.sqrt(Math.pow(e - n, 2) + Math.pow(t - r, 2)),
                k = Array.from({
                    length: y.Dr.length
                }, (e, t) => t).sort(() => Math.random() - .5);

            function z(e) {
                let t = (0, o.useRef)(),
                    n = !!(0, u.Z)(e => e.selectedCube),
                    s = (0, u.Z)(e => e.hasSiteLoaded),
                    i = e.color,
                    a = "#050505",
                    p = (0, o.useRef)(new h.Color(i)),
                    m = (0, o.useRef)(Math.random()).current,
                    f = -1 - 4 * Math.PI * m,
                    d = [0, 0, 0],
                    x = [.5 * Math.PI * m, 0, 0],
                    g = Math.min(k[e.index], e.index * m),
                    v = k[e.index] + (n ? 1600 : 1e3),
                    [y, M] = (0, c.useSpring)(() => ({
                        "position-y": f,
                        rotation: x,
                        scale: 0,
                        color: a
                    }));
                (0, o.useEffect)(() => {
                    s && M.start({
                        "position-y": n ? f : 0,
                        rotation: n ? x : d,
                        scale: n ? 0 : 1,
                        color: n ? a : i,
                        onChange: e => {
                            let {
                                value: n
                            } = e;
                            p.current = p.current.set(n.color), t.current.color = p.current
                        },
                        config: {
                            duration: v,
                            easing: b.u4
                        },
                        delay: g
                    })
                }, [M, n, s]);
                let C = (0, o.useRef)();
                return (0, l.C)((t, n) => {
                    if (!C.current) return;
                    let r = P(e.pointerCoords.x, e.pointerCoords.y, C.current.position.x, C.current.position.z);
                    C.current.position.y = Z()(C.current.position.y, -.25 * Math.max(1 - .02 * Math.pow(r, 4), 0) - .1 * Math.max(1 - .001 * Math.pow(r, 4), 0), .1, n)
                }), (0, r.jsx)(c.a.group, {
                    ref: C,
                    ...e,
                    ...y,
                    children: (0, r.jsx)(S.K4, {
                        ref: t,
                        color: p.current
                    })
                })
            }
            var E = e => {
                    let {
                        pointerCoords: t
                    } = e, {
                        smoothness: n,
                        radius: s,
                        ...i
                    } = (0, a.M4)("material.solid", {
                        smoothness: {
                            value: 4,
                            min: 1,
                            max: 10
                        },
                        radius: {
                            value: .08,
                            min: 0,
                            max: .3,
                            step: .01
                        },
                        metalness: {
                            value: 1,
                            min: 0,
                            max: 1
                        }
                    }), {
                        color: l,
                        envMapIntensity: m,
                        roughness: h
                    } = (0, a.M4)("material.solid", {
                        color: "#271470",
                        roughness: {
                            value: .14,
                            min: 0,
                            max: 1
                        },
                        envMapIntensity: {
                            value: .33,
                            min: 0,
                            max: 1
                        }
                    }), f = (0, o.useRef)(), d = !!(0, u.Z)(e => e.selectedCube), x = (0, u.Z)(e => e.hasSiteLoaded), [g, v] = (0, c.useSpring)(() => ({
                        progress: 0
                    }));
                    (0, o.useEffect)(() => {
                        x && v.start({
                            progress: d ? 0 : 1,
                            onChange: e => {
                                let {
                                    value: t
                                } = e, n = t.progress;
                                f.current.envMapIntensity = m * Math.pow(n, 2), f.current.roughness = h * n + (1 - n)
                            },
                            config: {
                                duration: d ? 2400 : 1600,
                                easing: p.M4
                            },
                            delay: d ? 600 : 0
                        })
                    }, [v, d, x]);
                    let b = (0, u.Z)(e => e.isExpandedView),
                        M = (0, u.Z)(e => e.isDesktop) && b ? 0 : 1;
                    return (0, r.jsx)(r.Fragment, {
                        children: (0, r.jsxs)(S.EJ, {
                            limit: y.Dr.length,
                            children: [(0, r.jsx)(w, {
                                smoothness: n,
                                radius: s,
                                bevelSegments: 2
                            }), (0, r.jsx)(c.a.meshStandardMaterial, {
                                ref: f,
                                ...i
                            }), y.Dr.map((e, n) => (0, r.jsx)(z, {
                                index: n,
                                position: [e[0] - M, e[1], e[2]],
                                color: l,
                                pointerCoords: t
                            }, n))]
                        })
                    })
                },
                _ = e => {
                    let {
                        onPointerMove: t
                    } = e;
                    return (0, r.jsx)("group", {
                        "rotation-x": -(.5 * Math.PI),
                        "position-y": 1,
                        visible: !1,
                        children: (0, r.jsxs)("mesh", {
                            "position-x": 1,
                            onPointerMove: t,
                            children: [(0, r.jsx)("planeGeometry", {
                                args: [y.up.x, y.up.z]
                            }), (0, r.jsx)("meshBasicMaterial", {
                                wireframe: !0
                            })]
                        })
                    })
                };
            let F = (0, n(9137).g)({
                uPointer: [0, 0],
                uRatio: 1,
                uFocus: 0,
                uTime: 0
            }, "\n    varying vec2 vUv;\n\n    void main() {\n      vUv = uv;\n      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n    }\n  ", "\n    uniform vec2 uPointer;\n    uniform float uRatio;\n    uniform float uFocus;\n    uniform float uTime;\n    \n    varying vec2 vUv;\n\n    float noise(vec2 p) {\n      return fract(sin(dot(p, vec2(12.9898, 78.233)) * 43758.5453));\n    }\n    \n    void main() {\n      vec2 newUV = vec2(vUv.x - uPointer.x, vUv.y + uPointer.y) - vec2(0.5);\n      newUV *= 2.0;\n      newUV = abs(newUV);\n      newUV.x *= uRatio;\n\n      float strength = length(newUV) * (.2 +  uFocus * .8);\n      float v = smoothstep(.1, .8 - uFocus * .1, strength * .9 + abs(sin(uTime * .5)) * .1);\n\n      gl_FragColor = vec4(vec3(0.), v * (.2 + uFocus * .8));\n    }\n  ");
            (0, l.e)({
                VignetteMaterial: F
            });
            var T = e => {
                    let {
                        pointerCoords: t
                    } = e, n = (0, o.useRef)(), s = (0, o.useRef)({
                        x: 0,
                        y: 0
                    });
                    (0, l.C)((e, r) => {
                        let {
                            clock: o
                        } = e;
                        n.current && s.current && (s.current.x = Z()(s.current.x, t.x, .1, r), s.current.y = Z()(s.current.y, t.y + 1, .1, r), n.current.material.uPointer = [s.current.x / y.up.x, s.current.y / y.up.z], n.current.material.uTime = o.getElapsedTime())
                    });
                    let i = (0, u.Z)(e => e.hasHovered),
                        a = (0, u.Z)(e => e.selectedCube),
                        p = i && !a;
                    return (0, c.useSpring)({
                        focus: p ? 1 : 0,
                        onChange: e => {
                            let {
                                value: t
                            } = e;
                            n.current && (n.current.material.uFocus = t.focus)
                        },
                        config: {
                            friction: 120,
                            tension: p ? 300 : 100
                        }
                    }), (0, r.jsx)("group", {
                        "rotation-x": -(.5 * Math.PI),
                        "position-y": .91,
                        children: (0, r.jsxs)("mesh", {
                            ref: n,
                            children: [(0, r.jsx)("planeGeometry", {
                                args: [y.up.x, y.up.z]
                            }), (0, r.jsx)("vignetteMaterial", {
                                transparent: !0,
                                uRatio: y.up.x / y.up.z
                            }, F.key)]
                        })
                    })
                },
                D = n(3467),
                N = n(9139),
                V = () => {
                    let e = (0, a.M4)("post.bloom", {
                        intensity: {
                            value: 1,
                            min: 0,
                            max: 10
                        },
                        luminanceThreshold: {
                            value: .5,
                            min: 0,
                            max: 1
                        },
                        luminanceSmoothing: {
                            value: .03,
                            min: 0,
                            max: 1,
                            step: .01
                        },
                        levels: {
                            value: 8,
                            min: 0,
                            max: 10,
                            step: 1
                        },
                        radius: {
                            value: .6,
                            min: 0,
                            max: 1
                        }
                    });
                    return (0, r.jsx)(D.x, {
                        multisampling: 8,
                        disableNormalPass: !0,
                        children: (0, r.jsx)(N.d, {
                            mipmapBlur: !0,
                            ...e
                        })
                    })
                },
                U = () => {
                    let e = (0, a.M4)("spotlight", {
                            color: "#fff",
                            intensity: {
                                value: 0,
                                min: 0,
                                max: 100
                            },
                            angle: {
                                value: .15,
                                min: 0,
                                max: .25 * Math.PI
                            },
                            decay: {
                                value: 1.4,
                                min: 0,
                                max: 2
                            },
                            penumbra: {
                                value: .5,
                                min: 0,
                                max: 1
                            },
                            position: {
                                value: [-2, 20, 15]
                            }
                        }),
                        t = (0, o.useRef)(),
                        n = (0, u.Z)(e => e.selectedCube);
                    return (0, c.useSpring)({
                        progress: n ? 0 : 1,
                        config: {
                            duration: 1e3
                        },
                        onChange: n => {
                            let {
                                value: r
                            } = n;
                            t.current.intensity = e.intensity * r.progress
                        }
                    }), (0, l.C)((r, o) => {
                        let {
                            pointer: s
                        } = r;
                        n || (t.current.position.x = Z()(t.current.position.x, -(s.x - 1) * e.position[0] * 2, .1, o), t.current.position.z = Z()(t.current.position.z, -(s.y - 2) * e.position[2] * .5, .1, o))
                    }), (0, r.jsx)("spotLight", {
                        ref: t,
                        ...e
                    })
                },
                A = n(2314),
                O = n(9594);
            let B = e => {
                let {
                    label: t,
                    color: n,
                    intensity: s,
                    position: i,
                    onChange: u,
                    onPositionChange: l
                } = e, c = (0, o.useRef)(), p = (0, a.M4)("environment.".concat(t), {
                    color: n,
                    intensity: {
                        value: s,
                        min: 0,
                        max: 100,
                        step: .01
                    },
                    position: {
                        value: i
                    }
                });
                return (0, o.useEffect)(() => {
                    null == u || u(p)
                }, [p]), (0, r.jsx)(A.D, {
                    ref: c,
                    position: i,
                    ...p,
                    target: [0, 0, 0]
                })
            };
            var L = () => {
                    let {
                        useHDRI: e,
                        showBackground: t
                    } = (0, a.M4)("environment.global", {
                        useHDRI: !0,
                        showBackground: !1
                    }), [n, s] = (0, o.useState)(1);
                    return (0, r.jsxs)(O.qA, {
                        files: e ? "textures/42ND_STREET_1k_Edited_2.hdr" : null,
                        background: t,
                        frames: n,
                        resolution: 1024,
                        near: .1,
                        far: 100,
                        children: [(0, r.jsx)(B, {
                            label: "left",
                            color: "#94b2cb",
                            position: [-1, 0, -1],
                            intensity: 2.32,
                            onChange: () => s(n + 1)
                        }), (0, r.jsx)(B, {
                            label: "top",
                            color: "#494eff",
                            position: [-.3, -1, 0],
                            intensity: 0,
                            onChange: () => s(n + 1)
                        }), (0, r.jsx)(B, {
                            label: "bottom",
                            color: "#3236d1",
                            position: [-.2, .3, .2],
                            intensity: 1.54,
                            onChange: () => s(n + 1)
                        }), (0, r.jsx)(B, {
                            label: "right",
                            color: "#3dccff",
                            position: [.3, .28, -.2],
                            intensity: .5,
                            onChange: () => s(n + 1)
                        })]
                    }, e)
                },
                G = n(1163);
            let H = e => {
                let {
                    index: t,
                    identifier: n,
                    children: o
                } = e, s = (0, u.Z)(e => e.selectedCube), i = !s || (null == s ? void 0 : s.name) === n, a = e => {
                    e.stopPropagation();
                    let r = e.eventObject.children[0];
                    r.name = n, u.Z.setState({
                        selectedCube: s !== r ? r : null
                    }), u.Z.setState({
                        activeIndex: s !== r ? t : -1
                    })
                };
                return (0, r.jsx)("group", {
                    onClick: e => i && a(e),
                    children: o
                })
            };
            var q = () => {
                    let e = (0, u.Z)(e => e.selectedCube),
                        t = (0, o.useRef)({
                            x: -10,
                            y: -10
                        }).current,
                        {
                            route: n
                        } = (0, G.useRouter)(),
                        s = (0, u.Z)(e => e.isExpandedView),
                        i = (0, u.Z)(e => e.isDesktop) && s ? 0 : 1;
                    return (0, o.useEffect)(() => {
                        let e = y.Rt.find(e => "soul" === e.name);
                        if (e) {
                            let t = {
                                identifier: "".concat(e.name, "-5"),
                                name: e.identifier,
                                logoName: e.name,
                                position: [e.position[0] - i, e.position[1], e.position[2]],
                                bloomColor: e.bloomColor
                            };
                            "/soul" === n && (u.Z.setState({
                                selectedCube: t
                            }), u.Z.setState({
                                activeIndex: 5
                            }))
                        }
                    }, []), (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)(m, {}), (0, r.jsx)(_, {
                            onPointerMove: n => {
                                if ("mouse" === n.pointerType) {
                                    if (e) {
                                        t.x = -10, t.y = -10;
                                        return
                                    }
                                    t.x = n.point.x - .44, t.y = n.point.z - 1.2
                                }
                            }
                        }), (0, r.jsx)(T, {
                            pointerCoords: t
                        }), y.Rt.map((e, n) => (0, r.jsx)(H, {
                            index: n,
                            identifier: "".concat(e.name, "-").concat(n),
                            children: (0, r.jsx)(j, {
                                identifier: "".concat(e.name, "-").concat(n),
                                logoName: e.name,
                                position: [e.position[0] - i, e.position[1], e.position[2]],
                                bloomColor: e.bloomColor,
                                pointerCoords: t
                            })
                        }, n)), (0, r.jsx)(E, {
                            pointerCoords: t
                        }), (0, r.jsx)(L, {}), (0, r.jsx)(U, {}), (0, r.jsx)(V, {})]
                    })
                },
                W = n(9524),
                X = n.n(W),
                Y = e => {
                    let { ...t
                    } = e, {
                        dpr: n,
                        bgColor: l
                    } = (0, a.M4)({
                        dpr: {
                            value: 2,
                            min: 1,
                            max: 2
                        },
                        bgColor: "#050505"
                    }), c = (0, u.Z)(e => e.isExpandedView), p = c ? { ...t
                    } : {};
                    return (0, r.jsxs)("div", {
                        className: X().canvasOuter,
                        children: [(0, r.jsx)("div", {
                            className: X().mobileOffset
                        }), (0, r.jsxs)("div", {
                            className: X().canvasWrapper,
                            children: [(0, r.jsx)(a.Zf, {
                                hidden: !0
                            }), (0, r.jsxs)(s.Xz, {
                                dpr: [1, n],
                                gl: {
                                    alpha: !1,
                                    stencil: !1,
                                    depth: !1,
                                    antialias: !1
                                },
                                camera: {
                                    position: [15, 50, 30],
                                    fov: 1,
                                    zoom: .2,
                                    near: .1,
                                    far: 100
                                },
                                ...p,
                                onCreated: () => {
                                    u.Z.setState({
                                        selectedCube: null
                                    }), u.Z.setState({
                                        activeIndex: -1
                                    })
                                },
                                children: [(0, r.jsx)("color", {
                                    attach: "background",
                                    args: [l]
                                }), (0, r.jsx)(o.Suspense, {
                                    fallback: null,
                                    children: (0, r.jsx)(q, {})
                                }), (0, r.jsx)(i.q, {
                                    all: !0
                                })]
                            }, c.toString())]
                        })]
                    })
                }
        },
        1228: function(e, t, n) {
            "use strict";
            n.d(t, {
                Dr: function() {
                    return a
                },
                Rt: function() {
                    return i
                },
                up: function() {
                    return l
                }
            });
            var r = n(2370),
                o = n.n(r);
            let s = [1.5, 1.5, 1.5],
                i = [{
                    name: "tech",
                    position: [0, 0, 1],
                    bloomColor: s
                }, {
                    name: "marketing",
                    position: [2, 0, 1],
                    bloomColor: s
                }, {
                    name: "design",
                    position: [1, 0, 0],
                    bloomColor: s
                }, {
                    name: "events",
                    position: [3, 0, 0],
                    bloomColor: s
                }, {
                    name: "pr",
                    position: [0, 0, -1],
                    bloomColor: s
                }, {
                    name: "content",
                    position: [1, 0, -2],
                    bloomColor: s
                }, {
                    name: "finance",
                    position: [3, 0, -2],
                    bloomColor: s
                }],
                a = [],
                u = i.map(e => e.position),
                l = {
                    x: Math.abs(-6) + Math.abs(8) + 1,
                    z: Math.abs(5) + Math.abs(-5) + 1
                };
            for (let e = -6; e <= 8; e++)
                for (let t = 5; t >= -5; t--) {
                    let n = !1;
                    for (let r = 0; r < u.length; r++)
                        if (e === u[r][0] && t === u[r][2]) {
                            n = !0;
                            break
                        }
                    n || a.push([e, 0, t])
                }
        },
        9524: function(e) {
            e.exports = {
                canvasOuter: "AppCanvas_canvasOuter__TNiGF",
                mobileOffset: "AppCanvas_mobileOffset__xD0TB",
                canvasWrapper: "AppCanvas_canvasWrapper__JvQ8x"
            }
        }
    }
]);