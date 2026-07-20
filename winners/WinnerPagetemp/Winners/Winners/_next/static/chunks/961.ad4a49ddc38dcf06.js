(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [961], {
        3703: function(e, t, r) {
            let n = r(4450);
            e.exports = function(e, t, r, i, o = 60) {
                return void 0 === i ? n(e, t, r) : n(e, t, 1 - Math.pow(1 - r, i / (1 / o)))
            }
        },
        1314: function(e, t, r) {
            "use strict";
            r.d(t, {
                He: function() {
                    return u
                },
                Ld: function() {
                    return x
                },
                eC: function() {
                    return d
                },
                f3: function() {
                    return s
                },
                iG: function() {
                    return f
                },
                sb: function() {
                    return v
                },
                ys: function() {
                    return l
                }
            });
            var n = r(1132),
                i = r(7294);
            let o = Symbol.for("Animated:node"),
                a = e => !!e && e[o] === e,
                l = e => e && e[o],
                s = (e, t) => (0, n.dE)(e, o, t),
                u = e => e && e[o] && e[o].getPayload();
            class c {
                constructor() {
                    this.payload = void 0, s(this, this)
                }
                getPayload() {
                    return this.payload || []
                }
            }
            class f extends c {
                constructor(e) {
                    super(), this.done = !0, this.elapsedTime = void 0, this.lastPosition = void 0, this.lastVelocity = void 0, this.v0 = void 0, this.durationProgress = 0, this._value = e, n.is.num(this._value) && (this.lastPosition = this._value)
                }
                static create(e) {
                    return new f(e)
                }
                getPayload() {
                    return [this]
                }
                getValue() {
                    return this._value
                }
                setValue(e, t) {
                    return n.is.num(e) && (this.lastPosition = e, t && (e = Math.round(e / t) * t, this.done && (this.lastPosition = e))), this._value !== e && (this._value = e, !0)
                }
                reset() {
                    let {
                        done: e
                    } = this;
                    this.done = !1, n.is.num(this._value) && (this.elapsedTime = 0, this.durationProgress = 0, this.lastPosition = this._value, e && (this.lastVelocity = null), this.v0 = null)
                }
            }
            class d extends f {
                constructor(e) {
                    super(0), this._string = null, this._toString = void 0, this._toString = (0, n.mD)({
                        output: [e, e]
                    })
                }
                static create(e) {
                    return new d(e)
                }
                getValue() {
                    let e = this._string;
                    return null == e ? this._string = this._toString(this._value) : e
                }
                setValue(e) {
                    if (n.is.str(e)) {
                        if (e == this._string) return !1;
                        this._string = e, this._value = 1
                    } else {
                        if (!super.setValue(e)) return !1;
                        this._string = null
                    }
                    return !0
                }
                reset(e) {
                    e && (this._toString = (0, n.mD)({
                        output: [this.getValue(), e]
                    })), this._value = 0, super.reset()
                }
            }
            let h = {
                dependencies: null
            };
            class p extends c {
                constructor(e) {
                    super(), this.source = e, this.setValue(e)
                }
                getValue(e) {
                    let t = {};
                    return (0, n.rU)(this.source, (r, i) => {
                        a(r) ? t[i] = r.getValue(e) : (0, n.j$)(r) ? t[i] = (0, n.je)(r) : e || (t[i] = r)
                    }), t
                }
                setValue(e) {
                    this.source = e, this.payload = this._makePayload(e)
                }
                reset() {
                    this.payload && (0, n.S6)(this.payload, e => e.reset())
                }
                _makePayload(e) {
                    if (e) {
                        let t = new Set;
                        return (0, n.rU)(e, this._addToPayload, t), Array.from(t)
                    }
                }
                _addToPayload(e) {
                    h.dependencies && (0, n.j$)(e) && h.dependencies.add(e);
                    let t = u(e);
                    t && (0, n.S6)(t, e => this.add(e))
                }
            }
            class m extends p {
                constructor(e) {
                    super(e)
                }
                static create(e) {
                    return new m(e)
                }
                getValue() {
                    return this.source.map(e => e.getValue())
                }
                setValue(e) {
                    let t = this.getPayload();
                    return e.length == t.length ? t.map((t, r) => t.setValue(e[r])).some(Boolean) : (super.setValue(e.map(g)), !0)
                }
            }

            function g(e) {
                return ((0, n.Df)(e) ? d : f).create(e)
            }

            function v(e) {
                let t = l(e);
                return t ? t.constructor : n.is.arr(e) ? m : (0, n.Df)(e) ? d : f
            }

            function b() {
                return (b = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(this, arguments)
            }
            let y = (e, t) => {
                let r = !n.is.fun(e) || e.prototype && e.prototype.isReactComponent;
                return (0, i.forwardRef)((o, a) => {
                    let l = (0, i.useRef)(null),
                        s = r && (0, i.useCallback)(e => {
                            l.current = (a && (n.is.fun(a) ? a(e) : a.current = e), e)
                        }, [a]),
                        [u, c] = function(e, t) {
                            let r = new Set;
                            return h.dependencies = r, e.style && (e = b({}, e, {
                                style: t.createAnimatedStyle(e.style)
                            })), e = new p(e), h.dependencies = null, [e, r]
                        }(o, t),
                        f = (0, n.NW)(),
                        d = () => {
                            let e = l.current;
                            (!r || e) && !1 === (!!e && t.applyAnimatedValues(e, u.getValue(!0))) && f()
                        },
                        m = new w(d, c),
                        g = (0, i.useRef)();
                    (0, n.LI)(() => (g.current = m, (0, n.S6)(c, e => (0, n.UI)(e, m)), () => {
                        g.current && ((0, n.S6)(g.current.deps, e => (0, n.iL)(e, g.current)), n.Wn.cancel(g.current.update))
                    })), (0, i.useEffect)(d, []), (0, n.tf)(() => () => {
                        let e = g.current;
                        (0, n.S6)(e.deps, t => (0, n.iL)(t, e))
                    });
                    let v = t.getComponentProps(u.getValue());
                    return i.createElement(e, b({}, v, {
                        ref: s
                    }))
                })
            };
            class w {
                constructor(e, t) {
                    this.update = e, this.deps = t
                }
                eventObserved(e) {
                    "change" == e.type && n.Wn.write(this.update)
                }
            }
            let E = Symbol.for("AnimatedComponent"),
                x = (e, {
                    applyAnimatedValues: t = () => !1,
                    createAnimatedStyle: r = e => new p(e),
                    getComponentProps: i = e => e
                } = {}) => {
                    let o = {
                            applyAnimatedValues: t,
                            createAnimatedStyle: r,
                            getComponentProps: i
                        },
                        a = e => {
                            let t = S(e) || "Anonymous";
                            return (e = n.is.str(e) ? a[e] || (a[e] = y(e, o)) : e[E] || (e[E] = y(e, o))).displayName = `Animated(${t})`, e
                        };
                    return (0, n.rU)(e, (t, r) => {
                        n.is.arr(e) && (r = S(t)), a[r] = a(t)
                    }), {
                        animated: a
                    }
                },
                S = e => n.is.str(e) ? e : e && n.is.str(e.displayName) ? e.displayName : n.is.fun(e) && e.name || null
        },
        4928: function(e, t, r) {
            "use strict";
            let n;
            r.d(t, {
                Globals: function() {
                    return a.OH
                },
                useSpring: function() {
                    return ed
                }
            });
            var i, o, a = r(1132),
                l = r(7294),
                s = r(1314);

            function u() {
                return (u = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(this, arguments)
            }

            function c(e, ...t) {
                return a.is.fun(e) ? e(...t) : e
            }
            let f = (e, t) => !0 === e || !!(t && e && (a.is.fun(e) ? e(t) : (0, a.qo)(e).includes(t))),
                d = (e, t) => a.is.obj(e) ? t && e[t] : e,
                h = (e, t) => !0 === e.default ? e[t] : e.default ? e.default[t] : void 0,
                p = e => e,
                m = (e, t = p) => {
                    let r = g;
                    e.default && !0 !== e.default && (r = Object.keys(e = e.default));
                    let n = {};
                    for (let i of r) {
                        let r = t(e[i], i);
                        a.is.und(r) || (n[i] = r)
                    }
                    return n
                },
                g = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"],
                v = {
                    config: 1,
                    from: 1,
                    to: 1,
                    ref: 1,
                    loop: 1,
                    reset: 1,
                    pause: 1,
                    cancel: 1,
                    reverse: 1,
                    immediate: 1,
                    default: 1,
                    delay: 1,
                    onProps: 1,
                    onStart: 1,
                    onChange: 1,
                    onPause: 1,
                    onResume: 1,
                    onRest: 1,
                    onResolve: 1,
                    items: 1,
                    trail: 1,
                    sort: 1,
                    expires: 1,
                    initial: 1,
                    enter: 1,
                    update: 1,
                    leave: 1,
                    children: 1,
                    onDestroyed: 1,
                    keys: 1,
                    callId: 1,
                    parentId: 1
                };

            function b(e) {
                let t = function(e) {
                    let t = {},
                        r = 0;
                    if ((0, a.rU)(e, (e, n) => {
                            !v[n] && (t[n] = e, r++)
                        }), r) return t
                }(e);
                if (t) {
                    let r = {
                        to: t
                    };
                    return (0, a.rU)(e, (e, n) => n in t || (r[n] = e)), r
                }
                return u({}, e)
            }

            function y(e) {
                return e = (0, a.je)(e), a.is.arr(e) ? e.map(y) : (0, a.Df)(e) ? a.OH.createStringInterpolator({
                    range: [0, 1],
                    output: [e, e]
                })(1) : e
            }

            function w(e) {
                return a.is.fun(e) || a.is.arr(e) && a.is.obj(e[0])
            }
            let E = u({}, {
                tension: 170,
                friction: 26
            }, {
                mass: 1,
                damping: 1,
                easing: a.Z5.linear,
                clamp: !1
            });
            class x {
                constructor() {
                    this.tension = void 0, this.friction = void 0, this.frequency = void 0, this.damping = void 0, this.mass = void 0, this.velocity = 0, this.restVelocity = void 0, this.precision = void 0, this.progress = void 0, this.duration = void 0, this.easing = void 0, this.clamp = void 0, this.bounce = void 0, this.decay = void 0, this.round = void 0, Object.assign(this, E)
                }
            }

            function S(e, t) {
                if (a.is.und(t.decay)) {
                    let r = !a.is.und(t.tension) || !a.is.und(t.friction);
                    !r && a.is.und(t.frequency) && a.is.und(t.damping) && a.is.und(t.mass) || (e.duration = void 0, e.decay = void 0), r && (e.frequency = void 0)
                } else e.duration = void 0
            }
            let k = [];
            class _ {
                constructor() {
                    this.changed = !1, this.values = k, this.toValues = null, this.fromValues = k, this.to = void 0, this.from = void 0, this.config = new x, this.immediate = !1
                }
            }

            function C(e, {
                key: t,
                props: r,
                defaultProps: n,
                state: i,
                actions: o
            }) {
                return new Promise((l, s) => {
                    var d;
                    let h, p;
                    let m = f(null != (d = r.cancel) ? d : null == n ? void 0 : n.cancel, t);
                    if (m) b();
                    else {
                        a.is.und(r.pause) || (i.paused = f(r.pause, t));
                        let e = null == n ? void 0 : n.pause;
                        !0 !== e && (e = i.paused || f(e, t)), h = c(r.delay || 0, t), e ? (i.resumeQueue.add(v), o.pause()) : (o.resume(), v())
                    }

                    function g() {
                        i.resumeQueue.add(v), i.timeouts.delete(p), p.cancel(), h = p.time - a.Wn.now()
                    }

                    function v() {
                        h > 0 && !a.OH.skipAnimation ? (i.delayed = !0, p = a.Wn.setTimeout(b, h), i.pauseQueue.add(g), i.timeouts.add(p)) : b()
                    }

                    function b() {
                        i.delayed && (i.delayed = !1), i.pauseQueue.delete(g), i.timeouts.delete(p), e <= (i.cancelId || 0) && (m = !0);
                        try {
                            o.start(u({}, r, {
                                callId: e,
                                cancel: m
                            }), l)
                        } catch (e) {
                            s(e)
                        }
                    }
                })
            }
            let O = (e, t) => 1 == t.length ? t[0] : t.some(e => e.cancelled) ? T(e.get()) : t.every(e => e.noop) ? R(e.get()) : P(e.get(), t.every(e => e.finished)),
                R = e => ({
                    value: e,
                    noop: !0,
                    finished: !0,
                    cancelled: !1
                }),
                P = (e, t, r = !1) => ({
                    value: e,
                    finished: t,
                    cancelled: r
                }),
                T = e => ({
                    value: e,
                    cancelled: !0,
                    finished: !1
                });

            function M(e, t, r, n) {
                let {
                    callId: i,
                    parentId: o,
                    onRest: l
                } = t, {
                    asyncTo: s,
                    promise: c
                } = r;
                return o || e !== s || t.reset ? r.promise = (async () => {
                    let f, d, h;
                    r.asyncId = i, r.asyncTo = e;
                    let p = m(t, (e, t) => "onRest" === t ? void 0 : e),
                        g = new Promise((e, t) => (f = e, d = t)),
                        v = e => {
                            let t = i <= (r.cancelId || 0) && T(n) || i !== r.asyncId && P(n, !1);
                            if (t) throw e.result = t, d(e), e
                        },
                        b = (e, t) => {
                            let o = new A,
                                l = new I;
                            return (async () => {
                                if (a.OH.skipAnimation) throw $(r), l.result = P(n, !1), d(l), l;
                                v(o);
                                let s = a.is.obj(e) ? u({}, e) : u({}, t, {
                                    to: e
                                });
                                s.parentId = i, (0, a.rU)(p, (e, t) => {
                                    a.is.und(s[t]) && (s[t] = e)
                                });
                                let c = await n.start(s);
                                return v(o), r.paused && await new Promise(e => {
                                    r.resumeQueue.add(e)
                                }), c
                            })()
                        };
                    if (a.OH.skipAnimation) return $(r), P(n, !1);
                    try {
                        let t;
                        t = a.is.arr(e) ? (async e => {
                            for (let t of e) await b(t)
                        })(e) : Promise.resolve(e(b, n.stop.bind(n))), await Promise.all([t.then(f), g]), h = P(n.get(), !0, !1)
                    } catch (e) {
                        if (e instanceof A) h = e.result;
                        else if (e instanceof I) h = e.result;
                        else throw e
                    } finally {
                        i == r.asyncId && (r.asyncId = o, r.asyncTo = o ? s : void 0, r.promise = o ? c : void 0)
                    }
                    return a.is.fun(l) && a.Wn.batchedUpdates(() => {
                        l(h, n, n.item)
                    }), h
                })() : c
            }

            function $(e, t) {
                (0, a.yl)(e.timeouts, e => e.cancel()), e.pauseQueue.clear(), e.resumeQueue.clear(), e.asyncId = e.asyncTo = e.promise = void 0, t && (e.cancelId = t)
            }
            class A extends Error {
                constructor() {
                    super("An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise."), this.result = void 0
                }
            }
            class I extends Error {
                constructor() {
                    super("SkipAnimationSignal"), this.result = void 0
                }
            }
            let j = e => e instanceof L,
                D = 1;
            class L extends a.B0 {
                constructor(...e) {
                    super(...e), this.id = D++, this.key = void 0, this._priority = 0
                }
                get priority() {
                    return this._priority
                }
                set priority(e) {
                    this._priority != e && (this._priority = e, this._onPriorityChange(e))
                }
                get() {
                    let e = (0, s.ys)(this);
                    return e && e.getValue()
                }
                to(...e) {
                    return a.OH.to(this, e)
                }
                interpolate(...e) {
                    return (0, a.LW)(), a.OH.to(this, e)
                }
                toJSON() {
                    return this.get()
                }
                observerAdded(e) {
                    1 == e && this._attach()
                }
                observerRemoved(e) {
                    0 == e && this._detach()
                }
                _attach() {}
                _detach() {}
                _onChange(e, t = !1) {
                    (0, a.k0)(this, {
                        type: "change",
                        parent: this,
                        value: e,
                        idle: t
                    })
                }
                _onPriorityChange(e) {
                    this.idle || a.fT.sort(this), (0, a.k0)(this, {
                        type: "priority",
                        parent: this,
                        priority: e
                    })
                }
            }
            let z = Symbol.for("SpringPhase"),
                N = e => (1 & e[z]) > 0,
                F = e => (2 & e[z]) > 0,
                B = e => (4 & e[z]) > 0,
                U = (e, t) => t ? e[z] |= 3 : e[z] &= -3,
                H = (e, t) => t ? e[z] |= 4 : e[z] &= -5;
            class W extends L {
                constructor(e, t) {
                    if (super(), this.key = void 0, this.animation = new _, this.queue = void 0, this.defaultProps = {}, this._state = {
                            paused: !1,
                            delayed: !1,
                            pauseQueue: new Set,
                            resumeQueue: new Set,
                            timeouts: new Set
                        }, this._pendingCalls = new Set, this._lastCallId = 0, this._lastToId = 0, this._memoizedDuration = 0, !a.is.und(e) || !a.is.und(t)) {
                        let r = a.is.obj(e) ? u({}, e) : u({}, t, {
                            from: e
                        });
                        a.is.und(r.default) && (r.default = !0), this.start(r)
                    }
                }
                get idle() {
                    return !(F(this) || this._state.asyncTo) || B(this)
                }
                get goal() {
                    return (0, a.je)(this.animation.to)
                }
                get velocity() {
                    let e = (0, s.ys)(this);
                    return e instanceof s.iG ? e.lastVelocity || 0 : e.getPayload().map(e => e.lastVelocity || 0)
                }
                get hasAnimated() {
                    return N(this)
                }
                get isAnimating() {
                    return F(this)
                }
                get isPaused() {
                    return B(this)
                }
                get isDelayed() {
                    return this._state.delayed
                }
                advance(e) {
                    let t = !0,
                        r = !1,
                        n = this.animation,
                        {
                            config: i,
                            toValues: o
                        } = n,
                        l = (0, s.He)(n.to);
                    !l && (0, a.j$)(n.to) && (o = (0, a.qo)((0, a.je)(n.to))), n.values.forEach((u, c) => {
                        if (u.done) return;
                        let f = u.constructor == s.eC ? 1 : l ? l[c].lastPosition : o[c],
                            d = n.immediate,
                            h = f;
                        if (!d) {
                            let t;
                            if (h = u.lastPosition, i.tension <= 0) {
                                u.done = !0;
                                return
                            }
                            let r = u.elapsedTime += e,
                                o = n.fromValues[c],
                                l = null != u.v0 ? u.v0 : u.v0 = a.is.arr(i.velocity) ? i.velocity[c] : i.velocity,
                                s = i.precision || (o == f ? .005 : Math.min(1, .001 * Math.abs(f - o)));
                            if (a.is.und(i.duration)) {
                                if (i.decay) {
                                    let e = !0 === i.decay ? .998 : i.decay,
                                        n = Math.exp(-(1 - e) * r);
                                    h = o + l / (1 - e) * (1 - n), d = Math.abs(u.lastPosition - h) <= s, t = l * n
                                } else {
                                    t = null == u.lastVelocity ? l : u.lastVelocity;
                                    let r = i.restVelocity || s / 10,
                                        n = i.clamp ? 0 : i.bounce,
                                        c = !a.is.und(n),
                                        p = o == f ? u.v0 > 0 : o < f,
                                        m = Math.ceil(e / 1);
                                    for (let e = 0; e < m && !(!(Math.abs(t) > r) && (d = Math.abs(f - h) <= s)); ++e) {
                                        c && (h == f || h > f == p) && (t = -t * n, h = f);
                                        let e = (-(1e-6 * i.tension) * (h - f) + -(.001 * i.friction) * t) / i.mass;
                                        t += 1 * e, h += 1 * t
                                    }
                                }
                            } else {
                                let n = 1;
                                i.duration > 0 && (this._memoizedDuration !== i.duration && (this._memoizedDuration = i.duration, u.durationProgress > 0 && (u.elapsedTime = i.duration * u.durationProgress, r = u.elapsedTime += e)), n = (n = (i.progress || 0) + r / this._memoizedDuration) > 1 ? 1 : n < 0 ? 0 : n, u.durationProgress = n), t = ((h = o + i.easing(n) * (f - o)) - u.lastPosition) / e, d = 1 == n
                            }
                            u.lastVelocity = t, Number.isNaN(h) && (console.warn("Got NaN while animating:", this), d = !0)
                        }
                        l && !l[c].done && (d = !1), d ? u.done = !0 : t = !1, u.setValue(h, i.round) && (r = !0)
                    });
                    let u = (0, s.ys)(this),
                        c = u.getValue();
                    if (t) {
                        let e = (0, a.je)(n.to);
                        (c !== e || r) && !i.decay ? (u.setValue(e), this._onChange(e)) : r && i.decay && this._onChange(c), this._stop()
                    } else r && this._onChange(c)
                }
                set(e) {
                    return a.Wn.batchedUpdates(() => {
                        this._stop(), this._focus(e), this._set(e)
                    }), this
                }
                pause() {
                    this._update({
                        pause: !0
                    })
                }
                resume() {
                    this._update({
                        pause: !1
                    })
                }
                finish() {
                    if (F(this)) {
                        let {
                            to: e,
                            config: t
                        } = this.animation;
                        a.Wn.batchedUpdates(() => {
                            this._onStart(), t.decay || this._set(e, !1), this._stop()
                        })
                    }
                    return this
                }
                update(e) {
                    return (this.queue || (this.queue = [])).push(e), this
                }
                start(e, t) {
                    let r;
                    return a.is.und(e) ? (r = this.queue || [], this.queue = []) : r = [a.is.obj(e) ? e : u({}, t, {
                        to: e
                    })], Promise.all(r.map(e => this._update(e))).then(e => O(this, e))
                }
                stop(e) {
                    let {
                        to: t
                    } = this.animation;
                    return this._focus(this.get()), $(this._state, e && this._lastCallId), a.Wn.batchedUpdates(() => this._stop(t, e)), this
                }
                reset() {
                    this._update({
                        reset: !0
                    })
                }
                eventObserved(e) {
                    "change" == e.type ? this._start() : "priority" == e.type && (this.priority = e.priority + 1)
                }
                _prepareNode(e) {
                    let t = this.key || "",
                        {
                            to: r,
                            from: n
                        } = e;
                    (null == (r = a.is.obj(r) ? r[t] : r) || w(r)) && (r = void 0), null == (n = a.is.obj(n) ? n[t] : n) && (n = void 0);
                    let i = {
                        to: r,
                        from: n
                    };
                    return N(this) || (e.reverse && ([r, n] = [n, r]), n = (0, a.je)(n), a.is.und(n) ? (0, s.ys)(this) || this._set(r) : this._set(n)), i
                }
                _update(e, t) {
                    let r = u({}, e),
                        {
                            key: n,
                            defaultProps: i
                        } = this;
                    r.default && Object.assign(i, m(r, (e, t) => /^on/.test(t) ? d(e, n) : e)), Z(this, r, "onProps"), X(this, "onProps", r, this);
                    let o = this._prepareNode(r);
                    if (Object.isFrozen(this)) throw Error("Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?");
                    let l = this._state;
                    return C(++this._lastCallId, {
                        key: n,
                        props: r,
                        defaultProps: i,
                        state: l,
                        actions: {
                            pause: () => {
                                B(this) || (H(this, !0), (0, a.bl)(l.pauseQueue), X(this, "onPause", P(this, V(this, this.animation.to)), this))
                            },
                            resume: () => {
                                B(this) && (H(this, !1), F(this) && this._resume(), (0, a.bl)(l.resumeQueue), X(this, "onResume", P(this, V(this, this.animation.to)), this))
                            },
                            start: this._merge.bind(this, o)
                        }
                    }).then(e => {
                        if (r.loop && e.finished && !(t && e.noop)) {
                            let e = q(r);
                            if (e) return this._update(e, !0)
                        }
                        return e
                    })
                }
                _merge(e, t, r) {
                    if (t.cancel) return this.stop(!0), r(T(this));
                    let n = !a.is.und(e.to),
                        i = !a.is.und(e.from);
                    if (n || i) {
                        if (!(t.callId > this._lastToId)) return r(T(this));
                        this._lastToId = t.callId
                    }
                    let {
                        key: o,
                        defaultProps: l,
                        animation: d
                    } = this, {
                        to: h,
                        from: p
                    } = d, {
                        to: m = h,
                        from: g = p
                    } = e;
                    i && !n && (!t.default || a.is.und(m)) && (m = g), t.reverse && ([m, g] = [g, m]);
                    let v = !(0, a.Xy)(g, p);
                    v && (d.from = g), g = (0, a.je)(g);
                    let b = !(0, a.Xy)(m, h);
                    b && this._focus(m);
                    let x = w(t.to),
                        {
                            config: k
                        } = d,
                        {
                            decay: _,
                            velocity: C
                        } = k;
                    (n || i) && (k.velocity = 0), t.config && !x && function(e, t, r) {
                        for (let n in r && (S(r = u({}, r), t), t = u({}, r, t)), S(e, t), Object.assign(e, t), E) null == e[n] && (e[n] = E[n]);
                        let {
                            mass: n,
                            frequency: i,
                            damping: o
                        } = e;
                        a.is.und(i) || (i < .01 && (i = .01), o < 0 && (o = 0), e.tension = Math.pow(2 * Math.PI / i, 2) * n, e.friction = 4 * Math.PI * o * n / i)
                    }(k, c(t.config, o), t.config !== l.config ? c(l.config, o) : void 0);
                    let O = (0, s.ys)(this);
                    if (!O || a.is.und(m)) return r(P(this, !0));
                    let $ = a.is.und(t.reset) ? i && !t.default : !a.is.und(g) && f(t.reset, o),
                        A = $ ? g : this.get(),
                        I = y(m),
                        j = a.is.num(I) || a.is.arr(I) || (0, a.Df)(I),
                        D = !x && (!j || f(l.immediate || t.immediate, o));
                    if (b) {
                        let e = (0, s.sb)(m);
                        if (e !== O.constructor) {
                            if (D) O = this._set(I);
                            else throw Error(`Cannot animate between ${O.constructor.name} and ${e.name}, as the "to" prop suggests`)
                        }
                    }
                    let L = O.constructor,
                        z = (0, a.j$)(m),
                        B = !1;
                    if (!z) {
                        let e = $ || !N(this) && v;
                        (b || e) && (z = !(B = (0, a.Xy)(y(A), I))), ((0, a.Xy)(d.immediate, D) || D) && (0, a.Xy)(k.decay, _) && (0, a.Xy)(k.velocity, C) || (z = !0)
                    }
                    if (B && F(this) && (d.changed && !$ ? z = !0 : z || this._stop(h)), !x && ((z || (0, a.j$)(h)) && (d.values = O.getPayload(), d.toValues = (0, a.j$)(m) ? null : L == s.eC ? [1] : (0, a.qo)(I)), d.immediate == D || (d.immediate = D, D || $ || this._set(h)), z)) {
                        let {
                            onRest: e
                        } = d;
                        (0, a.S6)(Y, e => Z(this, t, e));
                        let n = P(this, V(this, h));
                        (0, a.bl)(this._pendingCalls, n), this._pendingCalls.add(r), d.changed && a.Wn.batchedUpdates(() => {
                            d.changed = !$, null == e || e(n, this), $ ? c(l.onRest, n) : null == d.onStart || d.onStart(n, this)
                        })
                    }
                    $ && this._set(A), x ? r(M(t.to, t, this._state, this)) : z ? this._start() : F(this) && !b ? this._pendingCalls.add(r) : r(R(A))
                }
                _focus(e) {
                    let t = this.animation;
                    e !== t.to && ((0, a.Ll)(this) && this._detach(), t.to = e, (0, a.Ll)(this) && this._attach())
                }
                _attach() {
                    let e = 0,
                        {
                            to: t
                        } = this.animation;
                    (0, a.j$)(t) && ((0, a.UI)(t, this), j(t) && (e = t.priority + 1)), this.priority = e
                }
                _detach() {
                    let {
                        to: e
                    } = this.animation;
                    (0, a.j$)(e) && (0, a.iL)(e, this)
                }
                _set(e, t = !0) {
                    let r = (0, a.je)(e);
                    if (!a.is.und(r)) {
                        let e = (0, s.ys)(this);
                        if (!e || !(0, a.Xy)(r, e.getValue())) {
                            let n = (0, s.sb)(r);
                            e && e.constructor == n ? e.setValue(r) : (0, s.f3)(this, n.create(r)), e && a.Wn.batchedUpdates(() => {
                                this._onChange(r, t)
                            })
                        }
                    }
                    return (0, s.ys)(this)
                }
                _onStart() {
                    let e = this.animation;
                    e.changed || (e.changed = !0, X(this, "onStart", P(this, V(this, e.to)), this))
                }
                _onChange(e, t) {
                    t || (this._onStart(), c(this.animation.onChange, e, this)), c(this.defaultProps.onChange, e, this), super._onChange(e, t)
                }
                _start() {
                    let e = this.animation;
                    (0, s.ys)(this).reset((0, a.je)(e.to)), e.immediate || (e.fromValues = e.values.map(e => e.lastPosition)), F(this) || (U(this, !0), B(this) || this._resume())
                }
                _resume() {
                    a.OH.skipAnimation ? this.finish() : a.fT.start(this)
                }
                _stop(e, t) {
                    if (F(this)) {
                        U(this, !1);
                        let r = this.animation;
                        (0, a.S6)(r.values, e => {
                            e.done = !0
                        }), r.toValues && (r.onChange = r.onPause = r.onResume = void 0), (0, a.k0)(this, {
                            type: "idle",
                            parent: this
                        });
                        let n = t ? T(this.get()) : P(this.get(), V(this, null != e ? e : r.to));
                        (0, a.bl)(this._pendingCalls, n), r.changed && (r.changed = !1, X(this, "onRest", n, this))
                    }
                }
            }

            function V(e, t) {
                let r = y(t),
                    n = y(e.get());
                return (0, a.Xy)(n, r)
            }

            function q(e, t = e.loop, r = e.to) {
                let n = c(t);
                if (n) {
                    let i = !0 !== n && b(n),
                        o = (i || e).reverse,
                        a = !i || i.reset;
                    return G(u({}, e, {
                        loop: t,
                        default: !1,
                        pause: void 0,
                        to: !o || w(r) ? r : void 0,
                        from: a ? e.from : void 0,
                        reset: a
                    }, i))
                }
            }

            function G(e) {
                let {
                    to: t,
                    from: r
                } = e = b(e), n = new Set;
                return a.is.obj(t) && K(t, n), a.is.obj(r) && K(r, n), e.keys = n.size ? Array.from(n) : null, e
            }

            function K(e, t) {
                (0, a.rU)(e, (e, r) => null != e && t.add(r))
            }
            let Y = ["onStart", "onRest", "onChange", "onPause", "onResume"];

            function Z(e, t, r) {
                e.animation[r] = t[r] !== h(t, r) ? d(t[r], e.key) : void 0
            }

            function X(e, t, ...r) {
                var n, i, o, a;
                null == (n = (i = e.animation)[t]) || n.call(i, ...r), null == (o = (a = e.defaultProps)[t]) || o.call(a, ...r)
            }
            let Q = ["onStart", "onChange", "onRest"],
                J = 1;
            class ee {
                constructor(e, t) {
                    this.id = J++, this.springs = {}, this.queue = [], this.ref = void 0, this._flush = void 0, this._initialProps = void 0, this._lastAsyncId = 0, this._active = new Set, this._changed = new Set, this._started = !1, this._item = void 0, this._state = {
                        paused: !1,
                        pauseQueue: new Set,
                        resumeQueue: new Set,
                        timeouts: new Set
                    }, this._events = {
                        onStart: new Map,
                        onChange: new Map,
                        onRest: new Map
                    }, this._onFrame = this._onFrame.bind(this), t && (this._flush = t), e && this.start(u({
                        default: !0
                    }, e))
                }
                get idle() {
                    return !this._state.asyncTo && Object.values(this.springs).every(e => e.idle && !e.isDelayed && !e.isPaused)
                }
                get item() {
                    return this._item
                }
                set item(e) {
                    this._item = e
                }
                get() {
                    let e = {};
                    return this.each((t, r) => e[r] = t.get()), e
                }
                set(e) {
                    for (let t in e) {
                        let r = e[t];
                        a.is.und(r) || this.springs[t].set(r)
                    }
                }
                update(e) {
                    return e && this.queue.push(G(e)), this
                }
                start(e) {
                    let {
                        queue: t
                    } = this;
                    return (e ? t = (0, a.qo)(e).map(G) : this.queue = [], this._flush) ? this._flush(this, t) : (el(this, t), et(this, t))
                }
                stop(e, t) {
                    if (!!e !== e && (t = e), t) {
                        let r = this.springs;
                        (0, a.S6)((0, a.qo)(t), t => r[t].stop(!!e))
                    } else $(this._state, this._lastAsyncId), this.each(t => t.stop(!!e));
                    return this
                }
                pause(e) {
                    if (a.is.und(e)) this.start({
                        pause: !0
                    });
                    else {
                        let t = this.springs;
                        (0, a.S6)((0, a.qo)(e), e => t[e].pause())
                    }
                    return this
                }
                resume(e) {
                    if (a.is.und(e)) this.start({
                        pause: !1
                    });
                    else {
                        let t = this.springs;
                        (0, a.S6)((0, a.qo)(e), e => t[e].resume())
                    }
                    return this
                }
                each(e) {
                    (0, a.rU)(this.springs, e)
                }
                _onFrame() {
                    let {
                        onStart: e,
                        onChange: t,
                        onRest: r
                    } = this._events, n = this._active.size > 0, i = this._changed.size > 0;
                    (n && !this._started || i && !this._started) && (this._started = !0, (0, a.yl)(e, ([e, t]) => {
                        t.value = this.get(), e(t, this, this._item)
                    }));
                    let o = !n && this._started,
                        l = i || o && r.size ? this.get() : null;
                    i && t.size && (0, a.yl)(t, ([e, t]) => {
                        t.value = l, e(t, this, this._item)
                    }), o && (this._started = !1, (0, a.yl)(r, ([e, t]) => {
                        t.value = l, e(t, this, this._item)
                    }))
                }
                eventObserved(e) {
                    if ("change" == e.type) this._changed.add(e.parent), e.idle || this._active.add(e.parent);
                    else {
                        if ("idle" != e.type) return;
                        this._active.delete(e.parent)
                    }
                    a.Wn.onFrame(this._onFrame)
                }
            }

            function et(e, t) {
                return Promise.all(t.map(t => er(e, t))).then(t => O(e, t))
            }
            async function er(e, t, r) {
                let {
                    keys: n,
                    to: i,
                    from: o,
                    loop: l,
                    onRest: s,
                    onResolve: u
                } = t, c = a.is.obj(t.default) && t.default;
                l && (t.loop = !1), !1 === i && (t.to = null), !1 === o && (t.from = null);
                let f = a.is.arr(i) || a.is.fun(i) ? i : void 0;
                f ? (t.to = void 0, t.onRest = void 0, c && (c.onRest = void 0)) : (0, a.S6)(Q, r => {
                    let n = t[r];
                    if (a.is.fun(n)) {
                        let i = e._events[r];
                        t[r] = ({
                            finished: e,
                            cancelled: t
                        }) => {
                            let r = i.get(n);
                            r ? (e || (r.finished = !1), t && (r.cancelled = !0)) : i.set(n, {
                                value: null,
                                finished: e || !1,
                                cancelled: t || !1
                            })
                        }, c && (c[r] = t[r])
                    }
                });
                let d = e._state;
                !d.paused === t.pause ? (d.paused = t.pause, (0, a.bl)(t.pause ? d.pauseQueue : d.resumeQueue)) : d.paused && (t.pause = !0);
                let p = (n || Object.keys(e.springs)).map(r => e.springs[r].start(t)),
                    m = !0 === t.cancel || !0 === h(t, "cancel");
                (f || m && d.asyncId) && p.push(C(++e._lastAsyncId, {
                    props: t,
                    state: d,
                    actions: {
                        pause: a.ZT,
                        resume: a.ZT,
                        start(t, r) {
                            m ? ($(d, e._lastAsyncId), r(T(e))) : (t.onRest = s, r(M(f, t, d, e)))
                        }
                    }
                })), d.paused && await new Promise(e => {
                    d.resumeQueue.add(e)
                });
                let g = O(e, await Promise.all(p));
                if (l && g.finished && !(r && g.noop)) {
                    let r = q(t, l, i);
                    if (r) return el(e, [r]), er(e, r, !0)
                }
                return u && a.Wn.batchedUpdates(() => u(g, e, e.item)), g
            }

            function en(e, t) {
                let r = u({}, e.springs);
                return t && (0, a.S6)((0, a.qo)(t), e => {
                    a.is.und(e.keys) && (e = G(e)), a.is.obj(e.to) || (e = u({}, e, {
                        to: void 0
                    })), ea(r, e, e => eo(e))
                }), ei(e, r), r
            }

            function ei(e, t) {
                (0, a.rU)(t, (t, r) => {
                    e.springs[r] || (e.springs[r] = t, (0, a.UI)(t, e))
                })
            }

            function eo(e, t) {
                let r = new W;
                return r.key = e, t && (0, a.UI)(r, t), r
            }

            function ea(e, t, r) {
                t.keys && (0, a.S6)(t.keys, n => {
                    (e[n] || (e[n] = r(n)))._prepareNode(t)
                })
            }

            function el(e, t) {
                (0, a.S6)(t, t => {
                    ea(e.springs, t, t => eo(t, e))
                })
            }
            let es = ["children"],
                eu = e => {
                    let {
                        children: t
                    } = e, r = function(e, t) {
                        if (null == e) return {};
                        var r, n, i = {},
                            o = Object.keys(e);
                        for (n = 0; n < o.length; n++) r = o[n], t.indexOf(r) >= 0 || (i[r] = e[r]);
                        return i
                    }(e, es), n = (0, l.useContext)(ec), i = r.pause || !!n.pause, o = r.immediate || !!n.immediate;
                    r = (0, a.Pr)(() => ({
                        pause: i,
                        immediate: o
                    }), [i, o]);
                    let {
                        Provider: s
                    } = ec;
                    return l.createElement(s, {
                        value: r
                    }, t)
                },
                ec = (i = {}, Object.assign(eu, l.createContext(i)), eu.Provider._context = eu, eu.Consumer._context = eu, eu);
            eu.Provider = ec.Provider, eu.Consumer = ec.Consumer;
            let ef = () => {
                let e = [],
                    t = function(t) {
                        (0, a.ZR)();
                        let n = [];
                        return (0, a.S6)(e, (e, i) => {
                            if (a.is.und(t)) n.push(e.start());
                            else {
                                let o = r(t, e, i);
                                o && n.push(e.start(o))
                            }
                        }), n
                    };
                t.current = e, t.add = function(t) {
                    e.includes(t) || e.push(t)
                }, t.delete = function(t) {
                    let r = e.indexOf(t);
                    ~r && e.splice(r, 1)
                }, t.pause = function() {
                    return (0, a.S6)(e, e => e.pause(...arguments)), this
                }, t.resume = function() {
                    return (0, a.S6)(e, e => e.resume(...arguments)), this
                }, t.set = function(t) {
                    (0, a.S6)(e, e => e.set(t))
                }, t.start = function(t) {
                    let r = [];
                    return (0, a.S6)(e, (e, n) => {
                        if (a.is.und(t)) r.push(e.start());
                        else {
                            let i = this._getProps(t, e, n);
                            i && r.push(e.start(i))
                        }
                    }), r
                }, t.stop = function() {
                    return (0, a.S6)(e, e => e.stop(...arguments)), this
                }, t.update = function(t) {
                    return (0, a.S6)(e, (e, r) => e.update(this._getProps(t, e, r))), this
                };
                let r = function(e, t, r) {
                    return a.is.fun(e) ? e(r, t) : e
                };
                return t._getProps = r, t
            };

            function ed(e, t) {
                let r = a.is.fun(e),
                    [
                        [n], i
                    ] = function(e, t, r) {
                        let n = a.is.fun(t) && t;
                        n && !r && (r = []);
                        let i = (0, l.useMemo)(() => n || 3 == arguments.length ? ef() : void 0, []),
                            o = (0, l.useRef)(0),
                            s = (0, a.NW)(),
                            c = (0, l.useMemo)(() => ({
                                ctrls: [],
                                queue: [],
                                flush(e, t) {
                                    let r = en(e, t);
                                    return !(o.current > 0) || c.queue.length || Object.keys(r).some(t => !e.springs[t]) ? new Promise(n => {
                                        ei(e, r), c.queue.push(() => {
                                            n(et(e, t))
                                        }), s()
                                    }) : et(e, t)
                                }
                            }), []),
                            f = (0, l.useRef)([...c.ctrls]),
                            d = [],
                            h = (0, a.zH)(e) || 0;

                        function p(e, r) {
                            for (let i = e; i < r; i++) {
                                let e = f.current[i] || (f.current[i] = new ee(null, c.flush)),
                                    r = n ? n(i, e) : t[i];
                                r && (d[i] = function(e) {
                                    let t = G(e);
                                    return a.is.und(t.default) && (t.default = m(t)), t
                                }(r))
                            }
                        }(0, l.useMemo)(() => {
                            (0, a.S6)(f.current.slice(e, h), e => {
                                var t;
                                null == (t = e.ref) || t.delete(e), null == i || i.delete(e), e.stop(!0)
                            }), f.current.length = e, p(h, e)
                        }, [e]), (0, l.useMemo)(() => {
                            p(0, Math.min(h, e))
                        }, r);
                        let g = f.current.map((e, t) => en(e, d[t])),
                            v = (0, l.useContext)(eu),
                            b = (0, a.zH)(v),
                            y = v !== b && function(e) {
                                for (let t in e) return !0;
                                return !1
                            }(v);
                        (0, a.LI)(() => {
                            o.current++, c.ctrls = f.current;
                            let {
                                queue: e
                            } = c;
                            e.length && (c.queue = [], (0, a.S6)(e, e => e())), (0, a.S6)(f.current, (e, t) => {
                                null == i || i.add(e), y && e.start({
                                    default: v
                                });
                                let r = d[t];
                                r && (function(e, t) {
                                    if (t && e.ref !== t) {
                                        var r;
                                        null == (r = e.ref) || r.delete(e), t.add(e), e.ref = t
                                    }
                                }(e, r.ref), e.ref ? e.queue.push(r) : e.start(r))
                            })
                        }), (0, a.tf)(() => () => {
                            (0, a.S6)(c.ctrls, e => e.stop(!0))
                        });
                        let w = g.map(e => u({}, e));
                        return i ? [w, i] : w
                    }(1, r ? e : [e], r ? t || [] : t);
                return r || 2 == arguments.length ? [n, i] : n
            }(o = n || (n = {})).MOUNT = "mount", o.ENTER = "enter", o.UPDATE = "update", o.LEAVE = "leave";
            class eh extends L {
                constructor(e, t) {
                    super(), this.key = void 0, this.idle = !0, this.calc = void 0, this._active = new Set, this.source = e, this.calc = (0, a.mD)(...t);
                    let r = this._get(),
                        n = (0, s.sb)(r);
                    (0, s.f3)(this, n.create(r))
                }
                advance(e) {
                    let t = this._get(),
                        r = this.get();
                    (0, a.Xy)(t, r) || ((0, s.ys)(this).setValue(t), this._onChange(t, this.idle)), !this.idle && em(this._active) && eg(this)
                }
                _get() {
                    let e = a.is.arr(this.source) ? this.source.map(a.je) : (0, a.qo)((0, a.je)(this.source));
                    return this.calc(...e)
                }
                _start() {
                    this.idle && !em(this._active) && (this.idle = !1, (0, a.S6)((0, s.He)(this), e => {
                        e.done = !1
                    }), a.OH.skipAnimation ? (a.Wn.batchedUpdates(() => this.advance()), eg(this)) : a.fT.start(this))
                }
                _attach() {
                    let e = 1;
                    (0, a.S6)((0, a.qo)(this.source), t => {
                        (0, a.j$)(t) && (0, a.UI)(t, this), j(t) && (t.idle || this._active.add(t), e = Math.max(e, t.priority + 1))
                    }), this.priority = e, this._start()
                }
                _detach() {
                    (0, a.S6)((0, a.qo)(this.source), e => {
                        (0, a.j$)(e) && (0, a.iL)(e, this)
                    }), this._active.clear(), eg(this)
                }
                eventObserved(e) {
                    "change" == e.type ? e.idle ? this.advance() : (this._active.add(e.parent), this._start()) : "idle" == e.type ? this._active.delete(e.parent) : "priority" == e.type && (this.priority = (0, a.qo)(this.source).reduce((e, t) => Math.max(e, (j(t) ? t.priority : 0) + 1), 0))
                }
            }

            function ep(e) {
                return !1 !== e.idle
            }

            function em(e) {
                return !e.size || Array.from(e).every(ep)
            }

            function eg(e) {
                e.idle || (e.idle = !0, (0, a.S6)((0, s.He)(e), e => {
                    e.done = !0
                }), (0, a.k0)(e, {
                    type: "idle",
                    parent: e
                }))
            }
            a.OH.assign({
                createStringInterpolator: a.qS,
                to: (e, t) => new eh(e, t)
            }), a.fT.advance
        },
        1132: function(e, t, r) {
            "use strict";
            let n, i, o;
            r.d(t, {
                B0: function() {
                    return eC
                },
                OH: function() {
                    return z
                },
                UI: function() {
                    return eR
                },
                k0: function() {
                    return e_
                },
                O9: function() {
                    return Y
                },
                mD: function() {
                    return ep
                },
                qS: function() {
                    return eN
                },
                dE: function() {
                    return C
                },
                ZR: function() {
                    return eV
                },
                LW: function() {
                    return eH
                },
                S6: function() {
                    return P
                },
                rU: function() {
                    return T
                },
                Z5: function() {
                    return eb
                },
                yl: function() {
                    return $
                },
                bl: function() {
                    return A
                },
                fT: function() {
                    return H
                },
                Ll: function() {
                    return ek
                },
                je: function() {
                    return eS
                },
                j$: function() {
                    return ex
                },
                is: function() {
                    return O
                },
                Df: function() {
                    return eq
                },
                Xy: function() {
                    return R
                },
                ZT: function() {
                    return _
                },
                Wn: function() {
                    return l
                },
                iL: function() {
                    return eP
                },
                qo: function() {
                    return M
                },
                NW: function() {
                    return eY
                },
                LI: function() {
                    return eG
                },
                Pr: function() {
                    return eZ
                },
                tf: function() {
                    return eX
                },
                zH: function() {
                    return eJ
                }
            });
            let a = x(),
                l = e => b(e, a),
                s = x();
            l.write = e => b(e, s);
            let u = x();
            l.onStart = e => b(e, u);
            let c = x();
            l.onFrame = e => b(e, c);
            let f = x();
            l.onFinish = e => b(e, f);
            let d = [];
            l.setTimeout = (e, t) => {
                let r = l.now() + t,
                    n = () => {
                        let e = d.findIndex(e => e.cancel == n);
                        ~e && d.splice(e, 1), g -= ~e ? 1 : 0
                    },
                    i = {
                        time: r,
                        handler: e,
                        cancel: n
                    };
                return d.splice(h(r), 0, i), g += 1, y(), i
            };
            let h = e => ~(~d.findIndex(t => t.time > e) || ~d.length);
            l.cancel = e => {
                u.delete(e), c.delete(e), f.delete(e), a.delete(e), s.delete(e)
            }, l.sync = e => {
                v = !0, l.batchedUpdates(e), v = !1
            }, l.throttle = e => {
                let t;

                function r() {
                    try {
                        e(...t)
                    } finally {
                        t = null
                    }
                }

                function n(...e) {
                    t = e, l.onStart(r)
                }
                return n.handler = e, n.cancel = () => {
                    u.delete(r), t = null
                }, n
            };
            let p = "undefined" != typeof window ? window.requestAnimationFrame : () => {};
            l.use = e => p = e, l.now = "undefined" != typeof performance ? () => performance.now() : Date.now, l.batchedUpdates = e => e(), l.catch = console.error, l.frameLoop = "always", l.advance = () => {
                "demand" !== l.frameLoop ? console.warn("Cannot call the manual advancement of rafz whilst frameLoop is not set as demand") : E()
            };
            let m = -1,
                g = 0,
                v = !1;

            function b(e, t) {
                v ? (t.delete(e), e(0)) : (t.add(e), y())
            }

            function y() {
                m < 0 && (m = 0, "demand" !== l.frameLoop && p(w))
            }

            function w() {
                ~m && (p(w), l.batchedUpdates(E))
            }

            function E() {
                let e = m,
                    t = h(m = l.now());
                if (t && (S(d.splice(0, t), e => e.handler()), g -= t), !g) {
                    m = -1;
                    return
                }
                u.flush(), a.flush(e ? Math.min(64, m - e) : 16.667), c.flush(), s.flush(), f.flush()
            }

            function x() {
                let e = new Set,
                    t = e;
                return {
                    add(r) {
                        g += t != e || e.has(r) ? 0 : 1, e.add(r)
                    },
                    delete: r => (g -= t == e && e.has(r) ? 1 : 0, e.delete(r)),
                    flush(r) {
                        t.size && (e = new Set, g -= t.size, S(t, t => t(r) && e.add(t)), g += e.size, t = e)
                    }
                }
            }

            function S(e, t) {
                e.forEach(e => {
                    try {
                        t(e)
                    } catch (e) {
                        l.catch(e)
                    }
                })
            }
            var k = r(7294);

            function _() {}
            let C = (e, t, r) => Object.defineProperty(e, t, {
                    value: r,
                    writable: !0,
                    configurable: !0
                }),
                O = {
                    arr: Array.isArray,
                    obj: e => !!e && "Object" === e.constructor.name,
                    fun: e => "function" == typeof e,
                    str: e => "string" == typeof e,
                    num: e => "number" == typeof e,
                    und: e => void 0 === e
                };

            function R(e, t) {
                if (O.arr(e)) {
                    if (!O.arr(t) || e.length !== t.length) return !1;
                    for (let r = 0; r < e.length; r++)
                        if (e[r] !== t[r]) return !1;
                    return !0
                }
                return e === t
            }
            let P = (e, t) => e.forEach(t);

            function T(e, t, r) {
                if (O.arr(e)) {
                    for (let n = 0; n < e.length; n++) t.call(r, e[n], `${n}`);
                    return
                }
                for (let n in e) e.hasOwnProperty(n) && t.call(r, e[n], n)
            }
            let M = e => O.und(e) ? [] : O.arr(e) ? e : [e];

            function $(e, t) {
                if (e.size) {
                    let r = Array.from(e);
                    e.clear(), P(r, t)
                }
            }
            let A = (e, ...t) => $(e, e => e(...t)),
                I = () => "undefined" == typeof window || !window.navigator || /ServerSideRendering|^Deno\//.test(window.navigator.userAgent),
                j = null,
                D = !1,
                L = _;
            var z = Object.freeze({
                __proto__: null,
                get createStringInterpolator() {
                    return n
                },
                get to() {
                    return i
                },
                get colors() {
                    return j
                },
                get skipAnimation() {
                    return D
                },
                get willAdvance() {
                    return L
                },
                assign: e => {
                    e.to && (i = e.to), e.now && (l.now = e.now), void 0 !== e.colors && (j = e.colors), null != e.skipAnimation && (D = e.skipAnimation), e.createStringInterpolator && (n = e.createStringInterpolator), e.requestAnimationFrame && l.use(e.requestAnimationFrame), e.batchedUpdates && (l.batchedUpdates = e.batchedUpdates), e.willAdvance && (L = e.willAdvance), e.frameLoop && (l.frameLoop = e.frameLoop)
                }
            });
            let N = new Set,
                F = [],
                B = [],
                U = 0,
                H = {
                    get idle() {
                        return !N.size && !F.length
                    },
                    start(e) {
                        U > e.priority ? (N.add(e), l.onStart(W)) : (V(e), l(G))
                    },
                    advance: G,
                    sort(e) {
                        if (U) l.onFrame(() => H.sort(e));
                        else {
                            let t = F.indexOf(e);
                            ~t && (F.splice(t, 1), q(e))
                        }
                    },
                    clear() {
                        F = [], N.clear()
                    }
                };

            function W() {
                N.forEach(V), N.clear(), l(G)
            }

            function V(e) {
                F.includes(e) || q(e)
            }

            function q(e) {
                F.splice(function(e, t) {
                    let r = e.findIndex(t);
                    return r < 0 ? e.length : r
                }(F, t => t.priority > e.priority), 0, e)
            }

            function G(e) {
                let t = B;
                for (let r = 0; r < F.length; r++) {
                    let n = F[r];
                    U = n.priority, n.idle || (L(n), n.advance(e), n.idle || t.push(n))
                }
                return U = 0, (B = F).length = 0, (F = t).length > 0
            }
            let K = (e, t, r) => Math.min(Math.max(r, e), t),
                Y = {
                    transparent: 0,
                    aliceblue: 4042850303,
                    antiquewhite: 4209760255,
                    aqua: 16777215,
                    aquamarine: 2147472639,
                    azure: 4043309055,
                    beige: 4126530815,
                    bisque: 4293182719,
                    black: 255,
                    blanchedalmond: 4293643775,
                    blue: 65535,
                    blueviolet: 2318131967,
                    brown: 2771004159,
                    burlywood: 3736635391,
                    burntsienna: 3934150143,
                    cadetblue: 1604231423,
                    chartreuse: 2147418367,
                    chocolate: 3530104575,
                    coral: 4286533887,
                    cornflowerblue: 1687547391,
                    cornsilk: 4294499583,
                    crimson: 3692313855,
                    cyan: 16777215,
                    darkblue: 35839,
                    darkcyan: 9145343,
                    darkgoldenrod: 3095792639,
                    darkgray: 2846468607,
                    darkgreen: 6553855,
                    darkgrey: 2846468607,
                    darkkhaki: 3182914559,
                    darkmagenta: 2332068863,
                    darkolivegreen: 1433087999,
                    darkorange: 4287365375,
                    darkorchid: 2570243327,
                    darkred: 2332033279,
                    darksalmon: 3918953215,
                    darkseagreen: 2411499519,
                    darkslateblue: 1211993087,
                    darkslategray: 793726975,
                    darkslategrey: 793726975,
                    darkturquoise: 13554175,
                    darkviolet: 2483082239,
                    deeppink: 4279538687,
                    deepskyblue: 12582911,
                    dimgray: 1768516095,
                    dimgrey: 1768516095,
                    dodgerblue: 512819199,
                    firebrick: 2988581631,
                    floralwhite: 4294635775,
                    forestgreen: 579543807,
                    fuchsia: 4278255615,
                    gainsboro: 3705462015,
                    ghostwhite: 4177068031,
                    gold: 4292280575,
                    goldenrod: 3668254975,
                    gray: 2155905279,
                    green: 8388863,
                    greenyellow: 2919182335,
                    grey: 2155905279,
                    honeydew: 4043305215,
                    hotpink: 4285117695,
                    indianred: 3445382399,
                    indigo: 1258324735,
                    ivory: 4294963455,
                    khaki: 4041641215,
                    lavender: 3873897215,
                    lavenderblush: 4293981695,
                    lawngreen: 2096890111,
                    lemonchiffon: 4294626815,
                    lightblue: 2916673279,
                    lightcoral: 4034953471,
                    lightcyan: 3774873599,
                    lightgoldenrodyellow: 4210742015,
                    lightgray: 3553874943,
                    lightgreen: 2431553791,
                    lightgrey: 3553874943,
                    lightpink: 4290167295,
                    lightsalmon: 4288707327,
                    lightseagreen: 548580095,
                    lightskyblue: 2278488831,
                    lightslategray: 2005441023,
                    lightslategrey: 2005441023,
                    lightsteelblue: 2965692159,
                    lightyellow: 4294959359,
                    lime: 16711935,
                    limegreen: 852308735,
                    linen: 4210091775,
                    magenta: 4278255615,
                    maroon: 2147483903,
                    mediumaquamarine: 1724754687,
                    mediumblue: 52735,
                    mediumorchid: 3126187007,
                    mediumpurple: 2473647103,
                    mediumseagreen: 1018393087,
                    mediumslateblue: 2070474495,
                    mediumspringgreen: 16423679,
                    mediumturquoise: 1221709055,
                    mediumvioletred: 3340076543,
                    midnightblue: 421097727,
                    mintcream: 4127193855,
                    mistyrose: 4293190143,
                    moccasin: 4293178879,
                    navajowhite: 4292783615,
                    navy: 33023,
                    oldlace: 4260751103,
                    olive: 2155872511,
                    olivedrab: 1804477439,
                    orange: 4289003775,
                    orangered: 4282712319,
                    orchid: 3664828159,
                    palegoldenrod: 4008225535,
                    palegreen: 2566625535,
                    paleturquoise: 2951671551,
                    palevioletred: 3681588223,
                    papayawhip: 4293907967,
                    peachpuff: 4292524543,
                    peru: 3448061951,
                    pink: 4290825215,
                    plum: 3718307327,
                    powderblue: 2967529215,
                    purple: 2147516671,
                    rebeccapurple: 1714657791,
                    red: 4278190335,
                    rosybrown: 3163525119,
                    royalblue: 1097458175,
                    saddlebrown: 2336560127,
                    salmon: 4202722047,
                    sandybrown: 4104413439,
                    seagreen: 780883967,
                    seashell: 4294307583,
                    sienna: 2689740287,
                    silver: 3233857791,
                    skyblue: 2278484991,
                    slateblue: 1784335871,
                    slategray: 1887473919,
                    slategrey: 1887473919,
                    snow: 4294638335,
                    springgreen: 16744447,
                    steelblue: 1182971135,
                    tan: 3535047935,
                    teal: 8421631,
                    thistle: 3636451583,
                    tomato: 4284696575,
                    turquoise: 1088475391,
                    violet: 4001558271,
                    wheat: 4125012991,
                    white: 4294967295,
                    whitesmoke: 4126537215,
                    yellow: 4294902015,
                    yellowgreen: 2597139199
                },
                Z = "[-+]?\\d*\\.?\\d+",
                X = Z + "%";

            function Q(...e) {
                return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)"
            }
            let J = RegExp("rgb" + Q(Z, Z, Z)),
                ee = RegExp("rgba" + Q(Z, Z, Z, Z)),
                et = RegExp("hsl" + Q(Z, X, X)),
                er = RegExp("hsla" + Q(Z, X, X, Z)),
                en = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
                ei = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
                eo = /^#([0-9a-fA-F]{6})$/,
                ea = /^#([0-9a-fA-F]{8})$/;

            function el(e, t, r) {
                return (r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6) ? e + (t - e) * 6 * r : r < .5 ? t : r < 2 / 3 ? e + (t - e) * (2 / 3 - r) * 6 : e
            }

            function es(e, t, r) {
                let n = r < .5 ? r * (1 + t) : r + t - r * t,
                    i = 2 * r - n;
                return Math.round(255 * el(i, n, e + 1 / 3)) << 24 | Math.round(255 * el(i, n, e)) << 16 | Math.round(255 * el(i, n, e - 1 / 3)) << 8
            }

            function eu(e) {
                let t = parseInt(e, 10);
                return t < 0 ? 0 : t > 255 ? 255 : t
            }

            function ec(e) {
                return (parseFloat(e) % 360 + 360) % 360 / 360
            }

            function ef(e) {
                let t = parseFloat(e);
                return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t)
            }

            function ed(e) {
                let t = parseFloat(e);
                return t < 0 ? 0 : t > 100 ? 1 : t / 100
            }

            function eh(e) {
                let t;
                let r = "number" == typeof e ? e >>> 0 === e && e >= 0 && e <= 4294967295 ? e : null : (t = eo.exec(e)) ? parseInt(t[1] + "ff", 16) >>> 0 : j && void 0 !== j[e] ? j[e] : (t = J.exec(e)) ? (eu(t[1]) << 24 | eu(t[2]) << 16 | eu(t[3]) << 8 | 255) >>> 0 : (t = ee.exec(e)) ? (eu(t[1]) << 24 | eu(t[2]) << 16 | eu(t[3]) << 8 | ef(t[4])) >>> 0 : (t = en.exec(e)) ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0 : (t = ea.exec(e)) ? parseInt(t[1], 16) >>> 0 : (t = ei.exec(e)) ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0 : (t = et.exec(e)) ? (255 | es(ec(t[1]), ed(t[2]), ed(t[3]))) >>> 0 : (t = er.exec(e)) ? (es(ec(t[1]), ed(t[2]), ed(t[3])) | ef(t[4])) >>> 0 : null;
                if (null === r) return e;
                let n = (4278190080 & (r = r || 0)) >>> 24,
                    i = (16711680 & r) >>> 16,
                    o = (65280 & r) >>> 8,
                    a = (255 & r) / 255;
                return `rgba(${n}, ${i}, ${o}, ${a})`
            }
            let ep = (e, t, r) => {
                    if (O.fun(e)) return e;
                    if (O.arr(e)) return ep({
                        range: e,
                        output: t,
                        extrapolate: r
                    });
                    if (O.str(e.output[0])) return n(e);
                    let i = e.output,
                        o = e.range || [0, 1],
                        a = e.extrapolateLeft || e.extrapolate || "extend",
                        l = e.extrapolateRight || e.extrapolate || "extend",
                        s = e.easing || (e => e);
                    return t => {
                        let r = function(e, t) {
                            for (var r = 1; r < t.length - 1 && !(t[r] >= e); ++r);
                            return r - 1
                        }(t, o);
                        return function(e, t, r, n, i, o, a, l, s) {
                            let u = s ? s(e) : e;
                            if (u < t) {
                                if ("identity" === a) return u;
                                "clamp" === a && (u = t)
                            }
                            if (u > r) {
                                if ("identity" === l) return u;
                                "clamp" === l && (u = r)
                            }
                            return n === i ? n : t === r ? e <= t ? n : i : (t === -1 / 0 ? u = -u : r === 1 / 0 ? u -= t : u = (u - t) / (r - t), u = o(u), n === -1 / 0 ? u = -u : i === 1 / 0 ? u += n : u = u * (i - n) + n, u)
                        }(t, o[r], o[r + 1], i[r], i[r + 1], s, a, l, e.map)
                    }
                },
                em = 2 * Math.PI / 3,
                eg = 2 * Math.PI / 4.5,
                ev = e => e < .36363636363636365 ? 7.5625 * e * e : e < .7272727272727273 ? 7.5625 * (e -= .5454545454545454) * e + .75 : e < .9090909090909091 ? 7.5625 * (e -= .8181818181818182) * e + .9375 : 7.5625 * (e -= .9545454545454546) * e + .984375,
                eb = {
                    linear: e => e,
                    easeInQuad: e => e * e,
                    easeOutQuad: e => 1 - (1 - e) * (1 - e),
                    easeInOutQuad: e => e < .5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2,
                    easeInCubic: e => e * e * e,
                    easeOutCubic: e => 1 - Math.pow(1 - e, 3),
                    easeInOutCubic: e => e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2,
                    easeInQuart: e => e * e * e * e,
                    easeOutQuart: e => 1 - Math.pow(1 - e, 4),
                    easeInOutQuart: e => e < .5 ? 8 * e * e * e * e : 1 - Math.pow(-2 * e + 2, 4) / 2,
                    easeInQuint: e => e * e * e * e * e,
                    easeOutQuint: e => 1 - Math.pow(1 - e, 5),
                    easeInOutQuint: e => e < .5 ? 16 * e * e * e * e * e : 1 - Math.pow(-2 * e + 2, 5) / 2,
                    easeInSine: e => 1 - Math.cos(e * Math.PI / 2),
                    easeOutSine: e => Math.sin(e * Math.PI / 2),
                    easeInOutSine: e => -(Math.cos(Math.PI * e) - 1) / 2,
                    easeInExpo: e => 0 === e ? 0 : Math.pow(2, 10 * e - 10),
                    easeOutExpo: e => 1 === e ? 1 : 1 - Math.pow(2, -10 * e),
                    easeInOutExpo: e => 0 === e ? 0 : 1 === e ? 1 : e < .5 ? Math.pow(2, 20 * e - 10) / 2 : (2 - Math.pow(2, -20 * e + 10)) / 2,
                    easeInCirc: e => 1 - Math.sqrt(1 - Math.pow(e, 2)),
                    easeOutCirc: e => Math.sqrt(1 - Math.pow(e - 1, 2)),
                    easeInOutCirc: e => e < .5 ? (1 - Math.sqrt(1 - Math.pow(2 * e, 2))) / 2 : (Math.sqrt(1 - Math.pow(-2 * e + 2, 2)) + 1) / 2,
                    easeInBack: e => 2.70158 * e * e * e - 1.70158 * e * e,
                    easeOutBack: e => 1 + 2.70158 * Math.pow(e - 1, 3) + 1.70158 * Math.pow(e - 1, 2),
                    easeInOutBack: e => e < .5 ? Math.pow(2 * e, 2) * (7.189819 * e - 2.5949095) / 2 : (Math.pow(2 * e - 2, 2) * (3.5949095 * (2 * e - 2) + 2.5949095) + 2) / 2,
                    easeInElastic: e => 0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * em),
                    easeOutElastic: e => 0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - .75) * em) + 1,
                    easeInOutElastic: e => 0 === e ? 0 : 1 === e ? 1 : e < .5 ? -(Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * eg)) / 2 : Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * eg) / 2 + 1,
                    easeInBounce: e => 1 - ev(1 - e),
                    easeOutBounce: ev,
                    easeInOutBounce: e => e < .5 ? (1 - ev(1 - 2 * e)) / 2 : (1 + ev(2 * e - 1)) / 2,
                    steps: (e, t = "end") => r => {
                        let n = (r = "end" === t ? Math.min(r, .999) : Math.max(r, .001)) * e;
                        return K(0, 1, ("end" === t ? Math.floor(n) : Math.ceil(n)) / e)
                    }
                };

            function ey() {
                return (ey = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(this, arguments)
            }
            let ew = Symbol.for("FluidValue.get"),
                eE = Symbol.for("FluidValue.observers"),
                ex = e => !!(e && e[ew]),
                eS = e => e && e[ew] ? e[ew]() : e,
                ek = e => e[eE] || null;

            function e_(e, t) {
                let r = e[eE];
                r && r.forEach(e => {
                    e.eventObserved ? e.eventObserved(t) : e(t)
                })
            }
            class eC {
                constructor(e) {
                    if (this[ew] = void 0, this[eE] = void 0, !e && !(e = this.get)) throw Error("Unknown getter");
                    eO(this, e)
                }
            }
            let eO = (e, t) => eT(e, ew, t);

            function eR(e, t) {
                if (e[ew]) {
                    let r = e[eE];
                    r || eT(e, eE, r = new Set), !r.has(t) && (r.add(t), e.observerAdded && e.observerAdded(r.size, t))
                }
                return t
            }

            function eP(e, t) {
                let r = e[eE];
                if (r && r.has(t)) {
                    let n = r.size - 1;
                    n ? r.delete(t) : e[eE] = null, e.observerRemoved && e.observerRemoved(n, t)
                }
            }
            let eT = (e, t, r) => Object.defineProperty(e, t, {
                    value: r,
                    writable: !0,
                    configurable: !0
                }),
                eM = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
                e$ = /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi,
                eA = RegExp(`(${eM.source})(%|[a-z]+)`, "i"),
                eI = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi,
                ej = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/,
                eD = e => {
                    let [t, r] = eL(e);
                    if (!t || I()) return e;
                    let n = window.getComputedStyle(document.documentElement).getPropertyValue(t);
                    if (n) return n.trim();
                    if (r && r.startsWith("--")) {
                        let e = window.getComputedStyle(document.documentElement).getPropertyValue(r);
                        if (e) return e
                    } else if (r && ej.test(r)) return eD(r);
                    else if (r) return r;
                    return e
                },
                eL = e => {
                    let t = ej.exec(e);
                    if (!t) return [, ];
                    let [, r, n] = t;
                    return [r, n]
                },
                ez = (e, t, r, n, i) => `rgba(${Math.round(t)}, ${Math.round(r)}, ${Math.round(n)}, ${i})`,
                eN = e => {
                    o || (o = j ? RegExp(`(${Object.keys(j).join("|")})(?!\\w)`, "g") : /^\b$/);
                    let t = e.output.map(e => eS(e).replace(ej, eD).replace(e$, eh).replace(o, eh)),
                        r = t.map(e => e.match(eM).map(Number)),
                        n = r[0].map((e, t) => r.map(e => {
                            if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                            return e[t]
                        })).map(t => ep(ey({}, e, {
                            output: t
                        })));
                    return e => {
                        var r;
                        let i = !eA.test(t[0]) && (null == (r = t.find(e => eA.test(e))) ? void 0 : r.replace(eM, "")),
                            o = 0;
                        return t[0].replace(eM, () => `${n[o++](e)}${i||""}`).replace(eI, ez)
                    }
                },
                eF = "react-spring: ",
                eB = e => {
                    let t = !1;
                    if ("function" != typeof e) throw TypeError(`${eF}once requires a function parameter`);
                    return (...r) => {
                        t || (e(...r), t = !0)
                    }
                },
                eU = eB(console.warn);

            function eH() {
                eU(`${eF}The "interpolate" function is deprecated in v9 (use "to" instead)`)
            }
            let eW = eB(console.warn);

            function eV() {
                eW(`${eF}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`)
            }

            function eq(e) {
                return O.str(e) && ("#" == e[0] || /\d/.test(e) || !I() && ej.test(e) || e in (j || {}))
            }
            new WeakMap, new WeakMap, new WeakMap, new WeakMap;
            let eG = I() ? k.useEffect : k.useLayoutEffect,
                eK = () => {
                    let e = (0, k.useRef)(!1);
                    return eG(() => (e.current = !0, () => {
                        e.current = !1
                    }), []), e
                };

            function eY() {
                let e = (0, k.useState)()[1],
                    t = eK();
                return () => {
                    t.current && e(Math.random())
                }
            }

            function eZ(e, t) {
                let [r] = (0, k.useState)(() => ({
                    inputs: t,
                    result: e()
                })), n = (0, k.useRef)(), i = n.current, o = i;
                return o ? t && o.inputs && function(e, t) {
                    if (e.length !== t.length) return !1;
                    for (let r = 0; r < e.length; r++)
                        if (e[r] !== t[r]) return !1;
                    return !0
                }(t, o.inputs) || (o = {
                    inputs: t,
                    result: e()
                }) : o = r, (0, k.useEffect)(() => {
                    n.current = o, i == r && (r.inputs = r.result = void 0)
                }, [o]), o.result
            }
            let eX = e => (0, k.useEffect)(e, eQ),
                eQ = [];

            function eJ(e) {
                let t = (0, k.useRef)();
                return (0, k.useEffect)(() => {
                    t.current = e
                }), t.current
            }
        },
        5449: function(e, t, r) {
            "use strict";
            r.d(t, {
                a: function() {
                    return s
                },
                useSpring: function() {
                    return i.useSpring
                }
            });
            var n = r(9662),
                i = r(4928),
                o = r(1132),
                a = r(1314);
            let l = ["primitive"].concat(Object.keys(r(9477)).filter(e => /^[A-Z]/.test(e)).map(e => e[0].toLowerCase() + e.slice(1)));
            i.Globals.assign({
                createStringInterpolator: o.qS,
                colors: o.O9,
                frameLoop: "demand"
            }), (0, n.n)(() => {
                o.Wn.advance()
            });
            let s = (0, a.Ld)(l, {
                applyAnimatedValues: n.j
            }).animated
        },
        9594: function(e, t, r) {
            "use strict";
            r.d(t, {
                qA: function() {
                    return eu
                }
            });
            var n = r(7462),
                i = r(7294),
                o = r(9662),
                a = r(9477);
            let l = e => e && e.isCubeTexture;
            class s extends a.Mesh {
                constructor(e, t) {
                    var r, n;
                    let i = l(e),
                        o = Math.floor(Math.log2((null != (n = i ? null == (r = e.image[0]) ? void 0 : r.width : e.image.width) ? n : 1024) / 4)),
                        s = Math.pow(2, o),
                        u = `
        varying vec3 vWorldPosition;
        void main() 
        {
            vec4 worldPosition = ( modelMatrix * vec4( position, 1.0 ) );
            vWorldPosition = worldPosition.xyz;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
        `,
                        c = [i ? "#define ENVMAP_TYPE_CUBE" : "", `#define CUBEUV_TEXEL_WIDTH ${1/(3*Math.max(s,112))}`, `#define CUBEUV_TEXEL_HEIGHT ${1/(4*s)}`, `#define CUBEUV_MAX_MIP ${o}.0`].join("\n") + `
        #define ENVMAP_TYPE_CUBE_UV
        varying vec3 vWorldPosition;
        uniform float radius;
        uniform float height;
        uniform float angle;
        #ifdef ENVMAP_TYPE_CUBE
            uniform samplerCube map;
        #else
            uniform sampler2D map;
        #endif
        // From: https://www.shadertoy.com/view/4tsBD7
        float diskIntersectWithBackFaceCulling( vec3 ro, vec3 rd, vec3 c, vec3 n, float r ) 
        {
            float d = dot ( rd, n );
            
            if( d > 0.0 ) { return 1e6; }
            
            vec3  o = ro - c;
            float t = - dot( n, o ) / d;
            vec3  q = o + rd * t;
            
            return ( dot( q, q ) < r * r ) ? t : 1e6;
        }
        // From: https://www.iquilezles.org/www/articles/intersectors/intersectors.htm
        float sphereIntersect( vec3 ro, vec3 rd, vec3 ce, float ra ) 
        {
            vec3 oc = ro - ce;
            float b = dot( oc, rd );
            float c = dot( oc, oc ) - ra * ra;
            float h = b * b - c;
            
            if( h < 0.0 ) { return -1.0; }
            
            h = sqrt( h );
            
            return - b + h;
        }
        vec3 project() 
        {
            vec3 p = normalize( vWorldPosition );
            vec3 camPos = cameraPosition;
            camPos.y -= height;
            float intersection = sphereIntersect( camPos, p, vec3( 0.0 ), radius );
            if( intersection > 0.0 ) {
                
                vec3 h = vec3( 0.0, - height, 0.0 );
                float intersection2 = diskIntersectWithBackFaceCulling( camPos, p, h, vec3( 0.0, 1.0, 0.0 ), radius );
                p = ( camPos + min( intersection, intersection2 ) * p ) / radius;
            } else {
                p = vec3( 0.0, 1.0, 0.0 );
            }
            return p;
        }
        #include <common>
        #include <cube_uv_reflection_fragment>
        void main() 
        {
            vec3 projectedWorldPosition = project();
            
            #ifdef ENVMAP_TYPE_CUBE
                vec3 outcolor = textureCube( map, projectedWorldPosition ).rgb;
            #else
                vec3 direction = normalize( projectedWorldPosition );
                vec2 uv = equirectUv( direction );
                vec3 outcolor = texture2D( map, uv ).rgb;
            #endif
            gl_FragColor = vec4( outcolor, 1.0 );
            #include <tonemapping_fragment>
            #include <${parseInt(a.REVISION.replace(/\D+/g,""))>=154?"colorspace_fragment":"encodings_fragment"}>
        }
        `;
                    super(new a.IcosahedronGeometry(1, 16), new a.ShaderMaterial({
                        uniforms: {
                            map: {
                                value: e
                            },
                            height: {
                                value: (null == t ? void 0 : t.height) || 15
                            },
                            radius: {
                                value: (null == t ? void 0 : t.radius) || 100
                            }
                        },
                        fragmentShader: c,
                        vertexShader: u,
                        side: a.DoubleSide
                    }))
                }
                set radius(e) {
                    this.material.uniforms.radius.value = e
                }
                get radius() {
                    return this.material.uniforms.radius.value
                }
                set height(e) {
                    this.material.uniforms.height.value = e
                }
                get height() {
                    return this.material.uniforms.height.value
                }
            }
            class u extends a.DataTextureLoader {
                constructor(e) {
                    super(e), this.type = a.HalfFloatType
                }
                parse(e) {
                    let t = function(e, t) {
                            switch (e) {
                                case 1:
                                    console.error("THREE.RGBELoader Read Error: " + (t || ""));
                                    break;
                                case 2:
                                    console.error("THREE.RGBELoader Write Error: " + (t || ""));
                                    break;
                                case 3:
                                    console.error("THREE.RGBELoader Bad File Format: " + (t || ""));
                                    break;
                                default:
                                    console.error("THREE.RGBELoader: Error: " + (t || ""))
                            }
                            return -1
                        },
                        r = function(e, t, r) {
                            t = t || 1024;
                            let n = e.pos,
                                i = -1,
                                o = 0,
                                a = "",
                                l = String.fromCharCode.apply(null, new Uint16Array(e.subarray(n, n + 128)));
                            for (; 0 > (i = l.indexOf("\n")) && o < t && n < e.byteLength;) a += l, o += l.length, n += 128, l += String.fromCharCode.apply(null, new Uint16Array(e.subarray(n, n + 128)));
                            return -1 < i && (!1 !== r && (e.pos += o + i + 1), a + l.slice(0, i))
                        },
                        n = new Uint8Array(e);
                    n.pos = 0;
                    let i = function(e) {
                        let n, i;
                        let o = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,
                            a = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,
                            l = /^\s*FORMAT=(\S+)\s*$/,
                            s = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,
                            u = {
                                valid: 0,
                                string: "",
                                comments: "",
                                programtype: "RGBE",
                                format: "",
                                gamma: 1,
                                exposure: 1,
                                width: 0,
                                height: 0
                            };
                        if (e.pos >= e.byteLength || !(n = r(e))) return t(1, "no header found");
                        if (!(i = n.match(/^#\?(\S+)/))) return t(3, "bad initial token");
                        for (u.valid |= 1, u.programtype = i[1], u.string += n + "\n"; !1 !== (n = r(e));) {
                            if (u.string += n + "\n", "#" === n.charAt(0)) {
                                u.comments += n + "\n";
                                continue
                            }
                            if ((i = n.match(o)) && (u.gamma = parseFloat(i[1])), (i = n.match(a)) && (u.exposure = parseFloat(i[1])), (i = n.match(l)) && (u.valid |= 2, u.format = i[1]), (i = n.match(s)) && (u.valid |= 4, u.height = parseInt(i[1], 10), u.width = parseInt(i[2], 10)), 2 & u.valid && 4 & u.valid) break
                        }
                        return 2 & u.valid ? 4 & u.valid ? u : t(3, "missing image size specifier") : t(3, "missing format specifier")
                    }(n);
                    if (-1 !== i) {
                        let e = i.width,
                            r = i.height,
                            o = function(e, r, n) {
                                if (r < 8 || r > 32767 || 2 !== e[0] || 2 !== e[1] || 128 & e[2]) return new Uint8Array(e);
                                if (r !== (e[2] << 8 | e[3])) return t(3, "wrong scanline width");
                                let i = new Uint8Array(4 * r * n);
                                if (!i.length) return t(4, "unable to allocate buffer space");
                                let o = 0,
                                    a = 0,
                                    l = 4 * r,
                                    s = new Uint8Array(4),
                                    u = new Uint8Array(l),
                                    c = n;
                                for (; c > 0 && a < e.byteLength;) {
                                    if (a + 4 > e.byteLength) return t(1);
                                    if (s[0] = e[a++], s[1] = e[a++], s[2] = e[a++], s[3] = e[a++], 2 != s[0] || 2 != s[1] || (s[2] << 8 | s[3]) != r) return t(3, "bad rgbe scanline format");
                                    let n = 0,
                                        f;
                                    for (; n < l && a < e.byteLength;) {
                                        let r = (f = e[a++]) > 128;
                                        if (r && (f -= 128), 0 === f || n + f > l) return t(3, "bad scanline data");
                                        if (r) {
                                            let t = e[a++];
                                            for (let e = 0; e < f; e++) u[n++] = t
                                        } else u.set(e.subarray(a, a + f), n), n += f, a += f
                                    }
                                    for (let e = 0; e < r; e++) {
                                        let t = 0;
                                        i[o] = u[e + t], t += r, i[o + 1] = u[e + t], t += r, i[o + 2] = u[e + t], t += r, i[o + 3] = u[e + t], o += 4
                                    }
                                    c--
                                }
                                return i
                            }(n.subarray(n.pos), e, r);
                        if (-1 !== o) {
                            let t, n, l;
                            switch (this.type) {
                                case a.FloatType:
                                    let s = new Float32Array(4 * (l = o.length / 4));
                                    for (let e = 0; e < l; e++) ! function(e, t, r, n) {
                                        let i = Math.pow(2, e[t + 3] - 128) / 255;
                                        r[n + 0] = e[t + 0] * i, r[n + 1] = e[t + 1] * i, r[n + 2] = e[t + 2] * i, r[n + 3] = 1
                                    }(o, 4 * e, s, 4 * e);
                                    t = s, n = a.FloatType;
                                    break;
                                case a.HalfFloatType:
                                    let u = new Uint16Array(4 * (l = o.length / 4));
                                    for (let e = 0; e < l; e++) ! function(e, t, r, n) {
                                        let i = Math.pow(2, e[t + 3] - 128) / 255;
                                        r[n + 0] = a.DataUtils.toHalfFloat(Math.min(e[t + 0] * i, 65504)), r[n + 1] = a.DataUtils.toHalfFloat(Math.min(e[t + 1] * i, 65504)), r[n + 2] = a.DataUtils.toHalfFloat(Math.min(e[t + 2] * i, 65504)), r[n + 3] = a.DataUtils.toHalfFloat(1)
                                    }(o, 4 * e, u, 4 * e);
                                    t = u, n = a.HalfFloatType;
                                    break;
                                default:
                                    console.error("THREE.RGBELoader: unsupported type: ", this.type)
                            }
                            return {
                                width: e,
                                height: r,
                                data: t,
                                header: i.string,
                                gamma: i.gamma,
                                exposure: i.exposure,
                                type: n
                            }
                        }
                    }
                    return null
                }
                setDataType(e) {
                    return this.type = e, this
                }
                load(e, t, r, n) {
                    return super.load(e, function(e, r) {
                        switch (e.type) {
                            case a.FloatType:
                            case a.HalfFloatType:
                                "colorSpace" in e ? e.colorSpace = "srgb-linear" : e.encoding = 3e3, e.minFilter = a.LinearFilter, e.magFilter = a.LinearFilter, e.generateMipmaps = !1, e.flipY = !0
                        }
                        t && t(e, r)
                    }, r, n)
                }
            }
            var c = {},
                f = Uint8Array,
                d = Uint16Array,
                h = Uint32Array,
                p = new f([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
                m = new f([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
                g = new f([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
                v = function(e, t) {
                    for (var r = new d(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
                    for (var i = new h(r[30]), n = 1; n < 30; ++n)
                        for (var o = r[n]; o < r[n + 1]; ++o) i[o] = o - r[n] << 5 | n;
                    return [r, i]
                },
                b = v(p, 2),
                y = b[0],
                w = b[1];
            y[28] = 258, w[258] = 28;
            for (var E = v(m, 0), x = E[0], S = E[1], k = new d(32768), _ = 0; _ < 32768; ++_) {
                var C = (43690 & _) >>> 1 | (21845 & _) << 1;
                C = (61680 & (C = (52428 & C) >>> 2 | (13107 & C) << 2)) >>> 4 | (3855 & C) << 4, k[_] = ((65280 & C) >>> 8 | (255 & C) << 8) >>> 1
            }
            for (var O = function(e, t, r) {
                    for (var n, i = e.length, o = 0, a = new d(t); o < i; ++o) ++a[e[o] - 1];
                    var l = new d(t);
                    for (o = 0; o < t; ++o) l[o] = l[o - 1] + a[o - 1] << 1;
                    if (r) {
                        n = new d(1 << t);
                        var s = 15 - t;
                        for (o = 0; o < i; ++o)
                            if (e[o])
                                for (var u = o << 4 | e[o], c = t - e[o], f = l[e[o] - 1]++ << c, h = f | (1 << c) - 1; f <= h; ++f) n[k[f] >>> s] = u
                    } else
                        for (o = 0, n = new d(i); o < i; ++o) e[o] && (n[o] = k[l[e[o] - 1]++] >>> 15 - e[o]);
                    return n
                }, R = new f(288), _ = 0; _ < 144; ++_) R[_] = 8;
            for (var _ = 144; _ < 256; ++_) R[_] = 9;
            for (var _ = 256; _ < 280; ++_) R[_] = 7;
            for (var _ = 280; _ < 288; ++_) R[_] = 8;
            for (var P = new f(32), _ = 0; _ < 32; ++_) P[_] = 5;
            var T = O(R, 9, 1),
                M = O(P, 5, 1),
                $ = function(e) {
                    for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
                    return t
                },
                A = function(e, t, r) {
                    var n = t / 8 | 0;
                    return (e[n] | e[n + 1] << 8) >> (7 & t) & r
                },
                I = function(e, t) {
                    var r = t / 8 | 0;
                    return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (7 & t)
                },
                j = function(e) {
                    return (e / 8 | 0) + (7 & e && 1)
                },
                D = function(e, t, r) {
                    (null == t || t < 0) && (t = 0), (null == r || r > e.length) && (r = e.length);
                    var n = new(e instanceof d ? d : e instanceof h ? h : f)(r - t);
                    return n.set(e.subarray(t, r)), n
                },
                L = function(e, t, r) {
                    var n = e.length;
                    if (!n || r && !r.l && n < 5) return t || new f(0);
                    var i = !t || r,
                        o = !r || r.i;
                    r || (r = {}), t || (t = new f(3 * n));
                    var a = function(e) {
                            var r = t.length;
                            if (e > r) {
                                var n = new f(Math.max(2 * r, e));
                                n.set(t), t = n
                            }
                        },
                        l = r.f || 0,
                        s = r.p || 0,
                        u = r.b || 0,
                        c = r.l,
                        d = r.d,
                        h = r.m,
                        v = r.n,
                        b = 8 * n;
                    do {
                        if (!c) {
                            r.f = l = A(e, s, 1);
                            var w = A(e, s + 1, 3);
                            if (s += 3, w) {
                                if (1 == w) c = T, d = M, h = 9, v = 5;
                                else if (2 == w) {
                                    var E = A(e, s, 31) + 257,
                                        S = A(e, s + 10, 15) + 4,
                                        k = E + A(e, s + 5, 31) + 1;
                                    s += 14;
                                    for (var _ = new f(k), C = new f(19), R = 0; R < S; ++R) C[g[R]] = A(e, s + 3 * R, 7);
                                    s += 3 * S;
                                    for (var P = $(C), L = (1 << P) - 1, z = O(C, P, 1), R = 0; R < k;) {
                                        var N = z[A(e, s, L)];
                                        s += 15 & N;
                                        var F = N >>> 4;
                                        if (F < 16) _[R++] = F;
                                        else {
                                            var B = 0,
                                                U = 0;
                                            for (16 == F ? (U = 3 + A(e, s, 3), s += 2, B = _[R - 1]) : 17 == F ? (U = 3 + A(e, s, 7), s += 3) : 18 == F && (U = 11 + A(e, s, 127), s += 7); U--;) _[R++] = B
                                        }
                                    }
                                    var H = _.subarray(0, E),
                                        W = _.subarray(E);
                                    h = $(H), v = $(W), c = O(H, h, 1), d = O(W, v, 1)
                                } else throw "invalid block type"
                            } else {
                                var F = j(s) + 4,
                                    V = e[F - 4] | e[F - 3] << 8,
                                    q = F + V;
                                if (q > n) {
                                    if (o) throw "unexpected EOF";
                                    break
                                }
                                i && a(u + V), t.set(e.subarray(F, q), u), r.b = u += V, r.p = s = 8 * q;
                                continue
                            }
                            if (s > b) {
                                if (o) throw "unexpected EOF";
                                break
                            }
                        }
                        i && a(u + 131072);
                        for (var G = (1 << h) - 1, K = (1 << v) - 1, Y = s;; Y = s) {
                            var B = c[I(e, s) & G],
                                Z = B >>> 4;
                            if ((s += 15 & B) > b) {
                                if (o) throw "unexpected EOF";
                                break
                            }
                            if (!B) throw "invalid length/literal";
                            if (Z < 256) t[u++] = Z;
                            else if (256 == Z) {
                                Y = s, c = null;
                                break
                            } else {
                                var X = Z - 254;
                                if (Z > 264) {
                                    var R = Z - 257,
                                        Q = p[R];
                                    X = A(e, s, (1 << Q) - 1) + y[R], s += Q
                                }
                                var J = d[I(e, s) & K],
                                    ee = J >>> 4;
                                if (!J) throw "invalid distance";
                                s += 15 & J;
                                var W = x[ee];
                                if (ee > 3) {
                                    var Q = m[ee];
                                    W += I(e, s) & (1 << Q) - 1, s += Q
                                }
                                if (s > b) {
                                    if (o) throw "unexpected EOF";
                                    break
                                }
                                i && a(u + 131072);
                                for (var et = u + X; u < et; u += 4) t[u] = t[u - W], t[u + 1] = t[u + 1 - W], t[u + 2] = t[u + 2 - W], t[u + 3] = t[u + 3 - W];
                                u = et
                            }
                        }
                        r.l = c, r.p = Y, r.b = u, c && (l = 1, r.m = h, r.d = d, r.n = v)
                    } while (!l);
                    return u == t.length ? t : D(t, 0, u)
                },
                z = function(e, t, r) {
                    r <<= 7 & t;
                    var n = t / 8 | 0;
                    e[n] |= r, e[n + 1] |= r >>> 8
                },
                N = function(e, t, r) {
                    r <<= 7 & t;
                    var n = t / 8 | 0;
                    e[n] |= r, e[n + 1] |= r >>> 8, e[n + 2] |= r >>> 16
                },
                F = function(e, t) {
                    for (var r = [], n = 0; n < e.length; ++n) e[n] && r.push({
                        s: n,
                        f: e[n]
                    });
                    var i = r.length,
                        o = r.slice();
                    if (!i) return [G, 0];
                    if (1 == i) {
                        var a = new f(r[0].s + 1);
                        return a[r[0].s] = 1, [a, 1]
                    }
                    r.sort(function(e, t) {
                        return e.f - t.f
                    }), r.push({
                        s: -1,
                        f: 25001
                    });
                    var l = r[0],
                        s = r[1],
                        u = 0,
                        c = 1,
                        h = 2;
                    for (r[0] = {
                            s: -1,
                            f: l.f + s.f,
                            l: l,
                            r: s
                        }; c != i - 1;) l = r[r[u].f < r[h].f ? u++ : h++], s = r[u != c && r[u].f < r[h].f ? u++ : h++], r[c++] = {
                        s: -1,
                        f: l.f + s.f,
                        l: l,
                        r: s
                    };
                    for (var p = o[0].s, n = 1; n < i; ++n) o[n].s > p && (p = o[n].s);
                    var m = new d(p + 1),
                        g = B(r[c - 1], m, 0);
                    if (g > t) {
                        var n = 0,
                            v = 0,
                            b = g - t,
                            y = 1 << b;
                        for (o.sort(function(e, t) {
                                return m[t.s] - m[e.s] || e.f - t.f
                            }); n < i; ++n) {
                            var w = o[n].s;
                            if (m[w] > t) v += y - (1 << g - m[w]), m[w] = t;
                            else break
                        }
                        for (v >>>= b; v > 0;) {
                            var E = o[n].s;
                            m[E] < t ? v -= 1 << t - m[E]++ - 1 : ++n
                        }
                        for (; n >= 0 && v; --n) {
                            var x = o[n].s;
                            m[x] == t && (--m[x], ++v)
                        }
                        g = t
                    }
                    return [new f(m), g]
                },
                B = function(e, t, r) {
                    return -1 == e.s ? Math.max(B(e.l, t, r + 1), B(e.r, t, r + 1)) : t[e.s] = r
                },
                U = function(e) {
                    for (var t = e.length; t && !e[--t];);
                    for (var r = new d(++t), n = 0, i = e[0], o = 1, a = function(e) {
                            r[n++] = e
                        }, l = 1; l <= t; ++l)
                        if (e[l] == i && l != t) ++o;
                        else {
                            if (!i && o > 2) {
                                for (; o > 138; o -= 138) a(32754);
                                o > 2 && (a(o > 10 ? o - 11 << 5 | 28690 : o - 3 << 5 | 12305), o = 0)
                            } else if (o > 3) {
                                for (a(i), --o; o > 6; o -= 6) a(8304);
                                o > 2 && (a(o - 3 << 5 | 8208), o = 0)
                            }
                            for (; o--;) a(i);
                            o = 1, i = e[l]
                        }
                    return [r.subarray(0, n), t]
                },
                H = function(e, t) {
                    for (var r = 0, n = 0; n < t.length; ++n) r += e[n] * t[n];
                    return r
                },
                W = function(e, t, r) {
                    var n = r.length,
                        i = j(t + 2);
                    e[i] = 255 & n, e[i + 1] = n >>> 8, e[i + 2] = 255 ^ e[i], e[i + 3] = 255 ^ e[i + 1];
                    for (var o = 0; o < n; ++o) e[i + o + 4] = r[o];
                    return (i + 4 + n) * 8
                },
                V = function(e, t, r, n, i, o, a, l, s, u, c) {
                    z(t, c++, r), ++i[256];
                    for (var f, h, v, b, y = F(i, 15), w = y[0], E = y[1], x = F(o, 15), S = x[0], k = x[1], _ = U(w), C = _[0], T = _[1], M = U(S), $ = M[0], A = M[1], I = new d(19), j = 0; j < C.length; ++j) I[31 & C[j]]++;
                    for (var j = 0; j < $.length; ++j) I[31 & $[j]]++;
                    for (var D = F(I, 7), L = D[0], B = D[1], V = 19; V > 4 && !L[g[V - 1]]; --V);
                    var q = u + 5 << 3,
                        G = H(i, R) + H(o, P) + a,
                        K = H(i, w) + H(o, S) + a + 14 + 3 * V + H(I, L) + (2 * I[16] + 3 * I[17] + 7 * I[18]);
                    if (q <= G && q <= K) return W(t, c, e.subarray(s, s + u));
                    if (z(t, c, 1 + (K < G)), c += 2, K < G) {
                        f = O(w, E, 0), h = w, v = O(S, k, 0), b = S;
                        var Y = O(L, B, 0);
                        z(t, c, T - 257), z(t, c + 5, A - 1), z(t, c + 10, V - 4), c += 14;
                        for (var j = 0; j < V; ++j) z(t, c + 3 * j, L[g[j]]);
                        c += 3 * V;
                        for (var Z = [C, $], X = 0; X < 2; ++X)
                            for (var Q = Z[X], j = 0; j < Q.length; ++j) {
                                var J = 31 & Q[j];
                                z(t, c, Y[J]), c += L[J], J > 15 && (z(t, c, Q[j] >>> 5 & 127), c += Q[j] >>> 12)
                            }
                    } else f = null, h = R, v = null, b = P;
                    for (var j = 0; j < l; ++j)
                        if (n[j] > 255) {
                            var J = n[j] >>> 18 & 31;
                            N(t, c, f[J + 257]), c += h[J + 257], J > 7 && (z(t, c, n[j] >>> 23 & 31), c += p[J]);
                            var ee = 31 & n[j];
                            N(t, c, v[ee]), c += b[ee], ee > 3 && (N(t, c, n[j] >>> 5 & 8191), c += m[ee])
                        } else N(t, c, f[n[j]]), c += h[n[j]];
                    return N(t, c, f[256]), c + h[256]
                },
                q = new h([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
                G = new f(0),
                K = function(e) {
                    if ((15 & e[0]) != 8 || e[0] >>> 4 > 7 || (e[0] << 8 | e[1]) % 31) throw "invalid zlib data";
                    if (32 & e[1]) throw "invalid zlib data: preset dictionaries not supported"
                };

            function Y(e, t) {
                return L((K(e), e.subarray(2, -4)), t)
            }
            var Z = "undefined" != typeof TextDecoder && new TextDecoder;
            try {
                Z.decode(G, {
                    stream: !0
                })
            } catch (e) {}
            let X = "colorSpace" in new a.Texture;
            class Q extends a.DataTextureLoader {
                constructor(e) {
                    super(e), this.type = a.HalfFloatType
                }
                parse(e) {
                    let t = {
                        l: 0,
                        c: 0,
                        lc: 0
                    };

                    function r(e, r, n, i, o) {
                        for (; n < e;) r = r << 8 | C(i, o), n += 8;
                        n -= e, t.l = r >> n & (1 << e) - 1, t.c = r, t.lc = n
                    }
                    let n = Array(59),
                        i = {
                            c: 0,
                            lc: 0
                        };

                    function o(e, t, r, n) {
                        e = e << 8 | C(r, n), t += 8, i.c = e, i.lc = t
                    }
                    let l = {
                        c: 0,
                        lc: 0
                    };

                    function s(e, t, r, n, a, s, u, c, f, d) {
                        if (e == t) {
                            n < 8 && (o(r, n, a, u), r = i.c, n = i.lc);
                            var h = r >> (n -= 8),
                                h = new Uint8Array([h])[0];
                            if (f.value + h > d) return !1;
                            for (var p = c[f.value - 1]; h-- > 0;) c[f.value++] = p
                        } else {
                            if (!(f.value < d)) return !1;
                            c[f.value++] = e
                        }
                        l.c = r, l.lc = n
                    }

                    function u(e) {
                        var t = 65535 & e;
                        return t > 32767 ? t - 65536 : t
                    }
                    let c = {
                        a: 0,
                        b: 0
                    };

                    function f(e, t) {
                        var r = u(e),
                            n = u(t),
                            i = r + (1 & n) + (n >> 1),
                            o = i - n;
                        c.a = i, c.b = o
                    }

                    function d(e, t) {
                        var r = 65535 & t,
                            n = (65535 & e) - (r >> 1) & 65535;
                        c.a = r + n - 32768 & 65535, c.b = n
                    }

                    function h(e, a, u, c, f, d) {
                        var h = u.value,
                            p = _(a, u),
                            m = _(a, u);
                        u.value += 4;
                        var g = _(a, u);
                        if (u.value += 4, p < 0 || p >= 65537 || m < 0 || m >= 65537) throw "Something wrong with HUF_ENCSIZE";
                        var v = Array(65537),
                            b = Array(16384);
                        ! function(e) {
                            for (var t = 0; t < 16384; t++) e[t] = {}, e[t].len = 0, e[t].lit = 0, e[t].p = null
                        }(b);
                        var y = c - (u.value - h);
                        if (! function(e, i, o, a, l, s, u) {
                                for (var c = 0, f = 0; l <= s; l++) {
                                    if (o.value - o.value > a) return !1;
                                    r(6, c, f, e, o);
                                    var d = t.l;
                                    if (c = t.c, f = t.lc, u[l] = d, 63 == d) {
                                        if (o.value - o.value > a) throw "Something wrong with hufUnpackEncTable";
                                        r(8, c, f, e, o);
                                        var h = t.l + 6;
                                        if (c = t.c, f = t.lc, l + h > s + 1) throw "Something wrong with hufUnpackEncTable";
                                        for (; h--;) u[l++] = 0;
                                        l--
                                    } else if (d >= 59) {
                                        var h = d - 59 + 2;
                                        if (l + h > s + 1) throw "Something wrong with hufUnpackEncTable";
                                        for (; h--;) u[l++] = 0;
                                        l--
                                    }
                                }! function(e) {
                                    for (var t = 0; t <= 58; ++t) n[t] = 0;
                                    for (var t = 0; t < 65537; ++t) n[e[t]] += 1;
                                    for (var r = 0, t = 58; t > 0; --t) {
                                        var i = r + n[t] >> 1;
                                        n[t] = r, r = i
                                    }
                                    for (var t = 0; t < 65537; ++t) {
                                        var o = e[t];
                                        o > 0 && (e[t] = o | n[o]++ << 6)
                                    }
                                }(u)
                            }(e, 0, u, y, p, m, v), g > 8 * (c - (u.value - h))) throw "Something wrong with hufUncompress";
                        ! function(e, t, r, n) {
                            for (; t <= r; t++) {
                                var i = e[t] >> 6,
                                    o = 63 & e[t];
                                if (i >> o) throw "Invalid table entry";
                                if (o > 14) {
                                    var a = n[i >> o - 14];
                                    if (a.len) throw "Invalid table entry";
                                    if (a.lit++, a.p) {
                                        var l = a.p;
                                        a.p = Array(a.lit);
                                        for (var s = 0; s < a.lit - 1; ++s) a.p[s] = l[s]
                                    } else a.p = [, ];
                                    a.p[a.lit - 1] = t
                                } else if (o)
                                    for (var u = 0, s = 1 << 14 - o; s > 0; s--) {
                                        var a = n[(i << 14 - o) + u];
                                        if (a.len || a.p) throw "Invalid table entry";
                                        a.len = o, a.lit = t, u++
                                    }
                            }
                        }(v, p, m, b),
                        function(e, t, r, n, a, u, c, f, d, h) {
                            for (var p = 0, m = 0, g = Math.trunc(a.value + (u + 7) / 8); a.value < g;)
                                for (o(p, m, r, a), p = i.c, m = i.lc; m >= 14;) {
                                    var v = t[p >> m - 14 & 16383];
                                    if (v.len) m -= v.len, s(v.lit, c, p, m, r, n, a, d, h, f), p = l.c, m = l.lc;
                                    else {
                                        if (!v.p) throw "hufDecode issues";
                                        for (b = 0; b < v.lit; b++) {
                                            for (var b, y = 63 & e[v.p[b]]; m < y && a.value < g;) o(p, m, r, a), p = i.c, m = i.lc;
                                            if (m >= y && e[v.p[b]] >> 6 == (p >> m - y & (1 << y) - 1)) {
                                                m -= y, s(v.p[b], c, p, m, r, n, a, d, h, f), p = l.c, m = l.lc;
                                                break
                                            }
                                        }
                                        if (b == v.lit) throw "hufDecode issues"
                                    }
                                }
                            var w = 8 - u & 7;
                            for (p >>= w, m -= w; m > 0;) {
                                var v = t[p << 14 - m & 16383];
                                if (v.len) m -= v.len, s(v.lit, c, p, m, r, n, a, d, h, f), p = l.c, m = l.lc;
                                else throw "hufDecode issues"
                            }
                        }(v, b, e, a, u, g, m, d, f, {
                            value: 0
                        })
                    }

                    function p(e) {
                        for (var t = 1; t < e.length; t++) {
                            var r = e[t - 1] + e[t] - 128;
                            e[t] = r
                        }
                    }

                    function m(e, t) {
                        for (var r = 0, n = Math.floor((e.length + 1) / 2), i = 0, o = e.length - 1; !(i > o) && (t[i++] = e[r++], !(i > o));) t[i++] = e[n++]
                    }

                    function g(e) {
                        for (var t = e.byteLength, r = [], n = 0, i = new DataView(e); t > 0;) {
                            var o = i.getInt8(n++);
                            if (o < 0) {
                                var a = -o;
                                t -= a + 1;
                                for (var l = 0; l < a; l++) r.push(i.getUint8(n++))
                            } else {
                                var a = o;
                                t -= 2;
                                for (var s = i.getUint8(n++), l = 0; l < a + 1; l++) r.push(s)
                            }
                        }
                        return r
                    }

                    function v(e) {
                        return new DataView(e.array.buffer, e.offset.value, e.size)
                    }

                    function b(e) {
                        var t = new Uint8Array(g(e.viewer.buffer.slice(e.offset.value, e.offset.value + e.size))),
                            r = new Uint8Array(t.length);
                        return p(t), m(t, r), new DataView(r.buffer)
                    }

                    function y(e) {
                        var t = Y(e.array.slice(e.offset.value, e.offset.value + e.size)),
                            r = new Uint8Array(t.length);
                        return p(t), m(t, r), new DataView(r.buffer)
                    }

                    function w(e) {
                        for (var t = e.viewer, r = {
                                value: e.offset.value
                            }, n = new Uint16Array(e.width * e.scanlineBlockSize * (e.channels * e.type)), i = new Uint8Array(8192), o = 0, a = Array(e.channels), l = 0; l < e.channels; l++) a[l] = {}, a[l].start = o, a[l].end = a[l].start, a[l].nx = e.width, a[l].ny = e.lines, a[l].size = e.type, o += a[l].nx * a[l].ny * a[l].size;
                        var s = $(t, r),
                            u = $(t, r);
                        if (u >= 8192) throw "Something is wrong with PIZ_COMPRESSION BITMAP_SIZE";
                        if (s <= u)
                            for (var l = 0; l < u - s + 1; l++) i[l + s] = O(t, r);
                        var p = new Uint16Array(65536),
                            m = function(e, t) {
                                for (var r = 0, n = 0; n < 65536; ++n)(0 == n || e[n >> 3] & 1 << (7 & n)) && (t[r++] = n);
                                for (var i = r - 1; r < 65536;) t[r++] = 0;
                                return i
                            }(i, p),
                            g = _(t, r);
                        h(e.array, t, r, g, n, o);
                        for (var l = 0; l < e.channels; ++l)
                            for (var v = a[l], b = 0; b < a[l].size; ++b) ! function(e, t, r, n, i, o, a) {
                                for (var l = a < 16384, s = r > i ? i : r, u = 1; u <= s;) u <<= 1;
                                for (u >>= 1, h = u, u >>= 1; u >= 1;) {
                                    for (var h, p, m, g, v, b = 0, y = 0 + o * (i - h), w = o * u, E = o * h, x = n * u, S = n * h; b <= y; b += E) {
                                        for (var k = b, _ = b + n * (r - h); k <= _; k += S) {
                                            var C = k + x,
                                                O = k + w,
                                                R = O + x;
                                            l ? (f(e[k + t], e[O + t]), p = c.a, g = c.b, f(e[C + t], e[R + t]), m = c.a, v = c.b, f(p, m), e[k + t] = c.a, e[C + t] = c.b, f(g, v)) : (d(e[k + t], e[O + t]), p = c.a, g = c.b, d(e[C + t], e[R + t]), m = c.a, v = c.b, d(p, m), e[k + t] = c.a, e[C + t] = c.b, d(g, v)), e[O + t] = c.a, e[R + t] = c.b
                                        }
                                        if (r & u) {
                                            var O = k + w;
                                            l ? f(e[k + t], e[O + t]) : d(e[k + t], e[O + t]), p = c.a, e[O + t] = c.b, e[k + t] = p
                                        }
                                    }
                                    if (i & u)
                                        for (var k = b, _ = b + n * (r - h); k <= _; k += S) {
                                            var C = k + x;
                                            l ? f(e[k + t], e[C + t]) : d(e[k + t], e[C + t]), p = c.a, e[C + t] = c.b, e[k + t] = p
                                        }
                                    h = u, u >>= 1
                                }
                            }(n, v.start + b, v.nx, v.size, v.ny, v.nx * v.size, m);
                        ! function(e, t, r) {
                            for (var n = 0; n < r; ++n) t[n] = e[t[n]]
                        }(p, n, o);
                        for (var y = 0, w = new Uint8Array(n.buffer.byteLength), E = 0; E < e.lines; E++)
                            for (var x = 0; x < e.channels; x++) {
                                var v = a[x],
                                    S = v.nx * v.size,
                                    k = new Uint8Array(n.buffer, 2 * v.end, 2 * S);
                                w.set(k, y), y += 2 * S, v.end += S
                            }
                        return new DataView(w.buffer)
                    }

                    function E(e) {
                        var t = Y(e.array.slice(e.offset.value, e.offset.value + e.size));
                        let r = e.lines * e.channels * e.width,
                            n = 1 == e.type ? new Uint16Array(r) : new Uint32Array(r),
                            i = 0,
                            o = 0,
                            a = [, , , , ];
                        for (let r = 0; r < e.lines; r++)
                            for (let r = 0; r < e.channels; r++) {
                                let r = 0;
                                switch (e.type) {
                                    case 1:
                                        a[0] = i, a[1] = a[0] + e.width, i = a[1] + e.width;
                                        for (let i = 0; i < e.width; ++i) r += t[a[0]++] << 8 | t[a[1]++], n[o] = r, o++;
                                        break;
                                    case 2:
                                        a[0] = i, a[1] = a[0] + e.width, a[2] = a[1] + e.width, i = a[2] + e.width;
                                        for (let i = 0; i < e.width; ++i) r += t[a[0]++] << 24 | t[a[1]++] << 16 | t[a[2]++] << 8, n[o] = r, o++
                                }
                            }
                        return new DataView(n.buffer)
                    }

                    function x(e) {
                        var t = e.viewer,
                            r = {
                                value: e.offset.value
                            },
                            n = new Uint8Array(e.width * e.lines * (e.channels * e.type * 2)),
                            i = {
                                version: R(t, r),
                                unknownUncompressedSize: R(t, r),
                                unknownCompressedSize: R(t, r),
                                acCompressedSize: R(t, r),
                                dcCompressedSize: R(t, r),
                                rleCompressedSize: R(t, r),
                                rleUncompressedSize: R(t, r),
                                rleRawSize: R(t, r),
                                totalAcUncompressedCount: R(t, r),
                                totalDcUncompressedCount: R(t, r),
                                acCompression: R(t, r)
                            };
                        if (i.version < 2) throw "EXRLoader.parse: " + L.compression + " version " + i.version + " is unsupported";
                        for (var o = [], l = $(t, r) - 2; l > 0;) {
                            var s = S(t.buffer, r),
                                u = O(t, r),
                                c = u >> 2 & 3,
                                f = new Int8Array([(u >> 4) - 1])[0],
                                d = O(t, r);
                            o.push({
                                name: s,
                                index: f,
                                type: d,
                                compression: c
                            }), l -= s.length + 3
                        }
                        for (var p = L.channels, m = Array(e.channels), v = 0; v < e.channels; ++v) {
                            var b = m[v] = {},
                                w = p[v];
                            b.name = w.name, b.compression = 0, b.decoded = !1, b.type = w.pixelType, b.pLinear = w.pLinear, b.width = e.width, b.height = e.lines
                        }
                        for (var E = {
                                idx: [, , , ]
                            }, x = 0; x < e.channels; ++x)
                            for (var b = m[x], v = 0; v < o.length; ++v) {
                                var k = o[v];
                                b.name == k.name && (b.compression = k.compression, k.index >= 0 && (E.idx[k.index] = x), b.offset = x)
                            }
                        if (i.acCompressedSize > 0) switch (i.acCompression) {
                            case 0:
                                var _ = new Uint16Array(i.totalAcUncompressedCount);
                                h(e.array, t, r, i.acCompressedSize, _, i.totalAcUncompressedCount);
                                break;
                            case 1:
                                var C = e.array.slice(r.value, r.value + i.totalAcUncompressedCount),
                                    P = Y(C),
                                    _ = new Uint16Array(P.buffer);
                                r.value += i.totalAcUncompressedCount
                        }
                        if (i.dcCompressedSize > 0) {
                            var T = new Uint16Array(y({
                                array: e.array,
                                offset: r,
                                size: i.dcCompressedSize
                            }).buffer);
                            r.value += i.dcCompressedSize
                        }
                        if (i.rleRawSize > 0) {
                            var C = e.array.slice(r.value, r.value + i.rleCompressedSize),
                                P = Y(C),
                                A = g(P.buffer);
                            r.value += i.rleCompressedSize
                        }
                        for (var I = 0, j = Array(m.length), v = 0; v < j.length; ++v) j[v] = [];
                        for (var D = 0; D < e.lines; ++D)
                            for (var z = 0; z < m.length; ++z) j[z].push(I), I += m[z].width * e.type * 2;
                        ! function(e, t, r, n, i, o) {
                            var l = new DataView(o.buffer),
                                s = r[e.idx[0]].width,
                                u = r[e.idx[0]].height,
                                c = Math.floor(s / 8),
                                f = Math.ceil(s / 8),
                                d = Math.ceil(u / 8),
                                h = s - (f - 1) * 8,
                                p = u - (d - 1) * 8,
                                m = {
                                    value: 0
                                },
                                g = [, , , ],
                                v = [, , , ],
                                b = [, , , ],
                                y = [, , , ],
                                w = [, , , ];
                            for (let r = 0; r < 3; ++r) w[r] = t[e.idx[r]], g[r] = r < 1 ? 0 : g[r - 1] + f * d, v[r] = new Float32Array(64), b[r] = new Uint16Array(64), y[r] = new Uint16Array(64 * f);
                            for (let t = 0; t < d; ++t) {
                                var E, x, S = 8;
                                t == d - 1 && (S = p);
                                var k = 8;
                                for (let e = 0; e < f; ++e) {
                                    e == f - 1 && (k = h);
                                    for (let e = 0; e < 3; ++e) b[e].fill(0), b[e][0] = i[g[e]++],
                                        function(e, t, r) {
                                            for (var n, i = 1; i < 64;) 65280 == (n = t[e.value]) ? i = 64 : n >> 8 == 255 ? i += 255 & n : (r[i] = n, i++), e.value++
                                        }(m, n, b[e]), E = b[e], (x = v[e])[0] = M(E[0]), x[1] = M(E[1]), x[2] = M(E[5]), x[3] = M(E[6]), x[4] = M(E[14]), x[5] = M(E[15]), x[6] = M(E[27]), x[7] = M(E[28]), x[8] = M(E[2]), x[9] = M(E[4]), x[10] = M(E[7]), x[11] = M(E[13]), x[12] = M(E[16]), x[13] = M(E[26]), x[14] = M(E[29]), x[15] = M(E[42]), x[16] = M(E[3]), x[17] = M(E[8]), x[18] = M(E[12]), x[19] = M(E[17]), x[20] = M(E[25]), x[21] = M(E[30]), x[22] = M(E[41]), x[23] = M(E[43]), x[24] = M(E[9]), x[25] = M(E[11]), x[26] = M(E[18]), x[27] = M(E[24]), x[28] = M(E[31]), x[29] = M(E[40]), x[30] = M(E[44]), x[31] = M(E[53]), x[32] = M(E[10]), x[33] = M(E[19]), x[34] = M(E[23]), x[35] = M(E[32]), x[36] = M(E[39]), x[37] = M(E[45]), x[38] = M(E[52]), x[39] = M(E[54]), x[40] = M(E[20]), x[41] = M(E[22]), x[42] = M(E[33]), x[43] = M(E[38]), x[44] = M(E[46]), x[45] = M(E[51]), x[46] = M(E[55]), x[47] = M(E[60]), x[48] = M(E[21]), x[49] = M(E[34]), x[50] = M(E[37]), x[51] = M(E[47]), x[52] = M(E[50]), x[53] = M(E[56]), x[54] = M(E[59]), x[55] = M(E[61]), x[56] = M(E[35]), x[57] = M(E[36]), x[58] = M(E[48]), x[59] = M(E[49]), x[60] = M(E[57]), x[61] = M(E[58]), x[62] = M(E[62]), x[63] = M(E[63]),
                                        function(e) {
                                            let t = .5 * Math.cos(3.14159 / 16),
                                                r = .5 * Math.cos(3.14159 / 8),
                                                n = .5 * Math.cos(3 * 3.14159 / 16),
                                                i = .5 * Math.cos(3 * 3.14159 / 8);
                                            for (var o = [, , , , ], a = [, , , , ], l = [, , , , ], s = [, , , , ], u = 0; u < 8; ++u) {
                                                var c = 8 * u;
                                                o[0] = r * e[c + 2], o[1] = i * e[c + 2], o[2] = r * e[c + 6], o[3] = i * e[c + 6], a[0] = t * e[c + 1] + n * e[c + 3] + .2777854612564676 * e[c + 5] + .09754573032714427 * e[c + 7], a[1] = n * e[c + 1] - .09754573032714427 * e[c + 3] - t * e[c + 5] - .2777854612564676 * e[c + 7], a[2] = .2777854612564676 * e[c + 1] - t * e[c + 3] + .09754573032714427 * e[c + 5] + n * e[c + 7], a[3] = .09754573032714427 * e[c + 1] - .2777854612564676 * e[c + 3] + n * e[c + 5] - t * e[c + 7], l[0] = .35355362513961314 * (e[c + 0] + e[c + 4]), l[3] = .35355362513961314 * (e[c + 0] - e[c + 4]), l[1] = o[0] + o[3], l[2] = o[1] - o[2], s[0] = l[0] + l[1], s[1] = l[3] + l[2], s[2] = l[3] - l[2], s[3] = l[0] - l[1], e[c + 0] = s[0] + a[0], e[c + 1] = s[1] + a[1], e[c + 2] = s[2] + a[2], e[c + 3] = s[3] + a[3], e[c + 4] = s[3] - a[3], e[c + 5] = s[2] - a[2], e[c + 6] = s[1] - a[1], e[c + 7] = s[0] - a[0]
                                            }
                                            for (var f = 0; f < 8; ++f) o[0] = r * e[16 + f], o[1] = i * e[16 + f], o[2] = r * e[48 + f], o[3] = i * e[48 + f], a[0] = t * e[8 + f] + n * e[24 + f] + .2777854612564676 * e[40 + f] + .09754573032714427 * e[56 + f], a[1] = n * e[8 + f] - .09754573032714427 * e[24 + f] - t * e[40 + f] - .2777854612564676 * e[56 + f], a[2] = .2777854612564676 * e[8 + f] - t * e[24 + f] + .09754573032714427 * e[40 + f] + n * e[56 + f], a[3] = .09754573032714427 * e[8 + f] - .2777854612564676 * e[24 + f] + n * e[40 + f] - t * e[56 + f], l[0] = .35355362513961314 * (e[f] + e[32 + f]), l[3] = .35355362513961314 * (e[f] - e[32 + f]), l[1] = o[0] + o[3], l[2] = o[1] - o[2], s[0] = l[0] + l[1], s[1] = l[3] + l[2], s[2] = l[3] - l[2], s[3] = l[0] - l[1], e[0 + f] = s[0] + a[0], e[8 + f] = s[1] + a[1], e[16 + f] = s[2] + a[2], e[24 + f] = s[3] + a[3], e[32 + f] = s[3] - a[3], e[40 + f] = s[2] - a[2], e[48 + f] = s[1] - a[1], e[56 + f] = s[0] - a[0]
                                        }(v[e]);
                                    ! function(e) {
                                        for (var t = 0; t < 64; ++t) {
                                            var r = e[0][t],
                                                n = e[1][t],
                                                i = e[2][t];
                                            e[0][t] = r + 1.5747 * i, e[1][t] = r - .1873 * n - .4682 * i, e[2][t] = r + 1.8556 * n
                                        }
                                    }(v);
                                    for (let t = 0; t < 3; ++t) ! function(e, t, r) {
                                        for (var n, i = 0; i < 64; ++i) t[r + i] = a.DataUtils.toHalfFloat((n = e[i]) <= 1 ? Math.sign(n) * Math.pow(Math.abs(n), 2.2) : Math.sign(n) * Math.pow(9.025013291561939, Math.abs(n) - 1))
                                    }(v[t], y[t], 64 * e)
                                }
                                let o = 0;
                                for (let n = 0; n < 3; ++n) {
                                    let i = r[e.idx[n]].type;
                                    for (let e = 8 * t; e < 8 * t + S; ++e) {
                                        o = w[n][e];
                                        for (let t = 0; t < c; ++t) {
                                            let r = 64 * t + (7 & e) * 8;
                                            l.setUint16(o + 0 * i, y[n][r + 0], !0), l.setUint16(o + 2 * i, y[n][r + 1], !0), l.setUint16(o + 4 * i, y[n][r + 2], !0), l.setUint16(o + 6 * i, y[n][r + 3], !0), l.setUint16(o + 8 * i, y[n][r + 4], !0), l.setUint16(o + 10 * i, y[n][r + 5], !0), l.setUint16(o + 12 * i, y[n][r + 6], !0), l.setUint16(o + 14 * i, y[n][r + 7], !0), o += 16 * i
                                        }
                                    }
                                    if (c != f)
                                        for (let e = 8 * t; e < 8 * t + S; ++e) {
                                            let t = w[n][e] + 8 * c * 2 * i,
                                                r = 64 * c + (7 & e) * 8;
                                            for (let e = 0; e < k; ++e) l.setUint16(t + 2 * e * i, y[n][r + e], !0)
                                        }
                                }
                            }
                            for (var _ = new Uint16Array(s), l = new DataView(o.buffer), C = 0; C < 3; ++C) {
                                r[e.idx[C]].decoded = !0;
                                var O = r[e.idx[C]].type;
                                if (2 == r[C].type)
                                    for (var R = 0; R < u; ++R) {
                                        let e = w[C][R];
                                        for (var P = 0; P < s; ++P) _[P] = l.getUint16(e + 2 * P * O, !0);
                                        for (var P = 0; P < s; ++P) l.setFloat32(e + 2 * P * O, M(_[P]), !0)
                                    }
                            }
                        }(E, j, m, _, T, n);
                        for (var v = 0; v < m.length; ++v) {
                            var b = m[v];
                            if (!b.decoded) {
                                if (2 === b.compression)
                                    for (var N = 0, F = 0, D = 0; D < e.lines; ++D) {
                                        for (var B = j[v][N], U = 0; U < b.width; ++U) {
                                            for (var H = 0; H < 2 * b.type; ++H) n[B++] = A[F + H * b.width * b.height];
                                            F++
                                        }
                                        N++
                                    } else throw "EXRLoader.parse: unsupported channel compression"
                            }
                        }
                        return new DataView(n.buffer)
                    }

                    function S(e, t) {
                        for (var r = new Uint8Array(e), n = 0; 0 != r[t.value + n];) n += 1;
                        var i = new TextDecoder().decode(r.slice(t.value, t.value + n));
                        return t.value = t.value + n + 1, i
                    }

                    function k(e, t) {
                        var r = e.getInt32(t.value, !0);
                        return t.value = t.value + 4, r
                    }

                    function _(e, t) {
                        var r = e.getUint32(t.value, !0);
                        return t.value = t.value + 4, r
                    }

                    function C(e, t) {
                        var r = e[t.value];
                        return t.value = t.value + 1, r
                    }

                    function O(e, t) {
                        var r = e.getUint8(t.value);
                        return t.value = t.value + 1, r
                    }
                    let R = function(e, t) {
                        let r;
                        return "getBigInt64" in DataView.prototype ? r = Number(e.getBigInt64(t.value, !0)) : r = e.getUint32(t.value + 4, !0) + Number(e.getUint32(t.value, !0) << 32), t.value += 8, r
                    };

                    function P(e, t) {
                        var r = e.getFloat32(t.value, !0);
                        return t.value += 4, r
                    }

                    function T(e, t) {
                        return a.DataUtils.toHalfFloat(P(e, t))
                    }

                    function M(e) {
                        var t = (31744 & e) >> 10,
                            r = 1023 & e;
                        return (e >> 15 ? -1 : 1) * (t ? 31 === t ? r ? NaN : 1 / 0 : Math.pow(2, t - 15) * (1 + r / 1024) : r / 1024 * 6103515625e-14)
                    }

                    function $(e, t) {
                        var r = e.getUint16(t.value, !0);
                        return t.value += 2, r
                    }

                    function A(e, t) {
                        return M($(e, t))
                    }
                    let I = new DataView(e),
                        j = new Uint8Array(e),
                        D = {
                            value: 0
                        },
                        L = function(e, t, r) {
                            let n = {};
                            if (20000630 != e.getUint32(0, !0)) throw "THREE.EXRLoader: provided file doesn't appear to be in OpenEXR format.";
                            n.version = e.getUint8(4);
                            let i = e.getUint8(5);
                            n.spec = {
                                singleTile: !!(2 & i),
                                longName: !!(4 & i),
                                deepFormat: !!(8 & i),
                                multiPart: !!(16 & i)
                            }, r.value = 8;
                            for (var o = !0; o;) {
                                var a = S(t, r);
                                if (0 == a) o = !1;
                                else {
                                    var l = S(t, r),
                                        s = _(e, r),
                                        u = function(e, t, r, n, i) {
                                            var o, a, l, s, u;
                                            if ("string" === n || "stringvector" === n || "iccProfile" === n) return o = new TextDecoder().decode(new Uint8Array(t).slice(r.value, r.value + i)), r.value = r.value + i, o;
                                            if ("chlist" === n) return function(e, t, r, n) {
                                                for (var i = r.value, o = []; r.value < i + n - 1;) {
                                                    var a = S(t, r),
                                                        l = k(e, r),
                                                        s = O(e, r);
                                                    r.value += 3;
                                                    var u = k(e, r),
                                                        c = k(e, r);
                                                    o.push({
                                                        name: a,
                                                        pixelType: l,
                                                        pLinear: s,
                                                        xSampling: u,
                                                        ySampling: c
                                                    })
                                                }
                                                return r.value += 1, o
                                            }(e, t, r, i);
                                            if ("chromaticities" === n) return a = P(e, r), l = P(e, r), s = P(e, r), u = P(e, r), {
                                                redX: a,
                                                redY: l,
                                                greenX: s,
                                                greenY: u,
                                                blueX: P(e, r),
                                                blueY: P(e, r),
                                                whiteX: P(e, r),
                                                whiteY: P(e, r)
                                            };
                                            if ("compression" === n) return ["NO_COMPRESSION", "RLE_COMPRESSION", "ZIPS_COMPRESSION", "ZIP_COMPRESSION", "PIZ_COMPRESSION", "PXR24_COMPRESSION", "B44_COMPRESSION", "B44A_COMPRESSION", "DWAA_COMPRESSION", "DWAB_COMPRESSION"][O(e, r)];
                                            if ("box2i" === n) return {
                                                xMin: _(e, r),
                                                yMin: _(e, r),
                                                xMax: _(e, r),
                                                yMax: _(e, r)
                                            };
                                            if ("lineOrder" === n) return ["INCREASING_Y"][O(e, r)];
                                            if ("float" === n) return P(e, r);
                                            else if ("v2f" === n) return [P(e, r), P(e, r)];
                                            else if ("v3f" === n) return [P(e, r), P(e, r), P(e, r)];
                                            else if ("int" === n) return k(e, r);
                                            else if ("rational" === n) return [k(e, r), _(e, r)];
                                            else if ("timecode" === n) return [_(e, r), _(e, r)];
                                            else return "preview" === n ? (r.value += i, "skipped") : void(r.value += i)
                                        }(e, t, r, l, s);
                                    void 0 === u ? console.warn(`EXRLoader.parse: skipped unknown header attribute type '${l}'.`) : n[a] = u
                                }
                            }
                            if ((-5 & i) != 0) throw console.error("EXRHeader:", n), "THREE.EXRLoader: provided file is currently unsupported.";
                            return n
                        }(I, e, D),
                        z = function(e, t, r, n, i) {
                            let o = {
                                size: 0,
                                viewer: t,
                                array: r,
                                offset: n,
                                width: e.dataWindow.xMax - e.dataWindow.xMin + 1,
                                height: e.dataWindow.yMax - e.dataWindow.yMin + 1,
                                channels: e.channels.length,
                                bytesPerLine: null,
                                lines: null,
                                inputSize: null,
                                type: e.channels[0].pixelType,
                                uncompress: null,
                                getter: null,
                                format: null,
                                [X ? "colorSpace" : "encoding"]: null
                            };
                            switch (e.compression) {
                                case "NO_COMPRESSION":
                                    o.lines = 1, o.uncompress = v;
                                    break;
                                case "RLE_COMPRESSION":
                                    o.lines = 1, o.uncompress = b;
                                    break;
                                case "ZIPS_COMPRESSION":
                                    o.lines = 1, o.uncompress = y;
                                    break;
                                case "ZIP_COMPRESSION":
                                    o.lines = 16, o.uncompress = y;
                                    break;
                                case "PIZ_COMPRESSION":
                                    o.lines = 32, o.uncompress = w;
                                    break;
                                case "PXR24_COMPRESSION":
                                    o.lines = 16, o.uncompress = E;
                                    break;
                                case "DWAA_COMPRESSION":
                                    o.lines = 32, o.uncompress = x;
                                    break;
                                case "DWAB_COMPRESSION":
                                    o.lines = 256, o.uncompress = x;
                                    break;
                                default:
                                    throw "EXRLoader.parse: " + e.compression + " is unsupported"
                            }
                            if (o.scanlineBlockSize = o.lines, 1 == o.type) switch (i) {
                                case a.FloatType:
                                    o.getter = A, o.inputSize = 2;
                                    break;
                                case a.HalfFloatType:
                                    o.getter = $, o.inputSize = 2
                            } else if (2 == o.type) switch (i) {
                                case a.FloatType:
                                    o.getter = P, o.inputSize = 4;
                                    break;
                                case a.HalfFloatType:
                                    o.getter = T, o.inputSize = 4
                            } else throw "EXRLoader.parse: unsupported pixelType " + o.type + " for " + e.compression + ".";
                            o.blockCount = (e.dataWindow.yMax + 1) / o.scanlineBlockSize;
                            for (var l = 0; l < o.blockCount; l++) R(t, n);
                            o.outputChannels = 3 == o.channels ? 4 : o.channels;
                            let s = o.width * o.height * o.outputChannels;
                            switch (i) {
                                case a.FloatType:
                                    o.byteArray = new Float32Array(s), o.channels < o.outputChannels && o.byteArray.fill(1, 0, s);
                                    break;
                                case a.HalfFloatType:
                                    o.byteArray = new Uint16Array(s), o.channels < o.outputChannels && o.byteArray.fill(15360, 0, s);
                                    break;
                                default:
                                    console.error("THREE.EXRLoader: unsupported type: ", i)
                            }
                            return o.bytesPerLine = o.width * o.inputSize * o.channels, 4 == o.outputChannels ? o.format = a.RGBAFormat : o.format = a.RedFormat, X ? o.colorSpace = "srgb-linear" : o.encoding = 3e3, o
                        }(L, I, j, D, this.type),
                        N = {
                            value: 0
                        },
                        F = {
                            R: 0,
                            G: 1,
                            B: 2,
                            A: 3,
                            Y: 0
                        };
                    for (let e = 0; e < z.height / z.scanlineBlockSize; e++) {
                        let t = _(I, D);
                        z.size = _(I, D), z.lines = t + z.scanlineBlockSize > z.height ? z.height - t : z.scanlineBlockSize;
                        let r = z.size < z.lines * z.bytesPerLine ? z.uncompress(z) : v(z);
                        D.value += z.size;
                        for (let t = 0; t < z.scanlineBlockSize; t++) {
                            let n = t + e * z.scanlineBlockSize;
                            if (n >= z.height) break;
                            for (let e = 0; e < z.channels; e++) {
                                let i = F[L.channels[e].name];
                                for (let o = 0; o < z.width; o++) {
                                    N.value = (z.channels * z.width * t + e * z.width + o) * z.inputSize;
                                    let a = (z.height - 1 - n) * (z.width * z.outputChannels) + o * z.outputChannels + i;
                                    z.byteArray[a] = z.getter(r, N)
                                }
                            }
                        }
                    }
                    return {
                        header: L,
                        width: z.width,
                        height: z.height,
                        data: z.byteArray,
                        format: z.format,
                        [X ? "colorSpace" : "encoding"]: z[X ? "colorSpace" : "encoding"],
                        type: this.type
                    }
                }
                setDataType(e) {
                    return this.type = e, this
                }
                load(e, t, r, n) {
                    return super.load(e, function(e, r) {
                        X ? e.colorSpace = r.colorSpace : e.encoding = r.encoding, e.minFilter = a.LinearFilter, e.magFilter = a.LinearFilter, e.generateMipmaps = !1, e.flipY = !1, t && t(e, r)
                    }, r, n)
                }
            }
            let J = {
                    apartment: "lebombo_1k.hdr",
                    city: "potsdamer_platz_1k.hdr",
                    dawn: "kiara_1_dawn_1k.hdr",
                    forest: "forest_slope_1k.hdr",
                    lobby: "st_fagans_interior_1k.hdr",
                    night: "dikhololo_night_1k.hdr",
                    park: "rooitou_park_1k.hdr",
                    studio: "studio_small_03_1k.hdr",
                    sunset: "venice_sunset_1k.hdr",
                    warehouse: "empty_warehouse_01_1k.hdr"
                },
                ee = e => Array.isArray(e);

            function et({
                files: e = ["/px.png", "/nx.png", "/py.png", "/ny.png", "/pz.png", "/nz.png"],
                path: t = "",
                preset: r,
                encoding: n,
                extensions: i
            } = {}) {
                var l;
                let s;
                let c = null,
                    f = !1;
                if (r) {
                    if (!(r in J)) throw Error("Preset must be one of: " + Object.keys(J).join(", "));
                    e = J[r], t = "https://raw.githack.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/"
                }
                if (f = ee(e), s = ee(e) ? "cube" : e.startsWith("data:application/exr") ? "exr" : e.startsWith("data:application/hdr") ? "hdr" : null == (l = e.split(".").pop()) || null == (l = l.split("?")) || null == (l = l.shift()) ? void 0 : l.toLowerCase(), !(c = f ? a.CubeTextureLoader : "hdr" === s ? u : "exr" === s ? Q : null)) throw Error("useEnvironment: Unrecognized file extension: " + e);
                let d = (0, o.F)(c, f ? [e] : e, e => {
                        null == e.setPath || e.setPath(t), i && i(e)
                    }),
                    h = f ? d[0] : d;
                return h.mapping = f ? a.CubeReflectionMapping : a.EquirectangularReflectionMapping, "colorSpace" in h ? h.colorSpace = (null != n ? n : f) ? "srgb" : "srgb-linear" : h.encoding = (null != n ? n : f) ? 3001 : 3e3, h
            }
            let er = e => e.current && e.current.isScene,
                en = e => er(e) ? e.current : e;

            function ei(e, t, r, n, i = 0) {
                let o = en(t || r),
                    a = o.background,
                    l = o.environment,
                    s = o.backgroundBlurriness || 0;
                return "only" !== e && (o.environment = n), e && (o.background = n), e && void 0 !== o.backgroundBlurriness && (o.backgroundBlurriness = i), () => {
                    "only" !== e && (o.environment = l), e && (o.background = a), e && void 0 !== o.backgroundBlurriness && (o.backgroundBlurriness = s)
                }
            }

            function eo({
                scene: e,
                background: t = !1,
                blur: r,
                map: n
            }) {
                let a = (0, o.A)(e => e.scene);
                return i.useLayoutEffect(() => {
                    if (n) return ei(t, e, a, n, r)
                }, [a, e, n, t, r]), null
            }

            function ea({
                background: e = !1,
                scene: t,
                blur: r,
                ...n
            }) {
                let a = et(n),
                    l = (0, o.A)(e => e.scene);
                return i.useLayoutEffect(() => ei(e, t, l, a, r), [a, e, t, l, r]), null
            }

            function el({
                children: e,
                near: t = 1,
                far: r = 1e3,
                resolution: n = 256,
                frames: l = 1,
                map: s,
                background: u = !1,
                blur: c,
                scene: f,
                files: d,
                path: h,
                preset: p,
                extensions: m
            }) {
                let g = (0, o.A)(e => e.gl),
                    v = (0, o.A)(e => e.scene),
                    b = i.useRef(null),
                    [y] = i.useState(() => new a.Scene),
                    w = i.useMemo(() => {
                        let e = new a.WebGLCubeRenderTarget(n);
                        return e.texture.type = a.HalfFloatType, e
                    }, [n]);
                i.useLayoutEffect(() => (1 === l && b.current.update(g, y), ei(u, f, v, w.texture, c)), [e, y, w.texture, f, v, u, l, g]);
                let E = 1;
                return (0, o.C)(() => {
                    (l === 1 / 0 || E < l) && (b.current.update(g, y), E++)
                }), i.createElement(i.Fragment, null, (0, o.g)(i.createElement(i.Fragment, null, e, i.createElement("cubeCamera", {
                    ref: b,
                    args: [t, r, w]
                }), d || p ? i.createElement(ea, {
                    background: !0,
                    files: d,
                    preset: p,
                    path: h,
                    extensions: m
                }) : s ? i.createElement(eo, {
                    background: !0,
                    map: s,
                    extensions: m
                }) : null), y))
            }

            function es(e) {
                var t, r, a, l;
                let u = et(e),
                    c = e.map || u;
                i.useMemo(() => (0, o.e)({
                    GroundProjectedEnvImpl: s
                }), []);
                let f = i.useMemo(() => [c], [c]),
                    d = null == (t = e.ground) ? void 0 : t.height,
                    h = null == (r = e.ground) ? void 0 : r.radius,
                    p = null !== (a = null == (l = e.ground) ? void 0 : l.scale) && void 0 !== a ? a : 1e3;
                return i.createElement(i.Fragment, null, i.createElement(eo, (0, n.Z)({}, e, {
                    map: c
                })), i.createElement("groundProjectedEnvImpl", {
                    args: f,
                    scale: p,
                    height: d,
                    radius: h
                }))
            }

            function eu(e) {
                return e.ground ? i.createElement(es, e) : e.map ? i.createElement(eo, e) : e.children ? i.createElement(el, e) : i.createElement(ea, e)
            }
        },
        7597: function(e, t, r) {
            "use strict";
            r.d(t, {
                b: function() {
                    return a
                }
            });
            var n = r(7294),
                i = r(9662),
                o = r(9477);
            let a = n.forwardRef(({
                children: e,
                enabled: t = !0,
                speed: r = 1,
                rotationIntensity: a = 1,
                floatIntensity: l = 1,
                floatingRange: s = [-.1, .1],
                ...u
            }, c) => {
                let f = n.useRef(null);
                n.useImperativeHandle(c, () => f.current, []);
                let d = n.useRef(1e4 * Math.random());
                return (0, i.C)(e => {
                    var n, i;
                    if (!t || 0 === r) return;
                    let u = d.current + e.clock.getElapsedTime();
                    f.current.rotation.x = Math.cos(u / 4 * r) / 8 * a, f.current.rotation.y = Math.sin(u / 4 * r) / 8 * a, f.current.rotation.z = Math.sin(u / 4 * r) / 20 * a;
                    let c = Math.sin(u / 4 * r) / 10;
                    c = o.MathUtils.mapLinear(c, -.1, .1, null !== (n = null == s ? void 0 : s[0]) && void 0 !== n ? n : -.1, null !== (i = null == s ? void 0 : s[1]) && void 0 !== i ? i : .1), f.current.position.y = c * l, f.current.updateMatrix()
                }), n.createElement("group", u, n.createElement("group", {
                    ref: f,
                    matrixAutoUpdate: !1
                }, e))
            })
        },
        8727: function(e, t, r) {
            "use strict";
            r.d(t, {
                K4: function() {
                    return x
                },
                EJ: function() {
                    return S
                }
            });
            var n = r(7462),
                i = r(9477),
                o = r(7294),
                a = r(9662),
                l = r(5697),
                s = r.n(l);
            s().func.isRequired, s().arrayOf(s().oneOfType([s().element, s().func])).isRequired;
            let u = (e, t) => {
                    "updateRanges" in e ? e.updateRanges[0] = t : e.updateRange = t
                },
                c = new i.Matrix4,
                f = new i.Matrix4,
                d = [],
                h = new i.Mesh;
            class p extends i.Group {
                constructor() {
                    super(), this.color = new i.Color("white"), this.instance = {
                        current: void 0
                    }, this.instanceKey = {
                        current: void 0
                    }
                }
                get geometry() {
                    var e;
                    return null == (e = this.instance.current) ? void 0 : e.geometry
                }
                raycast(e, t) {
                    let r = this.instance.current;
                    if (!r || !r.geometry || !r.material) return;
                    h.geometry = r.geometry;
                    let n = r.matrixWorld,
                        o = r.userData.instances.indexOf(this.instanceKey);
                    if (-1 !== o && !(o > r.count)) {
                        r.getMatrixAt(o, c), f.multiplyMatrices(n, c), h.matrixWorld = f, r.material instanceof i.Material ? h.material.side = r.material.side : h.material.side = r.material[0].side, h.raycast(e, d);
                        for (let e = 0, r = d.length; e < r; e++) {
                            let r = d[e];
                            r.instanceId = o, r.object = this, t.push(r)
                        }
                        d.length = 0
                    }
                }
            }
            let m = o.createContext(null),
                g = new i.Matrix4,
                v = new i.Matrix4,
                b = new i.Matrix4,
                y = new i.Vector3,
                w = new i.Quaternion,
                E = new i.Vector3,
                x = o.forwardRef(({
                    context: e,
                    children: t,
                    ...r
                }, i) => {
                    o.useMemo(() => (0, a.e)({
                        PositionMesh: p
                    }), []);
                    let l = o.useRef();
                    o.useImperativeHandle(i, () => l.current, []);
                    let {
                        subscribe: s,
                        getParent: u
                    } = o.useContext(e || m);
                    return o.useLayoutEffect(() => s(l), []), o.createElement("positionMesh", (0, n.Z)({
                        instance: u(),
                        instanceKey: l,
                        ref: l
                    }, r), t)
                }),
                S = o.forwardRef(({
                    children: e,
                    range: t,
                    limit: r = 1e3,
                    frames: l = 1 / 0,
                    ...s
                }, c) => {
                    let [{
                        context: f,
                        instance: d
                    }] = o.useState(() => {
                        let e = o.createContext(null);
                        return {
                            context: e,
                            instance: o.forwardRef((t, r) => o.createElement(x, (0, n.Z)({
                                context: e
                            }, t, {
                                ref: r
                            })))
                        }
                    }), h = o.useRef(null);
                    o.useImperativeHandle(c, () => h.current, []);
                    let [p, S] = o.useState([]), [
                        [k, _]
                    ] = o.useState(() => {
                        let e = new Float32Array(16 * r);
                        for (let t = 0; t < r; t++) b.identity().toArray(e, 16 * t);
                        return [e, new Float32Array([...Array(3 * r)].map(() => 1))]
                    });
                    o.useEffect(() => {
                        h.current.instanceMatrix.needsUpdate = !0
                    });
                    let C = 0,
                        O = 0;
                    (0, a.C)(() => {
                        if (l === 1 / 0 || C < l) {
                            h.current.updateMatrix(), h.current.updateMatrixWorld(), g.copy(h.current.matrixWorld).invert(), O = Math.min(r, void 0 !== t ? t : r, p.length), h.current.count = O, u(h.current.instanceMatrix, {
                                offset: 0,
                                count: 16 * O
                            }), u(h.current.instanceColor, {
                                offset: 0,
                                count: 3 * O
                            });
                            for (let e = 0; e < p.length; e++) {
                                let t = p[e].current;
                                t.matrixWorld.decompose(y, w, E), v.compose(y, w, E).premultiply(g), v.toArray(k, 16 * e), h.current.instanceMatrix.needsUpdate = !0, t.color.toArray(_, 3 * e), h.current.instanceColor.needsUpdate = !0
                            }
                            C++
                        }
                    });
                    let R = o.useMemo(() => ({
                        getParent: () => h,
                        subscribe: e => (S(t => [...t, e]), () => S(t => t.filter(t => t.current !== e.current)))
                    }), []);
                    return o.createElement("instancedMesh", (0, n.Z)({
                        userData: {
                            instances: p
                        },
                        matrixAutoUpdate: !1,
                        ref: h,
                        args: [null, null, 0],
                        raycast: () => null
                    }, s), o.createElement("instancedBufferAttribute", {
                        attach: "instanceMatrix",
                        count: k.length / 16,
                        array: k,
                        itemSize: 16,
                        usage: i.DynamicDrawUsage
                    }), o.createElement("instancedBufferAttribute", {
                        attach: "instanceColor",
                        count: _.length / 3,
                        array: _,
                        itemSize: 3,
                        usage: i.DynamicDrawUsage
                    }), "function" == typeof e ? o.createElement(f.Provider, {
                        value: R
                    }, e(d)) : o.createElement(m.Provider, {
                        value: R
                    }, e))
                })
        },
        2314: function(e, t, r) {
            "use strict";
            r.d(t, {
                D: function() {
                    return l
                }
            });
            var n = r(7462),
                i = r(9662),
                o = r(7294),
                a = r(9477);
            let l = o.forwardRef(({
                args: e,
                map: t,
                toneMapped: r = !1,
                color: l = "white",
                form: s = "rect",
                intensity: u = 1,
                scale: c = 1,
                target: f,
                children: d,
                ...h
            }, p) => {
                let m = o.useRef(null);
                return o.useImperativeHandle(p, () => m.current, []), o.useLayoutEffect(() => {
                    d || h.material || ((0, i.j)(m.current.material, {
                        color: l
                    }), m.current.material.color.multiplyScalar(u))
                }, [l, u, d, h.material]), o.useLayoutEffect(() => {
                    f && m.current.lookAt(Array.isArray(f) ? new a.Vector3(...f) : f)
                }, [f]), c = Array.isArray(c) && 2 === c.length ? [c[0], c[1], 1] : c, o.createElement("mesh", (0, n.Z)({
                    ref: m,
                    scale: c
                }, h), "circle" === s ? o.createElement("ringGeometry", {
                    args: [0, 1, 64]
                }) : "ring" === s ? o.createElement("ringGeometry", {
                    args: [.5, 1, 64]
                }) : "rect" === s ? o.createElement("planeGeometry", null) : o.createElement(s, {
                    args: e
                }), d || (h.material ? null : o.createElement("meshBasicMaterial", {
                    toneMapped: r,
                    map: t,
                    side: a.DoubleSide
                })))
            })
        },
        718: function(e, t, r) {
            "use strict";
            r.d(t, {
                z: function() {
                    return c
                }
            });
            var n = r(7462),
                i = r(9477),
                o = r(7294),
                a = r(9662);

            function l(e, t, r) {
                let n = (0, a.A)(e => e.size),
                    l = (0, a.A)(e => e.viewport),
                    s = "number" == typeof e ? e : n.width * l.dpr,
                    u = "number" == typeof t ? t : n.height * l.dpr,
                    {
                        samples: c = 0,
                        depth: f,
                        ...d
                    } = ("number" == typeof e ? r : e) || {},
                    h = o.useMemo(() => {
                        let e = new i.WebGLRenderTarget(s, u, {
                            minFilter: i.LinearFilter,
                            magFilter: i.LinearFilter,
                            type: i.HalfFloatType,
                            ...d
                        });
                        return f && (e.depthTexture = new i.DepthTexture(s, u, i.FloatType)), e.samples = c, e
                    }, []);
                return o.useLayoutEffect(() => {
                    h.setSize(s, u), c && (h.samples = c)
                }, [c, h, s, u]), o.useEffect(() => () => h.dispose(), []), h
            }
            let s = (0, r(9137).g)({}, "void main() { }", "void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0); discard;  }");
            class u extends i.MeshPhysicalMaterial {
                constructor(e = 6, t = !1) {
                    super(), this.uniforms = {
                        chromaticAberration: {
                            value: .05
                        },
                        transmission: {
                            value: 0
                        },
                        _transmission: {
                            value: 1
                        },
                        transmissionMap: {
                            value: null
                        },
                        roughness: {
                            value: 0
                        },
                        thickness: {
                            value: 0
                        },
                        thicknessMap: {
                            value: null
                        },
                        attenuationDistance: {
                            value: 1 / 0
                        },
                        attenuationColor: {
                            value: new i.Color("white")
                        },
                        anisotropicBlur: {
                            value: .1
                        },
                        time: {
                            value: 0
                        },
                        distortion: {
                            value: 0
                        },
                        distortionScale: {
                            value: .5
                        },
                        temporalDistortion: {
                            value: 0
                        },
                        buffer: {
                            value: null
                        }
                    }, this.onBeforeCompile = r => {
                        r.uniforms = { ...r.uniforms,
                            ...this.uniforms
                        }, this.anisotropy > 0 && (r.defines.USE_ANISOTROPY = ""), t ? r.defines.USE_SAMPLER = "" : r.defines.USE_TRANSMISSION = "", r.fragmentShader = `
      uniform float chromaticAberration;         
      uniform float anisotropicBlur;      
      uniform float time;
      uniform float distortion;
      uniform float distortionScale;
      uniform float temporalDistortion;
      uniform sampler2D buffer;

      vec3 random3(vec3 c) {
        float j = 4096.0*sin(dot(c,vec3(17.0, 59.4, 15.0)));
        vec3 r;
        r.z = fract(512.0*j);
        j *= .125;
        r.x = fract(512.0*j);
        j *= .125;
        r.y = fract(512.0*j);
        return r-0.5;
      }

      uint hash( uint x ) {
        x += ( x << 10u );
        x ^= ( x >>  6u );
        x += ( x <<  3u );
        x ^= ( x >> 11u );
        x += ( x << 15u );
        return x;
      }

      // Compound versions of the hashing algorithm I whipped together.
      uint hash( uvec2 v ) { return hash( v.x ^ hash(v.y)                         ); }
      uint hash( uvec3 v ) { return hash( v.x ^ hash(v.y) ^ hash(v.z)             ); }
      uint hash( uvec4 v ) { return hash( v.x ^ hash(v.y) ^ hash(v.z) ^ hash(v.w) ); }

      // Construct a float with half-open range [0:1] using low 23 bits.
      // All zeroes yields 0.0, all ones yields the next smallest representable value below 1.0.
      float floatConstruct( uint m ) {
        const uint ieeeMantissa = 0x007FFFFFu; // binary32 mantissa bitmask
        const uint ieeeOne      = 0x3F800000u; // 1.0 in IEEE binary32
        m &= ieeeMantissa;                     // Keep only mantissa bits (fractional part)
        m |= ieeeOne;                          // Add fractional part to 1.0
        float  f = uintBitsToFloat( m );       // Range [1:2]
        return f - 1.0;                        // Range [0:1]
      }

      // Pseudo-random value in half-open range [0:1].
      float randomBase( float x ) { return floatConstruct(hash(floatBitsToUint(x))); }
      float randomBase( vec2  v ) { return floatConstruct(hash(floatBitsToUint(v))); }
      float randomBase( vec3  v ) { return floatConstruct(hash(floatBitsToUint(v))); }
      float randomBase( vec4  v ) { return floatConstruct(hash(floatBitsToUint(v))); }
      float rand(float seed) {
        float result = randomBase(vec3(gl_FragCoord.xy, seed));
        return result;
      }

      const float F3 =  0.3333333;
      const float G3 =  0.1666667;

      float snoise(vec3 p) {
        vec3 s = floor(p + dot(p, vec3(F3)));
        vec3 x = p - s + dot(s, vec3(G3));
        vec3 e = step(vec3(0.0), x - x.yzx);
        vec3 i1 = e*(1.0 - e.zxy);
        vec3 i2 = 1.0 - e.zxy*(1.0 - e);
        vec3 x1 = x - i1 + G3;
        vec3 x2 = x - i2 + 2.0*G3;
        vec3 x3 = x - 1.0 + 3.0*G3;
        vec4 w, d;
        w.x = dot(x, x);
        w.y = dot(x1, x1);
        w.z = dot(x2, x2);
        w.w = dot(x3, x3);
        w = max(0.6 - w, 0.0);
        d.x = dot(random3(s), x);
        d.y = dot(random3(s + i1), x1);
        d.z = dot(random3(s + i2), x2);
        d.w = dot(random3(s + 1.0), x3);
        w *= w;
        w *= w;
        d *= w;
        return dot(d, vec4(52.0));
      }

      float snoiseFractal(vec3 m) {
        return 0.5333333* snoise(m)
              +0.2666667* snoise(2.0*m)
              +0.1333333* snoise(4.0*m)
              +0.0666667* snoise(8.0*m);
      }
` + r.fragmentShader, r.fragmentShader = r.fragmentShader.replace("#include <transmission_pars_fragment>", `
        #ifdef USE_TRANSMISSION
          // Transmission code is based on glTF-Sampler-Viewer
          // https://github.com/KhronosGroup/glTF-Sample-Viewer
          uniform float _transmission;
          uniform float thickness;
          uniform float attenuationDistance;
          uniform vec3 attenuationColor;
          #ifdef USE_TRANSMISSIONMAP
            uniform sampler2D transmissionMap;
          #endif
          #ifdef USE_THICKNESSMAP
            uniform sampler2D thicknessMap;
          #endif
          uniform vec2 transmissionSamplerSize;
          uniform sampler2D transmissionSamplerMap;
          uniform mat4 modelMatrix;
          uniform mat4 projectionMatrix;
          varying vec3 vWorldPosition;
          vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
            // Direction of refracted light.
            vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
            // Compute rotation-independant scaling of the model matrix.
            vec3 modelScale;
            modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
            modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
            modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
            // The thickness is specified in local space.
            return normalize( refractionVector ) * thickness * modelScale;
          }
          float applyIorToRoughness( const in float roughness, const in float ior ) {
            // Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
            // an IOR of 1.5 results in the default amount of microfacet refraction.
            return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
          }
          vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
            float framebufferLod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );            
            #ifdef USE_SAMPLER
              #ifdef texture2DLodEXT
                return texture2DLodEXT(transmissionSamplerMap, fragCoord.xy, framebufferLod);
              #else
                return texture2D(transmissionSamplerMap, fragCoord.xy, framebufferLod);
              #endif
            #else
              return texture2D(buffer, fragCoord.xy);
            #endif
          }
          vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
            if ( isinf( attenuationDistance ) ) {
              // Attenuation distance is +∞, i.e. the transmitted color is not attenuated at all.
              return radiance;
            } else {
              // Compute light attenuation using Beer's law.
              vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
              vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
              return transmittance * radiance;
            }
          }
          vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
            const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
            const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
            const in vec3 attenuationColor, const in float attenuationDistance ) {
            vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
            vec3 refractedRayExit = position + transmissionRay;
            // Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
            vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
            vec2 refractionCoords = ndcPos.xy / ndcPos.w;
            refractionCoords += 1.0;
            refractionCoords /= 2.0;
            // Sample framebuffer to get pixel the refracted ray hits.
            vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
            vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
            // Get the specular component.
            vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
            return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
          }
        #endif
`), r.fragmentShader = r.fragmentShader.replace("#include <transmission_fragment>", `  
        // Improve the refraction to use the world pos
        material.transmission = _transmission;
        material.transmissionAlpha = 1.0;
        material.thickness = thickness;
        material.attenuationDistance = attenuationDistance;
        material.attenuationColor = attenuationColor;
        #ifdef USE_TRANSMISSIONMAP
          material.transmission *= texture2D( transmissionMap, vUv ).r;
        #endif
        #ifdef USE_THICKNESSMAP
          material.thickness *= texture2D( thicknessMap, vUv ).g;
        #endif
        
        vec3 pos = vWorldPosition;
        float runningSeed = 0.0;
        vec3 v = normalize( cameraPosition - pos );
        vec3 n = inverseTransformDirection( normal, viewMatrix );
        vec3 transmission = vec3(0.0);
        float transmissionR, transmissionB, transmissionG;
        float randomCoords = rand(runningSeed++);
        float thickness_smear = thickness * max(pow(roughnessFactor, 0.33), anisotropicBlur);
        vec3 distortionNormal = vec3(0.0);
        vec3 temporalOffset = vec3(time, -time, -time) * temporalDistortion;
        if (distortion > 0.0) {
          distortionNormal = distortion * vec3(snoiseFractal(vec3((pos * distortionScale + temporalOffset))), snoiseFractal(vec3(pos.zxy * distortionScale - temporalOffset)), snoiseFractal(vec3(pos.yxz * distortionScale + temporalOffset)));
        }
        for (float i = 0.0; i < ${e}.0; i ++) {
          vec3 sampleNorm = normalize(n + roughnessFactor * roughnessFactor * 2.0 * normalize(vec3(rand(runningSeed++) - 0.5, rand(runningSeed++) - 0.5, rand(runningSeed++) - 0.5)) * pow(rand(runningSeed++), 0.33) + distortionNormal);
          transmissionR = getIBLVolumeRefraction(
            sampleNorm, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
            pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness  + thickness_smear * (i + randomCoords) / float(${e}),
            material.attenuationColor, material.attenuationDistance
          ).r;
          transmissionG = getIBLVolumeRefraction(
            sampleNorm, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
            pos, modelMatrix, viewMatrix, projectionMatrix, material.ior  * (1.0 + chromaticAberration * (i + randomCoords) / float(${e})) , material.thickness + thickness_smear * (i + randomCoords) / float(${e}),
            material.attenuationColor, material.attenuationDistance
          ).g;
          transmissionB = getIBLVolumeRefraction(
            sampleNorm, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
            pos, modelMatrix, viewMatrix, projectionMatrix, material.ior * (1.0 + 2.0 * chromaticAberration * (i + randomCoords) / float(${e})), material.thickness + thickness_smear * (i + randomCoords) / float(${e}),
            material.attenuationColor, material.attenuationDistance
          ).b;
          transmission.r += transmissionR;
          transmission.g += transmissionG;
          transmission.b += transmissionB;
        }
        transmission /= ${e}.0;
        totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
`)
                    }, Object.keys(this.uniforms).forEach(e => Object.defineProperty(this, e, {
                        get: () => this.uniforms[e].value,
                        set: t => this.uniforms[e].value = t
                    }))
                }
            }
            let c = o.forwardRef(({
                buffer: e,
                transmissionSampler: t = !1,
                backside: r = !1,
                side: c = i.FrontSide,
                transmission: f = 1,
                thickness: d = 0,
                backsideThickness: h = 0,
                backsideEnvMapIntensity: p = 1,
                samples: m = 10,
                resolution: g,
                backsideResolution: v,
                background: b,
                anisotropy: y,
                anisotropicBlur: w,
                ...E
            }, x) => {
                let S, k, _, C;
                (0, a.e)({
                    MeshTransmissionMaterial: u
                });
                let O = o.useRef(null),
                    [R] = o.useState(() => new s),
                    P = l(v || g),
                    T = l(g);
                return (0, a.C)(e => {
                    O.current.time = e.clock.getElapsedTime(), O.current.buffer === T.texture && !t && (C = O.current.__r3f.parent) && (_ = e.gl.toneMapping, S = e.scene.background, k = O.current.envMapIntensity, e.gl.toneMapping = i.NoToneMapping, b && (e.scene.background = b), C.material = R, r && (e.gl.setRenderTarget(P), e.gl.render(e.scene, e.camera), C.material = O.current, C.material.buffer = P.texture, C.material.thickness = h, C.material.side = i.BackSide, C.material.envMapIntensity = p), e.gl.setRenderTarget(T), e.gl.render(e.scene, e.camera), C.material = O.current, C.material.thickness = d, C.material.side = c, C.material.buffer = T.texture, C.material.envMapIntensity = k, e.scene.background = S, e.gl.setRenderTarget(null), e.gl.toneMapping = _)
                }), o.useImperativeHandle(x, () => O.current, []), o.createElement("meshTransmissionMaterial", (0, n.Z)({
                    args: [m, t],
                    ref: O
                }, E, {
                    buffer: e || T.texture,
                    _transmission: f,
                    anisotropicBlur: null != w ? w : y,
                    transmission: t ? f : 0,
                    thickness: d,
                    side: c
                }))
            })
        },
        587: function(e, t, r) {
            "use strict";
            r.d(t, {
                q: function() {
                    return a
                }
            });
            var n = r(9477),
                i = r(7294),
                o = r(9662);

            function a({
                all: e,
                scene: t,
                camera: r
            }) {
                let a = (0, o.A)(({
                        gl: e
                    }) => e),
                    l = (0, o.A)(({
                        camera: e
                    }) => e),
                    s = (0, o.A)(({
                        scene: e
                    }) => e);
                return i.useLayoutEffect(() => {
                    let i = [];
                    e && (t || s).traverse(e => {
                        !1 === e.visible && (i.push(e), e.visible = !0)
                    }), a.compile(t || s, r || l);
                    let o = new n.WebGLCubeRenderTarget(128);
                    new n.CubeCamera(.01, 1e5, o).update(a, t || s), o.dispose(), i.forEach(e => e.visible = !1)
                }, []), null
            }
        },
        7714: function(e, t, r) {
            "use strict";
            r.d(t, {
                Z: function() {
                    return l
                }
            });
            var n = r(7462),
                i = r(7294),
                o = r(9477),
                a = r(5438);
            let l = i.forwardRef(function({
                args: [e = 1, t = 1, r = 1] = [],
                radius: l = .05,
                steps: s = 1,
                smoothness: u = 4,
                bevelSegments: c = 4,
                creaseAngle: f = .4,
                children: d,
                ...h
            }, p) {
                let m = i.useMemo(() => (function(e, t, r) {
                        let n = new o.Shape,
                            i = r - 1e-5;
                        return n.absarc(1e-5, 1e-5, 1e-5, -Math.PI / 2, -Math.PI, !0), n.absarc(1e-5, t - 2 * i, 1e-5, Math.PI, Math.PI / 2, !0), n.absarc(e - 2 * i, t - 2 * i, 1e-5, Math.PI / 2, 0, !0), n.absarc(e - 2 * i, 1e-5, 1e-5, 0, -Math.PI / 2, !0), n
                    })(e, t, l), [e, t, l]),
                    g = i.useMemo(() => ({
                        depth: r - 2 * l,
                        bevelEnabled: !0,
                        bevelSegments: 2 * c,
                        steps: s,
                        bevelSize: l - 1e-5,
                        bevelThickness: l,
                        curveSegments: u
                    }), [r, l, u]),
                    v = i.useRef(null);
                return i.useLayoutEffect(() => {
                    v.current && (v.current.center(), (0, a.LZ)(v.current, f))
                }, [m, g]), i.createElement("mesh", (0, n.Z)({
                    ref: p
                }, h), i.createElement("extrudeGeometry", {
                    ref: v,
                    args: [m, g]
                }), d)
            })
        },
        9137: function(e, t, r) {
            "use strict";
            r.d(t, {
                g: function() {
                    return i
                }
            });
            var n = r(9477);

            function i(e, t, r, i) {
                let o = class extends n.ShaderMaterial {
                    constructor(o = {}) {
                        let a = Object.entries(e);
                        super({
                            uniforms: a.reduce((e, [t, r]) => {
                                let i = n.UniformsUtils.clone({
                                    [t]: {
                                        value: r
                                    }
                                });
                                return { ...e,
                                    ...i
                                }
                            }, {}),
                            vertexShader: t,
                            fragmentShader: r
                        }), this.key = "", a.forEach(([e]) => Object.defineProperty(this, e, {
                            get: () => this.uniforms[e].value,
                            set: t => this.uniforms[e].value = t
                        })), Object.assign(this, o), i && i(this)
                    }
                };
                return o.key = n.MathUtils.generateUUID(), o
            }
        },
        4834: function(e, t, r) {
            "use strict";
            r.d(t, {
                j: function() {
                    return i
                }
            });
            var n = r(7294);

            function i(e, t = "pointer", r = "auto", i = document.body) {
                n.useEffect(() => {
                    if (e) return i.style.cursor = t, () => void(i.style.cursor = r)
                }, [e])
            }
        },
        5029: function(e, t, r) {
            "use strict";
            r.d(t, {
                Xz: function() {
                    return R
                }
            });
            var n = r(9662),
                i = r(7462),
                o = r(7294),
                a = r(9477),
                l = r(296),
                s = r.n(l);
            let u = ["x", "y", "top", "bottom", "left", "right", "width", "height"],
                c = (e, t) => u.every(r => e[r] === t[r]);
            var f = Object.defineProperty,
                d = Object.defineProperties,
                h = Object.getOwnPropertyDescriptors,
                p = Object.getOwnPropertySymbols,
                m = Object.prototype.hasOwnProperty,
                g = Object.prototype.propertyIsEnumerable,
                v = (e, t, r) => t in e ? f(e, t, {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: r
                }) : e[t] = r,
                b = (e, t) => {
                    for (var r in t || (t = {})) m.call(t, r) && v(e, r, t[r]);
                    if (p)
                        for (var r of p(t)) g.call(t, r) && v(e, r, t[r]);
                    return e
                },
                y = (e, t) => d(e, h(t));

            function w(e) {
                try {
                    return Object.defineProperties(e, {
                        _currentRenderer: {
                            get: () => null,
                            set() {}
                        },
                        _currentRenderer2: {
                            get: () => null,
                            set() {}
                        }
                    })
                } catch (t) {
                    return e
                }
            }
            let E = w(o.createContext(null));
            class x extends o.Component {
                render() {
                    return o.createElement(E.Provider, {
                        value: this._reactInternals
                    }, this.props.children)
                }
            }
            let {
                ReactCurrentOwner: S,
                ReactCurrentDispatcher: k
            } = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
            r(2576), r(8448), r(3840);
            let _ = {
                onClick: ["click", !1],
                onContextMenu: ["contextmenu", !1],
                onDoubleClick: ["dblclick", !1],
                onWheel: ["wheel", !0],
                onPointerDown: ["pointerdown", !0],
                onPointerUp: ["pointerup", !0],
                onPointerLeave: ["pointerleave", !0],
                onPointerMove: ["pointermove", !0],
                onPointerCancel: ["pointercancel", !0],
                onLostPointerCapture: ["lostpointercapture", !0]
            };

            function C(e) {
                let {
                    handlePointer: t
                } = (0, n.c)(e);
                return {
                    priority: 1,
                    enabled: !0,
                    compute(e, t, r) {
                        t.pointer.set(e.offsetX / t.size.width * 2 - 1, -(e.offsetY / t.size.height * 2) + 1), t.raycaster.setFromCamera(t.pointer, t.camera)
                    },
                    connected: void 0,
                    handlers: Object.keys(_).reduce((e, r) => ({ ...e,
                        [r]: t(r)
                    }), {}),
                    update: () => {
                        var t;
                        let {
                            events: r,
                            internal: n
                        } = e.getState();
                        null != (t = n.lastEvent) && t.current && r.handlers && r.handlers.onPointerMove(n.lastEvent.current)
                    },
                    connect: t => {
                        var r;
                        let {
                            set: n,
                            events: i
                        } = e.getState();
                        null == i.disconnect || i.disconnect(), n(e => ({
                            events: { ...e.events,
                                connected: t
                            }
                        })), Object.entries(null != (r = i.handlers) ? r : []).forEach(([e, r]) => {
                            let [n, i] = _[e];
                            t.addEventListener(n, r, {
                                passive: i
                            })
                        })
                    },
                    disconnect: () => {
                        let {
                            set: t,
                            events: r
                        } = e.getState();
                        if (r.connected) {
                            var n;
                            Object.entries(null != (n = r.handlers) ? n : []).forEach(([e, t]) => {
                                if (r && r.connected instanceof HTMLElement) {
                                    let [n] = _[e];
                                    r.connected.removeEventListener(n, t)
                                }
                            }), t(e => ({
                                events: { ...e.events,
                                    connected: void 0
                                }
                            }))
                        }
                    }
                }
            }
            let O = o.forwardRef(function({
                    children: e,
                    fallback: t,
                    resize: r,
                    style: l,
                    gl: u,
                    events: f = C,
                    eventSource: d,
                    eventPrefix: h,
                    shadows: p,
                    linear: m,
                    flat: g,
                    legacy: v,
                    orthographic: _,
                    frameloop: O,
                    dpr: R,
                    performance: P,
                    raycaster: T,
                    camera: M,
                    scene: $,
                    onPointerMissed: A,
                    onCreated: I,
                    ...j
                }, D) {
                    o.useMemo(() => (0, n.e)(a), []);
                    let L = function() {
                            let e = function() {
                                var e, t;
                                let r = function() {
                                        let e = o.useContext(E);
                                        if (null === e) throw Error("its-fine: useFiber must be called within a <FiberProvider />!");
                                        let t = o.useId();
                                        return o.useMemo(() => {
                                            for (let r of [null == S ? void 0 : S.current, e, null == e ? void 0 : e.alternate]) {
                                                if (!r) continue;
                                                let e = function e(t, r, n) {
                                                    if (!t) return;
                                                    if (!0 === n(t)) return t;
                                                    let i = r ? t.return : t.child;
                                                    for (; i;) {
                                                        let t = e(i, r, n);
                                                        if (t) return t;
                                                        i = r ? null : i.sibling
                                                    }
                                                }(r, !1, e => {
                                                    let r = e.memoizedState;
                                                    for (; r;) {
                                                        if (r.memoizedState === t) return !0;
                                                        r = r.next
                                                    }
                                                });
                                                if (e) return e
                                            }
                                        }, [e, t])
                                    }(),
                                    [n] = o.useState(() => new Map);
                                n.clear();
                                let i = r;
                                for (; i;) {
                                    let r = null == (e = i.type) ? void 0 : e._context;
                                    r && r !== E && !n.has(r) && n.set(r, null == (t = null == k ? void 0 : k.current) ? void 0 : t.readContext(w(r))), i = i.return
                                }
                                return n
                            }();
                            return o.useMemo(() => Array.from(e.keys()).reduce((t, r) => n => o.createElement(t, null, o.createElement(r.Provider, y(b({}, n), {
                                value: e.get(r)
                            }))), e => o.createElement(x, b({}, e))), [e])
                        }(),
                        [z, N] = function(e) {
                            var t;
                            let {
                                debounce: r,
                                scroll: n,
                                polyfill: i,
                                offsetSize: a
                            } = void 0 === e ? {
                                debounce: 0,
                                scroll: !1,
                                offsetSize: !1
                            } : e, l = i || ("undefined" == typeof window ? class {} : window.ResizeObserver);
                            if (!l) throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");
                            let [u, f] = (0, o.useState)({
                                left: 0,
                                top: 0,
                                width: 0,
                                height: 0,
                                bottom: 0,
                                right: 0,
                                x: 0,
                                y: 0
                            }), d = (0, o.useRef)({
                                element: null,
                                scrollContainers: null,
                                resizeObserver: null,
                                lastBounds: u
                            }), h = r ? "number" == typeof r ? r : r.scroll : null, p = r ? "number" == typeof r ? r : r.resize : null, m = (0, o.useRef)(!1);
                            (0, o.useEffect)(() => (m.current = !0, () => void(m.current = !1)));
                            let [g, v, b] = (0, o.useMemo)(() => {
                                let e = () => {
                                    if (!d.current.element) return;
                                    let {
                                        left: e,
                                        top: t,
                                        width: r,
                                        height: n,
                                        bottom: i,
                                        right: o,
                                        x: l,
                                        y: s
                                    } = d.current.element.getBoundingClientRect(), u = {
                                        left: e,
                                        top: t,
                                        width: r,
                                        height: n,
                                        bottom: i,
                                        right: o,
                                        x: l,
                                        y: s
                                    };
                                    d.current.element instanceof HTMLElement && a && (u.height = d.current.element.offsetHeight, u.width = d.current.element.offsetWidth), Object.freeze(u), m.current && !c(d.current.lastBounds, u) && f(d.current.lastBounds = u)
                                };
                                return [e, p ? s()(e, p) : e, h ? s()(e, h) : e]
                            }, [f, a, h, p]);

                            function y() {
                                d.current.scrollContainers && (d.current.scrollContainers.forEach(e => e.removeEventListener("scroll", b, !0)), d.current.scrollContainers = null), d.current.resizeObserver && (d.current.resizeObserver.disconnect(), d.current.resizeObserver = null)
                            }

                            function w() {
                                d.current.element && (d.current.resizeObserver = new l(b), d.current.resizeObserver.observe(d.current.element), n && d.current.scrollContainers && d.current.scrollContainers.forEach(e => e.addEventListener("scroll", b, {
                                    capture: !0,
                                    passive: !0
                                })))
                            }
                            return t = !!n, (0, o.useEffect)(() => {
                                if (t) return window.addEventListener("scroll", b, {
                                    capture: !0,
                                    passive: !0
                                }), () => void window.removeEventListener("scroll", b, !0)
                            }, [b, t]), (0, o.useEffect)(() => (window.addEventListener("resize", v), () => void window.removeEventListener("resize", v)), [v]), (0, o.useEffect)(() => {
                                y(), w()
                            }, [n, b, v]), (0, o.useEffect)(() => y, []), [e => {
                                e && e !== d.current.element && (y(), d.current.element = e, d.current.scrollContainers = function e(t) {
                                    let r = [];
                                    if (!t || t === document.body) return r;
                                    let {
                                        overflow: n,
                                        overflowX: i,
                                        overflowY: o
                                    } = window.getComputedStyle(t);
                                    return [n, i, o].some(e => "auto" === e || "scroll" === e) && r.push(t), [...r, ...e(t.parentElement)]
                                }(e), w())
                            }, u, g]
                        }({
                            scroll: !0,
                            debounce: {
                                scroll: 50,
                                resize: 0
                            },
                            ...r
                        }),
                        F = o.useRef(null),
                        B = o.useRef(null);
                    o.useImperativeHandle(D, () => F.current);
                    let U = (0, n.u)(A),
                        [H, W] = o.useState(!1),
                        [V, q] = o.useState(!1);
                    if (H) throw H;
                    if (V) throw V;
                    let G = o.useRef(null);
                    (0, n.a)(() => {
                        let t = F.current;
                        N.width > 0 && N.height > 0 && t && (G.current || (G.current = (0, n.b)(t)), G.current.configure({
                            gl: u,
                            events: f,
                            shadows: p,
                            linear: m,
                            flat: g,
                            legacy: v,
                            orthographic: _,
                            frameloop: O,
                            dpr: R,
                            performance: P,
                            raycaster: T,
                            camera: M,
                            scene: $,
                            size: N,
                            onPointerMissed: (...e) => null == U.current ? void 0 : U.current(...e),
                            onCreated: e => {
                                null == e.events.connect || e.events.connect(d ? (0, n.i)(d) ? d.current : d : B.current), h && e.setEvents({
                                    compute: (e, t) => {
                                        let r = e[h + "X"],
                                            n = e[h + "Y"];
                                        t.pointer.set(r / t.size.width * 2 - 1, -(n / t.size.height * 2) + 1), t.raycaster.setFromCamera(t.pointer, t.camera)
                                    }
                                }), null == I || I(e)
                            }
                        }), G.current.render(o.createElement(L, null, o.createElement(n.E, {
                            set: q
                        }, o.createElement(o.Suspense, {
                            fallback: o.createElement(n.B, {
                                set: W
                            })
                        }, e)))))
                    }), o.useEffect(() => {
                        let e = F.current;
                        if (e) return () => (0, n.d)(e)
                    }, []);
                    let K = d ? "none" : "auto";
                    return o.createElement("div", (0, i.Z)({
                        ref: B,
                        style: {
                            position: "relative",
                            width: "100%",
                            height: "100%",
                            overflow: "hidden",
                            pointerEvents: K,
                            ...l
                        }
                    }, j), o.createElement("div", {
                        ref: z,
                        style: {
                            width: "100%",
                            height: "100%"
                        }
                    }, o.createElement("canvas", {
                        ref: F,
                        style: {
                            display: "block"
                        }
                    }, t)))
                }),
                R = o.forwardRef(function(e, t) {
                    return o.createElement(x, null, o.createElement(O, (0, i.Z)({}, e, {
                        ref: t
                    })))
                })
        },
        1052: function(e) {
            "use strict";
            e.exports = function(e, t) {
                if (null == e) throw TypeError("expected first argument to be an object.");
                if (void 0 === t || "undefined" == typeof Symbol || "function" != typeof Object.getOwnPropertySymbols) return e;
                for (var r = Object.prototype.propertyIsEnumerable, n = Object(e), i = arguments.length, o = 0; ++o < i;)
                    for (var a = Object(arguments[o]), l = Object.getOwnPropertySymbols(a), s = 0; s < l.length; s++) {
                        var u = l[s];
                        r.call(a, u) && (n[u] = a[u])
                    }
                return n
            }
        },
        8363: function(e, t) {
            "use strict";
            t.Z = function(e, t) {
                if (e && t) {
                    var r = Array.isArray(t) ? t : t.split(","),
                        n = e.name || "",
                        i = (e.type || "").toLowerCase(),
                        o = i.replace(/\/.*$/, "");
                    return r.some(function(e) {
                        var t = e.trim().toLowerCase();
                        return "." === t.charAt(0) ? n.toLowerCase().endsWith(t) : t.endsWith("/*") ? o === t.replace(/\/.*$/, "") : i === t
                    })
                }
                return !0
            }
        },
        296: function(e) {
            function t(e, t, r) {
                function n() {
                    var u = Date.now() - l;
                    u < t && u >= 0 ? i = setTimeout(n, t - u) : (i = null, r || (s = e.apply(a, o), a = o = null))
                }
                null == t && (t = 100);
                var i, o, a, l, s, u = function() {
                    a = this, o = arguments, l = Date.now();
                    var u = r && !i;
                    return i || (i = setTimeout(n, t)), u && (s = e.apply(a, o), a = o = null), s
                };
                return u.clear = function() {
                    i && (clearTimeout(i), i = null)
                }, u.flush = function() {
                    i && (s = e.apply(a, o), a = o = null, clearTimeout(i), i = null)
                }, u
            }
            t.debounce = t, e.exports = t
        },
        6919: function(e, t, r) {
            "use strict";
            var n = r(6104);
            e.exports = function(e) {
                n(e) || (e = {});
                for (var t = arguments.length, r = 1; r < t; r++) {
                    var i = arguments[r];
                    n(i) && function(e, t) {
                        for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r])
                    }(e, i)
                }
                return e
            }
        },
        6104: function(e) {
            "use strict";
            e.exports = function(e) {
                return null != e && ("object" == typeof e || "function" == typeof e)
            }
        },
        2561: function(e) {
            "use strict";
            e.exports = function(e, t, r) {
                for (var n in e)
                    if (!1 === t.call(r, e[n], n, e)) break
            }
        },
        3200: function(e) {
            e.exports = function(e, r, n, i, o) {
                var a;
                if (!(null !== (a = e) && ("object" == typeof a || "function" == typeof a)) || !r) return e;
                if (r = t(r), n && (r += "." + t(n)), i && (r += "." + t(i)), o && (r += "." + t(o)), r in e) return e[r];
                for (var l = r.split("."), s = l.length, u = -1; e && ++u < s;) {
                    for (var c = l[u];
                        "\\" === c[c.length - 1];) c = c.slice(0, -1) + "." + l[++u];
                    e = e[c]
                }
                return e
            };

            function t(e) {
                return e ? Array.isArray(e) ? e.join(".") : e : ""
            }
        },
        1833: function(e, t, r) {
            "use strict";
            var n = r(5299);
            e.exports = function(e) {
                return n(e) || "function" == typeof e || Array.isArray(e)
            }
        },
        5299: function(e, t, r) {
            "use strict";
            var n = r(7798);

            function i(e) {
                return !0 === n(e) && "[object Object]" === Object.prototype.toString.call(e)
            }
            e.exports = function(e) {
                var t, r;
                return !1 !== i(e) && "function" == typeof(t = e.constructor) && !1 !== i(r = t.prototype) && !1 !== r.hasOwnProperty("isPrototypeOf")
            }
        },
        7798: function(e) {
            "use strict";
            e.exports = function(e) {
                return null != e && "object" == typeof e && !1 === Array.isArray(e)
            }
        },
        4450: function(e) {
            e.exports = function(e, t, r) {
                return e * (1 - r) + t * r
            }
        },
        5621: function(e, t, r) {
            "use strict";
            let n, i, o, a;
            r.d(t, {
                Zf: function() {
                    return sa
                },
                M4: function() {
                    return sl
                }
            });
            var l = r(3935),
                s = r(7294),
                u = r.t(s, 2),
                c = r(7462);

            function f(...e) {
                return t => e.forEach(e => {
                    "function" == typeof e ? e(t) : null != e && (e.current = t)
                })
            }

            function d(...e) {
                return (0, s.useCallback)(f(...e), e)
            }
            let h = (0, s.forwardRef)((e, t) => {
                let {
                    children: r,
                    ...n
                } = e, i = s.Children.toArray(r), o = i.find(g);
                if (o) {
                    let e = o.props.children,
                        r = i.map(t => t !== o ? t : s.Children.count(e) > 1 ? s.Children.only(null) : (0, s.isValidElement)(e) ? e.props.children : null);
                    return (0, s.createElement)(p, (0, c.Z)({}, n, {
                        ref: t
                    }), (0, s.isValidElement)(e) ? (0, s.cloneElement)(e, void 0, r) : null)
                }
                return (0, s.createElement)(p, (0, c.Z)({}, n, {
                    ref: t
                }), r)
            });
            h.displayName = "Slot";
            let p = (0, s.forwardRef)((e, t) => {
                let {
                    children: r,
                    ...n
                } = e;
                return (0, s.isValidElement)(r) ? (0, s.cloneElement)(r, { ... function(e, t) {
                        let r = { ...t
                        };
                        for (let n in t) {
                            let i = e[n],
                                o = t[n];
                            /^on[A-Z]/.test(n) ? i && o ? r[n] = (...e) => {
                                o(...e), i(...e)
                            } : i && (r[n] = i) : "style" === n ? r[n] = { ...i,
                                ...o
                            } : "className" === n && (r[n] = [i, o].filter(Boolean).join(" "))
                        }
                        return { ...e,
                            ...r
                        }
                    }(n, r.props),
                    ref: t ? f(t, r.ref) : r.ref
                }) : s.Children.count(r) > 1 ? s.Children.only(null) : null
            });
            p.displayName = "SlotClone";
            let m = ({
                children: e
            }) => (0, s.createElement)(s.Fragment, null, e);

            function g(e) {
                return (0, s.isValidElement)(e) && e.type === m
            }
            let v = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "span", "svg", "ul"].reduce((e, t) => {
                    let r = (0, s.forwardRef)((e, r) => {
                        let {
                            asChild: n,
                            ...i
                        } = e, o = n ? h : t;
                        return (0, s.useEffect)(() => {
                            window[Symbol.for("radix-ui")] = !0
                        }, []), (0, s.createElement)(o, (0, c.Z)({}, i, {
                            ref: r
                        }))
                    });
                    return r.displayName = `Primitive.${t}`, { ...e,
                        [t]: r
                    }
                }, {}),
                b = (0, s.forwardRef)((e, t) => {
                    var r;
                    let {
                        container: n = null == globalThis ? void 0 : null === (r = globalThis.document) || void 0 === r ? void 0 : r.body,
                        ...i
                    } = e;
                    return n ? l.createPortal((0, s.createElement)(v.div, (0, c.Z)({}, i, {
                        ref: t
                    })), n) : null
                });
            var y = Object.prototype.hasOwnProperty;

            function w(e, t) {
                var r, n;
                if (e === t) return !0;
                if (e && t && (r = e.constructor) === t.constructor) {
                    if (r === Date) return e.getTime() === t.getTime();
                    if (r === RegExp) return e.toString() === t.toString();
                    if (r === Array) {
                        if ((n = e.length) === t.length)
                            for (; n-- && w(e[n], t[n]););
                        return -1 === n
                    }
                    if (!r || "object" == typeof e) {
                        for (r in n = 0, e)
                            if (y.call(e, r) && ++n && !y.call(t, r) || !(r in t) || !w(e[r], t[r])) return !1;
                        return Object.keys(t).length === n
                    }
                }
                return e != e && t != t
            }

            function E(e, t) {
                if (Object.is(e, t)) return !0;
                if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
                let r = Object.keys(e);
                if (r.length !== Object.keys(t).length) return !1;
                for (let n = 0; n < r.length; n++)
                    if (!Object.prototype.hasOwnProperty.call(t, r[n]) || !Object.is(e[r[n]], t[r[n]])) return !1;
                return !0
            }
            var x = function(e, t, r, n) {
                this.name = e, this.fn = t, this.args = r, this.modifiers = n
            };

            function S(e, t) {
                return void 0 === t && (t = "simple"), "object" == typeof e ? e[t] : e
            }

            function k(e, t, r) {
                if (!e.length) return S(t);
                var n = e.shift(),
                    i = k(e, t, r);
                return n.perform(i, r)
            }
            x.prototype._test = function(e) {
                var t = this.fn;
                try {
                    k(this.modifiers.slice(), t, this)(e)
                } catch (e) {
                    t = function() {
                        return !1
                    }
                }
                try {
                    return k(this.modifiers.slice(), t, this)(e)
                } catch (e) {
                    return !1
                }
            }, x.prototype._check = function(e) {
                try {
                    k(this.modifiers.slice(), this.fn, this)(e)
                } catch (e) {
                    if (k(this.modifiers.slice(), function(e) {
                            return e
                        }, this)(!1)) return
                }
                if (!k(this.modifiers.slice(), this.fn, this)(e)) throw null
            }, x.prototype._testAsync = function(e) {
                var t = this;
                return new Promise(function(r, n) {
                    (function e(t, r, n) {
                        if (!t.length) return function(e) {
                            return Promise.resolve(S(r, "async")(e))
                        };
                        var i = t.shift(),
                            o = e(t, r, n);
                        return i.performAsync(o, n)
                    })(t.modifiers.slice(), t.fn, t)(e).then(function(t) {
                        t ? r(e) : n(null)
                    }).catch(function(e) {
                        return n(e)
                    })
                })
            };
            var _ = function(e, t, r) {
                    this.name = e, this.perform = t, this.performAsync = r
                },
                C = function(e) {
                    function t(r, n, i, o) {
                        for (var a = [], l = arguments.length - 4; l-- > 0;) a[l] = arguments[l + 4];
                        e.call(this, a), e.captureStackTrace && e.captureStackTrace(this, t), this.rule = r, this.value = n, this.cause = i, this.target = o
                    }
                    return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t
                }(Error),
                O = function(e, t) {
                    void 0 === e && (e = []), void 0 === t && (t = []), this.chain = e, this.nextRuleModifiers = t
                };
            O.prototype._applyRule = function(e, t) {
                var r = this;
                return function() {
                    for (var n = [], i = arguments.length; i--;) n[i] = arguments[i];
                    return r.chain.push(new x(t, e.apply(r, n), n, r.nextRuleModifiers)), r.nextRuleModifiers = [], r
                }
            }, O.prototype._applyModifier = function(e, t) {
                return this.nextRuleModifiers.push(new _(t, e.simple, e.async)), this
            }, O.prototype._clone = function() {
                return new O(this.chain.slice(), this.nextRuleModifiers.slice())
            }, O.prototype.test = function(e) {
                return this.chain.every(function(t) {
                    return t._test(e)
                })
            }, O.prototype.testAll = function(e) {
                var t = [];
                return this.chain.forEach(function(r) {
                    try {
                        r._check(e)
                    } catch (n) {
                        t.push(new C(r, e, n))
                    }
                }), t
            }, O.prototype.check = function(e) {
                this.chain.forEach(function(t) {
                    try {
                        t._check(e)
                    } catch (r) {
                        throw new C(t, e, r)
                    }
                })
            }, O.prototype.testAsync = function(e) {
                var t = this;
                return new Promise(function(r, n) {
                    (function e(t, r, n, i) {
                        if (r.length) {
                            var o = r.shift();
                            o._testAsync(t).then(function() {
                                e(t, r, n, i)
                            }, function(e) {
                                i(new C(o, t, e))
                            })
                        } else n(t)
                    })(e, t.chain.slice(), r, n)
                })
            };
            var R = function(e, t) {
                return !!t && "string" == typeof e && 0 === e.trim().length || null == e
            };

            function P() {
                return "undefined" != typeof Proxy ? function e(t) {
                    return new Proxy(t, {
                        get: function(r, n) {
                            if (n in r) return r[n];
                            var i = e(t._clone());
                            return n in M ? i._applyModifier(M[n], n) : n in T ? i._applyRule(T[n], n) : n in I ? i._applyRule(I[n], n) : void 0
                        }
                    })
                }(new O) : function e(t) {
                    var r = function(t, r) {
                            return Object.keys(t).forEach(function(n) {
                                r[n] = function() {
                                    for (var i = [], o = arguments.length; o--;) i[o] = arguments[o];
                                    return e(r._clone())._applyRule(t[n], n).apply(void 0, i)
                                }
                            }), r
                        },
                        n = r(I, t),
                        i = r(T, n);
                    return Object.keys(M).forEach(function(t) {
                        Object.defineProperty(i, t, {
                            get: function() {
                                return e(i._clone())._applyModifier(M[t], t)
                            }
                        })
                    }), i
                }(new O)
            }
            var T = {};
            P.extend = function(e) {
                Object.assign(T, e)
            }, P.clearCustomRules = function() {
                T = {}
            };
            var M = {
                not: {
                    simple: function(e) {
                        return function(t) {
                            return !e(t)
                        }
                    },
                    async: function(e) {
                        return function(t) {
                            return Promise.resolve(e(t)).then(function(e) {
                                return !e
                            }).catch(function() {
                                return !0
                            })
                        }
                    }
                },
                some: {
                    simple: function(e) {
                        return function(t) {
                            return A(t).some(function(t) {
                                try {
                                    return e(t)
                                } catch (e) {
                                    return !1
                                }
                            })
                        }
                    },
                    async: function(e) {
                        return function(t) {
                            return Promise.all(A(t).map(function(t) {
                                try {
                                    return e(t).catch(function() {
                                        return !1
                                    })
                                } catch (e) {
                                    return !1
                                }
                            })).then(function(e) {
                                return e.some(Boolean)
                            })
                        }
                    }
                },
                every: {
                    simple: function(e) {
                        return function(t) {
                            return !1 !== t && A(t).every(e)
                        }
                    },
                    async: function(e) {
                        return function(t) {
                            return Promise.all(A(t).map(e)).then(function(e) {
                                return e.every(Boolean)
                            })
                        }
                    }
                },
                strict: {
                    simple: function(e, t) {
                        return function(r) {
                            return $(t) && r && "object" == typeof r ? Object.keys(t.args[0]).length === Object.keys(r).length && e(r) : e(r)
                        }
                    },
                    async: function(e, t) {
                        return function(r) {
                            return Promise.resolve(e(r)).then(function(e) {
                                return $(t) && r && "object" == typeof r ? Object.keys(t.args[0]).length === Object.keys(r).length && e : e
                            }).catch(function() {
                                return !1
                            })
                        }
                    }
                }
            };

            function $(e) {
                return e && "schema" === e.name && e.args.length > 0 && "object" == typeof e.args[0]
            }

            function A(e) {
                return "string" == typeof e ? e.split("") : e
            }
            var I = {
                equal: function(e) {
                    return function(t) {
                        return t == e
                    }
                },
                exact: function(e) {
                    return function(t) {
                        return t === e
                    }
                },
                number: function(e) {
                    return void 0 === e && (e = !0),
                        function(t) {
                            return "number" == typeof t && (e || isFinite(t))
                        }
                },
                integer: function() {
                    return function(e) {
                        return (Number.isInteger || function(e) {
                            return "number" == typeof e && isFinite(e) && Math.floor(e) === e
                        })(e)
                    }
                },
                numeric: function() {
                    return function(e) {
                        return !isNaN(parseFloat(e)) && isFinite(e)
                    }
                },
                string: function() {
                    return j("string")
                },
                boolean: function() {
                    return j("boolean")
                },
                undefined: function() {
                    return j("undefined")
                },
                null: function() {
                    return j("null")
                },
                array: function() {
                    return j("array")
                },
                object: function() {
                    return j("object")
                },
                instanceOf: function(e) {
                    return function(t) {
                        return t instanceof e
                    }
                },
                pattern: function(e) {
                    return function(t) {
                        return e.test(t)
                    }
                },
                lowercase: function() {
                    return function(e) {
                        return "boolean" == typeof e || e === e.toLowerCase() && "" !== e.trim()
                    }
                },
                uppercase: function() {
                    return function(e) {
                        return e === e.toUpperCase() && "" !== e.trim()
                    }
                },
                vowel: function() {
                    return function(e) {
                        return /^[aeiou]+$/i.test(e)
                    }
                },
                consonant: function() {
                    return function(e) {
                        return /^(?=[^aeiou])([a-z]+)$/i.test(e)
                    }
                },
                first: function(e) {
                    return function(t) {
                        return t[0] == e
                    }
                },
                last: function(e) {
                    return function(t) {
                        return t[t.length - 1] == e
                    }
                },
                empty: function() {
                    return function(e) {
                        return 0 === e.length
                    }
                },
                length: function(e, t) {
                    return function(r) {
                        return r.length >= e && r.length <= (t || e)
                    }
                },
                minLength: function(e) {
                    return function(t) {
                        return t.length >= e
                    }
                },
                maxLength: function(e) {
                    return function(t) {
                        return t.length <= e
                    }
                },
                negative: function() {
                    return function(e) {
                        return e < 0
                    }
                },
                positive: function() {
                    return function(e) {
                        return e >= 0
                    }
                },
                between: function(e, t) {
                    return function(r) {
                        return r >= e && r <= t
                    }
                },
                range: function(e, t) {
                    return function(r) {
                        return r >= e && r <= t
                    }
                },
                lessThan: function(e) {
                    return function(t) {
                        return t < e
                    }
                },
                lessThanOrEqual: function(e) {
                    return function(t) {
                        return t <= e
                    }
                },
                greaterThan: function(e) {
                    return function(t) {
                        return t > e
                    }
                },
                greaterThanOrEqual: function(e) {
                    return function(t) {
                        return t >= e
                    }
                },
                even: function() {
                    return function(e) {
                        return e % 2 == 0
                    }
                },
                odd: function() {
                    return function(e) {
                        return e % 2 != 0
                    }
                },
                includes: function(e) {
                    return function(t) {
                        return ~t.indexOf(e)
                    }
                },
                schema: function(e) {
                    return {
                        simple: function(t) {
                            var r = [];
                            if (Object.keys(e).forEach(function(n) {
                                    var i = e[n];
                                    try {
                                        i.check((t || {})[n])
                                    } catch (e) {
                                        e.target = n, r.push(e)
                                    }
                                }), r.length > 0) throw r;
                            return !0
                        },
                        async: function(t) {
                            var r = [];
                            return Promise.all(Object.keys(e).map(function(n) {
                                return e[n].testAsync((t || {})[n]).catch(function(e) {
                                    e.target = n, r.push(e)
                                })
                            })).then(function() {
                                if (r.length > 0) throw r;
                                return !0
                            })
                        }
                    }
                },
                passesAnyOf: function() {
                    for (var e = [], t = arguments.length; t--;) e[t] = arguments[t];
                    return function(t) {
                        return e.some(function(e) {
                            return e.test(t)
                        })
                    }
                },
                optional: function(e, t) {
                    return void 0 === t && (t = !1), {
                        simple: function(r) {
                            return R(r, t) || void 0 === e.check(r)
                        },
                        async: function(r) {
                            return R(r, t) || e.testAsync(r)
                        }
                    }
                }
            };

            function j(e) {
                return function(t) {
                    return Array.isArray(t) && "array" === e || null === t && "null" === e || typeof t === e
                }
            }
            var D = "colors",
                L = "sizes",
                z = "space",
                N = {
                    gap: z,
                    gridGap: z,
                    columnGap: z,
                    gridColumnGap: z,
                    rowGap: z,
                    gridRowGap: z,
                    inset: z,
                    insetBlock: z,
                    insetBlockEnd: z,
                    insetBlockStart: z,
                    insetInline: z,
                    insetInlineEnd: z,
                    insetInlineStart: z,
                    margin: z,
                    marginTop: z,
                    marginRight: z,
                    marginBottom: z,
                    marginLeft: z,
                    marginBlock: z,
                    marginBlockEnd: z,
                    marginBlockStart: z,
                    marginInline: z,
                    marginInlineEnd: z,
                    marginInlineStart: z,
                    padding: z,
                    paddingTop: z,
                    paddingRight: z,
                    paddingBottom: z,
                    paddingLeft: z,
                    paddingBlock: z,
                    paddingBlockEnd: z,
                    paddingBlockStart: z,
                    paddingInline: z,
                    paddingInlineEnd: z,
                    paddingInlineStart: z,
                    top: z,
                    right: z,
                    bottom: z,
                    left: z,
                    scrollMargin: z,
                    scrollMarginTop: z,
                    scrollMarginRight: z,
                    scrollMarginBottom: z,
                    scrollMarginLeft: z,
                    scrollMarginX: z,
                    scrollMarginY: z,
                    scrollMarginBlock: z,
                    scrollMarginBlockEnd: z,
                    scrollMarginBlockStart: z,
                    scrollMarginInline: z,
                    scrollMarginInlineEnd: z,
                    scrollMarginInlineStart: z,
                    scrollPadding: z,
                    scrollPaddingTop: z,
                    scrollPaddingRight: z,
                    scrollPaddingBottom: z,
                    scrollPaddingLeft: z,
                    scrollPaddingX: z,
                    scrollPaddingY: z,
                    scrollPaddingBlock: z,
                    scrollPaddingBlockEnd: z,
                    scrollPaddingBlockStart: z,
                    scrollPaddingInline: z,
                    scrollPaddingInlineEnd: z,
                    scrollPaddingInlineStart: z,
                    fontSize: "fontSizes",
                    background: D,
                    backgroundColor: D,
                    backgroundImage: D,
                    borderImage: D,
                    border: D,
                    borderBlock: D,
                    borderBlockEnd: D,
                    borderBlockStart: D,
                    borderBottom: D,
                    borderBottomColor: D,
                    borderColor: D,
                    borderInline: D,
                    borderInlineEnd: D,
                    borderInlineStart: D,
                    borderLeft: D,
                    borderLeftColor: D,
                    borderRight: D,
                    borderRightColor: D,
                    borderTop: D,
                    borderTopColor: D,
                    caretColor: D,
                    color: D,
                    columnRuleColor: D,
                    fill: D,
                    outline: D,
                    outlineColor: D,
                    stroke: D,
                    textDecorationColor: D,
                    fontFamily: "fonts",
                    fontWeight: "fontWeights",
                    lineHeight: "lineHeights",
                    letterSpacing: "letterSpacings",
                    blockSize: L,
                    minBlockSize: L,
                    maxBlockSize: L,
                    inlineSize: L,
                    minInlineSize: L,
                    maxInlineSize: L,
                    width: L,
                    minWidth: L,
                    maxWidth: L,
                    height: L,
                    minHeight: L,
                    maxHeight: L,
                    flexBasis: L,
                    gridTemplateColumns: L,
                    gridTemplateRows: L,
                    borderWidth: "borderWidths",
                    borderTopWidth: "borderWidths",
                    borderRightWidth: "borderWidths",
                    borderBottomWidth: "borderWidths",
                    borderLeftWidth: "borderWidths",
                    borderStyle: "borderStyles",
                    borderTopStyle: "borderStyles",
                    borderRightStyle: "borderStyles",
                    borderBottomStyle: "borderStyles",
                    borderLeftStyle: "borderStyles",
                    borderRadius: "radii",
                    borderTopLeftRadius: "radii",
                    borderTopRightRadius: "radii",
                    borderBottomRightRadius: "radii",
                    borderBottomLeftRadius: "radii",
                    boxShadow: "shadows",
                    textShadow: "shadows",
                    transition: "transitions",
                    zIndex: "zIndices"
                },
                F = (e, t) => "function" == typeof t ? {
                    "()": Function.prototype.toString.call(t)
                } : t,
                B = () => {
                    let e = Object.create(null);
                    return (t, r, ...n) => {
                        let i = JSON.stringify(t, F);
                        return i in e ? e[i] : e[i] = r(t, ...n)
                    }
                },
                U = Symbol.for("sxs.internal"),
                H = (e, t) => Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)),
                W = e => {
                    for (let t in e) return !0;
                    return !1
                },
                {
                    hasOwnProperty: V
                } = Object.prototype,
                q = e => e.includes("-") ? e : e.replace(/[A-Z]/g, e => "-" + e.toLowerCase()),
                G = /\s+(?![^()]*\))/,
                K = e => t => e(..."string" == typeof t ? String(t).split(G) : [t]),
                Y = {
                    appearance: e => ({
                        WebkitAppearance: e,
                        appearance: e
                    }),
                    backfaceVisibility: e => ({
                        WebkitBackfaceVisibility: e,
                        backfaceVisibility: e
                    }),
                    backdropFilter: e => ({
                        WebkitBackdropFilter: e,
                        backdropFilter: e
                    }),
                    backgroundClip: e => ({
                        WebkitBackgroundClip: e,
                        backgroundClip: e
                    }),
                    boxDecorationBreak: e => ({
                        WebkitBoxDecorationBreak: e,
                        boxDecorationBreak: e
                    }),
                    clipPath: e => ({
                        WebkitClipPath: e,
                        clipPath: e
                    }),
                    content: e => ({
                        content: e.includes('"') || e.includes("'") || /^([A-Za-z]+\([^]*|[^]*-quote|inherit|initial|none|normal|revert|unset)$/.test(e) ? e : `"${e}"`
                    }),
                    hyphens: e => ({
                        WebkitHyphens: e,
                        hyphens: e
                    }),
                    maskImage: e => ({
                        WebkitMaskImage: e,
                        maskImage: e
                    }),
                    maskSize: e => ({
                        WebkitMaskSize: e,
                        maskSize: e
                    }),
                    tabSize: e => ({
                        MozTabSize: e,
                        tabSize: e
                    }),
                    textSizeAdjust: e => ({
                        WebkitTextSizeAdjust: e,
                        textSizeAdjust: e
                    }),
                    userSelect: e => ({
                        WebkitUserSelect: e,
                        userSelect: e
                    }),
                    marginBlock: K((e, t) => ({
                        marginBlockStart: e,
                        marginBlockEnd: t || e
                    })),
                    marginInline: K((e, t) => ({
                        marginInlineStart: e,
                        marginInlineEnd: t || e
                    })),
                    maxSize: K((e, t) => ({
                        maxBlockSize: e,
                        maxInlineSize: t || e
                    })),
                    minSize: K((e, t) => ({
                        minBlockSize: e,
                        minInlineSize: t || e
                    })),
                    paddingBlock: K((e, t) => ({
                        paddingBlockStart: e,
                        paddingBlockEnd: t || e
                    })),
                    paddingInline: K((e, t) => ({
                        paddingInlineStart: e,
                        paddingInlineEnd: t || e
                    }))
                },
                Z = /([\d.]+)([^]*)/,
                X = (e, t) => e.length ? e.reduce((e, r) => (e.push(...t.map(e => e.includes("&") ? e.replace(/&/g, /[ +>|~]/.test(r) && /&.*&/.test(e) ? `:is(${r})` : r) : r + " " + e)), e), []) : t,
                Q = (e, t) => e in J && "string" == typeof t ? t.replace(/^((?:[^]*[^\w-])?)(fit-content|stretch)((?:[^\w-][^]*)?)$/, (t, r, n, i) => r + ("stretch" === n ? `-moz-available${i};${q(e)}:${r}-webkit-fill-available` : `-moz-fit-content${i};${q(e)}:${r}fit-content`) + i) : String(t),
                J = {
                    blockSize: 1,
                    height: 1,
                    inlineSize: 1,
                    maxBlockSize: 1,
                    maxHeight: 1,
                    maxInlineSize: 1,
                    maxWidth: 1,
                    minBlockSize: 1,
                    minHeight: 1,
                    minInlineSize: 1,
                    minWidth: 1,
                    width: 1
                },
                ee = e => e ? e + "-" : "",
                et = (e, t, r) => e.replace(/([+-])?((?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?)?(\$|--)([$\w-]+)/g, (e, n, i, o, a) => "$" == o == !!i ? e : (n || "--" == o ? "calc(" : "") + "var(--" + ("$" === o ? ee(t) + (a.includes("$") ? "" : ee(r)) + a.replace(/\$/g, "-") : a) + ")" + (n || "--" == o ? "*" + (n || "") + (i || "1") + ")" : "")),
                er = /\s*,\s*(?![^()]*\))/,
                en = Object.prototype.toString,
                ei = (e, t, r, n, i) => {
                    let o, a, l;
                    let s = (e, t, r) => {
                        let u, c;
                        let f = e => {
                            var d;
                            for (u in e) {
                                let h = 64 === u.charCodeAt(0);
                                for (c of h && Array.isArray(e[u]) ? e[u] : [e[u]]) {
                                    let e = /[A-Z]/.test(d = u) ? d : d.replace(/-[^]/g, e => e[1].toUpperCase()),
                                        p = "object" == typeof c && c && c.toString === en && (!n.utils[e] || !t.length);
                                    if (e in n.utils && !p) {
                                        let t = n.utils[e];
                                        if (t !== a) {
                                            a = t, f(t(c)), a = null;
                                            continue
                                        }
                                    } else if (e in Y) {
                                        let t = Y[e];
                                        if (t !== l) {
                                            l = t, f(t(c)), l = null;
                                            continue
                                        }
                                    }
                                    if (h && (u = (u.slice(1) in n.media ? "@media " + n.media[u.slice(1)] : u).replace(/\(\s*([\w-]+)\s*(=|<|<=|>|>=)\s*([\w-]+)\s*(?:(<|<=|>|>=)\s*([\w-]+)\s*)?\)/g, (e, t, r, n, i, o) => {
                                            let a = Z.test(t),
                                                l = .0625 * (a ? -1 : 1),
                                                [s, u] = a ? [n, t] : [t, n];
                                            return "(" + ("=" === r[0] ? "" : ">" === r[0] === a ? "max-" : "min-") + s + ":" + ("=" !== r[0] && 1 === r.length ? u.replace(Z, (e, t, n) => Number(t) + l * (">" === r ? 1 : -1) + n) : u) + (i ? ") and (" + (">" === i[0] ? "min-" : "max-") + s + ":" + (1 === i.length ? o.replace(Z, (e, t, r) => Number(t) + l * (">" === i ? -1 : 1) + r) : o) : "") + ")"
                                        })), p) {
                                        let e = h ? r.concat(u) : [...r],
                                            n = h ? [...t] : X(t, u.split(er));
                                        void 0 !== o && i(eo(...o)), o = void 0, s(c, n, e)
                                    } else void 0 === o && (o = [
                                        [], t, r
                                    ]), u = h || 36 !== u.charCodeAt(0) ? u : `--${ee(n.prefix)}${u.slice(1).replace(/\$/g,"-")}`, c = p ? c : "number" == typeof c ? c && e in ea ? String(c) + "px" : String(c) : et(Q(e, null == c ? "" : c), n.prefix, n.themeMap[e]), o[0].push(`${h?`${u} `:`${q(u)}:`}${c}`)
                                }
                            }
                        };
                        f(e), void 0 !== o && i(eo(...o)), o = void 0
                    };
                    s(e, t, r)
                },
                eo = (e, t, r) => `${r.map(e=>`${e}{`).join("")}${t.length?`${t.join(",")}{`:""}${e.join(";")}${t.length?"}":""}${Array(r.length?r.length+1:0).join("}")}`,
                ea = {
                    animationDelay: 1,
                    animationDuration: 1,
                    backgroundSize: 1,
                    blockSize: 1,
                    border: 1,
                    borderBlock: 1,
                    borderBlockEnd: 1,
                    borderBlockEndWidth: 1,
                    borderBlockStart: 1,
                    borderBlockStartWidth: 1,
                    borderBlockWidth: 1,
                    borderBottom: 1,
                    borderBottomLeftRadius: 1,
                    borderBottomRightRadius: 1,
                    borderBottomWidth: 1,
                    borderEndEndRadius: 1,
                    borderEndStartRadius: 1,
                    borderInlineEnd: 1,
                    borderInlineEndWidth: 1,
                    borderInlineStart: 1,
                    borderInlineStartWidth: 1,
                    borderInlineWidth: 1,
                    borderLeft: 1,
                    borderLeftWidth: 1,
                    borderRadius: 1,
                    borderRight: 1,
                    borderRightWidth: 1,
                    borderSpacing: 1,
                    borderStartEndRadius: 1,
                    borderStartStartRadius: 1,
                    borderTop: 1,
                    borderTopLeftRadius: 1,
                    borderTopRightRadius: 1,
                    borderTopWidth: 1,
                    borderWidth: 1,
                    bottom: 1,
                    columnGap: 1,
                    columnRule: 1,
                    columnRuleWidth: 1,
                    columnWidth: 1,
                    containIntrinsicSize: 1,
                    flexBasis: 1,
                    fontSize: 1,
                    gap: 1,
                    gridAutoColumns: 1,
                    gridAutoRows: 1,
                    gridTemplateColumns: 1,
                    gridTemplateRows: 1,
                    height: 1,
                    inlineSize: 1,
                    inset: 1,
                    insetBlock: 1,
                    insetBlockEnd: 1,
                    insetBlockStart: 1,
                    insetInline: 1,
                    insetInlineEnd: 1,
                    insetInlineStart: 1,
                    left: 1,
                    letterSpacing: 1,
                    margin: 1,
                    marginBlock: 1,
                    marginBlockEnd: 1,
                    marginBlockStart: 1,
                    marginBottom: 1,
                    marginInline: 1,
                    marginInlineEnd: 1,
                    marginInlineStart: 1,
                    marginLeft: 1,
                    marginRight: 1,
                    marginTop: 1,
                    maxBlockSize: 1,
                    maxHeight: 1,
                    maxInlineSize: 1,
                    maxWidth: 1,
                    minBlockSize: 1,
                    minHeight: 1,
                    minInlineSize: 1,
                    minWidth: 1,
                    offsetDistance: 1,
                    offsetRotate: 1,
                    outline: 1,
                    outlineOffset: 1,
                    outlineWidth: 1,
                    overflowClipMargin: 1,
                    padding: 1,
                    paddingBlock: 1,
                    paddingBlockEnd: 1,
                    paddingBlockStart: 1,
                    paddingBottom: 1,
                    paddingInline: 1,
                    paddingInlineEnd: 1,
                    paddingInlineStart: 1,
                    paddingLeft: 1,
                    paddingRight: 1,
                    paddingTop: 1,
                    perspective: 1,
                    right: 1,
                    rowGap: 1,
                    scrollMargin: 1,
                    scrollMarginBlock: 1,
                    scrollMarginBlockEnd: 1,
                    scrollMarginBlockStart: 1,
                    scrollMarginBottom: 1,
                    scrollMarginInline: 1,
                    scrollMarginInlineEnd: 1,
                    scrollMarginInlineStart: 1,
                    scrollMarginLeft: 1,
                    scrollMarginRight: 1,
                    scrollMarginTop: 1,
                    scrollPadding: 1,
                    scrollPaddingBlock: 1,
                    scrollPaddingBlockEnd: 1,
                    scrollPaddingBlockStart: 1,
                    scrollPaddingBottom: 1,
                    scrollPaddingInline: 1,
                    scrollPaddingInlineEnd: 1,
                    scrollPaddingInlineStart: 1,
                    scrollPaddingLeft: 1,
                    scrollPaddingRight: 1,
                    scrollPaddingTop: 1,
                    shapeMargin: 1,
                    textDecoration: 1,
                    textDecorationThickness: 1,
                    textIndent: 1,
                    textUnderlineOffset: 1,
                    top: 1,
                    transitionDelay: 1,
                    transitionDuration: 1,
                    verticalAlign: 1,
                    width: 1,
                    wordSpacing: 1
                },
                el = e => String.fromCharCode(e + (e > 25 ? 39 : 97)),
                es = e => (e => {
                    let t, r = "";
                    for (t = Math.abs(e); t > 52; t = t / 52 | 0) r = el(t % 52) + r;
                    return el(t % 52) + r
                })(((e, t) => {
                    let r = t.length;
                    for (; r;) e = 33 * e ^ t.charCodeAt(--r);
                    return e
                })(5381, JSON.stringify(e)) >>> 0),
                eu = ["themed", "global", "styled", "onevar", "resonevar", "allvar", "inline"],
                ec = e => {
                    if (e.href && !e.href.startsWith(location.origin)) return !1;
                    try {
                        return !!e.cssRules
                    } catch (e) {
                        return !1
                    }
                },
                ef = e => {
                    let t;
                    let r = () => {
                            let {
                                cssRules: e
                            } = t.sheet;
                            return [].map.call(e, (r, n) => {
                                let {
                                    cssText: i
                                } = r, o = "";
                                if (i.startsWith("--sxs")) return "";
                                if (e[n - 1] && (o = e[n - 1].cssText).startsWith("--sxs")) {
                                    if (!r.cssRules.length) return "";
                                    for (let e in t.rules)
                                        if (t.rules[e].group === r) return `--sxs{--sxs:${[...t.rules[e].cache].join(" ")}}${i}`;
                                    return r.cssRules.length ? `${o}${i}` : ""
                                }
                                return i
                            }).join("")
                        },
                        n = () => {
                            if (t) {
                                let {
                                    rules: e,
                                    sheet: r
                                } = t;
                                if (!r.deleteRule) {
                                    for (; 3 === Object(Object(r.cssRules)[0]).type;) r.cssRules.splice(0, 1);
                                    r.cssRules = []
                                }
                                for (let t in e) delete e[t]
                            }
                            for (let i of Object(e).styleSheets || [])
                                if (ec(i)) {
                                    for (let e = 0, o = i.cssRules; o[e]; ++e) {
                                        let a = Object(o[e]);
                                        if (1 !== a.type) continue;
                                        let l = Object(o[e + 1]);
                                        if (4 !== l.type) continue;
                                        ++e;
                                        let {
                                            cssText: s
                                        } = a;
                                        if (!s.startsWith("--sxs")) continue;
                                        let u = s.slice(14, -3).trim().split(/\s+/),
                                            c = eu[u[0]];
                                        c && (t || (t = {
                                            sheet: i,
                                            reset: n,
                                            rules: {},
                                            toString: r
                                        }), t.rules[c] = {
                                            group: l,
                                            index: e,
                                            cache: new Set(u)
                                        })
                                    }
                                    if (t) break
                                }
                            if (!t) {
                                let i = (e, t) => ({
                                    type: t,
                                    cssRules: [],
                                    insertRule(e, t) {
                                        this.cssRules.splice(t, 0, i(e, {
                                            import: 3,
                                            undefined: 1
                                        }[(e.toLowerCase().match(/^@([a-z]+)/) || [])[1]] || 4))
                                    },
                                    get cssText() {
                                        return "@media{}" === e ? `@media{${[].map.call(this.cssRules,e=>e.cssText).join("")}}` : e
                                    }
                                });
                                t = {
                                    sheet: e ? (e.head || e).appendChild(document.createElement("style")).sheet : i("", "text/css"),
                                    rules: {},
                                    reset: n,
                                    toString: r
                                }
                            }
                            let {
                                sheet: i,
                                rules: o
                            } = t;
                            for (let e = eu.length - 1; e >= 0; --e) {
                                let t = eu[e];
                                if (!o[t]) {
                                    let r = eu[e + 1],
                                        n = o[r] ? o[r].index : i.cssRules.length;
                                    i.insertRule("@media{}", n), i.insertRule(`--sxs{--sxs:${e}}`, n), o[t] = {
                                        group: i.cssRules[n + 1],
                                        index: n,
                                        cache: new Set([e])
                                    }
                                }
                                ed(o[t])
                            }
                        };
                    return n(), t
                },
                ed = e => {
                    let t = e.group,
                        r = t.cssRules.length;
                    e.apply = e => {
                        try {
                            t.insertRule(e, r), ++r
                        } catch (e) {}
                    }
                },
                eh = Symbol(),
                ep = B(),
                em = (e, t) => ep(e, () => (...r) => {
                    let n = {
                        type: null,
                        composers: new Set
                    };
                    for (let t of r)
                        if (null != t) {
                            if (t[U])
                                for (let e of (null == n.type && (n.type = t[U].type), t[U].composers)) n.composers.add(e);
                            else t.constructor !== Object || t.$$typeof ? null == n.type && (n.type = t) : n.composers.add(eg(t, e))
                        }
                    return null == n.type && (n.type = "span"), n.composers.size || n.composers.add(["PJLV", {},
                        [],
                        [], {},
                        []
                    ]), ev(e, n, t)
                }),
                eg = ({
                    variants: e,
                    compoundVariants: t,
                    defaultVariants: r,
                    ...n
                }, i) => {
                    let o = `${ee(i.prefix)}c-${es(n)}`,
                        a = [],
                        l = [],
                        s = Object.create(null),
                        u = [];
                    for (let e in r) s[e] = String(r[e]);
                    if ("object" == typeof e && e)
                        for (let t in e) {
                            V.call(s, t) || (s[t] = "undefined");
                            let r = e[t];
                            for (let e in r) {
                                let n = {
                                    [t]: String(e)
                                };
                                "undefined" === String(e) && u.push(t);
                                let i = r[e],
                                    o = [n, i, !W(i)];
                                a.push(o)
                            }
                        }
                    if ("object" == typeof t && t)
                        for (let e of t) {
                            let {
                                css: t,
                                ...r
                            } = e;
                            for (let e in t = "object" == typeof t && t || {}, r) r[e] = String(r[e]);
                            let n = [r, t, !W(t)];
                            l.push(n)
                        }
                    return [o, n, a, l, s, u]
                },
                ev = (e, t, r) => {
                    let [n, i, o, a] = eb(t.composers), l = "function" == typeof t.type || t.type.$$typeof ? (e => {
                        function t() {
                            for (let r = 0; r < t[eh].length; r++) {
                                let [n, i] = t[eh][r];
                                e.rules[n].apply(i)
                            }
                            return t[eh] = [], null
                        }
                        return t[eh] = [], t.rules = {}, eu.forEach(e => t.rules[e] = {
                            apply: r => t[eh].push([e, r])
                        }), t
                    })(r) : null, s = (l || r).rules, u = `.${n}${i.length>1?`:where(.${i.slice(1).join(".")})`:""}`, c = c => {
                        let {
                            css: f,
                            ...d
                        } = c = "object" == typeof c && c || ew, h = {};
                        for (let e in o)
                            if (delete d[e], e in c) {
                                let t = c[e];
                                "object" == typeof t && t ? h[e] = {
                                    "@initial": o[e],
                                    ...t
                                } : (t = String(t), h[e] = "undefined" !== t || a.has(e) ? t : o[e])
                            } else h[e] = o[e];
                        let p = new Set([...i]);
                        for (let [n, i, o, a] of t.composers) {
                            r.rules.styled.cache.has(n) || (r.rules.styled.cache.add(n), ei(i, [`.${n}`], [], e, e => {
                                s.styled.apply(e)
                            }));
                            let t = ey(o, h, e.media),
                                l = ey(a, h, e.media, !0);
                            for (let i of t)
                                if (void 0 !== i)
                                    for (let [t, o, a] of i) {
                                        let i = `${n}-${es(o)}-${t}`;
                                        p.add(i);
                                        let l = (a ? r.rules.resonevar : r.rules.onevar).cache,
                                            u = a ? s.resonevar : s.onevar;
                                        l.has(i) || (l.add(i), ei(o, [`.${i}`], [], e, e => {
                                            u.apply(e)
                                        }))
                                    }
                            for (let t of l)
                                if (void 0 !== t)
                                    for (let [i, o] of t) {
                                        let t = `${n}-${es(o)}-${i}`;
                                        p.add(t), r.rules.allvar.cache.has(t) || (r.rules.allvar.cache.add(t), ei(o, [`.${t}`], [], e, e => {
                                            s.allvar.apply(e)
                                        }))
                                    }
                        }
                        if ("object" == typeof f && f) {
                            let t = `${n}-i${es(f)}-css`;
                            p.add(t), r.rules.inline.cache.has(t) || (r.rules.inline.cache.add(t), ei(f, [`.${t}`], [], e, e => {
                                s.inline.apply(e)
                            }))
                        }
                        for (let e of String(c.className || "").trim().split(/\s+/)) e && p.add(e);
                        let m = d.className = [...p].join(" ");
                        return {
                            type: t.type,
                            className: m,
                            selector: u,
                            props: d,
                            toString: () => m,
                            deferredInjector: l
                        }
                    };
                    return H(c, {
                        className: n,
                        selector: u,
                        [U]: t,
                        toString: () => (r.rules.styled.cache.has(n) || c(), n)
                    })
                },
                eb = e => {
                    let t = "",
                        r = [],
                        n = {},
                        i = [];
                    for (let [o, , , , a, l] of e)
                        for (let e in "" === t && (t = o), r.push(o), i.push(...l), a) {
                            let t = a[e];
                            (void 0 === n[e] || "undefined" !== t || l.includes(t)) && (n[e] = t)
                        }
                    return [t, r, n, new Set(i)]
                },
                ey = (e, t, r, n) => {
                    let i = [];
                    e: for (let [o, a, l] of e) {
                        if (l) continue;
                        let e, s = 0,
                            u = !1;
                        for (e in o) {
                            let n = o[e],
                                i = t[e];
                            if (i !== n) {
                                if ("object" != typeof i || !i) continue e; {
                                    let e, t, o = 0;
                                    for (let a in i) {
                                        if (n === String(i[a])) {
                                            if ("@initial" !== a) {
                                                let e = a.slice(1);
                                                (t = t || []).push(e in r ? r[e] : a.replace(/^@media ?/, "")), u = !0
                                            }
                                            s += o, e = !0
                                        }++o
                                    }
                                    if (t && t.length && (a = {
                                            ["@media " + t.join(", ")]: a
                                        }), !e) continue e
                                }
                            }
                        }(i[s] = i[s] || []).push([n ? "cv" : `${e}-${o[e]}`, a, u])
                    }
                    return i
                },
                ew = {},
                eE = B(),
                ex = (e, t) => eE(e, () => (...r) => {
                    let n = () => {
                        for (let n of r) {
                            let r = es(n = "object" == typeof n && n || {});
                            if (!t.rules.global.cache.has(r)) {
                                if (t.rules.global.cache.add(r), "@import" in n) {
                                    let e = [].indexOf.call(t.sheet.cssRules, t.rules.themed.group) - 1;
                                    for (let r of [].concat(n["@import"])) r = r.includes('"') || r.includes("'") ? r : `"${r}"`, t.sheet.insertRule(`@import ${r};`, e++);
                                    delete n["@import"]
                                }
                                ei(n, [], [], e, e => {
                                    t.rules.global.apply(e)
                                })
                            }
                        }
                        return ""
                    };
                    return H(n, {
                        toString: n
                    })
                }),
                eS = B(),
                ek = (e, t) => eS(e, () => r => {
                    let n = `${ee(e.prefix)}k-${es(r)}`,
                        i = () => {
                            if (!t.rules.global.cache.has(n)) {
                                t.rules.global.cache.add(n);
                                let i = [];
                                ei(r, [], [], e, e => i.push(e));
                                let o = `@keyframes ${n}{${i.join("")}}`;
                                t.rules.global.apply(o)
                            }
                            return n
                        };
                    return H(i, {
                        get name() {
                            return i()
                        },
                        toString: i
                    })
                }),
                e_ = class {
                    constructor(e, t, r, n) {
                        this.token = null == e ? "" : String(e), this.value = null == t ? "" : String(t), this.scale = null == r ? "" : String(r), this.prefix = null == n ? "" : String(n)
                    }
                    get computedValue() {
                        return "var(" + this.variable + ")"
                    }
                    get variable() {
                        return "--" + ee(this.prefix) + ee(this.scale) + this.token
                    }
                    toString() {
                        return this.computedValue
                    }
                },
                eC = B(),
                eO = (e, t) => eC(e, () => (r, n) => {
                    n = "object" == typeof r && r || Object(n);
                    let i = `.${r=(r="string"==typeof r?r:"")||`${ee(e.prefix)}t-${es(n)}`}`,
                        o = {},
                        a = [];
                    for (let t in n)
                        for (let r in o[t] = {}, n[t]) {
                            let i = `--${ee(e.prefix)}${t}-${r}`,
                                l = et(String(n[t][r]), e.prefix, t);
                            o[t][r] = new e_(r, l, t, e.prefix), a.push(`${i}:${l}`)
                        }
                    let l = () => {
                        if (a.length && !t.rules.themed.cache.has(r)) {
                            t.rules.themed.cache.add(r);
                            let i = `${n===e.theme?":root,":""}.${r}{${a.join(";")}}`;
                            t.rules.themed.apply(i)
                        }
                        return r
                    };
                    return { ...o,
                        get className() {
                            return l()
                        },
                        selector: i,
                        toString: l
                    }
                }),
                eR = B(),
                eP = B();
            let eT = {
                toVector: (e, t) => (void 0 === e && (e = t), Array.isArray(e) ? e : [e, e]),
                add: (e, t) => [e[0] + t[0], e[1] + t[1]],
                sub: (e, t) => [e[0] - t[0], e[1] - t[1]],
                addTo(e, t) {
                    e[0] += t[0], e[1] += t[1]
                },
                subTo(e, t) {
                    e[0] -= t[0], e[1] -= t[1]
                }
            };

            function eM(e, t, r) {
                return 0 === t || Math.abs(t) === 1 / 0 ? Math.pow(e, 5 * r) : e * t * r / (t + r * e)
            }

            function e$(e, t, r, n = .15) {
                return 0 === n ? Math.max(t, Math.min(e, r)) : e < t ? -eM(t - e, r - t, n) + t : e > r ? +eM(e - r, r - t, n) + r : e
            }

            function eA(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || null === e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : String(n)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function eI(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ej(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? eI(Object(r), !0).forEach(function(t) {
                        eA(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : eI(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }
            let eD = {
                pointer: {
                    start: "down",
                    change: "move",
                    end: "up"
                },
                mouse: {
                    start: "down",
                    change: "move",
                    end: "up"
                },
                touch: {
                    start: "start",
                    change: "move",
                    end: "end"
                },
                gesture: {
                    start: "start",
                    change: "change",
                    end: "end"
                }
            };

            function eL(e) {
                return e ? e[0].toUpperCase() + e.slice(1) : ""
            }
            let ez = ["enter", "leave"],
                eN = ["gotpointercapture", "lostpointercapture"];

            function eF(e) {
                return "touches" in e
            }

            function eB(e) {
                return eF(e) ? "touch" : "pointerType" in e ? e.pointerType : "mouse"
            }

            function eU(e) {
                return eF(e) ? ("touchend" === e.type || "touchcancel" === e.type ? e.changedTouches : e.targetTouches)[0] : e
            }

            function eH(e) {
                let t = eU(e);
                return eF(e) ? t.identifier : t.pointerId
            }

            function eW(e) {
                let t = eU(e);
                return [t.clientX, t.clientY]
            }

            function eV(e, ...t) {
                return "function" == typeof e ? e(...t) : e
            }

            function eq() {}

            function eG(e, t) {
                return Object.assign({}, t, e || {})
            }
            class eK {
                constructor(e, t, r) {
                    this.ctrl = e, this.args = t, this.key = r, this.state || (this.state = {}, this.computeValues([0, 0]), this.computeInitial(), this.init && this.init(), this.reset())
                }
                get state() {
                    return this.ctrl.state[this.key]
                }
                set state(e) {
                    this.ctrl.state[this.key] = e
                }
                get shared() {
                    return this.ctrl.state.shared
                }
                get eventStore() {
                    return this.ctrl.gestureEventStores[this.key]
                }
                get timeoutStore() {
                    return this.ctrl.gestureTimeoutStores[this.key]
                }
                get config() {
                    return this.ctrl.config[this.key]
                }
                get sharedConfig() {
                    return this.ctrl.config.shared
                }
                get handler() {
                    return this.ctrl.handlers[this.key]
                }
                reset() {
                    let {
                        state: e,
                        shared: t,
                        ingKey: r,
                        args: n
                    } = this;
                    t[r] = e._active = e.active = e._blocked = e._force = !1, e._step = [!1, !1], e.intentional = !1, e._movement = [0, 0], e._distance = [0, 0], e._direction = [0, 0], e._delta = [0, 0], e._bounds = [
                        [-1 / 0, 1 / 0],
                        [-1 / 0, 1 / 0]
                    ], e.args = n, e.axis = void 0, e.memo = void 0, e.elapsedTime = e.timeDelta = 0, e.direction = [0, 0], e.distance = [0, 0], e.overflow = [0, 0], e._movementBound = [!1, !1], e.velocity = [0, 0], e.movement = [0, 0], e.delta = [0, 0], e.timeStamp = 0
                }
                start(e) {
                    let t = this.state,
                        r = this.config;
                    t._active || (this.reset(), this.computeInitial(), t._active = !0, t.target = e.target, t.currentTarget = e.currentTarget, t.lastOffset = r.from ? eV(r.from, t) : t.offset, t.offset = t.lastOffset, t.startTime = t.timeStamp = e.timeStamp)
                }
                computeValues(e) {
                    let t = this.state;
                    t._values = e, t.values = this.config.transform(e)
                }
                computeInitial() {
                    let e = this.state;
                    e._initial = e._values, e.initial = e.values
                }
                compute(e) {
                    let {
                        state: t,
                        config: r,
                        shared: n
                    } = this;
                    t.args = this.args;
                    let i = 0;
                    if (e && (t.event = e, r.preventDefault && e.cancelable && t.event.preventDefault(), t.type = e.type, n.touches = this.ctrl.pointerIds.size || this.ctrl.touchIds.size, n.locked = !!document.pointerLockElement, Object.assign(n, function(e) {
                            let t = {};
                            if ("buttons" in e && (t.buttons = e.buttons), "shiftKey" in e) {
                                let {
                                    shiftKey: r,
                                    altKey: n,
                                    metaKey: i,
                                    ctrlKey: o
                                } = e;
                                Object.assign(t, {
                                    shiftKey: r,
                                    altKey: n,
                                    metaKey: i,
                                    ctrlKey: o
                                })
                            }
                            return t
                        }(e)), n.down = n.pressed = n.buttons % 2 == 1 || n.touches > 0, i = e.timeStamp - t.timeStamp, t.timeStamp = e.timeStamp, t.elapsedTime = t.timeStamp - t.startTime), t._active) {
                        let e = t._delta.map(Math.abs);
                        eT.addTo(t._distance, e)
                    }
                    this.axisIntent && this.axisIntent(e);
                    let [o, a] = t._movement, [l, s] = r.threshold, {
                        _step: u,
                        values: c
                    } = t;
                    if (r.hasCustomTransform ? (!1 === u[0] && (u[0] = Math.abs(o) >= l && c[0]), !1 === u[1] && (u[1] = Math.abs(a) >= s && c[1])) : (!1 === u[0] && (u[0] = Math.abs(o) >= l && Math.sign(o) * l), !1 === u[1] && (u[1] = Math.abs(a) >= s && Math.sign(a) * s)), t.intentional = !1 !== u[0] || !1 !== u[1], !t.intentional) return;
                    let f = [0, 0];
                    if (r.hasCustomTransform) {
                        let [e, t] = c;
                        f[0] = !1 !== u[0] ? e - u[0] : 0, f[1] = !1 !== u[1] ? t - u[1] : 0
                    } else f[0] = !1 !== u[0] ? o - u[0] : 0, f[1] = !1 !== u[1] ? a - u[1] : 0;
                    this.restrictToAxis && !t._blocked && this.restrictToAxis(f);
                    let d = t.offset,
                        h = t._active && !t._blocked || t.active;
                    h && (t.first = t._active && !t.active, t.last = !t._active && t.active, t.active = n[this.ingKey] = t._active, e && (t.first && ("bounds" in r && (t._bounds = eV(r.bounds, t)), this.setup && this.setup()), t.movement = f, this.computeOffset()));
                    let [p, m] = t.offset, [
                        [g, v],
                        [b, y]
                    ] = t._bounds;
                    t.overflow = [p < g ? -1 : p > v ? 1 : 0, m < b ? -1 : m > y ? 1 : 0], t._movementBound[0] = !!t.overflow[0] && (!1 === t._movementBound[0] ? t._movement[0] : t._movementBound[0]), t._movementBound[1] = !!t.overflow[1] && (!1 === t._movementBound[1] ? t._movement[1] : t._movementBound[1]);
                    let w = t._active && r.rubberband || [0, 0];
                    if (t.offset = function(e, [t, r], [n, i]) {
                            let [
                                [o, a],
                                [l, s]
                            ] = e;
                            return [e$(t, o, a, n), e$(r, l, s, i)]
                        }(t._bounds, t.offset, w), t.delta = eT.sub(t.offset, d), this.computeMovement(), h && (!t.last || i > 32)) {
                        t.delta = eT.sub(t.offset, d);
                        let e = t.delta.map(Math.abs);
                        eT.addTo(t.distance, e), t.direction = t.delta.map(Math.sign), t._direction = t._delta.map(Math.sign), !t.first && i > 0 && (t.velocity = [e[0] / i, e[1] / i], t.timeDelta = i)
                    }
                }
                emit() {
                    let e = this.state,
                        t = this.shared,
                        r = this.config;
                    if (e._active || this.clean(), (e._blocked || !e.intentional) && !e._force && !r.triggerAllEvents) return;
                    let n = this.handler(ej(ej(ej({}, t), e), {}, {
                        [this.aliasKey]: e.values
                    }));
                    void 0 !== n && (e.memo = n)
                }
                clean() {
                    this.eventStore.clean(), this.timeoutStore.clean()
                }
            }
            class eY extends eK {
                constructor(...e) {
                    super(...e), eA(this, "aliasKey", "xy")
                }
                reset() {
                    super.reset(), this.state.axis = void 0
                }
                init() {
                    this.state.offset = [0, 0], this.state.lastOffset = [0, 0]
                }
                computeOffset() {
                    this.state.offset = eT.add(this.state.lastOffset, this.state.movement)
                }
                computeMovement() {
                    this.state.movement = eT.sub(this.state.offset, this.state.lastOffset)
                }
                axisIntent(e) {
                    let t = this.state,
                        r = this.config;
                    if (!t.axis && e) {
                        let n = "object" == typeof r.axisThreshold ? r.axisThreshold[eB(e)] : r.axisThreshold;
                        t.axis = function([e, t], r) {
                            let n = Math.abs(e),
                                i = Math.abs(t);
                            return n > i && n > r ? "x" : i > n && i > r ? "y" : void 0
                        }(t._movement, n)
                    }
                    t._blocked = (r.lockDirection || !!r.axis) && !t.axis || !!r.axis && r.axis !== t.axis
                }
                restrictToAxis(e) {
                    if (this.config.axis || this.config.lockDirection) switch (this.state.axis) {
                        case "x":
                            e[1] = 0;
                            break;
                        case "y":
                            e[0] = 0
                    }
                }
            }
            let eZ = e => e,
                eX = {
                    enabled: (e = !0) => e,
                    eventOptions: (e, t, r) => ej(ej({}, r.shared.eventOptions), e),
                    preventDefault: (e = !1) => e,
                    triggerAllEvents: (e = !1) => e,
                    rubberband(e = 0) {
                        switch (e) {
                            case !0:
                                return [.15, .15];
                            case !1:
                                return [0, 0];
                            default:
                                return eT.toVector(e)
                        }
                    },
                    from: e => "function" == typeof e ? e : null != e ? eT.toVector(e) : void 0,
                    transform(e, t, r) {
                        let n = e || r.shared.transform;
                        return this.hasCustomTransform = !!n, n || eZ
                    },
                    threshold: e => eT.toVector(e, 0)
                },
                eQ = 0,
                eJ = ej(ej({}, eX), {}, {
                    axis(e, t, {
                        axis: r
                    }) {
                        if (this.lockDirection = "lock" === r, !this.lockDirection) return r
                    },
                    axisThreshold: (e = eQ) => e,
                    bounds(e = {}) {
                        if ("function" == typeof e) return t => eJ.bounds(e(t));
                        if ("current" in e) return () => e.current;
                        if ("function" == typeof HTMLElement && e instanceof HTMLElement) return e;
                        let {
                            left: t = -1 / 0,
                            right: r = 1 / 0,
                            top: n = -1 / 0,
                            bottom: i = 1 / 0
                        } = e;
                        return [
                            [t, r],
                            [n, i]
                        ]
                    }
                }),
                e0 = {
                    ArrowRight: (e, t = 1) => [e * t, 0],
                    ArrowLeft: (e, t = 1) => [-1 * e * t, 0],
                    ArrowUp: (e, t = 1) => [0, -1 * e * t],
                    ArrowDown: (e, t = 1) => [0, e * t]
                };
            class e1 extends eY {
                constructor(...e) {
                    super(...e), eA(this, "ingKey", "dragging")
                }
                reset() {
                    super.reset();
                    let e = this.state;
                    e._pointerId = void 0, e._pointerActive = !1, e._keyboardActive = !1, e._preventScroll = !1, e._delayed = !1, e.swipe = [0, 0], e.tap = !1, e.canceled = !1, e.cancel = this.cancel.bind(this)
                }
                setup() {
                    let e = this.state;
                    if (e._bounds instanceof HTMLElement) {
                        let t = e._bounds.getBoundingClientRect(),
                            r = e.currentTarget.getBoundingClientRect(),
                            n = {
                                left: t.left - r.left + e.offset[0],
                                right: t.right - r.right + e.offset[0],
                                top: t.top - r.top + e.offset[1],
                                bottom: t.bottom - r.bottom + e.offset[1]
                            };
                        e._bounds = eJ.bounds(n)
                    }
                }
                cancel() {
                    let e = this.state;
                    e.canceled || (e.canceled = !0, e._active = !1, setTimeout(() => {
                        this.compute(), this.emit()
                    }, 0))
                }
                setActive() {
                    this.state._active = this.state._pointerActive || this.state._keyboardActive
                }
                clean() {
                    this.pointerClean(), this.state._pointerActive = !1, this.state._keyboardActive = !1, super.clean()
                }
                pointerDown(e) {
                    let t = this.config,
                        r = this.state;
                    if (null != e.buttons && (Array.isArray(t.pointerButtons) ? !t.pointerButtons.includes(e.buttons) : -1 !== t.pointerButtons && t.pointerButtons !== e.buttons)) return;
                    let n = this.ctrl.setEventIds(e);
                    t.pointerCapture && e.target.setPointerCapture(e.pointerId), n && n.size > 1 && r._pointerActive || (this.start(e), this.setupPointer(e), r._pointerId = eH(e), r._pointerActive = !0, this.computeValues(eW(e)), this.computeInitial(), t.preventScrollAxis && "mouse" !== eB(e) ? (r._active = !1, this.setupScrollPrevention(e)) : t.delay > 0 ? (this.setupDelayTrigger(e), t.triggerAllEvents && (this.compute(e), this.emit())) : this.startPointerDrag(e))
                }
                startPointerDrag(e) {
                    let t = this.state;
                    t._active = !0, t._preventScroll = !0, t._delayed = !1, this.compute(e), this.emit()
                }
                pointerMove(e) {
                    let t = this.state,
                        r = this.config;
                    if (!t._pointerActive) return;
                    let n = eH(e);
                    if (void 0 !== t._pointerId && n !== t._pointerId) return;
                    let i = eW(e);
                    if (document.pointerLockElement === e.target ? t._delta = [e.movementX, e.movementY] : (t._delta = eT.sub(i, t._values), this.computeValues(i)), eT.addTo(t._movement, t._delta), this.compute(e), t._delayed && t.intentional) {
                        this.timeoutStore.remove("dragDelay"), t.active = !1, this.startPointerDrag(e);
                        return
                    }
                    if (r.preventScrollAxis && !t._preventScroll) {
                        if (!t.axis) return;
                        if (t.axis === r.preventScrollAxis || "xy" === r.preventScrollAxis) {
                            t._active = !1, this.clean();
                            return
                        }
                        this.timeoutStore.remove("startPointerDrag"), this.startPointerDrag(e);
                        return
                    }
                    this.emit()
                }
                pointerUp(e) {
                    this.ctrl.setEventIds(e);
                    try {
                        this.config.pointerCapture && e.target.hasPointerCapture(e.pointerId) && e.target.releasePointerCapture(e.pointerId)
                    } catch (e) {}
                    let t = this.state,
                        r = this.config;
                    if (!t._active || !t._pointerActive) return;
                    let n = eH(e);
                    if (void 0 !== t._pointerId && n !== t._pointerId) return;
                    this.state._pointerActive = !1, this.setActive(), this.compute(e);
                    let [i, o] = t._distance;
                    if (t.tap = i <= r.tapsThreshold && o <= r.tapsThreshold, t.tap && r.filterTaps) t._force = !0;
                    else {
                        let [e, n] = t._delta, [i, o] = t._movement, [a, l] = r.swipe.velocity, [s, u] = r.swipe.distance, c = r.swipe.duration;
                        if (t.elapsedTime < c) {
                            let r = Math.abs(e / t.timeDelta),
                                c = Math.abs(n / t.timeDelta);
                            r > a && Math.abs(i) > s && (t.swipe[0] = Math.sign(e)), c > l && Math.abs(o) > u && (t.swipe[1] = Math.sign(n))
                        }
                    }
                    this.emit()
                }
                pointerClick(e) {
                    !this.state.tap && e.detail > 0 && (e.preventDefault(), e.stopPropagation())
                }
                setupPointer(e) {
                    let t = this.config,
                        r = t.device;
                    t.pointerLock && e.currentTarget.requestPointerLock(), t.pointerCapture || (this.eventStore.add(this.sharedConfig.window, r, "change", this.pointerMove.bind(this)), this.eventStore.add(this.sharedConfig.window, r, "end", this.pointerUp.bind(this)), this.eventStore.add(this.sharedConfig.window, r, "cancel", this.pointerUp.bind(this)))
                }
                pointerClean() {
                    this.config.pointerLock && document.pointerLockElement === this.state.currentTarget && document.exitPointerLock()
                }
                preventScroll(e) {
                    this.state._preventScroll && e.cancelable && e.preventDefault()
                }
                setupScrollPrevention(e) {
                    this.state._preventScroll = !1, "persist" in e && "function" == typeof e.persist && e.persist();
                    let t = this.eventStore.add(this.sharedConfig.window, "touch", "change", this.preventScroll.bind(this), {
                        passive: !1
                    });
                    this.eventStore.add(this.sharedConfig.window, "touch", "end", t), this.eventStore.add(this.sharedConfig.window, "touch", "cancel", t), this.timeoutStore.add("startPointerDrag", this.startPointerDrag.bind(this), this.config.preventScrollDelay, e)
                }
                setupDelayTrigger(e) {
                    this.state._delayed = !0, this.timeoutStore.add("dragDelay", () => {
                        this.state._step = [0, 0], this.startPointerDrag(e)
                    }, this.config.delay)
                }
                keyDown(e) {
                    let t = e0[e.key];
                    if (t) {
                        let r = this.state,
                            n = e.shiftKey ? 10 : e.altKey ? .1 : 1;
                        this.start(e), r._delta = t(this.config.keyboardDisplacement, n), r._keyboardActive = !0, eT.addTo(r._movement, r._delta), this.compute(e), this.emit()
                    }
                }
                keyUp(e) {
                    e.key in e0 && (this.state._keyboardActive = !1, this.setActive(), this.compute(e), this.emit())
                }
                bind(e) {
                    let t = this.config.device;
                    e(t, "start", this.pointerDown.bind(this)), this.config.pointerCapture && (e(t, "change", this.pointerMove.bind(this)), e(t, "end", this.pointerUp.bind(this)), e(t, "cancel", this.pointerUp.bind(this)), e("lostPointerCapture", "", this.pointerUp.bind(this))), this.config.keys && (e("key", "down", this.keyDown.bind(this)), e("key", "up", this.keyUp.bind(this))), this.config.filterTaps && e("click", "", this.pointerClick.bind(this), {
                        capture: !0,
                        passive: !1
                    })
                }
            }
            let e2 = "undefined" != typeof window && window.document && window.document.createElement;

            function e3() {
                return e2 && "ontouchstart" in window
            }
            let e5 = {
                    isBrowser: e2,
                    gesture: function() {
                        try {
                            return "constructor" in GestureEvent
                        } catch (e) {
                            return !1
                        }
                    }(),
                    touch: e3(),
                    touchscreen: e3() || e2 && window.navigator.maxTouchPoints > 1,
                    pointer: e2 && "onpointerdown" in window,
                    pointerLock: e2 && "exitPointerLock" in window.document
                },
                e4 = 10,
                e6 = {
                    mouse: 0,
                    touch: 0,
                    pen: 8
                },
                e8 = ej(ej({}, eJ), {}, {
                    device(e, t, {
                        pointer: {
                            touch: r = !1,
                            lock: n = !1,
                            mouse: i = !1
                        } = {}
                    }) {
                        return (this.pointerLock = n && e5.pointerLock, e5.touch && r) ? "touch" : this.pointerLock ? "mouse" : e5.pointer && !i ? "pointer" : e5.touch ? "touch" : "mouse"
                    },
                    preventScrollAxis(e, t, {
                        preventScroll: r
                    }) {
                        if (this.preventScrollDelay = "number" == typeof r ? r : r || void 0 === r && e ? 250 : void 0, e5.touchscreen && !1 !== r) return e || (void 0 !== r ? "y" : void 0)
                    },
                    pointerCapture(e, t, {
                        pointer: {
                            capture: r = !0,
                            buttons: n = 1,
                            keys: i = !0
                        } = {}
                    }) {
                        return this.pointerButtons = n, this.keys = i, !this.pointerLock && "pointer" === this.device && r
                    },
                    threshold(e, t, {
                        filterTaps: r = !1,
                        tapsThreshold: n = 3,
                        axis: i
                    }) {
                        let o = eT.toVector(e, r ? n : i ? 1 : 0);
                        return this.filterTaps = r, this.tapsThreshold = n, o
                    },
                    swipe({
                        velocity: e = .5,
                        distance: t = 50,
                        duration: r = 250
                    } = {}) {
                        return {
                            velocity: this.transform(eT.toVector(e)),
                            distance: this.transform(eT.toVector(t)),
                            duration: r
                        }
                    },
                    delay(e = 0) {
                        switch (e) {
                            case !0:
                                return 180;
                            case !1:
                                return 0;
                            default:
                                return e
                        }
                    },
                    axisThreshold: e => e ? ej(ej({}, e6), e) : e6,
                    keyboardDisplacement: (e = e4) => e
                });
            ej(ej({}, eX), {}, {
                device(e, t, {
                    shared: r,
                    pointer: {
                        touch: n = !1
                    } = {}
                }) {
                    if (r.target && !e5.touch && e5.gesture) return "gesture";
                    if (e5.touch && n) return "touch";
                    if (e5.touchscreen) {
                        if (e5.pointer) return "pointer";
                        if (e5.touch) return "touch"
                    }
                },
                bounds(e, t, {
                    scaleBounds: r = {},
                    angleBounds: n = {}
                }) {
                    let i = e => {
                            let t = eG(eV(r, e), {
                                min: -1 / 0,
                                max: 1 / 0
                            });
                            return [t.min, t.max]
                        },
                        o = e => {
                            let t = eG(eV(n, e), {
                                min: -1 / 0,
                                max: 1 / 0
                            });
                            return [t.min, t.max]
                        };
                    return "function" != typeof r && "function" != typeof n ? [i(), o()] : e => [i(e), o(e)]
                },
                threshold(e, t, r) {
                    return this.lockDirection = "lock" === r.axis, eT.toVector(e, this.lockDirection ? [.1, 3] : 0)
                },
                modifierKey: e => void 0 === e ? "ctrlKey" : e,
                pinchOnWheel: (e = !0) => e
            }), ej(ej({}, eJ), {}, {
                mouseOnly: (e = !0) => e
            }), ej(ej({}, eJ), {}, {
                mouseOnly: (e = !0) => e
            });
            let e7 = new Map,
                e9 = new Map,
                te = "drag",
                tt = e1,
                tr = e8,
                tn = {
                    target(e) {
                        if (e) return () => "current" in e ? e.current : e
                    },
                    enabled: (e = !0) => e,
                    window: (e = e5.isBrowser ? window : void 0) => e,
                    eventOptions: ({
                        passive: e = !0,
                        capture: t = !1
                    } = {}) => ({
                        passive: e,
                        capture: t
                    }),
                    transform: e => e
                },
                ti = ["target", "eventOptions", "window", "enabled", "transform"];

            function to(e = {}, t) {
                let r = {};
                for (let [n, i] of Object.entries(t)) switch (typeof i) {
                    case "function":
                        r[n] = i.call(r, e[n], n, e);
                        break;
                    case "object":
                        r[n] = to(e[n], i);
                        break;
                    case "boolean":
                        i && (r[n] = e[n])
                }
                return r
            }
            class ta {
                constructor(e, t) {
                    eA(this, "_listeners", new Set), this._ctrl = e, this._gestureKey = t
                }
                add(e, t, r, n, i) {
                    let o = this._listeners,
                        a = function(e, t = "") {
                            let r = eD[e];
                            return e + (r && r[t] || t)
                        }(t, r),
                        l = ej(ej({}, this._gestureKey ? this._ctrl.config[this._gestureKey].eventOptions : {}), i);
                    e.addEventListener(a, n, l);
                    let s = () => {
                        e.removeEventListener(a, n, l), o.delete(s)
                    };
                    return o.add(s), s
                }
                clean() {
                    this._listeners.forEach(e => e()), this._listeners.clear()
                }
            }
            class tl {
                constructor() {
                    eA(this, "_timeouts", new Map)
                }
                add(e, t, r = 140, ...n) {
                    this.remove(e), this._timeouts.set(e, window.setTimeout(t, r, ...n))
                }
                remove(e) {
                    let t = this._timeouts.get(e);
                    t && window.clearTimeout(t)
                }
                clean() {
                    this._timeouts.forEach(e => void window.clearTimeout(e)), this._timeouts.clear()
                }
            }
            class ts {
                constructor(e) {
                    eA(this, "gestures", new Set), eA(this, "_targetEventStore", new ta(this)), eA(this, "gestureEventStores", {}), eA(this, "gestureTimeoutStores", {}), eA(this, "handlers", {}), eA(this, "config", {}), eA(this, "pointerIds", new Set), eA(this, "touchIds", new Set), eA(this, "state", {
                        shared: {
                            shiftKey: !1,
                            metaKey: !1,
                            ctrlKey: !1,
                            altKey: !1
                        }
                    }), e.drag && tu(this, "drag"), e.wheel && tu(this, "wheel"), e.scroll && tu(this, "scroll"), e.move && tu(this, "move"), e.pinch && tu(this, "pinch"), e.hover && tu(this, "hover")
                }
                setEventIds(e) {
                    return eF(e) ? (this.touchIds = new Set(Array.from(e.touches).filter(t => {
                        var r, n;
                        return t.target === e.currentTarget || (null === (r = e.currentTarget) || void 0 === r || null === (n = r.contains) || void 0 === n ? void 0 : n.call(r, t.target))
                    }).map(e => e.identifier)), this.touchIds) : "pointerId" in e ? ("pointerup" === e.type || "pointercancel" === e.type ? this.pointerIds.delete(e.pointerId) : "pointerdown" === e.type && this.pointerIds.add(e.pointerId), this.pointerIds) : void 0
                }
                applyHandlers(e, t) {
                    this.handlers = e, this.nativeHandlers = t
                }
                applyConfig(e, t) {
                    this.config = function(e, t, r = {}) {
                        let {
                            target: n,
                            eventOptions: i,
                            window: o,
                            enabled: a,
                            transform: l
                        } = e, s = function(e, t) {
                            if (null == e) return {};
                            var r, n, i = function(e, t) {
                                if (null == e) return {};
                                var r, n, i = {},
                                    o = Object.keys(e);
                                for (n = 0; n < o.length; n++) r = o[n], t.indexOf(r) >= 0 || (i[r] = e[r]);
                                return i
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var o = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < o.length; n++) r = o[n], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (i[r] = e[r])
                            }
                            return i
                        }(e, ti);
                        if (r.shared = to({
                                target: n,
                                eventOptions: i,
                                window: o,
                                enabled: a,
                                transform: l
                            }, tn), t) {
                            let e = e9.get(t);
                            r[t] = to(ej({
                                shared: r.shared
                            }, s), e)
                        } else
                            for (let e in s) {
                                let t = e9.get(e);
                                t && (r[e] = to(ej({
                                    shared: r.shared
                                }, s[e]), t))
                            }
                        return r
                    }(e, t, this.config)
                }
                clean() {
                    for (let e of (this._targetEventStore.clean(), this.gestures)) this.gestureEventStores[e].clean(), this.gestureTimeoutStores[e].clean()
                }
                effect() {
                    return this.config.shared.target && this.bind(), () => this._targetEventStore.clean()
                }
                bind(...e) {
                    let t;
                    let r = this.config.shared,
                        n = {};
                    if (!r.target || (t = r.target())) {
                        if (r.enabled) {
                            for (let r of this.gestures) {
                                let i = this.config[r],
                                    o = tc(n, i.eventOptions, !!t);
                                i.enabled && new(e7.get(r))(this, e, r).bind(o)
                            }
                            let i = tc(n, r.eventOptions, !!t);
                            for (let t in this.nativeHandlers) i(t, "", r => this.nativeHandlers[t](ej(ej({}, this.state.shared), {}, {
                                event: r,
                                args: e
                            })), void 0, !0)
                        }
                        for (let e in n) n[e] = function(...e) {
                            return 0 === e.length ? eq : 1 === e.length ? e[0] : function() {
                                let t;
                                for (let r of e) t = r.apply(this, arguments) || t;
                                return t
                            }
                        }(...n[e]);
                        if (!t) return n;
                        for (let e in n) {
                            let {
                                device: r,
                                capture: i,
                                passive: o
                            } = function(e) {
                                let t = e.substring(2).toLowerCase(),
                                    r = !!~t.indexOf("passive");
                                r && (t = t.replace("passive", ""));
                                let n = eN.includes(t) ? "capturecapture" : "capture",
                                    i = !!~t.indexOf(n);
                                return i && (t = t.replace("capture", "")), {
                                    device: t,
                                    capture: i,
                                    passive: r
                                }
                            }(e);
                            this._targetEventStore.add(t, r, "", n[e], {
                                capture: i,
                                passive: o
                            })
                        }
                    }
                }
            }

            function tu(e, t) {
                e.gestures.add(t), e.gestureEventStores[t] = new ta(e, t), e.gestureTimeoutStores[t] = new tl
            }
            let tc = (e, t, r) => (n, i, o, a = {}, l = !1) => {
                var s, u;
                let c = null !== (s = a.capture) && void 0 !== s ? s : t.capture,
                    f = null !== (u = a.passive) && void 0 !== u ? u : t.passive,
                    d = l ? n : function(e, t = "", r = !1) {
                        let n = eD[e],
                            i = n && n[t] || t;
                        return "on" + eL(e) + eL(i) + (! function(e = !1, t) {
                            return e && !ez.includes(t)
                        }(r, i) ? "" : "Capture")
                    }(n, i, c);
                r && f && (d += "Passive"), e[d] = e[d] || [], e[d].push(o)
            };

            function tf(e, t, {
                checkForDefaultPrevented: r = !0
            } = {}) {
                return function(n) {
                    if (null == e || e(n), !1 === r || !n.defaultPrevented) return null == t ? void 0 : t(n)
                }
            }

            function td(e, t = []) {
                let r = [],
                    n = () => {
                        let t = r.map(e => (0, s.createContext)(e));
                        return function(r) {
                            let n = (null == r ? void 0 : r[e]) || t;
                            return (0, s.useMemo)(() => ({
                                [`__scope${e}`]: { ...r,
                                    [e]: n
                                }
                            }), [r, n])
                        }
                    };
                return n.scopeName = e, [function(t, n) {
                    let i = (0, s.createContext)(n),
                        o = r.length;

                    function a(t) {
                        let {
                            scope: r,
                            children: n,
                            ...a
                        } = t, l = (null == r ? void 0 : r[e][o]) || i, u = (0, s.useMemo)(() => a, Object.values(a));
                        return (0, s.createElement)(l.Provider, {
                            value: u
                        }, n)
                    }
                    return r = [...r, n], a.displayName = t + "Provider", [a, function(r, a) {
                        let l = (null == a ? void 0 : a[e][o]) || i,
                            u = (0, s.useContext)(l);
                        if (u) return u;
                        if (void 0 !== n) return n;
                        throw Error(`\`${r}\` must be used within \`${t}\``)
                    }]
                }, function(...e) {
                    let t = e[0];
                    if (1 === e.length) return t;
                    let r = () => {
                        let r = e.map(e => ({
                            useScope: e(),
                            scopeName: e.scopeName
                        }));
                        return function(e) {
                            let n = r.reduce((t, {
                                useScope: r,
                                scopeName: n
                            }) => {
                                let i = r(e)[`__scope${n}`];
                                return { ...t,
                                    ...i
                                }
                            }, {});
                            return (0, s.useMemo)(() => ({
                                [`__scope${t.scopeName}`]: n
                            }), [n])
                        }
                    };
                    return r.scopeName = t.scopeName, r
                }(n, ...t)]
            }

            function th(e) {
                let t = (0, s.useRef)(e);
                return (0, s.useEffect)(() => {
                    t.current = e
                }), (0, s.useMemo)(() => (...e) => {
                    var r;
                    return null === (r = t.current) || void 0 === r ? void 0 : r.call(t, ...e)
                }, [])
            }
            let tp = "dismissableLayer.update",
                tm = (0, s.createContext)({
                    layers: new Set,
                    layersWithOutsidePointerEventsDisabled: new Set,
                    branches: new Set
                }),
                tg = (0, s.forwardRef)((e, t) => {
                    var r;
                    let {
                        disableOutsidePointerEvents: i = !1,
                        onEscapeKeyDown: o,
                        onPointerDownOutside: a,
                        onFocusOutside: l,
                        onInteractOutside: u,
                        onDismiss: f,
                        ...h
                    } = e, p = (0, s.useContext)(tm), [m, g] = (0, s.useState)(null), b = null !== (r = null == m ? void 0 : m.ownerDocument) && void 0 !== r ? r : null == globalThis ? void 0 : globalThis.document, [, y] = (0, s.useState)({}), w = d(t, e => g(e)), E = Array.from(p.layers), [x] = [...p.layersWithOutsidePointerEventsDisabled].slice(-1), S = E.indexOf(x), k = m ? E.indexOf(m) : -1, _ = p.layersWithOutsidePointerEventsDisabled.size > 0, C = k >= S, O = function(e, t = null == globalThis ? void 0 : globalThis.document) {
                        let r = th(e),
                            n = (0, s.useRef)(!1),
                            i = (0, s.useRef)(() => {});
                        return (0, s.useEffect)(() => {
                            let e = e => {
                                    if (e.target && !n.current) {
                                        let n = {
                                            originalEvent: e
                                        };

                                        function o() {
                                            tb("dismissableLayer.pointerDownOutside", r, n, {
                                                discrete: !0
                                            })
                                        }
                                        "touch" === e.pointerType ? (t.removeEventListener("click", i.current), i.current = o, t.addEventListener("click", i.current, {
                                            once: !0
                                        })) : o()
                                    } else t.removeEventListener("click", i.current);
                                    n.current = !1
                                },
                                o = window.setTimeout(() => {
                                    t.addEventListener("pointerdown", e)
                                }, 0);
                            return () => {
                                window.clearTimeout(o), t.removeEventListener("pointerdown", e), t.removeEventListener("click", i.current)
                            }
                        }, [t, r]), {
                            onPointerDownCapture: () => n.current = !0
                        }
                    }(e => {
                        let t = e.target,
                            r = [...p.branches].some(e => e.contains(t));
                        !C || r || (null == a || a(e), null == u || u(e), e.defaultPrevented || null == f || f())
                    }, b), R = function(e, t = null == globalThis ? void 0 : globalThis.document) {
                        let r = th(e),
                            n = (0, s.useRef)(!1);
                        return (0, s.useEffect)(() => {
                            let e = e => {
                                e.target && !n.current && tb("dismissableLayer.focusOutside", r, {
                                    originalEvent: e
                                }, {
                                    discrete: !1
                                })
                            };
                            return t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e)
                        }, [t, r]), {
                            onFocusCapture: () => n.current = !0,
                            onBlurCapture: () => n.current = !1
                        }
                    }(e => {
                        let t = e.target;
                        [...p.branches].some(e => e.contains(t)) || (null == l || l(e), null == u || u(e), e.defaultPrevented || null == f || f())
                    }, b);
                    return ! function(e, t = null == globalThis ? void 0 : globalThis.document) {
                        let r = th(e);
                        (0, s.useEffect)(() => {
                            let e = e => {
                                "Escape" === e.key && r(e)
                            };
                            return t.addEventListener("keydown", e), () => t.removeEventListener("keydown", e)
                        }, [r, t])
                    }(e => {
                        k !== p.layers.size - 1 || (null == o || o(e), !e.defaultPrevented && f && (e.preventDefault(), f()))
                    }, b), (0, s.useEffect)(() => {
                        if (m) return i && (0 === p.layersWithOutsidePointerEventsDisabled.size && (n = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), p.layersWithOutsidePointerEventsDisabled.add(m)), p.layers.add(m), tv(), () => {
                            i && 1 === p.layersWithOutsidePointerEventsDisabled.size && (b.body.style.pointerEvents = n)
                        }
                    }, [m, b, i, p]), (0, s.useEffect)(() => () => {
                        m && (p.layers.delete(m), p.layersWithOutsidePointerEventsDisabled.delete(m), tv())
                    }, [m, p]), (0, s.useEffect)(() => {
                        let e = () => y({});
                        return document.addEventListener(tp, e), () => document.removeEventListener(tp, e)
                    }, []), (0, s.createElement)(v.div, (0, c.Z)({}, h, {
                        ref: w,
                        style: {
                            pointerEvents: _ ? C ? "auto" : "none" : void 0,
                            ...e.style
                        },
                        onFocusCapture: tf(e.onFocusCapture, R.onFocusCapture),
                        onBlurCapture: tf(e.onBlurCapture, R.onBlurCapture),
                        onPointerDownCapture: tf(e.onPointerDownCapture, O.onPointerDownCapture)
                    }))
                });

            function tv() {
                let e = new CustomEvent(tp);
                document.dispatchEvent(e)
            }

            function tb(e, t, r, {
                discrete: n
            }) {
                let i = r.originalEvent.target,
                    o = new CustomEvent(e, {
                        bubbles: !1,
                        cancelable: !0,
                        detail: r
                    });
                (t && i.addEventListener(e, t, {
                    once: !0
                }), n) ? i && (0, l.flushSync)(() => i.dispatchEvent(o)): i.dispatchEvent(o)
            }
            let ty = (null == globalThis ? void 0 : globalThis.document) ? s.useLayoutEffect : () => {},
                tw = u["useId".toString()] || (() => void 0),
                tE = 0,
                tx = ["top", "right", "bottom", "left"],
                tS = Math.min,
                tk = Math.max,
                t_ = Math.round,
                tC = Math.floor,
                tO = e => ({
                    x: e,
                    y: e
                }),
                tR = {
                    left: "right",
                    right: "left",
                    bottom: "top",
                    top: "bottom"
                },
                tP = {
                    start: "end",
                    end: "start"
                };

            function tT(e, t) {
                return "function" == typeof e ? e(t) : e
            }

            function tM(e) {
                return e.split("-")[0]
            }

            function t$(e) {
                return e.split("-")[1]
            }

            function tA(e) {
                return "x" === e ? "y" : "x"
            }

            function tI(e) {
                return "y" === e ? "height" : "width"
            }

            function tj(e) {
                return ["top", "bottom"].includes(tM(e)) ? "y" : "x"
            }

            function tD(e) {
                return e.replace(/start|end/g, e => tP[e])
            }

            function tL(e) {
                return e.replace(/left|right|bottom|top/g, e => tR[e])
            }

            function tz(e) {
                return "number" != typeof e ? {
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                    ...e
                } : {
                    top: e,
                    right: e,
                    bottom: e,
                    left: e
                }
            }

            function tN(e) {
                return { ...e,
                    top: e.y,
                    left: e.x,
                    right: e.x + e.width,
                    bottom: e.y + e.height
                }
            }

            function tF(e, t, r) {
                let n, {
                        reference: i,
                        floating: o
                    } = e,
                    a = tj(t),
                    l = tA(tj(t)),
                    s = tI(l),
                    u = tM(t),
                    c = "y" === a,
                    f = i.x + i.width / 2 - o.width / 2,
                    d = i.y + i.height / 2 - o.height / 2,
                    h = i[s] / 2 - o[s] / 2;
                switch (u) {
                    case "top":
                        n = {
                            x: f,
                            y: i.y - o.height
                        };
                        break;
                    case "bottom":
                        n = {
                            x: f,
                            y: i.y + i.height
                        };
                        break;
                    case "right":
                        n = {
                            x: i.x + i.width,
                            y: d
                        };
                        break;
                    case "left":
                        n = {
                            x: i.x - o.width,
                            y: d
                        };
                        break;
                    default:
                        n = {
                            x: i.x,
                            y: i.y
                        }
                }
                switch (t$(t)) {
                    case "start":
                        n[l] -= h * (r && c ? -1 : 1);
                        break;
                    case "end":
                        n[l] += h * (r && c ? -1 : 1)
                }
                return n
            }
            let tB = async (e, t, r) => {
                let {
                    placement: n = "bottom",
                    strategy: i = "absolute",
                    middleware: o = [],
                    platform: a
                } = r, l = o.filter(Boolean), s = await (null == a.isRTL ? void 0 : a.isRTL(t)), u = await a.getElementRects({
                    reference: e,
                    floating: t,
                    strategy: i
                }), {
                    x: c,
                    y: f
                } = tF(u, n, s), d = n, h = {}, p = 0;
                for (let r = 0; r < l.length; r++) {
                    let {
                        name: o,
                        fn: m
                    } = l[r], {
                        x: g,
                        y: v,
                        data: b,
                        reset: y
                    } = await m({
                        x: c,
                        y: f,
                        initialPlacement: n,
                        placement: d,
                        strategy: i,
                        middlewareData: h,
                        rects: u,
                        platform: a,
                        elements: {
                            reference: e,
                            floating: t
                        }
                    });
                    c = null != g ? g : c, f = null != v ? v : f, h = { ...h,
                        [o]: { ...h[o],
                            ...b
                        }
                    }, y && p <= 50 && (p++, "object" == typeof y && (y.placement && (d = y.placement), y.rects && (u = !0 === y.rects ? await a.getElementRects({
                        reference: e,
                        floating: t,
                        strategy: i
                    }) : y.rects), {
                        x: c,
                        y: f
                    } = tF(u, d, s)), r = -1)
                }
                return {
                    x: c,
                    y: f,
                    placement: d,
                    strategy: i,
                    middlewareData: h
                }
            };
            async function tU(e, t) {
                var r;
                void 0 === t && (t = {});
                let {
                    x: n,
                    y: i,
                    platform: o,
                    rects: a,
                    elements: l,
                    strategy: s
                } = e, {
                    boundary: u = "clippingAncestors",
                    rootBoundary: c = "viewport",
                    elementContext: f = "floating",
                    altBoundary: d = !1,
                    padding: h = 0
                } = tT(t, e), p = tz(h), m = l[d ? "floating" === f ? "reference" : "floating" : f], g = tN(await o.getClippingRect({
                    element: null == (r = await (null == o.isElement ? void 0 : o.isElement(m))) || r ? m : m.contextElement || await (null == o.getDocumentElement ? void 0 : o.getDocumentElement(l.floating)),
                    boundary: u,
                    rootBoundary: c,
                    strategy: s
                })), v = "floating" === f ? { ...a.floating,
                    x: n,
                    y: i
                } : a.reference, b = await (null == o.getOffsetParent ? void 0 : o.getOffsetParent(l.floating)), y = await (null == o.isElement ? void 0 : o.isElement(b)) && await (null == o.getScale ? void 0 : o.getScale(b)) || {
                    x: 1,
                    y: 1
                }, w = tN(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
                    elements: l,
                    rect: v,
                    offsetParent: b,
                    strategy: s
                }) : v);
                return {
                    top: (g.top - w.top + p.top) / y.y,
                    bottom: (w.bottom - g.bottom + p.bottom) / y.y,
                    left: (g.left - w.left + p.left) / y.x,
                    right: (w.right - g.right + p.right) / y.x
                }
            }

            function tH(e, t) {
                return {
                    top: e.top - t.height,
                    right: e.right - t.width,
                    bottom: e.bottom - t.height,
                    left: e.left - t.width
                }
            }

            function tW(e) {
                return tx.some(t => e[t] >= 0)
            }
            async function tV(e, t) {
                let {
                    placement: r,
                    platform: n,
                    elements: i
                } = e, o = await (null == n.isRTL ? void 0 : n.isRTL(i.floating)), a = tM(r), l = t$(r), s = "y" === tj(r), u = ["left", "top"].includes(a) ? -1 : 1, c = o && s ? -1 : 1, f = tT(t, e), {
                    mainAxis: d,
                    crossAxis: h,
                    alignmentAxis: p
                } = "number" == typeof f ? {
                    mainAxis: f,
                    crossAxis: 0,
                    alignmentAxis: null
                } : {
                    mainAxis: 0,
                    crossAxis: 0,
                    alignmentAxis: null,
                    ...f
                };
                return l && "number" == typeof p && (h = "end" === l ? -1 * p : p), s ? {
                    x: h * c,
                    y: d * u
                } : {
                    x: d * u,
                    y: h * c
                }
            }

            function tq(e) {
                return tY(e) ? (e.nodeName || "").toLowerCase() : "#document"
            }

            function tG(e) {
                var t;
                return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window
            }

            function tK(e) {
                var t;
                return null == (t = (tY(e) ? e.ownerDocument : e.document) || window.document) ? void 0 : t.documentElement
            }

            function tY(e) {
                return e instanceof Node || e instanceof tG(e).Node
            }

            function tZ(e) {
                return e instanceof Element || e instanceof tG(e).Element
            }

            function tX(e) {
                return e instanceof HTMLElement || e instanceof tG(e).HTMLElement
            }

            function tQ(e) {
                return "undefined" != typeof ShadowRoot && (e instanceof ShadowRoot || e instanceof tG(e).ShadowRoot)
            }

            function tJ(e) {
                let {
                    overflow: t,
                    overflowX: r,
                    overflowY: n,
                    display: i
                } = t3(e);
                return /auto|scroll|overlay|hidden|clip/.test(t + n + r) && !["inline", "contents"].includes(i)
            }

            function t0(e) {
                let t = t1(),
                    r = t3(e);
                return "none" !== r.transform || "none" !== r.perspective || !!r.containerType && "normal" !== r.containerType || !t && !!r.backdropFilter && "none" !== r.backdropFilter || !t && !!r.filter && "none" !== r.filter || ["transform", "perspective", "filter"].some(e => (r.willChange || "").includes(e)) || ["paint", "layout", "strict", "content"].some(e => (r.contain || "").includes(e))
            }

            function t1() {
                return "undefined" != typeof CSS && !!CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")
            }

            function t2(e) {
                return ["html", "body", "#document"].includes(tq(e))
            }

            function t3(e) {
                return tG(e).getComputedStyle(e)
            }

            function t5(e) {
                return tZ(e) ? {
                    scrollLeft: e.scrollLeft,
                    scrollTop: e.scrollTop
                } : {
                    scrollLeft: e.pageXOffset,
                    scrollTop: e.pageYOffset
                }
            }

            function t4(e) {
                if ("html" === tq(e)) return e;
                let t = e.assignedSlot || e.parentNode || tQ(e) && e.host || tK(e);
                return tQ(t) ? t.host : t
            }

            function t6(e, t, r) {
                var n;
                void 0 === t && (t = []), void 0 === r && (r = !0);
                let i = function e(t) {
                        let r = t4(t);
                        return t2(r) ? t.ownerDocument ? t.ownerDocument.body : t.body : tX(r) && tJ(r) ? r : e(r)
                    }(e),
                    o = i === (null == (n = e.ownerDocument) ? void 0 : n.body),
                    a = tG(i);
                return o ? t.concat(a, a.visualViewport || [], tJ(i) ? i : [], a.frameElement && r ? t6(a.frameElement) : []) : t.concat(i, t6(i, [], r))
            }

            function t8(e) {
                let t = t3(e),
                    r = parseFloat(t.width) || 0,
                    n = parseFloat(t.height) || 0,
                    i = tX(e),
                    o = i ? e.offsetWidth : r,
                    a = i ? e.offsetHeight : n,
                    l = t_(r) !== o || t_(n) !== a;
                return l && (r = o, n = a), {
                    width: r,
                    height: n,
                    $: l
                }
            }

            function t7(e) {
                return tZ(e) ? e : e.contextElement
            }

            function t9(e) {
                let t = t7(e);
                if (!tX(t)) return tO(1);
                let r = t.getBoundingClientRect(),
                    {
                        width: n,
                        height: i,
                        $: o
                    } = t8(t),
                    a = (o ? t_(r.width) : r.width) / n,
                    l = (o ? t_(r.height) : r.height) / i;
                return a && Number.isFinite(a) || (a = 1), l && Number.isFinite(l) || (l = 1), {
                    x: a,
                    y: l
                }
            }
            let re = tO(0);

            function rt(e) {
                let t = tG(e);
                return t1() && t.visualViewport ? {
                    x: t.visualViewport.offsetLeft,
                    y: t.visualViewport.offsetTop
                } : re
            }

            function rr(e, t, r, n) {
                var i;
                void 0 === t && (t = !1), void 0 === r && (r = !1);
                let o = e.getBoundingClientRect(),
                    a = t7(e),
                    l = tO(1);
                t && (n ? tZ(n) && (l = t9(n)) : l = t9(e));
                let s = (void 0 === (i = r) && (i = !1), n && (!i || n === tG(a)) && i) ? rt(a) : tO(0),
                    u = (o.left + s.x) / l.x,
                    c = (o.top + s.y) / l.y,
                    f = o.width / l.x,
                    d = o.height / l.y;
                if (a) {
                    let e = tG(a),
                        t = n && tZ(n) ? tG(n) : n,
                        r = e,
                        i = r.frameElement;
                    for (; i && n && t !== r;) {
                        let e = t9(i),
                            t = i.getBoundingClientRect(),
                            n = t3(i),
                            o = t.left + (i.clientLeft + parseFloat(n.paddingLeft)) * e.x,
                            a = t.top + (i.clientTop + parseFloat(n.paddingTop)) * e.y;
                        u *= e.x, c *= e.y, f *= e.x, d *= e.y, u += o, c += a, i = (r = tG(i)).frameElement
                    }
                }
                return tN({
                    width: f,
                    height: d,
                    x: u,
                    y: c
                })
            }
            let rn = [":popover-open", ":modal"];

            function ri(e) {
                return rn.some(t => {
                    try {
                        return e.matches(t)
                    } catch (e) {
                        return !1
                    }
                })
            }

            function ro(e) {
                return rr(tK(e)).left + t5(e).scrollLeft
            }

            function ra(e, t, r) {
                let n;
                if ("viewport" === t) n = function(e, t) {
                    let r = tG(e),
                        n = tK(e),
                        i = r.visualViewport,
                        o = n.clientWidth,
                        a = n.clientHeight,
                        l = 0,
                        s = 0;
                    if (i) {
                        o = i.width, a = i.height;
                        let e = t1();
                        (!e || e && "fixed" === t) && (l = i.offsetLeft, s = i.offsetTop)
                    }
                    return {
                        width: o,
                        height: a,
                        x: l,
                        y: s
                    }
                }(e, r);
                else if ("document" === t) n = function(e) {
                    let t = tK(e),
                        r = t5(e),
                        n = e.ownerDocument.body,
                        i = tk(t.scrollWidth, t.clientWidth, n.scrollWidth, n.clientWidth),
                        o = tk(t.scrollHeight, t.clientHeight, n.scrollHeight, n.clientHeight),
                        a = -r.scrollLeft + ro(e),
                        l = -r.scrollTop;
                    return "rtl" === t3(n).direction && (a += tk(t.clientWidth, n.clientWidth) - i), {
                        width: i,
                        height: o,
                        x: a,
                        y: l
                    }
                }(tK(e));
                else if (tZ(t)) n = function(e, t) {
                    let r = rr(e, !0, "fixed" === t),
                        n = r.top + e.clientTop,
                        i = r.left + e.clientLeft,
                        o = tX(e) ? t9(e) : tO(1),
                        a = e.clientWidth * o.x;
                    return {
                        width: a,
                        height: e.clientHeight * o.y,
                        x: i * o.x,
                        y: n * o.y
                    }
                }(t, r);
                else {
                    let r = rt(e);
                    n = { ...t,
                        x: t.x - r.x,
                        y: t.y - r.y
                    }
                }
                return tN(n)
            }

            function rl(e, t) {
                return tX(e) && "fixed" !== t3(e).position ? t ? t(e) : e.offsetParent : null
            }

            function rs(e, t) {
                let r = tG(e);
                if (!tX(e) || ri(e)) return r;
                let n = rl(e, t);
                for (; n && ["table", "td", "th"].includes(tq(n)) && "static" === t3(n).position;) n = rl(n, t);
                return n && ("html" === tq(n) || "body" === tq(n) && "static" === t3(n).position && !t0(n)) ? r : n || function(e) {
                    let t = t4(e);
                    for (; tX(t) && !t2(t);) {
                        if (t0(t)) return t;
                        t = t4(t)
                    }
                    return null
                }(e) || r
            }
            let ru = async function(e) {
                    let t = this.getOffsetParent || rs,
                        r = this.getDimensions;
                    return {
                        reference: function(e, t, r) {
                            let n = tX(t),
                                i = tK(t),
                                o = "fixed" === r,
                                a = rr(e, !0, o, t),
                                l = {
                                    scrollLeft: 0,
                                    scrollTop: 0
                                },
                                s = tO(0);
                            if (n || !n && !o) {
                                if (("body" !== tq(t) || tJ(i)) && (l = t5(t)), n) {
                                    let e = rr(t, !0, o, t);
                                    s.x = e.x + t.clientLeft, s.y = e.y + t.clientTop
                                } else i && (s.x = ro(i))
                            }
                            return {
                                x: a.left + l.scrollLeft - s.x,
                                y: a.top + l.scrollTop - s.y,
                                width: a.width,
                                height: a.height
                            }
                        }(e.reference, await t(e.floating), e.strategy),
                        floating: {
                            x: 0,
                            y: 0,
                            ...await r(e.floating)
                        }
                    }
                },
                rc = {
                    convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
                        let {
                            elements: t,
                            rect: r,
                            offsetParent: n,
                            strategy: i
                        } = e, o = "fixed" === i, a = tK(n), l = !!t && ri(t.floating);
                        if (n === a || l && o) return r;
                        let s = {
                                scrollLeft: 0,
                                scrollTop: 0
                            },
                            u = tO(1),
                            c = tO(0),
                            f = tX(n);
                        if ((f || !f && !o) && (("body" !== tq(n) || tJ(a)) && (s = t5(n)), tX(n))) {
                            let e = rr(n);
                            u = t9(n), c.x = e.x + n.clientLeft, c.y = e.y + n.clientTop
                        }
                        return {
                            width: r.width * u.x,
                            height: r.height * u.y,
                            x: r.x * u.x - s.scrollLeft * u.x + c.x,
                            y: r.y * u.y - s.scrollTop * u.y + c.y
                        }
                    },
                    getDocumentElement: tK,
                    getClippingRect: function(e) {
                        let {
                            element: t,
                            boundary: r,
                            rootBoundary: n,
                            strategy: i
                        } = e, o = [..."clippingAncestors" === r ? function(e, t) {
                            let r = t.get(e);
                            if (r) return r;
                            let n = t6(e, [], !1).filter(e => tZ(e) && "body" !== tq(e)),
                                i = null,
                                o = "fixed" === t3(e).position,
                                a = o ? t4(e) : e;
                            for (; tZ(a) && !t2(a);) {
                                let t = t3(a),
                                    r = t0(a);
                                r || "fixed" !== t.position || (i = null), (o ? !r && !i : !r && "static" === t.position && !!i && ["absolute", "fixed"].includes(i.position) || tJ(a) && !r && function e(t, r) {
                                    let n = t4(t);
                                    return !(n === r || !tZ(n) || t2(n)) && ("fixed" === t3(n).position || e(n, r))
                                }(e, a)) ? n = n.filter(e => e !== a) : i = t, a = t4(a)
                            }
                            return t.set(e, n), n
                        }(t, this._c) : [].concat(r), n], a = o[0], l = o.reduce((e, r) => {
                            let n = ra(t, r, i);
                            return e.top = tk(n.top, e.top), e.right = tS(n.right, e.right), e.bottom = tS(n.bottom, e.bottom), e.left = tk(n.left, e.left), e
                        }, ra(t, a, i));
                        return {
                            width: l.right - l.left,
                            height: l.bottom - l.top,
                            x: l.left,
                            y: l.top
                        }
                    },
                    getOffsetParent: rs,
                    getElementRects: ru,
                    getClientRects: function(e) {
                        return Array.from(e.getClientRects())
                    },
                    getDimensions: function(e) {
                        let {
                            width: t,
                            height: r
                        } = t8(e);
                        return {
                            width: t,
                            height: r
                        }
                    },
                    getScale: t9,
                    isElement: tZ,
                    isRTL: function(e) {
                        return "rtl" === t3(e).direction
                    }
                },
                rf = e => ({
                    name: "arrow",
                    options: e,
                    async fn(t) {
                        let {
                            x: r,
                            y: n,
                            placement: i,
                            rects: o,
                            platform: a,
                            elements: l,
                            middlewareData: s
                        } = t, {
                            element: u,
                            padding: c = 0
                        } = tT(e, t) || {};
                        if (null == u) return {};
                        let f = tz(c),
                            d = {
                                x: r,
                                y: n
                            },
                            h = tA(tj(i)),
                            p = tI(h),
                            m = await a.getDimensions(u),
                            g = "y" === h,
                            v = g ? "clientHeight" : "clientWidth",
                            b = o.reference[p] + o.reference[h] - d[h] - o.floating[p],
                            y = d[h] - o.reference[h],
                            w = await (null == a.getOffsetParent ? void 0 : a.getOffsetParent(u)),
                            E = w ? w[v] : 0;
                        E && await (null == a.isElement ? void 0 : a.isElement(w)) || (E = l.floating[v] || o.floating[p]);
                        let x = E / 2 - m[p] / 2 - 1,
                            S = tS(f[g ? "top" : "left"], x),
                            k = tS(f[g ? "bottom" : "right"], x),
                            _ = E - m[p] - k,
                            C = E / 2 - m[p] / 2 + (b / 2 - y / 2),
                            O = tk(S, tS(C, _)),
                            R = !s.arrow && null != t$(i) && C !== O && o.reference[p] / 2 - (C < S ? S : k) - m[p] / 2 < 0,
                            P = R ? C < S ? C - S : C - _ : 0;
                        return {
                            [h]: d[h] + P,
                            data: {
                                [h]: O,
                                centerOffset: C - O - P,
                                ...R && {
                                    alignmentOffset: P
                                }
                            },
                            reset: R
                        }
                    }
                }),
                rd = (e, t, r) => {
                    let n = new Map,
                        i = {
                            platform: rc,
                            ...r
                        },
                        o = { ...i.platform,
                            _c: n
                        };
                    return tB(e, t, { ...i,
                        platform: o
                    })
                },
                rh = e => ({
                    name: "arrow",
                    options: e,
                    fn(t) {
                        let {
                            element: r,
                            padding: n
                        } = "function" == typeof e ? e(t) : e;
                        return r && ({}).hasOwnProperty.call(r, "current") ? null != r.current ? rf({
                            element: r.current,
                            padding: n
                        }).fn(t) : {} : r ? rf({
                            element: r,
                            padding: n
                        }).fn(t) : {}
                    }
                });
            var rp = "undefined" != typeof document ? s.useLayoutEffect : s.useEffect;

            function rm(e, t) {
                let r, n, i;
                if (e === t) return !0;
                if (typeof e != typeof t) return !1;
                if ("function" == typeof e && e.toString() === t.toString()) return !0;
                if (e && t && "object" == typeof e) {
                    if (Array.isArray(e)) {
                        if ((r = e.length) !== t.length) return !1;
                        for (n = r; 0 != n--;)
                            if (!rm(e[n], t[n])) return !1;
                        return !0
                    }
                    if ((r = (i = Object.keys(e)).length) !== Object.keys(t).length) return !1;
                    for (n = r; 0 != n--;)
                        if (!({}).hasOwnProperty.call(t, i[n])) return !1;
                    for (n = r; 0 != n--;) {
                        let r = i[n];
                        if (("_owner" !== r || !e.$$typeof) && !rm(e[r], t[r])) return !1
                    }
                    return !0
                }
                return e != e && t != t
            }

            function rg(e) {
                return "undefined" == typeof window ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
            }

            function rv(e, t) {
                let r = rg(e);
                return Math.round(t * r) / r
            }

            function rb(e) {
                let t = s.useRef(e);
                return rp(() => {
                    t.current = e
                }), t
            }
            let ry = (0, s.forwardRef)((e, t) => {
                    let {
                        children: r,
                        width: n = 10,
                        height: i = 5,
                        ...o
                    } = e;
                    return (0, s.createElement)(v.svg, (0, c.Z)({}, o, {
                        ref: t,
                        width: n,
                        height: i,
                        viewBox: "0 0 30 10",
                        preserveAspectRatio: "none"
                    }), e.asChild ? r : (0, s.createElement)("polygon", {
                        points: "0,0 30,0 15,10"
                    }))
                }),
                rw = "Popper",
                [rE, rx] = td(rw),
                [rS, rk] = rE(rw),
                r_ = (0, s.forwardRef)((e, t) => {
                    let {
                        __scopePopper: r,
                        virtualRef: n,
                        ...i
                    } = e, o = rk("PopperAnchor", r), a = (0, s.useRef)(null), l = d(t, a);
                    return (0, s.useEffect)(() => {
                        o.onAnchorChange((null == n ? void 0 : n.current) || a.current)
                    }), n ? null : (0, s.createElement)(v.div, (0, c.Z)({}, i, {
                        ref: l
                    }))
                }),
                rC = "PopperContent",
                [rO, rR] = rE(rC),
                rP = (0, s.forwardRef)((e, t) => {
                    var r, n, i, o, a, u, f, h, p, m, g, b, y, w;
                    let {
                        __scopePopper: E,
                        side: x = "bottom",
                        sideOffset: S = 0,
                        align: k = "center",
                        alignOffset: _ = 0,
                        arrowPadding: C = 0,
                        avoidCollisions: O = !0,
                        collisionBoundary: R = [],
                        collisionPadding: P = 0,
                        sticky: T = "partial",
                        hideWhenDetached: M = !1,
                        updatePositionStrategy: $ = "optimized",
                        onPlaced: A,
                        ...I
                    } = e, j = rk(rC, E), [D, L] = (0, s.useState)(null), z = d(t, e => L(e)), [N, F] = (0, s.useState)(null), B = function(e) {
                        let [t, r] = (0, s.useState)(void 0);
                        return ty(() => {
                            if (e) {
                                r({
                                    width: e.offsetWidth,
                                    height: e.offsetHeight
                                });
                                let t = new ResizeObserver(t => {
                                    let n, i;
                                    if (!Array.isArray(t) || !t.length) return;
                                    let o = t[0];
                                    if ("borderBoxSize" in o) {
                                        let e = o.borderBoxSize,
                                            t = Array.isArray(e) ? e[0] : e;
                                        n = t.inlineSize, i = t.blockSize
                                    } else n = e.offsetWidth, i = e.offsetHeight;
                                    r({
                                        width: n,
                                        height: i
                                    })
                                });
                                return t.observe(e, {
                                    box: "border-box"
                                }), () => t.unobserve(e)
                            }
                            r(void 0)
                        }, [e]), t
                    }(N), U = null !== (r = null == B ? void 0 : B.width) && void 0 !== r ? r : 0, H = null !== (n = null == B ? void 0 : B.height) && void 0 !== n ? n : 0, W = "number" == typeof P ? P : {
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        ...P
                    }, V = Array.isArray(R) ? R : [R], q = V.length > 0, G = {
                        padding: W,
                        boundary: V.filter(r$),
                        altBoundary: q
                    }, {
                        refs: K,
                        floatingStyles: Y,
                        placement: Z,
                        isPositioned: X,
                        middlewareData: Q
                    } = function(e) {
                        void 0 === e && (e = {});
                        let {
                            placement: t = "bottom",
                            strategy: r = "absolute",
                            middleware: n = [],
                            platform: i,
                            elements: {
                                reference: o,
                                floating: a
                            } = {},
                            transform: u = !0,
                            whileElementsMounted: c,
                            open: f
                        } = e, [d, h] = s.useState({
                            x: 0,
                            y: 0,
                            strategy: r,
                            placement: t,
                            middlewareData: {},
                            isPositioned: !1
                        }), [p, m] = s.useState(n);
                        rm(p, n) || m(n);
                        let [g, v] = s.useState(null), [b, y] = s.useState(null), w = s.useCallback(e => {
                            e !== k.current && (k.current = e, v(e))
                        }, []), E = s.useCallback(e => {
                            e !== _.current && (_.current = e, y(e))
                        }, []), x = o || g, S = a || b, k = s.useRef(null), _ = s.useRef(null), C = s.useRef(d), O = null != c, R = rb(c), P = rb(i), T = s.useCallback(() => {
                            if (!k.current || !_.current) return;
                            let e = {
                                placement: t,
                                strategy: r,
                                middleware: p
                            };
                            P.current && (e.platform = P.current), rd(k.current, _.current, e).then(e => {
                                let t = { ...e,
                                    isPositioned: !0
                                };
                                M.current && !rm(C.current, t) && (C.current = t, l.flushSync(() => {
                                    h(t)
                                }))
                            })
                        }, [p, t, r, P]);
                        rp(() => {
                            !1 === f && C.current.isPositioned && (C.current.isPositioned = !1, h(e => ({ ...e,
                                isPositioned: !1
                            })))
                        }, [f]);
                        let M = s.useRef(!1);
                        rp(() => (M.current = !0, () => {
                            M.current = !1
                        }), []), rp(() => {
                            if (x && (k.current = x), S && (_.current = S), x && S) {
                                if (R.current) return R.current(x, S, T);
                                T()
                            }
                        }, [x, S, T, R, O]);
                        let $ = s.useMemo(() => ({
                                reference: k,
                                floating: _,
                                setReference: w,
                                setFloating: E
                            }), [w, E]),
                            A = s.useMemo(() => ({
                                reference: x,
                                floating: S
                            }), [x, S]),
                            I = s.useMemo(() => {
                                let e = {
                                    position: r,
                                    left: 0,
                                    top: 0
                                };
                                if (!A.floating) return e;
                                let t = rv(A.floating, d.x),
                                    n = rv(A.floating, d.y);
                                return u ? { ...e,
                                    transform: "translate(" + t + "px, " + n + "px)",
                                    ...rg(A.floating) >= 1.5 && {
                                        willChange: "transform"
                                    }
                                } : {
                                    position: r,
                                    left: t,
                                    top: n
                                }
                            }, [r, u, A.floating, d.x, d.y]);
                        return s.useMemo(() => ({ ...d,
                            update: T,
                            refs: $,
                            elements: A,
                            floatingStyles: I
                        }), [d, T, $, A, I])
                    }({
                        strategy: "fixed",
                        placement: x + ("center" !== k ? "-" + k : ""),
                        whileElementsMounted: (...e) => (function(e, t, r, n) {
                            let i;
                            void 0 === n && (n = {});
                            let {
                                ancestorScroll: o = !0,
                                ancestorResize: a = !0,
                                elementResize: l = "function" == typeof ResizeObserver,
                                layoutShift: s = "function" == typeof IntersectionObserver,
                                animationFrame: u = !1
                            } = n, c = t7(e), f = o || a ? [...c ? t6(c) : [], ...t6(t)] : [];
                            f.forEach(e => {
                                o && e.addEventListener("scroll", r, {
                                    passive: !0
                                }), a && e.addEventListener("resize", r)
                            });
                            let d = c && s ? function(e, t) {
                                    let r, n = null,
                                        i = tK(e);

                                    function o() {
                                        var e;
                                        clearTimeout(r), null == (e = n) || e.disconnect(), n = null
                                    }
                                    return ! function a(l, s) {
                                        void 0 === l && (l = !1), void 0 === s && (s = 1), o();
                                        let {
                                            left: u,
                                            top: c,
                                            width: f,
                                            height: d
                                        } = e.getBoundingClientRect();
                                        if (l || t(), !f || !d) return;
                                        let h = tC(c),
                                            p = tC(i.clientWidth - (u + f)),
                                            m = {
                                                rootMargin: -h + "px " + -p + "px " + -tC(i.clientHeight - (c + d)) + "px " + -tC(u) + "px",
                                                threshold: tk(0, tS(1, s)) || 1
                                            },
                                            g = !0;

                                        function v(e) {
                                            let t = e[0].intersectionRatio;
                                            if (t !== s) {
                                                if (!g) return a();
                                                t ? a(!1, t) : r = setTimeout(() => {
                                                    a(!1, 1e-7)
                                                }, 100)
                                            }
                                            g = !1
                                        }
                                        try {
                                            n = new IntersectionObserver(v, { ...m,
                                                root: i.ownerDocument
                                            })
                                        } catch (e) {
                                            n = new IntersectionObserver(v, m)
                                        }
                                        n.observe(e)
                                    }(!0), o
                                }(c, r) : null,
                                h = -1,
                                p = null;
                            l && (p = new ResizeObserver(e => {
                                let [n] = e;
                                n && n.target === c && p && (p.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
                                    var e;
                                    null == (e = p) || e.observe(t)
                                })), r()
                            }), c && !u && p.observe(c), p.observe(t));
                            let m = u ? rr(e) : null;
                            return u && function t() {
                                let n = rr(e);
                                m && (n.x !== m.x || n.y !== m.y || n.width !== m.width || n.height !== m.height) && r(), m = n, i = requestAnimationFrame(t)
                            }(), r(), () => {
                                var e;
                                f.forEach(e => {
                                    o && e.removeEventListener("scroll", r), a && e.removeEventListener("resize", r)
                                }), null == d || d(), null == (e = p) || e.disconnect(), p = null, u && cancelAnimationFrame(i)
                            }
                        })(...e, {
                            animationFrame: "always" === $
                        }),
                        elements: {
                            reference: j.anchor
                        },
                        middleware: [{
                            name: "offset",
                            options: p = {
                                mainAxis: S + H,
                                alignmentAxis: _
                            },
                            async fn(e) {
                                var t, r;
                                let {
                                    x: n,
                                    y: i,
                                    placement: o,
                                    middlewareData: a
                                } = e, l = await tV(e, p);
                                return o === (null == (t = a.offset) ? void 0 : t.placement) && null != (r = a.arrow) && r.alignmentOffset ? {} : {
                                    x: n + l.x,
                                    y: i + l.y,
                                    data: { ...l,
                                        placement: o
                                    }
                                }
                            }
                        }, O && {
                            name: "shift",
                            options: g = {
                                mainAxis: !0,
                                crossAxis: !1,
                                limiter: "partial" === T ? (void 0 === m && (m = {}), {
                                    options: m,
                                    fn(e) {
                                        let {
                                            x: t,
                                            y: r,
                                            placement: n,
                                            rects: i,
                                            middlewareData: o
                                        } = e, {
                                            offset: a = 0,
                                            mainAxis: l = !0,
                                            crossAxis: s = !0
                                        } = tT(m, e), u = {
                                            x: t,
                                            y: r
                                        }, c = tj(n), f = tA(c), d = u[f], h = u[c], p = tT(a, e), g = "number" == typeof p ? {
                                            mainAxis: p,
                                            crossAxis: 0
                                        } : {
                                            mainAxis: 0,
                                            crossAxis: 0,
                                            ...p
                                        };
                                        if (l) {
                                            let e = "y" === f ? "height" : "width",
                                                t = i.reference[f] - i.floating[e] + g.mainAxis,
                                                r = i.reference[f] + i.reference[e] - g.mainAxis;
                                            d < t ? d = t : d > r && (d = r)
                                        }
                                        if (s) {
                                            var v, b;
                                            let e = "y" === f ? "width" : "height",
                                                t = ["top", "left"].includes(tM(n)),
                                                r = i.reference[c] - i.floating[e] + (t && (null == (v = o.offset) ? void 0 : v[c]) || 0) + (t ? 0 : g.crossAxis),
                                                a = i.reference[c] + i.reference[e] + (t ? 0 : (null == (b = o.offset) ? void 0 : b[c]) || 0) - (t ? g.crossAxis : 0);
                                            h < r ? h = r : h > a && (h = a)
                                        }
                                        return {
                                            [f]: d,
                                            [c]: h
                                        }
                                    }
                                }) : void 0,
                                ...G
                            },
                            async fn(e) {
                                let {
                                    x: t,
                                    y: r,
                                    placement: n
                                } = e, {
                                    mainAxis: i = !0,
                                    crossAxis: o = !1,
                                    limiter: a = {
                                        fn: e => {
                                            let {
                                                x: t,
                                                y: r
                                            } = e;
                                            return {
                                                x: t,
                                                y: r
                                            }
                                        }
                                    },
                                    ...l
                                } = tT(g, e), s = {
                                    x: t,
                                    y: r
                                }, u = await tU(e, l), c = tj(tM(n)), f = tA(c), d = s[f], h = s[c];
                                if (i) {
                                    let e = "y" === f ? "top" : "left",
                                        t = "y" === f ? "bottom" : "right",
                                        r = d + u[e],
                                        n = d - u[t];
                                    d = tk(r, tS(d, n))
                                }
                                if (o) {
                                    let e = "y" === c ? "top" : "left",
                                        t = "y" === c ? "bottom" : "right",
                                        r = h + u[e],
                                        n = h - u[t];
                                    h = tk(r, tS(h, n))
                                }
                                let p = a.fn({ ...e,
                                    [f]: d,
                                    [c]: h
                                });
                                return { ...p,
                                    data: {
                                        x: p.x - t,
                                        y: p.y - r
                                    }
                                }
                            }
                        }, O && {
                            name: "flip",
                            options: b = { ...G
                            },
                            async fn(e) {
                                var t, r, n, i, o;
                                let {
                                    placement: a,
                                    middlewareData: l,
                                    rects: s,
                                    initialPlacement: u,
                                    platform: c,
                                    elements: f
                                } = e, {
                                    mainAxis: d = !0,
                                    crossAxis: h = !0,
                                    fallbackPlacements: p,
                                    fallbackStrategy: m = "bestFit",
                                    fallbackAxisSideDirection: g = "none",
                                    flipAlignment: v = !0,
                                    ...y
                                } = tT(b, e);
                                if (null != (t = l.arrow) && t.alignmentOffset) return {};
                                let w = tM(a),
                                    E = tM(u) === u,
                                    x = await (null == c.isRTL ? void 0 : c.isRTL(f.floating)),
                                    S = p || (E || !v ? [tL(u)] : function(e) {
                                        let t = tL(e);
                                        return [tD(e), t, tD(t)]
                                    }(u));
                                p || "none" === g || S.push(... function(e, t, r, n) {
                                    let i = t$(e),
                                        o = function(e, t, r) {
                                            let n = ["left", "right"],
                                                i = ["right", "left"];
                                            switch (e) {
                                                case "top":
                                                case "bottom":
                                                    if (r) return t ? i : n;
                                                    return t ? n : i;
                                                case "left":
                                                case "right":
                                                    return t ? ["top", "bottom"] : ["bottom", "top"];
                                                default:
                                                    return []
                                            }
                                        }(tM(e), "start" === r, n);
                                    return i && (o = o.map(e => e + "-" + i), t && (o = o.concat(o.map(tD)))), o
                                }(u, v, g, x));
                                let k = [u, ...S],
                                    _ = await tU(e, y),
                                    C = [],
                                    O = (null == (r = l.flip) ? void 0 : r.overflows) || [];
                                if (d && C.push(_[w]), h) {
                                    let e = function(e, t, r) {
                                        void 0 === r && (r = !1);
                                        let n = t$(e),
                                            i = tA(tj(e)),
                                            o = tI(i),
                                            a = "x" === i ? n === (r ? "end" : "start") ? "right" : "left" : "start" === n ? "bottom" : "top";
                                        return t.reference[o] > t.floating[o] && (a = tL(a)), [a, tL(a)]
                                    }(a, s, x);
                                    C.push(_[e[0]], _[e[1]])
                                }
                                if (O = [...O, {
                                        placement: a,
                                        overflows: C
                                    }], !C.every(e => e <= 0)) {
                                    let e = ((null == (n = l.flip) ? void 0 : n.index) || 0) + 1,
                                        t = k[e];
                                    if (t) return {
                                        data: {
                                            index: e,
                                            overflows: O
                                        },
                                        reset: {
                                            placement: t
                                        }
                                    };
                                    let r = null == (i = O.filter(e => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]) ? void 0 : i.placement;
                                    if (!r) switch (m) {
                                        case "bestFit":
                                            {
                                                let e = null == (o = O.map(e => [e.placement, e.overflows.filter(e => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]) ? void 0 : o[0];e && (r = e);
                                                break
                                            }
                                        case "initialPlacement":
                                            r = u
                                    }
                                    if (a !== r) return {
                                        reset: {
                                            placement: r
                                        }
                                    }
                                }
                                return {}
                            }
                        }, {
                            name: "size",
                            options: y = { ...G,
                                apply: ({
                                    elements: e,
                                    rects: t,
                                    availableWidth: r,
                                    availableHeight: n
                                }) => {
                                    let {
                                        width: i,
                                        height: o
                                    } = t.reference, a = e.floating.style;
                                    a.setProperty("--radix-popper-available-width", `${r}px`), a.setProperty("--radix-popper-available-height", `${n}px`), a.setProperty("--radix-popper-anchor-width", `${i}px`), a.setProperty("--radix-popper-anchor-height", `${o}px`)
                                }
                            },
                            async fn(e) {
                                let t, r;
                                let {
                                    placement: n,
                                    rects: i,
                                    platform: o,
                                    elements: a
                                } = e, {
                                    apply: l = () => {},
                                    ...s
                                } = tT(y, e), u = await tU(e, s), c = tM(n), f = t$(n), d = "y" === tj(n), {
                                    width: h,
                                    height: p
                                } = i.floating;
                                "top" === c || "bottom" === c ? (t = c, r = f === (await (null == o.isRTL ? void 0 : o.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (r = c, t = "end" === f ? "top" : "bottom");
                                let m = p - u[t],
                                    g = h - u[r],
                                    v = !e.middlewareData.shift,
                                    b = m,
                                    w = g;
                                if (d) {
                                    let e = h - u.left - u.right;
                                    w = f || v ? tS(g, e) : e
                                } else {
                                    let e = p - u.top - u.bottom;
                                    b = f || v ? tS(m, e) : e
                                }
                                if (v && !f) {
                                    let e = tk(u.left, 0),
                                        t = tk(u.right, 0),
                                        r = tk(u.top, 0),
                                        n = tk(u.bottom, 0);
                                    d ? w = h - 2 * (0 !== e || 0 !== t ? e + t : tk(u.left, u.right)) : b = p - 2 * (0 !== r || 0 !== n ? r + n : tk(u.top, u.bottom))
                                }
                                await l({ ...e,
                                    availableWidth: w,
                                    availableHeight: b
                                });
                                let E = await o.getDimensions(a.floating);
                                return h !== E.width || p !== E.height ? {
                                    reset: {
                                        rects: !0
                                    }
                                } : {}
                            }
                        }, N && rh({
                            element: N,
                            padding: C
                        }), rA({
                            arrowWidth: U,
                            arrowHeight: H
                        }), M && {
                            name: "hide",
                            options: w = {
                                strategy: "referenceHidden",
                                ...G
                            },
                            async fn(e) {
                                let {
                                    rects: t
                                } = e, {
                                    strategy: r = "referenceHidden",
                                    ...n
                                } = tT(w, e);
                                switch (r) {
                                    case "referenceHidden":
                                        {
                                            let r = tH(await tU(e, { ...n,
                                                elementContext: "reference"
                                            }), t.reference);
                                            return {
                                                data: {
                                                    referenceHiddenOffsets: r,
                                                    referenceHidden: tW(r)
                                                }
                                            }
                                        }
                                    case "escaped":
                                        {
                                            let r = tH(await tU(e, { ...n,
                                                altBoundary: !0
                                            }), t.floating);
                                            return {
                                                data: {
                                                    escapedOffsets: r,
                                                    escaped: tW(r)
                                                }
                                            }
                                        }
                                    default:
                                        return {}
                                }
                            }
                        }]
                    }), [J, ee] = rI(Z), et = th(A);
                    ty(() => {
                        X && (null == et || et())
                    }, [X, et]);
                    let er = null === (i = Q.arrow) || void 0 === i ? void 0 : i.x,
                        en = null === (o = Q.arrow) || void 0 === o ? void 0 : o.y,
                        ei = (null === (a = Q.arrow) || void 0 === a ? void 0 : a.centerOffset) !== 0,
                        [eo, ea] = (0, s.useState)();
                    return ty(() => {
                        D && ea(window.getComputedStyle(D).zIndex)
                    }, [D]), (0, s.createElement)("div", {
                        ref: K.setFloating,
                        "data-radix-popper-content-wrapper": "",
                        style: { ...Y,
                            transform: X ? Y.transform : "translate(0, -200%)",
                            minWidth: "max-content",
                            zIndex: eo,
                            "--radix-popper-transform-origin": [null === (u = Q.transformOrigin) || void 0 === u ? void 0 : u.x, null === (f = Q.transformOrigin) || void 0 === f ? void 0 : f.y].join(" ")
                        },
                        dir: e.dir
                    }, (0, s.createElement)(rO, {
                        scope: E,
                        placedSide: J,
                        onArrowChange: F,
                        arrowX: er,
                        arrowY: en,
                        shouldHideArrow: ei
                    }, (0, s.createElement)(v.div, (0, c.Z)({
                        "data-side": J,
                        "data-align": ee
                    }, I, {
                        ref: z,
                        style: { ...I.style,
                            animation: X ? void 0 : "none",
                            opacity: null !== (h = Q.hide) && void 0 !== h && h.referenceHidden ? 0 : void 0
                        }
                    }))))
                }),
                rT = {
                    top: "bottom",
                    right: "left",
                    bottom: "top",
                    left: "right"
                },
                rM = (0, s.forwardRef)(function(e, t) {
                    let {
                        __scopePopper: r,
                        ...n
                    } = e, i = rR("PopperArrow", r), o = rT[i.placedSide];
                    return (0, s.createElement)("span", {
                        ref: i.onArrowChange,
                        style: {
                            position: "absolute",
                            left: i.arrowX,
                            top: i.arrowY,
                            [o]: 0,
                            transformOrigin: {
                                top: "",
                                right: "0 0",
                                bottom: "center 0",
                                left: "100% 0"
                            }[i.placedSide],
                            transform: {
                                top: "translateY(100%)",
                                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                                bottom: "rotate(180deg)",
                                left: "translateY(50%) rotate(-90deg) translateX(50%)"
                            }[i.placedSide],
                            visibility: i.shouldHideArrow ? "hidden" : void 0
                        }
                    }, (0, s.createElement)(ry, (0, c.Z)({}, n, {
                        ref: t,
                        style: { ...n.style,
                            display: "block"
                        }
                    })))
                });

            function r$(e) {
                return null !== e
            }
            let rA = e => ({
                name: "transformOrigin",
                options: e,
                fn(t) {
                    var r, n, i, o, a;
                    let {
                        placement: l,
                        rects: s,
                        middlewareData: u
                    } = t, c = (null === (r = u.arrow) || void 0 === r ? void 0 : r.centerOffset) !== 0, f = c ? 0 : e.arrowWidth, d = c ? 0 : e.arrowHeight, [h, p] = rI(l), m = {
                        start: "0%",
                        center: "50%",
                        end: "100%"
                    }[p], g = (null !== (n = null === (i = u.arrow) || void 0 === i ? void 0 : i.x) && void 0 !== n ? n : 0) + f / 2, v = (null !== (o = null === (a = u.arrow) || void 0 === a ? void 0 : a.y) && void 0 !== o ? o : 0) + d / 2, b = "", y = "";
                    return "bottom" === h ? (b = c ? m : `${g}px`, y = `${-d}px`) : "top" === h ? (b = c ? m : `${g}px`, y = `${s.floating.height+d}px`) : "right" === h ? (b = `${-d}px`, y = c ? m : `${v}px`) : "left" === h && (b = `${s.floating.width+d}px`, y = c ? m : `${v}px`), {
                        data: {
                            x: b,
                            y: y
                        }
                    }
                }
            });

            function rI(e) {
                let [t, r = "center"] = e.split("-");
                return [t, r]
            }
            let rj = e => {
                    let {
                        __scopePopper: t,
                        children: r
                    } = e, [n, i] = (0, s.useState)(null);
                    return (0, s.createElement)(rS, {
                        scope: t,
                        anchor: n,
                        onAnchorChange: i
                    }, r)
                },
                rD = e => {
                    let {
                        present: t,
                        children: r
                    } = e, n = function(e) {
                        var t, r;
                        let [n, i] = (0, s.useState)(), o = (0, s.useRef)({}), a = (0, s.useRef)(e), u = (0, s.useRef)("none"), [c, f] = (t = e ? "mounted" : "unmounted", r = {
                            mounted: {
                                UNMOUNT: "unmounted",
                                ANIMATION_OUT: "unmountSuspended"
                            },
                            unmountSuspended: {
                                MOUNT: "mounted",
                                ANIMATION_END: "unmounted"
                            },
                            unmounted: {
                                MOUNT: "mounted"
                            }
                        }, (0, s.useReducer)((e, t) => {
                            let n = r[e][t];
                            return null != n ? n : e
                        }, t));
                        return (0, s.useEffect)(() => {
                            let e = rL(o.current);
                            u.current = "mounted" === c ? e : "none"
                        }, [c]), ty(() => {
                            let t = o.current,
                                r = a.current;
                            if (r !== e) {
                                let n = u.current,
                                    i = rL(t);
                                e ? f("MOUNT") : "none" === i || (null == t ? void 0 : t.display) === "none" ? f("UNMOUNT") : r && n !== i ? f("ANIMATION_OUT") : f("UNMOUNT"), a.current = e
                            }
                        }, [e, f]), ty(() => {
                            if (n) {
                                let e = e => {
                                        let t = rL(o.current).includes(e.animationName);
                                        e.target === n && t && (0, l.flushSync)(() => f("ANIMATION_END"))
                                    },
                                    t = e => {
                                        e.target === n && (u.current = rL(o.current))
                                    };
                                return n.addEventListener("animationstart", t), n.addEventListener("animationcancel", e), n.addEventListener("animationend", e), () => {
                                    n.removeEventListener("animationstart", t), n.removeEventListener("animationcancel", e), n.removeEventListener("animationend", e)
                                }
                            }
                            f("ANIMATION_END")
                        }, [n, f]), {
                            isPresent: ["mounted", "unmountSuspended"].includes(c),
                            ref: (0, s.useCallback)(e => {
                                e && (o.current = getComputedStyle(e)), i(e)
                            }, [])
                        }
                    }(t), i = "function" == typeof r ? r({
                        present: n.isPresent
                    }) : s.Children.only(r), o = d(n.ref, i.ref);
                    return "function" == typeof r || n.isPresent ? (0, s.cloneElement)(i, {
                        ref: o
                    }) : null
                };

            function rL(e) {
                return (null == e ? void 0 : e.animationName) || "none"
            }
            rD.displayName = "Presence";
            let rz = (0, s.forwardRef)((e, t) => (0, s.createElement)(v.span, (0, c.Z)({}, e, {
                    ref: t,
                    style: {
                        position: "absolute",
                        border: 0,
                        width: 1,
                        height: 1,
                        padding: 0,
                        margin: -1,
                        overflow: "hidden",
                        clip: "rect(0, 0, 0, 0)",
                        whiteSpace: "nowrap",
                        wordWrap: "normal",
                        ...e.style
                    }
                }))),
                [rN, rF] = td("Tooltip", [rx]),
                rB = rx(),
                rU = "tooltip.open",
                [rH, rW] = rN("TooltipProvider"),
                rV = "Tooltip",
                [rq, rG] = rN(rV),
                rK = "TooltipTrigger",
                rY = (0, s.forwardRef)((e, t) => {
                    let {
                        __scopeTooltip: r,
                        ...n
                    } = e, i = rG(rK, r), o = rW(rK, r), a = rB(r), l = d(t, (0, s.useRef)(null), i.onTriggerChange), u = (0, s.useRef)(!1), f = (0, s.useRef)(!1), h = (0, s.useCallback)(() => u.current = !1, []);
                    return (0, s.useEffect)(() => () => document.removeEventListener("pointerup", h), [h]), (0, s.createElement)(r_, (0, c.Z)({
                        asChild: !0
                    }, a), (0, s.createElement)(v.button, (0, c.Z)({
                        "aria-describedby": i.open ? i.contentId : void 0,
                        "data-state": i.stateAttribute
                    }, n, {
                        ref: l,
                        onPointerMove: tf(e.onPointerMove, e => {
                            "touch" === e.pointerType || f.current || o.isPointerInTransitRef.current || (i.onTriggerEnter(), f.current = !0)
                        }),
                        onPointerLeave: tf(e.onPointerLeave, () => {
                            i.onTriggerLeave(), f.current = !1
                        }),
                        onPointerDown: tf(e.onPointerDown, () => {
                            u.current = !0, document.addEventListener("pointerup", h, {
                                once: !0
                            })
                        }),
                        onFocus: tf(e.onFocus, () => {
                            u.current || i.onOpen()
                        }),
                        onBlur: tf(e.onBlur, i.onClose),
                        onClick: tf(e.onClick, i.onClose)
                    })))
                }),
                [rZ, rX] = rN("TooltipPortal", {
                    forceMount: void 0
                }),
                rQ = "TooltipContent",
                rJ = (0, s.forwardRef)((e, t) => {
                    let r = rX(rQ, e.__scopeTooltip),
                        {
                            forceMount: n = r.forceMount,
                            side: i = "top",
                            ...o
                        } = e,
                        a = rG(rQ, e.__scopeTooltip);
                    return (0, s.createElement)(rD, {
                        present: n || a.open
                    }, a.disableHoverableContent ? (0, s.createElement)(r3, (0, c.Z)({
                        side: i
                    }, o, {
                        ref: t
                    })) : (0, s.createElement)(r0, (0, c.Z)({
                        side: i
                    }, o, {
                        ref: t
                    })))
                }),
                r0 = (0, s.forwardRef)((e, t) => {
                    let r = rG(rQ, e.__scopeTooltip),
                        n = rW(rQ, e.__scopeTooltip),
                        i = (0, s.useRef)(null),
                        o = d(t, i),
                        [a, l] = (0, s.useState)(null),
                        {
                            trigger: u,
                            onClose: f
                        } = r,
                        h = i.current,
                        {
                            onPointerInTransitChange: p
                        } = n,
                        m = (0, s.useCallback)(() => {
                            l(null), p(!1)
                        }, [p]),
                        g = (0, s.useCallback)((e, t) => {
                            let r = e.currentTarget,
                                n = {
                                    x: e.clientX,
                                    y: e.clientY
                                },
                                i = function(e, t) {
                                    let r = Math.abs(t.top - e.y),
                                        n = Math.abs(t.bottom - e.y),
                                        i = Math.abs(t.right - e.x),
                                        o = Math.abs(t.left - e.x);
                                    switch (Math.min(r, n, i, o)) {
                                        case o:
                                            return "left";
                                        case i:
                                            return "right";
                                        case r:
                                            return "top";
                                        case n:
                                            return "bottom";
                                        default:
                                            throw Error("unreachable")
                                    }
                                }(n, r.getBoundingClientRect());
                            l(function(e) {
                                let t = e.slice();
                                return t.sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : e.y > t.y ? 1 : 0),
                                    function(e) {
                                        if (e.length <= 1) return e.slice();
                                        let t = [];
                                        for (let r = 0; r < e.length; r++) {
                                            let n = e[r];
                                            for (; t.length >= 2;) {
                                                let e = t[t.length - 1],
                                                    r = t[t.length - 2];
                                                if ((e.x - r.x) * (n.y - r.y) >= (e.y - r.y) * (n.x - r.x)) t.pop();
                                                else break
                                            }
                                            t.push(n)
                                        }
                                        t.pop();
                                        let r = [];
                                        for (let t = e.length - 1; t >= 0; t--) {
                                            let n = e[t];
                                            for (; r.length >= 2;) {
                                                let e = r[r.length - 1],
                                                    t = r[r.length - 2];
                                                if ((e.x - t.x) * (n.y - t.y) >= (e.y - t.y) * (n.x - t.x)) r.pop();
                                                else break
                                            }
                                            r.push(n)
                                        }
                                        return (r.pop(), 1 === t.length && 1 === r.length && t[0].x === r[0].x && t[0].y === r[0].y) ? t : t.concat(r)
                                    }(t)
                            }([... function(e, t, r = 5) {
                                let n = [];
                                switch (t) {
                                    case "top":
                                        n.push({
                                            x: e.x - r,
                                            y: e.y + r
                                        }, {
                                            x: e.x + r,
                                            y: e.y + r
                                        });
                                        break;
                                    case "bottom":
                                        n.push({
                                            x: e.x - r,
                                            y: e.y - r
                                        }, {
                                            x: e.x + r,
                                            y: e.y - r
                                        });
                                        break;
                                    case "left":
                                        n.push({
                                            x: e.x + r,
                                            y: e.y - r
                                        }, {
                                            x: e.x + r,
                                            y: e.y + r
                                        });
                                        break;
                                    case "right":
                                        n.push({
                                            x: e.x - r,
                                            y: e.y - r
                                        }, {
                                            x: e.x - r,
                                            y: e.y + r
                                        })
                                }
                                return n
                            }(n, i), ... function(e) {
                                let {
                                    top: t,
                                    right: r,
                                    bottom: n,
                                    left: i
                                } = e;
                                return [{
                                    x: i,
                                    y: t
                                }, {
                                    x: r,
                                    y: t
                                }, {
                                    x: r,
                                    y: n
                                }, {
                                    x: i,
                                    y: n
                                }]
                            }(t.getBoundingClientRect())])), p(!0)
                        }, [p]);
                    return (0, s.useEffect)(() => () => m(), [m]), (0, s.useEffect)(() => {
                        if (u && h) {
                            let e = e => g(e, h),
                                t = e => g(e, u);
                            return u.addEventListener("pointerleave", e), h.addEventListener("pointerleave", t), () => {
                                u.removeEventListener("pointerleave", e), h.removeEventListener("pointerleave", t)
                            }
                        }
                    }, [u, h, g, m]), (0, s.useEffect)(() => {
                        if (a) {
                            let e = e => {
                                let t = e.target,
                                    r = {
                                        x: e.clientX,
                                        y: e.clientY
                                    },
                                    n = (null == u ? void 0 : u.contains(t)) || (null == h ? void 0 : h.contains(t)),
                                    i = ! function(e, t) {
                                        let {
                                            x: r,
                                            y: n
                                        } = e, i = !1;
                                        for (let e = 0, o = t.length - 1; e < t.length; o = e++) {
                                            let a = t[e].x,
                                                l = t[e].y,
                                                s = t[o].x,
                                                u = t[o].y;
                                            l > n != u > n && r < (s - a) * (n - l) / (u - l) + a && (i = !i)
                                        }
                                        return i
                                    }(r, a);
                                n ? m() : i && (m(), f())
                            };
                            return document.addEventListener("pointermove", e), () => document.removeEventListener("pointermove", e)
                        }
                    }, [u, h, a, f, m]), (0, s.createElement)(r3, (0, c.Z)({}, e, {
                        ref: o
                    }))
                }),
                [r1, r2] = rN(rV, {
                    isInside: !1
                }),
                r3 = (0, s.forwardRef)((e, t) => {
                    let {
                        __scopeTooltip: r,
                        children: n,
                        "aria-label": i,
                        onEscapeKeyDown: o,
                        onPointerDownOutside: a,
                        ...l
                    } = e, u = rG(rQ, r), f = rB(r), {
                        onClose: d
                    } = u;
                    return (0, s.useEffect)(() => (document.addEventListener(rU, d), () => document.removeEventListener(rU, d)), [d]), (0, s.useEffect)(() => {
                        if (u.trigger) {
                            let e = e => {
                                let t = e.target;
                                null != t && t.contains(u.trigger) && d()
                            };
                            return window.addEventListener("scroll", e, {
                                capture: !0
                            }), () => window.removeEventListener("scroll", e, {
                                capture: !0
                            })
                        }
                    }, [u.trigger, d]), (0, s.createElement)(tg, {
                        asChild: !0,
                        disableOutsidePointerEvents: !1,
                        onEscapeKeyDown: o,
                        onPointerDownOutside: a,
                        onFocusOutside: e => e.preventDefault(),
                        onDismiss: d
                    }, (0, s.createElement)(rP, (0, c.Z)({
                        "data-state": u.stateAttribute
                    }, f, l, {
                        ref: t,
                        style: { ...l.style,
                            "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                            "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                            "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                            "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                        }
                    }), (0, s.createElement)(m, null, n), (0, s.createElement)(r1, {
                        scope: r,
                        isInside: !0
                    }, (0, s.createElement)(rz, {
                        id: u.contentId,
                        role: "tooltip"
                    }, i || n))))
                }),
                r5 = (0, s.forwardRef)((e, t) => {
                    let {
                        __scopeTooltip: r,
                        ...n
                    } = e, i = rB(r);
                    return r2("TooltipArrow", r).isInside ? null : (0, s.createElement)(rM, (0, c.Z)({}, i, n, {
                        ref: t
                    }))
                }),
                r4 = e => {
                    let {
                        __scopeTooltip: t,
                        children: r,
                        open: n,
                        defaultOpen: i = !1,
                        onOpenChange: o,
                        disableHoverableContent: a,
                        delayDuration: l
                    } = e, u = rW(rV, e.__scopeTooltip), c = rB(t), [f, d] = (0, s.useState)(null), h = function(e) {
                        let [t, r] = s.useState(tw());
                        return ty(() => {
                            r(e => null != e ? e : String(tE++))
                        }, [void 0]), t ? `radix-${t}` : ""
                    }(), p = (0, s.useRef)(0), m = null != a ? a : u.disableHoverableContent, g = null != l ? l : u.delayDuration, v = (0, s.useRef)(!1), [b = !1, y] = function({
                        prop: e,
                        defaultProp: t,
                        onChange: r = () => {}
                    }) {
                        let [n, i] = function({
                            defaultProp: e,
                            onChange: t
                        }) {
                            let r = (0, s.useState)(e),
                                [n] = r,
                                i = (0, s.useRef)(n),
                                o = th(t);
                            return (0, s.useEffect)(() => {
                                i.current !== n && (o(n), i.current = n)
                            }, [n, i, o]), r
                        }({
                            defaultProp: t,
                            onChange: r
                        }), o = void 0 !== e, a = o ? e : n, l = th(r);
                        return [a, (0, s.useCallback)(t => {
                            if (o) {
                                let r = "function" == typeof t ? t(e) : t;
                                r !== e && l(r)
                            } else i(t)
                        }, [o, e, i, l])]
                    }({
                        prop: n,
                        defaultProp: i,
                        onChange: e => {
                            e ? (u.onOpen(), document.dispatchEvent(new CustomEvent(rU))) : u.onClose(), null == o || o(e)
                        }
                    }), w = (0, s.useMemo)(() => b ? v.current ? "delayed-open" : "instant-open" : "closed", [b]), E = (0, s.useCallback)(() => {
                        window.clearTimeout(p.current), v.current = !1, y(!0)
                    }, [y]), x = (0, s.useCallback)(() => {
                        window.clearTimeout(p.current), y(!1)
                    }, [y]), S = (0, s.useCallback)(() => {
                        window.clearTimeout(p.current), p.current = window.setTimeout(() => {
                            v.current = !0, y(!0)
                        }, g)
                    }, [g, y]);
                    return (0, s.useEffect)(() => () => window.clearTimeout(p.current), []), (0, s.createElement)(rj, c, (0, s.createElement)(rq, {
                        scope: t,
                        contentId: h,
                        open: b,
                        stateAttribute: w,
                        trigger: f,
                        onTriggerChange: d,
                        onTriggerEnter: (0, s.useCallback)(() => {
                            u.isOpenDelayed ? S() : E()
                        }, [u.isOpenDelayed, S, E]),
                        onTriggerLeave: (0, s.useCallback)(() => {
                            m ? x() : window.clearTimeout(p.current)
                        }, [x, m]),
                        onOpen: E,
                        onClose: x,
                        disableHoverableContent: m
                    }, r))
                };

            function r6(e, t) {
                if (null == e) return {};
                var r, n, i = function(e, t) {
                    if (null == e) return {};
                    var r, n, i = {},
                        o = Object.keys(e);
                    for (n = 0; n < o.length; n++) r = o[n], t.indexOf(r) >= 0 || (i[r] = e[r]);
                    return i
                }(e, t);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    for (n = 0; n < o.length; n++) r = o[n], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (i[r] = e[r])
                }
                return i
            }(o1 = i || (i = {}))[o1.UNSUPPORTED_INPUT = 0] = "UNSUPPORTED_INPUT", o1[o1.NO_COMPONENT_FOR_TYPE = 1] = "NO_COMPONENT_FOR_TYPE", o1[o1.UNKNOWN_INPUT = 2] = "UNKNOWN_INPUT", o1[o1.DUPLICATE_KEYS = 3] = "DUPLICATE_KEYS", o1[o1.ALREADY_REGISTERED_TYPE = 4] = "ALREADY_REGISTERED_TYPE", o1[o1.CLIPBOARD_ERROR = 5] = "CLIPBOARD_ERROR", o1[o1.THEME_ERROR = 6] = "THEME_ERROR", o1[o1.PATH_DOESNT_EXIST = 7] = "PATH_DOESNT_EXIST", o1[o1.INPUT_TYPE_OVERRIDE = 8] = "INPUT_TYPE_OVERRIDE", o1[o1.EMPTY_KEY = 9] = "EMPTY_KEY";
            let r8 = {
                [i.UNSUPPORTED_INPUT]: (e, t) => [`An input with type \`${e}\` input was found at path \`${t}\` but it's not supported yet.`],
                [i.NO_COMPONENT_FOR_TYPE]: (e, t) => [`Type \`${e}\` found at path \`${t}\` can't be displayed in panel because no component supports it yet.`],
                [i.UNKNOWN_INPUT]: (e, t) => [`input at path \`${e}\` is not recognized.`, t],
                [i.DUPLICATE_KEYS]: (e, t, r) => [`Key \`${e}\` of path \`${t}\` already exists at path \`${r}\`. Even nested keys need to be unique. Rename one of the keys.`],
                [i.ALREADY_REGISTERED_TYPE]: e => [`Type ${e} has already been registered. You can't register a component with the same type.`],
                [i.CLIPBOARD_ERROR]: e => ["Error copying the value", e],
                [i.THEME_ERROR]: (e, t) => [`Error accessing the theme \`${e}.${t}\` value.`],
                [i.PATH_DOESNT_EXIST]: e => [`Error getting the value at path \`${e}\`. There is probably an error in your \`render\` function.`],
                [i.PATH_DOESNT_EXIST]: e => [`Error accessing the value at path \`${e}\``],
                [i.INPUT_TYPE_OVERRIDE]: (e, t, r) => [`Input at path \`${e}\` already exists with type: \`${t}\`. Its type cannot be overridden with type \`${r}\`.`],
                [i.EMPTY_KEY]: () => ["Keys can not be empty, if you want to hide a label use whitespace."]
            };

            function r7(e, t, ...r) {
                let [n, ...i] = r8[t](...r);
                console[e]("LEVA: " + n, ...i)
            }
            let r9 = r7.bind(null, "warn"),
                ne = r7.bind(null, "log"),
                nt = ["value"],
                nr = ["schema"],
                nn = ["value"],
                ni = [],
                no = {};

            function na(e) {
                let {
                    value: t
                } = e, r = r6(e, nt);
                for (let e of ni) {
                    let n = e(t, r);
                    if (n) return n
                }
            }

            function nl(e, t) {
                let {
                    schema: r
                } = t, n = r6(t, nr);
                if (e in no) {
                    r9(i.ALREADY_REGISTERED_TYPE, e);
                    return
                }
                ni.push((t, n) => r(t, n) && e), no[e] = n
            }

            function ns(e, t, r, n) {
                let {
                    normalize: i
                } = no[e];
                if (i) return i(t, r, n);
                if ("object" != typeof t || !("value" in t)) return {
                    value: t
                };
                let {
                    value: o
                } = t;
                return {
                    value: o,
                    settings: r6(t, nn)
                }
            }

            function nu(e, t, r) {
                let {
                    format: n
                } = no[e];
                return n ? n(t, r) : t
            }

            function nc(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function nf(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? nc(Object(r), !0).forEach(function(t) {
                        var n;
                        n = r[t], t in e ? Object.defineProperty(e, t, {
                            value: n,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = n
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : nc(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }
            let nd = (e, t, r) => e > r ? r : e < t ? t : e,
                nh = e => {
                    if ("" === e || "number" == typeof e) return e;
                    try {
                        let t = function e(t) {
                            if (isNaN(Number(t))) {
                                if (ny.test(t)) {
                                    let r = t.replace(ny, (t, r) => String(e(r)));
                                    return e(r)
                                }
                                if (nw.test(t)) return e(t.replace(nw, (e, t, r) => String(Math.pow(Number(t), Number(r)))));
                                if (nE.test(t)) return e(t.replace(nE, (e, t, r) => String(Number(t) * Number(r))));
                                if (nx.test(t)) return e(t.replace(nx, (e, t, r) => {
                                    if (0 != r) return String(Number(t) / Number(r));
                                    throw Error("Division by zero")
                                }));
                                else if (nS.test(t)) return e(t.replace(nS, (e, t, r) => String(Number(t) + Number(r))));
                                else if (nk.test(t)) return e(t.replace(nk, (e, t, r) => String(Number(t) - Number(r))))
                            }
                            return Number(t)
                        }(e);
                        if (!isNaN(t)) return t
                    } catch (e) {}
                    return parseFloat(e)
                },
                np = Math.log(10);

            function nm(e) {
                let t = Math.abs(+String(e).replace(".", ""));
                if (0 === t) return .01;
                for (; 0 !== t && t % 10 == 0;) t /= 10;
                return Math.max(Math.pow(10, Math.floor(Math.log10(Math.abs(e))) - (Math.floor(Math.log(t) / np) + 1)), .001)
            }
            let ng = (e, t, r) => r === t ? 0 : (nd(e, t, r) - t) / (r - t),
                nv = (e, t, r) => e * (r - t) + t,
                nb = () => "_" + Math.random().toString(36).substr(2, 9),
                ny = /\(([0-9+\-*/^ .]+)\)/,
                nw = /(\d+(?:\.\d+)?) ?\^ ?(\d+(?:\.\d+)?)/,
                nE = /(\d+(?:\.\d+)?) ?\* ?(\d+(?:\.\d+)?)/,
                nx = /(\d+(?:\.\d+)?) ?\/ ?(\d+(?:\.\d+)?)/,
                nS = /(\d+(?:\.\d+)?) ?\+ ?(\d+(?:\.\d+)?)/,
                nk = /(\d+(?:\.\d+)?) ?- ?(\d+(?:\.\d+)?)/;

            function n_(e) {
                return "[object Object]" === Object.prototype.toString.call(e)
            }
            let nC = e => n_(e) && 0 === Object.keys(e).length;
            (o2 = o || (o = {})).BUTTON = "BUTTON", o2.BUTTON_GROUP = "BUTTON_GROUP", o2.MONITOR = "MONITOR", o2.FOLDER = "FOLDER", (o3 = a || (a = {})).SELECT = "SELECT", o3.IMAGE = "IMAGE", o3.NUMBER = "NUMBER", o3.COLOR = "COLOR", o3.STRING = "STRING", o3.BOOLEAN = "BOOLEAN", o3.INTERVAL = "INTERVAL", o3.VECTOR3D = "VECTOR3D", o3.VECTOR2D = "VECTOR2D";
            let nO = ["type", "__customInput"],
                nR = ["render", "label", "optional", "order", "disabled", "hint", "onChange", "onEditStart", "onEditEnd", "transient"],
                nP = ["type"];

            function nT(e, t, r, n, i) {
                let {
                    value: o,
                    type: a,
                    settings: l
                } = e;
                e.value = n$({
                    type: a,
                    value: o,
                    settings: l
                }, t, r, n), e.fromPanel = i
            }
            let nM = function(e, t, r) {
                this.type = "LEVA_ERROR", this.message = "LEVA: " + e, this.previousValue = t, this.error = r
            };

            function n$({
                type: e,
                value: t,
                settings: r
            }, n, i, o) {
                let a;
                let l = "SELECT" !== e && "function" == typeof n ? n(t) : n;
                try {
                    a = function(e, t, r, n, i, o) {
                        let {
                            sanitize: a
                        } = no[e];
                        return a ? a(t, r, n, i, o) : t
                    }(e, l, r, t, i, o)
                } catch (e) {
                    throw new nM(`The value \`${n}\` did not result in a correct value.`, t, e)
                }
                return w(a, t) ? t : a
            }
            let nA = (e, t, r = !1) => {
                    let n = 0;
                    return function() {
                        let i = arguments,
                            o = r && !n,
                            a = () => e.apply(this, i);
                        window.clearTimeout(n), n = window.setTimeout(a, t), o && a()
                    }
                },
                nI = e => e.shiftKey ? 5 : e.altKey ? .2 : 1,
                nj = ["value"],
                nD = ["min", "max"],
                nL = (e, {
                    min: t = -1 / 0,
                    max: r = 1 / 0,
                    suffix: n
                }) => {
                    let i = parseFloat(e);
                    if ("" === e || isNaN(i)) throw Error("Invalid number");
                    let o = nd(i, t, r);
                    return n ? o + n : o
                },
                nz = e => {
                    let {
                        value: t
                    } = e, r = r6(e, nj), {
                        min: n = -1 / 0,
                        max: i = 1 / 0
                    } = r, o = r6(r, nD), a = parseFloat(t), l = "string" == typeof t ? t.substring(("" + a).length) : void 0;
                    a = nd(a, n, i);
                    let s = r.step;
                    !s && (Number.isFinite(n) ? s = Number.isFinite(i) ? +(Math.abs(i - n) / 100).toPrecision(1) : +(Math.abs(a - n) / 100).toPrecision(1) : Number.isFinite(i) && (s = +(Math.abs(i - a) / 100).toPrecision(1)));
                    let u = s ? 10 * nm(s) : nm(a);
                    return {
                        value: l ? a + l : a,
                        settings: nf({
                            initialValue: a,
                            step: s = s || u / 10,
                            pad: Math.round(nd(Math.log10(1 / u), 0, 2)),
                            min: n,
                            max: i,
                            suffix: l
                        }, o)
                    }
                },
                nN = (e, {
                    step: t,
                    initialValue: r
                }) => r + Math.round((e - r) / t) * t;
            var nF = Object.freeze({
                __proto__: null,
                schema: e => {
                    if ("number" == typeof e) return !0;
                    if ("string" == typeof e) {
                        let t = parseFloat(e);
                        return !isNaN(t) && e.substring(("" + t).length).trim().length < 4
                    }
                    return !1
                },
                sanitize: nL,
                format: (e, {
                    pad: t = 0,
                    suffix: r
                }) => {
                    let n = parseFloat(e).toFixed(t);
                    return r ? n + r : n
                },
                normalize: nz,
                sanitizeStep: nN
            });

            function nB() {
                return (nB = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(this, arguments)
            }
            let nU = (0, s.createContext)({});

            function nH() {
                return (0, s.useContext)(nU)
            }
            let nW = (0, s.createContext)(null),
                nV = (0, s.createContext)(null),
                nq = (0, s.createContext)(null);

            function nG() {
                return (0, s.useContext)(nV)
            }
            let nK = () => ({
                colors: {
                    elevation1: "#292d39",
                    elevation2: "#181c20",
                    elevation3: "#373c4b",
                    accent1: "#0066dc",
                    accent2: "#007bff",
                    accent3: "#3c93ff",
                    highlight1: "#535760",
                    highlight2: "#8c92a4",
                    highlight3: "#fefefe",
                    vivid1: "#ffcc00",
                    folderWidgetColor: "$highlight2",
                    folderTextColor: "$highlight3",
                    toolTipBackground: "$highlight3",
                    toolTipText: "$elevation2"
                },
                radii: {
                    xs: "2px",
                    sm: "3px",
                    lg: "10px"
                },
                space: {
                    xs: "3px",
                    sm: "6px",
                    md: "10px",
                    rowGap: "7px",
                    colGap: "7px"
                },
                fonts: {
                    mono: "ui-monospace, SFMono-Regular, Menlo, 'Roboto Mono', monospace",
                    sans: "system-ui, sans-serif"
                },
                fontSizes: {
                    root: "11px",
                    toolTip: "$root"
                },
                sizes: {
                    rootWidth: "280px",
                    controlWidth: "160px",
                    numberInputMinWidth: "38px",
                    scrubberWidth: "8px",
                    scrubberHeight: "16px",
                    rowHeight: "24px",
                    folderTitleHeight: "20px",
                    checkboxSize: "16px",
                    joystickWidth: "100px",
                    joystickHeight: "100px",
                    colorPickerWidth: "$controlWidth",
                    colorPickerHeight: "100px",
                    imagePreviewWidth: "$controlWidth",
                    imagePreviewHeight: "100px",
                    monitorHeight: "60px",
                    titleBarHeight: "39px"
                },
                shadows: {
                    level1: "0 0 9px 0 #00000088",
                    level2: "0 4px 14px #00000033"
                },
                borderWidths: {
                    root: "0px",
                    input: "1px",
                    focus: "1px",
                    hover: "1px",
                    active: "1px",
                    folder: "1px"
                },
                fontWeights: {
                    label: "normal",
                    folder: "normal",
                    button: "normal"
                }
            });

            function nY(e, t) {
                let [r, n] = e.split(" "), i = {};
                return "none" !== r && (i.boxShadow = `${t.inset?"inset ":""}0 0 0 $borderWidths${[t.key]} $colors${"default"!==r&&r||t.borderColor}`), n && (i.backgroundColor = n), i
            }
            let nZ = {
                    $inputStyle: () => e => nY(e, {
                        key: "$input",
                        borderColor: "$highlight1",
                        inset: !0
                    }),
                    $focusStyle: () => e => nY(e, {
                        key: "$focus",
                        borderColor: "$accent2"
                    }),
                    $hoverStyle: () => e => nY(e, {
                        key: "$hover",
                        borderColor: "$accent1",
                        inset: !0
                    }),
                    $activeStyle: () => e => nY(e, {
                        key: "$active",
                        borderColor: "$accent1",
                        inset: !0
                    })
                },
                {
                    styled: nX,
                    css: nQ,
                    createTheme: nJ,
                    globalCss: n0,
                    keyframes: n1
                } = (e => {
                    let t = (e => {
                        let t = !1,
                            r = eR(e, e => {
                                t = !0;
                                let r = "prefix" in (e = "object" == typeof e && e || {}) ? String(e.prefix) : "",
                                    n = "object" == typeof e.media && e.media || {},
                                    i = "object" == typeof e.root ? e.root || null : globalThis.document || null,
                                    o = "object" == typeof e.theme && e.theme || {},
                                    a = {
                                        prefix: r,
                                        media: n,
                                        theme: o,
                                        themeMap: "object" == typeof e.themeMap && e.themeMap || { ...N
                                        },
                                        utils: "object" == typeof e.utils && e.utils || {}
                                    },
                                    l = ef(i),
                                    s = {
                                        css: em(a, l),
                                        globalCss: ex(a, l),
                                        keyframes: ek(a, l),
                                        createTheme: eO(a, l),
                                        reset() {
                                            l.reset(), s.theme.toString()
                                        },
                                        theme: {},
                                        sheet: l,
                                        config: a,
                                        prefix: r,
                                        getCssText: l.toString,
                                        toString: l.toString
                                    };
                                return String(s.theme = s.createTheme(o)), s
                            });
                        return t || r.reset(), r
                    })(e);
                    return t.styled = (({
                        config: e,
                        sheet: t
                    }) => eP(e, () => {
                        let r = em(e, t);
                        return (...e) => {
                            let t = r(...e),
                                n = t[U].type,
                                i = s.forwardRef((e, r) => {
                                    let i = e && e.as || n,
                                        {
                                            props: o,
                                            deferredInjector: a
                                        } = t(e);
                                    return delete o.as, o.ref = r, a ? s.createElement(s.Fragment, null, s.createElement(i, o), s.createElement(a, null)) : s.createElement(i, o)
                                });
                            return i.className = t.className, i.displayName = `Styled.${n.displayName||n.name||n}`, i.selector = t.selector, i.toString = () => t.selector, i[U] = t[U], i
                        }
                    }))(t), t
                })({
                    prefix: "leva",
                    theme: nK(),
                    utils: nf(nf({}, nZ), {}, {
                        $flex: () => ({
                            display: "flex",
                            alignItems: "center"
                        }),
                        $flexCenter: () => ({
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }),
                        $reset: () => ({
                            outline: "none",
                            fontSize: "inherit",
                            fontWeight: "inherit",
                            color: "inherit",
                            fontFamily: "inherit",
                            border: "none",
                            backgroundColor: "transparent",
                            appearance: "none"
                        }),
                        $draggable: () => ({
                            touchAction: "none",
                            WebkitUserDrag: "none",
                            userSelect: "none"
                        }),
                        $focus: e => ({
                            "&:focus": nZ.$focusStyle()(e)
                        }),
                        $focusWithin: e => ({
                            "&:focus-within": nZ.$focusStyle()(e)
                        }),
                        $hover: e => ({
                            "&:hover": nZ.$hoverStyle()(e)
                        }),
                        $active: e => ({
                            "&:active": nZ.$activeStyle()(e)
                        })
                    })
                }),
                n2 = n0({
                    ".leva__panel__dragged": {
                        WebkitUserDrag: "none",
                        userSelect: "none",
                        input: {
                            userSelect: "none"
                        },
                        "*": {
                            cursor: "ew-resize !important"
                        }
                    }
                });

            function n3(e, t) {
                let {
                    theme: r
                } = (0, s.useContext)(nW);
                if (!(e in r) || !(t in r[e])) return r9(i.THEME_ERROR, e, t), "";
                let n = t;
                for (;;) {
                    let t = r[e][n];
                    if ("string" != typeof t || "$" !== t.charAt(0)) return t;
                    n = t.substr(1)
                }
            }
            let n5 = nX("input", {
                    $reset: "",
                    padding: "0 $sm",
                    width: 0,
                    minWidth: 0,
                    flex: 1,
                    height: "100%",
                    variants: {
                        levaType: {
                            number: {
                                textAlign: "right"
                            }
                        },
                        as: {
                            textarea: {
                                padding: "$sm"
                            }
                        }
                    }
                }),
                n4 = nX("div", {
                    $draggable: "",
                    height: "100%",
                    $flexCenter: "",
                    position: "relative",
                    padding: "0 $xs",
                    fontSize: "0.8em",
                    opacity: .8,
                    cursor: "default",
                    touchAction: "none",
                    [`& + ${n5}`]: {
                        paddingLeft: 0
                    }
                }),
                n6 = nX(n4, {
                    cursor: "ew-resize",
                    marginRight: "-$xs",
                    textTransform: "uppercase",
                    opacity: .3,
                    "&:hover": {
                        opacity: 1
                    },
                    variants: {
                        dragging: {
                            true: {
                                backgroundColor: "$accent2",
                                opacity: 1
                            }
                        }
                    }
                }),
                n8 = nX("div", {
                    $flex: "",
                    position: "relative",
                    borderRadius: "$sm",
                    overflow: "hidden",
                    color: "inherit",
                    height: "$rowHeight",
                    backgroundColor: "$elevation3",
                    $inputStyle: "$elevation1",
                    $hover: "",
                    $focusWithin: "",
                    variants: {
                        textArea: {
                            true: {
                                height: "auto"
                            }
                        }
                    }
                }),
                n7 = ["innerLabel", "value", "onUpdate", "onChange", "onKeyDown", "type", "id", "inputType", "rows"],
                n9 = ["onUpdate"];

            function ie(e) {
                let {
                    innerLabel: t,
                    value: r,
                    onUpdate: n,
                    onChange: i,
                    onKeyDown: o,
                    type: a,
                    id: l,
                    inputType: u = "text",
                    rows: c = 0
                } = e, f = r6(e, n7), {
                    id: d,
                    emitOnEditStart: h,
                    emitOnEditEnd: p,
                    disabled: m
                } = nH(), g = (0, s.useRef)(null), v = c > 0, b = (0, s.useCallback)(e => t => {
                    e(t.currentTarget.value)
                }, []);
                s.useEffect(() => {
                    let e = g.current,
                        t = b(e => {
                            n(e), p()
                        });
                    return null == e || e.addEventListener("blur", t), () => null == e ? void 0 : e.removeEventListener("blur", t)
                }, [b, n, p]);
                let y = (0, s.useCallback)(e => {
                        "Enter" === e.key && b(n)(e)
                    }, [b, n]),
                    w = Object.assign({
                        as: v ? "textarea" : "input"
                    }, v ? {
                        rows: c
                    } : {}, f);
                return s.createElement(n8, {
                    textArea: v
                }, t && "string" == typeof t ? s.createElement(n4, null, t) : t, s.createElement(n5, nB({
                    levaType: a,
                    ref: g,
                    id: l || d,
                    type: u,
                    autoComplete: "off",
                    spellCheck: "false",
                    value: r,
                    onChange: b(i),
                    onFocus: () => h(),
                    onKeyPress: y,
                    onKeyDown: o,
                    disabled: m
                }, w)))
            }

            function it(e) {
                let {
                    onUpdate: t
                } = e, r = r6(e, n9), n = (0, s.useCallback)(e => t(nh(e)), [t]), i = (0, s.useCallback)(e => {
                    let r = "ArrowUp" === e.key ? 1 : "ArrowDown" === e.key ? -1 : 0;
                    if (r) {
                        e.preventDefault();
                        let n = e.altKey ? .1 : e.shiftKey ? 10 : 1;
                        t(e => parseFloat(e) + r * n)
                    }
                }, [t]);
                return s.createElement(ie, nB({}, r, {
                    onUpdate: n,
                    onKeyDown: i,
                    type: "number"
                }))
            }
            let ir = nX("div", {}),
                ii = nX("div", {
                    position: "relative",
                    background: "$elevation2",
                    transition: "height 300ms ease",
                    variants: {
                        fill: {
                            true: {},
                            false: {}
                        },
                        flat: {
                            false: {},
                            true: {}
                        },
                        isRoot: {
                            true: {},
                            false: {
                                paddingLeft: "$md",
                                "&::after": {
                                    content: '""',
                                    position: "absolute",
                                    left: 0,
                                    top: 0,
                                    width: "$borderWidths$folder",
                                    height: "100%",
                                    backgroundColor: "$folderWidgetColor",
                                    opacity: .4,
                                    transform: "translateX(-50%)"
                                }
                            }
                        }
                    },
                    compoundVariants: [{
                        isRoot: !0,
                        fill: !1,
                        css: {
                            overflowY: "auto",
                            maxHeight: "calc(100vh - 20px - $$titleBarHeight)"
                        }
                    }, {
                        isRoot: !0,
                        flat: !1,
                        css: {
                            borderRadius: "$lg"
                        }
                    }]
                }),
                io = nX("div", {
                    $flex: "",
                    color: "$folderTextColor",
                    userSelect: "none",
                    cursor: "pointer",
                    height: "$folderTitleHeight",
                    fontWeight: "$folder",
                    "> svg": {
                        marginLeft: -4,
                        marginRight: 4,
                        cursor: "pointer",
                        fill: "$folderWidgetColor",
                        opacity: .6
                    },
                    "&:hover > svg": {
                        fill: "$folderWidgetColor"
                    },
                    [`&:hover + ${ii}::after`]: {
                        opacity: .6
                    },
                    [`${ir}:hover > & + ${ii}::after`]: {
                        opacity: .6
                    },
                    [`${ir}:hover > & > svg`]: {
                        opacity: 1
                    }
                }),
                ia = nX("div", {
                    position: "relative",
                    display: "grid",
                    gridTemplateColumns: "100%",
                    rowGap: "$rowGap",
                    transition: "opacity 250ms ease",
                    variants: {
                        toggled: {
                            true: {
                                opacity: 1,
                                transitionDelay: "250ms"
                            },
                            false: {
                                opacity: 0,
                                transitionDelay: "0ms",
                                pointerEvents: "none"
                            }
                        },
                        isRoot: {
                            true: {
                                "& > div": {
                                    paddingLeft: "$md",
                                    paddingRight: "$md"
                                },
                                "& > div:first-of-type": {
                                    paddingTop: "$sm"
                                },
                                "& > div:last-of-type": {
                                    paddingBottom: "$sm"
                                },
                                [`> ${ir}:not(:first-of-type)`]: {
                                    paddingTop: "$sm",
                                    marginTop: "$md",
                                    borderTop: "$borderWidths$folder solid $colors$elevation1"
                                }
                            }
                        }
                    }
                }),
                il = nX("div", {
                    position: "relative",
                    zIndex: 100,
                    display: "grid",
                    rowGap: "$rowGap",
                    gridTemplateRows: "minmax($sizes$rowHeight, max-content)",
                    alignItems: "center",
                    color: "$highlight2",
                    [`${ia} > &`]: {
                        "&:first-of-type": {
                            marginTop: "$rowGap"
                        },
                        "&:last-of-type": {
                            marginBottom: "$rowGap"
                        }
                    },
                    variants: {
                        disabled: {
                            true: {
                                pointerEvents: "none"
                            },
                            false: {
                                "&:hover,&:focus-within": {
                                    color: "$highlight3"
                                }
                            }
                        }
                    }
                }),
                is = nX(il, {
                    gridTemplateColumns: "auto $sizes$controlWidth",
                    columnGap: "$colGap"
                }),
                iu = nX("div", {
                    $flex: "",
                    height: "100%",
                    position: "relative",
                    overflow: "hidden",
                    "& > div": {
                        marginLeft: "$colGap",
                        padding: "0 $xs",
                        opacity: .4
                    },
                    "& > div:hover": {
                        opacity: .8
                    },
                    "& > div > svg": {
                        display: "none",
                        cursor: "pointer",
                        width: 13,
                        minWidth: 13,
                        height: 13,
                        backgroundColor: "$elevation2"
                    },
                    "&:hover > div > svg": {
                        display: "block"
                    },
                    variants: {
                        align: {
                            top: {
                                height: "100%",
                                alignItems: "flex-start",
                                paddingTop: "$sm"
                            }
                        }
                    }
                }),
                ic = nX("input", {
                    $reset: "",
                    height: 0,
                    width: 0,
                    opacity: 0,
                    margin: 0,
                    "& + label": {
                        position: "relative",
                        $flexCenter: "",
                        height: "100%",
                        userSelect: "none",
                        cursor: "pointer",
                        paddingLeft: 2,
                        paddingRight: "$sm",
                        pointerEvents: "auto"
                    },
                    "& + label:after": {
                        content: '""',
                        width: 6,
                        height: 6,
                        backgroundColor: "$elevation3",
                        borderRadius: "50%",
                        $activeStyle: ""
                    },
                    "&:focus + label:after": {
                        $focusStyle: ""
                    },
                    "& + label:active:after": {
                        backgroundColor: "$accent1",
                        $focusStyle: ""
                    },
                    "&:checked + label:after": {
                        backgroundColor: "$accent1"
                    }
                }),
                id = nX("label", {
                    fontWeight: "$label",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    "& > svg": {
                        display: "block"
                    }
                }),
                ih = nX("div", {
                    opacity: 1,
                    variants: {
                        disabled: {
                            true: {
                                opacity: .6,
                                pointerEvents: "none",
                                [`& ${id}`]: {
                                    pointerEvents: "auto"
                                }
                            }
                        }
                    }
                }),
                ip = nX("div", {
                    position: "fixed",
                    top: 0,
                    bottom: 0,
                    right: 0,
                    left: 0,
                    zIndex: 1e3,
                    userSelect: "none"
                }),
                im = nX("div", {
                    background: "$toolTipBackground",
                    fontFamily: "$sans",
                    fontSize: "$toolTip",
                    padding: "$xs $sm",
                    color: "$toolTipText",
                    borderRadius: "$xs",
                    boxShadow: "$level2",
                    maxWidth: 260
                }),
                ig = nX(r5, {
                    fill: "$toolTipBackground"
                });

            function iv({
                children: e
            }) {
                let {
                    className: t
                } = (0, s.useContext)(nW);
                return s.createElement(b, {
                    className: t
                }, e)
            }
            let ib = ["align"];

            function iy() {
                let {
                    id: e,
                    disable: t,
                    disabled: r
                } = nH();
                return s.createElement(s.Fragment, null, s.createElement(ic, {
                    id: e + "__disable",
                    type: "checkbox",
                    checked: !r,
                    onChange: () => t(!r)
                }), s.createElement("label", {
                    htmlFor: e + "__disable"
                }))
            }

            function iw(e) {
                let {
                    id: t,
                    optional: r,
                    hint: n
                } = nH(), i = e.htmlFor || (t ? {
                    htmlFor: t
                } : null), o = n || "string" != typeof e.children ? null : {
                    title: e.children
                };
                return s.createElement(s.Fragment, null, r && s.createElement(iy, null), void 0 !== n ? s.createElement(r4, null, s.createElement(rY, {
                    asChild: !0
                }, s.createElement(id, nB({}, i, e))), s.createElement(rJ, {
                    side: "top",
                    sideOffset: 2
                }, s.createElement(im, null, n, s.createElement(ig, null)))) : s.createElement(id, nB({}, i, o, e)))
            }

            function iE(e) {
                let {
                    align: t
                } = e, r = r6(e, ib), {
                    value: n,
                    label: o,
                    key: a,
                    disabled: l
                } = nH(), {
                    hideCopyButton: u
                } = (0, s.useContext)(nq), c = !u && void 0 !== a, [f, d] = (0, s.useState)(!1), h = async () => {
                    try {
                        await navigator.clipboard.writeText(JSON.stringify({
                            [a]: null != n ? n : ""
                        })), d(!0)
                    } catch (e) {
                        r9(i.CLIPBOARD_ERROR, {
                            [a]: n
                        })
                    }
                };
                return s.createElement(iu, {
                    align: t,
                    onPointerLeave: () => d(!1)
                }, s.createElement(iw, r), c && !l && s.createElement("div", {
                    title: `Click to copy ${"string"==typeof o?o:a} value`
                }, f ? s.createElement("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 20 20",
                    fill: "currentColor"
                }, s.createElement("path", {
                    d: "M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"
                }), s.createElement("path", {
                    fillRule: "evenodd",
                    d: "M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
                    clipRule: "evenodd"
                })) : s.createElement("svg", {
                    onClick: h,
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 20 20",
                    fill: "currentColor"
                }, s.createElement("path", {
                    d: "M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z"
                }), s.createElement("path", {
                    d: "M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z"
                }))))
            }
            let ix = ["toggled"],
                iS = nX("svg", {
                    fill: "currentColor",
                    transition: "transform 350ms ease, fill 250ms ease"
                });

            function ik(e) {
                let {
                    toggled: t
                } = e, r = r6(e, ix);
                return s.createElement(iS, nB({
                    width: "9",
                    height: "5",
                    viewBox: "0 0 9 5",
                    xmlns: "http://www.w3.org/2000/svg",
                    style: {
                        transform: `rotate(${t?0:-90}deg)`
                    }
                }, r), s.createElement("path", {
                    d: "M3.8 4.4c.4.3 1 .3 1.4 0L8 1.7A1 1 0 007.4 0H1.6a1 1 0 00-.7 1.7l3 2.7z"
                }))
            }
            let i_ = ["input"];

            function iC(e) {
                let {
                    input: t
                } = e, r = r6(e, i_);
                return t ? s.createElement(is, r) : s.createElement(il, r)
            }

            function iO({
                value: e,
                type: t,
                settings: r,
                setValue: n
            }) {
                let [i, o] = (0, s.useState)(nu(t, e, r)), a = (0, s.useRef)(e), l = (0, s.useRef)(r);
                l.current = r;
                let u = (0, s.useCallback)(e => o(nu(t, e, l.current)), [t]),
                    c = (0, s.useCallback)(e => {
                        try {
                            n(e)
                        } catch (r) {
                            let {
                                type: e,
                                previousValue: t
                            } = r;
                            if ("LEVA_ERROR" !== e) throw r;
                            u(t)
                        }
                    }, [u, n]);
                return (0, s.useEffect)(() => {
                    w(e, a.current) || u(e), a.current = e
                }, [e, u]), {
                    displayValue: i,
                    onChange: o,
                    onUpdate: c
                }
            }

            function iR(e, t) {
                var r;
                let {
                    emitOnEditStart: n,
                    emitOnEditEnd: i
                } = nH();
                return r = t => {
                        t.first && (document.body.classList.add("leva__panel__dragged"), null == n || n());
                        let r = e(t);
                        return t.last && (document.body.classList.remove("leva__panel__dragged"), null == i || i()), r
                    }, e7.set(te, tt), e9.set(te, tr),
                    function(e, t = {}, r, n) {
                        let i = s.useMemo(() => new ts(e), []);
                        if (i.applyHandlers(e, void 0), i.applyConfig(t, r), s.useEffect(i.effect.bind(i)), s.useEffect(() => i.clean.bind(i), []), void 0 === t.target) return i.bind.bind(i)
                    }({
                        drag: r
                    }, t || {}, "drag")
            }

            function iP() {
                let e = (0, s.useRef)(null),
                    t = (0, s.useRef)({
                        x: 0,
                        y: 0
                    }),
                    r = (0, s.useCallback)(r => {
                        Object.assign(t.current, r), e.current && (e.current.style.transform = `translate3d(${t.current.x}px, ${t.current.y}px, 0)`)
                    }, []);
                return [e, r]
            }
            let iT = ["__refCount"],
                iM = (e, t) => e[t] ? r6(e[t], iT) : null,
                i$ = nX("div", {
                    variants: {
                        hasRange: {
                            true: {
                                position: "relative",
                                display: "grid",
                                gridTemplateColumns: "auto $sizes$numberInputMinWidth",
                                columnGap: "$colGap",
                                alignItems: "center"
                            }
                        }
                    }
                }),
                iA = nX("div", {
                    position: "relative",
                    width: "100%",
                    height: 2,
                    borderRadius: "$xs",
                    backgroundColor: "$elevation1"
                }),
                iI = nX("div", {
                    position: "absolute",
                    width: "$scrubberWidth",
                    height: "$scrubberHeight",
                    borderRadius: "$xs",
                    boxShadow: "0 0 0 2px $colors$elevation2",
                    backgroundColor: "$accent2",
                    cursor: "pointer",
                    $active: "none $accent1",
                    $hover: "none $accent3",
                    variants: {
                        position: {
                            left: {
                                borderTopRightRadius: 0,
                                borderBottomRightRadius: 0,
                                transform: "translateX(calc(-0.5 * ($sizes$scrubberWidth + 4px)))"
                            },
                            right: {
                                borderTopLeftRadius: 0,
                                borderBottomLeftRadius: 0,
                                transform: "translateX(calc(0.5 * ($sizes$scrubberWidth + 4px)))"
                            }
                        }
                    }
                }),
                ij = nX("div", {
                    position: "relative",
                    $flex: "",
                    height: "100%",
                    cursor: "pointer",
                    touchAction: "none"
                }),
                iD = nX("div", {
                    position: "absolute",
                    height: "100%",
                    backgroundColor: "$accent2"
                });

            function iL({
                value: e,
                min: t,
                max: r,
                onDrag: n,
                step: i,
                initialValue: o
            }) {
                let a = (0, s.useRef)(null),
                    l = (0, s.useRef)(null),
                    u = (0, s.useRef)(0),
                    c = n3("sizes", "scrubberWidth"),
                    f = iR(({
                        event: s,
                        first: f,
                        xy: [d],
                        movement: [h],
                        memo: p
                    }) => {
                        if (f) {
                            let {
                                width: n,
                                left: i
                            } = a.current.getBoundingClientRect();
                            u.current = n - parseFloat(c), p = (null == s ? void 0 : s.target) === l.current ? e : nv((d - i) / n, t, r)
                        }
                        return n(nN(p + nv(h / u.current, 0, r - t), {
                            step: i,
                            initialValue: o
                        })), p
                    }),
                    d = ng(e, t, r);
                return s.createElement(ij, nB({
                    ref: a
                }, f()), s.createElement(iA, null, s.createElement(iD, {
                    style: {
                        left: 0,
                        right: `${(1-d)*100}%`
                    }
                })), s.createElement(iI, {
                    ref: l,
                    style: {
                        left: `calc(${d} * (100% - ${c}))`
                    }
                }))
            }
            let iz = s.memo(({
                label: e,
                onUpdate: t,
                step: r,
                innerLabelTrim: n
            }) => {
                let [i, o] = (0, s.useState)(!1), a = iR(({
                    active: e,
                    delta: [n],
                    event: i,
                    memo: a = 0
                }) => (o(e), Math.abs(a += n / 2) >= 1 && (t(e => parseFloat(e) + Math.floor(a) * r * nI(i)), a = 0), a));
                return s.createElement(n6, nB({
                    dragging: i,
                    title: e.length > 1 ? e : ""
                }, a()), e.slice(0, n))
            });

            function iN({
                label: e,
                id: t,
                displayValue: r,
                onUpdate: n,
                onChange: i,
                settings: o,
                innerLabelTrim: a = 1
            }) {
                let l = a > 0 && s.createElement(iz, {
                    label: e,
                    step: o.step,
                    onUpdate: n,
                    innerLabelTrim: a
                });
                return s.createElement(it, {
                    id: t,
                    value: String(r),
                    onUpdate: n,
                    onChange: i,
                    innerLabel: l
                })
            }
            let {
                sanitizeStep: iF
            } = nF;
            var iB = nf({
                    component: function() {
                        let e = nH(),
                            {
                                label: t,
                                value: r,
                                onUpdate: n,
                                settings: i,
                                id: o
                            } = e,
                            {
                                min: a,
                                max: l
                            } = i,
                            u = l !== 1 / 0 && a !== -1 / 0;
                        return s.createElement(iC, {
                            input: !0
                        }, s.createElement(iE, null, t), s.createElement(i$, {
                            hasRange: u
                        }, u && s.createElement(iL, nB({
                            value: parseFloat(r),
                            onDrag: n
                        }, i)), s.createElement(iN, nB({}, e, {
                            id: o,
                            label: "value",
                            innerLabelTrim: u ? 0 : 1
                        }))))
                    }
                }, r6(nF, ["sanitizeStep"])),
                iU = Object.freeze({
                    __proto__: null,
                    schema: (e, t) => P().schema({
                        options: P().passesAnyOf(P().object(), P().array())
                    }).test(t),
                    sanitize: (e, {
                        values: t
                    }) => {
                        if (0 > t.indexOf(e)) throw Error("Selected value doesn't match Select options");
                        return e
                    },
                    format: (e, {
                        values: t
                    }) => t.indexOf(e),
                    normalize: e => {
                        let t, r, {
                            value: n,
                            options: i
                        } = e;
                        return Array.isArray(i) ? (r = i, t = i.map(e => String(e))) : (r = Object.values(i), t = Object.keys(i)), "value" in e ? r.includes(n) || (t.unshift(String(n)), r.unshift(n)) : n = r[0], Object.values(i).includes(n) || (i[String(n)] = n), {
                            value: n,
                            settings: {
                                keys: t,
                                values: r
                            }
                        }
                    }
                });
            let iH = nX("div", {
                    $flexCenter: "",
                    position: "relative",
                    "> svg": {
                        pointerEvents: "none",
                        position: "absolute",
                        right: "$md"
                    }
                }),
                iW = nX("select", {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    opacity: 0
                }),
                iV = nX("div", {
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    height: "$rowHeight",
                    backgroundColor: "$elevation3",
                    borderRadius: "$sm",
                    padding: "0 $sm",
                    cursor: "pointer",
                    [`${iW}:focus + &`]: {
                        $focusStyle: ""
                    },
                    [`${iW}:hover + &`]: {
                        $hoverStyle: ""
                    }
                });

            function iq({
                displayValue: e,
                value: t,
                onUpdate: r,
                id: n,
                settings: i,
                disabled: o
            }) {
                let {
                    keys: a,
                    values: l
                } = i, u = (0, s.useRef)();
                return t === l[e] && (u.current = a[e]), s.createElement(iH, null, s.createElement(iW, {
                    id: n,
                    value: e,
                    onChange: e => r(l[Number(e.currentTarget.value)]),
                    disabled: o
                }, a.map((e, t) => s.createElement("option", {
                    key: e,
                    value: t
                }, e))), s.createElement(iV, null, u.current), s.createElement(ik, {
                    toggled: !0
                }))
            }
            var iG = nf({
                    component: function() {
                        let {
                            label: e,
                            value: t,
                            displayValue: r,
                            onUpdate: n,
                            id: i,
                            disabled: o,
                            settings: a
                        } = nH();
                        return s.createElement(iC, {
                            input: !0
                        }, s.createElement(iE, null, e), s.createElement(iq, {
                            id: i,
                            value: t,
                            displayValue: r,
                            onUpdate: n,
                            settings: a,
                            disabled: o
                        }))
                    }
                }, iU),
                iK = Object.freeze({
                    __proto__: null,
                    schema: e => P().string().test(e),
                    sanitize: e => {
                        if ("string" != typeof e) throw Error("Invalid string");
                        return e
                    },
                    normalize: ({
                        value: e,
                        editable: t = !0,
                        rows: r = !1
                    }) => ({
                        value: e,
                        settings: {
                            editable: t,
                            rows: "number" == typeof r ? r : r ? 5 : 0
                        }
                    })
                });
            let iY = ["displayValue", "onUpdate", "onChange", "editable"],
                iZ = nX("div", {
                    whiteSpace: "pre-wrap"
                });

            function iX(e) {
                let {
                    displayValue: t,
                    onUpdate: r,
                    onChange: n,
                    editable: i = !0
                } = e, o = r6(e, iY);
                return i ? s.createElement(ie, nB({
                    value: t,
                    onUpdate: r,
                    onChange: n
                }, o)) : s.createElement(iZ, null, t)
            }
            var iQ = nf({
                    component: function() {
                        let {
                            label: e,
                            settings: t,
                            displayValue: r,
                            onUpdate: n,
                            onChange: i
                        } = nH();
                        return s.createElement(iC, {
                            input: !0
                        }, s.createElement(iE, null, e), s.createElement(iX, nB({
                            displayValue: r,
                            onUpdate: n,
                            onChange: i
                        }, t)))
                    }
                }, iK),
                iJ = Object.freeze({
                    __proto__: null,
                    schema: e => P().boolean().test(e),
                    sanitize: e => {
                        if ("boolean" != typeof e) throw Error("Invalid boolean");
                        return e
                    }
                });
            let i0 = nX("div", {
                position: "relative",
                $flex: "",
                height: "$rowHeight",
                input: {
                    $reset: "",
                    height: 0,
                    width: 0,
                    opacity: 0,
                    margin: 0
                },
                label: {
                    position: "relative",
                    $flexCenter: "",
                    userSelect: "none",
                    cursor: "pointer",
                    height: "$checkboxSize",
                    width: "$checkboxSize",
                    backgroundColor: "$elevation3",
                    borderRadius: "$sm",
                    $hover: ""
                },
                "input:focus + label": {
                    $focusStyle: ""
                },
                "input:focus:checked + label, input:checked + label:hover": {
                    $hoverStyle: "$accent3"
                },
                "input + label:active": {
                    backgroundColor: "$accent1"
                },
                "input:checked + label:active": {
                    backgroundColor: "$accent1"
                },
                "label > svg": {
                    display: "none",
                    width: "90%",
                    height: "90%",
                    stroke: "$highlight3"
                },
                "input:checked + label": {
                    backgroundColor: "$accent2"
                },
                "input:checked + label > svg": {
                    display: "block"
                }
            });

            function i1({
                value: e,
                onUpdate: t,
                id: r,
                disabled: n
            }) {
                return s.createElement(i0, null, s.createElement("input", {
                    id: r,
                    type: "checkbox",
                    checked: e,
                    onChange: e => t(e.currentTarget.checked),
                    disabled: n
                }), s.createElement("label", {
                    htmlFor: r
                }, s.createElement("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    fill: "none",
                    viewBox: "0 0 24 24"
                }, s.createElement("path", {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: 2,
                    d: "M5 13l4 4L19 7"
                }))))
            }
            var i2 = nf({
                component: function() {
                    let {
                        label: e,
                        value: t,
                        onUpdate: r,
                        disabled: n,
                        id: i
                    } = nH();
                    return s.createElement(iC, {
                        input: !0
                    }, s.createElement(iE, null, e), s.createElement(i1, {
                        value: t,
                        onUpdate: r,
                        id: i,
                        disabled: n
                    }))
                }
            }, iJ);
            let i3 = ["locked"];

            function i5({
                value: e,
                id: t,
                valueKey: r,
                settings: n,
                onUpdate: i,
                innerLabelTrim: o
            }) {
                let a = (0, s.useRef)(e[r]);
                a.current = e[r];
                let l = (0, s.useCallback)(e => i({
                        [r]: n$({
                            type: "NUMBER",
                            value: a.current,
                            settings: n
                        }, e)
                    }), [i, n, r]),
                    u = iO({
                        type: "NUMBER",
                        value: e[r],
                        settings: n,
                        setValue: l
                    });
                return s.createElement(iN, {
                    id: t,
                    label: r,
                    value: e[r],
                    displayValue: u.displayValue,
                    onUpdate: u.onUpdate,
                    onChange: u.onChange,
                    settings: n,
                    innerLabelTrim: o
                })
            }
            let i4 = nX("div", {
                display: "grid",
                columnGap: "$colGap",
                gridAutoFlow: "column dense",
                alignItems: "center",
                variants: {
                    withLock: {
                        true: {
                            gridTemplateColumns: "10px auto",
                            "> svg": {
                                cursor: "pointer"
                            }
                        }
                    }
                }
            });

            function i6(e) {
                let {
                    locked: t
                } = e, r = r6(e, i3);
                return s.createElement("svg", nB({
                    width: "10",
                    height: "10",
                    viewBox: "0 0 15 15",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg"
                }, r), t ? s.createElement("path", {
                    d: "M5 4.63601C5 3.76031 5.24219 3.1054 5.64323 2.67357C6.03934 2.24705 6.64582 1.9783 7.5014 1.9783C8.35745 1.9783 8.96306 2.24652 9.35823 2.67208C9.75838 3.10299 10 3.75708 10 4.63325V5.99999H5V4.63601ZM4 5.99999V4.63601C4 3.58148 4.29339 2.65754 4.91049 1.99307C5.53252 1.32329 6.42675 0.978302 7.5014 0.978302C8.57583 0.978302 9.46952 1.32233 10.091 1.99162C10.7076 2.65557 11 3.57896 11 4.63325V5.99999H12C12.5523 5.99999 13 6.44771 13 6.99999V13C13 13.5523 12.5523 14 12 14H3C2.44772 14 2 13.5523 2 13V6.99999C2 6.44771 2.44772 5.99999 3 5.99999H4ZM3 6.99999H12V13H3V6.99999Z",
                    fill: "currentColor",
                    fillRule: "evenodd",
                    clipRule: "evenodd"
                }) : s.createElement("path", {
                    d: "M9 3.63601C9 2.76044 9.24207 2.11211 9.64154 1.68623C10.0366 1.26502 10.6432 1 11.5014 1C12.4485 1 13.0839 1.30552 13.4722 1.80636C13.8031 2.23312 14 2.84313 14 3.63325H15C15 2.68242 14.7626 1.83856 14.2625 1.19361C13.6389 0.38943 12.6743 0 11.5014 0C10.4294 0 9.53523 0.337871 8.91218 1.0021C8.29351 1.66167 8 2.58135 8 3.63601V6H1C0.447715 6 0 6.44772 0 7V13C0 13.5523 0.447715 14 1 14H10C10.5523 14 11 13.5523 11 13V7C11 6.44772 10.5523 6 10 6H9V3.63601ZM1 7H10V13H1V7Z",
                    fill: "currentColor",
                    fillRule: "evenodd",
                    clipRule: "evenodd"
                }))
            }

            function i8({
                value: e,
                onUpdate: t,
                settings: r,
                innerLabelTrim: n
            }) {
                let {
                    id: i,
                    setSettings: o
                } = nH(), {
                    lock: a,
                    locked: l
                } = r;
                return s.createElement(i4, {
                    withLock: a
                }, a && s.createElement(i6, {
                    locked: l,
                    onClick: () => o({
                        locked: !l
                    })
                }), Object.keys(e).map((o, a) => s.createElement(i5, {
                    id: 0 === a ? i : `${i}.${o}`,
                    key: o,
                    valueKey: o,
                    value: e,
                    settings: r[o],
                    onUpdate: t,
                    innerLabelTrim: n
                })))
            }
            let i7 = (e, t) => {
                    let r = {},
                        n = 0,
                        i = 1 / 0;
                    for (let o in Object.entries(e).forEach(([e, o]) => {
                            r[e] = nz(nf({
                                value: o
                            }, t[e])).settings, n = Math.max(n, r[e].step), i = Math.min(i, r[e].pad)
                        }), r) {
                        let {
                            step: e,
                            min: a,
                            max: l
                        } = t[o] || {};
                        isFinite(e) || isFinite(a) && isFinite(l) || (r[o].step = n, r[o].pad = i)
                    }
                    return r
                },
                i9 = ["lock"],
                oe = ["value"];

            function ot(e, t, r) {
                return (Array.isArray(e) ? "array" : "object") === t ? e : "array" === t ? Object.values(e) : e.reduce((e, t, n) => Object.assign(e, {
                    [r[n]]: t
                }), {})
            }
            let or = (e, t, r) => {
                    let n = ot(e, "object", t.keys);
                    for (let e in n) n[e] = nL(n[e], t[e]);
                    let i = Object.keys(n),
                        o = {};
                    if (i.length === t.keys.length) o = n;
                    else {
                        let e = ot(r, "object", t.keys);
                        if (1 === i.length && t.locked) {
                            let t = i[0],
                                r = n[t],
                                a = e[t],
                                l = 0 !== a ? r / a : 1;
                            for (let n in e) n === t ? o[t] = r : o[n] = e[n] * l
                        } else o = nf(nf({}, e), n)
                    }
                    return ot(o, t.format, t.keys)
                },
                on = (e, t) => ot(e, "object", t.keys),
                oi = e => !!e && ("step" in e || "min" in e || "max" in e);

            function oo(e) {
                return {
                    schema: function(e) {
                        let t = P().array().length(e).every.number(),
                            r = t => {
                                if (!t || "object" != typeof t) return !1;
                                let r = Object.values(t);
                                return r.length === e && r.every(e => isFinite(e))
                            };
                        return e => t.test(e) || r(e)
                    }(e.length),
                    normalize: t => {
                        let {
                            value: r
                        } = t;
                        return function(e, t, r = []) {
                            let {
                                lock: n = !1
                            } = t, i = r6(t, i9), o = Array.isArray(e) ? "array" : "object", a = "object" === o ? Object.keys(e) : r, l = ot(e, "object", a), s = i7(l, oi(i) ? a.reduce((e, t) => Object.assign(e, {
                                [t]: i
                            }), {}) : i);
                            return {
                                value: "array" === o ? e : l,
                                settings: nf(nf({}, s), {}, {
                                    format: o,
                                    keys: a,
                                    lock: n,
                                    locked: !1
                                })
                            }
                        }(r, r6(t, oe), e)
                    },
                    format: (e, t) => on(e, t),
                    sanitize: (e, t, r) => or(e, t, r)
                }
            }
            var oa = {
                    grad: .9,
                    turn: 360,
                    rad: 360 / (2 * Math.PI)
                },
                ol = function(e) {
                    return "string" == typeof e ? e.length > 0 : "number" == typeof e
                },
                os = function(e, t, r) {
                    return void 0 === t && (t = 0), void 0 === r && (r = Math.pow(10, t)), Math.round(r * e) / r + 0
                },
                ou = function(e, t, r) {
                    return void 0 === t && (t = 0), void 0 === r && (r = 1), e > r ? r : e > t ? e : t
                },
                oc = function(e) {
                    return (e = isFinite(e) ? e % 360 : 0) > 0 ? e : e + 360
                },
                of = function(e) {
                    return {
                        r: ou(e.r, 0, 255),
                        g: ou(e.g, 0, 255),
                        b: ou(e.b, 0, 255),
                        a: ou(e.a)
                    }
                },
                od = function(e) {
                    return {
                        r: os(e.r),
                        g: os(e.g),
                        b: os(e.b),
                        a: os(e.a, 3)
                    }
                },
                oh = /^#([0-9a-f]{3,8})$/i,
                op = function(e) {
                    var t = e.toString(16);
                    return t.length < 2 ? "0" + t : t
                },
                om = function(e) {
                    var t = e.r,
                        r = e.g,
                        n = e.b,
                        i = e.a,
                        o = Math.max(t, r, n),
                        a = o - Math.min(t, r, n),
                        l = a ? o === t ? (r - n) / a : o === r ? 2 + (n - t) / a : 4 + (t - r) / a : 0;
                    return {
                        h: 60 * (l < 0 ? l + 6 : l),
                        s: o ? a / o * 100 : 0,
                        v: o / 255 * 100,
                        a: i
                    }
                },
                og = function(e) {
                    var t = e.h,
                        r = e.s,
                        n = e.v,
                        i = e.a;
                    t = t / 360 * 6, r /= 100, n /= 100;
                    var o = Math.floor(t),
                        a = n * (1 - r),
                        l = n * (1 - (t - o) * r),
                        s = n * (1 - (1 - t + o) * r),
                        u = o % 6;
                    return {
                        r: 255 * [n, l, a, a, s, n][u],
                        g: 255 * [s, n, n, l, a, a][u],
                        b: 255 * [a, a, s, n, n, l][u],
                        a: i
                    }
                },
                ov = function(e) {
                    return {
                        h: oc(e.h),
                        s: ou(e.s, 0, 100),
                        l: ou(e.l, 0, 100),
                        a: ou(e.a)
                    }
                },
                ob = function(e) {
                    return {
                        h: os(e.h),
                        s: os(e.s),
                        l: os(e.l),
                        a: os(e.a, 3)
                    }
                },
                oy = function(e) {
                    var t, r;
                    return og((t = e.s, {
                        h: e.h,
                        s: (t *= ((r = e.l) < 50 ? r : 100 - r) / 100) > 0 ? 2 * t / (r + t) * 100 : 0,
                        v: r + t,
                        a: e.a
                    }))
                },
                ow = function(e) {
                    var t, r, n, i;
                    return {
                        h: (t = om(e)).h,
                        s: (i = (200 - (r = t.s)) * (n = t.v) / 100) > 0 && i < 200 ? r * n / 100 / (i <= 100 ? i : 200 - i) * 100 : 0,
                        l: i / 2,
                        a: t.a
                    }
                },
                oE = /^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s*,\s*([+-]?\d*\.?\d+)%\s*,\s*([+-]?\d*\.?\d+)%\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,
                ox = /^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s+([+-]?\d*\.?\d+)%\s+([+-]?\d*\.?\d+)%\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,
                oS = /^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,
                ok = /^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,
                o_ = {
                    string: [
                        [function(e) {
                            var t = oh.exec(e);
                            return t ? (e = t[1]).length <= 4 ? {
                                r: parseInt(e[0] + e[0], 16),
                                g: parseInt(e[1] + e[1], 16),
                                b: parseInt(e[2] + e[2], 16),
                                a: 4 === e.length ? os(parseInt(e[3] + e[3], 16) / 255, 2) : 1
                            } : 6 === e.length || 8 === e.length ? {
                                r: parseInt(e.substr(0, 2), 16),
                                g: parseInt(e.substr(2, 2), 16),
                                b: parseInt(e.substr(4, 2), 16),
                                a: 8 === e.length ? os(parseInt(e.substr(6, 2), 16) / 255, 2) : 1
                            } : null : null
                        }, "hex"],
                        [function(e) {
                            var t = oS.exec(e) || ok.exec(e);
                            return t ? t[2] !== t[4] || t[4] !== t[6] ? null : of ({
                                r: Number(t[1]) / (t[2] ? 100 / 255 : 1),
                                g: Number(t[3]) / (t[4] ? 100 / 255 : 1),
                                b: Number(t[5]) / (t[6] ? 100 / 255 : 1),
                                a: void 0 === t[7] ? 1 : Number(t[7]) / (t[8] ? 100 : 1)
                            }) : null
                        }, "rgb"],
                        [function(e) {
                            var t, r, n = oE.exec(e) || ox.exec(e);
                            return n ? oy(ov({
                                h: (t = n[1], void 0 === (r = n[2]) && (r = "deg"), Number(t) * (oa[r] || 1)),
                                s: Number(n[3]),
                                l: Number(n[4]),
                                a: void 0 === n[5] ? 1 : Number(n[5]) / (n[6] ? 100 : 1)
                            })) : null
                        }, "hsl"]
                    ],
                    object: [
                        [function(e) {
                            var t = e.r,
                                r = e.g,
                                n = e.b,
                                i = e.a;
                            return ol(t) && ol(r) && ol(n) ? of ({
                                r: Number(t),
                                g: Number(r),
                                b: Number(n),
                                a: Number(void 0 === i ? 1 : i)
                            }) : null
                        }, "rgb"],
                        [function(e) {
                            var t = e.h,
                                r = e.s,
                                n = e.l,
                                i = e.a;
                            return ol(t) && ol(r) && ol(n) ? oy(ov({
                                h: Number(t),
                                s: Number(r),
                                l: Number(n),
                                a: Number(void 0 === i ? 1 : i)
                            })) : null
                        }, "hsl"],
                        [function(e) {
                            var t, r = e.h,
                                n = e.s,
                                i = e.v,
                                o = e.a;
                            return ol(r) && ol(n) && ol(i) ? og({
                                h: oc((t = {
                                    h: Number(r),
                                    s: Number(n),
                                    v: Number(i),
                                    a: Number(void 0 === o ? 1 : o)
                                }).h),
                                s: ou(t.s, 0, 100),
                                v: ou(t.v, 0, 100),
                                a: ou(t.a)
                            }) : null
                        }, "hsv"]
                    ]
                },
                oC = function(e, t) {
                    for (var r = 0; r < t.length; r++) {
                        var n = t[r][0](e);
                        if (n) return [n, t[r][1]]
                    }
                    return [null, void 0]
                },
                oO = function(e) {
                    return "string" == typeof e ? oC(e.trim(), o_.string) : "object" == typeof e && null !== e ? oC(e, o_.object) : [null, void 0]
                },
                oR = function(e, t) {
                    var r = ow(e);
                    return {
                        h: r.h,
                        s: ou(r.s + 100 * t, 0, 100),
                        l: r.l,
                        a: r.a
                    }
                },
                oP = function(e) {
                    return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3 / 255
                },
                oT = function(e, t) {
                    var r = ow(e);
                    return {
                        h: r.h,
                        s: r.s,
                        l: ou(r.l + 100 * t, 0, 100),
                        a: r.a
                    }
                },
                oM = function() {
                    function e(e) {
                        this.parsed = oO(e)[0], this.rgba = this.parsed || {
                            r: 0,
                            g: 0,
                            b: 0,
                            a: 1
                        }
                    }
                    return e.prototype.isValid = function() {
                        return null !== this.parsed
                    }, e.prototype.brightness = function() {
                        return os(oP(this.rgba), 2)
                    }, e.prototype.isDark = function() {
                        return .5 > oP(this.rgba)
                    }, e.prototype.isLight = function() {
                        return oP(this.rgba) >= .5
                    }, e.prototype.toHex = function() {
                        var e, t, r, n, i, o;
                        return t = (e = od(this.rgba)).r, r = e.g, n = e.b, o = (i = e.a) < 1 ? op(os(255 * i)) : "", "#" + op(t) + op(r) + op(n) + o
                    }, e.prototype.toRgb = function() {
                        return od(this.rgba)
                    }, e.prototype.toRgbString = function() {
                        var e, t, r, n, i;
                        return t = (e = od(this.rgba)).r, r = e.g, n = e.b, (i = e.a) < 1 ? "rgba(" + t + ", " + r + ", " + n + ", " + i + ")" : "rgb(" + t + ", " + r + ", " + n + ")"
                    }, e.prototype.toHsl = function() {
                        return ob(ow(this.rgba))
                    }, e.prototype.toHslString = function() {
                        var e, t, r, n, i;
                        return t = (e = ob(ow(this.rgba))).h, r = e.s, n = e.l, (i = e.a) < 1 ? "hsla(" + t + ", " + r + "%, " + n + "%, " + i + ")" : "hsl(" + t + ", " + r + "%, " + n + "%)"
                    }, e.prototype.toHsv = function() {
                        var e;
                        return {
                            h: os((e = om(this.rgba)).h),
                            s: os(e.s),
                            v: os(e.v),
                            a: os(e.a, 3)
                        }
                    }, e.prototype.invert = function() {
                        var e;
                        return o$({
                            r: 255 - (e = this.rgba).r,
                            g: 255 - e.g,
                            b: 255 - e.b,
                            a: e.a
                        })
                    }, e.prototype.saturate = function(e) {
                        return void 0 === e && (e = .1), o$(oR(this.rgba, e))
                    }, e.prototype.desaturate = function(e) {
                        return void 0 === e && (e = .1), o$(oR(this.rgba, -e))
                    }, e.prototype.grayscale = function() {
                        return o$(oR(this.rgba, -1))
                    }, e.prototype.lighten = function(e) {
                        return void 0 === e && (e = .1), o$(oT(this.rgba, e))
                    }, e.prototype.darken = function(e) {
                        return void 0 === e && (e = .1), o$(oT(this.rgba, -e))
                    }, e.prototype.rotate = function(e) {
                        return void 0 === e && (e = 15), this.hue(this.hue() + e)
                    }, e.prototype.alpha = function(e) {
                        var t;
                        return "number" == typeof e ? o$({
                            r: (t = this.rgba).r,
                            g: t.g,
                            b: t.b,
                            a: e
                        }) : os(this.rgba.a, 3)
                    }, e.prototype.hue = function(e) {
                        var t = ow(this.rgba);
                        return "number" == typeof e ? o$({
                            h: e,
                            s: t.s,
                            l: t.l,
                            a: t.a
                        }) : os(t.h)
                    }, e.prototype.isEqual = function(e) {
                        return this.toHex() === o$(e).toHex()
                    }, e
                }(),
                o$ = function(e) {
                    return e instanceof oM ? e : new oM(e)
                },
                oA = [];

            function oI() {
                return (oI = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(this, arguments)
            }

            function oj(e, t) {
                if (null == e) return {};
                var r, n, i = {},
                    o = Object.keys(e);
                for (n = 0; n < o.length; n++) t.indexOf(r = o[n]) >= 0 || (i[r] = e[r]);
                return i
            }

            function oD(e) {
                var t = (0, s.useRef)(e),
                    r = (0, s.useRef)(function(e) {
                        t.current && t.current(e)
                    });
                return t.current = e, r.current
            }
            var oL = function(e, t, r) {
                    return void 0 === t && (t = 0), void 0 === r && (r = 1), e > r ? r : e < t ? t : e
                },
                oz = function(e) {
                    return "touches" in e
                },
                oN = function(e) {
                    return e && e.ownerDocument.defaultView || self
                },
                oF = function(e, t, r) {
                    var n = e.getBoundingClientRect(),
                        i = oz(t) ? function(e, t) {
                            for (var r = 0; r < e.length; r++)
                                if (e[r].identifier === t) return e[r];
                            return e[0]
                        }(t.touches, r) : t;
                    return {
                        left: oL((i.pageX - (n.left + oN(e).pageXOffset)) / n.width),
                        top: oL((i.pageY - (n.top + oN(e).pageYOffset)) / n.height)
                    }
                },
                oB = function(e) {
                    oz(e) || e.preventDefault()
                },
                oU = s.memo(function(e) {
                    var t = e.onMove,
                        r = e.onKey,
                        n = oj(e, ["onMove", "onKey"]),
                        i = (0, s.useRef)(null),
                        o = oD(t),
                        a = oD(r),
                        l = (0, s.useRef)(null),
                        u = (0, s.useRef)(!1),
                        c = (0, s.useMemo)(function() {
                            var e = function(e) {
                                    oB(e), (oz(e) ? e.touches.length > 0 : e.buttons > 0) && i.current ? o(oF(i.current, e, l.current)) : r(!1)
                                },
                                t = function() {
                                    return r(!1)
                                };

                            function r(r) {
                                var n = u.current,
                                    o = oN(i.current),
                                    a = r ? o.addEventListener : o.removeEventListener;
                                a(n ? "touchmove" : "mousemove", e), a(n ? "touchend" : "mouseup", t)
                            }
                            return [function(e) {
                                var t = e.nativeEvent,
                                    n = i.current;
                                if (n && (oB(t), (!u.current || oz(t)) && n)) {
                                    if (oz(t)) {
                                        u.current = !0;
                                        var a = t.changedTouches || [];
                                        a.length && (l.current = a[0].identifier)
                                    }
                                    n.focus(), o(oF(n, t, l.current)), r(!0)
                                }
                            }, function(e) {
                                var t = e.which || e.keyCode;
                                t < 37 || t > 40 || (e.preventDefault(), a({
                                    left: 39 === t ? .05 : 37 === t ? -.05 : 0,
                                    top: 40 === t ? .05 : 38 === t ? -.05 : 0
                                }))
                            }, r]
                        }, [a, o]),
                        f = c[0],
                        d = c[1],
                        h = c[2];
                    return (0, s.useEffect)(function() {
                        return h
                    }, [h]), s.createElement("div", oI({}, n, {
                        onTouchStart: f,
                        onMouseDown: f,
                        className: "react-colorful__interactive",
                        ref: i,
                        onKeyDown: d,
                        tabIndex: 0,
                        role: "slider"
                    }))
                }),
                oH = function(e) {
                    return e.filter(Boolean).join(" ")
                },
                oW = function(e) {
                    var t = e.color,
                        r = e.left,
                        n = e.top,
                        i = oH(["react-colorful__pointer", e.className]);
                    return s.createElement("div", {
                        className: i,
                        style: {
                            top: 100 * (void 0 === n ? .5 : n) + "%",
                            left: 100 * r + "%"
                        }
                    }, s.createElement("div", {
                        className: "react-colorful__pointer-fill",
                        style: {
                            backgroundColor: t
                        }
                    }))
                },
                oV = function(e, t, r) {
                    return void 0 === t && (t = 0), void 0 === r && (r = Math.pow(10, t)), Math.round(r * e) / r
                },
                oq = function(e) {
                    var t = e.s,
                        r = e.v,
                        n = e.a,
                        i = (200 - t) * r / 100;
                    return {
                        h: oV(e.h),
                        s: oV(i > 0 && i < 200 ? t * r / 100 / (i <= 100 ? i : 200 - i) * 100 : 0),
                        l: oV(i / 2),
                        a: oV(n, 2)
                    }
                },
                oG = function(e) {
                    var t = oq(e);
                    return "hsl(" + t.h + ", " + t.s + "%, " + t.l + "%)"
                },
                oK = function(e) {
                    var t = oq(e);
                    return "hsla(" + t.h + ", " + t.s + "%, " + t.l + "%, " + t.a + ")"
                },
                oY = function(e) {
                    var t = e.h,
                        r = e.s,
                        n = e.v,
                        i = e.a;
                    t = t / 360 * 6, r /= 100, n /= 100;
                    var o = Math.floor(t),
                        a = n * (1 - r),
                        l = n * (1 - (t - o) * r),
                        s = n * (1 - (1 - t + o) * r),
                        u = o % 6;
                    return {
                        r: oV(255 * [n, l, a, a, s, n][u]),
                        g: oV(255 * [s, n, n, l, a, a][u]),
                        b: oV(255 * [a, a, s, n, n, l][u]),
                        a: oV(i, 2)
                    }
                },
                oZ = function(e) {
                    var t = e.r,
                        r = e.g,
                        n = e.b,
                        i = e.a,
                        o = Math.max(t, r, n),
                        a = o - Math.min(t, r, n),
                        l = a ? o === t ? (r - n) / a : o === r ? 2 + (n - t) / a : 4 + (t - r) / a : 0;
                    return {
                        h: oV(60 * (l < 0 ? l + 6 : l)),
                        s: oV(o ? a / o * 100 : 0),
                        v: oV(o / 255 * 100),
                        a: i
                    }
                },
                oX = s.memo(function(e) {
                    var t = e.hue,
                        r = e.onChange,
                        n = oH(["react-colorful__hue", e.className]);
                    return s.createElement("div", {
                        className: n
                    }, s.createElement(oU, {
                        onMove: function(e) {
                            r({
                                h: 360 * e.left
                            })
                        },
                        onKey: function(e) {
                            r({
                                h: oL(t + 360 * e.left, 0, 360)
                            })
                        },
                        "aria-label": "Hue",
                        "aria-valuenow": oV(t),
                        "aria-valuemax": "360",
                        "aria-valuemin": "0"
                    }, s.createElement(oW, {
                        className: "react-colorful__hue-pointer",
                        left: t / 360,
                        color: oG({
                            h: t,
                            s: 100,
                            v: 100,
                            a: 1
                        })
                    })))
                }),
                oQ = s.memo(function(e) {
                    var t = e.hsva,
                        r = e.onChange,
                        n = {
                            backgroundColor: oG({
                                h: t.h,
                                s: 100,
                                v: 100,
                                a: 1
                            })
                        };
                    return s.createElement("div", {
                        className: "react-colorful__saturation",
                        style: n
                    }, s.createElement(oU, {
                        onMove: function(e) {
                            r({
                                s: 100 * e.left,
                                v: 100 - 100 * e.top
                            })
                        },
                        onKey: function(e) {
                            r({
                                s: oL(t.s + 100 * e.left, 0, 100),
                                v: oL(t.v - 100 * e.top, 0, 100)
                            })
                        },
                        "aria-label": "Color",
                        "aria-valuetext": "Saturation " + oV(t.s) + "%, Brightness " + oV(t.v) + "%"
                    }, s.createElement(oW, {
                        className: "react-colorful__saturation-pointer",
                        top: 1 - t.v / 100,
                        left: t.s / 100,
                        color: oG(t)
                    })))
                }),
                oJ = function(e, t) {
                    if (e === t) return !0;
                    for (var r in e)
                        if (e[r] !== t[r]) return !1;
                    return !0
                };

            function o0(e, t, r) {
                var n = oD(r),
                    i = (0, s.useState)(function() {
                        return e.toHsva(t)
                    }),
                    o = i[0],
                    a = i[1],
                    l = (0, s.useRef)({
                        color: t,
                        hsva: o
                    });
                return (0, s.useEffect)(function() {
                    if (!e.equal(t, l.current.color)) {
                        var r = e.toHsva(t);
                        l.current = {
                            hsva: r,
                            color: t
                        }, a(r)
                    }
                }, [t, e]), (0, s.useEffect)(function() {
                    var t;
                    oJ(o, l.current.hsva) || e.equal(t = e.fromHsva(o), l.current.color) || (l.current = {
                        hsva: o,
                        color: t
                    }, n(t))
                }, [o, e, n]), [o, (0, s.useCallback)(function(e) {
                    a(function(t) {
                        return Object.assign({}, t, e)
                    })
                }, [])]
            }
            var o1, o2, o3, o5, o4 = "undefined" != typeof window ? s.useLayoutEffect : s.useEffect,
                o6 = new Map,
                o8 = function(e) {
                    o4(function() {
                        var t = e.current ? e.current.ownerDocument : document;
                        if (void 0 !== t && !o6.has(t)) {
                            var n = t.createElement("style");
                            n.innerHTML = '.react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:"";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url(\'data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill-opacity=".05"><path d="M8 0h8v8H8zM0 8h8v8H0z"/></svg>\')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}', o6.set(t, n);
                            var i = o5 || r.nc;
                            i && n.setAttribute("nonce", i), t.head.appendChild(n)
                        }
                    }, [])
                },
                o7 = function(e) {
                    var t = e.className,
                        r = e.colorModel,
                        n = e.color,
                        i = void 0 === n ? r.defaultColor : n,
                        o = e.onChange,
                        a = oj(e, ["className", "colorModel", "color", "onChange"]),
                        l = (0, s.useRef)(null);
                    o8(l);
                    var u = o0(r, i, o),
                        c = u[0],
                        f = u[1],
                        d = oH(["react-colorful", t]);
                    return s.createElement("div", oI({}, a, {
                        ref: l,
                        className: d
                    }), s.createElement(oQ, {
                        hsva: c,
                        onChange: f
                    }), s.createElement(oX, {
                        hue: c.h,
                        onChange: f,
                        className: "react-colorful__last-control"
                    }))
                },
                o9 = function(e) {
                    var t = e.className,
                        r = e.hsva,
                        n = e.onChange,
                        i = {
                            backgroundImage: "linear-gradient(90deg, " + oK(Object.assign({}, r, {
                                a: 0
                            })) + ", " + oK(Object.assign({}, r, {
                                a: 1
                            })) + ")"
                        },
                        o = oH(["react-colorful__alpha", t]),
                        a = oV(100 * r.a);
                    return s.createElement("div", {
                        className: o
                    }, s.createElement("div", {
                        className: "react-colorful__alpha-gradient",
                        style: i
                    }), s.createElement(oU, {
                        onMove: function(e) {
                            n({
                                a: e.left
                            })
                        },
                        onKey: function(e) {
                            n({
                                a: oL(r.a + e.left)
                            })
                        },
                        "aria-label": "Alpha",
                        "aria-valuetext": a + "%",
                        "aria-valuenow": a,
                        "aria-valuemin": "0",
                        "aria-valuemax": "100"
                    }, s.createElement(oW, {
                        className: "react-colorful__alpha-pointer",
                        left: r.a,
                        color: oK(r)
                    })))
                },
                ae = function(e) {
                    var t = e.className,
                        r = e.colorModel,
                        n = e.color,
                        i = void 0 === n ? r.defaultColor : n,
                        o = e.onChange,
                        a = oj(e, ["className", "colorModel", "color", "onChange"]),
                        l = (0, s.useRef)(null);
                    o8(l);
                    var u = o0(r, i, o),
                        c = u[0],
                        f = u[1],
                        d = oH(["react-colorful", t]);
                    return s.createElement("div", oI({}, a, {
                        ref: l,
                        className: d
                    }), s.createElement(oQ, {
                        hsva: c,
                        onChange: f
                    }), s.createElement(oX, {
                        hue: c.h,
                        onChange: f
                    }), s.createElement(o9, {
                        hsva: c,
                        onChange: f,
                        className: "react-colorful__last-control"
                    }))
                },
                at = {
                    defaultColor: {
                        r: 0,
                        g: 0,
                        b: 0,
                        a: 1
                    },
                    toHsva: oZ,
                    fromHsva: oY,
                    equal: oJ
                },
                ar = function(e) {
                    return s.createElement(ae, oI({}, e, {
                        colorModel: at
                    }))
                },
                an = {
                    defaultColor: {
                        r: 0,
                        g: 0,
                        b: 0
                    },
                    toHsva: function(e) {
                        return oZ({
                            r: e.r,
                            g: e.g,
                            b: e.b,
                            a: 1
                        })
                    },
                    fromHsva: function(e) {
                        var t;
                        return {
                            r: (t = oY(e)).r,
                            g: t.g,
                            b: t.b
                        }
                    },
                    equal: oJ
                },
                ai = function(e) {
                    return s.createElement(o7, oI({}, e, {
                        colorModel: an
                    }))
                },
                ao = r(5697),
                aa = r.n(ao);

            function al(e, t, r, n) {
                return new(r || (r = Promise))(function(i, o) {
                    function a(e) {
                        try {
                            s(n.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function l(e) {
                        try {
                            s(n.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function s(e) {
                        var t;
                        e.done ? i(e.value) : ((t = e.value) instanceof r ? t : new r(function(e) {
                            e(t)
                        })).then(a, l)
                    }
                    s((n = n.apply(e, t || [])).next())
                })
            }

            function as(e, t) {
                var r, n, i, o, a = {
                    label: 0,
                    sent: function() {
                        if (1 & i[0]) throw i[1];
                        return i[1]
                    },
                    trys: [],
                    ops: []
                };
                return o = {
                    next: l(0),
                    throw: l(1),
                    return: l(2)
                }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                    return this
                }), o;

                function l(l) {
                    return function(s) {
                        return function(l) {
                            if (r) throw TypeError("Generator is already executing.");
                            for (; o && (o = 0, l[0] && (a = 0)), a;) try {
                                if (r = 1, n && (i = 2 & l[0] ? n.return : l[0] ? n.throw || ((i = n.return) && i.call(n), 0) : n.next) && !(i = i.call(n, l[1])).done) return i;
                                switch (n = 0, i && (l = [2 & l[0], i.value]), l[0]) {
                                    case 0:
                                    case 1:
                                        i = l;
                                        break;
                                    case 4:
                                        return a.label++, {
                                            value: l[1],
                                            done: !1
                                        };
                                    case 5:
                                        a.label++, n = l[1], l = [0];
                                        continue;
                                    case 7:
                                        l = a.ops.pop(), a.trys.pop();
                                        continue;
                                    default:
                                        if (!(i = (i = a.trys).length > 0 && i[i.length - 1]) && (6 === l[0] || 2 === l[0])) {
                                            a = 0;
                                            continue
                                        }
                                        if (3 === l[0] && (!i || l[1] > i[0] && l[1] < i[3])) {
                                            a.label = l[1];
                                            break
                                        }
                                        if (6 === l[0] && a.label < i[1]) {
                                            a.label = i[1], i = l;
                                            break
                                        }
                                        if (i && a.label < i[2]) {
                                            a.label = i[2], a.ops.push(l);
                                            break
                                        }
                                        i[2] && a.ops.pop(), a.trys.pop();
                                        continue
                                }
                                l = t.call(e, a)
                            } catch (e) {
                                l = [6, e], n = 0
                            } finally {
                                r = i = 0
                            }
                            if (5 & l[0]) throw l[1];
                            return {
                                value: l[0] ? l[1] : void 0,
                                done: !0
                            }
                        }([l, s])
                    }
                }
            }
            "function" == typeof SuppressedError && SuppressedError;
            var au = new Map([
                ["aac", "audio/aac"],
                ["abw", "application/x-abiword"],
                ["arc", "application/x-freearc"],
                ["avif", "image/avif"],
                ["avi", "video/x-msvideo"],
                ["azw", "application/vnd.amazon.ebook"],
                ["bin", "application/octet-stream"],
                ["bmp", "image/bmp"],
                ["bz", "application/x-bzip"],
                ["bz2", "application/x-bzip2"],
                ["cda", "application/x-cdf"],
                ["csh", "application/x-csh"],
                ["css", "text/css"],
                ["csv", "text/csv"],
                ["doc", "application/msword"],
                ["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
                ["eot", "application/vnd.ms-fontobject"],
                ["epub", "application/epub+zip"],
                ["gz", "application/gzip"],
                ["gif", "image/gif"],
                ["heic", "image/heic"],
                ["heif", "image/heif"],
                ["htm", "text/html"],
                ["html", "text/html"],
                ["ico", "image/vnd.microsoft.icon"],
                ["ics", "text/calendar"],
                ["jar", "application/java-archive"],
                ["jpeg", "image/jpeg"],
                ["jpg", "image/jpeg"],
                ["js", "text/javascript"],
                ["json", "application/json"],
                ["jsonld", "application/ld+json"],
                ["mid", "audio/midi"],
                ["midi", "audio/midi"],
                ["mjs", "text/javascript"],
                ["mp3", "audio/mpeg"],
                ["mp4", "video/mp4"],
                ["mpeg", "video/mpeg"],
                ["mpkg", "application/vnd.apple.installer+xml"],
                ["odp", "application/vnd.oasis.opendocument.presentation"],
                ["ods", "application/vnd.oasis.opendocument.spreadsheet"],
                ["odt", "application/vnd.oasis.opendocument.text"],
                ["oga", "audio/ogg"],
                ["ogv", "video/ogg"],
                ["ogx", "application/ogg"],
                ["opus", "audio/opus"],
                ["otf", "font/otf"],
                ["png", "image/png"],
                ["pdf", "application/pdf"],
                ["php", "application/x-httpd-php"],
                ["ppt", "application/vnd.ms-powerpoint"],
                ["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
                ["rar", "application/vnd.rar"],
                ["rtf", "application/rtf"],
                ["sh", "application/x-sh"],
                ["svg", "image/svg+xml"],
                ["swf", "application/x-shockwave-flash"],
                ["tar", "application/x-tar"],
                ["tif", "image/tiff"],
                ["tiff", "image/tiff"],
                ["ts", "video/mp2t"],
                ["ttf", "font/ttf"],
                ["txt", "text/plain"],
                ["vsd", "application/vnd.visio"],
                ["wav", "audio/wav"],
                ["weba", "audio/webm"],
                ["webm", "video/webm"],
                ["webp", "image/webp"],
                ["woff", "font/woff"],
                ["woff2", "font/woff2"],
                ["xhtml", "application/xhtml+xml"],
                ["xls", "application/vnd.ms-excel"],
                ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
                ["xml", "application/xml"],
                ["xul", "application/vnd.mozilla.xul+xml"],
                ["zip", "application/zip"],
                ["7z", "application/x-7z-compressed"],
                ["mkv", "video/x-matroska"],
                ["mov", "video/quicktime"],
                ["msg", "application/vnd.ms-outlook"]
            ]);

            function ac(e, t) {
                var r = function(e) {
                    var t = e.name;
                    if (t && -1 !== t.lastIndexOf(".") && !e.type) {
                        var r = t.split(".").pop().toLowerCase(),
                            n = au.get(r);
                        n && Object.defineProperty(e, "type", {
                            value: n,
                            writable: !1,
                            configurable: !1,
                            enumerable: !0
                        })
                    }
                    return e
                }(e);
                if ("string" != typeof r.path) {
                    var n = e.webkitRelativePath;
                    Object.defineProperty(r, "path", {
                        value: "string" == typeof t ? t : "string" == typeof n && n.length > 0 ? n : e.name,
                        writable: !1,
                        configurable: !1,
                        enumerable: !0
                    })
                }
                return r
            }
            var af = [".DS_Store", "Thumbs.db"];

            function ad(e) {
                return "object" == typeof e && null !== e
            }

            function ah(e) {
                return e.filter(function(e) {
                    return -1 === af.indexOf(e.name)
                })
            }

            function ap(e) {
                if (null === e) return [];
                for (var t = [], r = 0; r < e.length; r++) {
                    var n = e[r];
                    t.push(n)
                }
                return t
            }

            function am(e) {
                if ("function" != typeof e.webkitGetAsEntry) return ag(e);
                var t = e.webkitGetAsEntry();
                return t && t.isDirectory ? ab(t) : ag(e)
            }

            function ag(e) {
                var t = e.getAsFile();
                return t ? Promise.resolve(ac(t)) : Promise.reject(e + " is not a File")
            }

            function av(e) {
                return al(this, void 0, void 0, function() {
                    return as(this, function(t) {
                        return [2, e.isDirectory ? ab(e) : function(e) {
                            return al(this, void 0, void 0, function() {
                                return as(this, function(t) {
                                    return [2, new Promise(function(t, r) {
                                        e.file(function(r) {
                                            t(ac(r, e.fullPath))
                                        }, function(e) {
                                            r(e)
                                        })
                                    })]
                                })
                            })
                        }(e)]
                    })
                })
            }

            function ab(e) {
                var t = e.createReader();
                return new Promise(function(e, r) {
                    var n = [];
                    ! function i() {
                        var o = this;
                        t.readEntries(function(t) {
                            return al(o, void 0, void 0, function() {
                                var o;
                                return as(this, function(a) {
                                    switch (a.label) {
                                        case 0:
                                            if (t.length) return [3, 5];
                                            a.label = 1;
                                        case 1:
                                            return a.trys.push([1, 3, , 4]), [4, Promise.all(n)];
                                        case 2:
                                            return e(a.sent()), [3, 4];
                                        case 3:
                                            return r(a.sent()), [3, 4];
                                        case 4:
                                            return [3, 6];
                                        case 5:
                                            o = Promise.all(t.map(av)), n.push(o), i(), a.label = 6;
                                        case 6:
                                            return [2]
                                    }
                                })
                            })
                        }, function(e) {
                            r(e)
                        })
                    }()
                })
            }
            var ay = r(8363);

            function aw(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function aE(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? aw(Object(r), !0).forEach(function(t) {
                        ax(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : aw(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ax(e, t, r) {
                return t in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function aS(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r, n, i = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != i) {
                        var o = [],
                            a = !0,
                            l = !1;
                        try {
                            for (i = i.call(e); !(a = (r = i.next()).done) && (o.push(r.value), !t || o.length !== t); a = !0);
                        } catch (e) {
                            l = !0, n = e
                        } finally {
                            try {
                                a || null == i.return || i.return()
                            } finally {
                                if (l) throw n
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ak(e, t);
                        var r = Object.prototype.toString.call(e).slice(8, -1);
                        if ("Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r) return Array.from(e);
                        if ("Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return ak(e, t)
                    }
                }(e, t) || function() {
                    throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ak(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var a_ = function(e) {
                    var t = Array.isArray(e = Array.isArray(e) && 1 === e.length ? e[0] : e) ? "one of ".concat(e.join(", ")) : e;
                    return {
                        code: "file-invalid-type",
                        message: "File type must be ".concat(t)
                    }
                },
                aC = function(e) {
                    return {
                        code: "file-too-large",
                        message: "File is larger than ".concat(e, " ").concat(1 === e ? "byte" : "bytes")
                    }
                },
                aO = function(e) {
                    return {
                        code: "file-too-small",
                        message: "File is smaller than ".concat(e, " ").concat(1 === e ? "byte" : "bytes")
                    }
                },
                aR = {
                    code: "too-many-files",
                    message: "Too many files"
                };

            function aP(e, t) {
                var r = "application/x-moz-file" === e.type || (0, ay.Z)(e, t);
                return [r, r ? null : a_(t)]
            }

            function aT(e, t, r) {
                if (aM(e.size)) {
                    if (aM(t) && aM(r)) {
                        if (e.size > r) return [!1, aC(r)];
                        if (e.size < t) return [!1, aO(t)]
                    } else if (aM(t) && e.size < t) return [!1, aO(t)];
                    else if (aM(r) && e.size > r) return [!1, aC(r)]
                }
                return [!0, null]
            }

            function aM(e) {
                return null != e
            }

            function a$(e) {
                return "function" == typeof e.isPropagationStopped ? e.isPropagationStopped() : void 0 !== e.cancelBubble && e.cancelBubble
            }

            function aA(e) {
                return e.dataTransfer ? Array.prototype.some.call(e.dataTransfer.types, function(e) {
                    return "Files" === e || "application/x-moz-file" === e
                }) : !!e.target && !!e.target.files
            }

            function aI(e) {
                e.preventDefault()
            }

            function aj() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return function(e) {
                    for (var r = arguments.length, n = Array(r > 1 ? r - 1 : 0), i = 1; i < r; i++) n[i - 1] = arguments[i];
                    return t.some(function(t) {
                        return !a$(e) && t && t.apply(void 0, [e].concat(n)), a$(e)
                    })
                }
            }
            var aD = ["children"],
                aL = ["open"],
                az = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
                aN = ["refKey", "onChange", "onClick"];

            function aF(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r, n, i = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != i) {
                        var o = [],
                            a = !0,
                            l = !1;
                        try {
                            for (i = i.call(e); !(a = (r = i.next()).done) && (o.push(r.value), !t || o.length !== t); a = !0);
                        } catch (e) {
                            l = !0, n = e
                        } finally {
                            try {
                                a || null == i.return || i.return()
                            } finally {
                                if (l) throw n
                            }
                        }
                        return o
                    }
                }(e, t) || aB(e, t) || function() {
                    throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function aB(e, t) {
                if (e) {
                    if ("string" == typeof e) return aU(e, t);
                    var r = Object.prototype.toString.call(e).slice(8, -1);
                    if ("Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r) return Array.from(e);
                    if ("Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return aU(e, t)
                }
            }

            function aU(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function aH(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function aW(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? aH(Object(r), !0).forEach(function(t) {
                        aV(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : aH(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function aV(e, t, r) {
                return t in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function aq(e, t) {
                if (null == e) return {};
                var r, n, i = function(e, t) {
                    if (null == e) return {};
                    var r, n, i = {},
                        o = Object.keys(e);
                    for (n = 0; n < o.length; n++) r = o[n], t.indexOf(r) >= 0 || (i[r] = e[r]);
                    return i
                }(e, t);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    for (n = 0; n < o.length; n++) r = o[n], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (i[r] = e[r])
                }
                return i
            }
            var aG = (0, s.forwardRef)(function(e, t) {
                var r = e.children,
                    n = aZ(aq(e, aD)),
                    i = n.open,
                    o = aq(n, aL);
                return (0, s.useImperativeHandle)(t, function() {
                    return {
                        open: i
                    }
                }, [i]), s.createElement(s.Fragment, null, r(aW(aW({}, o), {}, {
                    open: i
                })))
            });
            aG.displayName = "Dropzone";
            var aK = {
                disabled: !1,
                getFilesFromEvent: function(e) {
                    return al(this, void 0, void 0, function() {
                        return as(this, function(t) {
                            return ad(e) && ad(e.dataTransfer) ? [2, function(e, t) {
                                return al(this, void 0, void 0, function() {
                                    var r;
                                    return as(this, function(n) {
                                        switch (n.label) {
                                            case 0:
                                                if (null === e) return [2, []];
                                                if (!e.items) return [3, 2];
                                                if (r = ap(e.items).filter(function(e) {
                                                        return "file" === e.kind
                                                    }), "drop" !== t) return [2, r];
                                                return [4, Promise.all(r.map(am))];
                                            case 1:
                                                return [2, ah(function e(t) {
                                                    return t.reduce(function(t, r) {
                                                        return function() {
                                                            for (var e = [], t = 0; t < arguments.length; t++) e = e.concat(function(e, t) {
                                                                var r = "function" == typeof Symbol && e[Symbol.iterator];
                                                                if (!r) return e;
                                                                var n, i, o = r.call(e),
                                                                    a = [];
                                                                try {
                                                                    for (;
                                                                        (void 0 === t || t-- > 0) && !(n = o.next()).done;) a.push(n.value)
                                                                } catch (e) {
                                                                    i = {
                                                                        error: e
                                                                    }
                                                                } finally {
                                                                    try {
                                                                        n && !n.done && (r = o.return) && r.call(o)
                                                                    } finally {
                                                                        if (i) throw i.error
                                                                    }
                                                                }
                                                                return a
                                                            }(arguments[t]));
                                                            return e
                                                        }(t, Array.isArray(r) ? e(r) : [r])
                                                    }, [])
                                                }(n.sent()))];
                                            case 2:
                                                return [2, ah(ap(e.files).map(function(e) {
                                                    return ac(e)
                                                }))]
                                        }
                                    })
                                })
                            }(e.dataTransfer, e.type)] : ad(e) && ad(e.target) ? [2, ap(e.target.files).map(function(e) {
                                return ac(e)
                            })] : Array.isArray(e) && e.every(function(e) {
                                return "getFile" in e && "function" == typeof e.getFile
                            }) ? [2, function(e) {
                                return al(this, void 0, void 0, function() {
                                    return as(this, function(t) {
                                        switch (t.label) {
                                            case 0:
                                                return [4, Promise.all(e.map(function(e) {
                                                    return e.getFile()
                                                }))];
                                            case 1:
                                                return [2, t.sent().map(function(e) {
                                                    return ac(e)
                                                })]
                                        }
                                    })
                                })
                            }(e)] : [2, []]
                        })
                    })
                },
                maxSize: 1 / 0,
                minSize: 0,
                multiple: !0,
                maxFiles: 0,
                preventDropOnDocument: !0,
                noClick: !1,
                noKeyboard: !1,
                noDrag: !1,
                noDragEventsBubbling: !1,
                validator: null,
                useFsAccessApi: !0
            };
            aG.defaultProps = aK, aG.propTypes = {
                children: aa().func,
                accept: aa().oneOfType([aa().string, aa().arrayOf(aa().string)]),
                multiple: aa().bool,
                preventDropOnDocument: aa().bool,
                noClick: aa().bool,
                noKeyboard: aa().bool,
                noDrag: aa().bool,
                noDragEventsBubbling: aa().bool,
                minSize: aa().number,
                maxSize: aa().number,
                maxFiles: aa().number,
                disabled: aa().bool,
                getFilesFromEvent: aa().func,
                onFileDialogCancel: aa().func,
                onFileDialogOpen: aa().func,
                useFsAccessApi: aa().bool,
                onDragEnter: aa().func,
                onDragLeave: aa().func,
                onDragOver: aa().func,
                onDrop: aa().func,
                onDropAccepted: aa().func,
                onDropRejected: aa().func,
                validator: aa().func
            };
            var aY = {
                isFocused: !1,
                isFileDialogActive: !1,
                isDragActive: !1,
                isDragAccept: !1,
                isDragReject: !1,
                draggedFiles: [],
                acceptedFiles: [],
                fileRejections: []
            };

            function aZ() {
                var e, t, r, n, i, o, a, l = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    u = aW(aW({}, aK), l),
                    c = u.accept,
                    f = u.disabled,
                    d = u.getFilesFromEvent,
                    h = u.maxSize,
                    p = u.minSize,
                    m = u.multiple,
                    g = u.maxFiles,
                    v = u.onDragEnter,
                    b = u.onDragLeave,
                    y = u.onDragOver,
                    w = u.onDrop,
                    E = u.onDropAccepted,
                    x = u.onDropRejected,
                    S = u.onFileDialogCancel,
                    k = u.onFileDialogOpen,
                    _ = u.useFsAccessApi,
                    C = u.preventDropOnDocument,
                    O = u.noClick,
                    R = u.noKeyboard,
                    P = u.noDrag,
                    T = u.noDragEventsBubbling,
                    M = u.validator,
                    $ = (0, s.useMemo)(function() {
                        return "function" == typeof k ? k : aQ
                    }, [k]),
                    A = (0, s.useMemo)(function() {
                        return "function" == typeof S ? S : aQ
                    }, [S]),
                    I = (0, s.useRef)(null),
                    j = (0, s.useRef)(null),
                    D = aF((0, s.useReducer)(aX, aY), 2),
                    L = D[0],
                    z = D[1],
                    N = L.isFocused,
                    F = L.isFileDialogActive,
                    B = L.draggedFiles,
                    U = (0, s.useRef)("undefined" != typeof window && window.isSecureContext && _ && "showOpenFilePicker" in window),
                    H = function() {
                        !U.current && F && setTimeout(function() {
                            j.current && !j.current.files.length && (z({
                                type: "closeDialog"
                            }), A())
                        }, 300)
                    };
                (0, s.useEffect)(function() {
                    return window.addEventListener("focus", H, !1),
                        function() {
                            window.removeEventListener("focus", H, !1)
                        }
                }, [j, F, A, U]);
                var W = (0, s.useRef)([]),
                    V = function(e) {
                        I.current && I.current.contains(e.target) || (e.preventDefault(), W.current = [])
                    };
                (0, s.useEffect)(function() {
                    return C && (document.addEventListener("dragover", aI, !1), document.addEventListener("drop", V, !1)),
                        function() {
                            C && (document.removeEventListener("dragover", aI), document.removeEventListener("drop", V))
                        }
                }, [I, C]);
                var q = (0, s.useCallback)(function(e) {
                        var t;
                        e.preventDefault(), e.persist(), eo(e), W.current = [].concat(function(e) {
                            if (Array.isArray(e)) return aU(e)
                        }(t = W.current) || function(e) {
                            if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                        }(t) || aB(t) || function() {
                            throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                        }(), [e.target]), aA(e) && Promise.resolve(d(e)).then(function(t) {
                            (!a$(e) || T) && (z({
                                draggedFiles: t,
                                isDragActive: !0,
                                type: "setDraggedFiles"
                            }), v && v(e))
                        })
                    }, [d, v, T]),
                    G = (0, s.useCallback)(function(e) {
                        e.preventDefault(), e.persist(), eo(e);
                        var t = aA(e);
                        if (t && e.dataTransfer) try {
                            e.dataTransfer.dropEffect = "copy"
                        } catch (e) {}
                        return t && y && y(e), !1
                    }, [y, T]),
                    K = (0, s.useCallback)(function(e) {
                        e.preventDefault(), e.persist(), eo(e);
                        var t = W.current.filter(function(e) {
                                return I.current && I.current.contains(e)
                            }),
                            r = t.indexOf(e.target); - 1 !== r && t.splice(r, 1), W.current = t, !(t.length > 0) && (z({
                            isDragActive: !1,
                            type: "setDraggedFiles",
                            draggedFiles: []
                        }), aA(e) && b && b(e))
                    }, [I, b, T]),
                    Y = (0, s.useCallback)(function(e, t) {
                        var r = [],
                            n = [];
                        e.forEach(function(e) {
                            var t = aF(aP(e, c), 2),
                                i = t[0],
                                o = t[1],
                                a = aF(aT(e, p, h), 2),
                                l = a[0],
                                s = a[1],
                                u = M ? M(e) : null;
                            if (i && l && !u) r.push(e);
                            else {
                                var f = [o, s];
                                u && (f = f.concat(u)), n.push({
                                    file: e,
                                    errors: f.filter(function(e) {
                                        return e
                                    })
                                })
                            }
                        }), (!m && r.length > 1 || m && g >= 1 && r.length > g) && (r.forEach(function(e) {
                            n.push({
                                file: e,
                                errors: [aR]
                            })
                        }), r.splice(0)), z({
                            acceptedFiles: r,
                            fileRejections: n,
                            type: "setFiles"
                        }), w && w(r, n, t), n.length > 0 && x && x(n, t), r.length > 0 && E && E(r, t)
                    }, [z, m, c, p, h, g, w, E, x, M]),
                    Z = (0, s.useCallback)(function(e) {
                        e.preventDefault(), e.persist(), eo(e), W.current = [], aA(e) && Promise.resolve(d(e)).then(function(t) {
                            (!a$(e) || T) && Y(t, e)
                        }), z({
                            type: "reset"
                        })
                    }, [d, Y, T]),
                    X = (0, s.useCallback)(function() {
                        if (U.current) {
                            z({
                                type: "openDialog"
                            }), $();
                            var e, t = {
                                multiple: m,
                                types: [{
                                    description: "everything",
                                    accept: Array.isArray(e = "string" == typeof(e = c) ? e.split(",") : e) ? e.filter(function(e) {
                                        return "audio/*" === e || "video/*" === e || "image/*" === e || "text/*" === e || /\w+\/[-+.\w]+/g.test(e)
                                    }).reduce(function(e, t) {
                                        return aE(aE({}, e), {}, ax({}, t, []))
                                    }, {}) : {}
                                }]
                            };
                            window.showOpenFilePicker(t).then(function(e) {
                                return d(e)
                            }).then(function(e) {
                                Y(e, null), z({
                                    type: "closeDialog"
                                })
                            }).catch(function(e) {
                                e instanceof DOMException && ("AbortError" === e.name || e.code === e.ABORT_ERR) ? (A(e), z({
                                    type: "closeDialog"
                                })) : e instanceof DOMException && ("SecurityError" === e.name || e.code === e.SECURITY_ERR) && (U.current = !1, j.current && (j.current.value = null, j.current.click()))
                            });
                            return
                        }
                        j.current && (z({
                            type: "openDialog"
                        }), $(), j.current.value = null, j.current.click())
                    }, [z, $, A, _, Y, c, m]),
                    Q = (0, s.useCallback)(function(e) {
                        I.current && I.current.isEqualNode(e.target) && (" " === e.key || "Enter" === e.key || 32 === e.keyCode || 13 === e.keyCode) && (e.preventDefault(), X())
                    }, [I, X]),
                    J = (0, s.useCallback)(function() {
                        z({
                            type: "focus"
                        })
                    }, []),
                    ee = (0, s.useCallback)(function() {
                        z({
                            type: "blur"
                        })
                    }, []),
                    et = (0, s.useCallback)(function() {
                        O || (function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
                            return -1 !== e.indexOf("MSIE") || -1 !== e.indexOf("Trident/") || -1 !== e.indexOf("Edge/")
                        }() ? setTimeout(X, 0) : X())
                    }, [O, X]),
                    er = function(e) {
                        return f ? null : e
                    },
                    en = function(e) {
                        return R ? null : er(e)
                    },
                    ei = function(e) {
                        return P ? null : er(e)
                    },
                    eo = function(e) {
                        T && e.stopPropagation()
                    },
                    ea = (0, s.useMemo)(function() {
                        return function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                t = e.refKey,
                                r = e.role,
                                n = e.onKeyDown,
                                i = e.onFocus,
                                o = e.onBlur,
                                a = e.onClick,
                                l = e.onDragEnter,
                                s = e.onDragOver,
                                u = e.onDragLeave,
                                c = e.onDrop,
                                d = aq(e, az);
                            return aW(aW(aV({
                                onKeyDown: en(aj(n, Q)),
                                onFocus: en(aj(i, J)),
                                onBlur: en(aj(o, ee)),
                                onClick: er(aj(a, et)),
                                onDragEnter: ei(aj(l, q)),
                                onDragOver: ei(aj(s, G)),
                                onDragLeave: ei(aj(u, K)),
                                onDrop: ei(aj(c, Z)),
                                role: "string" == typeof r && "" !== r ? r : "button"
                            }, void 0 === t ? "ref" : t, I), f || R ? {} : {
                                tabIndex: 0
                            }), d)
                        }
                    }, [I, Q, J, ee, et, q, G, K, Z, R, P, f]),
                    el = (0, s.useCallback)(function(e) {
                        e.stopPropagation()
                    }, []),
                    es = (0, s.useMemo)(function() {
                        return function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                t = e.refKey,
                                r = e.onChange,
                                n = e.onClick,
                                i = aq(e, aN);
                            return aW(aW({}, aV({
                                accept: c,
                                multiple: m,
                                type: "file",
                                style: {
                                    display: "none"
                                },
                                onChange: er(aj(r, Z)),
                                onClick: er(aj(n, el)),
                                tabIndex: -1
                            }, void 0 === t ? "ref" : t, j)), i)
                        }
                    }, [j, c, m, Z, f]),
                    eu = B.length,
                    ec = eu > 0 && (t = (e = {
                        files: B,
                        accept: c,
                        minSize: p,
                        maxSize: h,
                        multiple: m,
                        maxFiles: g
                    }).files, r = e.accept, n = e.minSize, i = e.maxSize, o = e.multiple, a = e.maxFiles, (!!o || !(t.length > 1)) && (!o || !(a >= 1) || !(t.length > a)) && t.every(function(e) {
                        var t = aS(aP(e, r), 1)[0],
                            o = aS(aT(e, n, i), 1)[0];
                        return t && o
                    }));
                return aW(aW({}, L), {}, {
                    isDragAccept: ec,
                    isDragReject: eu > 0 && !ec,
                    isFocused: N && !f,
                    getRootProps: ea,
                    getInputProps: es,
                    rootRef: I,
                    inputRef: j,
                    open: er(X)
                })
            }

            function aX(e, t) {
                switch (t.type) {
                    case "focus":
                        return aW(aW({}, e), {}, {
                            isFocused: !0
                        });
                    case "blur":
                        return aW(aW({}, e), {}, {
                            isFocused: !1
                        });
                    case "openDialog":
                        return aW(aW({}, aY), {}, {
                            isFileDialogActive: !0
                        });
                    case "closeDialog":
                        return aW(aW({}, e), {}, {
                            isFileDialogActive: !1
                        });
                    case "setDraggedFiles":
                        var r = t.isDragActive,
                            n = t.draggedFiles;
                        return aW(aW({}, e), {}, {
                            draggedFiles: n,
                            isDragActive: r
                        });
                    case "setFiles":
                        return aW(aW({}, e), {}, {
                            acceptedFiles: t.acceptedFiles,
                            fileRejections: t.fileRejections
                        });
                    case "reset":
                        return aW({}, aY);
                    default:
                        return e
                }
            }

            function aQ() {}
            let aJ = "undefined" == typeof window || !window.navigator || /ServerSideRendering|^Deno\//.test(window.navigator.userAgent) ? s.useEffect : s.useLayoutEffect;
            Object.prototype.hasOwnProperty, Object.prototype.propertyIsEnumerable;
            let a0 = e => (t, r, n) => {
                let i = n.subscribe;
                return n.subscribe = (e, t, r) => {
                    let o = e;
                    if (t) {
                        let i = (null == r ? void 0 : r.equalityFn) || Object.is,
                            a = e(n.getState());
                        o = r => {
                            let n = e(r);
                            if (!i(a, n)) {
                                let e = a;
                                t(a = n, e)
                            }
                        }, (null == r ? void 0 : r.fireImmediately) && t(a, a)
                    }
                    return i(o)
                }, e(t, r, n)
            };
            Object.prototype.hasOwnProperty, Object.prototype.propertyIsEnumerable;
            var a1 = r(4529),
                a2 = r.n(a1);
            let a3 = (...e) => e.filter(Boolean).join(".");

            function a5(e, t) {
                return (0, s.useMemo)(e, function(e, t) {
                    let r = (0, s.useRef)();
                    return (t ? w : E)(e, r.current) || (r.current = e), r.current
                }(t, !0))
            }
            let a4 = e => {
                let [t, r] = (0, s.useState)(e.getVisiblePaths());
                return (0, s.useEffect)(() => {
                    r(e.getVisiblePaths());
                    let t = e.useStore.subscribe(e.getVisiblePaths, r, {
                        equalityFn: E
                    });
                    return () => t()
                }, [e]), t
            };

            function a6(e = 3) {
                let t = (0, s.useRef)(null),
                    r = (0, s.useRef)(null),
                    [n, i] = (0, s.useState)(!1),
                    o = (0, s.useCallback)(() => i(!0), []),
                    a = (0, s.useCallback)(() => i(!1), []);
                return (0, s.useLayoutEffect)(() => {
                    if (n) {
                        let {
                            bottom: n,
                            top: i,
                            left: o
                        } = t.current.getBoundingClientRect(), {
                            height: a
                        } = r.current.getBoundingClientRect(), l = n + a > window.innerHeight - 40 ? "up" : "down";
                        r.current.style.position = "fixed", r.current.style.zIndex = "10000", r.current.style.left = o + "px", "down" === l ? r.current.style.top = n + e + "px" : r.current.style.bottom = window.innerHeight - i + e + "px"
                    }
                }, [e, n]), {
                    popinRef: t,
                    wrapperRef: r,
                    shown: n,
                    show: o,
                    hide: a
                }
            }! function(e) {
                e.forEach(function(e) {
                    0 > oA.indexOf(e) && (e(oM, o_), oA.push(e))
                })
            }([function(e, t) {
                var r = {
                        white: "#ffffff",
                        bisque: "#ffe4c4",
                        blue: "#0000ff",
                        cadetblue: "#5f9ea0",
                        chartreuse: "#7fff00",
                        chocolate: "#d2691e",
                        coral: "#ff7f50",
                        antiquewhite: "#faebd7",
                        aqua: "#00ffff",
                        azure: "#f0ffff",
                        whitesmoke: "#f5f5f5",
                        papayawhip: "#ffefd5",
                        plum: "#dda0dd",
                        blanchedalmond: "#ffebcd",
                        black: "#000000",
                        gold: "#ffd700",
                        goldenrod: "#daa520",
                        gainsboro: "#dcdcdc",
                        cornsilk: "#fff8dc",
                        cornflowerblue: "#6495ed",
                        burlywood: "#deb887",
                        aquamarine: "#7fffd4",
                        beige: "#f5f5dc",
                        crimson: "#dc143c",
                        cyan: "#00ffff",
                        darkblue: "#00008b",
                        darkcyan: "#008b8b",
                        darkgoldenrod: "#b8860b",
                        darkkhaki: "#bdb76b",
                        darkgray: "#a9a9a9",
                        darkgreen: "#006400",
                        darkgrey: "#a9a9a9",
                        peachpuff: "#ffdab9",
                        darkmagenta: "#8b008b",
                        darkred: "#8b0000",
                        darkorchid: "#9932cc",
                        darkorange: "#ff8c00",
                        darkslateblue: "#483d8b",
                        gray: "#808080",
                        darkslategray: "#2f4f4f",
                        darkslategrey: "#2f4f4f",
                        deeppink: "#ff1493",
                        deepskyblue: "#00bfff",
                        wheat: "#f5deb3",
                        firebrick: "#b22222",
                        floralwhite: "#fffaf0",
                        ghostwhite: "#f8f8ff",
                        darkviolet: "#9400d3",
                        magenta: "#ff00ff",
                        green: "#008000",
                        dodgerblue: "#1e90ff",
                        grey: "#808080",
                        honeydew: "#f0fff0",
                        hotpink: "#ff69b4",
                        blueviolet: "#8a2be2",
                        forestgreen: "#228b22",
                        lawngreen: "#7cfc00",
                        indianred: "#cd5c5c",
                        indigo: "#4b0082",
                        fuchsia: "#ff00ff",
                        brown: "#a52a2a",
                        maroon: "#800000",
                        mediumblue: "#0000cd",
                        lightcoral: "#f08080",
                        darkturquoise: "#00ced1",
                        lightcyan: "#e0ffff",
                        ivory: "#fffff0",
                        lightyellow: "#ffffe0",
                        lightsalmon: "#ffa07a",
                        lightseagreen: "#20b2aa",
                        linen: "#faf0e6",
                        mediumaquamarine: "#66cdaa",
                        lemonchiffon: "#fffacd",
                        lime: "#00ff00",
                        khaki: "#f0e68c",
                        mediumseagreen: "#3cb371",
                        limegreen: "#32cd32",
                        mediumspringgreen: "#00fa9a",
                        lightskyblue: "#87cefa",
                        lightblue: "#add8e6",
                        midnightblue: "#191970",
                        lightpink: "#ffb6c1",
                        mistyrose: "#ffe4e1",
                        moccasin: "#ffe4b5",
                        mintcream: "#f5fffa",
                        lightslategray: "#778899",
                        lightslategrey: "#778899",
                        navajowhite: "#ffdead",
                        navy: "#000080",
                        mediumvioletred: "#c71585",
                        powderblue: "#b0e0e6",
                        palegoldenrod: "#eee8aa",
                        oldlace: "#fdf5e6",
                        paleturquoise: "#afeeee",
                        mediumturquoise: "#48d1cc",
                        mediumorchid: "#ba55d3",
                        rebeccapurple: "#663399",
                        lightsteelblue: "#b0c4de",
                        mediumslateblue: "#7b68ee",
                        thistle: "#d8bfd8",
                        tan: "#d2b48c",
                        orchid: "#da70d6",
                        mediumpurple: "#9370db",
                        purple: "#800080",
                        pink: "#ffc0cb",
                        skyblue: "#87ceeb",
                        springgreen: "#00ff7f",
                        palegreen: "#98fb98",
                        red: "#ff0000",
                        yellow: "#ffff00",
                        slateblue: "#6a5acd",
                        lavenderblush: "#fff0f5",
                        peru: "#cd853f",
                        palevioletred: "#db7093",
                        violet: "#ee82ee",
                        teal: "#008080",
                        slategray: "#708090",
                        slategrey: "#708090",
                        aliceblue: "#f0f8ff",
                        darkseagreen: "#8fbc8f",
                        darkolivegreen: "#556b2f",
                        greenyellow: "#adff2f",
                        seagreen: "#2e8b57",
                        seashell: "#fff5ee",
                        tomato: "#ff6347",
                        silver: "#c0c0c0",
                        sienna: "#a0522d",
                        lavender: "#e6e6fa",
                        lightgreen: "#90ee90",
                        orange: "#ffa500",
                        orangered: "#ff4500",
                        steelblue: "#4682b4",
                        royalblue: "#4169e1",
                        turquoise: "#40e0d0",
                        yellowgreen: "#9acd32",
                        salmon: "#fa8072",
                        saddlebrown: "#8b4513",
                        sandybrown: "#f4a460",
                        rosybrown: "#bc8f8f",
                        darksalmon: "#e9967a",
                        lightgoldenrodyellow: "#fafad2",
                        snow: "#fffafa",
                        lightgrey: "#d3d3d3",
                        lightgray: "#d3d3d3",
                        dimgray: "#696969",
                        dimgrey: "#696969",
                        olivedrab: "#6b8e23",
                        olive: "#808000"
                    },
                    n = {};
                for (var i in r) n[r[i]] = i;
                var o = {};
                e.prototype.toName = function(t) {
                    if (!(this.rgba.a || this.rgba.r || this.rgba.g || this.rgba.b)) return "transparent";
                    var i, a = n[this.toHex()];
                    if (a) return a;
                    if (null == t ? void 0 : t.closest) {
                        var l = this.toRgb(),
                            s = 1 / 0,
                            u = "black";
                        if (!o.length)
                            for (var c in r) o[c] = new e(r[c]).toRgb();
                        for (var f in r) {
                            var d = (i = o[f], Math.pow(l.r - i.r, 2) + Math.pow(l.g - i.g, 2) + Math.pow(l.b - i.b, 2));
                            d < s && (s = d, u = f)
                        }
                        return u
                    }
                }, t.string.push([function(t) {
                    var n = t.toLowerCase(),
                        i = "transparent" === n ? "#0000" : r[n];
                    return i ? new e(i).toRgb() : null
                }, "name"])
            }]);
            let a8 = {
                rgb: "toRgb",
                hsl: "toHsl",
                hsv: "toHsv",
                hex: "toHex"
            };

            function a7(e, {
                format: t,
                hasAlpha: r,
                isString: n
            }) {
                let i = e[a8[t] + (n && "hex" !== t ? "String" : "")]();
                return "object" != typeof i || r ? i : function(e, t) {
                    let r = nf({}, e);
                    return t.forEach(t => t in e && delete r[t]), r
                }(i, ["a"])
            }
            P.extend({
                color: () => e => o$(e).isValid()
            });
            let a9 = (e, t) => {
                let r = o$(e);
                if (!r.isValid()) throw Error("Invalid color");
                return a7(r, t)
            };
            var le = Object.freeze({
                __proto__: null,
                schema: e => P().color().test(e),
                sanitize: a9,
                format: (e, t) => a7(o$(e), nf(nf({}, t), {}, {
                    isString: !0,
                    format: "hex"
                })),
                normalize: ({
                    value: e
                }) => {
                    let t = oO(e)[1],
                        r = "object" == typeof e ? "a" in e : "hex" === t && 8 === e.length || /^(rgba)|(hsla)|(hsva)/.test(e),
                        n = {
                            format: "name" === t ? "hex" : t,
                            hasAlpha: r,
                            isString: "string" == typeof e
                        };
                    return {
                        value: a9(e, n),
                        settings: n
                    }
                }
            });
            let lt = nX("div", {
                    position: "relative",
                    boxSizing: "border-box",
                    borderRadius: "$sm",
                    overflow: "hidden",
                    cursor: "pointer",
                    height: "$rowHeight",
                    width: "$rowHeight",
                    backgroundColor: "#fff",
                    backgroundImage: 'url(\'data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill-opacity=".05"><path d="M8 0h8v8H8zM0 8h8v8H0z"/></svg>\')',
                    $inputStyle: "",
                    $hover: "",
                    zIndex: 1,
                    variants: {
                        active: {
                            true: {
                                $inputStyle: "$accent1"
                            }
                        }
                    },
                    "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        right: 0,
                        left: 0,
                        backgroundColor: "currentColor",
                        zIndex: 1
                    }
                }),
                lr = nX("div", {
                    position: "relative",
                    display: "grid",
                    gridTemplateColumns: "$sizes$rowHeight auto",
                    columnGap: "$colGap",
                    alignItems: "center"
                }),
                ln = nX("div", {
                    width: "$colorPickerWidth",
                    height: "$colorPickerHeight",
                    ".react-colorful": {
                        width: "100%",
                        height: "100%",
                        boxShadow: "$level2",
                        cursor: "crosshair"
                    },
                    ".react-colorful__saturation": {
                        borderRadius: "$sm $sm 0 0"
                    },
                    ".react-colorful__alpha, .react-colorful__hue": {
                        height: 10
                    },
                    ".react-colorful__last-control": {
                        borderRadius: "0 0 $sm $sm"
                    },
                    ".react-colorful__pointer": {
                        height: 12,
                        width: 12
                    }
                });

            function li(e, t) {
                return "rgb" !== t ? o$(e).toRgb() : e
            }

            function lo({
                value: e,
                displayValue: t,
                settings: r,
                onUpdate: n
            }) {
                let {
                    emitOnEditStart: i,
                    emitOnEditEnd: o
                } = nH(), {
                    format: a,
                    hasAlpha: l
                } = r, {
                    popinRef: u,
                    wrapperRef: c,
                    shown: f,
                    show: d,
                    hide: h
                } = a6(), p = (0, s.useRef)(0), [m, g] = (0, s.useState)(() => li(e, a)), v = () => {
                    g(li(e, a)), d(), i()
                }, b = () => {
                    h(), o(), window.clearTimeout(p.current)
                }, y = () => {
                    p.current = window.setTimeout(b, 500)
                };
                return (0, s.useEffect)(() => () => window.clearTimeout(p.current), []), s.createElement(s.Fragment, null, s.createElement(lt, {
                    ref: u,
                    active: f,
                    onClick: () => v(),
                    style: {
                        color: t
                    }
                }), f && s.createElement(iv, null, s.createElement(ip, {
                    onPointerUp: b
                }), s.createElement(ln, {
                    ref: c,
                    onMouseEnter: () => window.clearTimeout(p.current),
                    onMouseLeave: e => 0 === e.buttons && y()
                }, s.createElement(l ? ar : ai, {
                    color: m,
                    onChange: n
                }))))
            }
            var la = nf({
                    component: function() {
                        let {
                            value: e,
                            displayValue: t,
                            label: r,
                            onChange: n,
                            onUpdate: i,
                            settings: o
                        } = nH();
                        return s.createElement(iC, {
                            input: !0
                        }, s.createElement(iE, null, r), s.createElement(lr, null, s.createElement(lo, {
                            value: e,
                            displayValue: t,
                            onChange: n,
                            onUpdate: i,
                            settings: o
                        }), s.createElement(ie, {
                            value: t,
                            onChange: n,
                            onUpdate: i
                        })))
                    }
                }, le),
                ll = nf({
                    component: function() {
                        let {
                            label: e,
                            displayValue: t,
                            onUpdate: r,
                            settings: n
                        } = nH();
                        return s.createElement(iC, {
                            input: !0
                        }, s.createElement(iE, null, e), s.createElement(i8, {
                            value: t,
                            settings: n,
                            onUpdate: r
                        }))
                    }
                }, oo(["x", "y", "z"]));
            let ls = nX("div", {
                    $flexCenter: "",
                    position: "relative",
                    backgroundColor: "$elevation3",
                    borderRadius: "$sm",
                    cursor: "pointer",
                    height: "$rowHeight",
                    width: "$rowHeight",
                    touchAction: "none",
                    $draggable: "",
                    $hover: "",
                    "&:active": {
                        cursor: "none"
                    },
                    "&::after": {
                        content: '""',
                        backgroundColor: "$accent2",
                        height: 4,
                        width: 4,
                        borderRadius: 2
                    }
                }),
                lu = nX("div", {
                    $flexCenter: "",
                    width: "$joystickWidth",
                    height: "$joystickHeight",
                    borderRadius: "$sm",
                    boxShadow: "$level2",
                    position: "fixed",
                    zIndex: 1e4,
                    overflow: "hidden",
                    $draggable: "",
                    transform: "translate(-50%, -50%)",
                    variants: {
                        isOutOfBounds: {
                            true: {
                                backgroundColor: "$elevation1"
                            },
                            false: {
                                backgroundColor: "$elevation3"
                            }
                        }
                    },
                    "> div": {
                        position: "absolute",
                        $flexCenter: "",
                        borderStyle: "solid",
                        borderWidth: 1,
                        borderColor: "$highlight1",
                        backgroundColor: "$elevation3",
                        width: "80%",
                        height: "80%",
                        "&::after,&::before": {
                            content: '""',
                            position: "absolute",
                            zindex: 10,
                            backgroundColor: "$highlight1"
                        },
                        "&::before": {
                            width: "100%",
                            height: 1
                        },
                        "&::after": {
                            height: "100%",
                            width: 1
                        }
                    },
                    "> span": {
                        position: "relative",
                        zindex: 100,
                        width: 10,
                        height: 10,
                        backgroundColor: "$accent2",
                        borderRadius: "50%"
                    }
                });

            function lc({
                value: e,
                settings: t,
                onUpdate: r
            }) {
                let n = (0, s.useRef)(),
                    i = (0, s.useRef)(0),
                    o = (0, s.useRef)(0),
                    a = (0, s.useRef)(1),
                    [l, u] = (0, s.useState)(!1),
                    [c, f] = (0, s.useState)(!1),
                    [d, h] = iP(),
                    p = (0, s.useRef)(null),
                    m = (0, s.useRef)(null);
                (0, s.useLayoutEffect)(() => {
                    if (l) {
                        let {
                            top: e,
                            left: t,
                            width: r,
                            height: n
                        } = p.current.getBoundingClientRect();
                        m.current.style.left = t + r / 2 + "px", m.current.style.top = e + n / 2 + "px"
                    }
                }, [l]);
                let {
                    keys: [g, v],
                    joystick: b
                } = t, y = "invertY" === b ? 1 : -1, {
                    [g]: {
                        step: w
                    },
                    [v]: {
                        step: E
                    }
                } = t, x = n3("sizes", "joystickWidth"), S = n3("sizes", "joystickHeight"), k = .8 * parseFloat(x) / 2, _ = .8 * parseFloat(S) / 2, C = (0, s.useCallback)(() => {
                    n.current || (f(!0), i.current && h({
                        x: i.current * k
                    }), o.current && h({
                        y: -(o.current * _)
                    }), n.current = window.setInterval(() => {
                        r(e => {
                            let t = w * i.current * a.current,
                                r = y * E * o.current * a.current;
                            return Array.isArray(e) ? {
                                [g]: e[0] + t,
                                [v]: e[1] + r
                            } : {
                                [g]: e[g] + t,
                                [v]: e[v] + r
                            }
                        })
                    }, 16))
                }, [k, _, r, h, w, E, g, v, y]), O = (0, s.useCallback)(() => {
                    window.clearTimeout(n.current), n.current = void 0, f(!1)
                }, []);
                (0, s.useEffect)(() => {
                    function e(e) {
                        a.current = nI(e)
                    }
                    return window.addEventListener("keydown", e), window.addEventListener("keyup", e), () => {
                        window.clearTimeout(n.current), window.removeEventListener("keydown", e), window.removeEventListener("keyup", e)
                    }
                }, []);
                let R = iR(({
                    first: t,
                    active: n,
                    delta: [l, s],
                    movement: [c, f]
                }) => {
                    t && u(!0);
                    let d = nd(c, -k, k),
                        p = nd(f, -_, _);
                    i.current = Math.abs(c) > Math.abs(d) ? Math.sign(c - d) : 0, o.current = Math.abs(f) > Math.abs(p) ? Math.sign(p - f) : 0;
                    let m = e[g],
                        b = e[v];
                    n ? (i.current || (m += l * w * a.current, h({
                        x: d
                    })), o.current || (b -= y * s * E * a.current, h({
                        y: p
                    })), i.current || o.current ? C() : O(), r({
                        [g]: m,
                        [v]: b
                    })) : (u(!1), i.current = 0, o.current = 0, h({
                        x: 0,
                        y: 0
                    }), O())
                });
                return s.createElement(ls, nB({
                    ref: p
                }, R()), l && s.createElement(iv, null, s.createElement(lu, {
                    ref: m,
                    isOutOfBounds: c
                }, s.createElement("div", null), s.createElement("span", {
                    ref: d
                }))))
            }
            let lf = nX("div", {
                    display: "grid",
                    columnGap: "$colGap",
                    variants: {
                        withJoystick: {
                            true: {
                                gridTemplateColumns: "$sizes$rowHeight auto"
                            },
                            false: {
                                gridTemplateColumns: "auto"
                            }
                        }
                    }
                }),
                ld = ["joystick"],
                lh = oo(["x", "y"]);
            var lp = nf(nf({
                    component: function() {
                        let {
                            label: e,
                            displayValue: t,
                            onUpdate: r,
                            settings: n
                        } = nH();
                        return s.createElement(iC, {
                            input: !0
                        }, s.createElement(iE, null, e), s.createElement(lf, {
                            withJoystick: !!n.joystick
                        }, n.joystick && s.createElement(lc, {
                            value: t,
                            settings: n,
                            onUpdate: r
                        }), s.createElement(i8, {
                            value: t,
                            settings: n,
                            onUpdate: r
                        })))
                    }
                }, lh), {}, {
                    normalize: e => {
                        let {
                            joystick: t = !0
                        } = e, r = r6(e, ld), {
                            value: n,
                            settings: i
                        } = lh.normalize(r);
                        return {
                            value: n,
                            settings: nf(nf({}, i), {}, {
                                joystick: t
                            })
                        }
                    }
                }),
                lm = Object.freeze({
                    __proto__: null,
                    sanitize: e => {
                        if (void 0 !== e) {
                            if (e instanceof File) try {
                                return URL.createObjectURL(e)
                            } catch (e) {
                                return
                            }
                            if ("string" == typeof e && 0 === e.indexOf("blob:")) return e;
                            throw Error(`Invalid image format [undefined | blob |\xa0File].`)
                        }
                    },
                    schema: (e, t) => "object" == typeof t && "image" in t,
                    normalize: ({
                        image: e
                    }) => ({
                        value: e
                    })
                });
            let lg = nX("div", {
                    position: "relative",
                    display: "grid",
                    gridTemplateColumns: "$sizes$rowHeight auto 20px",
                    columnGap: "$colGap",
                    alignItems: "center"
                }),
                lv = nX("div", {
                    $flexCenter: "",
                    overflow: "hidden",
                    height: "$rowHeight",
                    background: "$elevation3",
                    textAlign: "center",
                    color: "inherit",
                    borderRadius: "$sm",
                    outline: "none",
                    userSelect: "none",
                    cursor: "pointer",
                    $inputStyle: "",
                    $hover: "",
                    $focusWithin: "",
                    $active: "$accent1 $elevation1",
                    variants: {
                        isDragAccept: {
                            true: {
                                $inputStyle: "$accent1",
                                backgroundColor: "$elevation1"
                            }
                        }
                    }
                }),
                lb = nX("div", {
                    boxSizing: "border-box",
                    borderRadius: "$sm",
                    height: "$rowHeight",
                    width: "$rowHeight",
                    $inputStyle: "",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    variants: {
                        hasImage: {
                            true: {
                                cursor: "pointer",
                                $hover: "",
                                $active: ""
                            }
                        }
                    }
                }),
                ly = nX("div", {
                    $flexCenter: "",
                    width: "$imagePreviewWidth",
                    height: "$imagePreviewHeight",
                    borderRadius: "$sm",
                    boxShadow: "$level2",
                    pointerEvents: "none",
                    $inputStyle: "",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }),
                lw = nX("div", {
                    fontSize: "0.8em",
                    height: "100%",
                    padding: "$rowGap $md"
                }),
                lE = nX("div", {
                    $flexCenter: "",
                    top: "0",
                    right: "0",
                    marginRight: "$sm",
                    height: "100%",
                    cursor: "pointer",
                    variants: {
                        disabled: {
                            true: {
                                color: "$elevation3",
                                cursor: "default"
                            }
                        }
                    },
                    "&::after,&::before": {
                        content: '""',
                        position: "absolute",
                        height: 2,
                        width: 10,
                        borderRadius: 1,
                        backgroundColor: "currentColor"
                    },
                    "&::after": {
                        transform: "rotate(45deg)"
                    },
                    "&::before": {
                        transform: "rotate(-45deg)"
                    }
                });
            var lx = nf({
                component: function() {
                    let {
                        label: e,
                        value: t,
                        onUpdate: r,
                        disabled: n
                    } = nH(), {
                        popinRef: i,
                        wrapperRef: o,
                        shown: a,
                        show: l,
                        hide: u
                    } = a6(), c = (0, s.useCallback)(e => {
                        e.length && r(e[0])
                    }, [r]), f = (0, s.useCallback)(e => {
                        e.stopPropagation(), r(void 0)
                    }, [r]), {
                        getRootProps: d,
                        getInputProps: h,
                        isDragAccept: p
                    } = aZ({
                        maxFiles: 1,
                        accept: "image/*",
                        onDrop: c,
                        disabled: n
                    });
                    return s.createElement(iC, {
                        input: !0
                    }, s.createElement(iE, null, e), s.createElement(lg, null, s.createElement(lb, {
                        ref: i,
                        hasImage: !!t,
                        onPointerDown: () => !!t && l(),
                        onPointerUp: u,
                        style: {
                            backgroundImage: t ? `url(${t})` : "none"
                        }
                    }), a && !!t && s.createElement(iv, null, s.createElement(ip, {
                        onPointerUp: u,
                        style: {
                            cursor: "pointer"
                        }
                    }), s.createElement(ly, {
                        ref: o,
                        style: {
                            backgroundImage: `url(${t})`
                        }
                    })), s.createElement(lv, d({
                        isDragAccept: p
                    }), s.createElement("input", h()), s.createElement(lw, null, p ? "drop image" : "click or drop")), s.createElement(lE, {
                        onClick: f,
                        disabled: !t
                    })))
                }
            }, lm);
            let lS = P().number(),
                lk = e => ({
                    min: e[0],
                    max: e[1]
                }),
                l_ = (e, {
                    bounds: [t, r]
                }, n) => {
                    let i = Array.isArray(e) ? lk(e) : e,
                        {
                            min: o,
                            max: a
                        } = nf(nf({}, {
                            min: n[0],
                            max: n[1]
                        }), i);
                    return [nd(Number(o), t, Math.max(t, a)), nd(Number(a), Math.min(r, o), r)]
                };
            var lC = Object.freeze({
                __proto__: null,
                schema: (e, t) => P().array().length(2).every.number().test(e) && P().schema({
                    min: lS,
                    max: lS
                }).test(t),
                format: lk,
                sanitize: l_,
                normalize: ({
                    value: e,
                    min: t,
                    max: r
                }) => {
                    let n = {
                            min: t,
                            max: r
                        },
                        i = nf(nf({}, i7(lk(e), {
                            min: n,
                            max: n
                        })), {}, {
                            bounds: [t, r]
                        });
                    return {
                        value: l_(lk(e), i, e),
                        settings: i
                    }
                }
            });
            let lO = ["value", "bounds", "onDrag"],
                lR = ["bounds"],
                lP = nX("div", {
                    display: "grid",
                    columnGap: "$colGap",
                    gridTemplateColumns: "auto calc($sizes$numberInputMinWidth * 2 + $space$rowGap)"
                });

            function lT(e) {
                let {
                    value: t,
                    bounds: [r, n],
                    onDrag: i
                } = e, o = r6(e, lO), a = (0, s.useRef)(null), l = (0, s.useRef)(null), u = (0, s.useRef)(null), c = (0, s.useRef)(0), f = n3("sizes", "scrubberWidth"), d = iR(({
                    event: e,
                    first: s,
                    xy: [d],
                    movement: [h],
                    memo: p = {}
                }) => {
                    if (s) {
                        let {
                            width: i,
                            left: o
                        } = a.current.getBoundingClientRect();
                        c.current = i - parseFloat(f);
                        let s = (null == e ? void 0 : e.target) === l.current || (null == e ? void 0 : e.target) === u.current;
                        p.pos = nv((d - o) / i, r, n);
                        let h = Math.abs(p.pos - t.min) - Math.abs(p.pos - t.max);
                        p.key = h < 0 || 0 === h && p.pos <= t.min ? "min" : "max", s && (p.pos = t[p.key])
                    }
                    let m = p.pos + nv(h / c.current, 0, n - r);
                    return i({
                        [p.key]: iF(m, o[p.key])
                    }), p
                }), h = `calc(${ng(t.min,r,n)} * (100% - ${f} - 8px) + 4px)`, p = `calc(${1-ng(t.max,r,n)} * (100% - ${f} - 8px) + 4px)`;
                return s.createElement(ij, nB({
                    ref: a
                }, d()), s.createElement(iA, null, s.createElement(iD, {
                    style: {
                        left: h,
                        right: p
                    }
                })), s.createElement(iI, {
                    position: "left",
                    ref: l,
                    style: {
                        left: h
                    }
                }), s.createElement(iI, {
                    position: "right",
                    ref: u,
                    style: {
                        right: p
                    }
                }))
            }
            var lM = nf({
                component: function() {
                    let {
                        label: e,
                        displayValue: t,
                        onUpdate: r,
                        settings: n
                    } = nH(), i = r6(n, lR);
                    return s.createElement(s.Fragment, null, s.createElement(iC, {
                        input: !0
                    }, s.createElement(iE, null, e), s.createElement(lP, null, s.createElement(lT, nB({
                        value: t
                    }, n, {
                        onDrag: r
                    })), s.createElement(i8, {
                        value: t,
                        settings: i,
                        onUpdate: r,
                        innerLabelTrim: 0
                    }))))
                }
            }, lC);
            let l$ = () => {
                    let e = new Map;
                    return {
                        on: (t, r) => {
                            let n = e.get(t);
                            void 0 === n && (n = new Set, e.set(t, n)), n.add(r)
                        },
                        off: (t, r) => {
                            let n = e.get(t);
                            void 0 !== n && (n.delete(r), 0 === n.size && e.delete(t))
                        },
                        emit: (t, ...r) => {
                            let n = e.get(t);
                            if (void 0 !== n)
                                for (let e of n) e(...r)
                        }
                    }
                },
                lA = ["type", "value"],
                lI = ["onChange", "transient", "onEditStart", "onEditEnd"],
                lj = new function() {
                    let e = function(e) {
                            let t = "function" == typeof e ? function(e) {
                                    let t;
                                    let r = new Set,
                                        n = (e, n) => {
                                            let i = "function" == typeof e ? e(t) : e;
                                            if (i !== t) {
                                                let e = t;
                                                t = n ? i : Object.assign({}, t, i), r.forEach(r => r(t, e))
                                            }
                                        },
                                        i = () => t,
                                        o = (e, n = i, o = Object.is) => {
                                            console.warn("[DEPRECATED] Please use `subscribeWithSelector` middleware");
                                            let a = n(t);

                                            function l() {
                                                let r = n(t);
                                                if (!o(a, r)) {
                                                    let t = a;
                                                    e(a = r, t)
                                                }
                                            }
                                            return r.add(l), () => r.delete(l)
                                        },
                                        a = {
                                            setState: n,
                                            getState: i,
                                            subscribe: (e, t, n) => t || n ? o(e, t, n) : (r.add(e), () => r.delete(e)),
                                            destroy: () => r.clear()
                                        };
                                    return t = e(n, i, a), a
                                }(e) : e,
                                r = (e = t.getState, r = Object.is) => {
                                    let n;
                                    let [, i] = (0, s.useReducer)(e => e + 1, 0), o = t.getState(), a = (0, s.useRef)(o), l = (0, s.useRef)(e), u = (0, s.useRef)(r), c = (0, s.useRef)(!1), f = (0, s.useRef)();
                                    void 0 === f.current && (f.current = e(o));
                                    let d = !1;
                                    (a.current !== o || l.current !== e || u.current !== r || c.current) && (n = e(o), d = !r(f.current, n)), aJ(() => {
                                        d && (f.current = n), a.current = o, l.current = e, u.current = r, c.current = !1
                                    });
                                    let h = (0, s.useRef)(o);
                                    aJ(() => {
                                        let e = () => {
                                                try {
                                                    let e = t.getState(),
                                                        r = l.current(e);
                                                    u.current(f.current, r) || (a.current = e, f.current = r, i())
                                                } catch (e) {
                                                    c.current = !0, i()
                                                }
                                            },
                                            r = t.subscribe(e);
                                        return t.getState() !== h.current && e(), r
                                    }, []);
                                    let p = d ? n : f.current;
                                    return (0, s.useDebugValue)(p), p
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
                        }(a0(() => ({
                            data: {}
                        }))),
                        t = l$();
                    this.storeId = nb(), this.useStore = e;
                    let r = {},
                        n = new Set;
                    this.getVisiblePaths = () => {
                        let e = this.getData(),
                            t = Object.keys(e),
                            i = [];
                        Object.entries(r).forEach(([e, r]) => {
                            r.render && t.some(t => 0 === t.indexOf(e)) && !r.render(this.get) && i.push(e + ".")
                        });
                        let o = [];
                        return n.forEach(t => {
                            t in e && e[t].__refCount > 0 && i.every(e => -1 === t.indexOf(e)) && (!e[t].render || e[t].render(this.get)) && o.push(t)
                        }), o
                    }, this.setOrderedPaths = e => {
                        e.forEach(e => n.add(e))
                    }, this.orderPaths = e => (this.setOrderedPaths(e), e), this.disposePaths = t => {
                        e.setState(e => {
                            let r = e.data;
                            return t.forEach(e => {
                                if (e in r) {
                                    let t = r[e];
                                    t.__refCount--, 0 === t.__refCount && t.type in o && delete r[e]
                                }
                            }), {
                                data: r
                            }
                        })
                    }, this.dispose = () => {
                        e.setState(() => ({
                            data: {}
                        }))
                    }, this.getFolderSettings = e => r[e] || {}, this.getData = () => e.getState().data, this.addData = (t, r) => {
                        e.setState(e => {
                            let n = e.data;
                            return Object.entries(t).forEach(([e, t]) => {
                                let o = n[e];
                                if (o) {
                                    let {
                                        type: e,
                                        value: n
                                    } = t, a = r6(t, lA);
                                    e !== o.type ? r9(i.INPUT_TYPE_OVERRIDE, e) : ((0 === o.__refCount || r) && Object.assign(o, a), o.__refCount++)
                                } else n[e] = nf(nf({}, t), {}, {
                                    __refCount: 1
                                })
                            }), {
                                data: n
                            }
                        })
                    }, this.setValueAtPath = (t, r, n) => {
                        e.setState(e => {
                            let i = e.data;
                            return nT(i[t], r, t, this, n), {
                                data: i
                            }
                        })
                    }, this.setSettingsAtPath = (t, r) => {
                        e.setState(e => {
                            let n = e.data;
                            return n[t].settings = nf(nf({}, n[t].settings), r), {
                                data: n
                            }
                        })
                    }, this.disableInputAtPath = (t, r) => {
                        e.setState(e => {
                            let n = e.data;
                            return n[t].disabled = r, {
                                data: n
                            }
                        })
                    }, this.set = (t, r) => {
                        e.setState(e => {
                            let n = e.data;
                            return Object.entries(t).forEach(([e, t]) => {
                                try {
                                    nT(n[e], t, void 0, void 0, r)
                                } catch (e) {}
                            }), {
                                data: n
                            }
                        })
                    }, this.getInput = e => {
                        try {
                            return this.getData()[e]
                        } catch (t) {
                            r9(i.PATH_DOESNT_EXIST, e)
                        }
                    }, this.get = e => {
                        var t;
                        return null === (t = this.getInput(e)) || void 0 === t ? void 0 : t.value
                    }, this.emitOnEditStart = e => {
                        t.emit(`onEditStart:${e}`, this.get(e), e, nf(nf({}, this.getInput(e)), {}, {
                            get: this.get
                        }))
                    }, this.emitOnEditEnd = e => {
                        t.emit(`onEditEnd:${e}`, this.get(e), e, nf(nf({}, this.getInput(e)), {}, {
                            get: this.get
                        }))
                    }, this.subscribeToEditStart = (e, r) => {
                        let n = `onEditStart:${e}`;
                        return t.on(n, r), () => t.off(n, r)
                    }, this.subscribeToEditEnd = (e, r) => {
                        let n = `onEditEnd:${e}`;
                        return t.on(n, r), () => t.off(n, r)
                    };
                    let a = (e, t, n) => {
                        let l = {};
                        return Object.entries(e).forEach(([e, s]) => {
                            if ("" === e) return r9(i.EMPTY_KEY);
                            let u = a3(t, e);
                            if (s.type === o.FOLDER) Object.assign(l, a(s.schema, u, n)), u in r || (r[u] = s.settings);
                            else if (e in n) r9(i.DUPLICATE_KEYS, e, u, n[e].path);
                            else {
                                let t = function(e, t, r, n) {
                                    let i = function e(t, r, n = {}, i) {
                                            var a, l;
                                            if ("object" != typeof t || Array.isArray(t)) return {
                                                type: i,
                                                input: t,
                                                options: nf({
                                                    key: r,
                                                    label: r,
                                                    optional: !1,
                                                    disabled: !1,
                                                    order: 0
                                                }, n)
                                            };
                                            if ("__customInput" in t) {
                                                let {
                                                    type: n,
                                                    __customInput: i
                                                } = t;
                                                return e(i, r, r6(t, nO), n)
                                            }
                                            let {
                                                render: s,
                                                label: u,
                                                optional: c,
                                                order: f = 0,
                                                disabled: d,
                                                hint: h,
                                                onChange: p,
                                                onEditStart: m,
                                                onEditEnd: g,
                                                transient: v
                                            } = t, b = r6(t, nR), y = nf({
                                                render: s,
                                                key: r,
                                                label: null != u ? u : r,
                                                hint: h,
                                                transient: null != v ? v : !!p,
                                                onEditStart: m,
                                                onEditEnd: g,
                                                disabled: d,
                                                optional: c,
                                                order: f
                                            }, n), {
                                                type: w
                                            } = b, E = r6(b, nP);
                                            return (w = null != i ? i : w) in o ? {
                                                type: w,
                                                input: E,
                                                options: y
                                            } : {
                                                type: w,
                                                input: i && n_(E) && "value" in E ? E.value : nC(E) ? void 0 : E,
                                                options: nf(nf({}, y), {}, {
                                                    onChange: p,
                                                    optional: null !== (a = y.optional) && void 0 !== a && a,
                                                    disabled: null !== (l = y.disabled) && void 0 !== l && l
                                                })
                                            }
                                        }(e, t),
                                        {
                                            type: a,
                                            input: l,
                                            options: s
                                        } = i;
                                    if (a) return a in o ? i : {
                                        type: a,
                                        input: ns(a, l, r, n),
                                        options: s
                                    };
                                    let u = na(l);
                                    return u ? {
                                        type: u,
                                        input: ns(u, l, r, n),
                                        options: s
                                    } : !!(u = na({
                                        value: l
                                    })) && {
                                        type: u,
                                        input: ns(u, {
                                            value: l
                                        }, r, n),
                                        options: s
                                    }
                                }(s, e, u, l);
                                if (t) {
                                    let {
                                        type: r,
                                        options: i,
                                        input: o
                                    } = t, {
                                        onChange: a,
                                        transient: s,
                                        onEditStart: c,
                                        onEditEnd: f
                                    } = i, d = r6(i, lI);
                                    l[u] = nf(nf(nf({
                                        type: r
                                    }, d), o), {}, {
                                        fromPanel: !0
                                    }), n[e] = {
                                        path: u,
                                        onChange: a,
                                        transient: s,
                                        onEditStart: c,
                                        onEditEnd: f
                                    }
                                } else r9(i.UNKNOWN_INPUT, u, s)
                            }
                        }), l
                    };
                    this.getDataFromSchema = e => {
                        let t = {};
                        return [a(e, "", t), t]
                    }
                },
                lD = {
                    collapsed: !1
                },
                lL = e => "__levaInput" in e,
                lz = (e, t) => {
                    let r = {},
                        n = t ? t.toLowerCase() : null;
                    return e.forEach(e => {
                        let [t, i] = function(e) {
                            let t = e.split(".");
                            return [t.pop(), t.join(".") || void 0]
                        }(e);
                        (!n || t.toLowerCase().indexOf(n) > -1) && a2()(r, i, {
                            [t]: {
                                __levaInput: !0,
                                path: e
                            }
                        })
                    }), r
                },
                lN = ["type", "label", "path", "valueKey", "value", "settings", "setValue", "disabled"];

            function lF(e) {
                let {
                    type: t,
                    label: r,
                    path: n,
                    valueKey: o,
                    value: a,
                    settings: l,
                    setValue: u,
                    disabled: c
                } = e, f = r6(e, lN), {
                    displayValue: d,
                    onChange: h,
                    onUpdate: p
                } = iO({
                    type: t,
                    value: a,
                    settings: l,
                    setValue: u
                }), m = no[t].component;
                return m ? s.createElement(nU.Provider, {
                    value: nf({
                        key: o,
                        path: n,
                        id: "" + n,
                        label: r,
                        displayValue: d,
                        value: a,
                        onChange: h,
                        onUpdate: p,
                        settings: l,
                        setValue: u,
                        disabled: c
                    }, f)
                }, s.createElement(ih, {
                    disabled: c
                }, s.createElement(m, null))) : (r9(i.NO_COMPONENT_FOR_TYPE, t, n), null)
            }
            let lB = nX("button", {
                    display: "block",
                    $reset: "",
                    fontWeight: "$button",
                    height: "$rowHeight",
                    borderStyle: "none",
                    borderRadius: "$sm",
                    backgroundColor: "$elevation1",
                    color: "$highlight1",
                    "&:not(:disabled)": {
                        color: "$highlight3",
                        backgroundColor: "$accent2",
                        cursor: "pointer",
                        $hover: "$accent3",
                        $active: "$accent3 $accent1",
                        $focus: ""
                    }
                }),
                lU = nX("div", {
                    $flex: "",
                    justifyContent: "flex-end",
                    gap: "$colGap"
                }),
                lH = nX("button", {
                    $reset: "",
                    cursor: "pointer",
                    borderRadius: "$xs",
                    "&:hover": {
                        backgroundColor: "$elevation3"
                    }
                }),
                lW = ({
                    label: e,
                    opts: t
                }) => {
                    let r = "string" == typeof e && "" === e.trim() ? null : e,
                        n = t;
                    return "object" == typeof t.opts && (void 0 !== n.label && (r = t.label), n = t.opts), {
                        label: r,
                        opts: n
                    }
                },
                lV = nX("canvas", {
                    height: "$monitorHeight",
                    width: "100%",
                    display: "block",
                    borderRadius: "$sm"
                }),
                lq = (0, s.forwardRef)(function({
                    initialValue: e
                }, t) {
                    let r = n3("colors", "highlight3"),
                        n = n3("colors", "elevation2"),
                        i = n3("colors", "highlight1"),
                        [o, a] = (0, s.useMemo)(() => [o$(i).alpha(.4).toRgbString(), o$(i).alpha(.1).toRgbString()], [i]),
                        l = (0, s.useRef)([e]),
                        u = (0, s.useRef)(e),
                        c = (0, s.useRef)(e),
                        f = (0, s.useRef)(),
                        d = (0, s.useCallback)((e, t) => {
                            if (!e) return;
                            let {
                                width: i,
                                height: s
                            } = e, f = new Path2D, d = i / 100, h = .05 * s;
                            for (let e = 0; e < l.current.length; e++) {
                                let t = ng(l.current[e], u.current, c.current),
                                    r = d * e,
                                    n = s - t * (s - 2 * h) - h;
                                f.lineTo(r, n)
                            }
                            t.clearRect(0, 0, i, s);
                            let p = new Path2D(f);
                            p.lineTo(d * (l.current.length + 1), s), p.lineTo(0, s), p.lineTo(0, 0);
                            let m = t.createLinearGradient(0, 0, 0, s);
                            m.addColorStop(0, o), m.addColorStop(1, a), t.fillStyle = m, t.fill(p), t.strokeStyle = n, t.lineJoin = "round", t.lineWidth = 14, t.stroke(f), t.strokeStyle = r, t.lineWidth = 2, t.stroke(f)
                        }, [r, n, o, a]),
                        [h, p] = function(e) {
                            let t = (0, s.useRef)(null),
                                r = (0, s.useRef)(null),
                                n = (0, s.useRef)(!1);
                            return (0, s.useEffect)(() => {
                                let i = nA(() => {
                                    t.current.width = t.current.offsetWidth * window.devicePixelRatio, t.current.height = t.current.offsetHeight * window.devicePixelRatio, e(t.current, r.current)
                                }, 250);
                                return window.addEventListener("resize", i), n.current || (i(), n.current = !0), () => window.removeEventListener("resize", i)
                            }, [e]), (0, s.useEffect)(() => {
                                r.current = t.current.getContext("2d")
                            }, []), [t, r]
                        }(d);
                    return (0, s.useImperativeHandle)(t, () => ({
                        frame: e => {
                            var t;
                            (void 0 === u.current || e < u.current) && (u.current = e), (void 0 === c.current || e > c.current) && (c.current = e), (t = l.current).push(e), t.length > 100 && t.shift(), f.current = requestAnimationFrame(() => d(h.current, p.current))
                        }
                    }), [h, p, d]), (0, s.useEffect)(() => () => cancelAnimationFrame(f.current), []), s.createElement(lV, {
                        ref: h
                    })
                }),
                lG = e => Number.isFinite(e) ? e.toPrecision(2) : e.toString(),
                lK = (0, s.forwardRef)(function({
                    initialValue: e
                }, t) {
                    let [r, n] = (0, s.useState)(lG(e));
                    return (0, s.useImperativeHandle)(t, () => ({
                        frame: e => n(lG(e))
                    }), []), s.createElement("div", null, r)
                });

            function lY(e) {
                return "function" == typeof e ? e() : e.current
            }
            let lZ = ["type", "label", "key"],
                lX = {
                    [o.BUTTON]: function({
                        onClick: e,
                        settings: t,
                        label: r
                    }) {
                        let n = nG();
                        return s.createElement(iC, null, s.createElement(lB, {
                            disabled: t.disabled,
                            onClick: () => e(n.get)
                        }, r))
                    },
                    [o.BUTTON_GROUP]: function(e) {
                        let {
                            label: t,
                            opts: r
                        } = lW(e), n = nG();
                        return s.createElement(iC, {
                            input: !!t
                        }, t && s.createElement(iE, null, t), s.createElement(lU, null, Object.entries(r).map(([e, t]) => s.createElement(lH, {
                            key: e,
                            onClick: () => t(n.get)
                        }, e))))
                    },
                    [o.MONITOR]: function({
                        label: e,
                        objectOrFn: t,
                        settings: r
                    }) {
                        let n = (0, s.useRef)(),
                            i = (0, s.useRef)(lY(t));
                        return (0, s.useEffect)(() => {
                            let e = window.setInterval(() => {
                                var e;
                                document.hidden || null === (e = n.current) || void 0 === e || e.frame(lY(t))
                            }, r.interval);
                            return () => window.clearInterval(e)
                        }, [t, r.interval]), s.createElement(iC, {
                            input: !0
                        }, s.createElement(iE, {
                            align: "top"
                        }, e), r.graph ? s.createElement(lq, {
                            ref: n,
                            initialValue: i.current
                        }) : s.createElement(lK, {
                            ref: n,
                            initialValue: i.current
                        }))
                    }
                },
                lQ = s.memo(({
                    path: e
                }) => {
                    let [t, {
                        set: r,
                        setSettings: n,
                        disable: a,
                        storeId: l,
                        emitOnEditStart: u,
                        emitOnEditEnd: c
                    }] = function(e) {
                        let t = nG(),
                            [r, n] = (0, s.useState)(iM(t.getData(), e)),
                            i = (0, s.useCallback)(r => t.setValueAtPath(e, r, !0), [e, t]),
                            o = (0, s.useCallback)(r => t.setSettingsAtPath(e, r), [e, t]),
                            a = (0, s.useCallback)(r => t.disableInputAtPath(e, r), [e, t]),
                            l = (0, s.useCallback)(() => t.emitOnEditStart(e), [e, t]),
                            u = (0, s.useCallback)(() => t.emitOnEditEnd(e), [e, t]);
                        return (0, s.useEffect)(() => {
                            n(iM(t.getData(), e));
                            let r = t.useStore.subscribe(t => iM(t.data, e), n, {
                                equalityFn: E
                            });
                            return () => r()
                        }, [t, e]), [r, {
                            set: i,
                            setSettings: o,
                            disable: a,
                            storeId: t.storeId,
                            emitOnEditStart: l,
                            emitOnEditEnd: u
                        }]
                    }(e);
                    if (!t) return null;
                    let {
                        type: f,
                        label: d,
                        key: h
                    } = t, p = r6(t, lZ);
                    if (f in o) {
                        let t = lX[f];
                        return s.createElement(t, nB({
                            label: d,
                            path: e
                        }, p))
                    }
                    return f in no ? s.createElement(lF, nB({
                        key: l + e,
                        type: f,
                        label: d,
                        storeId: l,
                        path: e,
                        valueKey: h,
                        setValue: r,
                        setSettings: n,
                        disable: a,
                        emitOnEditStart: u,
                        emitOnEditEnd: c
                    }, p)) : (ne(i.UNSUPPORTED_INPUT, f, e), null)
                });

            function lJ({
                toggle: e,
                toggled: t,
                name: r
            }) {
                return s.createElement(io, {
                    onClick: () => e()
                }, s.createElement(ik, {
                    toggled: t
                }), s.createElement("div", null, r))
            }
            let l0 = ({
                    name: e,
                    path: t,
                    tree: r
                }) => {
                    let n = nG(),
                        i = a3(t, e),
                        {
                            collapsed: o,
                            color: a
                        } = n.getFolderSettings(i),
                        [l, u] = (0, s.useState)(!o),
                        c = (0, s.useRef)(null),
                        f = n3("colors", "folderWidgetColor"),
                        d = n3("colors", "folderTextColor");
                    return (0, s.useLayoutEffect)(() => {
                        c.current.style.setProperty("--leva-colors-folderWidgetColor", a || f), c.current.style.setProperty("--leva-colors-folderTextColor", a || d)
                    }, [a, f, d]), s.createElement(ir, {
                        ref: c
                    }, s.createElement(lJ, {
                        name: e,
                        toggled: l,
                        toggle: () => u(e => !e)
                    }), s.createElement(l1, {
                        parent: i,
                        tree: r,
                        toggled: l
                    }))
                },
                l1 = s.memo(({
                    isRoot: e = !1,
                    fill: t = !1,
                    flat: r = !1,
                    parent: n,
                    tree: i,
                    toggled: o
                }) => {
                    let {
                        wrapperRef: a,
                        contentRef: l
                    } = function(e) {
                        let t = (0, s.useRef)(null),
                            r = (0, s.useRef)(null),
                            n = (0, s.useRef)(!0);
                        return (0, s.useLayoutEffect)(() => {
                            e || (t.current.style.height = "0px", t.current.style.overflow = "hidden")
                        }, []), (0, s.useEffect)(() => {
                            let i;
                            if (n.current) {
                                n.current = !1;
                                return
                            }
                            let o = t.current,
                                a = () => {
                                    e && (o.style.removeProperty("height"), o.style.removeProperty("overflow"), r.current.scrollIntoView({
                                        behavior: "smooth",
                                        block: "nearest"
                                    }))
                                };
                            o.addEventListener("transitionend", a, {
                                once: !0
                            });
                            let {
                                height: l
                            } = r.current.getBoundingClientRect();
                            return o.style.height = l + "px", e || (o.style.overflow = "hidden", i = window.setTimeout(() => o.style.height = "0px", 50)), () => {
                                o.removeEventListener("transitionend", a), clearTimeout(i)
                            }
                        }, [e]), {
                            wrapperRef: t,
                            contentRef: r
                        }
                    }(o), u = nG(), c = ([e, t]) => {
                        var r;
                        return (lL(t) ? null === (r = u.getInput(t.path)) || void 0 === r ? void 0 : r.order : u.getFolderSettings(a3(n, e)).order) || 0
                    }, f = Object.entries(i).sort((e, t) => c(e) - c(t));
                    return s.createElement(ii, {
                        ref: a,
                        isRoot: e,
                        fill: t,
                        flat: r
                    }, s.createElement(ia, {
                        ref: l,
                        isRoot: e,
                        toggled: o
                    }, f.map(([e, t]) => lL(t) ? s.createElement(lQ, {
                        key: t.path,
                        valueKey: t.valueKey,
                        path: t.path
                    }) : s.createElement(l0, {
                        key: e,
                        name: e,
                        path: n,
                        tree: t
                    }))))
                }),
                l2 = nX("div", {
                    position: "relative",
                    fontFamily: "$mono",
                    fontSize: "$root",
                    color: "$rootText",
                    backgroundColor: "$elevation1",
                    variants: {
                        fill: {
                            false: {
                                position: "fixed",
                                top: "10px",
                                right: "10px",
                                zIndex: 1e3,
                                width: "$rootWidth"
                            },
                            true: {
                                position: "relative",
                                width: "100%"
                            }
                        },
                        flat: {
                            false: {
                                borderRadius: "$lg",
                                boxShadow: "$level1"
                            }
                        },
                        oneLineLabels: {
                            true: {
                                [`${is}`]: {
                                    gridTemplateColumns: "auto",
                                    gridAutoColumns: "minmax(max-content, 1fr)",
                                    gridAutoRows: "minmax($sizes$rowHeight), auto)",
                                    rowGap: 0,
                                    columnGap: 0,
                                    marginTop: "$rowGap"
                                }
                            }
                        },
                        hideTitleBar: {
                            true: {
                                $$titleBarHeight: "0px"
                            },
                            false: {
                                $$titleBarHeight: "$sizes$titleBarHeight"
                            }
                        }
                    },
                    "&,*,*:after,*:before": {
                        boxSizing: "border-box"
                    },
                    "*::selection": {
                        backgroundColor: "$accent2"
                    }
                }),
                l3 = nX("i", {
                    $flexCenter: "",
                    width: 40,
                    userSelect: "none",
                    cursor: "pointer",
                    "> svg": {
                        fill: "$highlight1",
                        transition: "transform 350ms ease, fill 250ms ease"
                    },
                    "&:hover > svg": {
                        fill: "$highlight3"
                    },
                    variants: {
                        active: {
                            true: {
                                "> svg": {
                                    fill: "$highlight2"
                                }
                            }
                        }
                    }
                }),
                l5 = nX("div", {
                    display: "flex",
                    alignItems: "stretch",
                    justifyContent: "space-between",
                    height: "$titleBarHeight",
                    variants: {
                        mode: {
                            drag: {
                                cursor: "grab"
                            }
                        }
                    }
                }),
                l4 = nX("div", {
                    $flex: "",
                    position: "relative",
                    width: "100%",
                    overflow: "hidden",
                    transition: "height 250ms ease",
                    color: "$highlight3",
                    paddingLeft: "$md",
                    [`> ${l3}`]: {
                        height: 30
                    },
                    variants: {
                        toggled: {
                            true: {
                                height: 30
                            },
                            false: {
                                height: 0
                            }
                        }
                    }
                }),
                l6 = nX("input", {
                    $reset: "",
                    flex: 1,
                    position: "relative",
                    height: 30,
                    width: "100%",
                    backgroundColor: "transparent",
                    fontSize: "10px",
                    borderRadius: "$root",
                    "&:focus": {},
                    "&::placeholder": {
                        color: "$highlight2"
                    }
                }),
                l8 = nX("div", {
                    touchAction: "none",
                    $flexCenter: "",
                    flex: 1,
                    "> svg": {
                        fill: "$highlight1"
                    },
                    color: "$highlight1",
                    variants: {
                        drag: {
                            true: {
                                $draggable: "",
                                "> svg": {
                                    transition: "fill 250ms ease"
                                },
                                "&:hover": {
                                    color: "$highlight3"
                                },
                                "&:hover > svg": {
                                    fill: "$highlight3"
                                }
                            }
                        },
                        filterEnabled: {
                            false: {
                                paddingRight: 40
                            }
                        }
                    }
                }),
                l7 = s.forwardRef(({
                    setFilter: e,
                    toggle: t
                }, r) => {
                    let [n, i] = (0, s.useState)(""), o = (0, s.useMemo)(() => nA(e, 250), [e]), a = () => {
                        e(""), i("")
                    };
                    return (0, s.useEffect)(() => {
                        o(n)
                    }, [n, o]), s.createElement(s.Fragment, null, s.createElement(l6, {
                        ref: r,
                        value: n,
                        placeholder: "[Open filter with CMD+SHIFT+L]",
                        onPointerDown: e => e.stopPropagation(),
                        onChange: e => {
                            let r = e.currentTarget.value;
                            t(!0), i(r)
                        }
                    }), s.createElement(l3, {
                        onClick: () => a(),
                        style: {
                            visibility: n ? "visible" : "hidden"
                        }
                    }, s.createElement("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        height: "14",
                        width: "14",
                        viewBox: "0 0 20 20",
                        fill: "currentColor"
                    }, s.createElement("path", {
                        fillRule: "evenodd",
                        d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",
                        clipRule: "evenodd"
                    }))))
                });

            function l9({
                setFilter: e,
                onDrag: t,
                onDragStart: r,
                onDragEnd: n,
                toggle: i,
                toggled: o,
                title: a,
                drag: l,
                filterEnabled: u,
                from: c
            }) {
                let [f, d] = (0, s.useState)(!1), h = (0, s.useRef)(null);
                (0, s.useEffect)(() => {
                    var e, t;
                    f ? null === (e = h.current) || void 0 === e || e.focus() : null === (t = h.current) || void 0 === t || t.blur()
                }, [f]);
                let p = iR(({
                    offset: [e, i],
                    first: o,
                    last: a
                }) => {
                    t({
                        x: e,
                        y: i
                    }), o && r({
                        x: e,
                        y: i
                    }), a && n({
                        x: e,
                        y: i
                    })
                }, {
                    filterTaps: !0,
                    from: ({
                        offset: [e, t]
                    }) => [(null == c ? void 0 : c.x) || e, (null == c ? void 0 : c.y) || t]
                });
                return (0, s.useEffect)(() => {
                    let e = e => {
                        "L" === e.key && e.shiftKey && e.metaKey && d(e => !e)
                    };
                    return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e)
                }, []), s.createElement(s.Fragment, null, s.createElement(l5, {
                    mode: l ? "drag" : void 0
                }, s.createElement(l3, {
                    active: !o,
                    onClick: () => i()
                }, s.createElement(ik, {
                    toggled: o,
                    width: 12,
                    height: 8
                })), s.createElement(l8, nB({}, l ? p() : {}, {
                    drag: l,
                    filterEnabled: u
                }), void 0 === a && l ? s.createElement("svg", {
                    width: "20",
                    height: "10",
                    viewBox: "0 0 28 14",
                    xmlns: "http://www.w3.org/2000/svg"
                }, s.createElement("circle", {
                    cx: "2",
                    cy: "2",
                    r: "2"
                }), s.createElement("circle", {
                    cx: "14",
                    cy: "2",
                    r: "2"
                }), s.createElement("circle", {
                    cx: "26",
                    cy: "2",
                    r: "2"
                }), s.createElement("circle", {
                    cx: "2",
                    cy: "12",
                    r: "2"
                }), s.createElement("circle", {
                    cx: "14",
                    cy: "12",
                    r: "2"
                }), s.createElement("circle", {
                    cx: "26",
                    cy: "12",
                    r: "2"
                })) : a), u && s.createElement(l3, {
                    active: f,
                    onClick: () => d(e => !e)
                }, s.createElement("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    height: "20",
                    viewBox: "0 0 20 20"
                }, s.createElement("path", {
                    d: "M9 9a2 2 0 114 0 2 2 0 01-4 0z"
                }), s.createElement("path", {
                    fillRule: "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a4 4 0 00-3.446 6.032l-2.261 2.26a1 1 0 101.414 1.415l2.261-2.261A4 4 0 1011 5z",
                    clipRule: "evenodd"
                })))), s.createElement(l4, {
                    toggled: f
                }, s.createElement(l7, {
                    ref: h,
                    setFilter: e,
                    toggle: i
                })))
            }
            let se = ["store", "hidden", "theme", "collapsed"];

            function st(e) {
                let {
                    store: t,
                    hidden: r = !1,
                    theme: n,
                    collapsed: i = !1
                } = e, o = r6(e, se), a = a5(() => (function(e) {
                    let t = nK();
                    if (!e) return {
                        theme: t,
                        className: ""
                    };
                    Object.keys(e).forEach(r => {
                        Object.assign(t[r], e[r])
                    });
                    let r = nJ(t);
                    return {
                        theme: t,
                        className: r.className
                    }
                })(n), [n]), [l, u] = (0, s.useState)(!i), c = "object" == typeof i ? !i.collapsed : l, f = (0, s.useMemo)(() => "object" == typeof i ? e => {
                    "function" == typeof e ? i.onChange(!e(!i.collapsed)) : i.onChange(!e)
                } : u, [i]);
                return !t || r ? null : s.createElement(nW.Provider, {
                    value: a
                }, s.createElement(sr, nB({
                    store: t
                }, o, {
                    toggled: c,
                    setToggle: f,
                    rootClass: a.className
                })))
            }
            let sr = s.memo(({
                    store: e,
                    rootClass: t,
                    fill: r = !1,
                    flat: n = !1,
                    neverHide: i = !1,
                    oneLineLabels: o = !1,
                    titleBar: a = {
                        title: void 0,
                        drag: !0,
                        filter: !0,
                        position: void 0,
                        onDrag: void 0,
                        onDragStart: void 0,
                        onDragEnd: void 0
                    },
                    hideCopyButton: l = !1,
                    toggled: u,
                    setToggle: c
                }) => {
                    var f, d;
                    let h = a4(e),
                        [p, m] = (0, s.useState)(""),
                        g = (0, s.useMemo)(() => lz(h, p), [h, p]),
                        [v, b] = iP(),
                        y = i || h.length > 0,
                        w = "object" == typeof a && a.title || void 0,
                        E = "object" != typeof a || null === (f = a.drag) || void 0 === f || f,
                        x = "object" != typeof a || null === (d = a.filter) || void 0 === d || d,
                        S = "object" == typeof a && a.position || void 0,
                        k = "object" == typeof a && a.onDrag || void 0,
                        _ = "object" == typeof a && a.onDragStart || void 0,
                        C = "object" == typeof a && a.onDragEnd || void 0;
                    return s.useEffect(() => {
                        b({
                            x: null == S ? void 0 : S.x,
                            y: null == S ? void 0 : S.y
                        })
                    }, [S, b]), n2(), s.createElement(nq.Provider, {
                        value: {
                            hideCopyButton: l
                        }
                    }, s.createElement(l2, {
                        ref: v,
                        className: t,
                        fill: r,
                        flat: n,
                        oneLineLabels: o,
                        hideTitleBar: !a,
                        style: {
                            display: y ? "block" : "none"
                        }
                    }, a && s.createElement(l9, {
                        onDrag: e => {
                            b(e), null == k || k(e)
                        },
                        onDragStart: e => null == _ ? void 0 : _(e),
                        onDragEnd: e => null == C ? void 0 : C(e),
                        setFilter: m,
                        toggle: e => c(t => null != e ? e : !t),
                        toggled: u,
                        title: w,
                        drag: E,
                        filterEnabled: x,
                        from: S
                    }), y && s.createElement(nV.Provider, {
                        value: e
                    }, s.createElement(l1, {
                        isRoot: !0,
                        fill: r,
                        flat: n,
                        tree: g,
                        toggled: u
                    }))))
                }),
                sn = ["isRoot"],
                si = !1,
                so = null;

            function sa(e) {
                let {
                    isRoot: t = !1
                } = e, r = r6(e, sn);
                return (0, s.useEffect)(() => (si = !0, !t && so && (so.remove(), so = null), () => {
                    t || (si = !1)
                }), [t]), s.createElement(st, nB({
                    store: lj
                }, r))
            }

            function sl(e, t, r, n, i) {
                var a;
                let u, c, f, d, h;
                let {
                    folderName: p,
                    schema: m,
                    folderSettings: g,
                    hookSettings: v,
                    deps: b
                } = ("string" == typeof e ? (h = e, u = t, Array.isArray(r) ? d = r : r && ("store" in r ? (f = r, d = n) : (c = r, Array.isArray(n) ? d = n : (f = n, d = i)))) : (u = e, Array.isArray(t) ? d = t : (f = t, d = r)), {
                    schema: u,
                    folderName: h,
                    folderSettings: c,
                    hookSettings: f,
                    deps: d || []
                }), y = "function" == typeof m, w = (0, s.useRef)(!1), x = (0, s.useRef)(!0), S = a5(() => {
                    w.current = !0;
                    let e = "function" == typeof m ? m() : m;
                    return p ? {
                        [p]: {
                            type: o.FOLDER,
                            schema: e,
                            settings: nf(nf({}, lD), g)
                        }
                    } : e
                }, b);
                a = !(null != v && v.store), (0, s.useEffect)(() => {
                    a && !si && (!so && (so = document.getElementById("leva__root") || Object.assign(document.createElement("div"), {
                        id: "leva__root"
                    }), document.body && (document.body.appendChild(so), function(e, t) {
                        let r = console.error;
                        console.error = () => {}, l.render(e, t), console.error = r
                    }(s.createElement(sa, {
                        isRoot: !0
                    }), so))), si = !0)
                }, [a]);
                let [k] = (0, s.useState)(() => (null == v ? void 0 : v.store) || lj), [_, C] = (0, s.useMemo)(() => k.getDataFromSchema(S), [k, S]), [O, R, P, T, M] = (0, s.useMemo)(() => {
                    let e = [],
                        t = [],
                        r = {},
                        n = {},
                        i = {};
                    return Object.values(C).forEach(({
                        path: o,
                        onChange: a,
                        onEditStart: l,
                        onEditEnd: s,
                        transient: u
                    }) => {
                        e.push(o), a ? (r[o] = a, u || t.push(o)) : t.push(o), l && (n[o] = l), s && (i[o] = s)
                    }), [e, t, r, n, i]
                }, [C]), $ = (0, s.useMemo)(() => k.orderPaths(O), [O, k]), A = k.useStore(e => {
                    var t;
                    return t = nf(nf({}, _), e.data), Object.entries(R.reduce((e, r) => (t && t.hasOwnProperty(r) && (e[r] = t[r]), e), {})).reduce((e, [, {
                        value: t,
                        disabled: r,
                        key: n
                    }]) => (e[n] = r ? void 0 : t, e), {})
                }, E), I = (0, s.useCallback)(e => {
                    let t = Object.entries(e).reduce((e, [t, r]) => Object.assign(e, {
                        [C[t].path]: r
                    }), {});
                    k.set(t, !1)
                }, [k, C]), j = (0, s.useCallback)(e => k.get(C[e].path), [k, C]);
                return ((0, s.useEffect)(() => {
                    let e = !x.current && w.current;
                    return k.addData(_, e), x.current = !1, w.current = !1, () => k.disposePaths($)
                }, [k, $, _]), (0, s.useEffect)(() => {
                    let e = [];
                    return Object.entries(P).forEach(([t, r]) => {
                        r(k.get(t), t, nf({
                            initial: !0,
                            get: k.get
                        }, k.getInput(t)));
                        let n = k.useStore.subscribe(e => {
                            let r = e.data[t];
                            return [r.disabled ? void 0 : r.value, r]
                        }, ([e, n]) => r(e, t, nf({
                            initial: !1,
                            get: k.get
                        }, n)), {
                            equalityFn: E
                        });
                        e.push(n)
                    }), () => e.forEach(e => e())
                }, [k, P]), (0, s.useEffect)(() => {
                    let e = [];
                    return Object.entries(T).forEach(([t, r]) => e.push(k.subscribeToEditStart(t, r))), Object.entries(M).forEach(([t, r]) => e.push(k.subscribeToEditEnd(t, r))), () => e.forEach(e => e())
                }, [T, M, k]), y) ? [A, I, j] : A
            }
            nl(a.SELECT, iG), nl(a.IMAGE, lx), nl(a.NUMBER, iB), nl(a.COLOR, la), nl(a.STRING, iQ), nl(a.BOOLEAN, i2), nl(a.INTERVAL, lM), nl(a.VECTOR3D, ll), nl(a.VECTOR2D, lp)
        },
        4529: function(e, t, r) {
            "use strict";
            var n = r(1833),
                i = r(9386),
                o = r(3200),
                a = r(1086);
            e.exports = function(e, t, r) {
                if (!n(e)) throw TypeError("expected an object");
                if ("string" != typeof t || null == r) return i.apply(null, arguments);
                if ("string" == typeof r) return a(e, t, r), e;
                var l = o(e, t);
                return n(r) && n(l) && (r = i({}, l, r)), a(e, t, r), e
            }
        },
        9386: function(e, t, r) {
            "use strict";
            var n = r(1833),
                i = r(2561);

            function o(e, t) {
                for (var r = arguments.length, n = 0; ++n < r;) {
                    var o = arguments[n];
                    l(o) && i(o, a, e)
                }
                return e
            }

            function a(e, t) {
                if ("__proto__" !== t && "constructor" !== t && "prototype" !== t) {
                    var r = this[t];
                    l(e) && l(r) ? o(r, e) : this[t] = e
                }
            }

            function l(e) {
                return n(e) && !Array.isArray(e)
            }
            e.exports = o
        },
        2703: function(e, t, r) {
            "use strict";
            var n = r(414);

            function i() {}

            function o() {}
            o.resetWarningCache = i, e.exports = function() {
                function e(e, t, r, i, o, a) {
                    if (a !== n) {
                        var l = Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
                        throw l.name = "Invariant Violation", l
                    }
                }

                function t() {
                    return e
                }
                e.isRequired = e;
                var r = {
                    array: e,
                    bigint: e,
                    bool: e,
                    func: e,
                    number: e,
                    object: e,
                    string: e,
                    symbol: e,
                    any: e,
                    arrayOf: t,
                    element: e,
                    elementType: e,
                    instanceOf: t,
                    node: e,
                    objectOf: t,
                    oneOf: t,
                    oneOfType: t,
                    shape: t,
                    exact: t,
                    checkPropTypes: o,
                    resetWarningCache: i
                };
                return r.PropTypes = r, r
            }
        },
        5697: function(e, t, r) {
            e.exports = r(2703)()
        },
        414: function(e) {
            "use strict";
            e.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
        },
        1086: function(e, t, r) {
            "use strict";
            var n = r(7853),
                i = r(6919),
                o = r(5299),
                a = r(4642);

            function l(e) {
                return "__proto__" !== e && "constructor" !== e && "prototype" !== e
            }
            e.exports = function(e, t, r) {
                if (!a(e) || (Array.isArray(t) && (t = [].concat.apply([], t).join(".")), "string" != typeof t)) return e;
                for (var s = n(t, {
                        sep: ".",
                        brackets: !0
                    }).filter(l), u = s.length, c = -1, f = e; ++c < u;) {
                    var d = s[c];
                    if (c !== u - 1) {
                        a(f[d]) || (f[d] = {}), f = f[d];
                        continue
                    }
                    o(f[d]) && o(r) ? f[d] = i({}, f[d], r) : f[d] = r
                }
                return e
            }
        },
        4642: function(e) {
            "use strict";
            e.exports = function(e) {
                return null != e && ("object" == typeof e || "function" == typeof e)
            }
        },
        7853: function(e, t, r) {
            "use strict";
            var n = r(8071);

            function i(e, t, r, n) {
                var o = e.indexOf(t, r);
                return "\\" === e.charAt(o - 1) ? i(e, t, o + 1) : o
            }
            e.exports = function(e, t, r) {
                if ("string" != typeof e) throw TypeError("expected a string");
                "function" == typeof t && (r = t, t = null), "string" == typeof t && (t = {
                    sep: t
                });
                var o, a, l = n({
                        sep: "."
                    }, t),
                    s = l.quotes || ['"', "'", "`"];
                !0 === l.brackets ? o = {
                    "<": ">",
                    "(": ")",
                    "[": "]",
                    "{": "}"
                } : l.brackets && (o = l.brackets);
                var u = [],
                    c = [],
                    f = [""],
                    d = l.sep,
                    h = e.length,
                    p = -1;

                function m() {
                    if (o && c.length) return o[c[c.length - 1]]
                }
                for (; ++p < h;) {
                    var g, v, b = e[p],
                        y = e[p + 1],
                        w = {
                            val: b,
                            idx: p,
                            arr: f,
                            str: e
                        };
                    if (u.push(w), "\\" === b) {
                        w.val = !0 === (g = p, "function" == typeof l.keepEscaping ? l.keepEscaping(e, g) : !0 === l.keepEscaping || "\\" === e[g + 1]) ? b + y : y, w.escaped = !0, "function" == typeof r && r(w), f[f.length - 1] += w.val, p++;
                        continue
                    }
                    if (o && o[b]) {
                        c.push(b);
                        var E = m(),
                            x = p + 1;
                        if (-1 !== e.indexOf(E, x + 1))
                            for (; c.length && x < h;) {
                                var S = e[++x];
                                if ("\\" === S) {
                                    S++;
                                    continue
                                }
                                if (-1 !== s.indexOf(S)) {
                                    x = i(e, S, x + 1);
                                    continue
                                }
                                if (E = m(), c.length && -1 === e.indexOf(E, x + 1)) break;
                                if (o[S]) {
                                    c.push(S);
                                    continue
                                }
                                E === S && c.pop()
                            }
                        if (-1 === (a = x)) {
                            f[f.length - 1] += b;
                            continue
                        }
                        b = e.slice(p, a + 1), w.val = b, w.idx = p = a
                    }
                    if (-1 !== s.indexOf(b)) {
                        if (-1 === (a = i(e, b, p + 1))) {
                            f[f.length - 1] += b;
                            continue
                        }
                        b = !0 === (v = b, !0 === l.keepDoubleQuotes && '"' === v || !0 === l.keepSingleQuotes && "'" === v || l.keepQuotes) ? e.slice(p, a + 1) : e.slice(p + 1, a), w.val = b, w.idx = p = a
                    }
                    if ("function" == typeof r && (r(w, u), b = w.val, p = w.idx), w.val === d && !1 !== w.split) {
                        f.push("");
                        continue
                    }
                    f[f.length - 1] += w.val
                }
                return f
            }
        },
        8071: function(e, t, r) {
            "use strict";
            var n = r(1833),
                i = r(1052);

            function o(e) {
                return e && "object" == typeof e || n(e)
            }
            e.exports = Object.assign || function(e) {
                if (null == e) throw TypeError("Cannot convert undefined or null to object");
                o(e) || (e = {});
                for (var t = 1; t < arguments.length; t++) {
                    var r, n = arguments[t];
                    (r = n) && "string" == typeof r && (n = function(e) {
                        var t = {};
                        for (var r in e) t[r] = e[r];
                        return t
                    }(n)), o(n) && (function(e, t) {
                        for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r])
                    }(e, n), i(e, n))
                }
                return e
            }
        },
        7462: function(e, t, r) {
            "use strict";

            function n() {
                return (n = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(this, arguments)
            }
            r.d(t, {
                Z: function() {
                    return n
                }
            })
        },
        3467: function(e, t, r) {
            "use strict";
            let n;
            r.d(t, {
                x: function() {
                    return f
                }
            });
            var i = r(5893),
                o = r(9477),
                a = r(7294),
                l = r(9662),
                s = r(2371);
            let u = (0, a.createContext)(null),
                c = e => (e.getAttributes() & s.VB.CONVOLUTION) === s.VB.CONVOLUTION,
                f = a.memo((0, a.forwardRef)(({
                    children: e,
                    camera: t,
                    scene: r,
                    resolutionScale: f,
                    enabled: d = !0,
                    renderPriority: h = 1,
                    autoClear: p = !0,
                    depthBuffer: m,
                    enableNormalPass: g,
                    stencilBuffer: v,
                    multisampling: b = 8,
                    frameBufferType: y = o.HalfFloatType
                }, w) => {
                    let {
                        gl: E,
                        scene: x,
                        camera: S,
                        size: k
                    } = (0, l.A)(), _ = r || x, C = t || S, [O, R, P] = (0, a.useMemo)(() => {
                        let e = function() {
                                var e;
                                if (void 0 !== n) return n;
                                try {
                                    let t;
                                    let r = document.createElement("canvas");
                                    return n = !!(window.WebGL2RenderingContext && (t = r.getContext("webgl2"))), t && (null == (e = t.getExtension("WEBGL_lose_context")) || e.loseContext()), n
                                } catch (e) {
                                    return n = !1
                                }
                            }(),
                            t = new s.xC(E, {
                                depthBuffer: m,
                                stencilBuffer: v,
                                multisampling: b > 0 && e ? b : 0,
                                frameBufferType: y
                            });
                        t.addPass(new s.CD(_, C));
                        let r = null,
                            i = null;
                        return g && ((i = new s.gh(_, C)).enabled = !1, t.addPass(i), void 0 !== f && e && ((r = new s.xs({
                            normalBuffer: i.texture,
                            resolutionScale: f
                        })).enabled = !1, t.addPass(r))), [t, i, r]
                    }, [C, E, m, v, b, y, _, g, f]);
                    (0, a.useEffect)(() => null == O ? void 0 : O.setSize(k.width, k.height), [O, k]), (0, l.C)((e, t) => {
                        if (d) {
                            let e = E.autoClear;
                            E.autoClear = p, v && !p && E.clearStencil(), O.render(t), E.autoClear = e
                        }
                    }, d ? h : 0);
                    let T = (0, a.useRef)(null),
                        M = (0, l.y)(T);
                    (0, a.useLayoutEffect)(() => {
                        let e = [];
                        if (T.current && M.current && O) {
                            let t = M.current.objects;
                            for (let r = 0; r < t.length; r++) {
                                let n = t[r];
                                if (n instanceof s.Qm) {
                                    let i = [n];
                                    if (!c(n)) {
                                        let e = null;
                                        for (;
                                            (e = t[r + 1]) instanceof s.Qm && !c(e);) i.push(e), r++
                                    }
                                    let o = new s.H5(C, ...i);
                                    e.push(o)
                                } else n instanceof s.w2 && e.push(n)
                            }
                            for (let t of e) null == O || O.addPass(t);
                            R && (R.enabled = !0), P && (P.enabled = !0)
                        }
                        return () => {
                            for (let t of e) null == O || O.removePass(t);
                            R && (R.enabled = !1), P && (P.enabled = !1)
                        }
                    }, [O, e, C, R, P, M]), (0, a.useEffect)(() => {
                        let e = E.toneMapping;
                        return E.toneMapping = o.NoToneMapping, () => {
                            E.toneMapping = e
                        }
                    }, []);
                    let $ = (0, a.useMemo)(() => ({
                        composer: O,
                        normalPass: R,
                        downSamplingPass: P,
                        resolutionScale: f,
                        camera: C,
                        scene: _
                    }), [O, R, P, f, C, _]);
                    return (0, a.useImperativeHandle)(w, () => O, [O]), (0, i.jsx)(u.Provider, {
                        value: $,
                        children: (0, i.jsx)("group", {
                            ref: T,
                            children: e
                        })
                    })
                }))
        },
        9139: function(e, t, r) {
            "use strict";
            let n, i;
            r.d(t, {
                d: function() {
                    return f
                }
            });
            var o = r(2371),
                a = r(5893),
                l = r(7294),
                s = r(9662);
            let u = 0,
                c = new WeakMap,
                f = (n = o.rk, i = {
                    blendFunction: o.YQ.ADD
                }, l.forwardRef(function({
                    blendFunction: e = null == i ? void 0 : i.blendFunction,
                    opacity: t = null == i ? void 0 : i.opacity,
                    ...r
                }, o) {
                    let f = c.get(n);
                    if (!f) {
                        let e = `@react-three/postprocessing/${n.name}-${u++}`;
                        (0, s.e)({
                            [e]: n
                        }), c.set(n, f = e)
                    }
                    let d = (0, s.A)(e => e.camera),
                        h = l.useMemo(() => {
                            var e, t;
                            return [...null != (e = null == i ? void 0 : i.args) ? e : [], ...null != (t = r.args) ? t : [{ ...i,
                                ...r
                            }]]
                        }, [JSON.stringify(r)]);
                    return (0, a.jsx)(f, {
                        camera: d,
                        "blendMode-blendFunction": e,
                        "blendMode-opacity-value": t,
                        ...r,
                        ref: o,
                        args: h
                    })
                }))
        },
        1632: function(e, t, r) {
            "use strict";

            function n(e) {
                return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494
            }

            function i(e) {
                return 1 - n(e)
            }

            function o(e) {
                return ((e *= 2) <= 1 ? n(1 - e) : 2 - n(e - 1)) / 2
            }
            r.d(t, {
                Oo: function() {
                    return o
                },
                M4: function() {
                    return i
                }
            })
        },
        4338: function(e, t, r) {
            "use strict";

            function n(e) {
                return e * (2 - e)
            }
            r.d(t, {
                u4: function() {
                    return n
                }
            })
        },
        5438: function(e, t, r) {
            "use strict";
            r.d(t, {
                LZ: function() {
                    return i
                }
            });
            var n = r(9477);

            function i(e, t = Math.PI / 3) {
                let r = Math.cos(t),
                    i = (1 + 1e-10) * 100,
                    o = [new n.Vector3, new n.Vector3, new n.Vector3],
                    a = new n.Vector3,
                    l = new n.Vector3,
                    s = new n.Vector3,
                    u = new n.Vector3;

                function c(e) {
                    let t = ~~(e.x * i),
                        r = ~~(e.y * i),
                        n = ~~(e.z * i);
                    return `${t},${r},${n}`
                }
                let f = e.index ? e.toNonIndexed() : e,
                    d = f.attributes.position,
                    h = {};
                for (let e = 0, t = d.count / 3; e < t; e++) {
                    let t = 3 * e,
                        r = o[0].fromBufferAttribute(d, t + 0),
                        i = o[1].fromBufferAttribute(d, t + 1),
                        s = o[2].fromBufferAttribute(d, t + 2);
                    a.subVectors(s, i), l.subVectors(r, i);
                    let u = new n.Vector3().crossVectors(a, l).normalize();
                    for (let e = 0; e < 3; e++) {
                        let t = c(o[e]);
                        t in h || (h[t] = []), h[t].push(u)
                    }
                }
                let p = new Float32Array(3 * d.count),
                    m = new n.BufferAttribute(p, 3, !1);
                for (let e = 0, t = d.count / 3; e < t; e++) {
                    let t = 3 * e,
                        n = o[0].fromBufferAttribute(d, t + 0),
                        i = o[1].fromBufferAttribute(d, t + 1),
                        f = o[2].fromBufferAttribute(d, t + 2);
                    a.subVectors(f, i), l.subVectors(n, i), s.crossVectors(a, l).normalize();
                    for (let e = 0; e < 3; e++) {
                        let n = h[c(o[e])];
                        u.set(0, 0, 0);
                        for (let e = 0, t = n.length; e < t; e++) {
                            let t = n[e];
                            s.dot(t) > r && u.add(t)
                        }
                        u.normalize(), m.setXYZ(t + e, u.x, u.y, u.z)
                    }
                }
                return f.setAttribute("normal", m), f
            }
        }
    }
]);