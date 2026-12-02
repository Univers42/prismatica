import * as e from"../../motion/vendor/three.module.js";
import { ACESFilmicToneMapping as t, AdditiveBlending as n, AgXToneMapping as r, AnimationClip as i, BackSide as a, Bone as o, Box3 as s, BoxGeometry as c, BufferAttribute as l, BufferGeometry as u, CineonToneMapping as d, ClampToEdgeWrapping as f, Clock as p, Color as m, ColorManagement as h, DirectionalLight as g, DoubleSide as _, ExtrudeGeometry as v, FileLoader as y, Float32BufferAttribute as b, FrontSide as ee, Group as te, HalfFloatType as ne, ImageBitmapLoader as x, InstancedBufferAttribute as S, InstancedMesh as re, InterleavedBuffer as ie, InterleavedBufferAttribute as ae, Interpolant as oe, InterpolateDiscrete as se, InterpolateLinear as ce, Line as le, LineBasicMaterial as ue, LineLoop as de, LineSegments as fe, LinearFilter as pe, LinearMipmapLinearFilter as me, LinearMipmapNearestFilter as he, LinearSRGBColorSpace as ge, LinearToneMapping as _e, Loader as ve, LoaderUtils as ye, Material as be, MathUtils as xe, Matrix4 as Se, Mesh as Ce, MeshBasicMaterial as we, MeshPhysicalMaterial as C, MeshStandardMaterial as w, MirroredRepeatWrapping as Te, NearestFilter as Ee, NearestMipmapLinearFilter as De, NearestMipmapNearestFilter as Oe, NeutralToneMapping as ke, NoBlending as T, NumberKeyframeTrack as Ae, Object3D as je, OrthographicCamera as Me, PerspectiveCamera as Ne, PointLight as Pe, Points as Fe, PointsMaterial as Ie, PropertyBinding as Le, Quaternion as Re, QuaternionKeyframeTrack as ze, RawShaderMaterial as Be, ReinhardToneMapping as Ve, RepeatWrapping as He, SRGBColorSpace as Ue, SRGBTransfer as We, Scene as Ge, ShaderMaterial as Ke, ShapePath as qe, Skeleton as Je, SkinnedMesh as Ye, Sphere as Xe, SpotLight as Ze, Texture as Qe, TextureLoader as $e, TriangleFanDrawMode as et, TriangleStripDrawMode as tt, TrianglesDrawMode as nt, UniformsUtils as rt, Vector2 as it, Vector3 as at, VectorKeyframeTrack as ot, WebGLRenderTarget as st } from"../../motion/vendor/three.module.js";
// \0rolldown/runtime.js
var ct = Object.create, lt = Object.defineProperty, ut = Object.getOwnPropertyDescriptor, dt = Object.getOwnPropertyNames, ft = Object.getPrototypeOf, pt = Object.prototype.hasOwnProperty, mt = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), ht = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of dt(t)) !pt.call(e, i) && i !== n && (r = ut(t, i), lt(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, gt = (e, t, n) => (n = e == null ? {} : ct(ft(e)), ht(t || !e || !e.__esModule || !pt.call(e, "default") ? lt(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), _t = /* @__PURE__ */ mt(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function ee(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var te = ee.prototype = new b();
	te.constructor = ee, _(te, y.prototype), te.isPureReactComponent = !0;
	var ne = Array.isArray;
	function x() {}
	var S = {
		H: null,
		A: null,
		T: null,
		S: null
	}, re = Object.prototype.hasOwnProperty;
	function ie(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ae(e, t) {
		return ie(e.type, t, e.props);
	}
	function oe(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function se(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var ce = /\/+/g;
	function le(e, t) {
		return typeof e == "object" && e && e.key != null ? se("" + e.key) : t.toString(36);
	}
	function ue(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(x, x) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function de(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, de(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + le(e, 0) : a, ne(o) ? (i = "", c != null && (i = c.replace(ce, "$&/") + "/"), de(o, r, i, "", function(e) {
			return e;
		})) : o != null && (oe(o) && (o = ae(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ce, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ne(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + le(a, u), c += de(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + le(a, u++), c += de(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return de(ue(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function fe(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return de(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function pe(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var me = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function he(e) {
		var t = S.T, n = {};
		n.types = t === null ? null : t.types, S.T = n;
		try {
			var r = e(), i = S.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(x, me);
		} catch (e) {
			me(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), S.T = t;
		}
	}
	function ge(e) {
		var t = S.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else he(ge.bind(null, e));
	}
	var _e = {
		map: fe,
		forEach: function(e, t, n) {
			fe(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return fe(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return fe(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!oe(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = _e, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = ee, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = S, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return S.H.useMemoCache(e);
		}
	}, e.addTransitionType = ge, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !re.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return ie(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) re.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return ie(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = oe, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: pe
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = he, e.unstable_useCacheRefresh = function() {
		return S.H.useCacheRefresh();
	}, e.use = function(e) {
		return S.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return S.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return S.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return S.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return S.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return S.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return S.H.useEffectEvent(e);
	}, e.useId = function() {
		return S.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return S.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return S.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return S.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return S.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return S.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return S.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return S.H.useRef(e);
	}, e.useState = function(e) {
		return S.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return S.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return S.H.useTransition();
	}, e.version = "19.3.1";
})), vt = /* @__PURE__ */ mt(((e, t) => {
	t.exports = _t();
})), yt = /* @__PURE__ */ mt(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function ee(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, te || (te = !0, ae());
			else {
				var t = n(l);
				t !== null && ce(ee, t.startTime - e);
			}
		}
	}
	var te = !1, ne = -1, x = 5, S = -1;
	function re() {
		return g ? !0 : !(e.unstable_now() - S < x);
	}
	function ie() {
		if (g = !1, te) {
			var t = e.unstable_now();
			S = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(ne), ne = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && re());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && ce(ee, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ae() : te = !1;
			}
		}
	}
	var ae;
	if (typeof y == "function") ae = function() {
		y(ie);
	};
	else if (typeof MessageChannel < "u") {
		var oe = new MessageChannel(), se = oe.port2;
		oe.port1.onmessage = ie, ae = function() {
			se.postMessage(null);
		};
	} else ae = function() {
		_(ie, 0);
	};
	function ce(t, n) {
		ne = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : x = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ne), ne = -1) : h = !0, ce(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, te || (te = !0, ae()))), r;
	}, e.unstable_shouldYield = re, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), bt = /* @__PURE__ */ mt(((e, t) => {
	t.exports = yt();
})), xt = /* @__PURE__ */ mt(((e) => {
	var t = vt();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), St = /* @__PURE__ */ mt(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = xt();
})), Ct = /* @__PURE__ */ mt(((e) => {
	var t = bt(), n = vt(), r = St();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function f(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && f(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function p(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function m(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function h(e) {
		var t = [null, null], n = p(e);
		return n === null || g(t, e, n.child, { foundSelf: !1 }), t;
	}
	function g(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && g(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function _(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var v = null, y = null;
	function b(e, t, n) {
		return e === n || e === t && (v = e, !0);
	}
	function ee(e, t, n) {
		return e === n ? (y = e, !1) : e === t && (y !== null && (v = e), !0);
	}
	function te(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function ne(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var x = Object.assign, S = Symbol.for("react.element"), re = Symbol.for("react.transitional.element"), ie = Symbol.for("react.portal"), ae = Symbol.for("react.fragment"), oe = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), ce = Symbol.for("react.consumer"), le = Symbol.for("react.context"), ue = Symbol.for("react.forward_ref"), de = Symbol.for("react.suspense"), fe = Symbol.for("react.suspense_list"), pe = Symbol.for("react.memo"), me = Symbol.for("react.lazy"), he = Symbol.for("react.activity"), ge = Symbol.for("react.legacy_hidden"), _e = Symbol.for("react.memo_cache_sentinel"), ve = Symbol.for("react.view_transition"), ye = Symbol.for("react.recoverable"), be = Symbol.iterator;
	function xe(e) {
		return typeof e != "object" || !e ? null : (e = be && e[be] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var Se = Symbol.for("react.client.reference");
	function Ce(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === Se ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case ae: return "Fragment";
			case se: return "Profiler";
			case oe: return "StrictMode";
			case de: return "Suspense";
			case fe: return "SuspenseList";
			case he: return "Activity";
			case ve: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ie: return "Portal";
			case le: return e.displayName || "Context";
			case ce: return (e._context.displayName || "Context") + ".Consumer";
			case ue:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case pe: return t = e.displayName || null, t === null ? Ce(e.type) || "Memo" : t;
			case me:
				t = e._payload, e = e._init;
				try {
					return Ce(e(t));
				} catch {}
		}
		return null;
	}
	var we = Array.isArray, C = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, w = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Te = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, Ee = [], De = -1;
	function Oe(e) {
		return { current: e };
	}
	function ke(e) {
		0 > De || (e.current = Ee[De], Ee[De] = null, De--);
	}
	function T(e, t) {
		De++, Ee[De] = e.current, e.current = t;
	}
	var Ae = Oe(null), je = Oe(null), Me = Oe(null), Ne = Oe(null);
	function Pe(e, t) {
		switch (T(Me, t), T(je, e), T(Ae, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		ke(Ae), T(Ae, e);
	}
	function Fe() {
		ke(Ae), ke(je), ke(Me);
	}
	function Ie(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, T(Ne, e)), t = Ae.current;
		var n = dp(t, e.type);
		t !== n && (T(je, e), T(Ae, n));
	}
	function Le(e) {
		je.current === e && (ke(Ae), ke(je)), Ne.current === e && (ke(Ne), sh._currentValue = Te);
	}
	var Re, ze;
	function Be(e) {
		if (Re === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Re = t && t[1] || "", ze = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Re + e + ze;
	}
	var Ve = !1;
	function He(e, t) {
		if (!e || Ve) return "";
		Ve = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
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
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ve = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Be(n) : "";
	}
	function Ue(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Be(e.type);
			case 16: return Be("Lazy");
			case 13: return e.child !== t && t !== null ? Be("Suspense Fallback") : Be("Suspense");
			case 19: return Be("SuspenseList");
			case 0:
			case 15: return He(e.type, !1);
			case 11: return He(e.type.render, !1);
			case 1: return He(e.type, !0);
			case 31: return Be("Activity");
			case 30: return Be("ViewTransition");
			default: return "";
		}
	}
	function We(e) {
		try {
			var t = "", n = null;
			do
				t += Ue(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ge = Object.prototype.hasOwnProperty, Ke = t.unstable_scheduleCallback, qe = t.unstable_cancelCallback, Je = t.unstable_shouldYield, Ye = t.unstable_requestPaint, Xe = t.unstable_now, Ze = t.unstable_getCurrentPriorityLevel, Qe = t.unstable_ImmediatePriority, $e = t.unstable_UserBlockingPriority, et = t.unstable_NormalPriority, tt = t.unstable_LowPriority, nt = t.unstable_IdlePriority, rt = t.log, it = t.unstable_setDisableYieldValue, at = null, ot = null;
	function st(e) {
		if (typeof rt == "function" && it(e), ot && typeof ot.setStrictMode == "function") try {
			ot.setStrictMode(at, e);
		} catch {}
	}
	var ct = Math.clz32 ? Math.clz32 : dt, lt = Math.log, ut = Math.LN2;
	function dt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (lt(e) / ut | 0) | 0;
	}
	var ft = 256, pt = 262144, mt = 4194304;
	function ht(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function gt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = ht(n))) : i = ht(o) : i = ht(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = ht(n))) : i = ht(o)) : i = ht(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function _t(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function yt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - ct(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function xt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function Ct() {
		var e = mt;
		return mt <<= 1, !(mt & 62914560) && (mt = 4194304), e;
	}
	function wt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Tt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Et(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - ct(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Dt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Dt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ct(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function Ot(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ct(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function kt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : At(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function At(e) {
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
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function E(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function jt() {
		var e = w.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function D(e, t) {
		var n = w.p;
		try {
			return w.p = e, t();
		} finally {
			w.p = n;
		}
	}
	var Mt = Math.random().toString(36).slice(2), Nt = "__reactFiber$" + Mt, Pt = "__reactProps$" + Mt, Ft = "__reactContainer$" + Mt, It = "__reactEvents$" + Mt, Lt = "__reactListeners$" + Mt, Rt = "__reactHandles$" + Mt, zt = "__reactResources$" + Mt, Bt = "__reactMarker$" + Mt, O = "__reactLoad$" + Mt;
	function Vt(e) {
		delete e[Nt], delete e[Pt], delete e[Lt], delete e[Rt];
	}
	function Ht(e) {
		var t;
		if (t = e[Nt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Ft] || n[Nt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[Nt]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Ut(e) {
		if (e = e[Nt] || e[Ft]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Wt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Gt(e) {
		var t = e[zt];
		return t ||= e[zt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Kt(e) {
		e[Bt] = !0;
	}
	function qt(e) {
		e[O] = void 0;
	}
	var Jt = /* @__PURE__ */ new Set(), Yt = {};
	function k(e, t) {
		Xt(e, t), Xt(e + "Capture", t);
	}
	function Xt(e, t) {
		for (Yt[e] = t, e = 0; e < t.length; e++) Jt.add(t[e]);
	}
	var Zt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Qt = {}, $t = {};
	function en(e) {
		return Ge.call($t, e) ? !0 : Ge.call(Qt, e) ? !1 : Zt.test(e) ? $t[e] = !0 : (Qt[e] = !0, !1);
	}
	var A = !1;
	function tn() {
		var e = A;
		return A = !1, e;
	}
	function nn(e, t, n) {
		if (en(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function rn(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function an(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function on(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function sn(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function cn(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function ln(e) {
		if (!e._valueTracker) {
			var t = sn(e) ? "checked" : "value";
			e._valueTracker = cn(e, t, "" + e[t]);
		}
	}
	function un(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = sn(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var dn = /[\n"\\]/g;
	function fn(e) {
		return e.replace(dn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function pn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + on(t)) : e.value !== "" + on(t) && (e.value = "" + on(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : hn(e, on(n)) : o === "number" && e.value == t ? hn(e, on(e.value)) : hn(e, on(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + on(s) : e.removeAttribute("name");
	}
	function mn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				ln(e);
				return;
			}
			n = n == null ? "" : "" + on(n), t = t == null ? n : "" + on(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), ln(e);
	}
	function hn(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function gn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + on(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function _n(e, t, n) {
		t != null && (t = "" + on(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + on(n);
	}
	function vn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (we(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = on(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), ln(e);
	}
	function yn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var bn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function xn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || bn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Sn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", A = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (xn(e, a, r), A = !0);
		} else for (var o in t) t.hasOwnProperty(o) && xn(e, o, t[o]);
	}
	function Cn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var wn = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Tn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function En(e) {
		return Tn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Dn() {}
	var On = null;
	function kn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var An = null, jn = null;
	function Mn(e) {
		var t = Ut(e);
		if (t && (e = t.stateNode)) {
			var n = e[Pt] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (pn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + fn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Pt] || null;
								if (!a) throw Error(i(90));
								pn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && un(r);
					}
					break;
				case "textarea":
					_n(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && gn(e, !!n.multiple, t, !1);
			}
		}
	}
	var Nn = !1;
	function Pn(e, t, n) {
		if (Nn) return e(t, n);
		Nn = !0;
		try {
			return e(t);
		} finally {
			if (Nn = !1, (An !== null || jn !== null) && (Bd(), An && (t = An, e = jn, jn = An = null, Mn(t), e))) for (t = 0; t < e.length; t++) Mn(e[t]);
		}
	}
	function Fn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Pt] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var In = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Ln = !1;
	if (In) try {
		var Rn = {};
		Object.defineProperty(Rn, "passive", { get: function() {
			Ln = !0;
		} }), window.addEventListener("test", Rn, Rn), window.removeEventListener("test", Rn, Rn);
	} catch {
		Ln = !1;
	}
	var zn = null, Bn = null, Vn = null;
	function Hn() {
		if (Vn) return Vn;
		var e, t = Bn, n = t.length, r, i = "value" in zn ? zn.value : zn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Vn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Un(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Wn() {
		return !0;
	}
	function Gn() {
		return !1;
	}
	function Kn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Wn : Gn, this.isPropagationStopped = Gn, this;
		}
		return x(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Wn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Wn);
			},
			persist: function() {},
			isPersistent: Wn
		}), t;
	}
	var qn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Jn = Kn(qn), Yn = x({}, qn, {
		view: 0,
		detail: 0
	}), Xn = Kn(Yn), Zn, Qn, $n, er = x({}, Yn, {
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
		getModifierState: dr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== $n && ($n && e.type === "mousemove" ? (Zn = e.screenX - $n.screenX, Qn = e.screenY - $n.screenY) : Qn = Zn = 0, $n = e), Zn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Qn;
		}
	}), tr = Kn(er), nr = Kn(x({}, er, { dataTransfer: 0 })), rr = Kn(x({}, Yn, { relatedTarget: 0 })), ir = Kn(x({}, qn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), ar = Kn(x({}, qn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), or = Kn(x({}, qn, { data: 0 })), sr = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, cr = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, lr = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function ur(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = lr[e]) ? !!t[e] : !1;
	}
	function dr() {
		return ur;
	}
	var fr = Kn(x({}, Yn, {
		key: function(e) {
			if (e.key) {
				var t = sr[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Un(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? cr[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: dr,
		charCode: function(e) {
			return e.type === "keypress" ? Un(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Un(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), pr = Kn(x({}, er, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), mr = Kn(x({}, qn, { submitter: 0 })), hr = Kn(x({}, Yn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: dr
	})), gr = Kn(x({}, qn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), _r = Kn(x({}, er, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), vr = Kn(x({}, qn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), yr = [
		9,
		13,
		27,
		32
	], br = In && "CompositionEvent" in window, xr = null;
	In && "documentMode" in document && (xr = document.documentMode);
	var Sr = In && "TextEvent" in window && !xr, Cr = In && (!br || xr && 8 < xr && 11 >= xr), wr = " ", Tr = !1;
	function Er(e, t) {
		switch (e) {
			case "keyup": return yr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Dr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Or = !1;
	function kr(e, t) {
		switch (e) {
			case "compositionend": return Dr(t);
			case "keypress": return t.which === 32 ? (Tr = !0, wr) : null;
			case "textInput": return e = t.data, e === wr && Tr ? null : e;
			default: return null;
		}
	}
	function Ar(e, t) {
		if (Or) return e === "compositionend" || !br && Er(e, t) ? (e = Hn(), Vn = Bn = zn = null, Or = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Cr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var jr = {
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
		week: !0
	};
	function Mr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!jr[e.type] : t === "textarea";
	}
	function Nr(e, t, n, r) {
		An ? jn ? jn.push(r) : jn = [r] : An = r, t = qf(t, "onChange"), 0 < t.length && (n = new Jn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Pr = null, Fr = null;
	function Ir(e) {
		Bf(e, 0);
	}
	function Lr(e) {
		if (un(Wt(e))) return e;
	}
	function Rr(e, t) {
		if (e === "change") return t;
	}
	var zr = !1;
	if (In) {
		var Br;
		if (In) {
			var Vr = "oninput" in document;
			if (!Vr) {
				var Hr = document.createElement("div");
				Hr.setAttribute("oninput", "return;"), Vr = typeof Hr.oninput == "function";
			}
			Br = Vr;
		} else Br = !1;
		zr = Br && (!document.documentMode || 9 < document.documentMode);
	}
	function Ur() {
		Pr && (Pr.detachEvent("onpropertychange", Wr), Fr = Pr = null);
	}
	function Wr(e) {
		if (e.propertyName === "value" && Lr(Fr)) {
			var t = [];
			Nr(t, Fr, e, kn(e)), Pn(Ir, t);
		}
	}
	function Gr(e, t, n) {
		e === "focusin" ? (Ur(), Pr = t, Fr = n, Pr.attachEvent("onpropertychange", Wr)) : e === "focusout" && Ur();
	}
	function Kr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Lr(Fr);
	}
	function qr(e, t) {
		if (e === "click") return Lr(t);
	}
	function Jr(e, t) {
		if (e === "input" || e === "change") return Lr(t);
	}
	function Yr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Xr = typeof Object.is == "function" ? Object.is : Yr;
	function Zr(e, t) {
		if (Xr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ge.call(t, i) || !Xr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Qr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function $r(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function j(e, t) {
		var n = $r(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = $r(n);
		}
	}
	function ei(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ei(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ti(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Qr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Qr(e.document);
		}
		return t;
	}
	function ni(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var ri = In && "documentMode" in document && 11 >= document.documentMode, ii = null, ai = null, oi = null, si = !1;
	function ci(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		si || ii == null || ii !== Qr(r) || (r = ii, "selectionStart" in r && ni(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), oi && Zr(oi, r) || (oi = r, r = qf(ai, "onSelect"), 0 < r.length && (t = new Jn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = ii)));
	}
	function li(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ui = {
		animationend: li("Animation", "AnimationEnd"),
		animationiteration: li("Animation", "AnimationIteration"),
		animationstart: li("Animation", "AnimationStart"),
		transitionrun: li("Transition", "TransitionRun"),
		transitionstart: li("Transition", "TransitionStart"),
		transitioncancel: li("Transition", "TransitionCancel"),
		transitionend: li("Transition", "TransitionEnd")
	}, di = {}, fi = {};
	In && (fi = document.createElement("div").style, "AnimationEvent" in window || (delete ui.animationend.animation, delete ui.animationiteration.animation, delete ui.animationstart.animation), "TransitionEvent" in window || delete ui.transitionend.transition);
	function pi(e) {
		if (di[e]) return di[e];
		if (!ui[e]) return e;
		var t = ui[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in fi) return di[e] = t[n];
		return e;
	}
	var mi = pi("animationend"), hi = pi("animationiteration"), gi = pi("animationstart"), _i = pi("transitionrun"), vi = pi("transitionstart"), yi = pi("transitioncancel"), bi = pi("transitionend"), xi = /* @__PURE__ */ new Map(), Si = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Si.push("scrollEnd");
	function Ci(e, t) {
		xi.set(e, t), k(t, [e]);
	}
	var wi = 0;
	function Ti(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = Sd.identifierPrefix;
		var n = wi++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function Ei(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = kd;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function Di(e, t) {
		return e = Ei(e), t = Ei(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var Oi = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, ki = [], Ai = 0, ji = 0;
	function Mi() {
		for (var e = Ai, t = ji = Ai = 0; t < e;) {
			var n = ki[t];
			ki[t++] = null;
			var r = ki[t];
			ki[t++] = null;
			var i = ki[t];
			ki[t++] = null;
			var a = ki[t];
			if (ki[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Fi(n, i, a);
		}
	}
	function Ni(e, t, n, r) {
		ki[Ai++] = e, ki[Ai++] = t, ki[Ai++] = n, ki[Ai++] = r, ji |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Pi(e, t, n, r) {
		return Ni(e, t, n, r), Ii(e);
	}
	function M(e, t) {
		return Ni(e, null, null, t), Ii(e);
	}
	function Fi(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ct(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Ii(e) {
		if (50 < Ad) throw Ad = 0, jd = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Li = {};
	function Ri(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function zi(e, t, n, r) {
		return new Ri(e, t, n, r);
	}
	function Bi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Vi(e, t) {
		var n = e.alternate;
		return n === null ? (n = zi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Hi(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ui(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Bi(r) && (s = 1);
		else if (typeof r == "string") s = qm(e, n, Ae.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case he: return e = zi(31, n, t, a), e.elementType = he, e.lanes = o, e;
			case ae: return Wi(n.children, a, o, t);
			case oe:
				s = 8, a |= 24;
				break;
			case se: return e = zi(12, n, t, a | 2), e.elementType = se, e.lanes = o, e;
			case de: return e = zi(13, n, t, a), e.elementType = de, e.lanes = o, e;
			case fe: return e = zi(19, n, t, a), e.elementType = fe, e.lanes = o, e;
			case ge:
			case ve: return e = a | 32, e = zi(30, n, t, e), e.elementType = ve, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case le:
						s = 10;
						break e;
					case ce:
						s = 9;
						break e;
					case ue:
						s = 11;
						break e;
					case pe:
						s = 14;
						break e;
					case me:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = zi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Wi(e, t, n, r) {
		return e = zi(7, e, r, t), e.lanes = n, e;
	}
	function Gi(e, t, n) {
		return e = zi(6, e, null, t), e.lanes = n, e;
	}
	function Ki(e) {
		var t = zi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function qi(e, t, n) {
		return t = zi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Ji = /* @__PURE__ */ new WeakMap();
	function Yi(e, t) {
		if (typeof e == "object" && e) {
			var n = Ji.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: We(t)
			}, Ji.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: We(t)
		};
	}
	var Xi = [], Zi = 0, Qi = null, $i = 0, ea = [], ta = 0, na = null, ra = 1, ia = "";
	function aa(e, t) {
		Xi[Zi++] = $i, Xi[Zi++] = Qi, Qi = e, $i = t;
	}
	function oa(e, t, n) {
		ea[ta++] = ra, ea[ta++] = ia, ea[ta++] = na, na = e;
		var r = ra;
		e = ia;
		var i = 32 - ct(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ct(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, ra = 1 << 32 - ct(t) + i | n << i | r, ia = a + e;
		} else ra = 1 << a | n << i | r, ia = e;
	}
	function sa(e) {
		e.return !== null && (aa(e, 1), oa(e, 1, 0));
	}
	function ca(e) {
		for (; e === Qi;) Qi = Xi[--Zi], Xi[Zi] = null, $i = Xi[--Zi], Xi[Zi] = null;
		for (; e === na;) na = ea[--ta], ea[ta] = null, ia = ea[--ta], ea[ta] = null, ra = ea[--ta], ea[ta] = null;
	}
	function la(e, t) {
		ea[ta++] = ra, ea[ta++] = ia, ea[ta++] = na, ra = t.id, ia = t.overflow, na = e;
	}
	var ua = null, N = null, P = !1, da = null, fa = !1, pa = Error(i(519));
	function ma(e) {
		throw ba(Yi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), pa;
	}
	function ha(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Nt] = e, t[Pt] = r, n) {
			case "dialog":
				$("cancel", t), $("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				$("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Rf.length; n++) $(Rf[n], t);
				break;
			case "source":
				$("error", t);
				break;
			case "img":
			case "image":
			case "link":
				$("error", t), $("load", t);
				break;
			case "details":
				$("toggle", t);
				break;
			case "input":
				$("invalid", t), mn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				$("invalid", t);
				break;
			case "textarea": $("invalid", t), vn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || $f(t.textContent, n) ? (r.popover != null && ($("beforetoggle", t), $("toggle", t)), r.onScroll != null && $("scroll", t), r.onScrollEnd != null && $("scrollend", t), r.onClick != null && (t.onclick = Dn), t = !0) : t = !1, t || ma(e, !0);
	}
	function ga(e) {
		for (ua = e.return; ua;) switch (ua.tag) {
			case 5:
			case 31:
			case 13:
				fa = !1;
				return;
			case 27:
			case 3:
				fa = !0;
				return;
			default: ua = ua.return;
		}
	}
	function _a(e) {
		if (e !== ua) return !1;
		if (!P) return ga(e), P = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && N && ma(e), ga(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			N = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			N = dm(e);
		} else t === 27 ? (t = N, Sp(e.type) ? (e = um, um = null, N = e) : N = t) : N = ua ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function va() {
		N = ua = null, P = !1;
	}
	function ya() {
		var e = da;
		return e !== null && (md === null ? md = e : md.push.apply(md, e), da = null), e;
	}
	function ba(e) {
		da === null ? da = [e] : da.push(e);
	}
	var xa = Oe(null), Sa = null, Ca = null;
	function wa(e, t, n) {
		T(xa, t._currentValue), t._currentValue = n;
	}
	function Ta(e) {
		e._currentValue = xa.current, ke(xa);
	}
	function Ea(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Da(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Ea(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Ea(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), Ea(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function Oa(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Xr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ne.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			a = a.return;
		}
		return e !== null && Da(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function ka(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Xr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Aa(e) {
		Sa = e, Ca = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function F(e) {
		return Ma(Sa, e);
	}
	function ja(e, t) {
		return Sa === null && Aa(e), Ma(e, t);
	}
	function Ma(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Ca === null) {
			if (e === null) throw Error(i(308));
			Ca = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Ca = Ca.next = t;
		return n;
	}
	var Na = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Pa = t.unstable_scheduleCallback, Fa = t.unstable_NormalPriority, Ia = {
		$$typeof: le,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function La() {
		return {
			controller: new Na(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Ra(e) {
		e.refCount--, e.refCount === 0 && Pa(Fa, function() {
			e.controller.abort();
		});
	}
	function za(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Ba = null;
	function Va(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ha = null, Ua = 0, Wa = 0, Ga = null;
	function Ka(e, t) {
		if (Ha === null) {
			var n = Ha = [];
			Ua = 0, Wa = Nf(), Ga = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ua++, t.then(qa, qa), t;
	}
	function qa() {
		if (--Ua === 0 && (Ba = null, Ha !== null)) {
			Ga !== null && (Ga.status = "fulfilled");
			var e = Ha;
			Ha = null, Wa = 0, Ga = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ja(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Ya = C.S;
	C.S = function(e, t) {
		if (_d = Xe(), typeof t == "object" && t && typeof t.then == "function" && Ka(e, t), Ba !== null) for (var n = yf; n !== null;) za(n, Ba), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = yf; r !== null;) za(r, n), r = r.next;
			if (Wa !== 0) {
				r = Ba, r === null && (r = Ba = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ya !== null && Ya(e, t);
	};
	var Xa = Oe(null);
	function Za() {
		var e = Xa.current;
		return e === null ? U.pooledCache : e;
	}
	function Qa(e, t) {
		t === null ? T(Xa, Xa.current) : T(Xa, t.pool);
	}
	function $a() {
		var e = Za();
		return e === null ? null : {
			parent: Ia._currentValue,
			pool: e
		};
	}
	var eo = Error(i(460)), to = Error(i(474)), no = Error(i(542)), I = { then: function() {} };
	function ro(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function io(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Dn, Dn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, co(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(Dn, Dn);
				else {
					if (e = U, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, co(e), e;
				}
				throw oo = t, eo;
		}
	}
	function ao(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (oo = e, eo) : e;
		}
	}
	var oo = null;
	function so() {
		if (oo === null) throw Error(i(459));
		var e = oo;
		return oo = null, e;
	}
	function co(e) {
		if (e === eo || e === no) throw Error(i(483));
	}
	var lo = null, uo = 0;
	function fo(e) {
		var t = uo;
		return uo += 1, lo === null && (lo = []), io(lo, e, t);
	}
	function po(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function mo(e, t) {
		throw t.$$typeof === S ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function ho(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Vi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Gi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === ae ? (e = d(e, t, n.props.children, r, n.key), po(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === me && ao(i) === t.type) ? (t = a(t, n.props), po(t, n), t.return = e, t) : (t = Ui(n.type, n.key, n.props, null, e.mode, r), po(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = qi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Wi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Gi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case re: return n = Ui(t.type, t.key, t.props, null, e.mode, n), po(n, t), n.return = e, n;
					case ie: return t = qi(t, e.mode, n), t.return = e, t;
					case me: return t = ao(t), f(e, t, n);
				}
				if (we(t) || xe(t)) return t = Wi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, fo(t), n);
				if (t.$$typeof === le) return f(e, ja(e, t), n);
				mo(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case re: return n.key === i ? l(e, t, n, r) : null;
					case ie: return n.key === i ? u(e, t, n, r) : null;
					case me: return n = ao(n), p(e, t, n, r);
				}
				if (we(n) || xe(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, fo(n), r);
				if (n.$$typeof === le) return p(e, t, ja(e, n), r);
				mo(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case re: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ie: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case me: return r = ao(r), m(e, t, n, r, i);
				}
				if (we(r) || xe(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, fo(r), i);
				if (r.$$typeof === le) return m(e, t, n, ja(t, r), i);
				mo(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), P && aa(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return P && aa(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), P && aa(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), P && aa(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return P && aa(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), P && aa(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === ae && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case re:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === ae) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), po(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === me && ao(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), po(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === ae ? (c = Wi(o.props.children, e.mode, c, o.key), po(c, o), c.return = e, e = c) : (c = Ui(o.type, o.key, o.props, null, e.mode, c), po(c, o), c.return = e, e = c);
						}
						return s(e);
					case ie:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = qi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case me: return o = ao(o), _(e, r, o, c);
				}
				if (we(o)) return h(e, r, o, c);
				if (xe(o)) {
					if (l = xe(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, fo(o), c);
				if (o.$$typeof === le) return _(e, r, ja(e, o), c);
				mo(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Gi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				uo = 0;
				var i = _(e, t, n, r);
				return lo = null, i;
			} catch (t) {
				if (t === eo || t === no) throw t;
				var a = zi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var go = ho(!0), _o = ho(!1), vo = !1;
	function yo(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function bo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function xo(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function So(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, H & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Ii(e), Fi(e, null, n), t;
		}
		return Ni(e, r, t, n), Ii(e);
	}
	function Co(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Ot(e, n);
		}
	}
	function wo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var To = !1;
	function L() {
		if (To) {
			var e = Ga;
			if (e !== null) throw e;
		}
	}
	function Eo(e, t, n, r) {
		To = !1;
		var i = e.updateQueue;
		vo = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (G & f) === f : (r & f) === f) {
					f !== 0 && f === Wa && (To = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
								d = x({}, d, f);
								break e;
							case 2: vo = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), cd |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Do(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Oo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Do(n[e], t);
	}
	var ko = Oe(null), Ao = Oe(0);
	function jo(e, t) {
		e = od, T(Ao, e), T(ko, t), od = e | t.baseLanes;
	}
	function Mo() {
		T(Ao, od), T(ko, ko.current);
	}
	function No() {
		od = Ao.current, ke(ko), ke(Ao);
	}
	var Po = Oe(null), Fo = null;
	function Io(e) {
		var t = e.alternate;
		T(Vo, Vo.current & 1), T(Po, e), Fo === null && (t === null || ko.current !== null || t.memoizedState !== null) && (Fo = e);
	}
	function Lo(e) {
		T(Vo, Vo.current), T(Po, e), Fo === null && (Fo = e);
	}
	function Ro(e) {
		e.tag === 22 ? (T(Vo, Vo.current), T(Po, e), Fo === null && (Fo = e)) : zo();
	}
	function zo() {
		T(Vo, Vo.current), T(Po, Po.current);
	}
	function Bo(e) {
		ke(Po), Fo === e && (Fo = null), ke(Vo);
	}
	var Vo = Oe(0);
	function Ho(e, t) {
		T(Po, Po.current), T(Vo, t);
	}
	function Uo(e) {
		ke(Vo), ke(Po), Fo === e && (Fo = null);
	}
	function Wo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Go = 0, R = null, Ko = null, qo = null, Jo = !1, Yo = !1, z = !1, Xo = 0, Zo = 0, Qo = null, $o = 0;
	function es() {
		throw Error(i(321));
	}
	function ts(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Xr(e[n], t[n])) return !1;
		return !0;
	}
	function ns(e, t, n, r, i, a) {
		return Go = a, R = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = e === null || e.memoizedState === null ? yc : bc, z = !1, a = n(r, i), z = !1, Yo && (a = is(t, n, r, i)), rs(e), a;
	}
	function rs(e) {
		C.H = vc;
		var t = Ko !== null && Ko.next !== null;
		if (Go = 0, qo = Ko = R = null, Jo = !1, Zo = 0, Qo = null, t) throw Error(i(300));
		e === null || Lc || (e = e.dependencies, e !== null && ka(e) && (Lc = !0));
	}
	function is(e, t, n, r) {
		R = e;
		var a = 0;
		do {
			if (Yo && (Qo = null), Zo = 0, Yo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, qo = Ko = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			C.H = xc, o = t(n, r);
		} while (Yo);
		return o;
	}
	function as() {
		var e = C.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? fs(t) : t, e = e.useState()[0], (Ko === null ? null : Ko.memoizedState) !== e && (R.flags |= 1024), t;
	}
	function os() {
		var e = Xo !== 0;
		return Xo = 0, e;
	}
	function ss(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function cs(e) {
		if (Jo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Jo = !1;
		}
		Go = 0, qo = Ko = R = null, Yo = !1, Zo = Xo = 0, Qo = null;
	}
	function ls() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return qo === null ? R.memoizedState = qo = e : qo = qo.next = e, qo;
	}
	function us() {
		if (Ko === null) {
			var e = R.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Ko.next;
		var t = qo === null ? R.memoizedState : qo.next;
		if (t !== null) qo = t, Ko = e;
		else {
			if (e === null) throw R.alternate === null ? Error(i(467)) : Error(i(310));
			Ko = e, e = {
				memoizedState: Ko.memoizedState,
				baseState: Ko.baseState,
				baseQueue: Ko.baseQueue,
				queue: Ko.queue,
				next: null
			}, qo === null ? R.memoizedState = qo = e : qo = qo.next = e;
		}
		return qo;
	}
	function ds() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function fs(e) {
		var t = Zo;
		return Zo += 1, Qo === null && (Qo = []), e = io(Qo, e, t), t = R, (qo === null ? t.memoizedState : qo.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? yc : bc), e;
	}
	function ps(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return fs(e);
			if (e.$$typeof === ye) return;
			if (e.$$typeof === le) return F(e);
		}
		throw Error(i(438, String(e)));
	}
	function ms(e) {
		var t = null, n = R.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = R.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = ds(), R.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = _e;
		return t.index++, n;
	}
	function hs(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function gs(e) {
		return _s(us(), Ko, e);
	}
	function _s(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Go & f) === f : (G & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Wa && (d = !0);
					else if ((Go & p) === p) {
						u = u.next, p === Wa && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, R.lanes |= p, cd |= p;
					f = u.action, z && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, R.lanes |= f, cd |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Xr(o, e.memoizedState) && (Lc = !0, d && (n = Ga, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function vs(e) {
		var t = us(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Xr(o, t.memoizedState) || (Lc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function ys(e, t, n) {
		var r = R, a = us(), o = P;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Xr((Ko || a).memoizedState, n);
		if (s && (a.memoizedState = n, Lc = !0), a = a.queue, Ws(Ss.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || qo !== null && !!(qo.memoizedState.tag & 1), zs(e ? 9 : 8, { destroy: void 0 }, xs.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, U === null) throw Error(i(349));
			o || Go & 127 || bs(r, t, n);
		}
		return n;
	}
	function bs(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = R.updateQueue, t === null ? (t = ds(), R.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function xs(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Cs(t) && ws(e);
	}
	function Ss(e, t, n) {
		return n(function() {
			Cs(t) && ws(e);
		});
	}
	function Cs(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Xr(e, n);
		} catch {
			return !0;
		}
	}
	function ws(e) {
		var t = M(e, 2);
		t !== null && Fd(t, e, 2);
	}
	function Ts(e) {
		var t = ls();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), z) {
				st(!0);
				try {
					n();
				} finally {
					st(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: hs,
			lastRenderedState: e
		}, t;
	}
	function Es(e, t, n, r) {
		return e.baseState = n, _s(e, Ko, typeof r == "function" ? r : hs);
	}
	function Ds(e, t, n, r, a) {
		if (hc(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			C.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Os(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Os(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = C.T, o = {};
			o.types = a === null ? null : a.types, C.T = o;
			try {
				var s = n(i, r), c = C.S;
				c !== null && c(o, s), ks(e, t, s);
			} catch (n) {
				js(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), C.T = a;
			}
		} else try {
			a = n(i, r), ks(e, t, a);
		} catch (n) {
			js(e, t, n);
		}
	}
	function ks(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			As(e, t, n);
		}, function(n) {
			return js(e, t, n);
		}) : As(e, t, n);
	}
	function As(e, t, n) {
		t.status = "fulfilled", t.value = n, Ms(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Os(e, n)));
	}
	function js(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Ms(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Ms(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Ns(e, t) {
		return t;
	}
	function Ps(e, t) {
		if (P) {
			var n = U.formState;
			if (n !== null) {
				e: {
					var r = R;
					if (P) {
						if (N) {
							t: {
								for (var i = N, a = fa; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								N = lm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						ma(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = ls(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Ns,
			lastRenderedState: t
		}, n.queue = r, n = fc.bind(null, R, r), r.dispatch = n, r = Ts(!1), a = mc.bind(null, R, !1, r.queue), r = ls(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Ds.bind(null, R, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Fs(e) {
		return Is(us(), Ko, e);
	}
	function Is(e, t, n) {
		if (t = _s(e, t, Ns)[0], e = gs(hs)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = fs(t);
		} catch (e) {
			throw e === eo ? no : e;
		}
		else r = t;
		t = us();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (R.flags |= 2048, zs(9, { destroy: void 0 }, Ls.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Ls(e, t) {
		e.action = t;
	}
	function Rs(e) {
		var t = us(), n = Ko;
		if (n !== null) return Is(t, n, e);
		us(), t = t.memoizedState, n = us();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function zs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = R.updateQueue, t === null && (t = ds(), R.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Bs() {
		return us().memoizedState;
	}
	function Vs(e, t, n, r) {
		var i = ls();
		R.flags |= e, i.memoizedState = zs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Hs(e, t, n, r) {
		var i = us();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Ko !== null && r !== null && ts(r, Ko.memoizedState.deps) ? i.memoizedState = zs(t, a, n, r) : (R.flags |= e, i.memoizedState = zs(1 | t, a, n, r));
	}
	function Us(e, t) {
		Vs(8390656, 8, e, t);
	}
	function Ws(e, t) {
		Hs(2048, 8, e, t);
	}
	function Gs(e) {
		R.flags |= 4;
		var t = R.updateQueue;
		if (t === null) t = ds(), R.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Ks(e) {
		var t = us().memoizedState;
		return Gs({
			ref: t,
			nextImpl: e
		}), function() {
			if (H & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function qs(e, t) {
		return Hs(4, 2, e, t);
	}
	function Js(e, t) {
		return Hs(4, 4, e, t);
	}
	function Ys(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Xs(e, t, n) {
		n = n == null ? null : n.concat([e]), Hs(4, 4, Ys.bind(null, t, e), n);
	}
	function Zs() {}
	function Qs(e, t) {
		var n = us();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && ts(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function $s(e, t) {
		var n = us();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && ts(t, r[1])) return r[0];
		if (r = e(), z) {
			st(!0);
			try {
				e();
			} finally {
				st(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function ec(e, t, n) {
		return n === void 0 || Go & 0x40000000 && !(G & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Nd(), R.lanes |= e, cd |= e, n);
	}
	function tc(e, t, n, r) {
		return Xr(n, t) ? n : ko.current === null ? !(Go & 106) || Go & 0x40000000 && !(G & 261930) ? (Lc = !0, e.memoizedState = n) : (e = Nd(), R.lanes |= e, cd |= e, t) : (e = ec(e, n, r), Xr(e, t) || (Lc = !0), e);
	}
	function nc(e, t, n, r, i) {
		var a = w.p;
		w.p = a !== 0 && 8 > a ? a : 8;
		var o = C.T, s = {};
		s.types = o === null ? null : o.types, C.T = s, mc(e, !1, t, n);
		try {
			var c = i(), l = C.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? pc(e, t, Ja(c, r), Md(e)) : pc(e, t, r, Md(e));
		} catch (n) {
			pc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Md());
		} finally {
			w.p = a, o !== null && s.types !== null && (o.types = s.types), C.T = o;
		}
	}
	function rc() {}
	function ic(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		nc(e, ac(e).queue, t, Te, n === null ? rc : function() {
			return oc(e), n(r);
		});
	}
	function ac(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Te,
			baseState: Te,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: hs,
				lastRenderedState: Te
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: hs,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function oc(e) {
		var t = ac(e);
		t.next === null && (t = e.alternate.memoizedState), pc(e, t.next.queue, {}, Md());
	}
	function sc() {
		return F(sh);
	}
	function cc() {
		return us().memoizedState;
	}
	function lc() {
		return us().memoizedState;
	}
	function uc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Md();
					e = xo(n);
					var r = So(t, e, n);
					r !== null && (Fd(r, t, n), Co(r, t, n)), t = { cache: La() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function dc(e, t, n) {
		var r = Md();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, hc(e) ? gc(t, n) : (n = Pi(e, t, n, r), n !== null && (Fd(n, e, r), _c(n, t, r)));
	}
	function fc(e, t, n) {
		pc(e, t, n, Md());
	}
	function pc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (hc(e)) gc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Xr(s, o)) return Ni(e, t, i, 0), U === null && Mi(), !1;
			} catch {}
			if (n = Pi(e, t, i, r), n !== null) return Fd(n, e, r), _c(n, t, r), !0;
		}
		return !1;
	}
	function mc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Nf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, hc(e)) {
			if (t) throw Error(i(479));
		} else t = Pi(e, n, r, 2), t !== null && Fd(t, e, 2);
	}
	function hc(e) {
		var t = e.alternate;
		return e === R || t !== null && t === R;
	}
	function gc(e, t) {
		Yo = Jo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function _c(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Ot(e, n);
		}
	}
	var vc = {
		readContext: F,
		use: ps,
		useCallback: es,
		useContext: es,
		useEffect: es,
		useImperativeHandle: es,
		useLayoutEffect: es,
		useInsertionEffect: es,
		useMemo: es,
		useReducer: es,
		useRef: es,
		useState: es,
		useDebugValue: es,
		useDeferredValue: es,
		useTransition: es,
		useSyncExternalStore: es,
		useId: es,
		useHostTransitionStatus: es,
		useFormState: es,
		useActionState: es,
		useOptimistic: es,
		useMemoCache: es,
		useCacheRefresh: es,
		useEffectEvent: es
	}, yc = {
		readContext: F,
		use: ps,
		useCallback: function(e, t) {
			return ls().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: F,
		useEffect: Us,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Vs(4194308, 4, Ys.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Vs(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Vs(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = ls();
			t = t === void 0 ? null : t;
			var r = e();
			if (z) {
				st(!0);
				try {
					e();
				} finally {
					st(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = ls();
			if (n !== void 0) {
				var i = n(t);
				if (z) {
					st(!0);
					try {
						n(t);
					} finally {
						st(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = dc.bind(null, R, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = ls();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ts(e);
			var t = e.queue, n = fc.bind(null, R, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Zs,
		useDeferredValue: function(e, t) {
			return ec(ls(), e, t);
		},
		useTransition: function() {
			var e = Ts(!1);
			return e = nc.bind(null, R, e.queue, !0, !1), ls().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = R, a = ls();
			if (P) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), U === null) throw Error(i(349));
				G & 127 || bs(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Us(Ss.bind(null, r, o, e), [e]), r.flags |= 2048, zs(9, { destroy: void 0 }, xs.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = ls(), t = U.identifierPrefix;
			if (P) {
				var n = ia, r = ra;
				n = (r & ~(1 << 32 - ct(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Xo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = $o++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: sc,
		useFormState: Ps,
		useActionState: Ps,
		useOptimistic: function(e) {
			var t = ls();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = mc.bind(null, R, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: ms,
		useCacheRefresh: function() {
			return ls().memoizedState = uc.bind(null, R);
		},
		useEffectEvent: function(e) {
			var t = ls(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (H & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, bc = {
		readContext: F,
		use: ps,
		useCallback: Qs,
		useContext: F,
		useEffect: Ws,
		useImperativeHandle: Xs,
		useInsertionEffect: qs,
		useLayoutEffect: Js,
		useMemo: $s,
		useReducer: gs,
		useRef: Bs,
		useState: function() {
			return gs(hs);
		},
		useDebugValue: Zs,
		useDeferredValue: function(e, t) {
			return tc(us(), Ko.memoizedState, e, t);
		},
		useTransition: function() {
			var e = gs(hs)[0], t = us().memoizedState;
			return [typeof e == "boolean" ? e : fs(e), t];
		},
		useSyncExternalStore: ys,
		useId: cc,
		useHostTransitionStatus: sc,
		useFormState: Fs,
		useActionState: Fs,
		useOptimistic: function(e, t) {
			return Es(us(), Ko, e, t);
		},
		useMemoCache: ms,
		useCacheRefresh: lc,
		useEffectEvent: Ks
	}, xc = {
		readContext: F,
		use: ps,
		useCallback: Qs,
		useContext: F,
		useEffect: Ws,
		useImperativeHandle: Xs,
		useInsertionEffect: qs,
		useLayoutEffect: Js,
		useMemo: $s,
		useReducer: vs,
		useRef: Bs,
		useState: function() {
			return vs(hs);
		},
		useDebugValue: Zs,
		useDeferredValue: function(e, t) {
			var n = us();
			return Ko === null ? ec(n, e, t) : tc(n, Ko.memoizedState, e, t);
		},
		useTransition: function() {
			var e = vs(hs)[0], t = us().memoizedState;
			return [typeof e == "boolean" ? e : fs(e), t];
		},
		useSyncExternalStore: ys,
		useId: cc,
		useHostTransitionStatus: sc,
		useFormState: Rs,
		useActionState: Rs,
		useOptimistic: function(e, t) {
			var n = us();
			return Ko === null ? (n.baseState = e, [e, n.queue.dispatch]) : Es(n, Ko, e, t);
		},
		useMemoCache: ms,
		useCacheRefresh: lc,
		useEffectEvent: Ks
	};
	function Sc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : x({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Cc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Md(), i = xo(r);
			i.payload = t, n != null && (i.callback = n), t = So(e, i, r), t !== null && (Fd(t, e, r), Co(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Md(), i = xo(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = So(e, i, r), t !== null && (Fd(t, e, r), Co(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Md(), r = xo(n);
			r.tag = 2, t != null && (r.callback = t), t = So(e, r, n), t !== null && (Fd(t, e, n), Co(t, e, n));
		}
	};
	function wc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Zr(n, r) || !Zr(i, a) : !0;
	}
	function Tc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Cc.enqueueReplaceState(t, t.state, null);
	}
	function Ec(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = x({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Dc(e) {
		Oi(e);
	}
	function Oc(e) {
		console.error(e);
	}
	function kc(e) {
		Oi(e);
	}
	function Ac(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function jc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Mc(e, t, n) {
		return n = xo(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ac(e, t);
		}, n;
	}
	function Nc(e) {
		return e = xo(e), e.tag = 3, e;
	}
	function Pc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				jc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			jc(t, n, r), typeof i != "function" && (bd === null ? bd = /* @__PURE__ */ new Set([this]) : bd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Fc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Oa(t, n, a, !0), n = Po.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Fo === null ? qd() : n.alternate === null && sd === 0 && (sd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === I ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), pf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === I ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), pf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return pf(e, r, a), qd(), !1;
		}
		if (P) return t = Po.current, t === null ? (r !== pa && (t = Error(i(423), { cause: r }), ba(Yi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Yi(r, n), a = Mc(e.stateNode, r, a), wo(e, a), sd !== 4 && (sd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== pa && (e = Error(i(422), { cause: r }), ba(Yi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Yi(o, n), pd === null ? pd = [o] : pd.push(o), sd !== 4 && (sd = 2), t === null) return !0;
		r = Yi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Mc(n.stateNode, r, e), wo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (bd === null || !bd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Nc(a), Pc(a, e, n, r), wo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Ic = Error(i(461)), Lc = !1;
	function Rc(e, t, n, r) {
		t.child = e === null ? _o(t, null, n, r) : go(t, e.child, n, r);
	}
	function zc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Aa(t), r = ns(e, t, n, o, a, i), s = os(), e !== null && !Lc ? (ss(e, t, i), pl(e, t, i)) : (P && s && sa(t), t.flags |= 1, Rc(e, t, r, i), t.child);
	}
	function Bc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Bi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Vc(e, t, a, r, i)) : (e = Ui(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ml(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Zr : n, n(o, r) && e.ref === t.ref) return pl(e, t, i);
		}
		return t.flags |= 1, e = Vi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Vc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Zr(a, r) && e.ref === t.ref) {
				if (Lc = !1, t.pendingProps = r = a, ml(e, i)) e.flags & 131072 && (Lc = !0);
				else return t.lanes = e.lanes, pl(e, t, i);
			}
		}
		return Yc(e, t, n, r, i);
	}
	function Hc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Wc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Qa(t, a === null ? null : a.cachePool), a === null ? Mo() : jo(t, a), Ro(t);
			else return r = t.lanes = 536870912, Wc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Qa(t, null), Mo(), zo()) : (Qa(t, a.cachePool), jo(t, a), zo(), t.memoizedState = null);
		return Rc(e, t, i, n), t.child;
	}
	function Uc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Wc(e, t, n, r, i) {
		var a = Za();
		return a = a === null ? null : {
			parent: Ia._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Qa(t, null), Mo(), Ro(t), e !== null && Oa(e, t, r, !0), t.childLanes = i, null;
	}
	function Gc(e, t) {
		return t = il({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Kc(e, t, n) {
		return go(t, e.child, null, n), e = Gc(t, t.pendingProps), e.flags |= 2, Bo(t), t.memoizedState = null, e;
	}
	function qc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (P) {
				if (r.mode === "hidden") return e = Gc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Uc(null, e);
				if (Lo(t), (e = N) ? (e = am(e, fa), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: na === null ? null : {
						id: ra,
						overflow: ia
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ki(e), n.return = t, t.child = n, ua = t, N = null)) : e = null, e === null) throw ma(t);
				return t.lanes = 536870912, null;
			}
			return Gc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Lo(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Kc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Lc || Oa(e, t, n, !1), a = (n & e.childLanes) !== 0, Lc || a) {
				if (ko.current === null) {
					if (r = U, r !== null && (s = kt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, M(e, s), Fd(r, e, s), Ic;
					qd();
				}
				t = Kc(e, t, n);
			} else e = o.treeContext, N = lm(s.nextSibling), ua = t, P = !0, da = null, fa = !1, e !== null && la(t, e), t = Gc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Vi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Jc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Yc(e, t, n, r, i) {
		return Aa(t), n = ns(e, t, n, r, void 0, i), r = os(), e !== null && !Lc ? (ss(e, t, i), pl(e, t, i)) : (P && r && sa(t), t.flags |= 1, Rc(e, t, n, i), t.child);
	}
	function Xc(e, t, n, r, i, a) {
		return Aa(t), t.updateQueue = null, n = is(t, r, n, i), rs(e), r = os(), e !== null && !Lc ? (ss(e, t, a), pl(e, t, a)) : (P && r && sa(t), t.flags |= 1, Rc(e, t, n, a), t.child);
	}
	function Zc(e, t, n, r, i) {
		if (Aa(t), t.stateNode === null) {
			var a = Li, o = n.contextType;
			typeof o == "object" && o && (a = F(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Cc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, yo(t), o = n.contextType, a.context = typeof o == "object" && o ? F(o) : Li, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Sc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Cc.enqueueReplaceState(a, a.state, null), Eo(t, r, a, i), L(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Ec(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Li, typeof u == "object" && u && (o = F(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Tc(t, a, r, o), vo = !1;
			var f = t.memoizedState;
			a.state = f, Eo(t, r, a, i), L(), l = t.memoizedState, s || f !== l || vo ? (typeof d == "function" && (Sc(t, n, d, r), l = t.memoizedState), (c = vo || wc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, bo(e, t), o = t.memoizedProps, u = Ec(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Li, typeof l == "object" && l && (c = F(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Tc(t, a, r, c), vo = !1, f = t.memoizedState, a.state = f, Eo(t, r, a, i), L();
			var p = t.memoizedState;
			o !== d || f !== p || vo || e !== null && e.dependencies !== null && ka(e.dependencies) ? (typeof s == "function" && (Sc(t, n, s, r), p = t.memoizedState), (u = vo || wc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ka(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Jc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = go(t, e.child, null, i), t.child = go(t, null, n, i)) : Rc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = pl(e, t, i), e;
	}
	function Qc(e, t, n, r) {
		return va(), t.flags |= 256, Rc(e, t, n, r), t.child;
	}
	var $c = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function el(e) {
		return {
			baseLanes: e,
			cachePool: $a()
		};
	}
	function tl(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= dd), e;
	}
	function nl(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Vo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (P) {
				if (i ? Io(t) : zo(), (e = N) ? (e = am(e, fa), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: na === null ? null : {
						id: ra,
						overflow: ia
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ki(e), n.return = t, t.child = n, ua = t, N = null)) : e = null, e === null) throw ma(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (zo(), i = t.mode, a = il({
				mode: "hidden",
				children: a
			}, i), r = Wi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = el(n), r.childLanes = tl(e, o, n), t.memoizedState = $c, Uc(null, r)) : (Io(t), rl(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return ol(e, t, a, o, r, c, s, n);
		}
		return i ? (zo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Vi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Wi(i, a, n, null), i.flags |= 2) : i = Vi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Uc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = el(n) : (a = i.cachePool, a === null ? a = $a() : (s = Ia._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = tl(e, o, n), t.memoizedState = $c, Uc(e.child, r)) : (Io(t), n = e.child, e = n.sibling, n = Vi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function rl(e, t) {
		return t = il({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function il(e, t) {
		return e = zi(22, e, null, t), e.lanes = 0, e;
	}
	function al(e, t, n) {
		return go(t, e.child, null, n), e = rl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function ol(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Io(t), t.flags &= -257, al(e, t, c)) : t.memoizedState === null ? (zo(), o = a.fallback, s = t.mode, a = il({
			mode: "visible",
			children: a.children
		}, s), o = Wi(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, go(t, e.child, null, c), a = t.child, a.memoizedState = el(c), a.childLanes = tl(e, r, c), t.memoizedState = $c, Uc(null, a)) : (zo(), t.child = e.child, t.flags |= 128, null);
		if (Io(t), sm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, ba({
				value: a,
				source: null,
				stack: null
			})), al(e, t, c);
		}
		if (Lc || Oa(e, t, c, !1), r = (c & e.childLanes) !== 0, Lc || r) {
			if (ko.current !== null) return al(e, t, c);
			if (r = U, r !== null && (a = kt(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, M(e, a), Fd(r, e, a), Ic;
			return om(o) || qd(), al(e, t, c);
		}
		return om(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, N = lm(o.nextSibling), ua = t, P = !0, da = null, fa = !1, e !== null && la(t, e), t = rl(t, a.children), t.flags |= 0x8001000, t);
	}
	function sl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Ea(e.return, t, n);
	}
	function cl(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Wo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function ll(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function ul(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function dl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Vo.current;
		if (t.flags & 128) return Ho(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Ho(t, o), i === "backwards" && e !== null ? (ul(e), Rc(e, t, r, n), ul(e)) : Rc(e, t, r, n), r = P ? $i : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && sl(e, n, t);
			else if (e.tag === 19) sl(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = cl(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, ul(t)), ll(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Wo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				ll(t, !0, n, null, a, r);
				break;
			case "together":
				ll(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = cl(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ll(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function fl(e, t, n) {
		var r = t.pendingProps;
		return wa(t, t.type, r.value), Rc(e, t, r.children, n), t.child;
	}
	function pl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), cd |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (Oa(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Vi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Vi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ml(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && ka(e)));
	}
	function hl(e, t, n) {
		switch (t.tag) {
			case 3:
				Pe(t, t.stateNode.containerInfo), wa(t, Ia, e.memoizedState.cache), va();
				break;
			case 27:
			case 5:
				Ie(t);
				break;
			case 4:
				Pe(t, t.stateNode.containerInfo);
				break;
			case 10:
				wa(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Lo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Io(t), t.flags |= 128, null;
					r = Oa(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? nl(e, t, n) : (Io(t), e = pl(e, t, n), e === null ? null : e.sibling);
				}
				Io(t);
				break;
			case 19:
				if (t.flags & 128) return dl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (Oa(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return dl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ho(t, Vo.current), r) break;
				return null;
			case 22: return t.lanes = 0, Hc(e, t, n, t.pendingProps);
			case 24: wa(t, Ia, e.memoizedState.cache);
		}
		return pl(e, t, n);
	}
	function gl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Lc = !0;
			else {
				if (!ml(e, n) && !(t.flags & 128)) return Lc = !1, hl(e, t, n);
				Lc = !!(e.flags & 131072);
			}
		} else Lc = !1, P && t.flags & 1048576 && oa(t, $i, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = ao(t.elementType), t.type = e, typeof e == "function") Bi(e) ? (r = Ec(e, r), t.tag = 1, t = Zc(null, t, e, r, n)) : (t.tag = 0, t = Yc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ue) {
								t.tag = 11, t = zc(null, t, e, r, n);
								break e;
							}
							if (a === pe) {
								t.tag = 14, t = Bc(null, t, e, r, n);
								break e;
							}
							if (a === le) {
								t.tag = 10, t.type = e, t = fl(null, t, n);
								break e;
							}
						}
						throw t = Ce(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Yc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Ec(r, t.pendingProps), Zc(e, t, r, a, n);
			case 3:
				e: {
					if (Pe(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, bo(e, t), Eo(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, wa(t, Ia, r), r !== o.cache && Da(t, [Ia], n, !0), L(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Qc(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = Yi(Error(i(424)), t), ba(a), t = Qc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, N = lm(e.firstChild), ua = t, P = !0, da = null, fa = !0, n = _o(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (va(), r === a) {
							t = pl(e, t, n);
							break e;
						}
						Rc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Jc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : P || (t.stateNode = fp(t.type, t.pendingProps, Me.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ie(t), e === null && P && (r = t.stateNode = hm(t.type, t.pendingProps, Me.current), ua = t, fa = !0, a = N, Sp(t.type) ? (um = a, N = lm(r.firstChild)) : N = a), Rc(e, t, t.pendingProps.children, n), Jc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && P && ((a = r = N) && (r = rm(r, t.type, t.pendingProps, fa), r === null ? a = !1 : (t.stateNode = r, ua = t, N = lm(r.firstChild), fa = !1, a = !0)), a || ma(t)), Ie(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, pp(a, o) ? r = null : s !== null && pp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = ns(e, t, as, null, null, n), sh._currentValue = a), Jc(e, t), Rc(e, t, r, n), t.child;
			case 6: return e === null && P && ((e = n = N) && (n = im(n, t.pendingProps, fa), n === null ? e = !1 : (t.stateNode = n, ua = t, N = null, e = !0)), e || ma(t)), null;
			case 13: return nl(e, t, n);
			case 4: return Pe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = go(t, null, r, n) : Rc(e, t, r, n), t.child;
			case 11: return zc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Jc(e, t), Rc(e, t, r, n), t.child;
			case 8:
			case 12: return Rc(e, t, t.pendingProps.children, n), t.child;
			case 10: return fl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Aa(t), a = F(a), r = r(a), t.flags |= 1, Rc(e, t, r, n), t.child;
			case 14: return Bc(e, t, t.type, t.pendingProps, n);
			case 15: return Vc(e, t, t.type, t.pendingProps, n);
			case 19: return dl(e, t, n);
			case 31: return qc(e, t, n);
			case 22: return Hc(e, t, n, t.pendingProps);
			case 24: return Aa(t), r = F(Ia), e === null ? (a = Za(), a === null && (a = U, o = La(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, yo(t), wa(t, Ia, a)) : ((e.lanes & n) !== 0 && (bo(e, t), Eo(t, null, null, n), L()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, wa(t, Ia, r), r !== a.cache && Da(t, [Ia], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), wa(t, Ia, r))), Rc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : P && sa(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Jc(e, t), Rc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function _l(e) {
		e.flags |= 4;
	}
	function vl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Wd()) e.flags |= 8192;
				else throw oo = I, to;
			}
		} else e.flags &= -16777217;
	}
	function yl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Wd()) e.flags |= 8192;
			else throw oo = I, to;
		}
	}
	function bl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Ct(), e.lanes |= t, fd |= t);
	}
	function xl(e, t) {
		if (!P) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function Sl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Cl(e, t, n) {
		var r = t.pendingProps;
		switch (ca(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return Sl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Ta(Ia), Fe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (_a(t) ? _l(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ya())), Sl(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (_l(t), o === null ? (Sl(t), vl(t, a, null, r, n)) : (Sl(t), yl(t, o))) : o ? o === e.memoizedState ? (Sl(t), t.flags &= -16777217) : (_l(t), Sl(t), yl(t, o)) : (e = e.memoizedProps, e !== r && _l(t), Sl(t), vl(t, a, e, r, n)), null;
			case 27:
				if (Le(t), n = Me.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && _l(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Sl(t), t.subtreeFlags &= -33554433, null;
					}
					e = Ae.current, _a(t) ? ha(t, e) : (e = hm(a, r, n), t.stateNode = e, _l(t));
				}
				return Sl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Le(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && _l(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Sl(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = Ae.current, _a(t)) ha(t, o);
					else {
						var s = lp(Me.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[Nt] = t, o[Pt] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, np(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && _l(t);
					}
				}
				return Sl(t), t.subtreeFlags &= -33554433, vl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && _l(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Me.current, _a(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = ua, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[Nt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || $f(e.nodeValue, n)), e || ma(t, !0);
					} else e = lp(e).createTextNode(r), e[Nt] = t, t.stateNode = e;
				}
				return Sl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = _a(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[Nt] = t;
						} else va(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Sl(t), e = !1;
					} else n = ya(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Bo(t), t) : (Bo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Sl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = _a(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[Nt] = t;
						} else va(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Sl(t), a = !1;
					} else a = ya(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Bo(t), t) : (Bo(t), null);
				}
				return Bo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), bl(t, t.updateQueue), Sl(t), null);
			case 4: return Fe(), e === null && Uf(t.stateNode.containerInfo), t.flags |= 67108864, Sl(t), null;
			case 10: return Ta(t.type), Sl(t), null;
			case 19:
				if (Uo(t), r = t.memoizedState, r === null) return Sl(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) xl(r, !1);
					else {
						if (sd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Wo(e), o !== null) {
								for (t.flags |= 128, xl(r, !1), e = o.updateQueue, t.updateQueue = e, bl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Hi(n, e), n = n.sibling;
								return Ho(t, Vo.current & 1 | 2), P && aa(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Xe() > vd && (t.flags |= 128, a = !0, xl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Wo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, bl(t, e), xl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !P) return Sl(t), null;
						} else 2 * Xe() - r.renderingStartTime > vd && n !== 536870912 && (t.flags |= 128, a = !0, xl(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Xe(), e.sibling = null, o = Vo.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || P ? Ho(t, o) : (n = o, T(Po, t), T(Vo, n), Fo === null && (Fo = t)), P && aa(t, r.treeForkCount), e;
				}
				return Sl(t), null;
			case 22:
			case 23: return Bo(t), No(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Sl(t), n = t.updateQueue, n !== null && bl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ke(Xa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Ta(Ia), Sl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, Sl(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function wl(e, t) {
		switch (ca(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Ta(Ia), Fe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Le(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Bo(t), t.alternate === null) throw Error(i(340));
					va();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Bo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					va();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Uo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Fe(), null;
			case 10: return Ta(t.type), null;
			case 22:
			case 23: return Bo(t), No(), e !== null && ke(Xa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Ta(Ia), null;
			default: return null;
		}
	}
	function Tl(e, t) {
		switch (ca(t), t.tag) {
			case 3:
				Ta(Ia), Fe();
				break;
			case 26:
			case 27:
			case 5:
				Le(t);
				break;
			case 4:
				Fe();
				break;
			case 31:
				t.memoizedState !== null && Bo(t);
				break;
			case 13:
				Bo(t);
				break;
			case 19:
				Uo(t);
				break;
			case 10:
				Ta(t.type);
				break;
			case 22:
			case 23:
				Bo(t), No(), e !== null && ke(Xa);
				break;
			case 24: Ta(Ia);
		}
	}
	function El(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function Dl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								ff(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function Ol(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Oo(t, n);
			} catch (t) {
				ff(e, e.return, t);
			}
		}
	}
	function kl(e, t, n) {
		n.props = Ec(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			ff(e, t, n);
		}
	}
	function Al(e, t) {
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
						var i = e.stateNode, a = Ti(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							f(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			ff(e, t, n);
		}
	}
	function jl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				ff(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				ff(e, t, n);
			}
			else n.current = null;
		}
	}
	function Ml(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Nl(e) {
		for (var t = e.return; t !== null && (Il(t) && em(e.stateNode, t.stateNode), !Fl(t));) t = t.return;
	}
	function Pl(e) {
		for (var t = e.return; t !== null && (Il(t) && tm(e.stateNode, t.stateNode), !Fl(t));) t = t.return;
	}
	function Fl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Il(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Ll(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function Rl(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[Pt] = t;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function zl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function Bl(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || zl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Vl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Dn)), Ml(e, r), A = !0;
		else if (i !== 4 && (i === 27 && (Ml(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Vl(e, t, n, r), e = e.sibling; e !== null;) Vl(e, t, n, r), e = e.sibling;
	}
	function Hl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Ml(e, r), A = !0;
		else if (i !== 4 && (i === 27 && (Ml(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Hl(e, t, n, r), e = e.sibling; e !== null;) Hl(e, t, n, r), e = e.sibling;
	}
	function Ul(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[Nt] = e, t[Pt] = n;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	var Wl = !1, Gl = null;
	function Kl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Wl = !0);
	}
	var ql = null;
	function Jl() {
		var e = ql;
		return ql = null, e;
	}
	var Yl = 0;
	function Xl(e, t, n, r, i) {
		return Yl = 0, Zl(e.child, t, n, r, i);
	}
	function Zl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				Wl = !0, Tp(o, Yl === 0 ? t : t + "_" + Yl, n), Yl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Zl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Ql(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Ql(e.child, t), e = e.sibling;
	}
	function $l(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && ($l(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = Di(t.default, t.share), t !== "none" && (Xl(e, n, t, null, !1) || Ql(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function eu(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = Ti(r, n), a = Di(r.default, n.paired ? r.share : r.enter);
			a === "none" ? $l(e) : Xl(e, i, a, null, !1) ? ($l(e), n.paired || t || Pd(e, r.onEnter)) : Ql(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) eu(e, t), e = e.sibling;
		else $l(e);
	}
	function tu(e) {
		if (Gl !== null && Gl.size !== 0) {
			var t = Gl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = Di(n.default, n.share);
								if (a !== "none" && (Xl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Pd(e, n.onShare)) : Ql(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					tu(e);
				}
				e = e.sibling;
			}
		}
	}
	function nu(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = Ti(t, e.stateNode), r = Gl === null ? void 0 : Gl.get(n), i = Di(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Xl(e, n, i, null, !1) ? r === void 0 ? Pd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Gl.delete(n), Pd(e, t.onShare)) : Ql(e.child, !1)), Gl !== null && tu(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) nu(e), e = e.sibling;
		else Gl !== null && tu(e);
	}
	function ru(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = Ti(t, e.stateNode);
				t = Di(t.default, t.update), e.flags &= -5, t !== "none" && Xl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && ru(e);
			e = e.sibling;
		}
	}
	function iu(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Ql(e.child, !1));
				}
				iu(e);
			}
			e = e.sibling;
		}
	}
	function au(e) {
		if (e.tag === 30) e.stateNode.paired = null, Ql(e.child, !1), iu(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) au(e), e = e.sibling;
		else iu(e);
	}
	function ou(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Ql(e.child, !1) : e.subtreeFlags & 33554432 && ou(e), e = e.sibling;
	}
	function su(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Yl < a.length) {
					var l = a[Yl], u = Op(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Tp(c, Yl === 0 ? n : n + "_" + Yl, i), s && e.flags & 4 || (ql === null && (ql = []), ql.push(c, Yl === 0 ? r : r + "_" + Yl, t.memoizedProps)), Yl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : su(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function cu(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = Ti(n, r), a = Di(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Yl = 0, i = su(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Pd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && cu(e, t);
			e = e.sibling;
		}
	}
	var lu = !1, B = !1, uu = !1, du = !1, fu = typeof WeakSet == "function" ? WeakSet : Set, pu = null, mu = !1, hu = !1, gu = !1, _u = !1;
	function vu(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = ti(e), ni(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, pu = t, t = n ? 9270 : 1024; pu !== null;) {
			if (e = pu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && nu(r[a]);
			if (e.alternate === null && e.flags & 2) n && Kl(e), yu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && nu(r), yu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Kl(e), yu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, pu = r) : (n && ru(e), yu(n));
			}
		}
		Gl = null;
	}
	function yu(e) {
		for (; pu !== null;) {
			var t = pu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = Ec(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							ff(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								nm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = Ti(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = Di(a.default, a.update), a !== "none" && Xl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, pu = r;
				break;
			}
			pu = t.return;
		}
	}
	function bu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				zu(e, n), r & 4 && El(5, n);
				break;
			case 1:
				if (zu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						ff(n, n.return, e);
					}
					else {
						var i = Ec(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							ff(n, n.return, e);
						}
					}
				}
				r & 64 && Ol(n), r & 512 && Al(n, n.return);
				break;
			case 3:
				if (zu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						Oo(e, t);
					} catch (e) {
						ff(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Ul(n);
			case 26:
			case 5:
				zu(e, n), t === null && r & 4 && Ll(n), r & 512 && Al(n, n.return);
				break;
			case 12:
				zu(e, n);
				break;
			case 31:
				zu(e, n), r & 4 && Ou(e, n);
				break;
			case 13:
				zu(e, n), r & 4 && ku(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = gf.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || lu, !r) {
					var a = t !== null && t.memoizedState !== null || B;
					t = lu, i = B, lu = r, (B = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Vu(e, n, r)) : zu(e, n), lu = t, B = i;
				}
				break;
			case 30:
				zu(e, n), r & 512 && Al(n, n.return);
				break;
			case 7: r & 512 && Al(n, n.return);
			default: zu(e, n);
		}
	}
	function xu(e, t) {
		for (e = e.child; e !== null;) V(e, t), e = e.sibling;
	}
	function V(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					ff(e, e.return, t);
				}
				Su(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, A = !0;
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && xu(e, t);
				break;
			default: xu(e, t);
		}
	}
	function Su(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						V(n, r);
						break e;
					case 22:
						n.memoizedState === null && Su(n, r);
						break e;
					default: Su(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function Cu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, Cu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Vt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var wu = null, Tu = !1;
	function Eu(e, t, n) {
		for (n = n.child; n !== null;) Du(e, t, n), n = n.sibling;
	}
	function Du(e, t, n) {
		if (ot && typeof ot.onCommitFiberUnmount == "function") try {
			ot.onCommitFiberUnmount(at, n);
		} catch {}
		switch (n.tag) {
			case 26:
				B || jl(n, t), Eu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !B && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				B || jl(n, t), Pl(n);
				var r = wu, i = Tu;
				Sp(n.type) && (wu = n.stateNode, Tu = !1), Eu(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), wu = r, Tu = i;
				break;
			case 5: B || jl(n, t), Pl(n);
			case 6:
				if (n.tag === 6 && Pl(n), r = wu, i = Tu, wu = null, Eu(e, t, n), wu = r, Tu = i, wu !== null) {
					if (Tu) try {
						(wu.nodeType === 9 ? wu.body : wu.nodeName === "HTML" ? wu.ownerDocument.body : wu).removeChild(n.stateNode), A = !0;
					} catch (e) {
						ff(n, t, e);
					}
					else try {
						wu.removeChild(n.stateNode), A = !0;
					} catch (e) {
						ff(n, t, e);
					}
				}
				break;
			case 18:
				wu !== null && (Tu ? (e = wu, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(wu, n.stateNode));
				break;
			case 4:
				r = wu, i = Tu, wu = n.stateNode.containerInfo, Tu = !0, Eu(e, t, n), wu = r, Tu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Dl(2, n, t), B || Dl(4, n, t), Eu(e, t, n);
				break;
			case 1:
				B || (jl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && kl(n, t, r)), Eu(e, t, n);
				break;
			case 21:
				Eu(e, t, n);
				break;
			case 22:
				B = (r = B) || n.memoizedState !== null, Eu(e, t, n), B = r;
				break;
			case 30:
				jl(n, t), Eu(e, t, n);
				break;
			case 7:
				B || jl(n, t), Eu(e, t, n);
				break;
			default: Eu(e, t, n);
		}
	}
	function Ou(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				ff(t, t.return, e);
			}
		}
	}
	function ku(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function Au(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new fu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new fu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function ju(e, t) {
		var n = Au(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = _f.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Mu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							wu = l.stateNode, Tu = !1;
							break e;
						}
						break;
					case 5:
						wu = l.stateNode, Tu = !1;
						break e;
					case 3:
					case 4:
						wu = l.stateNode.containerInfo, Tu = !0;
						break e;
				}
				l = l.return;
			}
			if (wu === null) throw Error(i(160));
			Du(s, c, o), wu = null, Tu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Pu(t, e, n), t = t.sibling;
	}
	var Nu = null;
	function Pu(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				Mu(t, e, n), Fu(e), a & 4 && (Dl(3, e, e.return), El(3, e), Dl(5, e, e.return));
				break;
			case 1:
				Mu(t, e, n), Fu(e), a & 512 && (B || r === null || jl(r, r.return)), a & 64 && lu && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = Nu, Mu(t, e, n), Fu(e), a & 512 && (B || r === null || jl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (lu) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[Bt] || r[Nt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), np(r, t, n), r[Nt] = e, Kt(r), t = r;
												break e;
											case "link":
												if (o = Gm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Gm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[Nt] = e, Kt(r), t = r;
									}
									e.stateNode = t;
								}
							} else lu || Km(o, e.type, e.stateNode);
						} else e.stateNode = Bm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Rl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || B || t.parentNode.removeChild(t)) : a.count--, n === null ? lu || Km(o, e.type, e.stateNode) : Bm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Mu(t, e, n), Fu(e), a & 512 && (B || r === null || jl(r, r.return)), r !== null && a & 4 && Rl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = uu, uu = !1, Mu(t, e, n), uu = o, Fu(e), a & 512 && (B || r === null || jl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						yn(t, ""), A = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Rl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (du = !0);
				break;
			case 6:
				if (Mu(t, e, n), Fu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, A = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				break;
			case 3:
				if (A = !1, Wm = null, o = Nu, Nu = bm(t.containerInfo), Mu(t, e, n), Nu = o, Fu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					ff(e, e.return, t);
				}
				du && (du = !1, Iu(e)), A = !1;
				break;
			case 4:
				a = uu, uu = lu, r = tn(), o = Nu, Nu = bm(e.stateNode.containerInfo), Mu(t, e, n), Fu(e), Nu = o, A && hu && (gu = !0), A = r, uu = a;
				break;
			case 12:
				Mu(t, e, n), Fu(e);
				break;
			case 31:
				Mu(t, e, n), Fu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ju(e, t)));
				break;
			case 13:
				Mu(t, e, n), Fu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (gd = Xe()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ju(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = lu, l = B, u = uu;
				lu = c || o, uu = u || o, B = l || s, Mu(t, e, n), B = l, uu = u, lu = c, Fu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || lu || B || (t = s || B, n = lu, r = B, lu = o || lu, B = t, Bu(e, 2), lu = n, B = r), !o && uu || xu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, ju(e, n))));
				break;
			case 19:
				Mu(t, e, n), Fu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ju(e, t)));
				break;
			case 30:
				a & 512 && (B || r === null || jl(r, r.return)), a = tn(), o = hu, s = (n & 335544064) === n, c = e.memoizedProps, hu = s && Di(c.default, c.update) !== "none", Mu(t, e, n), Fu(e), s && r !== null && A && (e.flags |= 4), hu = o, A = a;
				break;
			case 21: break;
			case 7: a & 512 && (B || r === null || jl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Mu(t, e, n), Fu(e);
		}
	}
	function Fu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (zl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Il(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Fl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Hl(e, Bl(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (yn(l, ""), n.flags &= -33), Hl(e, Bl(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Vl(e, Bl(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				ff(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Iu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Iu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Lu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Ru(t, e), t = t.sibling;
		else cu(t, !1);
	}
	function Ru(e, t) {
		var n = e.alternate;
		if (n === null) eu(e, !1);
		else switch (e.tag) {
			case 3:
				if (_u = mu = !1, Jl(), Lu(t, e), !mu && !gu) {
					if (e = ql, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), _u = !0;
				}
				ql = null;
				break;
			case 5:
				Lu(t, e);
				break;
			case 4:
				r = mu, mu = !1, Lu(t, e), mu && (gu = !0), mu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Lu(t, e) : eu(e, !1));
				break;
			case 30:
				r = mu, i = Jl(), mu = !1, Lu(t, e), mu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = Ti(a, o), o = Ti(n.memoizedProps, o);
				var s = Di(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Yl = 0, t = su(e, n, t, o, s, a, !0), Yl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Pd(e, e.memoizedProps.onUpdate), ql = i) : i !== null && (i.push.apply(i, ql), ql = i), mu = e.flags & 32 ? !0 : r;
				break;
			default: Lu(t, e);
		}
	}
	function zu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) bu(e, t.alternate, t), t = t.sibling;
	}
	function Bu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Dl(4, n, n.return), Bu(n, r);
					break;
				case 1:
					jl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && kl(n, n.return, i), Bu(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					jl(n, n.return), n.tag !== 5 && n.tag !== 27 || Pl(n), Bu(n, r);
					break;
				case 6:
					Pl(n);
					break;
				case 26:
					jl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || B || i.parentNode.removeChild(i), Bu(n, r);
					break;
				case 22:
					n.memoizedState === null && Bu(n, r);
					break;
				case 30:
					jl(n, n.return), Bu(n, r);
					break;
				case 7: jl(n, n.return);
				default: Bu(n, r);
			}
			e = e.sibling;
		}
	}
	function Vu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Vu(i, a, n), El(4, a);
					break;
				case 1:
					if (Vu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						ff(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Do(l[i], c);
						} catch (e) {
							ff(r, r.return, e);
						}
					}
					s && o & 64 && Ol(a), Al(a, a.return);
					break;
				case 27: n & 2 && Ul(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Nl(a), Vu(i, a, n), s && r === null && o & 4 && Ll(a), Al(a, a.return);
					break;
				case 6:
					Nl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || lu || Km(bm(c.ownerDocument), a.type, c), Vu(i, a, n), s && r === null && o & 4 && Ll(a), Al(a, a.return);
					break;
				case 12:
					Vu(i, a, n);
					break;
				case 31:
					Vu(i, a, n), s && o & 4 && Ou(i, a);
					break;
				case 13:
					Vu(i, a, n), s && o & 4 && ku(i, a);
					break;
				case 22:
					a.memoizedState === null && Vu(i, a, n), Al(a, a.return);
					break;
				case 30:
					Vu(i, a, n), Al(a, a.return);
					break;
				case 7: Al(a, a.return);
				default: Vu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Hu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ra(n));
	}
	function Uu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ra(e));
	}
	function Wu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Gu(e, t, n, r), t = t.sibling;
		else i && ou(t);
	}
	function Gu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && au(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Wu(e, t, n, r), a & 2048 && El(9, t);
				break;
			case 1:
				Wu(e, t, n, r);
				break;
			case 3:
				Wu(e, t, n, r), i && _u && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Ra(a)));
				break;
			case 12:
				if (a & 2048) {
					Wu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						ff(t, t.return, e);
					}
				} else Wu(e, t, n, r);
				break;
			case 31:
			case 13:
				Wu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && au(t), o._visibility & 2 ? Wu(e, t, n, r) : (o._visibility |= 2, Ku(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && au(s), o._visibility & 2 ? Wu(e, t, n, r) : qu(e, t)), a & 2048 && Hu(s, t);
				break;
			case 24:
				Wu(e, t, n, r), a & 2048 && Uu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Ql(a.child, !0), Ql(t.child, !0))), Wu(e, t, n, r);
				break;
			default: Wu(e, t, n, r);
		}
	}
	function Ku(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Ku(a, o, s, c, i), El(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Ku(a, o, s, c, i)) : u._visibility & 2 ? Ku(a, o, s, c, i) : qu(a, o), i && l & 2048 && Hu(o.alternate, o);
					break;
				case 24:
					Ku(a, o, s, c, i), i && l & 2048 && Uu(o.alternate, o);
					break;
				default: Ku(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function qu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					qu(n, r), i & 2048 && Hu(r.alternate, r);
					break;
				case 24:
					qu(n, r), i & 2048 && Uu(r.alternate, r);
					break;
				default: qu(n, r);
			}
			t = t.sibling;
		}
	}
	var Ju = 8192;
	function Yu(e, t, n) {
		if (e.subtreeFlags & Ju) for (e = e.child; e !== null;) Xu(e, t, n), e = e.sibling;
	}
	function Xu(e, t, n) {
		switch (e.tag) {
			case 26:
				Yu(e, t, n), e.flags & Ju && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, Nu, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Yu(e, t, n), e.flags & Ju && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = Nu;
				Nu = bm(e.stateNode.containerInfo), Yu(e, t, n), Nu = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ju, Ju = 16777216, Yu(e, t, n), Ju = r) : Yu(e, t, n));
				break;
			case 30:
				if ((e.flags & Ju) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Gl === null && (Gl = /* @__PURE__ */ new Map()), Gl.set(r, i);
				}
				Yu(e, t, n);
				break;
			default: Yu(e, t, n);
		}
	}
	function Zu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Qu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				pu = r, td(r, e);
			}
			Zu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) $u(e), e = e.sibling;
	}
	function $u(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Qu(e), e.flags & 2048 && Dl(9, e, e.return);
				break;
			case 3:
			case 12:
				Qu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ed(e)) : Qu(e);
				break;
			default: Qu(e);
		}
	}
	function ed(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				pu = r, td(r, e);
			}
			Zu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Dl(8, t, t.return), ed(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ed(t));
					break;
				default: ed(t);
			}
			e = e.sibling;
		}
	}
	function td(e, t) {
		for (; pu !== null;) {
			var n = pu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Dl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Ra(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, pu = r;
			else for (n = e; pu !== null;) {
				r = pu;
				var i = r.sibling, a = r.return;
				if (Cu(r), r === n) {
					pu = null;
					break;
				}
				if (i !== null) {
					i.return = a, pu = i;
					break;
				}
				pu = a;
			}
		}
	}
	var nd = {
		getCacheForType: function(e) {
			var t = F(Ia), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return F(Ia).controller.signal;
		}
	}, rd = typeof WeakMap == "function" ? WeakMap : Map, H = 0, U = null, W = null, G = 0, K = 0, id = null, ad = !1, q = !1, J = !1, od = 0, sd = 0, cd = 0, ld = 0, ud = 0, dd = 0, fd = 0, pd = null, md = null, hd = !1, gd = 0, _d = 0, vd = 1e400, yd = null, bd = null, xd = 0, Sd = null, Cd = null, wd = 0, Td = 0, Ed = null, Dd = null, Y = null, Od = null, kd = null, Ad = 0, jd = null;
	function Md() {
		return H & 2 && G !== 0 ? G & -G : C.T === null ? jt() : Nf();
	}
	function Nd() {
		if (dd === 0) {
			if (!(G & 536870912) || P) {
				var e = pt;
				pt <<= 1, !(pt & 3932160) && (pt = 262144), dd = e;
			} else dd = 536870912;
		}
		return e = Po.current, e !== null && (e.flags |= 32), dd;
	}
	function Pd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(Ti(e.memoizedProps, n))), Od === null && (Od = []), Od.push(t.bind(null, r));
		}
	}
	function Fd(e, t, n) {
		(e === U && (K === 2 || K === 9) || e.cancelPendingCommit !== null) && (Hd(e, 0), zd(e, G, dd, !1)), Tt(e, n), H & 2 && e === U || (e === U && (!(H & 2) && (ld |= n), sd === 4 && zd(e, G, dd, !1)), Tf(e));
	}
	function Id(e, t, n) {
		if (H & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || _t(e, t), a = r ? Z(e, t) : X(e, t, !0), o = r;
		do {
			if (a === 0) {
				q && !r && zd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Rd(n)) a = X(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = pd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Hd(c, s).flags |= 256), s = X(c, s, !1), s !== 2 && s !== 6) {
								if (J && !l) {
									c.errorRecoveryDisabledLanes |= o, ld |= o, a = 4;
									break e;
								}
								o = md, md = a, o !== null && (md === null ? md = o : md.push.apply(md, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Hd(e, 0), zd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							zd(r, t, dd, !ad);
							break e;
						case 2:
							md = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = gd + 300 - Xe(), 10 < a)) {
						if (zd(r, t, dd, !ad), gt(r, 0, !0) !== 0) break e;
						wd = t, r.timeoutHandle = gp(Ld.bind(null, r, n, md, yd, hd, t, dd, ld, fd, ad, o, "Throttled", -0, 0), a);
						break e;
					}
					Ld(r, n, md, yd, hd, t, dd, ld, fd, ad, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Tf(e);
	}
	function Ld(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: Dn
		}, Gl = null, Xu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? gd - Xe() : (a & 4194048) === a ? _d - Xe() : 0, m = eh(d, m), m !== null) ? (wd = a, e.cancelPendingCommit = m(ef.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), zd(e, a, o, !l)) : ef(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Rd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Xr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function zd(e, t, n, r) {
		t = yt(e, t), t &= ~ud, t &= ~ld, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - ct(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Dt(e, n, t);
	}
	function Bd() {
		return H & 6 ? !0 : (Ef(0, !1), !1);
	}
	function Vd() {
		if (W !== null) {
			if (K === 0) var e = W.return;
			else e = W, Ca = Sa = null, cs(e), lo = null, uo = 0, e = W;
			for (; e !== null;) Tl(e.alternate, e), e = e.return;
			W = null;
		}
	}
	function Hd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), wd = 0, Vd(), U = e, W = n = Vi(e.current, null), G = t, K = 0, id = null, ad = !1, q = _t(e, t), J = !1, fd = dd = ud = ld = cd = sd = 0, md = pd = null, hd = !1, od = yt(e, t), Mi(), n;
	}
	function Ud(e, t) {
		R = null, C.H = vc, t === eo || t === no ? (t = so(), K = 3) : t === to ? (t = so(), K = 4) : K = t === Ic ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, id = t, W === null && (sd = 1, Ac(e, Yi(t, e.current)));
	}
	function Wd() {
		var e = Po.current;
		return e === null ? !0 : (G & 4194048) === G ? Fo === null : (G & 62914560) === G || G & 536870912 ? e === Fo : !1;
	}
	function Gd() {
		var e = C.H;
		return C.H = vc, e === null ? vc : e;
	}
	function Kd() {
		var e = C.A;
		return C.A = nd, e;
	}
	function qd() {
		sd = 4, ad || (G & 4194048) !== G && Po.current !== null || (q = !0), !(cd & 0x7ffffff) && !(ld & 0x7ffffff) || U === null || zd(U, G, dd, !1);
	}
	function X(e, t, n) {
		var r = H;
		H |= 2;
		var i = Gd(), a = Kd();
		(U !== e || G !== t) && (yd = null, Hd(e, t)), t = !1;
		var o = sd;
		e: do
			try {
				if (K !== 0 && W !== null) {
					var s = W, c = id;
					switch (K) {
						case 8:
							Vd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							Po.current === null && (t = !0);
							var l = K;
							if (K = 0, id = null, Zd(e, s, c, l), n && q) {
								o = 0;
								break e;
							}
							break;
						default: l = K, K = 0, id = null, Zd(e, s, c, l);
					}
				}
				Jd(), o = sd;
				break;
			} catch (t) {
				Ud(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Ca = Sa = null, H = r, C.H = i, C.A = a, W === null && (U = null, G = 0, Mi()), o;
	}
	function Jd() {
		for (; W !== null;) Yd(W);
	}
	function Z(e, t) {
		var n = H;
		H |= 2;
		var r = Gd(), a = Kd();
		U !== e || G !== t ? (yd = null, vd = Xe() + 500, Hd(e, t)) : q = _t(e, t);
		e: do
			try {
				if (K !== 0 && W !== null) {
					t = W;
					var o = id;
					t: switch (K) {
						case 1:
							K = 0, id = null, Zd(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (ro(o)) {
								K = 0, id = null, Xd(t);
								break;
							}
							t = function() {
								K !== 2 && K !== 9 || U !== e || (K = 7), Tf(e);
							}, o.then(t, t);
							break e;
						case 3:
							K = 7;
							break e;
						case 4:
							K = 5;
							break e;
						case 7:
							ro(o) ? (K = 0, id = null, Xd(t)) : (K = 0, id = null, Zd(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (W.tag) {
								case 26: s = W.memoizedState;
								case 5:
								case 27:
									var c = W;
									if (s ? Ym(s) : c.stateNode.complete) {
										K = 0, id = null;
										var l = c.sibling;
										if (l !== null) W = l;
										else {
											var u = c.return;
											u === null ? W = null : (W = u, Qd(u));
										}
										break t;
									}
							}
							K = 0, id = null, Zd(e, t, o, 5);
							break;
						case 6:
							K = 0, id = null, Zd(e, t, o, 6);
							break;
						case 8:
							Vd(), sd = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				Q();
				break;
			} catch (t) {
				Ud(e, t);
			}
		while (1);
		return Ca = Sa = null, C.H = r, C.A = a, H = n, W === null ? (U = null, G = 0, Mi(), sd) : 0;
	}
	function Q() {
		for (; W !== null && !Je();) Yd(W);
	}
	function Yd(e) {
		var t = gl(e.alternate, e, od);
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : W = t;
	}
	function Xd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Xc(n, t, t.pendingProps, t.type, void 0, G);
				break;
			case 11:
				t = Xc(n, t, t.pendingProps, t.type.render, t.ref, G);
				break;
			case 5:
				cs(t);
				var r = t;
				r === ua && (P ? (ga(r), r.tag === 5 && r.stateNode != null && (N = r.stateNode)) : (ga(r), P = !0));
			default: Tl(n, t), t = W = Hi(t, od), t = gl(n, t, od);
		}
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : W = t;
	}
	function Zd(e, t, n, r) {
		Ca = Sa = null, cs(t), lo = null, uo = 0;
		var i = t.return;
		try {
			if (Fc(e, i, t, n, G)) {
				sd = 1, Ac(e, Yi(n, e.current)), W = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw W = i, t;
			sd = 1, Ac(e, Yi(n, e.current)), W = null;
			return;
		}
		t.flags & 32768 ? (P || r === 1 ? e = !0 : q || G & 536870912 ? e = !1 : (ad = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Po.current, r !== null && r.tag === 13 && (r.flags |= 16384))), $d(t, e)) : Qd(t);
	}
	function Qd(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				$d(t, ad);
				return;
			}
			e = t.return;
			var n = Cl(t.alternate, t, od);
			if (n !== null) {
				W = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				W = t;
				return;
			}
			W = t = e;
		} while (t !== null);
		sd === 0 && (sd = 5);
	}
	function $d(e, t) {
		do {
			var n = wl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, W = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				W = e;
				return;
			}
			W = e = n;
		} while (e !== null);
		sd = 6, W = null;
	}
	function ef(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			lf();
		while (xd !== 0);
		if (H & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === U && (W = U = null, G = 0), Cd = t, Sd = e, wd = n, Ed = a, Dd = r, tf(e, t, n, s, c, l, f);
		}
	}
	function tf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Td = s, s |= ji, Et(e, n, s, r, i, a), Od = null, (n & 335544064) === n ? (kd = Va(e), r = 10262) : (kd = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vf(et, function() {
			return uf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Wl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = C.T, C.T = null, i = w.p, w.p = 2, a = H, H |= 4;
			try {
				vu(e, t, n);
			} finally {
				H = a, w.p = i, C.T = r;
			}
		}
		xd = 1, Wl ? Y = Mp(o, e.containerInfo, kd, af, of, rf, sf, uf, nf, null, null) : (af(), of(), sf());
	}
	function nf(e) {
		xd !== 0 && (0, Sd.onRecoverableError)(e, { componentStack: null });
	}
	function rf() {
		xd === 3 && (xd = 0, Ru(Cd, Sd), xd = 4);
	}
	function af() {
		if (xd === 1) {
			xd = 0;
			var e = Sd, t = Cd, n = wd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = C.T, C.T = null;
				var i = w.p;
				w.p = 2;
				var a = H;
				H |= 4;
				try {
					hu = gu = !1, Pu(t, e, n), n = cp;
					var o = ti(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ei(s.ownerDocument.documentElement, s)) {
						if (c !== null && ni(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = j(s, h), v = j(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					gh = !!sp, cp = sp = null;
				} finally {
					H = a, w.p = i, C.T = r;
				}
			}
			e.current = t, xd = 2;
		}
	}
	function of() {
		if (xd === 2) {
			xd = 0;
			var e = Sd, t = Cd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = C.T, C.T = null;
				var r = w.p;
				w.p = 2;
				var i = H;
				H |= 4;
				try {
					bu(e, t.alternate, t);
				} finally {
					H = i, w.p = r, C.T = n;
				}
			}
			xd = 3;
		}
	}
	function sf() {
		if (xd === 4 || xd === 3) {
			xd = 0;
			var e = Y;
			Y = null, Ye();
			var t = Sd, n = Cd, r = wd, i = Dd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? xd = 5 : (xd = 0, Cd = Sd = null, cf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (bd = null), E(r), n = n.stateNode, ot && typeof ot.onCommitFiberRoot == "function") try {
				ot.onCommitFiberRoot(at, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = C.T, a = w.p, w.p = 2, C.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					C.T = n, w.p = a;
				}
			}
			if (i = Od, o = kd, kd = null, i !== null && (Od = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			wd & 3 && lf(), Tf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === jd ? Ad++ : (Ad = 0, jd = t) : (Ad = 0, jd = null), Ef(0, !1);
		}
	}
	function cf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ra(t)));
	}
	function lf() {
		return Y !== null && (Y.skipTransition(), Y = null), af(), of(), sf(), uf();
	}
	function uf() {
		if (xd !== 5) return !1;
		var e = Sd, t = Td;
		Td = 0;
		var n = E(wd), r = C.T, a = w.p;
		try {
			w.p = 32 > n ? 32 : n, C.T = null, n = Ed, Ed = null;
			var o = Sd, s = wd;
			if (xd = 0, Cd = Sd = null, wd = 0, H & 6) throw Error(i(331));
			var c = H;
			if (H |= 4, $u(o.current), Gu(o, o.current, s, n), H = c, Ef(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function") try {
				ot.onPostCommitFiberRoot(at, o);
			} catch {}
			return !0;
		} finally {
			w.p = a, C.T = r, cf(e, t);
		}
	}
	function df(e, t, n) {
		t = Yi(n, t), t = Mc(e.stateNode, t, 2), e = So(e, t, 2), e !== null && (Tt(e, 2), Tf(e));
	}
	function ff(e, t, n) {
		if (e.tag === 3) df(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				df(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (bd === null || !bd.has(r))) {
					e = Yi(n, e), n = Nc(2), r = So(t, n, 2), r !== null && (Pc(n, r, t, e), Tt(r, 2), Tf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function pf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new rd();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (J = !0, i.add(n), e = mf.bind(null, e, t, n), t.then(e, e));
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, U === e && (G & n) === n && (sd === 4 || sd === 3 && (G & 62914560) === G && 300 > Xe() - gd ? H & 2 ? ud |= n : Hd(e, 0) : ud |= n, fd === G && (fd = 0)), Tf(e);
	}
	function hf(e, t) {
		t === 0 && (t = Ct()), e = M(e, t), e !== null && (Tt(e, t), Tf(e));
	}
	function gf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), hf(e, n);
	}
	function _f(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), hf(e, n);
	}
	function vf(e, t) {
		return Ke(e, t);
	}
	var yf = null, bf = null, xf = !1, Sf = !1, Cf = !1, wf = 0;
	function Tf(e) {
		e !== bf && e.next === null && (bf === null ? yf = bf = e : bf = bf.next = e), Sf = !0, xf || (xf = !0, Mf());
	}
	function Ef(e, t) {
		if (!Cf && Sf) {
			Cf = !0;
			do
				for (var n = !1, r = yf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - ct(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, jf(r, a));
						} else a = G, a = gt(r, r === U ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || _t(r, a) || (n = !0, jf(r, a));
					}
					r = r.next;
				}
			while (n);
			Cf = !1;
		}
	}
	function Df() {
		Of();
	}
	function Of() {
		Sf = xf = !1;
		var e = 0;
		wf !== 0 && hp() && (e = wf);
		for (var t = Xe(), n = null, r = yf; r !== null;) {
			var i = r.next, a = kf(r, t);
			a === 0 ? (r.next = null, n === null ? yf = i : n.next = i, i === null && (bf = n)) : (n = r, (e !== 0 || a & 3) && (Sf = !0)), r = i;
		}
		xd !== 0 && xd !== 5 || Ef(e, !1), wf !== 0 && (wf = 0);
	}
	function kf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ct(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = xt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = U, n = G, n = gt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (K === 2 || K === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && qe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || _t(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && qe(r), E(n)) {
				case 2:
				case 8:
					n = $e;
					break;
				case 32:
					n = et;
					break;
				case 268435456:
					n = nt;
					break;
				default: n = et;
			}
			return r = Af.bind(null, e), n = Ke(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && qe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Af(e, t) {
		if (xd !== 0 && xd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (lf() && e.callbackNode !== n) return null;
		var r = G;
		return r = gt(e, e === U ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Id(e, r, t), kf(e, Xe()), e.callbackNode != null && e.callbackNode === n ? Af.bind(null, e) : null);
	}
	function jf(e, t) {
		if (lf()) return null;
		Id(e, t, !0);
	}
	function Mf() {
		bp(function() {
			H & 6 ? Ke(Qe, Df) : Of();
		});
	}
	function Nf() {
		if (wf === 0) {
			var e = Wa;
			e === 0 && (e = ft, ft <<= 1, !(ft & 261888) && (ft = 256)), wf = e;
		}
		return wf;
	}
	function Pf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : En(e);
	}
	function Ff(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Pf((i[Pt] || null).action), o = r.submitter;
			o && (t = (t = o[Pt] || null) ? Pf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Jn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (wf !== 0) {
								var e = new FormData(i, o);
								ic(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), ic(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var If = 0; If < Si.length; If++) {
		var Lf = Si[If];
		Ci(Lf.toLowerCase(), "on" + (Lf[0].toUpperCase() + Lf.slice(1)));
	}
	Ci(mi, "onAnimationEnd"), Ci(hi, "onAnimationIteration"), Ci(gi, "onAnimationStart"), Ci("dblclick", "onDoubleClick"), Ci("focusin", "onFocus"), Ci("focusout", "onBlur"), Ci(_i, "onTransitionRun"), Ci(vi, "onTransitionStart"), Ci(yi, "onTransitionCancel"), Ci(bi, "onTransitionEnd"), Xt("onMouseEnter", ["mouseout", "mouseover"]), Xt("onMouseLeave", ["mouseout", "mouseover"]), Xt("onPointerEnter", ["pointerout", "pointerover"]), Xt("onPointerLeave", ["pointerout", "pointerover"]), k("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), k("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), k("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), k("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), k("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), k("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Rf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), zf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rf));
	function Bf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Oi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Oi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[It];
		n === void 0 && (n = t[It] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Wf(t, e, 2, !1), n.add(r));
	}
	function Vf(e, t, n) {
		var r = 0;
		t && (r |= 4), Wf(n, e, r, t);
	}
	var Hf = "_reactListening" + Math.random().toString(36).slice(2);
	function Uf(e) {
		if (!e[Hf]) {
			e[Hf] = !0, Jt.forEach(function(t) {
				t !== "selectionchange" && (zf.has(t) || Vf(t, !1, e), Vf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Hf] || (t[Hf] = !0, Vf("selectionchange", !1, t));
		}
	}
	function Wf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !Ln || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Gf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Ht(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		Pn(function() {
			var r = a, i = kn(n), s = [];
			e: {
				var c = xi.get(e);
				if (c !== void 0) {
					var l = Jn, u = e;
					switch (e) {
						case "keypress": if (Un(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = fr;
							break;
						case "focusin":
							u = "focus", l = rr;
							break;
						case "focusout":
							u = "blur", l = rr;
							break;
						case "beforeblur":
						case "afterblur":
							l = rr;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = tr;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = nr;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = hr;
							break;
						case mi:
						case hi:
						case gi:
							l = ir;
							break;
						case bi:
							l = gr;
							break;
						case "scroll":
						case "scrollend":
							l = Xn;
							break;
						case "wheel":
							l = _r;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = ar;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = pr;
							break;
						case "submit":
							l = mr;
							break;
						case "toggle":
						case "beforetoggle": l = vr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Fn(m, p), g != null && d.push(Kf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== On && (u = n.relatedTarget || n.fromElement) && (Ht(u) || u[Ft])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Ht(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = tr, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = pr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Wt(c), h = l == null ? u : Wt(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Ht(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? ne(c, l, Jf) : null, c !== null && Yf(s, u, c, d, !1), l !== null && f !== null && Yf(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? Wt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Rr;
					else if (Mr(c)) {
						if (zr) _ = Jr;
						else {
							_ = Kr;
							var v = Gr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Cn(r.elementType) && (_ = Rr) : _ = qr;
					if (_ &&= _(e, r)) {
						Nr(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Wt(r) : window, e) {
					case "focusin":
						(Mr(v) || v.contentEditable === "true") && (ii = v, ai = r, oi = null);
						break;
					case "focusout":
						oi = ai = ii = null;
						break;
					case "mousedown":
						si = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						si = !1, ci(s, n, i);
						break;
					case "selectionchange": if (ri) break;
					case "keydown":
					case "keyup": ci(s, n, i);
				}
				var y;
				if (br) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else Or ? Er(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (Cr && n.locale !== "ko" && (Or || b !== "onCompositionStart" ? b === "onCompositionEnd" && Or && (y = Hn()) : (zn = i, Bn = "value" in zn ? zn.value : zn.textContent, Or = !0)), v = qf(r, b), 0 < v.length && (b = new or(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = Dr(n), y !== null && (b.data = y)))), (y = Sr ? kr(e, n) : Ar(e, n)) && (b = qf(r, "onBeforeInput"), 0 < b.length && (v = new or("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Ff(s, e, r, n, i);
			}
			Bf(s, t);
		});
	}
	function Kf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function qf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Fn(e, n), i != null && r.unshift(Kf(e, i, a)), i = Fn(e, t), i != null && r.push(Kf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Jf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Yf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Fn(n, a), l != null && o.unshift(Kf(n, l, c))) : i || (l = Fn(n, a), l != null && o.push(Kf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Xf = /\r\n?/g, Zf = /\u0000|\uFFFD/g;
	function Qf(e) {
		return (typeof e == "string" ? e : "" + e).replace(Xf, "\n").replace(Zf, "");
	}
	function $f(e, t) {
		return t = Qf(t), Qf(e) === t;
	}
	function ep(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || yn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && yn(e, "" + r);
				else return;
				break;
			case "className":
				rn(e, "class", r);
				break;
			case "tabIndex":
				rn(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				rn(e, n, r);
				break;
			case "style":
				Sn(e, r, o);
				return;
			case "data": if (t !== "object") {
				rn(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = En(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && ep(e, t, "name", a.name, a, null), ep(e, t, "formEncType", a.formEncType, a, null), ep(e, t, "formMethod", a.formMethod, a, null), ep(e, t, "formTarget", a.formTarget, a, null)) : (ep(e, t, "encType", a.encType, a, null), ep(e, t, "method", a.method, a, null), ep(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = En(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Dn);
				return;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = En(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				$("beforetoggle", e), $("toggle", e), nn(e, "popover", r);
				break;
			case "xlinkActuate":
				an(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				an(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				an(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				an(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				an(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				an(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				an(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				an(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				an(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				nn(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = wn.get(n) || n, nn(e, n, r);
			else return;
		}
		A = !0;
	}
	function tp(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				Sn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") yn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") yn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = Dn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!Yt.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Pt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					A = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : nn(e, n, r);
				}
				return;
		}
		A = !0;
	}
	function np(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				$("error", e), $("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: ep(e, t, o, s, n, null);
					}
				}
				a && ep(e, t, "srcSet", n.srcSet, n, null), r && ep(e, t, "src", n.src, n, null);
				return;
			case "input":
				$("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: ep(e, t, r, d, n, null);
					}
				}
				mn(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in $("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: ep(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && gn(e, !!r, n, !0) : gn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in $("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: ep(e, t, s, c, n, null);
				}
				vn(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : ep(e, t, l, r, n, null));
				return;
			case "dialog":
				$("beforetoggle", e), $("toggle", e), $("cancel", e), $("close", e);
				break;
			case "iframe":
			case "object":
				$("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Rf.length; r++) $(Rf[r], e);
				break;
			case "image":
				$("error", e), $("load", e);
				break;
			case "details":
				$("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": $("error", e), $("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: ep(e, t, u, r, n, null);
				}
				return;
			default: if (Cn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && ep(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || ep(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (A = !0), o = m;
							break;
						case "name":
							m !== f && (A = !0), a = m;
							break;
						case "checked":
							m !== f && (A = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (A = !0), d = m;
							break;
						case "value":
							m !== f && (A = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (A = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && ep(e, t, p, m, r, f);
					}
				}
				pn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || ep(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (A = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (A = !0), c = o;
						break;
					case "multiple": o !== l && (A = !0), s = o;
					default: o !== l && ep(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? gn(e, !!n, n ? [] : "", !1) : gn(e, !!n, t, !0)) : gn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: ep(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (A = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (A = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && ep(e, t, s, a, r, o);
				}
				_n(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : ep(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (A = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : ep(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && ep(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: ep(e, t, u, p, r, m);
				}
				return;
			default: if (Cn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && ep(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || ep(e, t, f, p, r, m);
	}
	function ap(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function op() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[Nt] = r, n[Pt] = t, np(n, e, t), Kt(n), n;
	}
	function pp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == "function" ? setTimeout : void 0, _p = typeof clearTimeout == "function" ? clearTimeout : void 0, vp = typeof Promise == "function" ? Promise : void 0, yp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gp, bp = typeof queueMicrotask == "function" ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === "head";
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _m(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Bt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Ap(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : x({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np("group", e),
			imagePair: new Np("image-pair", e),
			old: new Np("old", e),
			new: new Np("new", e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), f(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return _(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), f(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return _(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return !0;
		t = _(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		f(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = _(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		f(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = p(this._fragmentFiber);
		e !== null && (e = _(e), e = lp(e).activeElement, e !== null && f(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = _(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), f(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = _(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), f(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = _(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return f(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = _(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = p(this._fragmentFiber);
		return t === null ? this : _(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		f(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = _(t);
		if (n.length === 0) {
			if (n = r, m(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = h(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = _(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = _(n[0]), i = _(n[n.length - 1]);
		var a = m(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Ht(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = p(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = ne(n, a, te), t === null ? t = !1 : (f(t, !0, b, a, n), a = v, v = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = ne(r, a, te), t === null ? t = !1 : (f(t, !0, ee, a, r), a = v, y = v = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		f(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = h(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || p(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = _(r), Zp(e, n);
				return;
			}
			if (r = _(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = _(a), Zp(a, n)) : _(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = _(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					nm(n), Vt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Bt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function lm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && ep(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Dn && (e.onclick = null), Vt(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Vt(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = w.d;
	w.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = Bd();
		return e || t;
	}
	function Cm(e) {
		var t = Ut(e);
		t !== null && t.tag === 5 && t.type === "form" ? oc(t) : xm.r(e);
	}
	var wm = typeof document > "u" ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == "string" && t) {
			var i = fn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), np(t, "link", e), Kt(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm("dns-prefetch", e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm("preconnect", e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + fn(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + fn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + fn(n.imageSizes) + "\"]")) : i += "[href=\"" + fn(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Pm(e);
					break;
				case "script": a = Rm(e);
			}
			if (!(vm.has(a) || (e = x({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Fm(a)) || t === "script" && r.querySelector(zm(a))))) {
				var o = r.createElement("link");
				np(o, "link", e), t === "style" && (o[O] = !0, o.onload = o.onerror = function() {
					qt(o);
				}), Kt(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + fn(r) + "\"][href=\"" + fn(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Rm(e);
			}
			if (!vm.has(a) && (e = x({
				rel: "modulepreload",
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(zm(a))) return;
				}
				r = n.createElement("link"), np(r, "link", e), Kt(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = Gt(r).hoistableStyles, a = Pm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = x({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement("link");
					Kt(c), np(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = Gt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = x({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), Kt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = Gt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = x({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), Kt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var a = (a = Me.current) ? bm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Pm(n.href), t = Gt(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Pm(n.href);
					var o = Gt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Fm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = vm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, o)), Lm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Rm(n), t = Gt(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Pm(e) {
		return "href=\"" + fn(e) + "\"";
	}
	function Fm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Im(e) {
		return x({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[O]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[O] = !0, t.onload = t.onerror = qt.bind(null, t), np(t, "link", n), Kt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return "[src=\"" + fn(e) + "\"]";
	}
	function zm(e) {
		return "script[async]" + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + fn(n.href) + "\"]");
				if (r) return t.instance = r, Kt(r), r;
				var a = x({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Kt(r), np(r, "style", a), Vm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Pm(n.href);
				var o = e.querySelector(Fm(a));
				if (o) return t.state.loading |= 4, t.instance = o, Kt(o), o;
				r = Im(n), (a = vm.get(a)) && Hm(r, a), o = (e.ownerDocument || e).createElement("link"), Kt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), np(o, "link", r), t.state.loading |= 4, Vm(o, n.precedence, e), t.instance = o;
			case "script": return o = Rm(n.src), (a = e.querySelector(zm(o))) ? (t.instance = a, Kt(a), a) : (r = n, (a = vm.get(o)) && (r = x({}, n), Um(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Kt(a), np(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = /* @__PURE__ */ new Map(), i = Wm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Bt] || a[Nt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function qm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Jm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Ym(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Kt(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement("link"), Kt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = /* @__PURE__ */ new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: le,
		Provider: null,
		Consumer: null,
		_currentValue: Te,
		_currentValue2: Te,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wt(0), this.hiddenUpdates = wt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = zi(3, null, null, t), e.current = a, a.stateNode = e, t = La(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, yo(a), e;
	}
	function uh(e) {
		return e ? (e = Li, e) : Li;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = xo(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = So(e, r, t), n !== null && (Fd(n, e, t), Co(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = M(e, 67108864);
			t !== null && Fd(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Md();
			t = At(t);
			var n = M(e, t);
			n !== null && Fd(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = C.T;
		C.T = null;
		var a = w.p;
		try {
			w.p = 2, yh(e, t, n, r);
		} finally {
			w.p = a, C.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = C.T;
		C.T = null;
		var a = w.p;
		try {
			w.p = 8, yh(e, t, n, r);
		} finally {
			w.p = a, C.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Gf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = Ut(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = ht(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ct(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Tf(a), !(H & 6) && (vd = Xe() + 500, Ef(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = M(a, 2), s !== null && Fd(s, a, 2), Bd(), ph(a, 2);
					}
					if (a = bh(r), a === null && Gf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Gf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = kn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Ht(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return xh = e, null;
	}
	function Ch(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Ze()) {
				case Qe: return 2;
				case $e: return 8;
				case et:
				case tt: return 32;
				case nt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Mh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Th = null;
				break;
			case "dragenter":
			case "dragleave":
				Eh = null;
				break;
			case "mouseover":
			case "mouseout":
				Dh = null;
				break;
			case "pointerover":
			case "pointerout":
				Oh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Ut(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Th = Nh(Th, e, t, n, r, i), !0;
			case "dragenter": return Eh = Nh(Eh, e, t, n, r, i), !0;
			case "mouseover": return Dh = Nh(Dh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Ht(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, D(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, D(e.priority, function() {
							hh(n);
						});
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
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				On = r, n.target.dispatchEvent(r), On = null;
			} else return t = Ut(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = Ut(n);
				a !== null && (e.splice(t, 3), t -= 3, ic(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Pt] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Pt] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		dh(t.current, Md(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), Bd(), t[Ft] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = jt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = n.version;
	if (Kh !== "19.3.1") throw Error(i(527, Kh, "19.3.1"));
	w.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: C,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			at = Jh.inject(qh), ot = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Dc, s = Oc, c = kc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh), e[Ft] = t.current, Uf(e), new Wh(t);
	};
})), wt = /* @__PURE__ */ mt(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = Ct();
})), Tt = /* @__PURE__ */ mt(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), Et = /* @__PURE__ */ mt(((e, t) => {
	t.exports = Tt();
})), Dt = /* @__PURE__ */ mt(((e) => {
	var t = vt();
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useState, a = t.useEffect, o = t.useLayoutEffect, s = t.useDebugValue;
	function c(e, t) {
		var n = t(), r = i({ inst: {
			value: n,
			getSnapshot: t
		} }), c = r[0].inst, u = r[1];
		return o(function() {
			c.value = n, c.getSnapshot = t, l(c) && u({ inst: c });
		}, [
			e,
			n,
			t
		]), a(function() {
			return l(c) && u({ inst: c }), e(function() {
				l(c) && u({ inst: c });
			});
		}, [e]), s(n), n;
	}
	function l(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !r(e, n);
		} catch {
			return !0;
		}
	}
	function u(e, t) {
		return t();
	}
	var d = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? u : c;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? d : t.useSyncExternalStore;
})), Ot = /* @__PURE__ */ mt(((e, t) => {
	t.exports = Dt();
})), kt = /* @__PURE__ */ mt(((e) => {
	var t = vt(), n = Ot();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = n.useSyncExternalStore, o = t.useRef, s = t.useEffect, c = t.useMemo, l = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, u) {
		var d = o(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = c(function() {
			function e(e) {
				if (!a) {
					if (a = !0, o = e, e = r(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return s = t;
					}
					return s = e;
				}
				if (t = s, i(o, e)) return t;
				var n = r(e);
				return u !== void 0 && u(t, n) ? (o = e, t) : (o = e, s = n);
			}
			var a = !1, o, s, c = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, c === null ? void 0 : function() {
				return e(c());
			}];
		}, [
			t,
			n,
			r,
			u
		]);
		var p = a(e, d[0], d[1]);
		return s(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), l(p), p;
	};
})), At = /* @__PURE__ */ mt(((e, t) => {
	t.exports = kt();
})), E = /* @__PURE__ */ gt(vt(), 1), jt = wt(), D = Et(), Mt = /* @__PURE__ */ gt(At(), 1), Nt = (e) => {
	let t, n = /* @__PURE__ */ new Set(), r = (e, r) => {
		let i = typeof e == "function" ? e(t) : e;
		if (!Object.is(i, t)) {
			let e = t;
			t = r ?? (typeof i != "object" || !i) ? i : Object.assign({}, t, i), n.forEach((n) => n(t, e));
		}
	}, i = () => t, a = {
		setState: r,
		getState: i,
		getInitialState: () => o,
		subscribe: (e) => (n.add(e), () => n.delete(e))
	}, o = t = e(r, i, a);
	return a;
}, Pt = ((e) => e ? Nt(e) : Nt), { useSyncExternalStoreWithSelector: Ft } = Mt.default, It = (e) => e;
function Lt(e, t = It, n) {
	let r = Ft(e.subscribe, e.getState, e.getInitialState, t, n);
	return E.useDebugValue(r), r;
}
var Rt = (e, t) => {
	let n = Pt(e), r = (e, r = t) => Lt(n, e, r);
	return Object.assign(r, n), r;
}, zt = ((e, t) => e ? Rt(e, t) : Rt), Bt = (e) => typeof e == "object" && typeof e.then == "function", O = [];
function Vt(e, t, n = (e, t) => e === t) {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let r = e.length;
	if (t.length !== r) return !1;
	for (let i = 0; i < r; i++) if (!n(e[i], t[i])) return !1;
	return !0;
}
function Ht(e, t = null, n = !1, r = {}) {
	t === null && (t = [e]);
	for (let e of O) if (Vt(t, e.keys, e.equal)) {
		if (n) return;
		if (Object.prototype.hasOwnProperty.call(e, "error")) throw e.error;
		if (Object.prototype.hasOwnProperty.call(e, "response")) return r.lifespan && r.lifespan > 0 && (e.timeout && clearTimeout(e.timeout), e.timeout = setTimeout(e.remove, r.lifespan)), e.response;
		if (!n) throw e.promise;
	}
	let i = {
		keys: t,
		equal: r.equal,
		remove: () => {
			let e = O.indexOf(i);
			e !== -1 && O.splice(e, 1);
		},
		promise: (Bt(e) ? e : e(...t)).then((e) => {
			i.response = e, r.lifespan && r.lifespan > 0 && (i.timeout = setTimeout(i.remove, r.lifespan));
		}).catch((e) => i.error = e)
	};
	if (O.push(i), !n) throw i.promise;
}
var Ut = (e, t, n) => Ht(e, t, !1, n), Wt = (e, t, n) => void Ht(e, t, !0, n), Gt = (e) => {
	if (e === void 0 || e.length === 0) O.splice(0, O.length);
	else {
		let t = O.find((t) => Vt(e, t.keys, t.equal));
		t && t.remove();
	}
};
typeof window < "u" && (window.document?.createElement || window.navigator?.product === "ReactNative") ? E.useLayoutEffect : E.useEffect;
function Kt(e, t, n) {
	if (!e) return;
	if (n(e) === !0) return e;
	let r = t ? e.return : e.child;
	for (; r;) {
		let e = Kt(r, t, n);
		if (e) return e;
		r = t ? null : r.sibling;
	}
}
function qt(e) {
	try {
		return Object.defineProperties(e, {
			_currentRenderer: {
				get() {
					return null;
				},
				set() {}
			},
			_currentRenderer2: {
				get() {
					return null;
				},
				set() {}
			}
		});
	} catch {
		return e;
	}
}
var Jt = /* @__PURE__ */ qt(/* @__PURE__ */ E.createContext(null)), Yt = class extends E.Component {
	render() {
		return /* @__PURE__ */ E.createElement(Jt.Provider, { value: this._reactInternals }, this.props.children);
	}
};
function k() {
	let e = E.useContext(Jt);
	if (e === null) throw Error("its-fine: useFiber must be called within a <FiberProvider />!");
	let t = E.useId();
	return E.useMemo(() => {
		for (let n of [e, e?.alternate]) {
			if (!n) continue;
			let e = Kt(n, !1, (e) => {
				let n = e.memoizedState;
				for (; n;) {
					if (n.memoizedState === t) return !0;
					n = n.next;
				}
			});
			if (e) return e;
		}
	}, [e, t]);
}
var Xt = Symbol.for("react.context"), Zt = (e) => typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === Xt;
function Qt() {
	let e = k(), [t] = E.useState(() => /* @__PURE__ */ new Map());
	t.clear();
	let n = e;
	for (; n;) {
		let e = n.type;
		Zt(e) && e !== Jt && !t.has(e) && t.set(e, E.use(qt(e))), n = n.return;
	}
	return t;
}
function $t() {
	let e = Qt();
	return E.useMemo(() => Array.from(e.keys()).reduce((t, n) => (r) => /* @__PURE__ */ E.createElement(t, null, /* @__PURE__ */ E.createElement(n.Provider, {
		...r,
		value: e.get(n)
	})), (e) => /* @__PURE__ */ E.createElement(Yt, { ...e })), [e]);
}
function en(e) {
	if (typeof requestAnimationFrame == "function") {
		let t = requestAnimationFrame(e);
		return () => cancelAnimationFrame(t);
	}
	let t = setTimeout(e, 16);
	return () => clearTimeout(t);
}
function A() {
	if (!E.Activity) throw Error("its-fine: useActivityBridge requires React 19.2 or later!");
	let e = k(), [t] = E.useState(() => {
		let t = [], n = !1;
		Kt(e, !0, (e) => {
			if (e.elementType === E.Activity) {
				let n = e.child?.tag === 22 ? e.child.stateNode : null;
				if (typeof n?._visibility != "number") throw Error("its-fine: unsupported React Activity internals!");
				t.push(n);
			} else e.tag === 22 && e.return?.elementType !== E.Activity && (n = !0);
		});
		let r = "hidden", i = /* @__PURE__ */ new Set(), a, o = {
			mounted: !1,
			connected: !1,
			subscribe(e) {
				return i.add(e), () => {
					i.delete(e);
				};
			},
			sync(e) {
				o.mounted && !o.connected && n && t.length > 0 ? a ||= en(() => {
					a = void 0, o.sync(!0);
				}) : (a?.(), a = void 0);
				let s = r;
				if (o.mounted ? o.connected ? s = "visible" : e && (s = t.every((e) => !!(e._visibility & 1)) ? "visible" : "hidden") : s = "hidden", r !== s) {
					r = s;
					for (let e of i) e();
				}
			},
			Bridge({ children: e }) {
				return /* @__PURE__ */ E.createElement(E.Activity, { mode: E.useSyncExternalStore(o.subscribe, () => r, () => "hidden") }, e);
			}
		};
		return o;
	});
	return E.useInsertionEffect(() => (t.mounted = !0, queueMicrotask(() => t.sync(!1)), () => {
		t.mounted = !1, queueMicrotask(() => t.sync(!1));
	}), [t]), E.useLayoutEffect(() => (t.connected = !0, t.sync(!1), () => {
		t.connected = !1, t.sync(!0);
	}), [t]), t.Bridge;
}
// node_modules/@react-three/fiber/dist/events-e51d7528.esm.js
var tn = /* @__PURE__ */ gt(bt()), nn = /* @__PURE__ */ ((e, t) => typeof window < "u" && ((e = window.document)?.createElement || (t = window.navigator)?.product === "ReactNative"))() ? E.useLayoutEffect : E.useEffect;
function rn(e) {
	let t = E.useRef(e);
	return nn(() => void (t.current = e), [e]), t;
}
function an({ promise: e, onSettled: t }) {
	return E.use(e), nn(t, [t]), null;
}
function on() {
	let [e, t] = E.useState(null), n = E.useCallback(() => t(null), []), r = E.useCallback((e) => t((t) => t ?? Promise.resolve(e).then(() => {}, () => {})), []);
	return [e ? /*#__PURE__*/ (0, D.jsx)(E.Suspense, {
		fallback: null,
		children: /*#__PURE__*/ (0, D.jsx)(an, {
			promise: e,
			onSettled: n
		})
	}) : null, r];
}
var sn = E.Activity ? A : () => E.Fragment;
function cn() {
	let e = k(), t = $t(), n = sn();
	return E.useMemo(() => ({ children: r }) => {
		let i = Kt(e, !0, (e) => e.type === E.StrictMode) ? E.StrictMode : E.Fragment;
		return /*#__PURE__*/ (0, D.jsx)(i, { children: /*#__PURE__*/ (0, D.jsx)(n, { children: /*#__PURE__*/ (0, D.jsx)(t, { children: r }) }) });
	}, [
		e,
		t,
		n
	]);
}
function ln({ set: e }) {
	return nn(() => (e(new Promise(() => null)), () => e(!1)), [e]), null;
}
var un = /* @__PURE__ */ ((e) => (e = class extends E.Component {
	constructor(...e) {
		super(...e), this.state = { error: !1 };
	}
	componentDidCatch(e) {
		this.props.set(e);
	}
	render() {
		return this.state.error ? null : this.props.children;
	}
}, e.getDerivedStateFromError = () => ({ error: !0 }), e))();
function dn(e) {
	let t = e.root;
	for (; t.getState().previousRoot;) t = t.getState().previousRoot;
	return t;
}
var fn = (e) => e && e.isOrthographicCamera, pn = (e) => e && e.hasOwnProperty("current"), mn = (e) => e != null && (typeof e == "string" || typeof e == "number" || e.isColor), hn = () => {};
function gn(e) {
	let t = typeof window < "u" ? window.devicePixelRatio ?? 2 : 1;
	return Array.isArray(e) ? Math.min(Math.max(e[0], t), e[1]) : e;
}
function _n(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function" || !window.devicePixelRatio) return () => {};
	let t, n = () => {
		try {
			var e;
			t = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`), typeof t?.addEventListener == "function" ? t.addEventListener("change", i) : (e = t) == null || e.addListener == null || e.addListener(i);
		} catch {
			t = void 0;
		}
	}, r = () => {
		var e;
		typeof t?.removeEventListener == "function" ? t.removeEventListener("change", i) : (e = t) == null || e.removeListener == null || e.removeListener(i), t = void 0;
	}, i = () => {
		r(), n(), e();
	};
	return n(), r;
}
function vn(e) {
	return e.__r3f?.root.getState();
}
var yn = {
	obj: (e) => e === Object(e) && !yn.arr(e) && typeof e != "function",
	fun: (e) => typeof e == "function",
	str: (e) => typeof e == "string",
	num: (e) => typeof e == "number",
	boo: (e) => typeof e == "boolean",
	und: (e) => e === void 0,
	nul: (e) => e === null,
	arr: (e) => Array.isArray(e),
	equ(e, t, { arrays: n = "shallow", objects: r = "reference", strict: i = !0 } = {}) {
		if (typeof e != typeof t || !!e != !!t) return !1;
		if (yn.str(e) || yn.num(e) || yn.boo(e)) return e === t;
		let a = yn.obj(e);
		if (a && r === "reference") return e === t;
		let o = yn.arr(e);
		if (o && n === "reference") return e === t;
		if ((o || a) && e === t) return !0;
		let s;
		for (s in e) if (!(s in t)) return !1;
		if (a && n === "shallow" && r === "shallow") {
			for (s in i ? t : e) if (!yn.equ(e[s], t[s], {
				strict: i,
				objects: "reference"
			})) return !1;
		} else for (s in i ? t : e) if (e[s] !== t[s]) return !1;
		if (yn.und(s)) {
			if (o && e.length === 0 && t.length === 0 || a && Object.keys(e).length === 0 && Object.keys(t).length === 0) return !0;
			if (e !== t) return !1;
		}
		return !0;
	}
};
function bn(e) {
	let t = {
		nodes: {},
		materials: {},
		meshes: {}
	};
	return e && e.traverse((e) => {
		e.name && (t.nodes[e.name] = e), e.material && !t.materials[e.material.name] && (t.materials[e.material.name] = e.material), e.isMesh && !t.meshes[e.name] && (t.meshes[e.name] = e);
	}), t;
}
function xn(e) {
	e.type !== "Scene" && (e.dispose == null || e.dispose());
	for (let t in e) {
		let n = e[t];
		n?.type !== "Scene" && (n == null || n.dispose == null || n.dispose());
	}
}
var Sn = [
	"children",
	"key",
	"ref"
];
function Cn(e) {
	let t = {};
	for (let n in e) Sn.includes(n) || (t[n] = e[n]);
	return t;
}
function wn(e, t, n, r) {
	let i = e, a = i?.__r3f;
	return a || (a = {
		root: t,
		type: n,
		parent: null,
		children: [],
		props: Cn(r),
		object: i,
		eventCount: 0,
		handlers: {},
		previousVisible: void 0,
		isHidden: !1
	}, i && (i.__r3f = a)), a;
}
function Tn(e, t) {
	if (!t.includes("-") || t in e) return {
		root: e,
		key: t,
		target: e[t]
	};
	let n = e, r = t.split("-");
	for (let i of r) {
		if (typeof n != "object" || !n) {
			if (n !== void 0) {
				let e = r.slice(r.indexOf(i)).join("-");
				return {
					root: n,
					key: e,
					target: void 0
				};
			}
			return {
				root: e,
				key: t,
				target: void 0
			};
		}
		t = i, e = n, n = n[t];
	}
	return {
		root: e,
		key: t,
		target: n
	};
}
var En = /-\d+$/;
function Dn(e, t) {
	if (yn.str(t.props.attach)) {
		if (En.test(t.props.attach)) {
			let n = t.props.attach.replace(En, ""), { root: r, key: i } = Tn(e.object, n);
			Array.isArray(r[i]) || (r[i] = []);
		}
		let { root: n, key: r } = Tn(e.object, t.props.attach);
		t.previousAttach = n[r], n[r] = t.object;
	} else yn.fun(t.props.attach) && (t.previousAttach = t.props.attach(e.object, t.object));
}
function On(e, t) {
	if (yn.str(t.props.attach)) {
		let { root: n, key: r } = Tn(e.object, t.props.attach), i = t.previousAttach;
		i === void 0 ? delete n[r] : n[r] = i;
	} else t.previousAttach == null || t.previousAttach(e.object, t.object);
	delete t.previousAttach;
}
var kn = [
	...Sn,
	"args",
	"dispose",
	"attach",
	"object",
	"onUpdate",
	"dispose"
], An = /* @__PURE__ */ new Map();
function jn(e) {
	let t = An.get(e.constructor);
	try {
		t || (t = new e.constructor(), An.set(e.constructor, t));
	} catch {}
	return t;
}
function Mn(e, t) {
	let n = {};
	for (let r in t) if (!kn.includes(r) && !yn.equ(t[r], e.props[r])) {
		n[r] = t[r];
		for (let e in t) e.startsWith(`${r}-`) && (n[e] = t[e]);
	}
	for (let r in e.props) {
		if (kn.includes(r) || t.hasOwnProperty(r)) continue;
		let { root: i, key: a } = Tn(e.object, r);
		if (i.constructor && i.constructor.length === 0) {
			let e = jn(i);
			yn.und(e) || (n[r] = e[a]);
		} else n[r] = 0;
	}
	return n;
}
var Nn = [
	"map",
	"emissiveMap",
	"sheenColorMap",
	"specularColorMap",
	"envMap"
], Pn = /^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;
function Fn(t, n) {
	var r;
	let i = t.__r3f, a = i && dn(i).getState(), o = i?.eventCount;
	for (let r in n) {
		let o = n[r];
		if (kn.includes(r)) continue;
		if (i && Pn.test(r)) {
			typeof o == "function" ? i.handlers[r] = o : delete i.handlers[r], i.eventCount = Object.keys(i.handlers).length;
			continue;
		}
		if (o === void 0) continue;
		if (r === "visible" && i != null && i.isHidden && i.previousVisible !== void 0) {
			i.previousVisible = o;
			continue;
		}
		let { root: c, key: l, target: u } = Tn(t, r);
		if (u === void 0 && (typeof c != "object" || !c)) throw Error(`R3F: Cannot set "${r}". Ensure it is an object before setting "${l}".`);
		if (u instanceof e.Layers && o instanceof e.Layers) u.mask = o.mask;
		else if (u instanceof e.Color && mn(o)) u.set(o);
		else if (typeof u == "object" && u && typeof u.set == "function" && typeof u.copy == "function" && o != null && o.constructor && u.constructor === o.constructor) u.copy(o);
		else if (typeof u == "object" && u && typeof u.set == "function" && Array.isArray(o)) typeof u.fromArray == "function" ? u.fromArray(o) : u.set(...o);
		else if (typeof u == "object" && u && typeof u.set == "function" && typeof o == "number") typeof u.setScalar == "function" ? u.setScalar(o) : u.set(o);
		else if (c instanceof e.ShaderMaterial && l === "uniforms" && yn.obj(o)) {
			yn.obj(c.uniforms) || (c.uniforms = {});
			let e = c.uniforms, t = o;
			for (let n in t) {
				let r = t[n], i = e[n];
				i ? Object.assign(i, r) : e[n] = { ...r };
			}
		} else {
			var s;
			c[l] = o, a && !a.linear && Nn.includes(l) && (s = c[l]) != null && s.isTexture && c[l].format === e.RGBAFormat && c[l].type === e.UnsignedByteType && (c[l].colorSpace = e.SRGBColorSpace);
		}
	}
	if (i != null && i.parent && a != null && a.internal && (r = i.object) != null && r.isObject3D && o !== i.eventCount) {
		let e = i.object, t = a.internal.interaction.indexOf(e);
		t > -1 && a.internal.interaction.splice(t, 1), i.eventCount && e.raycast !== null && a.internal.interaction.push(e);
	}
	return i && i.props.attach === void 0 && (i.object.isBufferGeometry ? i.props.attach = "geometry" : i.object.isMaterial && (i.props.attach = "material")), i && In(i), t;
}
function In(e) {
	var t;
	if (!e.parent) return;
	e.props.onUpdate == null || e.props.onUpdate(e.object);
	let n = (t = e.root) == null || t.getState == null ? void 0 : t.getState();
	n && n.internal.frames === 0 && n.invalidate();
}
function Ln(e, t) {
	e.manual || (fn(e) ? (e.left = t.width / -2, e.right = t.width / 2, e.top = t.height / 2, e.bottom = t.height / -2) : e.aspect = t.width / t.height, e.updateProjectionMatrix());
}
var Rn = (e) => e?.isObject3D;
function zn(e) {
	return (e.eventObject || e.object).uuid + "/" + e.index + e.instanceId;
}
function Bn(e, t, n, r) {
	let i = n.get(t);
	i && (n.delete(t), n.size === 0 && (e.delete(r), i.target.releasePointerCapture(r)));
}
function Vn(e, t, n) {
	let { internal: r } = e.getState();
	for (let e = 0; e < r.interaction.length; e++) r.interaction[e] === t && (r.interaction[e] = n);
	for (let e = 0; e < r.initialHits.length; e++) r.initialHits[e] === t && (r.initialHits[e] = n);
	r.hovered.forEach((e, i) => {
		if (e.eventObject === t || e.object === t) {
			r.hovered.delete(i);
			let a = {
				...e,
				eventObject: e.eventObject === t ? n : e.eventObject,
				object: e.object === t ? n : e.object
			};
			r.hovered.set(zn(a), a);
		}
	}), r.capturedMap.forEach((e) => {
		for (let [r, i] of Array.from(e)) {
			let { intersection: a } = i;
			(r === t || a.object === t || a.eventObject === t) && (r === t && e.delete(r), e.set(r === t ? n : r, {
				...i,
				intersection: {
					...a,
					object: a.object === t ? n : a.object,
					eventObject: a.eventObject === t ? n : a.eventObject
				}
			}));
		}
	});
}
function Hn(e, t) {
	let { internal: n } = e.getState();
	n.interaction = n.interaction.filter((e) => e !== t), n.initialHits = n.initialHits.filter((e) => e !== t), n.hovered.forEach((e, r) => {
		(e.eventObject === t || e.object === t) && n.hovered.delete(r);
	}), n.capturedMap.forEach((e, r) => {
		Bn(n.capturedMap, t, e, r);
	});
}
function Un(t) {
	function n(e) {
		let { internal: n } = t.getState(), r = e.offsetX - n.initialClick[0], i = e.offsetY - n.initialClick[1];
		return Math.round(Math.sqrt(r * r + i * i));
	}
	function r(e) {
		return e.filter((e) => [
			"Move",
			"Over",
			"Enter",
			"Out",
			"Leave"
		].some((t) => e.__r3f?.handlers["onPointer" + t]));
	}
	function i(e, n) {
		let r = t.getState(), i = /* @__PURE__ */ new Set(), a = [], o = n ? n(r.internal.interaction) : r.internal.interaction;
		for (let e = 0; e < o.length; e++) {
			let t = vn(o[e]);
			t && (t.raycaster.camera = void 0);
		}
		r.previousRoot || r.events.compute == null || r.events.compute(e, r);
		function s(t) {
			let n = vn(t);
			return !n || !n.events.enabled || n.raycaster.camera === null ? [] : (n.raycaster.camera === void 0 && (n.events.compute == null || n.events.compute(e, n, n.previousRoot?.getState()), n.raycaster.camera === void 0 && (n.raycaster.camera = null)), n.raycaster.camera ? n.raycaster.intersectObject(t, !0) : []);
		}
		let c = o.flatMap(s).sort((e, t) => {
			let n = vn(e.object), r = vn(t.object);
			return !n || !r ? e.distance - t.distance : r.events.priority - n.events.priority || e.distance - t.distance;
		}).filter((e) => {
			let t = zn(e);
			return !i.has(t) && (i.add(t), !0);
		});
		r.events.filter && (c = r.events.filter(c, r));
		for (let e of c) {
			let t = e.object;
			for (; t;) {
				var l;
				(l = t.__r3f) != null && l.eventCount && a.push({
					...e,
					eventObject: t
				}), t = t.parent;
			}
		}
		if ("pointerId" in e && r.internal.capturedMap.has(e.pointerId)) for (let t of r.internal.capturedMap.get(e.pointerId).values()) i.has(zn(t.intersection)) || a.push(t.intersection);
		return a;
	}
	function a(t, n, r, i) {
		if (t.length) {
			let a = { stopped: !1 };
			for (let s of t) {
				let c = vn(s.object);
				if (c || s.object.traverseAncestors((e) => {
					let t = vn(e);
					if (t) return c = t, !1;
				}), c) {
					let { raycaster: l, pointer: u, camera: d, internal: f } = c, p = new e.Vector3(u.x, u.y, 0).unproject(d), m = (e) => f.capturedMap.get(e)?.has(s.eventObject) ?? !1, h = (e) => {
						let t = {
							intersection: s,
							target: n.target
						};
						f.capturedMap.has(e) ? f.capturedMap.get(e).set(s.eventObject, t) : f.capturedMap.set(e, /* @__PURE__ */ new Map([[s.eventObject, t]])), n.target.setPointerCapture(e);
					}, g = (e) => {
						let t = f.capturedMap.get(e);
						t && Bn(f.capturedMap, s.eventObject, t, e);
					}, _ = {};
					for (let e in n) {
						let t = n[e];
						typeof t != "function" && (_[e] = t);
					}
					let v = {
						...s,
						..._,
						pointer: u,
						intersections: t,
						stopped: a.stopped,
						delta: r,
						unprojectedPoint: p,
						ray: l.ray,
						camera: d,
						stopPropagation() {
							let e = "pointerId" in n && f.capturedMap.get(n.pointerId);
							(!e || e.has(s.eventObject)) && (v.stopped = a.stopped = !0, f.hovered.size && Array.from(f.hovered.values()).find((e) => e.eventObject === s.eventObject) && o([...t.slice(0, t.indexOf(s)), s]));
						},
						target: {
							hasPointerCapture: m,
							setPointerCapture: h,
							releasePointerCapture: g
						},
						currentTarget: {
							hasPointerCapture: m,
							setPointerCapture: h,
							releasePointerCapture: g
						},
						nativeEvent: n
					};
					if (i(v), a.stopped === !0) break;
				}
			}
		}
		return t;
	}
	function o(e) {
		let { internal: n } = t.getState();
		for (let t of n.hovered.values()) if (!e.length || !e.find((e) => e.object === t.object && e.index === t.index && e.instanceId === t.instanceId)) {
			let r = t.eventObject.__r3f;
			if (n.hovered.delete(zn(t)), r != null && r.eventCount) {
				let n = r.handlers, i = {
					...t,
					intersections: e
				};
				n.onPointerOut == null || n.onPointerOut(i), n.onPointerLeave == null || n.onPointerLeave(i);
			}
		}
	}
	function s(e, t) {
		for (let n = 0; n < t.length; n++) {
			let r = t[n].__r3f;
			r == null || r.handlers.onPointerMissed == null || r.handlers.onPointerMissed(e);
		}
	}
	function c(e) {
		switch (e) {
			case "onPointerLeave":
			case "onPointerCancel": return () => o([]);
			case "onLostPointerCapture": return (e) => {
				let { internal: n } = t.getState();
				"pointerId" in e && n.capturedMap.has(e.pointerId) && requestAnimationFrame(() => {
					n.capturedMap.has(e.pointerId) && (n.capturedMap.delete(e.pointerId), o([]));
				});
			};
		}
		return function(c) {
			let { onPointerMissed: l, internal: u } = t.getState();
			u.lastEvent.current = c;
			let d = e === "onPointerMove", f = e === "onClick" || e === "onContextMenu" || e === "onDoubleClick", p = i(c, d ? r : void 0), m = f ? n(c) : 0;
			e === "onPointerDown" && (u.initialClick = [c.offsetX, c.offsetY], u.initialHits = p.map((e) => e.eventObject)), f && !p.length && m <= 2 && (s(c, u.interaction), l && l(c)), d && o(p);
			function h(t) {
				let n = t.eventObject, r = n.__r3f;
				if (!(r != null && r.eventCount)) return;
				let i = r.handlers;
				if (d) {
					if (i.onPointerOver || i.onPointerEnter || i.onPointerOut || i.onPointerLeave) {
						let e = zn(t), n = u.hovered.get(e);
						n ? n.stopped && t.stopPropagation() : (u.hovered.set(e, t), i.onPointerOver == null || i.onPointerOver(t), i.onPointerEnter == null || i.onPointerEnter(t));
					}
					i.onPointerMove == null || i.onPointerMove(t);
				} else {
					let r = i[e];
					r ? (!f || u.initialHits.includes(n)) && (s(c, u.interaction.filter((e) => !u.initialHits.includes(e))), r(t)) : f && u.initialHits.includes(n) && s(c, u.interaction.filter((e) => !u.initialHits.includes(e)));
				}
			}
			a(p, c, m, h);
		};
	}
	return { handlePointer: c };
}
var Wn = (e) => typeof e?.then == "function", Gn = (e) => Object.assign(Promise.resolve(e), {
	status: "fulfilled",
	value: e
}), Kn = (e) => {
	let t = Promise.reject(e);
	return t.catch(() => {}), Object.assign(t, {
		status: "rejected",
		reason: e
	});
}, qn = () => {
	let e, t, n = new Promise((r, i) => {
		e = (e) => {
			Object.assign(n, {
				status: "fulfilled",
				value: e
			}), r(e);
		}, t = (e) => {
			Object.assign(n, {
				status: "rejected",
				reason: e
			}), i(e);
		};
	});
	return n.status = "pending", n.catch(() => {}), {
		promise: n,
		resolve: e,
		reject: t
	};
}, Jn = (e) => !!(e != null && e.render);
function Yn(t, n) {
	let r = {
		canvas: t,
		powerPreference: "high-performance",
		antialias: !0,
		alpha: !0
	};
	return typeof n == "function" ? n(r) : Jn(n) ? n : new e.WebGLRenderer({
		...r,
		...n
	});
}
function Xn(e) {
	if ((e.hasInitialized == null ? void 0 : e.hasInitialized()) === !1) return;
	let t = Qn(() => {
		var t;
		return e.dispose ? e.dispose() : (t = e.renderLists) == null || t.dispose == null ? void 0 : t.dispose();
	});
	if (Wn(t)) return Promise.resolve(t).catch((e) => console.warn("[R3F] Error disposing renderer", e)).then(() => Qn(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss()));
	Qn(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss());
}
function Zn(e, t) {
	if (e) {
		if (t) return Xn(e);
		Qn(() => {
			var t;
			return (t = e.renderLists) == null || t.dispose == null ? void 0 : t.dispose();
		}), Qn(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss());
	}
}
function Qn(e) {
	try {
		return e();
	} catch (e) {
		console.warn("[R3F] Error while unmounting root; teardown may be incomplete:", e);
	}
}
var $n = /* @__PURE__ */ E.createContext(null), er = (t, n) => {
	let r = zt((r, i) => {
		let a = new e.Vector3(), o = new e.Vector3(), s = new e.Vector3();
		function c(e = i().camera, t = o, n = i().size) {
			let { width: r, height: c, top: l, left: u } = n, d = r / c;
			t.isVector3 ? s.copy(t) : s.set(...t);
			let f = e.getWorldPosition(a).distanceTo(s);
			if (fn(e)) return {
				width: r / e.zoom,
				height: c / e.zoom,
				top: l,
				left: u,
				factor: 1,
				distance: f,
				aspect: d
			};
			{
				let t = e.fov * Math.PI / 180, n = 2 * Math.tan(t / 2) * f, i = r / c * n;
				return {
					width: i,
					height: n,
					top: l,
					left: u,
					factor: r / i,
					distance: f,
					aspect: d
				};
			}
		}
		let l, u = (e) => r((t) => ({ performance: {
			...t.performance,
			current: e
		} })), d = new e.Vector2();
		return {
			set: r,
			get: i,
			gl: null,
			camera: null,
			raycaster: null,
			events: {
				priority: 1,
				enabled: !0,
				connected: !1
			},
			scene: null,
			xr: null,
			invalidate: (e = 1) => t(i(), e),
			advance: (e, t) => n(e, t, i()),
			legacy: !1,
			linear: !1,
			flat: !1,
			controls: null,
			clock: new e.Clock(),
			pointer: d,
			mouse: d,
			frameloop: "always",
			onPointerMissed: void 0,
			performance: {
				current: 1,
				min: .5,
				max: 1,
				debounce: 200,
				regress: () => {
					let e = i();
					l && clearTimeout(l), e.performance.current !== e.performance.min && u(e.performance.min), l = setTimeout(() => u(i().performance.max), e.performance.debounce);
				}
			},
			size: {
				width: 0,
				height: 0,
				top: 0,
				left: 0
			},
			viewport: {
				initialDpr: 0,
				dpr: 0,
				width: 0,
				height: 0,
				top: 0,
				left: 0,
				aspect: 0,
				distance: 0,
				factor: 0,
				getCurrentViewport: c
			},
			setEvents: (e) => r((t) => ({
				...t,
				events: {
					...t.events,
					...e
				}
			})),
			setSize: (e, t, n = 0, a = 0) => {
				let s = i().camera, l = {
					width: e,
					height: t,
					top: n,
					left: a
				};
				r((e) => ({
					size: l,
					viewport: {
						...e.viewport,
						...c(s, o, l)
					}
				}));
			},
			setDpr: (e) => r((t) => {
				let n = gn(e);
				return { viewport: {
					...t.viewport,
					dpr: n,
					initialDpr: t.viewport.initialDpr || n
				} };
			}),
			setFrameloop: (e = "always") => {
				let t = i().clock;
				t.stop(), t.elapsedTime = 0, e !== "never" && (t.start(), t.elapsedTime = 0), r(() => ({ frameloop: e }));
			},
			previousRoot: void 0,
			internal: {
				interaction: [],
				hovered: /* @__PURE__ */ new Map(),
				subscribers: [],
				initialClick: [0, 0],
				initialHits: [],
				capturedMap: /* @__PURE__ */ new Map(),
				lastEvent: /*#__PURE__*/ E.createRef(),
				active: !1,
				frames: 0,
				priority: 0,
				subscribe: (e, t, n) => {
					let r = i().internal;
					return r.priority += +(t > 0), r.subscribers.push({
						ref: e,
						priority: t,
						store: n
					}), r.subscribers = r.subscribers.sort((e, t) => e.priority - t.priority), () => {
						let n = i().internal;
						n != null && n.subscribers && (n.priority -= +(t > 0), n.subscribers = n.subscribers.filter((t) => t.ref !== e));
					};
				}
			}
		};
	}), i = r.getState(), a = i.size, o = i.viewport.dpr, s = i.camera;
	return r.subscribe(() => {
		let { camera: e, size: t, viewport: n, gl: i, set: c } = r.getState();
		if (t.width !== a.width || t.height !== a.height || n.dpr !== o) {
			a = t, o = n.dpr, Ln(e, t), n.dpr > 0 && i.setPixelRatio(n.dpr);
			let r = typeof HTMLCanvasElement < "u" && i.domElement instanceof HTMLCanvasElement;
			i.setSize(t.width, t.height, r);
		}
		e !== s && (s = e, c((t) => ({ viewport: {
			...t.viewport,
			...t.viewport.getCurrentViewport(e)
		} })));
	}), r.subscribe((e) => t(e)), r;
};
function tr() {
	let e = E.useContext($n);
	if (!e) throw Error("R3F: Hooks can only be used within the Canvas component!");
	return e;
}
function nr(e = (e) => e, t) {
	return tr()(e, t);
}
function rr(e, t = 0) {
	let n = tr(), r = n.getState().internal.subscribe, i = rn(e);
	return nn(() => r(i, t, n), [
		t,
		r,
		n
	]), null;
}
var ir = /* @__PURE__ */ new WeakMap(), ar = (e) => typeof e == "function" && e?.prototype?.constructor === e;
function or(e, t) {
	return function(n, ...r) {
		let i;
		return ar(n) ? (i = ir.get(n), i || (i = new n(), ir.set(n, i))) : i = n, e && e(i), Promise.all(r.map((e) => new Promise((n, r) => i.load(e, (e) => {
			Rn(e?.scene) && Object.assign(e, bn(e.scene)), n(e);
		}, t, (t) => r(/* @__PURE__ */ Error(`Could not load ${e}: ${t?.message}`))))));
	};
}
function sr(e, t, n, r) {
	let i = Array.isArray(t) ? t : [t], a = Ut(or(n, r), [e, ...i], { equal: yn.equ });
	return Array.isArray(t) ? a : a[0];
}
sr.preload = function(e, t, n) {
	let r = Array.isArray(t) ? t : [t];
	return Wt(or(n), [e, ...r]);
}, sr.clear = function(e, t) {
	return Gt([e, ...Array.isArray(t) ? t : [t]]);
};
var cr = 1, lr = 8, ur = 32, dr = 2, fr = 268435456, pr = { objects: "shallow" };
function mr(e, t) {
	if (!t && typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement && e.parentElement) {
		let { width: t, height: n, top: r, left: i } = e.parentElement.getBoundingClientRect();
		return {
			width: t,
			height: n,
			top: r,
			left: i
		};
	}
	return !t && typeof OffscreenCanvas < "u" && e instanceof OffscreenCanvas ? {
		width: e.width,
		height: e.height,
		top: 0,
		left: 0
	} : {
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		...t
	};
}
function hr({ store: t, configuration: n }, r, i) {
	let { gl: a, scene: o, camera: s, shadows: c = !1, linear: l = !1, flat: u = !1, legacy: d = !1, frameloop: f = "always", dpr: p = [1, 2], performance: m, onPointerMissed: h } = i, g = mr(r, i.size), _ = {
		...i,
		shadows: c,
		linear: l,
		flat: u,
		legacy: d,
		frameloop: f,
		size: g
	}, v = t.getState(), y = v.gl, b = n.previous, ee = (e) => !b || !yn.equ(_[e], b[e], pr);
	n.previous = void 0;
	let te = v.raycaster;
	if (te || v.set({ raycaster: te = new e.Raycaster() }), ee("raycaster")) {
		let { params: e, ...t } = i.raycaster ?? {};
		Fn(te, {
			...t,
			params: {
				...te.params,
				...e
			}
		});
	}
	if (!v.camera || v.camera === n.camera && ee("camera")) {
		n.camera = s;
		let t = s?.isCamera, r = t ? s : i.orthographic ? new e.OrthographicCamera(0, 0, 0, 0, .1, 1e3) : new e.PerspectiveCamera(75, 0, .1, 1e3);
		t || (r.position.z = 5, s && (Fn(r, s), r.manual || ("aspect" in s || "left" in s || "right" in s || "bottom" in s || "top" in s) && (r.manual = !0, r.updateProjectionMatrix())), !v.camera && !(s != null && s.rotation) && r.lookAt(0, 0, 0)), v.set({ camera: r }), te.camera = r;
	}
	if (!v.scene) {
		let n;
		o != null && o.isScene ? (n = o, wn(n, t, "", {})) : (n = new e.Scene(), wn(n, t, "", {}), o && Fn(n, o)), v.set({ scene: n });
	}
	if (i.events && !v.events.handlers && v.set({ events: i.events(t) }), ee("size") && v.setSize(g.width, g.height, g.top, g.left), v.viewport.dpr !== gn(p) && v.setDpr(p), ee("frameloop") && v.setFrameloop(f), ee("onPointerMissed") && v.set({ onPointerMissed: h }), m && ee("performance") && v.set((e) => ({ performance: {
		...e.performance,
		...m
	} })), !v.xr) {
		let e = (e, n) => {
			let r = t.getState();
			r.frameloop !== "never" && bi(e, !0, r, n);
		}, n = () => {
			let n = t.getState();
			n.gl.xr.enabled = n.gl.xr.isPresenting, n.gl.xr.setAnimationLoop(n.gl.xr.isPresenting ? e : null), n.gl.xr.isPresenting || yi(n);
		}, r = {
			connect() {
				let e = t.getState().gl;
				e.xr.addEventListener("sessionstart", n), e.xr.addEventListener("sessionend", n);
			},
			disconnect() {
				let e = t.getState().gl;
				e.xr.removeEventListener("sessionstart", n), e.xr.removeEventListener("sessionend", n);
			}
		};
		typeof y.xr?.addEventListener == "function" && r.connect(), v.set({ xr: r });
	}
	if (y.shadowMap && ee("shadows")) {
		let t = y.shadowMap.enabled, n = y.shadowMap.type;
		if (y.shadowMap.enabled = !!c, yn.boo(c)) y.shadowMap.type = e.PCFSoftShadowMap;
		else if (yn.str(c)) {
			let t = {
				basic: e.BasicShadowMap,
				percentage: e.PCFShadowMap,
				soft: e.PCFSoftShadowMap,
				variance: e.VSMShadowMap
			};
			y.shadowMap.type = t[c] ?? e.PCFSoftShadowMap;
		} else yn.obj(c) && Object.assign(y.shadowMap, c);
		(t !== y.shadowMap.enabled || n !== y.shadowMap.type) && (y.shadowMap.needsUpdate = !0);
	}
	let ne = a && !yn.fun(a) && !Jn(a) ? a : void 0;
	ee("legacy") && (e.ColorManagement.enabled = !d, v.set({ legacy: d })), ee("linear") && (ne?.outputColorSpace === void 0 && (y.outputColorSpace = l ? e.LinearSRGBColorSpace : e.SRGBColorSpace), v.set({ linear: l })), ee("flat") && (ne?.toneMapping === void 0 && (y.toneMapping = u ? e.NoToneMapping : e.ACESFilmicToneMapping), v.set({ flat: u })), ne && ee("gl") && Fn(y, ne), n.previous = _;
}
function gr(e) {
	let t = () => e.store.getState().gl?.xr, n = () => {
		var r, i, a;
		let o = e.store.getState();
		if ((r = t()) != null && r.isPresenting || (i = t()) != null && i.getSession != null && i.getSession()) {
			t().addEventListener("sessionend", n);
			return;
		}
		(a = t()) == null || a.removeEventListener == null || a.removeEventListener("sessionend", n);
		let s = e.configuration.previous;
		if (!s) return;
		let c = s.dpr ?? [1, 2];
		o.viewport.dpr !== gn(c) && o.setDpr(c);
	}, r = _n(n);
	return () => {
		var e;
		r(), (e = t()) == null || e.removeEventListener == null || e.removeEventListener("sessionend", n);
	};
}
var _r = {
	name: "@react-three/fiber",
	version: "9.8.2",
	description: "A React renderer for Threejs",
	keywords: [
		"react",
		"renderer",
		"fiber",
		"three",
		"threejs"
	],
	author: "Paul Henschel (https://github.com/drcmda)",
	license: "MIT",
	maintainers: [
		"Josh Ellis (https://github.com/joshuaellis)",
		"Cody Bennett (https://github.com/codyjasonbennett)",
		"Kris Baumgarter (https://github.com/krispya)"
	],
	bugs: { url: "https://github.com/pmndrs/react-three-fiber/issues" },
	homepage: "https://github.com/pmndrs/react-three-fiber#readme",
	repository: {
		type: "git",
		url: "git+https://github.com/pmndrs/react-three-fiber.git"
	},
	collective: {
		type: "opencollective",
		url: "https://opencollective.com/react-three-fiber"
	},
	main: "dist/react-three-fiber.cjs.js",
	module: "dist/react-three-fiber.esm.js",
	types: "dist/react-three-fiber.cjs.d.ts",
	"react-native": "native/dist/react-three-fiber-native.cjs.js",
	files: [
		"dist",
		"native",
		"react-reconciler",
		"CHANGELOG.md"
	],
	sideEffects: !1,
	preconstruct: { entrypoints: ["index.tsx", "native.tsx"] },
	scripts: { prebuild: "cp ../../readme.md readme.md" },
	devDependencies: {
		"@types/react-reconciler": "^0.33.0",
		"react-reconciler": "^0.34.0"
	},
	dependencies: {
		"@babel/runtime": "^7.17.8",
		"@types/webxr": "*",
		"base64-js": "^1.5.1",
		buffer: "^6.0.3",
		"its-fine": "^2.1.1",
		"react-use-measure": "^2.1.7",
		scheduler: "^0.28.0",
		"suspend-react": "^0.1.3",
		"use-sync-external-store": "^1.4.0",
		zustand: "^5.0.3"
	},
	peerDependencies: {
		expo: ">=43.0",
		"expo-asset": ">=8.4",
		"expo-file-system": ">=11.0",
		"expo-gl": ">=11.0",
		react: ">=19 <19.4",
		"react-dom": ">=19 <19.4",
		"react-native": ">=0.78",
		three: ">=0.156"
	},
	peerDependenciesMeta: {
		"react-dom": { optional: !0 },
		"react-native": { optional: !0 },
		expo: { optional: !0 },
		"expo-asset": { optional: !0 },
		"expo-file-system": { optional: !0 },
		"expo-gl": { optional: !0 }
	}
};
function vr(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var yr = { exports: {} }, br = { exports: {} };
br.exports;
var xr;
function Sr() {
	return xr || (xr = 1, function(e) {
		e.exports = function(e) {
			function t(e, t, n, r) {
				return new lo(e, t, n, r);
			}
			function n() {}
			function r(e) {
				var t = "https://react.dev/errors/" + e;
				if (1 < arguments.length) {
					t += "?args[]=" + encodeURIComponent(arguments[1]);
					for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
				}
				return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
			}
			function i(e) {
				for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
				for (; t.return;) t = t.return;
				return t.tag === 3 ? e : null;
			}
			function a(e) {
				if (i(e) !== e) throw Error(r(188));
			}
			function o(e) {
				var t = e.alternate;
				if (!t) {
					if (t = i(e), t === null) throw Error(r(188));
					return t === e ? e : null;
				}
				for (var n = e, o = t;;) {
					var s = n.return;
					if (s === null) break;
					var c = s.alternate;
					if (c === null) {
						if (o = s.return, o !== null) {
							n = o;
							continue;
						}
						break;
					}
					if (s.child === c.child) {
						for (c = s.child; c;) {
							if (c === n) return a(s), e;
							if (c === o) return a(s), t;
							c = c.sibling;
						}
						throw Error(r(188));
					}
					if (n.return !== o.return) n = s, o = c;
					else {
						for (var l = !1, u = s.child; u;) {
							if (u === n) {
								l = !0, n = s, o = c;
								break;
							}
							if (u === o) {
								l = !0, o = s, n = c;
								break;
							}
							u = u.sibling;
						}
						if (!l) {
							for (u = c.child; u;) {
								if (u === n) {
									l = !0, n = c, o = s;
									break;
								}
								if (u === o) {
									l = !0, o = c, n = s;
									break;
								}
								u = u.sibling;
							}
							if (!l) throw Error(r(189));
						}
					}
					if (n.alternate !== o) throw Error(r(190));
				}
				if (n.tag !== 3) throw Error(r(188));
				return n.stateNode.current === n ? e : t;
			}
			function s(e) {
				var t = e.tag;
				if (t === 5 || t === 26 || t === 27 || t === 6) return e;
				for (e = e.child; e !== null;) {
					if (t = s(e), t !== null) return t;
					e = e.sibling;
				}
				return null;
			}
			function c(e) {
				var t = e.tag;
				if (t === 5 || t === 26 || t === 27 || t === 6) return e;
				for (e = e.child; e !== null;) {
					if (e.tag !== 4 && (t = c(e), t !== null)) return t;
					e = e.sibling;
				}
				return null;
			}
			function l(e) {
				return typeof e != "object" || !e ? null : (e = Ko && e[Ko] || e["@@iterator"], typeof e == "function" ? e : null);
			}
			function u(e) {
				if (e == null) return null;
				if (typeof e == "function") return e.$$typeof === Jo ? null : e.displayName || e.name || null;
				if (typeof e == "string") return e;
				switch (e) {
					case Mo: return "Fragment";
					case Po: return "Profiler";
					case No: return "StrictMode";
					case Ro: return "Suspense";
					case zo: return "SuspenseList";
					case Ho: return "Activity";
					case Go: return "ViewTransition";
				}
				if (typeof e == "object") switch (e.$$typeof) {
					case jo: return "Portal";
					case Io: return e.displayName || "Context";
					case Fo: return (e._context.displayName || "Context") + ".Consumer";
					case Lo:
						var t = e.render;
						return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
					case Bo: return t = e.displayName || null, t === null ? u(e.type) || "Memo" : t;
					case Vo:
						t = e._payload, e = e._init;
						try {
							return u(e(t));
						} catch {}
				}
				return null;
			}
			function d(e) {
				return { current: e };
			}
			function f(e) {
				0 > Nl || (e.current = Ml[Nl], Ml[Nl] = null, Nl--);
			}
			function p(e, t) {
				Nl++, Ml[Nl] = e.current, e.current = t;
			}
			function m(e) {
				return e >>>= 0, e === 0 ? 32 : 31 - (Il(e) / Ll | 0) | 0;
			}
			function h(e) {
				var t = e & 42;
				if (t !== 0) return t;
				switch (e & -e) {
					case 1: return 1;
					case 2: return 2;
					case 4: return 4;
					case 8: return 8;
					case 16: return 16;
					case 32: return 32;
					case 64: return 64;
					case 128: return 128;
					case 256:
					case 512:
					case 1024:
					case 2048:
					case 4096:
					case 8192:
					case 16384:
					case 32768:
					case 65536:
					case 131072: return e & -e;
					case 262144:
					case 524288:
					case 1048576:
					case 2097152: return e & 3932160;
					case 4194304:
					case 8388608:
					case 16777216:
					case 33554432: return e & 62914560;
					case 67108864: return 67108864;
					case 0x8000000: return 0x8000000;
					case 268435456: return 268435456;
					case 536870912: return 536870912;
					case 0x40000000: return 0;
					default: return e;
				}
			}
			function g(e, t, n) {
				var r = e.pendingLanes;
				if (r === 0) return 0;
				var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
				e = e.warmLanes;
				var s = r & 0x7ffffff;
				return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = h(n))) : i = h(o) : i = h(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = h(n))) : i = h(o)) : i = h(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
			}
			function _(e, t) {
				return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
			}
			function v(e, t) {
				t & 8 && (t |= t & 32);
				var n = e.entangledLanes;
				if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
					var r = 31 - Fl(n), i = 1 << r;
					t |= e[r], n &= ~i;
				}
				return t;
			}
			function y(e, t) {
				switch (e) {
					case 1:
					case 2:
					case 4:
					case 8:
					case 64: return t + 250;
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
					case 2097152: return t + 5e3;
					default: return -1;
				}
			}
			function b() {
				var e = Bl;
				return Bl <<= 1, !(Bl & 62914560) && (Bl = 4194304), e;
			}
			function ee(e) {
				for (var t = [], n = 0; 31 > n; n++) t.push(e);
				return t;
			}
			function te(e, t) {
				e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
			}
			function ne(e, t, n, r, i, a) {
				var o = e.pendingLanes;
				e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
				var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
				for (n = o & ~n; 0 < n;) {
					var u = 31 - Fl(n), d = 1 << u;
					s[u] = 0, c[u] = -1;
					var f = l[u];
					if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
						var p = f[u];
						p !== null && (p.lane &= -536870913);
					}
					n &= ~d;
				}
				r !== 0 && x(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
			}
			function x(e, t, n) {
				e.pendingLanes |= t, e.suspendedLanes &= ~t;
				var r = 31 - Fl(t);
				e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
			}
			function S(e, t) {
				var n = e.entangledLanes |= t;
				for (e = e.entanglements; n;) {
					var r = 31 - Fl(n), i = 1 << r;
					i & t | e[r] & t && (e[r] |= t), n &= ~i;
				}
			}
			function re(e, t) {
				var n = t & -t;
				return n = n & 42 ? 1 : ie(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
			}
			function ie(e) {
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
						e = 0x8000000;
						break;
					default: e = 0;
				}
				return e;
			}
			function ae(e) {
				return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
			}
			function oe(e) {
				if (typeof Xl == "function" && Zl(e), $l && typeof $l.setStrictMode == "function") try {
					$l.setStrictMode(Ql, e);
				} catch {}
			}
			function se(e, t) {
				if (e.name != null && e.name !== "auto") return e.name;
				if (t.autoName !== null) return t.autoName;
				e = _f.identifierPrefix;
				var n = eu++;
				return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
			}
			function ce(e) {
				if (e == null || typeof e == "string") return e;
				var t = null, n = Tf;
				if (n !== null) for (var r = 0; r < n.length; r++) {
					var i = e[n[r]];
					if (i != null) {
						if (i === "none") return "none";
						t = t == null ? i : t + (" " + i);
					}
				}
				return t ?? e.default;
			}
			function le(e, t) {
				return e = ce(e), t = ce(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
			}
			function ue(e, t) {
				return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
			}
			function de(e) {
				if (iu === void 0) try {
					throw Error();
				} catch (e) {
					var t = e.stack.trim().match(/\n( *(at )?)/);
					iu = t && t[1] || "", au = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
				}
				return "\n" + iu + e + au;
			}
			function fe(e, t) {
				if (!e || ou) return "";
				ou = !0;
				var n = Error.prepareStackTrace;
				Error.prepareStackTrace = void 0;
				try {
					var r = { DetermineComponentFrameRoot: function() {
						try {
							if (t) {
								var n = function() {
									throw Error();
								};
								if (Object.defineProperty(n.prototype, "props", { set: function() {
									throw Error();
								} }), typeof Reflect == "object" && Reflect.construct) {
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
									n = !1;
									try {
										var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
										Object.defineProperty(e.prototype, "props", {
											configurable: !0,
											set: function() {
												throw Error();
											}
										}), n = !0, new e();
									} finally {
										n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
									}
								}
							} else {
								try {
									throw Error();
								} catch (e) {
									r = e;
								}
								(n = e()) && typeof n.catch == "function" && n.catch(function() {});
							}
						} catch (e) {
							if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
						}
						return [null, null];
					} };
					r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
					var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
					i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
					var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
					if (o && s) {
						var c = o.split("\n"), l = s.split("\n");
						for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
						for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
						if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
						for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
							if (r !== 1 || i !== 1) do
								if (r--, i--, 0 > i || c[r] !== l[i]) {
									var u = "\n" + c[r].replace(" at new ", " at ");
									return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
								}
							while (1 <= r && 0 <= i);
							break;
						}
					}
				} finally {
					ou = !1, Error.prepareStackTrace = n;
				}
				return (n = e ? e.displayName || e.name : "") ? de(n) : "";
			}
			function pe(e, t) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5: return de(e.type);
					case 16: return de("Lazy");
					case 13: return e.child !== t && t !== null ? de("Suspense Fallback") : de("Suspense");
					case 19: return de("SuspenseList");
					case 0:
					case 15: return fe(e.type, !1);
					case 11: return fe(e.type.render, !1);
					case 1: return fe(e.type, !0);
					case 31: return de("Activity");
					case 30: return de("ViewTransition");
					default: return "";
				}
			}
			function me(e) {
				try {
					var t = "", n = null;
					do
						t += pe(e, n), n = e, e = e.return;
					while (e);
					return t;
				} catch (e) {
					return "\nError generating stack: " + e.message + "\n" + e.stack;
				}
			}
			function he(e, t) {
				if (typeof e == "object" && e) {
					var n = su.get(e);
					return n === void 0 ? (t = {
						value: e,
						source: t,
						stack: me(t)
					}, su.set(e, t), t) : n;
				}
				return {
					value: e,
					source: t,
					stack: me(t)
				};
			}
			function ge(e, t) {
				cu[lu++] = uu, cu[lu++] = B, B = e, uu = t;
			}
			function _e(e, t, n) {
				du[fu++] = mu, du[fu++] = hu, du[fu++] = pu, pu = e;
				var r = mu;
				e = hu;
				var i = 32 - Fl(r) - 1;
				r &= ~(1 << i), n += 1;
				var a = 32 - Fl(t) + i;
				if (30 < a) {
					var o = i - i % 5;
					a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, mu = 1 << 32 - Fl(t) + i | n << i | r, hu = a + e;
				} else mu = 1 << a | n << i | r, hu = e;
			}
			function ve(e) {
				e.return !== null && (ge(e, 1), _e(e, 1, 0));
			}
			function ye(e) {
				for (; e === B;) B = cu[--lu], cu[lu] = null, uu = cu[--lu], cu[lu] = null;
				for (; e === pu;) pu = du[--fu], du[fu] = null, hu = du[--fu], du[fu] = null, mu = du[--fu], du[fu] = null;
			}
			function be(e, t) {
				du[fu++] = mu, du[fu++] = hu, du[fu++] = pu, mu = t.id, hu = t.overflow, pu = e;
			}
			function xe(e, t) {
				p(vu, t), p(_u, e), p(gu, null), e = es(t), f(gu), p(gu, e);
			}
			function Se() {
				f(gu), f(_u), f(vu);
			}
			function Ce(e) {
				var t = e.memoizedState;
				t !== null && (t = t.memoizedState, fs ? Ms._currentValue = t : Ms._currentValue2 = t, p(yu, e)), t = gu.current;
				var n = ts(t, e.type);
				t !== n && (p(_u, e), p(gu, n));
			}
			function we(e) {
				_u.current === e && (f(gu), f(_u)), yu.current === e && (f(yu), fs ? Ms._currentValue = js : Ms._currentValue2 = js);
			}
			function C(e) {
				throw ke(he(Error(r(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), wu;
			}
			function w(e, t) {
				if (!hs) throw Error(r(175));
				qc(e.stateNode, e.type, e.memoizedProps, t, e) || C(e, !0);
			}
			function Te(e) {
				for (bu = e.return; bu;) switch (bu.tag) {
					case 5:
					case 31:
					case 13:
						Cu = !1;
						return;
					case 27:
					case 3:
						Cu = !0;
						return;
					default: bu = bu.return;
				}
			}
			function Ee(e) {
				if (!hs || e !== bu) return !1;
				if (!V) return Te(e), V = !0, !1;
				var t = e.tag;
				if (El ? t !== 3 && t !== 27 && (t !== 5 || ll(e.type) && !ss(e.type, e.memoizedProps)) && xu && C(e) : t !== 3 && (t !== 5 || ll(e.type) && !ss(e.type, e.memoizedProps)) && xu && C(e), Te(e), t === 13) {
					if (!hs) throw Error(r(316));
					if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(317));
					xu = Qc(e);
				} else if (t === 31) {
					if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(317));
					xu = Zc(e);
				} else xu = El && t === 27 ? Lc(e.type, xu) : bu ? Ic(e.stateNode) : null;
				return !0;
			}
			function De() {
				hs && (xu = bu = null, V = !1);
			}
			function Oe() {
				var e = Su;
				return e !== null && (lf === null ? lf = e : lf.push.apply(lf, e), Su = null), e;
			}
			function ke(e) {
				Su === null ? Su = [e] : Su.push(e);
			}
			function T(e, t, n) {
				fs ? (p(Tu, t._currentValue), t._currentValue = n) : (p(Tu, t._currentValue2), t._currentValue2 = n);
			}
			function Ae(e) {
				var t = Tu.current;
				fs ? e._currentValue = t : e._currentValue2 = t, f(Tu);
			}
			function je(e, t, n) {
				for (; e !== null;) {
					var r = e.alternate;
					if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
					e = e.return;
				}
			}
			function Me(e, t, n, i) {
				var a = e.child;
				for (a !== null && (a.return = e); a !== null;) {
					var o = a.dependencies;
					if (o !== null) {
						var s = a.child;
						o = o.firstContext;
						e: for (; o !== null;) {
							var c = o;
							o = a;
							for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
								o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), je(o.return, n, e), i || (s = null);
								break e;
							}
							o = c.next;
						}
					} else if (a.tag === 18) {
						if (s = a.return, s === null) throw Error(r(341));
						s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), je(s, n, e), s = null;
					} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), je(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
					if (s !== null) s.return = a;
					else for (s = a; s !== null;) {
						if (s === e) {
							s = null;
							break;
						}
						if (a = s.sibling, a !== null) {
							a.return = s.return, s = a;
							break;
						}
						s = s.return;
					}
					a = s;
				}
			}
			function Ne(e, t, n, i) {
				e = null;
				for (var a = t, o = !1; a !== null;) {
					if (!o) {
						if (a.flags & 524288) o = !0;
						else if (a.flags & 262144) break;
					}
					if (a.tag === 10) {
						var s = a.alternate;
						if (s === null) throw Error(r(387));
						if (s = s.memoizedProps, s !== null) {
							var c = a.type;
							tu(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
						}
					} else if (a === yu.current) {
						if (s = a.alternate, s === null) throw Error(r(387));
						s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Ms] : e.push(Ms));
					}
					a = a.return;
				}
				return e !== null && Me(t, e, n, i), t.flags |= 262144, e !== null;
			}
			function Pe(e) {
				for (e = e.firstContext; e !== null;) {
					var t = e.context;
					if (!tu(fs ? t._currentValue : t._currentValue2, e.memoizedValue)) return !0;
					e = e.next;
				}
				return !1;
			}
			function Fe(e) {
				Eu = e, Du = null, e = e.dependencies, e !== null && (e.firstContext = null);
			}
			function Ie(e) {
				return Re(Eu, e);
			}
			function Le(e, t) {
				return Eu === null && Fe(e), Re(e, t);
			}
			function Re(e, t) {
				var n = fs ? t._currentValue : t._currentValue2;
				if (t = {
					context: t,
					memoizedValue: n,
					next: null
				}, Du === null) {
					if (e === null) throw Error(r(308));
					Du = t, e.dependencies = {
						lanes: 0,
						firstContext: t
					}, e.flags |= 524288;
				} else Du = Du.next = t;
				return n;
			}
			function ze() {
				return {
					controller: new Ou(),
					data: /* @__PURE__ */ new Map(),
					refCount: 0
				};
			}
			function Be(e) {
				e.refCount--, e.refCount === 0 && ku(Au, function() {
					e.controller.abort();
				});
			}
			function Ve(e, t) {
				if (e.pendingLanes & 4194048) {
					var n = e.transitionTypes;
					for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
						var r = t[e];
						n.indexOf(r) === -1 && n.push(r);
					}
				}
			}
			function He(e) {
				var t = e.transitionTypes;
				return e.transitionTypes = null, t;
			}
			function Ue() {}
			function We(e) {
				e !== Pu && e.next === null && (Pu === null ? Nu = Pu = e : Pu = Pu.next = e), Iu = !0, Fu || (Fu = !0, Ze());
			}
			function Ge(e, t) {
				if (!Lu && Iu) {
					Lu = !0;
					do
						for (var n = !1, r = Nu; r !== null;) {
							if (!t) {
								if (e !== 0) {
									var i = r.pendingLanes;
									if (i === 0) var a = 0;
									else {
										var o = r.suspendedLanes, s = r.pingedLanes;
										a = (1 << 31 - Fl(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
									}
									a !== 0 && (n = !0, Xe(r, a));
								} else a = Q, a = g(r, r === Jd ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== ds), !(a & 3) || _(r, a) || (n = !0, Xe(r, a));
							}
							r = r.next;
						}
					while (n);
					Lu = !1;
				}
			}
			function Ke() {
				qe();
			}
			function qe() {
				Iu = Fu = !1;
				var e = 0;
				Ru !== 0 && xs() && (e = Ru);
				for (var t = Gl(), n = null, r = Nu; r !== null;) {
					var i = r.next, a = Je(r, t);
					a === 0 ? (r.next = null, n === null ? Nu = i : n.next = i, i === null && (Pu = n)) : (n = r, (e !== 0 || a & 3) && (Iu = !0)), r = i;
				}
				gf !== 0 && gf !== 5 || Ge(e, !1), Ru !== 0 && (Ru = 0);
			}
			function Je(e, t) {
				for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
					var o = 31 - Fl(a), s = 1 << o, c = i[o];
					c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = y(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
				}
				if (t = Jd, n = Q, n = g(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== ds), r = e.callbackNode, n === 0 || e === t && (Yd === 2 || Yd === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Hl(r), e.callbackNode = null, e.callbackPriority = 0;
				if (!(n & 3) || _(e, n)) {
					if (t = n & -n, t === e.callbackPriority) return t;
					switch (r !== null && Hl(r), ae(n)) {
						case 2:
						case 8:
							n = ql;
							break;
						case 32:
							n = Jl;
							break;
						case 268435456:
							n = Yl;
							break;
						default: n = Jl;
					}
					return r = Ye.bind(null, e), n = Vl(n, r), e.callbackPriority = t, e.callbackNode = n, t;
				}
				return r !== null && r !== null && Hl(r), e.callbackPriority = 2, e.callbackNode = null, 2;
			}
			function Ye(e, t) {
				if (gf !== 0 && gf !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
				var n = e.callbackNode;
				if (eo() && e.callbackNode !== n) return null;
				var r = Q;
				return r = g(e, e === Jd ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== ds), r === 0 ? null : (Ea(e, r, t), Je(e, Gl()), e.callbackNode != null && e.callbackNode === n ? Ye.bind(null, e) : null);
			}
			function Xe(e, t) {
				if (eo()) return null;
				Ea(e, t, !0);
			}
			function Ze() {
				Ps ? Fs(function() {
					X & 6 ? Vl(Kl, Ke) : qe();
				}) : Vl(Kl, Ke);
			}
			function Qe() {
				if (Ru === 0) {
					var e = Vu;
					e === 0 && (e = Rl, Rl <<= 1, !(Rl & 261888) && (Rl = 256)), Ru = e;
				}
				return Ru;
			}
			function $e(e, t) {
				if (zu === null) {
					var n = zu = [];
					Bu = 0, Vu = Qe(), Hu = {
						status: "pending",
						value: void 0,
						then: function(e) {
							n.push(e);
						}
					};
				}
				return Bu++, t.then(et, et), t;
			}
			function et() {
				if (--Bu === 0 && (Mu = null, zu !== null)) {
					Hu !== null && (Hu.status = "fulfilled");
					var e = zu;
					zu = null, Vu = 0, Hu = null;
					for (var t = 0; t < e.length; t++) (0, e[t])();
				}
			}
			function tt(e, t) {
				var n = [], r = {
					status: "pending",
					value: null,
					reason: null,
					then: function(e) {
						n.push(e);
					}
				};
				return e.then(function() {
					r.status = "fulfilled", r.value = t;
					for (var e = 0; e < n.length; e++) (0, n[e])(t);
				}, function(e) {
					for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
				}), r;
			}
			function nt() {
				var e = Wu.current;
				return e === null ? Jd.pooledCache : e;
			}
			function rt(e, t) {
				t === null ? p(Wu, Wu.current) : p(Wu, t.pool);
			}
			function it() {
				var e = nt();
				return e === null ? null : {
					parent: fs ? ju._currentValue : ju._currentValue2,
					pool: e
				};
			}
			function at(e, t) {
				if (tu(e, t)) return !0;
				if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
				var n = Object.keys(e), r = Object.keys(t);
				if (n.length !== r.length) return !1;
				for (r = 0; r < n.length; r++) {
					var i = n[r];
					if (!ru.call(t, i) || !tu(e[i], t[i])) return !1;
				}
				return !0;
			}
			function ot(e) {
				return e = e.status, e === "fulfilled" || e === "rejected";
			}
			function st(e, t, n) {
				switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Ue, Ue), t = n), t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, ut(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
					default:
						if (typeof t.status == "string") t.then(Ue, Ue);
						else {
							if (e = Jd, e !== null && 100 < e.shellSuspendCounter) throw Error(r(482));
							e = t, e.status = "pending", e.then(function(e) {
								if (t.status === "pending") {
									var n = t;
									n.status = "fulfilled", n.value = e;
								}
							}, function(e) {
								if (t.status === "pending") {
									var n = t;
									n.status = "rejected", n.reason = e;
								}
							});
						}
						switch (t.status) {
							case "fulfilled": return t.value;
							case "rejected": throw e = t.reason, ut(e), e;
						}
						throw Yu = t, Gu;
				}
			}
			function ct(e) {
				try {
					return (0, e._init)(e._payload);
				} catch (e) {
					throw typeof e == "object" && e && typeof e.then == "function" ? (Yu = e, Gu) : e;
				}
			}
			function lt() {
				if (Yu === null) throw Error(r(459));
				var e = Yu;
				return Yu = null, e;
			}
			function ut(e) {
				if (e === Gu || e === qu) throw Error(r(483));
			}
			function dt(e) {
				var t = Zu;
				return Zu += 1, Xu === null && (Xu = []), st(Xu, e, t);
			}
			function ft(e, t) {
				t = t.props.ref, e.ref = t === void 0 ? null : t;
			}
			function pt(e, t) {
				throw t.$$typeof === ko ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(r(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
			}
			function mt(e) {
				function n(t, n) {
					if (e) {
						var r = t.deletions;
						r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
					}
				}
				function i(t, r) {
					if (!e) return null;
					for (; r !== null;) n(t, r), r = r.sibling;
					return null;
				}
				function a(e) {
					for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
					return t;
				}
				function o(e, t) {
					return e = fo(e, t), e.index = 0, e.sibling = null, e;
				}
				function s(t, n, r) {
					return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
				}
				function c(t) {
					return e && t.alternate === null && (t.flags |= 0x8000002), t;
				}
				function u(e, t, n, r) {
					return t === null || t.tag !== 6 ? (t = go(n, e.mode, r), t.return = e, t) : (t = o(t, n), t.return = e, t);
				}
				function d(e, t, n, r) {
					var i = n.type;
					return i === Mo ? (e = p(e, t, n.props.children, r, n.key), ft(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === Vo && ct(i) === t.type) ? (t = o(t, n.props), ft(t, n), t.return = e, t) : (t = mo(n.type, n.key, n.props, null, e.mode, r), ft(t, n), t.return = e, t);
				}
				function f(e, t, n, r) {
					return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = vo(n, e.mode, r), t.return = e, t) : (t = o(t, n.children || []), t.return = e, t);
				}
				function p(e, t, n, r, i) {
					return t === null || t.tag !== 7 ? (t = ho(n, e.mode, r, i), t.return = e, t) : (t = o(t, n), t.return = e, t);
				}
				function m(e, t, n) {
					if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = go("" + t, e.mode, n), t.return = e, t;
					if (typeof t == "object" && t) {
						switch (t.$$typeof) {
							case Ao: return n = mo(t.type, t.key, t.props, null, e.mode, n), ft(n, t), n.return = e, n;
							case jo: return t = vo(t, e.mode, n), t.return = e, t;
							case Vo: return t = ct(t), m(e, t, n);
						}
						if (Yo(t) || l(t)) return t = ho(t, e.mode, n, null), t.return = e, t;
						if (typeof t.then == "function") return m(e, dt(t), n);
						if (t.$$typeof === Io) return m(e, Le(e, t), n);
						pt(e, t);
					}
					return null;
				}
				function h(e, t, n, r) {
					var i = t === null ? null : t.key;
					if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? u(e, t, "" + n, r) : null;
					if (typeof n == "object" && n) {
						switch (n.$$typeof) {
							case Ao: return n.key === i ? d(e, t, n, r) : null;
							case jo: return n.key === i ? f(e, t, n, r) : null;
							case Vo: return n = ct(n), h(e, t, n, r);
						}
						if (Yo(n) || l(n)) return i === null ? p(e, t, n, r, null) : null;
						if (typeof n.then == "function") return h(e, t, dt(n), r);
						if (n.$$typeof === Io) return h(e, t, Le(e, n), r);
						pt(e, n);
					}
					return null;
				}
				function g(e, t, n, r, i) {
					if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, u(t, e, "" + r, i);
					if (typeof r == "object" && r) {
						switch (r.$$typeof) {
							case Ao: return e = e.get(r.key === null ? n : r.key) || null, d(t, e, r, i);
							case jo: return e = e.get(r.key === null ? n : r.key) || null, f(t, e, r, i);
							case Vo: return r = ct(r), g(e, t, n, r, i);
						}
						if (Yo(r) || l(r)) return e = e.get(n) || null, p(t, e, r, i, null);
						if (typeof r.then == "function") return g(e, t, n, dt(r), i);
						if (r.$$typeof === Io) return g(e, t, n, Le(t, r), i);
						pt(t, r);
					}
					return null;
				}
				function _(t, r, o, c) {
					for (var l = null, u = null, d = r, f = r = 0, p = null; d !== null && f < o.length; f++) {
						d.index > f ? (p = d, d = null) : p = d.sibling;
						var _ = h(t, d, o[f], c);
						if (_ === null) {
							d === null && (d = p);
							break;
						}
						e && d && _.alternate === null && n(t, d), r = s(_, r, f), u === null ? l = _ : u.sibling = _, u = _, d = p;
					}
					if (f === o.length) return i(t, d), V && ge(t, f), l;
					if (d === null) {
						for (; f < o.length; f++) d = m(t, o[f], c), d !== null && (r = s(d, r, f), u === null ? l = d : u.sibling = d, u = d);
						return V && ge(t, f), l;
					}
					for (d = a(d); f < o.length; f++) p = g(d, t, f, o[f], c), p !== null && (e && (_ = p.alternate, _ !== null && d.delete(_.key === null ? f : _.key)), r = s(p, r, f), u === null ? l = p : u.sibling = p, u = p);
					return e && d.forEach(function(e) {
						return n(t, e);
					}), V && ge(t, f), l;
				}
				function v(t, o, c, l) {
					if (c == null) throw Error(r(151));
					for (var u = null, d = null, f = o, p = o = 0, _ = null, v = c.next(); f !== null && !v.done; p++, v = c.next()) {
						f.index > p ? (_ = f, f = null) : _ = f.sibling;
						var y = h(t, f, v.value, l);
						if (y === null) {
							f === null && (f = _);
							break;
						}
						e && f && y.alternate === null && n(t, f), o = s(y, o, p), d === null ? u = y : d.sibling = y, d = y, f = _;
					}
					if (v.done) return i(t, f), V && ge(t, p), u;
					if (f === null) {
						for (; !v.done; p++, v = c.next()) v = m(t, v.value, l), v !== null && (o = s(v, o, p), d === null ? u = v : d.sibling = v, d = v);
						return V && ge(t, p), u;
					}
					for (f = a(f); !v.done; p++, v = c.next()) v = g(f, t, p, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && f.delete(_.key === null ? p : _.key)), o = s(v, o, p), d === null ? u = v : d.sibling = v, d = v);
					return e && f.forEach(function(e) {
						return n(t, e);
					}), V && ge(t, p), u;
				}
				function y(e, t, a, s) {
					if (typeof a == "object" && a && a.type === Mo && a.key === null && a.props.ref === void 0 && (a = a.props.children), typeof a == "object" && a) {
						switch (a.$$typeof) {
							case Ao:
								e: {
									for (var u = a.key; t !== null;) {
										if (t.key === u) {
											if (u = a.type, u === Mo) {
												if (t.tag === 7) {
													i(e, t.sibling), s = o(t, a.props.children), ft(s, a), s.return = e, e = s;
													break e;
												}
											} else if (t.elementType === u || typeof u == "object" && u && u.$$typeof === Vo && ct(u) === t.type) {
												i(e, t.sibling), s = o(t, a.props), ft(s, a), s.return = e, e = s;
												break e;
											}
											i(e, t);
											break;
										}
										n(e, t), t = t.sibling;
									}
									a.type === Mo ? (s = ho(a.props.children, e.mode, s, a.key), ft(s, a), s.return = e, e = s) : (s = mo(a.type, a.key, a.props, null, e.mode, s), ft(s, a), s.return = e, e = s);
								}
								return c(e);
							case jo:
								e: {
									for (u = a.key; t !== null;) {
										if (t.key === u) {
											if (t.tag === 4 && t.stateNode.containerInfo === a.containerInfo && t.stateNode.implementation === a.implementation) {
												i(e, t.sibling), s = o(t, a.children || []), s.return = e, e = s;
												break e;
											}
											i(e, t);
											break;
										}
										n(e, t), t = t.sibling;
									}
									s = vo(a, e.mode, s), s.return = e, e = s;
								}
								return c(e);
							case Vo: return a = ct(a), y(e, t, a, s);
						}
						if (Yo(a)) return _(e, t, a, s);
						if (l(a)) {
							if (u = l(a), typeof u != "function") throw Error(r(150));
							return a = u.call(a), v(e, t, a, s);
						}
						if (typeof a.then == "function") return y(e, t, dt(a), s);
						if (a.$$typeof === Io) return y(e, t, Le(e, a), s);
						pt(e, a);
					}
					return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, t !== null && t.tag === 6 ? (i(e, t.sibling), s = o(t, a), s.return = e, e = s) : (i(e, t), s = go(a, e.mode, s), s.return = e, e = s), c(e)) : i(e, t);
				}
				return function(e, n, r, i) {
					try {
						Zu = 0;
						var a = y(e, n, r, i);
						return Xu = null, a;
					} catch (n) {
						if (n === Gu || n === qu) throw n;
						var o = t(29, n, null, e.mode);
						return o.lanes = i, o.return = e, o;
					}
				};
			}
			function ht() {
				for (var e = td, t = nd = td = 0; t < e;) {
					var n = ed[t];
					ed[t++] = null;
					var r = ed[t];
					ed[t++] = null;
					var i = ed[t];
					ed[t++] = null;
					var a = ed[t];
					if (ed[t++] = null, r !== null && i !== null) {
						var o = r.pending;
						o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
					}
					a !== 0 && yt(n, i, a);
				}
			}
			function gt(e, t, n, r) {
				ed[td++] = e, ed[td++] = t, ed[td++] = n, ed[td++] = r, nd |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
			}
			function _t(e, t, n, r) {
				return gt(e, t, n, r), bt(e);
			}
			function vt(e, t) {
				return gt(e, null, null, t), bt(e);
			}
			function yt(e, t, n) {
				e.lanes |= n;
				var r = e.alternate;
				r !== null && (r.lanes |= n);
				for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
				return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Fl(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
			}
			function bt(e) {
				if (50 < Ef) throw Ef = 0, Df = null, Error(r(185));
				for (var t = e.return; t !== null;) e = t, t = e.return;
				return e.tag === 3 ? e.stateNode : null;
			}
			function xt(e) {
				e.updateQueue = {
					baseState: e.memoizedState,
					firstBaseUpdate: null,
					lastBaseUpdate: null,
					shared: {
						pending: null,
						lanes: 0,
						hiddenCallbacks: null
					},
					callbacks: null
				};
			}
			function St(e, t) {
				e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
					baseState: e.baseState,
					firstBaseUpdate: e.firstBaseUpdate,
					lastBaseUpdate: e.lastBaseUpdate,
					shared: e.shared,
					callbacks: null
				});
			}
			function Ct(e) {
				return {
					lane: e,
					tag: 0,
					payload: null,
					callback: null,
					next: null
				};
			}
			function wt(e, t, n) {
				var r = e.updateQueue;
				if (r === null) return null;
				if (r = r.shared, X & 2) {
					var i = r.pending;
					return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = bt(e), yt(e, null, n), t;
				}
				return gt(e, r, t, n), bt(e);
			}
			function Tt(e, t, n) {
				if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
					var r = t.lanes;
					r &= e.pendingLanes, n |= r, t.lanes = n, S(e, n);
				}
			}
			function Et(e, t) {
				var n = e.updateQueue, r = e.alternate;
				if (r !== null && (r = r.updateQueue, n === r)) {
					var i = null, a = null;
					if (n = n.firstBaseUpdate, n !== null) {
						do {
							var o = {
								lane: n.lane,
								tag: n.tag,
								payload: n.payload,
								callback: null,
								next: null
							};
							a === null ? i = a = o : a = a.next = o, n = n.next;
						} while (n !== null);
						a === null ? i = a = t : a = a.next = t;
					} else i = a = t;
					n = {
						baseState: r.baseState,
						firstBaseUpdate: i,
						lastBaseUpdate: a,
						shared: r.shared,
						callbacks: r.callbacks
					}, e.updateQueue = n;
				} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
			}
			function Dt() {
				if (H) {
					var e = Hu;
					if (e !== null) throw e;
				}
			}
			function Ot(e, t, n, r) {
				H = !1;
				var i = e.updateQueue;
				rd = !1;
				var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
				if (s !== null) {
					i.shared.pending = null;
					var c = s, l = c.next;
					c.next = null, o === null ? a = l : o.next = l, o = c;
					var u = e.alternate;
					u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
				}
				if (a !== null) {
					var d = i.baseState;
					o = 0, u = l = c = null, s = a;
					do {
						var f = s.lane & -536870913, p = f !== s.lane;
						if (p ? (Q & f) === f : (r & f) === f) {
							f !== 0 && f === Vu && (H = !0), u !== null && (u = u.next = {
								lane: 0,
								tag: s.tag,
								payload: s.payload,
								callback: null,
								next: null
							});
							e: {
								var m = e, h = s;
								f = t;
								var g = n;
								switch (h.tag) {
									case 1:
										if (m = h.payload, typeof m == "function") {
											d = m.call(g, d, f);
											break e;
										}
										d = m;
										break e;
									case 3: m.flags = m.flags & -65537 | 128;
									case 0:
										if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
										d = Oo({}, d, f);
										break e;
									case 2: rd = !0;
								}
							}
							f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
						} else p = {
							lane: f,
							tag: s.tag,
							payload: s.payload,
							callback: s.callback,
							next: null
						}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
						if (s = s.next, s === null) {
							if (s = i.shared.pending, s === null) break;
							p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
						}
					} while (1);
					u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), nf |= o, e.lanes = o, e.memoizedState = d;
				}
			}
			function kt(e, t) {
				if (typeof e != "function") throw Error(r(191, e));
				e.call(t);
			}
			function At(e, t) {
				var n = e.callbacks;
				if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) kt(n[e], t);
			}
			function jt(e, t) {
				e = ef, p(W, e), p(U, t), ef = e | t.baseLanes;
			}
			function D() {
				p(W, ef), p(U, U.current);
			}
			function Mt() {
				ef = W.current, f(U), f(W);
			}
			function Nt(e) {
				var t = e.alternate;
				p(id, id.current & 1), p(G, e), K === null && (t === null || U.current !== null || t.memoizedState !== null) && (K = e);
			}
			function Pt(e) {
				p(id, id.current), p(G, e), K === null && (K = e);
			}
			function Ft(e) {
				e.tag === 22 ? (p(id, id.current), p(G, e), K === null && (K = e)) : It();
			}
			function It() {
				p(id, id.current), p(G, G.current);
			}
			function Lt(e) {
				f(G), K === e && (K = null), f(id);
			}
			function Rt(e, t) {
				p(G, G.current), p(id, t);
			}
			function zt(e) {
				f(id), f(G), K === e && (K = null);
			}
			function Bt(e) {
				for (var t = e; t !== null;) {
					if (t.tag === 13) {
						var n = t.memoizedState;
						if (n !== null && (n = n.dehydrated, n === null || Ac(n) || jc(n))) return t;
					} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
						if (t.flags & 128) return t;
					} else if (t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) return null;
						t = t.return;
					}
					t.sibling.return = t.return, t = t.sibling;
				}
				return null;
			}
			function O() {
				throw Error(r(321));
			}
			function Vt(e, t) {
				if (t === null) return !1;
				for (var n = 0; n < t.length && n < e.length; n++) if (!tu(e[n], t[n])) return !1;
				return !0;
			}
			function Ht(e, t, n, r, i, a) {
				return ad = a, q = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e === null || e.memoizedState === null ? hd : gd, ld = !1, a = n(r, i), ld = !1, cd && (a = Wt(t, n, r, i)), Ut(e), a;
			}
			function Ut(e) {
				z.H = md;
				var t = J !== null && J.next !== null;
				if (ad = 0, od = J = q = null, sd = !1, dd = 0, fd = null, t) throw Error(r(300));
				e === null || bd || (e = e.dependencies, e !== null && Pe(e) && (bd = !0));
			}
			function Wt(e, t, n, i) {
				q = e;
				var a = 0;
				do {
					if (cd && (fd = null), dd = 0, cd = !1, 25 <= a) throw Error(r(301));
					if (a += 1, od = J = null, e.updateQueue != null) {
						var o = e.updateQueue;
						o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
					}
					z.H = _d, o = t(n, i);
				} while (cd);
				return o;
			}
			function Gt() {
				var e = z.H, t = e.useState()[0];
				return t = typeof t.then == "function" ? Zt(t) : t, e = e.useState()[0], (J === null ? null : J.memoizedState) !== e && (q.flags |= 1024), t;
			}
			function Kt() {
				var e = ud !== 0;
				return ud = 0, e;
			}
			function qt(e, t, n) {
				t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
			}
			function Jt(e) {
				if (sd) {
					for (e = e.memoizedState; e !== null;) {
						var t = e.queue;
						t !== null && (t.pending = null), e = e.next;
					}
					sd = !1;
				}
				ad = 0, od = J = q = null, cd = !1, dd = ud = 0, fd = null;
			}
			function Yt() {
				var e = {
					memoizedState: null,
					baseState: null,
					baseQueue: null,
					queue: null,
					next: null
				};
				return od === null ? q.memoizedState = od = e : od = od.next = e, od;
			}
			function k() {
				if (J === null) {
					var e = q.alternate;
					e = e === null ? null : e.memoizedState;
				} else e = J.next;
				var t = od === null ? q.memoizedState : od.next;
				if (t !== null) od = t, J = e;
				else {
					if (e === null) throw q.alternate === null ? Error(r(467)) : Error(r(310));
					J = e, e = {
						memoizedState: J.memoizedState,
						baseState: J.baseState,
						baseQueue: J.baseQueue,
						queue: J.queue,
						next: null
					}, od === null ? q.memoizedState = od = e : od = od.next = e;
				}
				return od;
			}
			function Xt() {
				return {
					lastEffect: null,
					events: null,
					stores: null,
					memoCache: null
				};
			}
			function Zt(e) {
				var t = dd;
				return dd += 1, fd === null && (fd = []), e = st(fd, e, t), t = q, (od === null ? t.memoizedState : od.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? hd : gd), e;
			}
			function Qt(e) {
				if (typeof e == "object" && e) {
					if (typeof e.then == "function") return Zt(e);
					if (e.$$typeof === R) return;
					if (e.$$typeof === Io) return Ie(e);
				}
				throw Error(r(438, String(e)));
			}
			function $t(e) {
				var t = null, n = q.updateQueue;
				if (n !== null && (t = n.memoCache), t == null) {
					var r = q.alternate;
					r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
						data: r.data.map(function(e) {
							return e.slice();
						}),
						index: 0
					})));
				}
				if (t ??= {
					data: [],
					index: 0
				}, n === null && (n = Xt(), q.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Wo;
				return t.index++, n;
			}
			function en(e, t) {
				return typeof t == "function" ? t(e) : t;
			}
			function A(e) {
				return nn(k(), J, e);
			}
			function nn(e, t, n) {
				var i = e.queue;
				if (i === null) throw Error(r(311));
				i.lastRenderedReducer = n;
				var a = e.baseQueue, o = i.pending;
				if (o !== null) {
					if (a !== null) {
						var s = a.next;
						a.next = o.next, o.next = s;
					}
					t.baseQueue = a = o, i.pending = null;
				}
				if (o = e.baseState, a === null) e.memoizedState = o;
				else {
					t = a.next;
					var c = s = null, l = null, u = t, d = !1;
					do {
						var f = u.lane & -536870913;
						if (f === u.lane ? (ad & f) === f : (Q & f) === f) {
							var p = u.revertLane;
							if (p === 0) l !== null && (l = l.next = {
								lane: 0,
								revertLane: 0,
								gesture: null,
								action: u.action,
								hasEagerState: u.hasEagerState,
								eagerState: u.eagerState,
								next: null
							}), f === Vu && (d = !0);
							else if ((ad & p) === p) {
								u = u.next, p === Vu && (d = !0);
								continue;
							} else f = {
								lane: 0,
								revertLane: u.revertLane,
								gesture: null,
								action: u.action,
								hasEagerState: u.hasEagerState,
								eagerState: u.eagerState,
								next: null
							}, l === null ? (c = l = f, s = o) : l = l.next = f, q.lanes |= p, nf |= p;
							f = u.action, ld && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
						} else p = {
							lane: f,
							revertLane: u.revertLane,
							gesture: u.gesture,
							action: u.action,
							hasEagerState: u.hasEagerState,
							eagerState: u.eagerState,
							next: null
						}, l === null ? (c = l = p, s = o) : l = l.next = p, q.lanes |= f, nf |= f;
						u = u.next;
					} while (u !== null && u !== t);
					if (l === null ? s = o : l.next = c, !tu(o, e.memoizedState) && (bd = !0, d && (n = Hu, n !== null))) throw n;
					e.memoizedState = o, e.baseState = s, e.baseQueue = l, i.lastRenderedState = o;
				}
				return a === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
			}
			function rn(e) {
				var t = k(), n = t.queue;
				if (n === null) throw Error(r(311));
				n.lastRenderedReducer = e;
				var i = n.dispatch, a = n.pending, o = t.memoizedState;
				if (a !== null) {
					n.pending = null;
					var s = a = a.next;
					do
						o = e(o, s.action), s = s.next;
					while (s !== a);
					tu(o, t.memoizedState) || (bd = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
				}
				return [o, i];
			}
			function an(e, t, n) {
				var i = q, a = k(), o = V;
				if (o) {
					if (n === void 0) throw Error(r(407));
					n = n();
				} else n = t();
				var s = !tu((J || a).memoizedState, n);
				if (s && (a.memoizedState = n, bd = !0), a = a.queue, An(cn.bind(null, i, a, e), [e]), e = a.getSnapshot !== t || s || od !== null && !!(od.memoizedState.tag & 1), Tn(e ? 9 : 8, { destroy: void 0 }, sn.bind(null, i, a, n, t), null), e) {
					if (i.flags |= 2048, Jd === null) throw Error(r(349));
					o || ad & 127 || on(i, t, n);
				}
				return n;
			}
			function on(e, t, n) {
				e.flags |= 16384, e = {
					getSnapshot: t,
					value: n
				}, t = q.updateQueue, t === null ? (t = Xt(), q.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
			}
			function sn(e, t, n, r) {
				t.value = n, t.getSnapshot = r, ln(t) && un(e);
			}
			function cn(e, t, n) {
				return n(function() {
					ln(t) && un(e);
				});
			}
			function ln(e) {
				var t = e.getSnapshot;
				e = e.value;
				try {
					var n = t();
					return !tu(e, n);
				} catch {
					return !0;
				}
			}
			function un(e) {
				var t = vt(e, 2);
				t !== null && Ta(t, e, 2);
			}
			function dn(e) {
				var t = Yt();
				if (typeof e == "function") {
					var n = e;
					if (e = n(), ld) {
						oe(!0);
						try {
							n();
						} finally {
							oe(!1);
						}
					}
				}
				return t.memoizedState = t.baseState = e, t.queue = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: en,
					lastRenderedState: e
				}, t;
			}
			function fn(e, t, n, r) {
				return e.baseState = n, nn(e, J, typeof r == "function" ? r : en);
			}
			function pn(e, t, n, i, a) {
				if (Qn(e)) throw Error(r(485));
				if (e = t.action, e !== null) {
					var o = {
						payload: a,
						action: e,
						next: null,
						isTransition: !0,
						status: "pending",
						value: null,
						reason: null,
						listeners: [],
						then: function(e) {
							o.listeners.push(e);
						}
					};
					z.T === null ? o.isTransition = !1 : n(!0), i(o), n = t.pending, n === null ? (o.next = t.pending = o, mn(t, o)) : (o.next = n.next, t.pending = n.next = o);
				}
			}
			function mn(e, t) {
				var n = t.action, r = t.payload, i = e.state;
				if (t.isTransition) {
					var a = z.T, o = {};
					o.types = a === null ? null : a.types, z.T = o;
					try {
						var s = n(i, r), c = z.S;
						c !== null && c(o, s), hn(e, t, s);
					} catch (n) {
						_n(e, t, n);
					} finally {
						a !== null && o.types !== null && (a.types = o.types), z.T = a;
					}
				} else try {
					a = n(i, r), hn(e, t, a);
				} catch (n) {
					_n(e, t, n);
				}
			}
			function hn(e, t, n) {
				typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
					gn(e, t, n);
				}, function(n) {
					return _n(e, t, n);
				}) : gn(e, t, n);
			}
			function gn(e, t, n) {
				t.status = "fulfilled", t.value = n, vn(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, mn(e, n)));
			}
			function _n(e, t, n) {
				var r = e.pending;
				if (e.pending = null, r !== null) {
					r = r.next;
					do
						t.status = "rejected", t.reason = n, vn(t), t = t.next;
					while (t !== r);
				}
				e.action = null;
			}
			function vn(e) {
				e = e.listeners;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
			function yn(e, t) {
				return t;
			}
			function bn(e, t) {
				if (V) {
					var n = Jd.formState;
					if (n !== null) {
						e: {
							var r = q;
							if (V) {
								if (xu) {
									var i = Pc(xu, Cu);
									if (i) {
										xu = Ic(i), r = Fc(i);
										break e;
									}
								}
								C(r);
							}
							r = !1;
						}
						r && (t = n[0]);
					}
				}
				n = Yt(), n.memoizedState = n.baseState = t, r = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: yn,
					lastRenderedState: t
				}, n.queue = r, n = Yn.bind(null, q, r), r.dispatch = n, r = dn(!1);
				var a = Zn.bind(null, q, !1, r.queue);
				return r = Yt(), i = {
					state: t,
					dispatch: null,
					action: e,
					pending: null
				}, r.queue = i, n = pn.bind(null, q, i, a, n), i.dispatch = n, r.memoizedState = e, [
					t,
					n,
					!1
				];
			}
			function xn(e) {
				return Sn(k(), J, e);
			}
			function Sn(e, t, n) {
				if (t = nn(e, t, yn)[0], e = A(en)[0], typeof t == "object" && t && typeof t.then == "function") try {
					var r = Zt(t);
				} catch (e) {
					throw e === Gu ? qu : e;
				}
				else r = t;
				t = k();
				var i = t.queue, a = i.dispatch;
				return n !== t.memoizedState && (q.flags |= 2048, Tn(9, { destroy: void 0 }, Cn.bind(null, i, n), null)), [
					r,
					a,
					e
				];
			}
			function Cn(e, t) {
				e.action = t;
			}
			function wn(e) {
				var t = k(), n = J;
				if (n !== null) return Sn(t, n, e);
				k(), t = t.memoizedState, n = k();
				var r = n.queue.dispatch;
				return n.memoizedState = e, [
					t,
					r,
					!1
				];
			}
			function Tn(e, t, n, r) {
				return e = {
					tag: e,
					create: n,
					deps: r,
					inst: t,
					next: null
				}, t = q.updateQueue, t === null && (t = Xt(), q.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
			}
			function En() {
				return k().memoizedState;
			}
			function Dn(e, t, n, r) {
				var i = Yt();
				q.flags |= e, i.memoizedState = Tn(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
			}
			function On(e, t, n, r) {
				var i = k();
				r = r === void 0 ? null : r;
				var a = i.memoizedState.inst;
				J !== null && r !== null && Vt(r, J.memoizedState.deps) ? i.memoizedState = Tn(t, a, n, r) : (q.flags |= e, i.memoizedState = Tn(1 | t, a, n, r));
			}
			function kn(e, t) {
				Dn(8390656, 8, e, t);
			}
			function An(e, t) {
				On(2048, 8, e, t);
			}
			function jn(e) {
				q.flags |= 4;
				var t = q.updateQueue;
				if (t === null) t = Xt(), q.updateQueue = t, t.events = [e];
				else {
					var n = t.events;
					n === null ? t.events = [e] : n.push(e);
				}
			}
			function Mn(e) {
				var t = k().memoizedState;
				return jn({
					ref: t,
					nextImpl: e
				}), function() {
					if (X & 2) throw Error(r(440));
					return t.impl.apply(void 0, arguments);
				};
			}
			function Nn(e, t) {
				return On(4, 2, e, t);
			}
			function Pn(e, t) {
				return On(4, 4, e, t);
			}
			function Fn(e, t) {
				if (typeof t == "function") {
					e = e();
					var n = t(e);
					return function() {
						typeof n == "function" ? n() : t(null);
					};
				}
				if (t != null) return e = e(), t.current = e, function() {
					t.current = null;
				};
			}
			function In(e, t, n) {
				n = n == null ? null : n.concat([e]), On(4, 4, Fn.bind(null, t, e), n);
			}
			function Ln() {}
			function Rn(e, t) {
				var n = k();
				t = t === void 0 ? null : t;
				var r = n.memoizedState;
				return t !== null && Vt(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
			}
			function zn(e, t) {
				var n = k();
				t = t === void 0 ? null : t;
				var r = n.memoizedState;
				if (t !== null && Vt(t, r[1])) return r[0];
				if (r = e(), ld) {
					oe(!0);
					try {
						e();
					} finally {
						oe(!1);
					}
				}
				return n.memoizedState = [r, t], r;
			}
			function Bn(e, t, n) {
				return n === void 0 || ad & 0x40000000 && !(Q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Ca(), q.lanes |= e, nf |= e, n);
			}
			function Vn(e, t, n, r) {
				return tu(n, t) ? n : U.current === null ? !(ad & 106) || ad & 0x40000000 && !(Q & 261930) ? (bd = !0, e.memoizedState = n) : (e = Ca(), q.lanes |= e, nf |= e, t) : (e = Bn(e, n, r), tu(e, t) || (bd = !0), e);
			}
			function Hn(e, t, n, r, i) {
				var a = ys();
				vs(a !== 0 && 8 > a ? a : 8);
				var o = z.T, s = {};
				s.types = o === null ? null : o.types, z.T = s, Zn(e, !1, t, n);
				try {
					var c = i(), l = z.S;
					l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Xn(e, t, tt(c, r), Sa(e)) : Xn(e, t, r, Sa(e));
				} catch (n) {
					Xn(e, t, {
						then: function() {},
						status: "rejected",
						reason: n
					}, Sa());
				} finally {
					vs(a), o !== null && s.types !== null && (o.types = s.types), z.T = o;
				}
			}
			function Un(e) {
				var t = e.memoizedState;
				if (t !== null) return t;
				t = {
					memoizedState: js,
					baseState: js,
					baseQueue: null,
					queue: {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: en,
						lastRenderedState: js
					},
					next: null
				};
				var n = {};
				return t.next = {
					memoizedState: n,
					baseState: n,
					baseQueue: null,
					queue: {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: en,
						lastRenderedState: n
					},
					next: null
				}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
			}
			function Wn() {
				return Ie(Ms);
			}
			function Gn() {
				return k().memoizedState;
			}
			function Kn() {
				return k().memoizedState;
			}
			function qn(e) {
				for (var t = e.return; t !== null;) {
					switch (t.tag) {
						case 24:
						case 3:
							var n = Sa();
							e = Ct(n);
							var r = wt(t, e, n);
							r !== null && (Ta(r, t, n), Tt(r, t, n)), t = { cache: ze() }, e.payload = t;
							return;
					}
					t = t.return;
				}
			}
			function Jn(e, t, n) {
				var r = Sa();
				n = {
					lane: r,
					revertLane: 0,
					gesture: null,
					action: n,
					hasEagerState: !1,
					eagerState: null,
					next: null
				}, Qn(e) ? $n(t, n) : (n = _t(e, t, n, r), n !== null && (Ta(n, e, r), er(n, t, r)));
			}
			function Yn(e, t, n) {
				Xn(e, t, n, Sa());
			}
			function Xn(e, t, n, r) {
				var i = {
					lane: r,
					revertLane: 0,
					gesture: null,
					action: n,
					hasEagerState: !1,
					eagerState: null,
					next: null
				};
				if (Qn(e)) $n(t, i);
				else {
					var a = e.alternate;
					if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
						var o = t.lastRenderedState, s = a(o, n);
						if (i.hasEagerState = !0, i.eagerState = s, tu(s, o)) return gt(e, t, i, 0), Jd === null && ht(), !1;
					} catch {}
					if (n = _t(e, t, i, r), n !== null) return Ta(n, e, r), er(n, t, r), !0;
				}
				return !1;
			}
			function Zn(e, t, n, i) {
				if (i = {
					lane: 2,
					revertLane: Qe(),
					gesture: null,
					action: i,
					hasEagerState: !1,
					eagerState: null,
					next: null
				}, Qn(e)) {
					if (t) throw Error(r(479));
				} else t = _t(e, n, i, 2), t !== null && Ta(t, e, 2);
			}
			function Qn(e) {
				var t = e.alternate;
				return e === q || t !== null && t === q;
			}
			function $n(e, t) {
				cd = sd = !0;
				var n = e.pending;
				n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
			}
			function er(e, t, n) {
				if (n & 4194048) {
					var r = t.lanes;
					r &= e.pendingLanes, n |= r, t.lanes = n, S(e, n);
				}
			}
			function tr(e, t, n, r) {
				t = e.memoizedState, n = n(r, t), n = n == null ? t : Oo({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
			}
			function nr(e, t, n, r, i, a, o) {
				return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !at(n, r) || !at(i, a) : !0;
			}
			function rr(e, t, n, r) {
				e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && vd.enqueueReplaceState(t, t.state, null);
			}
			function ir(e, t) {
				var n = t;
				if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
				if (e = e.defaultProps) for (var i in n === t && (n = Oo({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
				return n;
			}
			function ar(e, t) {
				try {
					(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
				} catch (e) {
					setTimeout(function() {
						throw e;
					});
				}
			}
			function or(e, t, n) {
				try {
					(0, e.onCaughtError)(n.value, {
						componentStack: n.stack,
						errorBoundary: t.tag === 1 ? t.stateNode : null
					});
				} catch (e) {
					setTimeout(function() {
						throw e;
					});
				}
			}
			function sr(e, t, n) {
				return n = Ct(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
					ar(e, t);
				}, n;
			}
			function cr(e) {
				return e = Ct(e), e.tag = 3, e;
			}
			function lr(e, t, n, r) {
				var i = n.type.getDerivedStateFromError;
				if (typeof i == "function") {
					var a = r.value;
					e.payload = function() {
						return i(a);
					}, e.callback = function() {
						or(t, n, r);
					};
				}
				var o = n.stateNode;
				o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
					or(t, n, r), typeof i != "function" && (hf === null ? hf = /* @__PURE__ */ new Set([this]) : hf.add(this));
					var e = r.stack;
					this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
				});
			}
			function ur(e, t, n, i, a) {
				if (n.flags |= 32768, typeof i == "object" && i && typeof i.then == "function") {
					if (t = n.alternate, t !== null && Ne(t, n, a, !0), n = G.current, n !== null) {
						switch (n.tag) {
							case 31:
							case 13:
							case 19: return K === null ? Ia() : n.alternate === null && tf === 0 && (tf = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, i === Ju ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), ro(e, i, a)), !1;
							case 22: return n.flags |= 65536, i === Ju ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
								transitions: null,
								markerInstances: null,
								retryQueue: /* @__PURE__ */ new Set([i])
							}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), ro(e, i, a)), !1;
						}
						throw Error(r(435, n.tag));
					}
					return ro(e, i, a), Ia(), !1;
				}
				if (V) return t = G.current, t === null ? (i !== wu && (t = Error(r(423), { cause: i }), ke(he(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, i = he(i, n), a = sr(e.stateNode, i, a), Et(e, a), tf !== 4 && (tf = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, i !== wu && (e = Error(r(422), { cause: i }), ke(he(e, n)))), !1;
				var o = Error(r(520), { cause: i });
				if (o = he(o, n), cf === null ? cf = [o] : cf.push(o), tf !== 4 && (tf = 2), t === null) return !0;
				i = he(i, n), n = t;
				do {
					switch (n.tag) {
						case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = sr(n.stateNode, i, e), Et(n, e), !1;
						case 1:
							if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (hf === null || !hf.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = cr(a), lr(a, e, n, i), Et(n, a), !1;
							break;
						case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
					}
					n = n.return;
				} while (n !== null);
				return !1;
			}
			function dr(e, t, n, r) {
				t.child = e === null ? $u(t, null, n, r) : Qu(t, e.child, n, r);
			}
			function fr(e, t, n, r, i) {
				n = n.render;
				var a = t.ref;
				if ("ref" in r) {
					var o = {};
					for (var s in r) s !== "ref" && (o[s] = r[s]);
				} else o = r;
				return Fe(t), r = Ht(e, t, n, o, a, i), s = Kt(), e !== null && !bd ? (qt(e, t, i), zr(e, t, i)) : (V && s && ve(t), t.flags |= 1, dr(e, t, r, i), t.child);
			}
			function pr(e, t, n, r, i) {
				if (e === null) {
					var a = n.type;
					return typeof a == "function" && !uo(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, mr(e, t, a, r, i)) : (e = mo(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
				}
				if (a = e.child, !Br(e, i)) {
					var o = a.memoizedProps;
					if (n = n.compare, n = n === null ? at : n, n(o, r) && e.ref === t.ref) return zr(e, t, i);
				}
				return t.flags |= 1, e = fo(a, r), e.ref = t.ref, e.return = t, t.child = e;
			}
			function mr(e, t, n, r, i) {
				if (e !== null) {
					var a = e.memoizedProps;
					if (at(a, r) && e.ref === t.ref) {
						if (bd = !1, t.pendingProps = r = a, Br(e, i)) e.flags & 131072 && (bd = !0);
						else return t.lanes = e.lanes, zr(e, t, i);
					}
				}
				return Sr(e, t, n, r, i);
			}
			function hr(e, t, n, r) {
				var i = r.children, a = e === null ? null : e.memoizedState;
				if (e === null && t.stateNode === null && (t.stateNode = {
					_visibility: 1,
					_pendingMarkers: null,
					_retryCache: null,
					_transitions: null
				}), r.mode === "hidden") {
					if (t.flags & 128) {
						if (a = a === null ? n : a.baseLanes | n, e !== null) {
							for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
							r = i & ~a;
						} else r = 0, t.child = null;
						return _r(e, t, a, n, r);
					}
					if (n & 536870912) t.memoizedState = {
						baseLanes: 0,
						cachePool: null
					}, e !== null && rt(t, a === null ? null : a.cachePool), a === null ? D() : jt(t, a), Ft(t);
					else return r = t.lanes = 536870912, _r(e, t, a === null ? n : a.baseLanes | n, n, r);
				} else a === null ? (e !== null && rt(t, null), D(), It()) : (rt(t, a.cachePool), jt(t, a), It(), t.memoizedState = null);
				return dr(e, t, i, n), t.child;
			}
			function gr(e, t) {
				return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
					_visibility: 1,
					_pendingMarkers: null,
					_retryCache: null,
					_transitions: null
				}), t.sibling;
			}
			function _r(e, t, n, r, i) {
				var a = nt();
				return a = a === null ? null : {
					parent: fs ? ju._currentValue : ju._currentValue2,
					pool: a
				}, t.memoizedState = {
					baseLanes: n,
					cachePool: a
				}, e !== null && rt(t, null), D(), Ft(t), e !== null && Ne(e, t, r, !0), t.childLanes = i, null;
			}
			function vr(e, t) {
				return t = Ar({
					mode: t.mode,
					children: t.children
				}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
			}
			function yr(e, t, n) {
				return Qu(t, e.child, null, n), e = vr(t, t.pendingProps), e.flags |= 2, Lt(t), t.memoizedState = null, e;
			}
			function br(e, t, n) {
				var i = t.pendingProps, a = !!(t.flags & 128);
				if (t.flags &= -129, e === null) {
					if (V) {
						if (i.mode === "hidden") return e = vr(t, i), t.lanes = 536870912, e.memoizedState = {
							baseLanes: 0,
							cachePool: null
						}, gr(null, e);
						if (Pt(t), (e = xu) ? (e = Gc(e, Cu), e !== null && (t.memoizedState = {
							dehydrated: e,
							treeContext: pu === null ? null : {
								id: mu,
								overflow: hu
							},
							retryLane: 536870912,
							hydrationErrors: null
						}, n = _o(e), n.return = t, t.child = n, bu = t, xu = null)) : e = null, e === null) throw C(t);
						return t.lanes = 536870912, null;
					}
					return vr(t, i);
				}
				var o = e.memoizedState;
				if (o !== null) {
					var s = o.dehydrated;
					if (Pt(t), a) {
						if (t.flags & 256) t.flags &= -257, t = yr(e, t, n);
						else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
						else throw Error(r(558));
					} else if (bd || Ne(e, t, n, !1), a = (n & e.childLanes) !== 0, bd || a) {
						if (U.current === null) {
							if (i = Jd, i !== null && (s = re(i, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, vt(e, s), Ta(i, e, s), yd;
							Ia();
						}
						t = yr(e, t, n);
					} else e = o.treeContext, hs && (xu = Bc(s), bu = t, V = !0, Su = null, Cu = !1, e !== null && be(t, e)), t = vr(t, i), t.flags |= 0x8001000;
					return t;
				}
				return e = fo(e.child, {
					mode: i.mode,
					children: i.children
				}), e.ref = t.ref, t.child = e, e.return = t, e;
			}
			function xr(e, t) {
				var n = t.ref;
				if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
				else {
					if (typeof n != "function" && typeof n != "object") throw Error(r(284));
					(e === null || e.ref !== n) && (t.flags |= 4194816);
				}
			}
			function Sr(e, t, n, r, i) {
				return Fe(t), n = Ht(e, t, n, r, void 0, i), r = Kt(), e !== null && !bd ? (qt(e, t, i), zr(e, t, i)) : (V && r && ve(t), t.flags |= 1, dr(e, t, n, i), t.child);
			}
			function Cr(e, t, n, r, i, a) {
				return Fe(t), t.updateQueue = null, n = Wt(t, r, n, i), Ut(e), r = Kt(), e !== null && !bd ? (qt(e, t, a), zr(e, t, a)) : (V && r && ve(t), t.flags |= 1, dr(e, t, n, a), t.child);
			}
			function wr(e, t, n, r, i) {
				if (Fe(t), t.stateNode === null) {
					var a = Pl, o = n.contextType;
					typeof o == "object" && o && (a = Ie(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = vd, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, xt(t), o = n.contextType, a.context = typeof o == "object" && o ? Ie(o) : Pl, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (tr(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && vd.enqueueReplaceState(a, a.state, null), Ot(t, r, a, i), Dt(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
				} else if (e === null) {
					a = t.stateNode;
					var s = t.memoizedProps, c = ir(n, s);
					a.props = c;
					var l = a.context, u = n.contextType;
					o = Pl, typeof u == "object" && u && (o = Ie(u));
					var d = n.getDerivedStateFromProps;
					u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && rr(t, a, r, o), rd = !1;
					var f = t.memoizedState;
					a.state = f, Ot(t, r, a, i), Dt(), l = t.memoizedState, s || f !== l || rd ? (typeof d == "function" && (tr(t, n, d, r), l = t.memoizedState), (c = rd || nr(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
				} else {
					a = t.stateNode, St(e, t), o = t.memoizedProps, u = ir(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Pl, typeof l == "object" && l && (c = Ie(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && rr(t, a, r, c), rd = !1, f = t.memoizedState, a.state = f, Ot(t, r, a, i), Dt();
					var p = t.memoizedState;
					o !== d || f !== p || rd || e !== null && e.dependencies !== null && Pe(e.dependencies) ? (typeof s == "function" && (tr(t, n, s, r), p = t.memoizedState), (u = rd || nr(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Pe(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
				}
				return a = r, xr(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Qu(t, e.child, null, i), t.child = Qu(t, null, n, i)) : dr(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = zr(e, t, i), e;
			}
			function Tr(e, t, n, r) {
				return De(), t.flags |= 256, dr(e, t, n, r), t.child;
			}
			function Er(e) {
				return {
					baseLanes: e,
					cachePool: it()
				};
			}
			function Dr(e, t, n) {
				return e = e === null ? 0 : e.childLanes & ~n, t && (e |= of), e;
			}
			function Or(e, t, n) {
				var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
				if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(id.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
					if (V) {
						if (i ? Nt(t) : It(), (e = xu) ? (e = Kc(e, Cu), e !== null && (t.memoizedState = {
							dehydrated: e,
							treeContext: pu === null ? null : {
								id: mu,
								overflow: hu
							},
							retryLane: 536870912,
							hydrationErrors: null
						}, n = _o(e), n.return = t, t.child = n, bu = t, xu = null)) : e = null, e === null) throw C(t);
						return t.lanes = jc(e) ? 32 : 536870912, null;
					}
					return a = r.children, r = r.fallback, i ? (It(), i = t.mode, a = Ar({
						mode: "hidden",
						children: a
					}, i), r = ho(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Er(n), r.childLanes = Dr(e, o, n), t.memoizedState = xd, gr(null, r)) : (Nt(t), kr(t, a));
				}
				var s = e.memoizedState;
				if (s !== null) {
					var c = s.dehydrated;
					if (c !== null) return Mr(e, t, a, o, r, c, s, n);
				}
				return i ? (It(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = fo(s, {
					mode: "hidden",
					children: r.children
				}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = ho(i, a, n, null), i.flags |= 2) : i = fo(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, gr(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Er(n) : (a = i.cachePool, a === null ? a = it() : (s = fs ? ju._currentValue : ju._currentValue2, a = a.parent === s ? a : {
					parent: s,
					pool: s
				}), i = {
					baseLanes: i.baseLanes | n,
					cachePool: a
				}), r.memoizedState = i, r.childLanes = Dr(e, o, n), t.memoizedState = xd, gr(e.child, r)) : (Nt(t), n = e.child, e = n.sibling, n = fo(n, {
					mode: "visible",
					children: r.children
				}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
			}
			function kr(e, t) {
				return t = Ar({
					mode: "visible",
					children: t
				}, e.mode), t.return = e, e.child = t;
			}
			function Ar(e, n) {
				return e = t(22, e, null, n), e.lanes = 0, e;
			}
			function jr(e, t, n) {
				return Qu(t, e.child, null, n), e = kr(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
			}
			function Mr(e, t, n, i, a, o, s, c) {
				if (n) return t.flags & 256 ? (Nt(t), t.flags &= -257, jr(e, t, c)) : t.memoizedState === null ? (It(), o = a.fallback, s = t.mode, a = Ar({
					mode: "visible",
					children: a.children
				}, s), o = ho(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, Qu(t, e.child, null, c), a = t.child, a.memoizedState = Er(c), a.childLanes = Dr(e, i, c), t.memoizedState = xd, gr(null, a)) : (It(), t.child = e.child, t.flags |= 128, null);
				if (Nt(t), jc(o)) return i = Mc(o).digest, i !== "" && (a = Error(r(419)), a.stack = "", a.digest = i, ke({
					value: a,
					source: null,
					stack: null
				})), jr(e, t, c);
				if (bd || Ne(e, t, c, !1), i = (c & e.childLanes) !== 0, bd || i) {
					if (U.current !== null) return jr(e, t, c);
					if (i = Jd, i !== null && (a = re(i, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, vt(e, a), Ta(i, e, a), yd;
					return Ac(o) || Ia(), jr(e, t, c);
				}
				return Ac(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, hs && (xu = Vc(o), bu = t, V = !0, Su = null, Cu = !1, e !== null && be(t, e)), t = kr(t, a.children), t.flags |= 0x8001000, t);
			}
			function Nr(e, t, n) {
				e.lanes |= t;
				var r = e.alternate;
				r !== null && (r.lanes |= t), je(e.return, t, n);
			}
			function Pr(e) {
				for (var t = null; e !== null;) {
					var n = e.alternate;
					n !== null && Bt(n) === null && (t = e), e = e.sibling;
				}
				return t;
			}
			function Fr(e, t, n, r, i, a) {
				var o = e.memoizedState;
				o === null ? e.memoizedState = {
					isBackwards: t,
					rendering: null,
					renderingStartTime: 0,
					last: r,
					tail: n,
					tailMode: i,
					treeForkCount: a
				} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
			}
			function Ir(e) {
				var t = e.child;
				for (e.child = null; t !== null;) {
					var n = t.sibling;
					t.sibling = e.child, e.child = t, t = n;
				}
			}
			function Lr(e, t, n) {
				var r = t.pendingProps, i = r.revealOrder, a = r.tail;
				r = r.children;
				var o = id.current;
				if (t.flags & 128) return Rt(t, o), null;
				var s = !!(o & 2);
				if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Rt(t, o), i === "backwards" && e !== null ? (Ir(e), dr(e, t, r, n), Ir(e)) : dr(e, t, r, n), r = V ? uu : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
					if (e.tag === 13) e.memoizedState !== null && Nr(e, n, t);
					else if (e.tag === 19) Nr(e, n, t);
					else if (e.child !== null) {
						e.child.return = e, e = e.child;
						continue;
					}
					if (e === t) break;
					for (; e.sibling === null;) {
						if (e.return === null || e.return === t) break e;
						e = e.return;
					}
					e.sibling.return = e.return, e = e.sibling;
				}
				switch (i) {
					case "backwards":
						n = Pr(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, Ir(t)), Fr(t, !0, i, null, a, r);
						break;
					case "unstable_legacy-backwards":
						for (n = null, i = t.child, t.child = null; i !== null;) {
							if (e = i.alternate, e !== null && Bt(e) === null) {
								t.child = i;
								break;
							}
							e = i.sibling, i.sibling = n, n = i, i = e;
						}
						Fr(t, !0, n, null, a, r);
						break;
					case "together":
						Fr(t, !1, null, null, void 0, r);
						break;
					case "independent":
						t.memoizedState = null;
						break;
					default: n = Pr(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Fr(t, !1, i, n, a, r);
				}
				return t.child;
			}
			function Rr(e, t, n) {
				var r = t.pendingProps;
				return T(t, t.type, r.value), dr(e, t, r.children, n), t.child;
			}
			function zr(e, t, n) {
				if (e !== null && (t.dependencies = e.dependencies), nf |= t.lanes, (n & t.childLanes) === 0) {
					if (e !== null) {
						if (Ne(e, t, n, !1), (n & t.childLanes) === 0) return null;
					} else return null;
				}
				if (e !== null && t.child !== e.child) throw Error(r(153));
				if (t.child !== null) {
					for (e = t.child, n = fo(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = fo(e, e.pendingProps), n.return = t;
					n.sibling = null;
				}
				return t.child;
			}
			function Br(e, t) {
				return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Pe(e)));
			}
			function Vr(e, t, n) {
				switch (t.tag) {
					case 3:
						xe(t, t.stateNode.containerInfo), T(t, ju, e.memoizedState.cache), De();
						break;
					case 27:
					case 5:
						Ce(t);
						break;
					case 4:
						xe(t, t.stateNode.containerInfo);
						break;
					case 10:
						T(t, t.type, t.memoizedProps.value);
						break;
					case 31:
						if (t.memoizedState !== null) return t.flags |= 128, Pt(t), null;
						break;
					case 13:
						var r = t.memoizedState;
						if (r !== null) {
							if (r.dehydrated !== null) return Nt(t), t.flags |= 128, null;
							r = Ne(e, t, n, !1);
							var i = t.child.childLanes;
							return r || (n & i) !== 0 ? Or(e, t, n) : (Nt(t), e = zr(e, t, n), e === null ? null : e.sibling);
						}
						Nt(t);
						break;
					case 19:
						if (t.flags & 128) return Lr(e, t, n);
						if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (Ne(e, t, n, !1), (n & t.childLanes) !== 0), i) {
							if (r) return Lr(e, t, n);
							t.flags |= 128;
						}
						if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Rt(t, id.current), r) break;
						return null;
					case 22: return t.lanes = 0, hr(e, t, n, t.pendingProps);
					case 24: T(t, ju, e.memoizedState.cache);
				}
				return zr(e, t, n);
			}
			function Hr(e, t, n) {
				if (e !== null) {
					if (e.memoizedProps !== t.pendingProps) bd = !0;
					else {
						if (!Br(e, n) && !(t.flags & 128)) return bd = !1, Vr(e, t, n);
						bd = !!(e.flags & 131072);
					}
				} else bd = !1, V && t.flags & 1048576 && _e(t, uu, t.index);
				switch (t.lanes = 0, t.tag) {
					case 16:
						e: {
							var i = t.pendingProps;
							if (e = ct(t.elementType), t.type = e, typeof e == "function") uo(e) ? (i = ir(e, i), t.tag = 1, t = wr(null, t, e, i, n)) : (t.tag = 0, t = Sr(null, t, e, i, n));
							else {
								if (e != null) {
									var a = e.$$typeof;
									if (a === Lo) {
										t.tag = 11, t = fr(null, t, e, i, n);
										break e;
									}
									if (a === Bo) {
										t.tag = 14, t = pr(null, t, e, i, n);
										break e;
									}
									if (a === Io) {
										t.tag = 10, t.type = e, t = Rr(null, t, n);
										break e;
									}
								}
								throw t = u(e) || e, Error(r(306, t, ""));
							}
						}
						return t;
					case 0: return Sr(e, t, t.type, t.pendingProps, n);
					case 1: return i = t.type, a = ir(i, t.pendingProps), wr(e, t, i, a, n);
					case 3:
						e: {
							if (xe(t, t.stateNode.containerInfo), e === null) throw Error(r(387));
							var o = t.pendingProps;
							a = t.memoizedState, i = a.element, St(e, t), Ot(t, o, null, n);
							var s = t.memoizedState;
							if (o = s.cache, T(t, ju, o), o !== a.cache && Me(t, [ju], n, !0), Dt(), o = s.element, hs && a.isDehydrated) {
								if (a = {
									element: o,
									isDehydrated: !1,
									cache: s.cache
								}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
									t = Tr(e, t, o, n);
									break e;
								}
								if (o !== i) {
									i = he(Error(r(424)), t), ke(i), t = Tr(e, t, o, n);
									break e;
								}
								for (hs && (xu = zc(t.stateNode.containerInfo), bu = t, V = !0, Su = null, Cu = !0), n = $u(t, null, o, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
							} else {
								if (De(), o === i) {
									t = zr(e, t, n);
									break e;
								}
								dr(e, t, o, n);
							}
							t = t.child;
						}
						return t;
					case 26: if (fl) return xr(e, t), e === null ? (n = hl(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : V || (t.stateNode = xl(t.type, t.pendingProps, vu.current, t)) : t.memoizedState = hl(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
					case 27: if (El) return Ce(t), e === null && El && V && (i = t.stateNode = Dl(t.type, t.pendingProps, vu.current, gu.current, !1), bu = t, Cu = !0, xu = Hc(t.type, i, xu)), dr(e, t, t.pendingProps.children, n), xr(e, t), e === null && (t.flags |= 4194304), t.child;
					case 5: return e === null && V && (ul(t.type, t.pendingProps, gu.current), (a = i = xu) && (i = Uc(i, t.type, t.pendingProps, Cu), i === null ? a = !1 : (t.stateNode = i, bu = t, xu = Rc(i), Cu = !1, a = !0)), a || C(t)), Ce(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, i = o.children, ss(a, o) ? i = null : s !== null && ss(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Ht(e, t, Gt, null, null, n), fs ? Ms._currentValue = a : Ms._currentValue2 = a), xr(e, t), dr(e, t, i, n), t.child;
					case 6: return e === null && V && (dl(t.pendingProps, gu.current), (e = n = xu) && (n = Wc(n, t.pendingProps, Cu), n === null ? e = !1 : (t.stateNode = n, bu = t, xu = null, e = !0)), e || C(t)), null;
					case 13: return Or(e, t, n);
					case 4: return xe(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Qu(t, null, i, n) : dr(e, t, i, n), t.child;
					case 11: return fr(e, t, t.type, t.pendingProps, n);
					case 7: return i = t.pendingProps, xr(e, t), dr(e, t, i, n), t.child;
					case 8:
					case 12: return dr(e, t, t.pendingProps.children, n), t.child;
					case 10: return Rr(e, t, n);
					case 9: return a = t.type._context, i = t.pendingProps.children, Fe(t), a = Ie(a), i = i(a), t.flags |= 1, dr(e, t, i, n), t.child;
					case 14: return pr(e, t, t.type, t.pendingProps, n);
					case 15: return mr(e, t, t.type, t.pendingProps, n);
					case 19: return Lr(e, t, n);
					case 31: return br(e, t, n);
					case 22: return hr(e, t, n, t.pendingProps);
					case 24: return Fe(t), i = Ie(ju), e === null ? (a = nt(), a === null && (a = Jd, o = ze(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
						parent: i,
						cache: a
					}, xt(t), T(t, ju, a)) : ((e.lanes & n) !== 0 && (St(e, t), Ot(t, null, null, n), Dt()), a = e.memoizedState, o = t.memoizedState, a.parent === i ? (i = o.cache, T(t, ju, i), i !== a.cache && Me(t, [ju], n, !0)) : (a = {
						parent: i,
						cache: i
					}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), T(t, ju, i))), dr(e, t, t.pendingProps.children, n), t.child;
					case 30: return t.stateNode === null && (t.stateNode = {
						autoName: null,
						paired: null,
						clones: null,
						ref: null
					}), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : V && ve(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : xr(e, t), dr(e, t, i.children, n), t.child;
					case 29: throw t.pendingProps;
				}
				throw Error(r(156, t.tag));
			}
			function Ur(e) {
				e.flags |= 4;
			}
			function Wr(e) {
				ms && (e.flags |= 8);
			}
			function Gr(e, t) {
				if (e !== null && e.child === t.child) return !1;
				if (t.flags & 16) return !0;
				for (e = t.child; e !== null;) {
					if (e.flags & 8218 || e.subtreeFlags & 8218) return !0;
					e = e.sibling;
				}
				return !1;
			}
			function Kr(e, t, n, r) {
				if (ps) for (n = t.child; n !== null;) {
					if (n.tag === 5 || n.tag === 6) as(e, n.stateNode);
					else if (!(n.tag === 4 || El && n.tag === 27) && n.child !== null) {
						n.child.return = n, n = n.child;
						continue;
					}
					if (n === t) break;
					for (; n.sibling === null;) {
						if (n.return === null || n.return === t) return;
						n = n.return;
					}
					n.sibling.return = n.return, n = n.sibling;
				}
				else if (ms) for (var i = t.child; i !== null;) {
					if (i.tag === 5) {
						var a = i.stateNode;
						n && r && (a = Oc(a, i.type, i.memoizedProps)), as(e, a);
					} else if (i.tag === 6) a = i.stateNode, n && r && (a = kc(a, i.memoizedProps)), as(e, a);
					else if (i.tag !== 4) {
						if (i.tag === 22 && i.memoizedState !== null) a = i.child, a !== null && (a.return = i), Kr(e, i, !0, !0);
						else if (i.child !== null) {
							i.child.return = i, i = i.child;
							continue;
						}
					}
					if (i === t) break;
					for (; i.sibling === null;) {
						if (i.return === null || i.return === t) return;
						i = i.return;
					}
					i.sibling.return = i.return, i = i.sibling;
				}
			}
			function qr(e, t, n, r) {
				var i = !1;
				if (ms) for (var a = t.child; a !== null;) {
					if (a.tag === 5) {
						var o = a.stateNode;
						n && r && (o = Oc(o, a.type, a.memoizedProps)), Tc(e, o);
					} else if (a.tag === 6) o = a.stateNode, n && r && (o = kc(o, a.memoizedProps)), Tc(e, o);
					else if (a.tag !== 4) {
						if (a.tag === 22 && a.memoizedState !== null) i = a.child, i !== null && (i.return = a), qr(e, a, !0, !0), i = !0;
						else if (a.child !== null) {
							a.child.return = a, a = a.child;
							continue;
						}
					}
					if (a === t) break;
					for (; a.sibling === null;) {
						if (a.return === null || a.return === t) return i;
						a = a.return;
					}
					a.sibling.return = a.return, a = a.sibling;
				}
				return i;
			}
			function Jr(e, t) {
				if (ms && Gr(e, t)) {
					e = t.stateNode;
					var n = e.containerInfo, r = wc();
					qr(r, t, !1, !1), e.pendingChildren = r, Ur(t), Ec(n, r);
				}
			}
			function Yr(e, t, n, r) {
				if (ps) e.memoizedProps !== r && Ur(t);
				else if (ms) {
					var i = e.stateNode, a = e.memoizedProps;
					if ((e = Gr(e, t)) || a !== r) {
						var o = gu.current;
						a = Cc(i, n, a, r, !e, null), a === i ? t.stateNode = i : (Wr(t), os(a, n, r, o) && Ur(t), t.stateNode = a, e && Kr(a, t, !1, !1));
					} else t.stateNode = i;
				}
			}
			function Xr(e, t, n, r, i) {
				if (e.mode & 32 && (n === null ? Cs(t, r) : ws(t, n, r))) {
					if (e.flags |= 16777216, (i & 335544128) === i || Ts(t, r)) {
						if (Es(e.stateNode, t, r)) e.flags |= 8192;
						else if (Na()) e.flags |= 8192;
						else throw Yu = Ju, Ku;
					}
				} else e.flags &= -16777217;
			}
			function Zr(e, t) {
				if (Cl(t)) {
					if (e.flags |= 16777216, !wl(t)) {
						if (Na()) e.flags |= 8192;
						else throw Yu = Ju, Ku;
					}
				} else e.flags &= -16777217;
			}
			function Qr(e, t) {
				t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : b(), e.lanes |= t, sf |= t);
			}
			function $r(e, t) {
				if (!V) switch (e.tailMode) {
					case "visible": break;
					case "collapsed":
						for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
						r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
						break;
					default:
						for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
						n === null ? e.tail = null : n.sibling = null;
				}
			}
			function j(e) {
				var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
				if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
				else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
				return e.subtreeFlags |= r, e.childLanes = n, t;
			}
			function ei(e, t, n) {
				var i = t.pendingProps;
				switch (ye(t), t.tag) {
					case 16:
					case 15:
					case 0:
					case 11:
					case 7:
					case 8:
					case 12:
					case 9:
					case 14:
					case 1: return j(t), null;
					case 3: return n = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), Ae(ju), Se(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ee(t) ? Ur(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Oe())), Jr(e, t), j(t), null;
					case 26: if (fl) {
						var a = t.type, o = t.memoizedState;
						return e === null ? (Ur(t), o === null ? (j(t), Xr(t, a, null, i, n)) : (j(t), Zr(t, o))) : o ? o === e.memoizedState ? (j(t), t.flags &= -16777217) : (Ur(t), j(t), Zr(t, o)) : (o = e.memoizedProps, ps ? o !== i && Ur(t) : Yr(e, t, a, i), j(t), Xr(t, a, o, i, n)), null;
					}
					case 27: if (El) {
						if (we(t), n = vu.current, a = t.type, e !== null && t.stateNode != null) ps ? e.memoizedProps !== i && Ur(t) : Yr(e, t, a, i);
						else {
							if (!i) {
								if (t.stateNode === null) throw Error(r(166));
								return j(t), t.subtreeFlags &= -33554433, null;
							}
							e = gu.current, Ee(t) ? w(t, e) : (e = Dl(a, i, n, e, !0), t.stateNode = e, Ur(t));
						}
						return j(t), t.subtreeFlags &= -33554433, null;
					}
					case 5:
						if (we(t), a = t.type, e !== null && t.stateNode != null) Yr(e, t, a, i);
						else {
							if (!i) {
								if (t.stateNode === null) throw Error(r(166));
								return j(t), t.subtreeFlags &= -33554433, null;
							}
							if (o = gu.current, Ee(t)) w(t, o), rl(t.stateNode, a, i, o) && (t.flags |= 64);
							else {
								var s = is(a, i, vu.current, o, t);
								Wr(t), Kr(s, t, !1, !1), t.stateNode = s, os(s, a, i, o) && Ur(t);
							}
						}
						return j(t), t.subtreeFlags &= -33554433, Xr(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
					case 6:
						if (e && t.stateNode != null) n = e.memoizedProps, ps ? n !== i && Ur(t) : ms && (n === i ? t.stateNode = e.stateNode : (e = vu.current, n = gu.current, Wr(t), t.stateNode = cs(i, e, n, t)));
						else {
							if (typeof i != "string" && t.stateNode === null) throw Error(r(166));
							if (e = vu.current, n = gu.current, Ee(t)) {
								if (!hs) throw Error(r(176));
								if (e = t.stateNode, n = t.memoizedProps, i = null, a = bu, a !== null) switch (a.tag) {
									case 27:
									case 5: i = a.memoizedProps;
								}
								Jc(e, n, t, i) || C(t, !0);
							} else Wr(t), t.stateNode = cs(i, e, n, t);
						}
						return j(t), null;
					case 31:
						if (n = t.memoizedState, e === null || e.memoizedState !== null) {
							if (i = Ee(t), n !== null) {
								if (e === null) {
									if (!i) throw Error(r(318));
									if (!hs) throw Error(r(556));
									if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(557));
									Yc(e, t);
								} else De(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
								j(t), e = !1;
							} else n = Oe(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
							if (!e) return t.flags & 256 ? (Lt(t), t) : (Lt(t), null);
							if (t.flags & 128) throw Error(r(558));
						}
						return j(t), null;
					case 13:
						if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
							if (a = Ee(t), i !== null && i.dehydrated !== null) {
								if (e === null) {
									if (!a) throw Error(r(318));
									if (!hs) throw Error(r(344));
									if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(r(317));
									Xc(a, t);
								} else De(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
								j(t), a = !1;
							} else a = Oe(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
							if (!a) return t.flags & 256 ? (Lt(t), t) : (Lt(t), null);
						}
						return Lt(t), t.flags & 128 ? (t.lanes = n, t) : (n = i !== null, e = e !== null && e.memoizedState !== null, n && (i = t.child, a = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (a = i.alternate.memoizedState.cachePool.pool), o = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (o = i.memoizedState.cachePool.pool), o !== a && (i.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Qr(t, t.updateQueue), j(t), null);
					case 4: return Se(), Jr(e, t), e === null && _s(t.stateNode.containerInfo), t.flags |= 67108864, j(t), null;
					case 10: return Ae(t.type), j(t), null;
					case 19:
						if (zt(t), i = t.memoizedState, i === null) return j(t), null;
						if (a = !!(t.flags & 128), o = i.rendering, o === null) {
							if (a) $r(i, !1);
							else {
								if (tf !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
									if (o = Bt(e), o !== null) {
										for (t.flags |= 128, $r(i, !1), e = o.updateQueue, t.updateQueue = e, Qr(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) po(n, e), n = n.sibling;
										return Rt(t, id.current & 1 | 2), V && ge(t, i.treeForkCount), t.child;
									}
									e = e.sibling;
								}
								i.tail !== null && Gl() > pf && (t.flags |= 128, a = !0, $r(i, !1), t.lanes = 4194304);
							}
						} else {
							if (!a) {
								if (e = Bt(o), e !== null) {
									if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Qr(t, e), $r(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !o.alternate && !V) return j(t), null;
								} else 2 * Gl() - i.renderingStartTime > pf && n !== 536870912 && (t.flags |= 128, a = !0, $r(i, !1), t.lanes = 4194304);
							}
							i.isBackwards ? (o.sibling = t.child, t.child = o) : (e = i.last, e === null ? t.child = o : e.sibling = o, i.last = o);
						}
						if (i.tail !== null) {
							e = i.tail;
							e: {
								for (n = e; n !== null;) {
									if (n.alternate !== null) {
										n = !1;
										break e;
									}
									n = n.sibling;
								}
								n = !0;
							}
							return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = Gl(), e.sibling = null, o = id.current, o = a ? o & 1 | 2 : o & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || V ? Rt(t, o) : (n = o, p(G, t), p(id, n), K === null && (K = t)), V && ge(t, i.treeForkCount), e;
						}
						return j(t), null;
					case 22:
					case 23: return Lt(t), Mt(), i = t.memoizedState !== null, e === null ? i && (t.flags |= 8192) : e.memoizedState !== null !== i && (t.flags |= 8192), i ? n & 536870912 && !(t.flags & 128) && (j(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : j(t), n = t.updateQueue, n !== null && Qr(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== n && (t.flags |= 2048), e !== null && f(Wu), null;
					case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Ae(ju), j(t), null;
					case 25: return null;
					case 30: return t.flags |= 33554432, j(t), null;
				}
				throw Error(r(156, t.tag));
			}
			function ti(e, t) {
				switch (ye(t), t.tag) {
					case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 3: return Ae(ju), Se(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
					case 26:
					case 27:
					case 5: return we(t), null;
					case 31:
						if (t.memoizedState !== null) {
							if (Lt(t), t.alternate === null) throw Error(r(340));
							De();
						}
						return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 13:
						if (Lt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
							if (t.alternate === null) throw Error(r(340));
							De();
						}
						return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 19: return zt(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
					case 4: return Se(), null;
					case 10: return Ae(t.type), null;
					case 22:
					case 23: return Lt(t), Mt(), e !== null && f(Wu), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 24: return Ae(ju), null;
					default: return null;
				}
			}
			function ni(e, t) {
				switch (ye(t), t.tag) {
					case 3:
						Ae(ju), Se();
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
						t.memoizedState !== null && Lt(t);
						break;
					case 13:
						Lt(t);
						break;
					case 19:
						zt(t);
						break;
					case 10:
						Ae(t.type);
						break;
					case 22:
					case 23:
						Lt(t), Mt(), e !== null && f(Wu);
						break;
					case 24: Ae(ju);
				}
			}
			function ri(e, t) {
				try {
					var n = t.updateQueue, r = n === null ? null : n.lastEffect;
					if (r !== null) {
						var i = r.next;
						n = i;
						do {
							if ((n.tag & e) === e) {
								r = void 0;
								var a = n.create, o = n.inst;
								r = a(), o.destroy = r;
							}
							n = n.next;
						} while (n !== i);
					}
				} catch (e) {
					I(t, t.return, e);
				}
			}
			function ii(e, t, n) {
				try {
					var r = t.updateQueue, i = r === null ? null : r.lastEffect;
					if (i !== null) {
						var a = i.next;
						r = a;
						do {
							if ((r.tag & e) === e) {
								var o = r.inst, s = o.destroy;
								if (s !== void 0) {
									o.destroy = void 0, i = t;
									var c = n, l = s;
									try {
										l();
									} catch (e) {
										I(i, c, e);
									}
								}
							}
							r = r.next;
						} while (r !== a);
					}
				} catch (e) {
					I(t, t.return, e);
				}
			}
			function ai(e) {
				var t = e.updateQueue;
				if (t !== null) {
					var n = e.stateNode;
					try {
						At(t, n);
					} catch (t) {
						I(e, e.return, t);
					}
				}
			}
			function oi(e, t, n) {
				n.props = ir(e.type, e.memoizedProps), n.state = e.memoizedState;
				try {
					n.componentWillUnmount();
				} catch (n) {
					I(e, t, n);
				}
			}
			function si(e, t) {
				try {
					var n = e.ref;
					if (n !== null) {
						switch (e.tag) {
							case 26:
							case 27:
							case 5:
								var r = $o(e.stateNode);
								break;
							case 30:
								var i = e.stateNode, a = se(e.memoizedProps, i);
								(i.ref === null || i.ref.name !== a) && (i.ref = _c(a)), r = i.ref;
								break;
							case 7:
								e.stateNode === null && (e.stateNode = yc(e)), r = e.stateNode;
								break;
							default: r = e.stateNode;
						}
						typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
					}
				} catch (n) {
					I(e, t, n);
				}
			}
			function ci(e, t) {
				var n = e.ref, r = e.refCleanup;
				if (n !== null) {
					if (typeof r == "function") try {
						r();
					} catch (n) {
						I(e, t, n);
					} finally {
						e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
					}
					else if (typeof n == "function") try {
						n(null);
					} catch (n) {
						I(e, t, n);
					}
					else n.current = null;
				}
			}
			function li() {
				var e = Sd;
				return Sd = !1, e;
			}
			function ui(e, t) {
				if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) xc(e.stateNode, t[n]);
			}
			function di(e) {
				for (var t = e.return; t !== null && (mi(t) && xc(e.stateNode, t.stateNode), !pi(t));) t = t.return;
			}
			function fi(e) {
				for (var t = e.return; t !== null && (mi(t) && Sc(e.stateNode, t.stateNode), !pi(t));) t = t.return;
			}
			function pi(e) {
				return e.tag === 5 || e.tag === 3 || (El ? e.tag === 27 : !1);
			}
			function mi(e) {
				return e && e.tag === 7 && e.stateNode !== null;
			}
			function hi(e) {
				var t = e.type, n = e.memoizedProps, r = e.stateNode;
				try {
					qs(r, t, n, e);
				} catch (t) {
					I(e, e.return, t);
				}
			}
			function gi(e, t, n) {
				try {
					Js(e.stateNode, e.type, n, t, e);
				} catch (t) {
					I(e, e.return, t);
				}
			}
			function _i(e) {
				return e.tag === 5 || e.tag === 3 || (fl ? e.tag === 26 : !1) || (El ? e.tag === 27 && jl(e.type) : !1) || e.tag === 4;
			}
			function vi(e) {
				e: for (;;) {
					for (; e.sibling === null;) {
						if (e.return === null || _i(e.return)) return null;
						e = e.return;
					}
					for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
						if (El && e.tag === 27 && jl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
						e.child.return = e, e = e.child;
					}
					if (!(e.flags & 2)) return e.stateNode;
				}
			}
			function yi(e, t, n, r) {
				var i = e.tag;
				if (i === 5 || i === 6) i = e.stateNode, t ? Xs(n, i, t) : Gs(n, i), ui(e, r), Sd = !0;
				else if (i !== 4 && (El && i === 27 && (ui(e, r), r = null, jl(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (yi(e, t, n, r), e = e.sibling; e !== null;) yi(e, t, n, r), e = e.sibling;
			}
			function bi(e, t, n, r) {
				var i = e.tag;
				if (i === 5 || i === 6) i = e.stateNode, t ? Ys(n, i, t) : Ws(n, i), ui(e, r), Sd = !0;
				else if (i !== 4 && (El && i === 27 && (ui(e, r), r = null, jl(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (bi(e, t, n, r), e = e.sibling; e !== null;) bi(e, t, n, r), e = e.sibling;
			}
			function xi(e, t) {
				if (e.tag === 5 || El && e.tag === 27) ui(e, t);
				else if (e.tag !== 4 && (e = e.child, e !== null)) for (xi(e, t), e = e.sibling; e !== null;) xi(e, t), e = e.sibling;
			}
			function Si(e, t, n) {
				e = e.containerInfo;
				try {
					Dc(e, n);
				} catch (e) {
					I(t, t.return, e);
				}
			}
			function Ci(e) {
				var t = e.stateNode, n = e.memoizedProps;
				try {
					Ol(e.type, n, t, e);
				} catch (t) {
					I(e, e.return, t);
				}
			}
			function wi(e) {
				(e.tag === 30 || e.subtreeFlags & 33554432) && (Cd = !0);
			}
			function Ti() {
				var e = Td;
				return Td = null, e;
			}
			function Ei(e, t, n, r, i) {
				return Ed = 0, Di(e.child, t, n, r, i);
			}
			function Di(e, t, n, r, i) {
				if (!ps) return !1;
				for (var a = !1; e !== null;) {
					if (e.tag === 5) {
						var o = e.stateNode;
						if (r !== null) {
							var s = lc(o);
							r.push(s), dc(s) && (a = !0);
						} else a || dc(lc(o)) && (a = !0);
						Cd = !0, ic(o, Ed === 0 ? t : t + "_" + Ed, n), Ed++;
					} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Di(e.child, t, n, r, i) && (a = !0);
					e = e.sibling;
				}
				return a;
			}
			function Oi(e, t) {
				if (ps) for (; e !== null;) e.tag === 5 ? ac(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Oi(e.child, t), e = e.sibling;
			}
			function ki(e) {
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if ((e.tag !== 22 || e.memoizedState === null) && (ki(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
						var t = e.memoizedProps;
						if (t.name == null || t.name === "auto") throw Error(r(544));
						var n = t.name;
						t = le(t.default, t.share), t !== "none" && (Ei(e, n, t, null, !1) || Oi(e.child, !1));
					}
					e = e.sibling;
				}
			}
			function Ai(e, t) {
				if (e.tag === 30) {
					var n = e.stateNode, r = e.memoizedProps, i = se(r, n), a = le(r.default, n.paired ? r.share : r.enter);
					a === "none" ? ki(e) : Ei(e, i, a, null, !1) ? (ki(e), n.paired || t || wa(e, r.onEnter)) : Oi(e.child, !1);
				} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Ai(e, t), e = e.sibling;
				else ki(e);
			}
			function ji(e) {
				if (wd !== null && wd.size !== 0) {
					var t = wd;
					if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
						if (e.tag !== 22 || e.memoizedState === null) {
							if (e.tag === 30 && e.flags & 18874368) {
								var n = e.memoizedProps, r = n.name;
								if (r != null && r !== "auto") {
									var i = t.get(r);
									if (i !== void 0) {
										var a = le(n.default, n.share);
										if (a !== "none" && (Ei(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, wa(e, n.onShare)) : Oi(e.child, !1)), t.delete(r), t.size === 0) break;
									}
								}
							}
							ji(e);
						}
						e = e.sibling;
					}
				}
			}
			function Mi(e) {
				if (e.tag === 30) {
					var t = e.memoizedProps, n = se(t, e.stateNode), r = wd === null ? void 0 : wd.get(n), i = le(t.default, r === void 0 ? t.exit : t.share);
					i !== "none" && (Ei(e, n, i, null, !1) ? r === void 0 ? wa(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, wd.delete(n), wa(e, t.onShare)) : Oi(e.child, !1)), wd !== null && ji(e);
				} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Mi(e), e = e.sibling;
				else wd !== null && ji(e);
			}
			function Ni(e) {
				for (e = e.child; e !== null;) {
					if (e.tag === 30) {
						var t = e.memoizedProps, n = se(t, e.stateNode);
						t = le(t.default, t.update), e.flags &= -5, t !== "none" && Ei(e, n, t, e.memoizedState = [], !1);
					} else e.subtreeFlags & 33554432 && Ni(e);
					e = e.sibling;
				}
			}
			function Pi(e) {
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if (e.tag !== 22 || e.memoizedState === null) {
						if (e.tag === 30 && e.flags & 18874368) {
							var t = e.stateNode;
							t.paired !== null && (t.paired = null, Oi(e.child, !1));
						}
						Pi(e);
					}
					e = e.sibling;
				}
			}
			function M(e) {
				if (e.tag === 30) e.stateNode.paired = null, Oi(e.child, !1), Pi(e);
				else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) M(e), e = e.sibling;
				else Pi(e);
			}
			function Fi(e) {
				for (e = e.child; e !== null;) e.tag === 30 ? Oi(e.child, !1) : e.subtreeFlags & 33554432 && Fi(e), e = e.sibling;
			}
			function Ii(e, t, n, r, i, a, o) {
				if (!ps) return !1;
				for (var s = !1; t !== null;) {
					if (t.tag === 5) {
						var c = t.stateNode;
						if (a !== null && Ed < a.length) {
							var l = a[Ed], u = lc(c);
							(dc(l) || dc(u)) && (s = !0), !(e.flags & 4) && fc(l, u) && (e.flags |= 4), pc(l, u) && (e.flags |= 32);
						} else e.flags |= 32;
						e.flags & 4 && ic(c, Ed === 0 ? n : n + "_" + Ed, i), s && e.flags & 4 || (Td === null && (Td = []), Td.push(c, Ed === 0 ? r : r + "_" + Ed, t.memoizedProps)), Ed++;
					} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : Ii(e, t.child, n, r, i, a, o) && (s = !0));
					t = t.sibling;
				}
				return s;
			}
			function Li(e, t) {
				for (e = e.child; e !== null;) {
					if (e.tag === 30) {
						var n = e.memoizedProps, r = e.stateNode, i = se(n, r), a = le(n.default, n.update);
						if (t) {
							r = r.clones;
							var o = r === null ? null : r.map(uc);
						} else o = e.memoizedState, e.memoizedState = null;
						r = e;
						var s = e.child;
						Ed = 0, i = Ii(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || wa(e, n.onUpdate));
					} else e.subtreeFlags & 33554432 && Li(e, t);
					e = e.sibling;
				}
			}
			function Ri(e, t, n) {
				for (ns(e.containerInfo), e = (n & 335544064) === n, jd = t, t = e ? 9270 : 1024; jd !== null;) {
					if (n = jd, e) {
						var r = n.deletions;
						if (r !== null) for (var i = 0; i < r.length; i++) e && Mi(r[i]);
					}
					if (n.alternate === null && n.flags & 2) e && wi(n), zi(e);
					else {
						if (n.tag === 22) {
							if (r = n.alternate, n.memoizedState !== null) {
								r !== null && r.memoizedState === null && e && Mi(r), zi(e);
								continue;
							}
							if (r !== null && r.memoizedState !== null) {
								e && wi(n), zi(e);
								continue;
							}
						}
						r = n.child, (n.subtreeFlags & t) !== 0 && r !== null ? (r.return = n, jd = r) : (e && Ni(n), zi(e));
					}
				}
				wd = null;
			}
			function zi(e) {
				for (; jd !== null;) {
					var t = jd, n = e, i = t.alternate, a = t.flags;
					switch (t.tag) {
						case 0:
						case 11:
						case 15: break;
						case 1:
							if (a & 1024 && i !== null) {
								n = void 0, a = i.memoizedProps, i = i.memoizedState;
								var o = t.stateNode;
								try {
									var s = ir(t.type, a);
									n = o.getSnapshotBeforeUpdate(s, i), o.__reactInternalSnapshotBeforeUpdate = n;
								} catch (e) {
									I(t, t.return, e);
								}
							}
							break;
						case 3:
							a & 1024 && ps && vc(t.stateNode.containerInfo);
							break;
						case 5:
						case 26:
						case 27:
						case 6:
						case 4:
						case 17: break;
						case 30:
							n && i !== null && (n = se(i.memoizedProps, i.stateNode), a = t.memoizedProps, a = le(a.default, a.update), a !== "none" && Ei(i, n, a, i.memoizedState = [], !0));
							break;
						default: if (a & 1024) throw Error(r(163));
					}
					if (i = t.sibling, i !== null) {
						i.return = t.return, jd = i;
						break;
					}
					jd = t.return;
				}
			}
			function Bi(e, t, n) {
				var r = n.flags;
				switch (n.tag) {
					case 0:
					case 11:
					case 15:
						ra(e, n), r & 4 && ri(5, n);
						break;
					case 1:
						if (ra(e, n), r & 4) {
							if (e = n.stateNode, t === null) try {
								e.componentDidMount();
							} catch (e) {
								I(n, n.return, e);
							}
							else {
								var i = ir(n.type, t.memoizedProps);
								t = t.memoizedState;
								try {
									e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
								} catch (e) {
									I(n, n.return, e);
								}
							}
						}
						r & 64 && ai(n), r & 512 && si(n, n.return);
						break;
					case 3:
						if (ra(e, n), r & 64 && (r = n.updateQueue, r !== null)) {
							if (e = null, n.child !== null) switch (n.child.tag) {
								case 27:
								case 5:
									e = $o(n.child.stateNode);
									break;
								case 1: e = n.child.stateNode;
							}
							try {
								At(r, e);
							} catch (e) {
								I(n, n.return, e);
							}
						}
						break;
					case 27: El && t === null && r & 4 && Ci(n);
					case 26:
					case 5:
						if (ra(e, n), t === null) {
							if (r & 4) hi(n);
							else if (r & 64) {
								e = n.type, t = n.memoizedProps, i = n.stateNode;
								try {
									$c(i, e, t, n);
								} catch (e) {
									I(n, n.return, e);
								}
							}
						}
						r & 512 && si(n, n.return);
						break;
					case 12:
						ra(e, n);
						break;
					case 31:
						ra(e, n), r & 4 && qi(e, n);
						break;
					case 13:
						ra(e, n), r & 4 && Ji(e, n), r & 64 && (r = n.memoizedState, r !== null && (r = r.dehydrated, r !== null && (n = oo.bind(null, n), Nc(r, n))));
						break;
					case 22:
						if (r = n.memoizedState !== null || Dd, !r) {
							var a = t !== null && t.memoizedState !== null || Y;
							t = Dd, i = Y, Dd = r, (Y = a) && !i ? (r = El ? 2 : 0, n.subtreeFlags & 8772 && (r |= 1), aa(e, n, r)) : ra(e, n), Dd = t, Y = i;
						}
						break;
					case 30:
						ra(e, n), r & 512 && si(n, n.return);
						break;
					case 7: r & 512 && si(n, n.return);
					default: ra(e, n);
				}
			}
			function Vi(e, t) {
				if (ps) for (e = e.child; e !== null;) Hi(e, t), e = e.sibling;
			}
			function Hi(e, t) {
				if (ps) switch (e.tag) {
					case 5:
					case 26:
						try {
							var n = e.stateNode;
							t ? ec(n) : nc(e.stateNode, e.memoizedProps);
						} catch (t) {
							I(e, e.return, t);
						}
						Ui(e, t);
						break;
					case 6:
						try {
							var r = e.stateNode;
							t ? tc(r) : rc(r, e.memoizedProps), Sd = !0;
						} catch (t) {
							I(e, e.return, t);
						}
						break;
					case 18:
						try {
							var i = e.stateNode;
							t ? sl(i) : cl(e.stateNode);
						} catch (t) {
							I(e, e.return, t);
						}
						break;
					case 22:
					case 23:
						e.memoizedState === null && Vi(e, t);
						break;
					default: Vi(e, t);
				}
			}
			function Ui(e, t) {
				if (ps && e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
					var n = e, r = t;
					if (ps) switch (n.tag) {
						case 4:
							Hi(n, r);
							break;
						case 22:
							n.memoizedState === null && Ui(n, r);
							break;
						default: Ui(n, r);
					}
					e = e.sibling;
				}
			}
			function Wi(e) {
				var t = e.alternate;
				t !== null && (e.alternate = null, Wi(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ss(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
			}
			function Gi(e, t, n) {
				for (n = n.child; n !== null;) Ki(e, t, n), n = n.sibling;
			}
			function Ki(e, t, n) {
				if ($l && typeof $l.onCommitFiberUnmount == "function") try {
					$l.onCommitFiberUnmount(Ql, n);
				} catch {}
				switch (n.tag) {
					case 26: if (fl) {
						Y || ci(n, t), Gi(e, t, n), n.memoizedState ? _l(n.memoizedState) : n.stateNode && (Y || bl(n.stateNode));
						break;
					}
					case 27: if (El) {
						Y || ci(n, t), fi(n);
						var r = Id, i = Ld;
						jl(n.type) && (Id = n.stateNode, Ld = !1), Gi(e, t, n), kl(n.stateNode, n.type, n.memoizedProps), Id = r, Ld = i;
						break;
					}
					case 5: Y || ci(n, t), fi(n);
					case 6:
						if (n.tag === 6 && fi(n), ps) {
							if (r = Id, i = Ld, Id = null, Gi(e, t, n), Id = r, Ld = i, Id !== null) {
								if (Ld) try {
									Qs(Id, n.stateNode), Sd = !0;
								} catch (e) {
									I(n, t, e);
								}
								else try {
									Zs(Id, n.stateNode), Sd = !0;
								} catch (e) {
									I(n, t, e);
								}
							}
						} else Gi(e, t, n);
						break;
					case 18:
						ps && Id !== null && (Ld ? ol(Id, n.stateNode) : al(Id, n.stateNode));
						break;
					case 4:
						ps ? (r = Id, i = Ld, Id = n.stateNode.containerInfo, Ld = !0, Gi(e, t, n), Id = r, Ld = i) : (ms && Si(n.stateNode, n, wc()), Gi(e, t, n));
						break;
					case 0:
					case 11:
					case 14:
					case 15:
						ii(2, n, t), Y || ii(4, n, t), Gi(e, t, n);
						break;
					case 1:
						Y || (ci(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && oi(n, t, r)), Gi(e, t, n);
						break;
					case 21:
						Gi(e, t, n);
						break;
					case 22:
						Y = (r = Y) || n.memoizedState !== null, Gi(e, t, n), Y = r;
						break;
					case 30:
						ci(n, t), Gi(e, t, n);
						break;
					case 7:
						Y || ci(n, t), Gi(e, t, n);
						break;
					default: Gi(e, t, n);
				}
			}
			function qi(e, t) {
				if (hs && t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
					e = e.dehydrated;
					try {
						tl(e);
					} catch (e) {
						I(t, t.return, e);
					}
				}
			}
			function Ji(e, t) {
				if (hs && t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
					nl(e);
				} catch (e) {
					I(t, t.return, e);
				}
			}
			function Yi(e) {
				switch (e.tag) {
					case 31:
					case 13:
					case 19:
						var t = e.stateNode;
						return t === null && (t = e.stateNode = new Ad()), t;
					case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Ad()), t;
					default: throw Error(r(435, e.tag));
				}
			}
			function Xi(e, t) {
				var n = Yi(e);
				t.forEach(function(t) {
					if (!n.has(t)) {
						n.add(t);
						var r = so.bind(null, e, t);
						t.then(r, r);
					}
				});
			}
			function Zi(e, t, n) {
				var i = t.deletions;
				if (i !== null) for (var a = 0; a < i.length; a++) {
					var o = i[a], s = e, c = t;
					if (ps) {
						var l = c;
						e: for (; l !== null;) {
							switch (l.tag) {
								case 27: if (El) {
									if (jl(l.type)) {
										Id = l.stateNode, Ld = !1;
										break e;
									}
									break;
								}
								case 5:
									Id = l.stateNode, Ld = !1;
									break e;
								case 3:
								case 4:
									Id = l.stateNode.containerInfo, Ld = !0;
									break e;
							}
							l = l.return;
						}
						if (Id === null) throw Error(r(160));
						Ki(s, c, o), Id = null, Ld = !1;
					} else Ki(s, c, o);
					s = o.alternate, s !== null && (s.return = null), o.return = null;
				}
				if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Qi(t, e, n), t = t.sibling;
			}
			function Qi(e, t, n) {
				var i = e.alternate, a = e.flags;
				switch (e.tag) {
					case 0:
					case 11:
					case 14:
					case 15:
						if (a & 4 && (i = e.updateQueue, i = i === null ? null : i.events, i !== null)) for (var o = 0; o < i.length; o++) {
							var s = i[o];
							s.ref.impl = s.nextImpl;
						}
						Zi(t, e, n), $i(e), a & 4 && (ii(3, e, e.return), ri(3, e), ii(5, e, e.return));
						break;
					case 1:
						Zi(t, e, n), $i(e), a & 512 && (Y || i === null || ci(i, i.return)), a & 64 && Dd && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
						break;
					case 26: if (fl) {
						o = Rd, Zi(t, e, n), $i(e), a & 512 && (Y || i === null || ci(i, i.return)), a & 4 && (n = i === null ? null : i.memoizedState, a = e.memoizedState, i === null ? a === null ? e.stateNode === null ? e.stateNode = Dd ? xl(e.type, e.memoizedProps, t.containerInfo, e) : vl(o, e.type, e.memoizedProps, e) : Dd || yl(o, e.type, e.stateNode) : e.stateNode = gl(o, a, e.memoizedProps) : n === a ? a === null && e.stateNode !== null && gi(e, e.memoizedProps, i.memoizedProps) : (n === null ? (t = i.stateNode, t === null || Y || bl(t)) : _l(n), a === null ? Dd || yl(o, e.type, e.stateNode) : gl(o, a, e.memoizedProps)));
						break;
					}
					case 27: if (El) {
						Zi(t, e, n), $i(e), a & 512 && (Y || i === null || ci(i, i.return)), i !== null && a & 4 && gi(e, e.memoizedProps, i.memoizedProps);
						break;
					}
					case 5:
						if (o = Od, Od = !1, Zi(t, e, n), Od = o, $i(e), a & 512 && (Y || i === null || ci(i, i.return)), ps) {
							if (e.flags & 32) {
								t = e.stateNode;
								try {
									$s(t), Sd = !0;
								} catch (t) {
									I(e, e.return, t);
								}
							}
							a & 4 && e.stateNode != null && (t = e.memoizedProps, gi(e, t, i === null ? t : i.memoizedProps)), a & 1024 && (kd = !0);
						} else ms && e.alternate !== null && (e.alternate.stateNode = e.stateNode);
						break;
					case 6:
						if (Zi(t, e, n), $i(e), a & 4 && ps) {
							if (e.stateNode === null) throw Error(r(162));
							t = e.memoizedProps, a = i === null ? t : i.memoizedProps, n = e.stateNode;
							try {
								Ks(n, a, t), Sd = !0;
							} catch (t) {
								I(e, e.return, t);
							}
						}
						break;
					case 3:
						if (Sd = !1, fl ? (Sl(), o = Rd, Rd = ml(t.containerInfo), Zi(t, e, n), Rd = o) : Zi(t, e, n), $i(e), a & 4) {
							if (ps && hs && i !== null && i.memoizedState.isDehydrated) try {
								el(t.containerInfo);
							} catch (t) {
								I(e, e.return, t);
							}
							if (ms) {
								a = t.containerInfo, t = t.pendingChildren;
								try {
									Dc(a, t), Sd = !0;
								} catch (t) {
									I(e, e.return, t);
								}
							}
						}
						kd && (kd = !1, ea(e)), Sd = !1;
						break;
					case 4:
						i = Od, Od = Dd, o = li(), fl ? (s = Rd, Rd = ml(e.stateNode.containerInfo), Zi(t, e, n), $i(e), Rd = s) : (Zi(t, e, n), $i(e)), Sd && Nd && (Pd = !0), Sd = o, Od = i, a & 4 && ms && Si(e.stateNode, e, e.stateNode.pendingChildren);
						break;
					case 12:
						Zi(t, e, n), $i(e);
						break;
					case 31:
						Zi(t, e, n), $i(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Xi(e, t)));
						break;
					case 13:
						Zi(t, e, n), $i(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (df = Gl()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Xi(e, t)));
						break;
					case 22:
						o = e.memoizedState !== null, s = i !== null && i.memoizedState !== null;
						var c = Dd, l = Y, u = Od;
						Dd = c || o, Od = u || o, Y = l || s, Zi(t, e, n), Y = l, Od = u, Dd = c, $i(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || i === null || s || Dd || Y || (t = El ? 2 : 0, n = s || Y, i = Dd, s = Y, Dd = o || Dd, Y = n, ia(e, t), Dd = i, Y = s), ps && (o || !Od) && Vi(e, o)), a & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, Xi(e, a))));
						break;
					case 19:
						Zi(t, e, n), $i(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Xi(e, t)));
						break;
					case 30:
						a & 512 && (Y || i === null || ci(i, i.return)), a = li(), o = Nd, s = (n & 335544064) === n, c = e.memoizedProps, Nd = s && le(c.default, c.update) !== "none", Zi(t, e, n), $i(e), s && i !== null && Sd && (e.flags |= 4), Nd = o, Sd = a;
						break;
					case 21: break;
					case 7: a & 512 && (Y || i === null || ci(i, i.return)), i && i.stateNode !== null && bc(e, i.stateNode);
					default: Zi(t, e, n), $i(e);
				}
			}
			function $i(e) {
				var t = e.flags;
				if (t & 2) {
					try {
						for (var n, i = e.return; i !== null;) {
							if (_i(i)) {
								n = i;
								break;
							}
							i = i.return;
						}
						i = null;
						for (var a = e.return; a !== null;) {
							if (mi(a)) {
								var o = a.stateNode;
								i === null ? i = [o] : i.push(o);
							}
							if (pi(a)) break;
							a = a.return;
						}
						var s = i;
						if (ps) {
							if (n == null) throw Error(r(160));
							switch (n.tag) {
								case 27: if (El) {
									var c = n.stateNode;
									bi(e, vi(e), c, s);
									break;
								}
								case 5:
									var l = n.stateNode;
									n.flags & 32 && ($s(l), n.flags &= -33), bi(e, vi(e), l, s);
									break;
								case 3:
								case 4:
									var u = n.stateNode.containerInfo;
									yi(e, vi(e), u, s);
									break;
								default: throw Error(r(161));
							}
						} else xi(e, s);
					} catch (t) {
						I(e, e.return, t);
					}
					e.flags &= -3;
				}
				t & 4096 && (e.flags &= -4097);
			}
			function ea(e) {
				if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
					var t = e;
					ea(t), t.tag === 5 && t.flags & 1024 && Ns(t.stateNode), e = e.sibling;
				}
			}
			function ta(e, t) {
				if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) na(t, e), t = t.sibling;
				else Li(t, !1);
			}
			function na(e, t) {
				var n = e.alternate;
				if (n === null) Ai(e, !1);
				else switch (e.tag) {
					case 3:
						if (Fd = Md = !1, Ti(), ta(t, e), !Md && !Pd) {
							if (e = Td, e !== null) for (var r = 0; r < e.length; r += 3) oc(e[r], e[r + 1], e[r + 2]);
							sc(t.containerInfo), Fd = !0;
						}
						Td = null;
						break;
					case 5:
						ta(t, e);
						break;
					case 4:
						r = Md, Md = !1, ta(t, e), Md && (Pd = !0), Md = r;
						break;
					case 22:
						e.memoizedState === null && (n.memoizedState === null ? ta(t, e) : Ai(e, !1));
						break;
					case 30:
						r = Md;
						var i = Ti();
						Md = !1, ta(t, e), Md && (e.flags |= 4);
						var a = e.memoizedProps, o = e.stateNode;
						t = se(a, o), o = se(n.memoizedProps, o);
						var s = le(a.default, a.update);
						s === "none" ? n = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Ed = 0, n = Ii(e, n, t, o, s, a, !0), Ed !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && n ? (wa(e, e.memoizedProps.onUpdate), Td = i) : i !== null && (i.push.apply(i, Td), Td = i), Md = e.flags & 32 ? !0 : r;
						break;
					default: ta(t, e);
				}
			}
			function ra(e, t) {
				if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) Bi(e, t.alternate, t), t = t.sibling;
			}
			function ia(e, t) {
				for (e = e.child; e !== null;) {
					var n = e, r = t;
					switch (n.tag) {
						case 0:
						case 11:
						case 14:
						case 15:
							ii(4, n, n.return), ia(n, r);
							break;
						case 1:
							ci(n, n.return);
							var i = n.stateNode;
							typeof i.componentWillUnmount == "function" && oi(n, n.return, i), ia(n, r);
							break;
						case 27: El && r & 2 && kl(n.stateNode, n.type, n.memoizedProps);
						case 5:
							ci(n, n.return), n.tag !== 5 && n.tag !== 27 || fi(n), ia(n, r);
							break;
						case 6:
							fi(n);
							break;
						case 26:
							ci(n, n.return), fl && (i = n.stateNode, n.memoizedState !== null || i === null || Y || bl(i)), ia(n, r);
							break;
						case 22:
							n.memoizedState === null && ia(n, r);
							break;
						case 30:
							ci(n, n.return), ia(n, r);
							break;
						case 7: ci(n, n.return);
						default: ia(n, r);
					}
					e = e.sibling;
				}
			}
			function aa(e, t, n) {
				for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
					var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
					switch (a.tag) {
						case 0:
						case 11:
						case 15:
							aa(i, a, n), ri(4, a);
							break;
						case 1:
							if (aa(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
								i.componentDidMount();
							} catch (e) {
								I(r, r.return, e);
							}
							if (r = a, i = r.updateQueue, i !== null) {
								var c = r.stateNode;
								try {
									var l = i.shared.hiddenCallbacks;
									if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) kt(l[i], c);
								} catch (e) {
									I(r, r.return, e);
								}
							}
							s && o & 64 && ai(a), si(a, a.return);
							break;
						case 27: El && n & 2 && Ci(a);
						case 5:
							a.tag !== 5 && a.tag !== 27 || di(a), aa(i, a, n), s && r === null && o & 4 && hi(a), si(a, a.return);
							break;
						case 6:
							di(a);
							break;
						case 26:
							fl && (c = a.stateNode, a.memoizedState !== null || c === null || Dd || yl(ml(c.ownerDocument), a.type, c)), aa(i, a, n), s && r === null && o & 4 && hi(a), si(a, a.return);
							break;
						case 12:
							aa(i, a, n);
							break;
						case 31:
							aa(i, a, n), s && o & 4 && qi(i, a);
							break;
						case 13:
							aa(i, a, n), s && o & 4 && Ji(i, a);
							break;
						case 22:
							a.memoizedState === null && aa(i, a, n), si(a, a.return);
							break;
						case 30:
							aa(i, a, n), si(a, a.return);
							break;
						case 7: si(a, a.return);
						default: aa(i, a, n);
					}
					t = t.sibling;
				}
			}
			function oa(e, t) {
				var n = null;
				e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Be(n));
			}
			function sa(e, t) {
				e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Be(e));
			}
			function ca(e, t, n, r) {
				var i = (n & 335544064) === n;
				if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) la(e, t, n, r), t = t.sibling;
				else i && Fi(t);
			}
			function la(e, t, n, r) {
				var i = (n & 335544064) === n;
				i && t.alternate === null && t.return !== null && t.return.alternate !== null && M(t);
				var a = t.flags;
				switch (t.tag) {
					case 0:
					case 11:
					case 15:
						ca(e, t, n, r), a & 2048 && ri(9, t);
						break;
					case 1:
						ca(e, t, n, r);
						break;
					case 3:
						ca(e, t, n, r), i && ps && Fd && cc(e.containerInfo), a & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Be(e)));
						break;
					case 12:
						if (a & 2048) {
							ca(e, t, n, r), e = t.stateNode;
							try {
								var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
								typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
							} catch (e) {
								I(t, t.return, e);
							}
						} else ca(e, t, n, r);
						break;
					case 31:
					case 13:
						ca(e, t, n, r);
						break;
					case 23: break;
					case 22:
						o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && M(t), o._visibility & 2 ? ca(e, t, n, r) : (o._visibility |= 2, ua(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && M(s), o._visibility & 2 ? ca(e, t, n, r) : N(e, t)), a & 2048 && oa(s, t);
						break;
					case 24:
						ca(e, t, n, r), a & 2048 && sa(t.alternate, t);
						break;
					case 30:
						i && (i = t.alternate, i !== null && (Oi(i.child, !0), Oi(t.child, !0))), ca(e, t, n, r);
						break;
					default: ca(e, t, n, r);
				}
			}
			function ua(e, t, n, r, i) {
				for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
					var a = e, o = t, s = n, c = r, l = o.flags;
					switch (o.tag) {
						case 0:
						case 11:
						case 15:
							ua(a, o, s, c, i), ri(8, o);
							break;
						case 23: break;
						case 22:
							var u = o.stateNode;
							o.memoizedState === null ? (u._visibility |= 2, ua(a, o, s, c, i)) : u._visibility & 2 ? ua(a, o, s, c, i) : N(a, o), i && l & 2048 && oa(o.alternate, o);
							break;
						case 24:
							ua(a, o, s, c, i), i && l & 2048 && sa(o.alternate, o);
							break;
						default: ua(a, o, s, c, i);
					}
					t = t.sibling;
				}
			}
			function N(e, t) {
				if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
					var n = e, r = t, i = r.flags;
					switch (r.tag) {
						case 22:
							N(n, r), i & 2048 && oa(r.alternate, r);
							break;
						case 24:
							N(n, r), i & 2048 && sa(r.alternate, r);
							break;
						default: N(n, r);
					}
					t = t.sibling;
				}
			}
			function P(e, t, n) {
				if (e.subtreeFlags & zd) for (e = e.child; e !== null;) da(e, t, n), e = e.sibling;
			}
			function da(e, t, n) {
				switch (e.tag) {
					case 26:
						if (P(e, t, n), e.flags & zd) {
							if (e.memoizedState !== null) Tl(n, Rd, e.memoizedState, e.memoizedProps);
							else {
								var r = e.stateNode, i = e.type;
								e = e.memoizedProps, ((t & 335544128) === t || Ts(i, e)) && Os(n, r, i, e);
							}
						}
						break;
					case 5:
						P(e, t, n), e.flags & zd && (r = e.stateNode, i = e.type, e = e.memoizedProps, ((t & 335544128) === t || Ts(i, e)) && Os(n, r, i, e));
						break;
					case 3:
					case 4:
						fl ? (r = Rd, Rd = ml(e.stateNode.containerInfo), P(e, t, n), Rd = r) : P(e, t, n);
						break;
					case 22:
						e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = zd, zd = 16777216, P(e, t, n), zd = r) : P(e, t, n));
						break;
					case 30:
						(e.flags & zd) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto" && (i = e.stateNode, i.paired = null, wd === null && (wd = /* @__PURE__ */ new Map()), wd.set(r, i))), P(e, t, n);
						break;
					default: P(e, t, n);
				}
			}
			function fa(e) {
				var t = e.alternate;
				if (t !== null && (e = t.child, e !== null)) {
					t.child = null;
					do
						t = e.sibling, e.sibling = null, e = t;
					while (e !== null);
				}
			}
			function pa(e) {
				var t = e.deletions;
				if (e.flags & 16) {
					if (t !== null) for (var n = 0; n < t.length; n++) {
						var r = t[n];
						jd = r, ga(r, e);
					}
					fa(e);
				}
				if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) ma(e), e = e.sibling;
			}
			function ma(e) {
				switch (e.tag) {
					case 0:
					case 11:
					case 15:
						pa(e), e.flags & 2048 && ii(9, e, e.return);
						break;
					case 3:
					case 12:
						pa(e);
						break;
					case 22:
						var t = e.stateNode;
						e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ha(e)) : pa(e);
						break;
					default: pa(e);
				}
			}
			function ha(e) {
				var t = e.deletions;
				if (e.flags & 16) {
					if (t !== null) for (var n = 0; n < t.length; n++) {
						var r = t[n];
						jd = r, ga(r, e);
					}
					fa(e);
				}
				for (e = e.child; e !== null;) {
					switch (t = e, t.tag) {
						case 0:
						case 11:
						case 15:
							ii(8, t, t.return), ha(t);
							break;
						case 22:
							n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ha(t));
							break;
						default: ha(t);
					}
					e = e.sibling;
				}
			}
			function ga(e, t) {
				for (; jd !== null;) {
					var n = jd;
					switch (n.tag) {
						case 0:
						case 11:
						case 15:
							ii(8, n, t);
							break;
						case 23:
						case 22:
							if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
								var r = n.memoizedState.cachePool.pool;
								r != null && r.refCount++;
							}
							break;
						case 24: Be(n.memoizedState.cache);
					}
					if (r = n.child, r !== null) r.return = n, jd = r;
					else for (n = e; jd !== null;) {
						r = jd;
						var i = r.sibling, a = r.return;
						if (Wi(r), r === n) {
							jd = null;
							break;
						}
						if (i !== null) {
							i.return = a, jd = i;
							break;
						}
						jd = a;
					}
				}
			}
			function _a(e) {
				var t = gs(e);
				if (t != null) {
					if (typeof t.memoizedProps["data-testname"] != "string") throw Error(r(364));
					return t;
				}
				if (e = Ls(e), e === null) throw Error(r(362));
				return e.stateNode.current;
			}
			function va(e, t) {
				var n = e.tag;
				switch (t.$$typeof) {
					case Vd:
						if (e.type === t.value) return !0;
						break;
					case Hd:
						e: {
							for (t = t.value, e = [e, 0], n = 0; n < e.length;) {
								var i = e[n++], a = i.tag, o = e[n++], s = t[o];
								if (a !== 5 && a !== 26 && a !== 27 || !Bs(i)) {
									for (; s != null && va(i, s);) o++, s = t[o];
									if (o === t.length) {
										t = !0;
										break e;
									}
									for (i = i.child; i !== null;) e.push(i, o), i = i.sibling;
								}
							}
							t = !1;
						}
						return t;
					case Ud:
						if ((n === 5 || n === 26 || n === 27) && Vs(e.stateNode, t.value)) return !0;
						break;
					case Gd:
						if ((n === 5 || n === 6 || n === 26 || n === 27) && (e = zs(e), e !== null && 0 <= e.indexOf(t.value))) return !0;
						break;
					case Wd:
						if ((n === 5 || n === 26 || n === 27) && (e = e.memoizedProps["data-testname"], typeof e == "string" && e.toLowerCase() === t.value.toLowerCase())) return !0;
						break;
					default: throw Error(r(365));
				}
				return !1;
			}
			function ya(e) {
				switch (e.$$typeof) {
					case Vd: return "<" + (u(e.value) || "Unknown") + ">";
					case Hd: return ":has(" + (ya(e) || "") + ")";
					case Ud: return "[role=\"" + e.value + "\"]";
					case Gd: return "\"" + e.value + "\"";
					case Wd: return "[data-testname=\"" + e.value + "\"]";
					default: throw Error(r(365));
				}
			}
			function ba(e, t) {
				var n = [];
				e = [e, 0];
				for (var r = 0; r < e.length;) {
					var i = e[r++], a = i.tag, o = e[r++], s = t[o];
					if (a !== 5 && a !== 26 && a !== 27 || !Bs(i)) {
						for (; s != null && va(i, s);) o++, s = t[o];
						if (o === t.length) n.push(i);
						else for (i = i.child; i !== null;) e.push(i, o), i = i.sibling;
					}
				}
				return n;
			}
			function xa(e, t) {
				if (!Is) throw Error(r(363));
				e = _a(e), e = ba(e, t), t = [], e = Array.from(e);
				for (var n = 0; n < e.length;) {
					var i = e[n++], a = i.tag;
					if (a === 5 || a === 26 || a === 27) Bs(i) || t.push(i.stateNode);
					else for (i = i.child; i !== null;) e.push(i), i = i.sibling;
				}
				return t;
			}
			function Sa() {
				return X & 2 && Q !== 0 ? Q & -Q : z.T === null ? bs() : Qe();
			}
			function Ca() {
				if (of === 0) {
					if (!(Q & 536870912) || V) {
						var e = zl;
						zl <<= 1, !(zl & 3932160) && (zl = 262144), of = e;
					} else of = 536870912;
				}
				return e = G.current, e !== null && (e.flags |= 32), of;
			}
			function wa(e, t) {
				if (t != null) {
					var n = e.stateNode, r = n.ref;
					r === null && (r = n.ref = _c(se(e.memoizedProps, n))), wf === null && (wf = []), wf.push(t.bind(null, r));
				}
			}
			function Ta(e, t, n) {
				(e === Jd && (Yd === 2 || Yd === 9) || e.cancelPendingCommit !== null) && (ja(e, 0), ka(e, Q, of, !1)), te(e, n), X & 2 && e === Jd || (e === Jd && (!(X & 2) && (rf |= n), tf === 4 && ka(e, Q, of, !1)), We(e));
			}
			function Ea(e, t, n) {
				if (X & 6) throw Error(r(327));
				var i = !n && !(t & 127) && (t & e.expiredLanes) === 0 || _(e, t), a = i ? za(e, t) : La(e, t, !0), o = i;
				do {
					if (a === 0) {
						Qd && !i && ka(e, t, 0, !1);
						break;
					}
					if (n = e.current.alternate, o && !Oa(n)) a = La(e, t, !1), o = !1;
					else {
						if (a === 2) {
							if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
							else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
							if (s !== 0) {
								t = s;
								e: {
									var c = e;
									a = cf;
									var l = hs && c.current.memoizedState.isDehydrated;
									if (l && (ja(c, s).flags |= 256), s = La(c, s, !1), s !== 2 && s !== 6) {
										if ($d && !l) {
											c.errorRecoveryDisabledLanes |= o, rf |= o, a = 4;
											break e;
										}
										o = lf, lf = a, o !== null && (lf === null ? lf = o : lf.push.apply(lf, o));
									}
									a = s;
								}
								if (o = !1, a !== 2) continue;
							}
						}
						if (a === 1) {
							ja(e, 0), ka(e, t, 0, !0);
							break;
						}
						e: {
							switch (i = e, o = a, o) {
								case 0:
								case 1: throw Error(r(345));
								case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
								case 6:
									ka(i, t, of, !Zd);
									break e;
								case 2:
									lf = null;
									break;
								case 3:
								case 5: break;
								default: throw Error(r(329));
							}
							if ((t & 62914560) === t && (a = df + 300 - Gl(), 10 < a)) {
								if (ka(i, t, of, !Zd), g(i, 0, !0) !== 0) break e;
								yf = t, i.timeoutHandle = ls(Da.bind(null, i, n, lf, mf, uf, t, of, rf, sf, Zd, o, "Throttled", -0, 0), a);
								break e;
							}
							Da(i, n, lf, mf, uf, t, of, rf, sf, Zd, o, null, -0, 0);
						}
						break;
					}
				} while (1);
				We(e);
			}
			function Da(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
				e.timeoutHandle = ds;
				var m = t.subtreeFlags, h = (a & 335544064) === a;
				d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = Ds(), wd = null, da(t, a, d), h && ks(d, e.containerInfo), m = (a & 62914560) === a ? df - Gl() : (a & 4194048) === a ? ff - Gl() : 0, m = As(d, m), m !== null) ? (yf = a, e.cancelPendingCommit = m(Ka.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), ka(e, a, o, !l)) : Ka(e, t, a, n, r, i, o, s, c, l, u, d);
			}
			function Oa(e) {
				for (var t = e;;) {
					var n = t.tag;
					if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
						var i = n[r], a = i.getSnapshot;
						i = i.value;
						try {
							if (!tu(a(), i)) return !1;
						} catch {
							return !1;
						}
					}
					if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
					else {
						if (t === e) break;
						for (; t.sibling === null;) {
							if (t.return === null || t.return === e) return !0;
							t = t.return;
						}
						t.sibling.return = t.return, t = t.sibling;
					}
				}
				return !0;
			}
			function ka(e, t, n, r) {
				t = v(e, t), t &= ~af, t &= ~rf, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
				for (var i = t; 0 < i;) {
					var a = 31 - Fl(i), o = 1 << a;
					r[a] = -1, i &= ~o;
				}
				n !== 0 && x(e, n, t);
			}
			function Aa() {
				return X & 6 ? !0 : (Ge(0, !1), !1);
			}
			function F() {
				if (Z !== null) {
					if (Yd === 0) var e = Z.return;
					else e = Z, Du = Eu = null, Jt(e), Xu = null, Zu = 0, e = Z;
					for (; e !== null;) ni(e.alternate, e), e = e.return;
					Z = null;
				}
			}
			function ja(e, t) {
				var n = e.timeoutHandle;
				return n !== ds && (e.timeoutHandle = ds, us(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), yf = 0, F(), Jd = e, Z = n = fo(e.current, null), Q = t, Yd = 0, Xd = null, Zd = !1, Qd = _(e, t), $d = !1, sf = of = af = rf = nf = tf = 0, lf = cf = null, uf = !1, ef = v(e, t), ht(), n;
			}
			function Ma(e, t) {
				q = null, z.H = md, t === Gu || t === qu ? (t = lt(), Yd = 3) : t === Ku ? (t = lt(), Yd = 4) : Yd = t === yd ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Xd = t, Z === null && (tf = 1, ar(e, he(t, e.current)));
			}
			function Na() {
				var e = G.current;
				return e === null ? !0 : (Q & 4194048) === Q ? K === null : (Q & 62914560) === Q || Q & 536870912 ? e === K : !1;
			}
			function Pa() {
				var e = z.H;
				return z.H = md, e === null ? md : e;
			}
			function Fa() {
				var e = z.A;
				return z.A = Bd, e;
			}
			function Ia() {
				tf = 4, Zd || (Q & 4194048) !== Q && G.current !== null || (Qd = !0), !(nf & 0x7ffffff) && !(rf & 0x7ffffff) || Jd === null || ka(Jd, Q, of, !1);
			}
			function La(e, t, n) {
				var r = X;
				X |= 2;
				var i = Pa(), a = Fa();
				(Jd !== e || Q !== t) && (mf = null, ja(e, t)), t = !1;
				var o = tf;
				e: do
					try {
						if (Yd !== 0 && Z !== null) {
							var s = Z, c = Xd;
							switch (Yd) {
								case 8:
									F(), o = 6;
									break e;
								case 3:
								case 2:
								case 9:
								case 6:
									G.current === null && (t = !0);
									var l = Yd;
									if (Yd = 0, Xd = null, Ua(e, s, c, l), n && Qd) {
										o = 0;
										break e;
									}
									break;
								default: l = Yd, Yd = 0, Xd = null, Ua(e, s, c, l);
							}
						}
						Ra(), o = tf;
						break;
					} catch (t) {
						Ma(e, t);
					}
				while (1);
				return t && e.shellSuspendCounter++, Du = Eu = null, X = r, z.H = i, z.A = a, Z === null && (Jd = null, Q = 0, ht()), o;
			}
			function Ra() {
				for (; Z !== null;) Va(Z);
			}
			function za(e, t) {
				var n = X;
				X |= 2;
				var i = Pa(), a = Fa();
				Jd !== e || Q !== t ? (mf = null, pf = Gl() + 500, ja(e, t)) : Qd = _(e, t);
				e: do
					try {
						if (Yd !== 0 && Z !== null) {
							t = Z;
							var o = Xd;
							t: switch (Yd) {
								case 1:
									Yd = 0, Xd = null, Ua(e, t, o, 1);
									break;
								case 2:
								case 9:
									if (ot(o)) {
										Yd = 0, Xd = null, Ha(t);
										break;
									}
									t = function() {
										Yd !== 2 && Yd !== 9 || Jd !== e || (Yd = 7), We(e);
									}, o.then(t, t);
									break e;
								case 3:
									Yd = 7;
									break e;
								case 4:
									Yd = 5;
									break e;
								case 7:
									ot(o) ? (Yd = 0, Xd = null, Ha(t)) : (Yd = 0, Xd = null, Ua(e, t, o, 7));
									break;
								case 5:
									var s = null;
									switch (Z.tag) {
										case 26: s = Z.memoizedState;
										case 5:
										case 27:
											var c = Z, l = c.type, u = c.pendingProps;
											if (s ? wl(s) : Es(c.stateNode, l, u)) {
												Yd = 0, Xd = null;
												var d = c.sibling;
												if (d !== null) Z = d;
												else {
													var f = c.return;
													f === null ? Z = null : (Z = f, Wa(f));
												}
												break t;
											}
									}
									Yd = 0, Xd = null, Ua(e, t, o, 5);
									break;
								case 6:
									Yd = 0, Xd = null, Ua(e, t, o, 6);
									break;
								case 8:
									F(), tf = 6;
									break e;
								default: throw Error(r(462));
							}
						}
						Ba();
						break;
					} catch (t) {
						Ma(e, t);
					}
				while (1);
				return Du = Eu = null, z.H = i, z.A = a, X = n, Z === null ? (Jd = null, Q = 0, ht(), tf) : 0;
			}
			function Ba() {
				for (; Z !== null && !Ul();) Va(Z);
			}
			function Va(e) {
				var t = Hr(e.alternate, e, ef);
				e.memoizedProps = e.pendingProps, t === null ? Wa(e) : Z = t;
			}
			function Ha(e) {
				var t = e, n = t.alternate;
				switch (t.tag) {
					case 15:
					case 0:
						t = Cr(n, t, t.pendingProps, t.type, void 0, Q);
						break;
					case 11:
						t = Cr(n, t, t.pendingProps, t.type.render, t.ref, Q);
						break;
					case 5:
						Jt(t);
						var r = t;
						hs && r === bu && (V ? (Te(r), r.tag === 5 && r.stateNode != null && (xu = r.stateNode)) : (Te(r), V = !0));
					default: ni(n, t), t = Z = po(t, ef), t = Hr(n, t, ef);
				}
				e.memoizedProps = e.pendingProps, t === null ? Wa(e) : Z = t;
			}
			function Ua(e, t, n, r) {
				Du = Eu = null, Jt(t), Xu = null, Zu = 0;
				var i = t.return;
				try {
					if (ur(e, i, t, n, Q)) {
						tf = 1, ar(e, he(n, e.current)), Z = null;
						return;
					}
				} catch (t) {
					if (i !== null) throw Z = i, t;
					tf = 1, ar(e, he(n, e.current)), Z = null;
					return;
				}
				t.flags & 32768 ? (V || r === 1 ? e = !0 : Qd || Q & 536870912 ? e = !1 : (Zd = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = G.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Ga(t, e)) : Wa(t);
			}
			function Wa(e) {
				var t = e;
				do {
					if (t.flags & 32768) {
						Ga(t, Zd);
						return;
					}
					e = t.return;
					var n = ei(t.alternate, t, ef);
					if (n !== null) {
						Z = n;
						return;
					}
					if (t = t.sibling, t !== null) {
						Z = t;
						return;
					}
					Z = t = e;
				} while (t !== null);
				tf === 0 && (tf = 5);
			}
			function Ga(e, t) {
				do {
					var n = ti(e.alternate, e);
					if (n !== null) {
						n.flags &= 32767, Z = n;
						return;
					}
					if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
						Z = e;
						return;
					}
					Z = e = n;
				} while (e !== null);
				tf = 6, Z = null;
			}
			function Ka(e, t, n, i, a, o, s, c, l, u, d, f) {
				e.cancelPendingCommit = null;
				do
					eo();
				while (gf !== 0);
				if (X & 6) throw Error(r(327));
				if (t !== null) {
					if (t === e.current) throw Error(r(177));
					e === Jd && (Z = Jd = null, Q = 0), vf = t, _f = e, yf = n, xf = a, Sf = i, qa(e, t, n, s, c, l, f);
				}
			}
			function qa(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (bf = s, s |= nd, ne(e, n, s, r, i, a), wf = null, (n & 335544064) === n ? (Tf = He(e), r = 10262) : (Tf = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, co(Jl, function() {
					return to(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), Cd = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = z.T, z.T = null, i = ys(), vs(2), a = X, X |= 4;
					try {
						Ri(e, t, n);
					} finally {
						X = a, vs(i), z.T = r;
					}
				}
				gf = 1, Cd ? Cf = mc(o, e.containerInfo, Tf, Xa, Za, Ya, Qa, to, Ja, null, null) : (Xa(), Za(), Qa());
			}
			function Ja(e) {
				gf !== 0 && (0, _f.onRecoverableError)(e, { componentStack: null });
			}
			function Ya() {
				gf === 3 && (gf = 0, na(vf, _f), gf = 4);
			}
			function Xa() {
				if (gf === 1) {
					gf = 0;
					var e = _f, t = vf, n = yf, r = !!(t.flags & 13878);
					if (t.subtreeFlags & 13878 || r) {
						r = z.T, z.T = null;
						var i = ys();
						vs(2);
						var a = X;
						X |= 4;
						try {
							Nd = Pd = !1, Qi(t, e, n), rs(e.containerInfo);
						} finally {
							X = a, vs(i), z.T = r;
						}
					}
					e.current = t, gf = 2;
				}
			}
			function Za() {
				if (gf === 2) {
					gf = 0;
					var e = _f, t = vf, n = !!(t.flags & 8772);
					if (t.subtreeFlags & 8772 || n) {
						n = z.T, z.T = null;
						var r = ys();
						vs(2);
						var i = X;
						X |= 4;
						try {
							Bi(e, t.alternate, t);
						} finally {
							X = i, vs(r), z.T = n;
						}
					}
					gf = 3;
				}
			}
			function Qa() {
				if (gf === 4 || gf === 3) {
					gf = 0;
					var e = Cf;
					Cf = null, Wl();
					var t = _f, n = vf, r = yf, i = Sf, a = (r & 335544064) === r ? 10262 : 10256;
					if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? gf = 5 : (gf = 0, vf = _f = null, $a(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (hf = null), ae(r), n = n.stateNode, $l && typeof $l.onCommitFiberRoot == "function") try {
						$l.onCommitFiberRoot(Ql, n, void 0, (n.current.flags & 128) == 128);
					} catch {}
					if (i !== null) {
						n = z.T, a = ys(), vs(2), z.T = null;
						try {
							for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
								var c = i[s];
								o(c.value, { componentStack: c.stack });
							}
						} finally {
							z.T = n, vs(a);
						}
					}
					if (i = wf, o = Tf, Tf = null, i !== null && (wf = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && gc(e, n);
					yf & 3 && eo(), We(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Df ? Ef++ : (Ef = 0, Df = t) : (Ef = 0, Df = null), hs && il(), Ge(0, !1);
				}
			}
			function $a(e, t) {
				(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Be(t)));
			}
			function eo() {
				return Cf !== null && (hc(Cf), Cf = null), Xa(), Za(), Qa(), to();
			}
			function to() {
				if (gf !== 5) return !1;
				var e = _f, t = bf;
				bf = 0;
				var n = ae(yf), i = 32 > n ? 32 : n;
				n = z.T;
				var a = ys();
				try {
					vs(i), z.T = null, i = xf, xf = null;
					var o = _f, s = yf;
					if (gf = 0, vf = _f = null, yf = 0, X & 6) throw Error(r(331));
					var c = X;
					if (X |= 4, ma(o.current), la(o, o.current, s, i), X = c, Ge(0, !1), $l && typeof $l.onPostCommitFiberRoot == "function") try {
						$l.onPostCommitFiberRoot(Ql, o);
					} catch {}
					return !0;
				} finally {
					vs(a), z.T = n, $a(e, t);
				}
			}
			function no(e, t, n) {
				t = he(n, t), t = sr(e.stateNode, t, 2), e = wt(e, t, 2), e !== null && (te(e, 2), We(e));
			}
			function I(e, t, n) {
				if (e.tag === 3) no(e, e, n);
				else for (; t !== null;) {
					if (t.tag === 3) {
						no(t, e, n);
						break;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (hf === null || !hf.has(r))) {
							e = he(n, e), n = cr(2), r = wt(t, n, 2), r !== null && (lr(n, r, t, e), te(r, 2), We(r));
							break;
						}
					}
					t = t.return;
				}
			}
			function ro(e, t, n) {
				var r = e.pingCache;
				if (r === null) {
					r = e.pingCache = new qd();
					var i = /* @__PURE__ */ new Set();
					r.set(t, i);
				} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
				i.has(n) || ($d = !0, i.add(n), e = io.bind(null, e, t, n), t.then(e, e));
			}
			function io(e, t, n) {
				var r = e.pingCache;
				r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Jd === e && (Q & n) === n && ((tf === 4 || tf === 3 && (Q & 62914560) === Q && 300 > Gl() - df) && !(X & 2) ? ja(e, 0) : af |= n, sf === Q && (sf = 0)), We(e);
			}
			function ao(e, t) {
				t === 0 && (t = b()), e = vt(e, t), e !== null && (te(e, t), We(e));
			}
			function oo(e) {
				var t = e.memoizedState, n = 0;
				t !== null && (n = t.retryLane), ao(e, n);
			}
			function so(e, t) {
				var n = 0;
				switch (e.tag) {
					case 31:
					case 13:
						var i = e.stateNode, a = e.memoizedState;
						a !== null && (n = a.retryLane);
						break;
					case 19:
						i = e.stateNode;
						break;
					case 22:
						i = e.stateNode._retryCache;
						break;
					default: throw Error(r(314));
				}
				i !== null && i.delete(t), ao(e, n);
			}
			function co(e, t) {
				return Vl(e, t);
			}
			function lo(e, t, n, r) {
				this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
			}
			function uo(e) {
				return e = e.prototype, !(!e || !e.isReactComponent);
			}
			function fo(e, n) {
				var r = e.alternate;
				return r === null ? (r = t(e.tag, n, e.key, e.mode), r.elementType = e.elementType, r.type = e.type, r.stateNode = e.stateNode, r.alternate = e, e.alternate = r) : (r.pendingProps = n, r.type = e.type, r.flags = 0, r.subtreeFlags = 0, r.deletions = null), r.flags = e.flags & 0x47f00000, r.childLanes = e.childLanes, r.lanes = e.lanes, r.child = e.child, r.memoizedProps = e.memoizedProps, r.memoizedState = e.memoizedState, r.updateQueue = e.updateQueue, n = e.dependencies, r.dependencies = n === null ? null : {
					lanes: n.lanes,
					firstContext: n.firstContext
				}, r.sibling = e.sibling, r.index = e.index, r.ref = e.ref, r.refCleanup = e.refCleanup, r;
			}
			function po(e, t) {
				e.flags &= 0x47f00002;
				var n = e.alternate;
				return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
					lanes: t.lanes,
					firstContext: t.firstContext
				}), e;
			}
			function mo(e, n, i, a, o, s) {
				var c = 0;
				if (a = e, typeof a == "function") uo(a) && (c = 1);
				else if (typeof a == "string") c = fl && El ? pl(e, i, gu.current) ? 26 : Al(e) ? 27 : 5 : fl ? pl(e, i, gu.current) ? 26 : 5 : El && Al(e) ? 27 : 5;
				else e: switch (a) {
					case Ho: return e = t(31, i, n, o), e.elementType = Ho, e.lanes = s, e;
					case Mo: return ho(i.children, o, s, n);
					case No:
						c = 8, o |= 24;
						break;
					case Po: return e = t(12, i, n, o | 2), e.elementType = Po, e.lanes = s, e;
					case Ro: return e = t(13, i, n, o), e.elementType = Ro, e.lanes = s, e;
					case zo: return e = t(19, i, n, o), e.elementType = zo, e.lanes = s, e;
					case Uo:
					case Go: return e = o | 32, e = t(30, i, n, e), e.elementType = Go, e.lanes = s, e.stateNode = {
						autoName: null,
						paired: null,
						clones: null,
						ref: null
					}, e;
					default:
						if (typeof a == "object" && a) switch (a.$$typeof) {
							case Io:
								c = 10;
								break e;
							case Fo:
								c = 9;
								break e;
							case Lo:
								c = 11;
								break e;
							case Bo:
								c = 14;
								break e;
							case Vo:
								c = 16, a = null;
								break e;
						}
						c = 29, i = Error(r(130, e === null ? "null" : typeof e, "")), a = null;
				}
				return n = t(c, i, n, o), n.elementType = e, n.type = a, n.lanes = s, n;
			}
			function ho(e, n, r, i) {
				return e = t(7, e, i, n), e.lanes = r, e;
			}
			function go(e, n, r) {
				return e = t(6, e, null, n), e.lanes = r, e;
			}
			function _o(e) {
				var n = t(18, null, null, 0);
				return n.stateNode = e, n;
			}
			function vo(e, n, r) {
				return n = t(4, e.children === null ? [] : e.children, e.key, n), n.lanes = r, n.stateNode = {
					containerInfo: e.containerInfo,
					pendingChildren: null,
					implementation: e.implementation
				}, n;
			}
			function yo(e, t, n, r, i, a, o, s, c) {
				this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = ds, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ee(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ee(0), this.hiddenUpdates = ee(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
			}
			function bo(e, n, r, i, a, o, s, c, l, u, d, f) {
				return e = new yo(e, n, r, s, l, u, d, f, c), n = 1, o === !0 && (n |= 24), o = t(3, null, null, n), e.current = o, o.stateNode = e, n = ze(), n.refCount++, e.pooledCache = n, n.refCount++, o.memoizedState = {
					element: i,
					isDehydrated: r,
					cache: n
				}, xt(o), e;
			}
			function xo(e) {
				return e ? (e = Pl, e) : Pl;
			}
			function So(e) {
				var t = e._reactInternals;
				if (t === void 0) throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
				return e = o(t), e = e === null ? null : s(e), e === null ? null : $o(e.stateNode);
			}
			function Co(e, t, n, r, i, a) {
				i = xo(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ct(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = wt(e, r, t), n !== null && (Ta(n, e, t), Tt(n, e, t));
			}
			function wo(e, t) {
				if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
					var n = e.retryLane;
					e.retryLane = n !== 0 && n < t ? n : t;
				}
			}
			function To(e, t) {
				wo(e, t), (e = e.alternate) && wo(e, t);
			}
			var L = {}, Eo = E.default, Do = tn.default, Oo = Object.assign, ko = Symbol.for("react.element"), Ao = Symbol.for("react.transitional.element"), jo = Symbol.for("react.portal"), Mo = Symbol.for("react.fragment"), No = Symbol.for("react.strict_mode"), Po = Symbol.for("react.profiler"), Fo = Symbol.for("react.consumer"), Io = Symbol.for("react.context"), Lo = Symbol.for("react.forward_ref"), Ro = Symbol.for("react.suspense"), zo = Symbol.for("react.suspense_list"), Bo = Symbol.for("react.memo"), Vo = Symbol.for("react.lazy"), Ho = Symbol.for("react.activity"), Uo = Symbol.for("react.legacy_hidden"), Wo = Symbol.for("react.memo_cache_sentinel"), Go = Symbol.for("react.view_transition"), R = Symbol.for("react.recoverable"), Ko = Symbol.iterator, qo = Symbol.for("react.optimistic_key"), Jo = Symbol.for("react.client.reference"), Yo = Array.isArray, z = Eo.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Xo = e.rendererVersion, Zo = e.rendererPackageName, Qo = e.extraDevToolsConfig, $o = e.getPublicInstance, es = e.getRootHostContext, ts = e.getChildHostContext, ns = e.prepareForCommit, rs = e.resetAfterCommit, is = e.createInstance;
			e.cloneMutableInstance;
			var as = e.appendInitialChild, os = e.finalizeInitialChildren, ss = e.shouldSetTextContent, cs = e.createTextInstance;
			e.cloneMutableTextInstance;
			var ls = e.scheduleTimeout, us = e.cancelTimeout, ds = e.noTimeout, fs = e.isPrimaryRenderer;
			e.warnsIfNotActing;
			var ps = e.supportsMutation, ms = e.supportsPersistence, hs = e.supportsHydration, gs = e.getInstanceFromNode;
			e.beforeActiveInstanceBlur;
			var _s = e.preparePortalMount;
			e.prepareScopeUpdate, e.getInstanceFromScope;
			var vs = e.setCurrentUpdatePriority, ys = e.getCurrentUpdatePriority, bs = e.resolveUpdatePriority;
			e.trackSchedulerEvent, e.resolveEventType, e.resolveEventTimeStamp;
			var xs = e.shouldAttemptEagerTransition, Ss = e.detachDeletedInstance;
			e.requestPostPaintCallback;
			var Cs = e.maySuspendCommit, ws = e.maySuspendCommitOnUpdate, Ts = e.maySuspendCommitInSyncRender, Es = e.preloadInstance, Ds = e.startSuspendingCommit, Os = e.suspendInstance, ks = e.suspendOnActiveViewTransition, As = e.waitForCommitToBeReady;
			e.getSuspendedCommitReason;
			var js = e.NotPendingTransition, Ms = e.HostTransitionContext, Ns = e.resetFormInstance;
			e.bindToConsole;
			var Ps = e.supportsMicrotasks, Fs = e.scheduleMicrotask, Is = e.supportsTestSelectors, Ls = e.findFiberRoot, Rs = e.getBoundingRect, zs = e.getTextContent, Bs = e.isHiddenSubtree, Vs = e.matchAccessibilityRole, Hs = e.setFocusIfFocusable, Us = e.setupIntersectionObserver, Ws = e.appendChild, Gs = e.appendChildToContainer, Ks = e.commitTextUpdate, qs = e.commitMount, Js = e.commitUpdate, Ys = e.insertBefore, Xs = e.insertInContainerBefore, Zs = e.removeChild, Qs = e.removeChildFromContainer, $s = e.resetTextContent, ec = e.hideInstance, tc = e.hideTextInstance, nc = e.unhideInstance, rc = e.unhideTextInstance, ic = e.applyViewTransitionName, ac = e.restoreViewTransitionName, oc = e.cancelViewTransitionName, sc = e.cancelRootViewTransitionName, cc = e.restoreRootViewTransitionName;
			e.cloneRootViewTransitionContainer, e.removeRootViewTransitionClone;
			var lc = e.measureInstance, uc = e.measureClonedInstance, dc = e.wasInstanceInViewport, fc = e.hasInstanceChanged, pc = e.hasInstanceAffectedParent, mc = e.startViewTransition;
			e.startGestureTransition;
			var hc = e.stopViewTransition, gc = e.addViewTransitionFinishedListener;
			e.getCurrentGestureOffset;
			var _c = e.createViewTransitionInstance, vc = e.clearContainer, yc = e.createFragmentInstance, bc = e.updateFragmentInstanceFiber, xc = e.commitNewChildToFragmentInstance, Sc = e.deleteChildFromFragmentInstance, Cc = e.cloneInstance, wc = e.createContainerChildSet, Tc = e.appendChildToContainerChildSet, Ec = e.finalizeContainerChildren, Dc = e.replaceContainerChildren, Oc = e.cloneHiddenInstance, kc = e.cloneHiddenTextInstance, Ac = e.isSuspenseInstancePending, jc = e.isSuspenseInstanceFallback, Mc = e.getSuspenseInstanceFallbackErrorDetails, Nc = e.registerSuspenseInstanceRetry, Pc = e.canHydrateFormStateMarker, Fc = e.isFormStateMarkerMatching, Ic = e.getNextHydratableSibling, Lc = e.getNextHydratableSiblingAfterSingleton, Rc = e.getFirstHydratableChild, zc = e.getFirstHydratableChildWithinContainer, Bc = e.getFirstHydratableChildWithinActivityInstance, Vc = e.getFirstHydratableChildWithinSuspenseInstance, Hc = e.getFirstHydratableChildWithinSingleton, Uc = e.canHydrateInstance, Wc = e.canHydrateTextInstance, Gc = e.canHydrateActivityInstance, Kc = e.canHydrateSuspenseInstance, qc = e.hydrateInstance, Jc = e.hydrateTextInstance, Yc = e.hydrateActivityInstance, Xc = e.hydrateSuspenseInstance, Zc = e.getNextHydratableInstanceAfterActivityInstance, Qc = e.getNextHydratableInstanceAfterSuspenseInstance, $c = e.commitHydratedInstance, el = e.commitHydratedContainer, tl = e.commitHydratedActivityInstance, nl = e.commitHydratedSuspenseInstance, rl = e.finalizeHydratedChildren, il = e.flushHydrationEvents;
			e.clearActivityBoundary;
			var al = e.clearSuspenseBoundary;
			e.clearActivityBoundaryFromContainer;
			var ol = e.clearSuspenseBoundaryFromContainer, sl = e.hideDehydratedBoundary, cl = e.unhideDehydratedBoundary, ll = e.shouldDeleteUnhydratedTailInstances;
			e.diffHydratedPropsForDevWarnings, e.diffHydratedTextForDevWarnings, e.describeHydratableInstanceForDevWarnings;
			var ul = e.validateHydratableInstance, dl = e.validateHydratableTextInstance, fl = e.supportsResources, pl = e.isHostHoistableType, ml = e.getHoistableRoot, hl = e.getResource, gl = e.acquireResource, _l = e.releaseResource, vl = e.hydrateHoistable, yl = e.mountHoistable, bl = e.unmountHoistable, xl = e.createHoistableInstance, Sl = e.prepareToCommitHoistables, Cl = e.mayResourceSuspendCommit, wl = e.preloadResource, Tl = e.suspendResource, El = e.supportsSingletons, Dl = e.resolveSingletonInstance, Ol = e.acquireSingletonInstance, kl = e.releaseSingletonInstance, Al = e.isHostSingletonType, jl = e.isSingletonScope, Ml = [], Nl = -1, Pl = {}, Fl = Math.clz32 ? Math.clz32 : m, Il = Math.log, Ll = Math.LN2, Rl = 256, zl = 262144, Bl = 4194304, Vl = Do.unstable_scheduleCallback, Hl = Do.unstable_cancelCallback, Ul = Do.unstable_shouldYield, Wl = Do.unstable_requestPaint, Gl = Do.unstable_now, Kl = Do.unstable_ImmediatePriority, ql = Do.unstable_UserBlockingPriority, Jl = Do.unstable_NormalPriority, Yl = Do.unstable_IdlePriority, Xl = Do.log, Zl = Do.unstable_setDisableYieldValue, Ql = null, $l = null, eu = 0, tu = typeof Object.is == "function" ? Object.is : ue, nu = typeof reportError == "function" ? reportError : function(e) {
				if (typeof window == "object" && typeof window.ErrorEvent == "function") {
					var t = new window.ErrorEvent("error", {
						bubbles: !0,
						cancelable: !0,
						message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
						error: e
					});
					if (!window.dispatchEvent(t)) return;
				} else if (typeof process == "object" && typeof process.emit == "function") {
					process.emit("uncaughtException", e);
					return;
				}
				console.error(e);
			}, ru = Object.prototype.hasOwnProperty, iu, au, ou = !1, su = /* @__PURE__ */ new WeakMap(), cu = [], lu = 0, B = null, uu = 0, du = [], fu = 0, pu = null, mu = 1, hu = "", gu = d(null), _u = d(null), vu = d(null), yu = d(null), bu = null, xu = null, V = !1, Su = null, Cu = !1, wu = Error(r(519)), Tu = d(null), Eu = null, Du = null, Ou = typeof AbortController < "u" ? AbortController : function() {
				var e = [], t = this.signal = {
					aborted: !1,
					addEventListener: function(t, n) {
						e.push(n);
					}
				};
				this.abort = function() {
					t.aborted = !0, e.forEach(function(e) {
						return e();
					});
				};
			}, ku = Do.unstable_scheduleCallback, Au = Do.unstable_NormalPriority, ju = {
				$$typeof: Io,
				Consumer: null,
				Provider: null,
				_currentValue: null,
				_currentValue2: null,
				_threadCount: 0
			}, Mu = null, Nu = null, Pu = null, Fu = !1, Iu = !1, Lu = !1, Ru = 0, zu = null, Bu = 0, Vu = 0, Hu = null, Uu = z.S;
			z.S = function(e, t) {
				if (ff = Gl(), typeof t == "object" && t && typeof t.then == "function" && $e(e, t), Mu !== null) for (var n = Nu; n !== null;) Ve(n, Mu), n = n.next;
				if (n = e.types, n != null) {
					for (var r = Nu; r !== null;) Ve(r, n), r = r.next;
					if (Vu !== 0) {
						r = Mu, r === null && (r = Mu = []);
						for (var i = 0; i < n.length; i++) {
							var a = n[i];
							r.indexOf(a) === -1 && r.push(a);
						}
					}
				}
				Uu !== null && Uu(e, t);
			};
			var Wu = d(null), Gu = Error(r(460)), Ku = Error(r(474)), qu = Error(r(542)), Ju = { then: function() {} }, Yu = null, Xu = null, Zu = 0, Qu = mt(!0), $u = mt(!1), ed = [], td = 0, nd = 0, rd = !1, H = !1, U = d(null), W = d(0), G = d(null), K = null, id = d(0), ad = 0, q = null, J = null, od = null, sd = !1, cd = !1, ld = !1, ud = 0, dd = 0, fd = null, pd = 0, md = {
				readContext: Ie,
				use: Qt,
				useCallback: O,
				useContext: O,
				useEffect: O,
				useImperativeHandle: O,
				useLayoutEffect: O,
				useInsertionEffect: O,
				useMemo: O,
				useReducer: O,
				useRef: O,
				useState: O,
				useDebugValue: O,
				useDeferredValue: O,
				useTransition: O,
				useSyncExternalStore: O,
				useId: O,
				useHostTransitionStatus: O,
				useFormState: O,
				useActionState: O,
				useOptimistic: O,
				useMemoCache: O,
				useCacheRefresh: O,
				useEffectEvent: O
			}, hd = {
				readContext: Ie,
				use: Qt,
				useCallback: function(e, t) {
					return Yt().memoizedState = [e, t === void 0 ? null : t], e;
				},
				useContext: Ie,
				useEffect: kn,
				useImperativeHandle: function(e, t, n) {
					n = n == null ? null : n.concat([e]), Dn(4194308, 4, Fn.bind(null, t, e), n);
				},
				useLayoutEffect: function(e, t) {
					return Dn(4194308, 4, e, t);
				},
				useInsertionEffect: function(e, t) {
					Dn(4, 2, e, t);
				},
				useMemo: function(e, t) {
					var n = Yt();
					t = t === void 0 ? null : t;
					var r = e();
					if (ld) {
						oe(!0);
						try {
							e();
						} finally {
							oe(!1);
						}
					}
					return n.memoizedState = [r, t], r;
				},
				useReducer: function(e, t, n) {
					var r = Yt();
					if (n !== void 0) {
						var i = n(t);
						if (ld) {
							oe(!0);
							try {
								n(t);
							} finally {
								oe(!1);
							}
						}
					} else i = t;
					return r.memoizedState = r.baseState = i, e = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: e,
						lastRenderedState: i
					}, r.queue = e, e = e.dispatch = Jn.bind(null, q, e), [r.memoizedState, e];
				},
				useRef: function(e) {
					var t = Yt();
					return e = { current: e }, t.memoizedState = e;
				},
				useState: function(e) {
					e = dn(e);
					var t = e.queue, n = Yn.bind(null, q, t);
					return t.dispatch = n, [e.memoizedState, n];
				},
				useDebugValue: Ln,
				useDeferredValue: function(e, t) {
					return Bn(Yt(), e, t);
				},
				useTransition: function() {
					var e = dn(!1);
					return e = Hn.bind(null, q, e.queue, !0, !1), Yt().memoizedState = e, [!1, e];
				},
				useSyncExternalStore: function(e, t, n) {
					var i = q, a = Yt();
					if (V) {
						if (n === void 0) throw Error(r(407));
						n = n();
					} else {
						if (n = t(), Jd === null) throw Error(r(349));
						Q & 127 || on(i, t, n);
					}
					a.memoizedState = n;
					var o = {
						value: n,
						getSnapshot: t
					};
					return a.queue = o, kn(cn.bind(null, i, o, e), [e]), i.flags |= 2048, Tn(9, { destroy: void 0 }, sn.bind(null, i, o, n, t), null), n;
				},
				useId: function() {
					var e = Yt(), t = Jd.identifierPrefix;
					if (V) {
						var n = hu, r = mu;
						n = (r & ~(1 << 32 - Fl(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = ud++, 0 < n && (t += "H" + n.toString(32)), t += "_";
					} else n = pd++, t = "_" + t + "r_" + n.toString(32) + "_";
					return e.memoizedState = t;
				},
				useHostTransitionStatus: Wn,
				useFormState: bn,
				useActionState: bn,
				useOptimistic: function(e) {
					var t = Yt();
					t.memoizedState = t.baseState = e;
					var n = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: null,
						lastRenderedState: null
					};
					return t.queue = n, t = Zn.bind(null, q, !0, n), n.dispatch = t, [e, t];
				},
				useMemoCache: $t,
				useCacheRefresh: function() {
					return Yt().memoizedState = qn.bind(null, q);
				},
				useEffectEvent: function(e) {
					var t = Yt(), n = { impl: e };
					return t.memoizedState = n, function() {
						if (X & 2) throw Error(r(440));
						return n.impl.apply(void 0, arguments);
					};
				}
			}, gd = {
				readContext: Ie,
				use: Qt,
				useCallback: Rn,
				useContext: Ie,
				useEffect: An,
				useImperativeHandle: In,
				useInsertionEffect: Nn,
				useLayoutEffect: Pn,
				useMemo: zn,
				useReducer: A,
				useRef: En,
				useState: function() {
					return A(en);
				},
				useDebugValue: Ln,
				useDeferredValue: function(e, t) {
					return Vn(k(), J.memoizedState, e, t);
				},
				useTransition: function() {
					var e = A(en)[0], t = k().memoizedState;
					return [typeof e == "boolean" ? e : Zt(e), t];
				},
				useSyncExternalStore: an,
				useId: Gn,
				useHostTransitionStatus: Wn,
				useFormState: xn,
				useActionState: xn,
				useOptimistic: function(e, t) {
					return fn(k(), J, e, t);
				},
				useMemoCache: $t,
				useCacheRefresh: Kn,
				useEffectEvent: Mn
			}, _d = {
				readContext: Ie,
				use: Qt,
				useCallback: Rn,
				useContext: Ie,
				useEffect: An,
				useImperativeHandle: In,
				useInsertionEffect: Nn,
				useLayoutEffect: Pn,
				useMemo: zn,
				useReducer: rn,
				useRef: En,
				useState: function() {
					return rn(en);
				},
				useDebugValue: Ln,
				useDeferredValue: function(e, t) {
					var n = k();
					return J === null ? Bn(n, e, t) : Vn(n, J.memoizedState, e, t);
				},
				useTransition: function() {
					var e = rn(en)[0], t = k().memoizedState;
					return [typeof e == "boolean" ? e : Zt(e), t];
				},
				useSyncExternalStore: an,
				useId: Gn,
				useHostTransitionStatus: Wn,
				useFormState: wn,
				useActionState: wn,
				useOptimistic: function(e, t) {
					var n = k();
					return J === null ? (n.baseState = e, [e, n.queue.dispatch]) : fn(n, J, e, t);
				},
				useMemoCache: $t,
				useCacheRefresh: Kn,
				useEffectEvent: Mn
			}, vd = {
				enqueueSetState: function(e, t, n) {
					e = e._reactInternals;
					var r = Sa(), i = Ct(r);
					i.payload = t, n != null && (i.callback = n), t = wt(e, i, r), t !== null && (Ta(t, e, r), Tt(t, e, r));
				},
				enqueueReplaceState: function(e, t, n) {
					e = e._reactInternals;
					var r = Sa(), i = Ct(r);
					i.tag = 1, i.payload = t, n != null && (i.callback = n), t = wt(e, i, r), t !== null && (Ta(t, e, r), Tt(t, e, r));
				},
				enqueueForceUpdate: function(e, t) {
					e = e._reactInternals;
					var n = Sa(), r = Ct(n);
					r.tag = 2, t != null && (r.callback = t), t = wt(e, r, n), t !== null && (Ta(t, e, n), Tt(t, e, n));
				}
			}, yd = Error(r(461)), bd = !1, xd = {
				dehydrated: null,
				treeContext: null,
				retryLane: 0,
				hydrationErrors: null
			}, Sd = !1, Cd = !1, wd = null, Td = null, Ed = 0, Dd = !1, Y = !1, Od = !1, kd = !1, Ad = typeof WeakSet == "function" ? WeakSet : Set, jd = null, Md = !1, Nd = !1, Pd = !1, Fd = !1, Id = null, Ld = !1, Rd = null, zd = 8192, Bd = {
				getCacheForType: function(e) {
					var t = Ie(ju), n = t.data.get(e);
					return n === void 0 && (n = e(), t.data.set(e, n)), n;
				},
				cacheSignal: function() {
					return Ie(ju).controller.signal;
				}
			}, Vd = 0, Hd = 1, Ud = 2, Wd = 3, Gd = 4;
			if (typeof Symbol == "function" && Symbol.for) {
				var Kd = Symbol.for;
				Vd = Kd("selector.component"), Hd = Kd("selector.has_pseudo_class"), Ud = Kd("selector.role"), Wd = Kd("selector.test_id"), Gd = Kd("selector.text");
			}
			var qd = typeof WeakMap == "function" ? WeakMap : Map, X = 0, Jd = null, Z = null, Q = 0, Yd = 0, Xd = null, Zd = !1, Qd = !1, $d = !1, ef = 0, tf = 0, nf = 0, rf = 0, af = 0, of = 0, sf = 0, cf = null, lf = null, uf = !1, df = 0, ff = 0, pf = 1 / 0, mf = null, hf = null, gf = 0, _f = null, vf = null, yf = 0, bf = 0, xf = null, Sf = null, Cf = null, wf = null, Tf = null, Ef = 0, Df = null;
			return L.attemptContinuousHydration = function(e) {
				if (e.tag === 13 || e.tag === 31) {
					var t = vt(e, 67108864);
					t !== null && Ta(t, e, 67108864), To(e, 67108864);
				}
			}, L.attemptHydrationAtCurrentPriority = function(e) {
				if (e.tag === 13 || e.tag === 31) {
					var t = Sa();
					t = ie(t);
					var n = vt(e, t);
					n !== null && Ta(n, e, t), To(e, t);
				}
			}, L.attemptSynchronousHydration = function(e) {
				switch (e.tag) {
					case 3:
						if (e = e.stateNode, e.current.memoizedState.isDehydrated) {
							var t = h(e.pendingLanes);
							if (t !== 0) {
								for (e.pendingLanes |= 2, e.entangledLanes |= 2; t;) {
									var n = 1 << 31 - Fl(t);
									e.entanglements[1] |= n, t &= ~n;
								}
								We(e), !(X & 6) && (pf = Gl() + 500, Ge(0, !1));
							}
						}
						break;
					case 31:
					case 13: t = vt(e, 2), t !== null && Ta(t, e, 2), Aa(), To(e, 2);
				}
			}, L.batchedUpdates = function(e, t) {
				return e(t);
			}, L.createComponentSelector = function(e) {
				return {
					$$typeof: Vd,
					value: e
				};
			}, L.createContainer = function(e, t, n, r, i, a, o, s, c, l) {
				return bo(e, t, !1, null, n, r, a, null, o, s, c, l);
			}, L.createHasPseudoClassSelector = function(e) {
				return {
					$$typeof: Hd,
					value: e
				};
			}, L.createHydrationContainer = function(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
				return e = bo(n, r, !0, e, i, a, s, p, c, l, u, d), e.context = xo(null), n = e.current, r = Sa(), r = ie(r), i = Ct(r), i.callback = t ?? null, wt(n, i, r), t = r, e.current.lanes = t, te(e, t), We(e), e;
			}, L.createPortal = function(e, t, n) {
				var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
				return {
					$$typeof: jo,
					key: r == null ? null : r === qo ? qo : "" + r,
					children: e,
					containerInfo: t,
					implementation: n
				};
			}, L.createRoleSelector = function(e) {
				return {
					$$typeof: Ud,
					value: e
				};
			}, L.createTestNameSelector = function(e) {
				return {
					$$typeof: Wd,
					value: e
				};
			}, L.createTextSelector = function(e) {
				return {
					$$typeof: Gd,
					value: e
				};
			}, L.defaultOnCaughtError = function(e) {
				console.error(e);
			}, L.defaultOnRecoverableError = function(e) {
				nu(e);
			}, L.defaultOnUncaughtError = function(e) {
				nu(e);
			}, L.deferredUpdates = function(e) {
				var t = z.T, n = ys();
				try {
					return vs(32), z.T = null, e();
				} finally {
					vs(n), z.T = t;
				}
			}, L.discreteUpdates = function(e, t, n, r, i) {
				var a = z.T, o = ys();
				try {
					return vs(2), z.T = null, e(t, n, r, i);
				} finally {
					vs(o), z.T = a, X === 0 && (pf = Gl() + 500);
				}
			}, L.findAllNodes = xa, L.findBoundingRects = function(e, t) {
				if (!Is) throw Error(r(363));
				t = xa(e, t), e = [];
				for (var n = 0; n < t.length; n++) e.push(Rs(t[n]));
				for (t = e.length - 1; 0 < t; t--) {
					n = e[t];
					for (var i = n.x, a = i + n.width, o = n.y, s = o + n.height, c = t - 1; 0 <= c; c--) if (t !== c) {
						var l = e[c], u = l.x, d = u + l.width, f = l.y, p = f + l.height;
						if (i >= u && o >= f && a <= d && s <= p) {
							e.splice(t, 1);
							break;
						}
						if (i !== u || n.width !== l.width || p < o || f > s) {
							if (!(o !== f || n.height !== l.height || d < i || u > a)) {
								u > i && (l.width += u - i, l.x = i), d < a && (l.width = a - u), e.splice(t, 1);
								break;
							}
						} else {
							f > o && (l.height += f - o, l.y = o), p < s && (l.height = s - f), e.splice(t, 1);
							break;
						}
					}
				}
				return e;
			}, L.findHostInstance = So, L.findHostInstanceWithNoPortals = function(e) {
				return e = o(e), e = e === null ? null : c(e), e === null ? null : $o(e.stateNode);
			}, L.findHostInstanceWithWarning = function(e) {
				return So(e);
			}, L.flushPassiveEffects = eo, L.flushSyncFromReconciler = function(e) {
				var t = X;
				X |= 1;
				var n = z.T, r = ys();
				try {
					if (vs(2), z.T = null, e) return e();
				} finally {
					vs(r), z.T = n, X = t, !(X & 6) && Ge(0, !1);
				}
			}, L.flushSyncWork = Aa, L.focusWithin = function(e, t) {
				if (!Is) throw Error(r(363));
				for (e = _a(e), t = ba(e, t), t = Array.from(t), e = 0; e < t.length;) {
					var n = t[e++], i = n.tag;
					if (!Bs(n)) {
						if ((i === 5 || i === 26 || i === 27) && Hs(n.stateNode)) return !0;
						for (n = n.child; n !== null;) t.push(n), n = n.sibling;
					}
				}
				return !1;
			}, L.getFindAllNodesFailureDescription = function(e, t) {
				if (!Is) throw Error(r(363));
				var n = 0, i = [];
				e = [_a(e), 0];
				for (var a = 0; a < e.length;) {
					var o = e[a++], s = o.tag, c = e[a++], l = t[c];
					if ((s !== 5 && s !== 26 && s !== 27 || !Bs(o)) && (va(o, l) && (i.push(ya(l)), c++, c > n && (n = c)), c < t.length)) for (o = o.child; o !== null;) e.push(o, c), o = o.sibling;
				}
				if (n < t.length) {
					for (e = []; n < t.length; n++) e.push(ya(t[n]));
					return "findAllNodes was able to match part of the selector:\n  " + (i.join(" > ") + "\n\nNo matching component was found for:\n  ") + e.join(" > ");
				}
				return null;
			}, L.getPublicRootInstance = function(e) {
				if (e = e.current, !e.child) return null;
				switch (e.child.tag) {
					case 27:
					case 5: return $o(e.child.stateNode);
					default: return e.child.stateNode;
				}
			}, L.injectIntoDevTools = function() {
				var e = {
					bundleType: 0,
					version: Xo,
					rendererPackageName: Zo,
					currentDispatcherRef: z,
					reconcilerVersion: "19.3.0"
				};
				if (Qo !== null && (e.rendererConfig = Qo), typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") e = !1;
				else {
					var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
					if (t.isDisabled || !t.supportsFiber) e = !0;
					else {
						try {
							Ql = t.inject(e), $l = t;
						} catch {}
						e = !!t.checkDCE;
					}
				}
				return e;
			}, L.isAlreadyRendering = function() {
				return !!(X & 6);
			}, L.observeVisibleRects = function(e, t, n, i) {
				if (!Is) throw Error(r(363));
				e = xa(e, t);
				var a = Us(e, n, i).disconnect;
				return { disconnect: function() {
					a();
				} };
			}, L.shouldError = function() {
				return null;
			}, L.shouldSuspend = function() {
				return !1;
			}, L.startHostTransition = function(e, t, i, a) {
				if (e.tag !== 5) throw Error(r(476));
				Hn(e, Un(e).queue, t, js, i === null ? n : function() {
					var t = Un(e);
					return t.next === null && (t = e.alternate.memoizedState), Xn(e, t.next.queue, {}, Sa()), i(a);
				});
			}, L.updateContainer = function(e, t, n, r) {
				var i = t.current, a = Sa();
				return Co(i, a, e, t, n, r), a;
			}, L.updateContainerSync = function(e, t, n, r) {
				return Co(t.current, 2, e, t, n, r), 2;
			}, L;
		}, e.exports.default = e.exports, Object.defineProperty(e.exports, "__esModule", { value: !0 });
	}(br)), br.exports;
}
({ exports: {} }).exports;
var Cr;
function wr() {
	return Cr || (Cr = 1, yr.exports = Sr()), yr.exports;
}
var Tr = vr(wr()), Er = {}, Dr = 0, Or = (e) => `${e[0].toUpperCase()}${e.slice(1)}`;
function kr(e) {
	return e in Er;
}
function Ar(e) {
	return Er[e];
}
function jr(e) {
	if (typeof e == "function") {
		let t = `${Dr++}`;
		return Er[t] = e, t;
	}
	Object.assign(Er, e);
}
function Mr(e) {
	let t = Tr(e);
	return t.injectIntoDevTools(), t;
}
var Nr = 0, Pr = /^three(?=[A-Z])/;
function Fr(e, t) {
	let n = Or(e), r = Ar(n);
	if (e !== "primitive" && !r) throw Error(`R3F: ${n} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);
	if (e === "primitive" && !t.object) throw Error("R3F: Primitives without 'object' are invalid!");
	if (t.args !== void 0 && !Array.isArray(t.args)) throw Error("R3F: The args prop must be an array!");
}
function Ir(e, t, n) {
	var r;
	return e = kr(Or(e)) ? e : e.replace(Pr, ""), Fr(e, t), e === "primitive" && (r = t.object) != null && r.__r3f && delete t.object.__r3f, wn(t.object, n, e, t);
}
function Lr(e) {
	if (!e.isHidden) {
		var t;
		e.props.attach && (t = e.parent) != null && t.object ? On(e.parent, e) : Rn(e.object) && (e.previousVisible = e.object.visible, e.object.visible = !1), e.isHidden = !0, In(e);
	}
}
function Rr(e) {
	if (e.isHidden) {
		var t;
		e.props.attach && (t = e.parent) != null && t.object ? Dn(e.parent, e) : Rn(e.object) && (e.object.visible = e.previousVisible ?? !0), e.previousVisible = void 0, e.isHidden = !1, In(e);
	}
}
function zr(e, t, n) {
	let r = t.root.getState();
	if (e.parent || e.object === r.scene) {
		if (!t.object) {
			let e = Ar(Or(t.type));
			t.object = t.props.object ?? new e(...t.props.args ?? []), t.object.__r3f = t;
		}
		if (Fn(t.object, t.props), t.props.attach) Dn(e, t);
		else if (Rn(t.object) && Rn(e.object)) {
			let r = e.object.children.indexOf(n?.object);
			if (n && r !== -1) {
				let n = e.object.children.indexOf(t.object);
				if (n !== -1) {
					e.object.children.splice(n, 1);
					let i = n < r ? r - 1 : r;
					e.object.children.splice(i, 0, t.object);
				} else t.object.parent = e.object, e.object.children.splice(r, 0, t.object), t.object.dispatchEvent({ type: "added" }), e.object.dispatchEvent({
					type: "childadded",
					child: t.object
				});
			} else e.object.add(t.object);
		}
		for (let e of t.children) zr(t, e);
		In(t);
	}
}
function Br(e, t) {
	if (t) {
		if (t.parent === e) {
			let n = e.children.indexOf(t);
			n !== -1 && e.children.splice(n, 1);
		}
		t.parent = e, e.children.push(t), zr(e, t);
	}
}
function Vr(e, t, n) {
	if (!t || !n) return;
	if (t.parent === e) {
		let n = e.children.indexOf(t);
		n !== -1 && e.children.splice(n, 1);
	}
	t.parent = e;
	let r = e.children.indexOf(n);
	r === -1 ? e.children.push(t) : e.children.splice(r, 0, t), zr(e, t, n);
}
function Hr(e) {
	if (typeof e.dispose == "function") {
		let t = () => {
			try {
				e.dispose();
			} catch {}
		};
		typeof IS_REACT_ACT_ENVIRONMENT < "u" ? t() : (0, tn.unstable_scheduleCallback)(tn.unstable_IdlePriority, t);
	}
}
function Ur(e, t, n) {
	if (!t) return;
	let r = !!t.parent;
	t.parent = null;
	let i = e.children.indexOf(t);
	i !== -1 && e.children.splice(i, 1), t.props.attach ? On(e, t) : Rn(t.object) && Rn(e.object) && (e.object.remove(t.object), Hn(dn(t), t.object));
	let a = t.props.dispose !== null && n !== !1;
	for (let e = t.children.length - 1; e >= 0; e--) Ur(t, t.children[e], a);
	if (t.children.length = 0, delete t.object.__r3f, a && t.type !== "primitive" && t.object.type !== "Scene" && Hr(t.object), n === void 0 && r) {
		var o;
		let e = (o = t.root) == null || o.getState == null ? void 0 : o.getState();
		e && e.internal.frames === 0 && e.invalidate();
	}
}
function Wr(e, t) {
	for (let n of [e, e.alternate]) if (n !== null) {
		if (typeof n.ref == "function") {
			n.refCleanup == null || n.refCleanup();
			let e = n.ref(t);
			typeof e == "function" && (n.refCleanup = e);
		} else n.ref && (n.ref.current = t);
	}
}
var Gr = [];
function Kr() {
	if (Gr.length !== 0) try {
		qr();
	} finally {
		Gr.length = 0;
	}
}
function qr() {
	for (let [e] of Gr) {
		let t = e.parent;
		if (t) {
			e.props.attach ? On(t, e) : Rn(e.object) && Rn(t.object) && t.object.remove(e.object);
			for (let t of e.children) t.props.attach ? On(e, t) : Rn(t.object) && Rn(e.object) && e.object.remove(t.object);
		}
		e.isHidden && Rr(e), e.object.__r3f && delete e.object.__r3f, e.type !== "primitive" && Hr(e.object);
	}
	for (let [e, t, n] of Gr) {
		e.props = t;
		let r = e.parent;
		if (r) {
			let t = Ar(Or(e.type)), i = e.object;
			e.object = e.props.object ?? new t(...e.props.args ?? []), e.object.__r3f = e, Wr(n, e.object), Vn(dn(e), i, e.object), Fn(e.object, e.props), e.props.attach ? Dn(r, e) : Rn(e.object) && Rn(r.object) && r.object.add(e.object);
			for (let t of e.children) t.props.attach ? Dn(e, t) : Rn(t.object) && Rn(e.object) && e.object.add(t.object);
			In(e);
		}
	}
}
var Jr = () => {}, Yr = {}, Xr = Nr;
function Zr(e) {
	switch (e) {
		case "beforetoggle":
		case "cancel":
		case "click":
		case "close":
		case "contextmenu":
		case "copy":
		case "cut":
		case "auxclick":
		case "dblclick":
		case "dragend":
		case "dragstart":
		case "drop":
		case "focusin":
		case "focusout":
		case "input":
		case "invalid":
		case "keydown":
		case "keypress":
		case "keyup":
		case "mousedown":
		case "mouseup":
		case "paste":
		case "pause":
		case "play":
		case "pointercancel":
		case "pointerdown":
		case "pointerup":
		case "ratechange":
		case "reset":
		case "resize":
		case "seeked":
		case "submit":
		case "touchcancel":
		case "touchend":
		case "touchstart":
		case "volumechange":
		case "change":
		case "selectionchange":
		case "compositionstart":
		case "compositionend":
		case "compositionupdate":
		case "beforeinput":
		case "blur":
		case "fullscreenchange":
		case "focus":
		case "hashchange":
		case "popstate":
		case "select":
		case "selectstart": return dr;
		case "drag":
		case "dragenter":
		case "dragexit":
		case "dragleave":
		case "dragover":
		case "mousemove":
		case "mouseout":
		case "mouseover":
		case "pointermove":
		case "pointerout":
		case "pointerover":
		case "scroll":
		case "touchmove":
		case "wheel":
		case "mouseenter":
		case "mouseleave":
		case "pointerenter":
		case "pointerleave": return lr;
		case "message": switch ((0, tn.unstable_getCurrentPriorityLevel)()) {
			case tn.unstable_ImmediatePriority: return dr;
			case tn.unstable_UserBlockingPriority: return lr;
			case tn.unstable_NormalPriority:
			case tn.unstable_LowPriority: return ur;
			case tn.unstable_IdlePriority: return fr;
			default: return ur;
		}
		default: return ur;
	}
}
function Qr(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : typeof Promise < "u" ? Promise.resolve().then(e).catch((e) => {
		setTimeout(() => {
			throw e;
		});
	}) : setTimeout(e);
}
var $r = /* @__PURE__ */ Mr({
	isPrimaryRenderer: !1,
	warnsIfNotActing: !1,
	supportsMutation: !0,
	supportsPersistence: !1,
	supportsHydration: !1,
	createInstance: Ir,
	removeChild: Ur,
	appendChild: Br,
	appendInitialChild: Br,
	insertBefore: Vr,
	appendChildToContainer(e, t) {
		let n = e.getState().scene.__r3f;
		t && n && Br(n, t);
	},
	removeChildFromContainer(e, t) {
		let n = e.getState().scene.__r3f;
		t && n && Ur(n, t);
	},
	insertInContainerBefore(e, t, n) {
		let r = e.getState().scene.__r3f;
		t && n && r && Vr(r, t, n);
	},
	getRootHostContext: () => Yr,
	getChildHostContext: () => Yr,
	commitUpdate(e, t, n, r, i) {
		var a;
		Fr(t, r);
		let o = !1;
		if (e.type === "primitive" && n.object !== r.object ? o = !0 : r.args?.length === n.args?.length ? (a = r.args) != null && a.some((e, t) => e !== n.args?.[t]) && (o = !0) : o = !0, o) Gr.push([
			e,
			Cn(r),
			i
		]);
		else {
			let t = Mn(e, r), n = e.props.attach;
			e.props = Cn(r), n === void 0 ? delete e.props.attach : e.props.attach = n, Object.keys(t).length && Fn(e.object, t);
		}
	},
	finalizeInitialChildren: () => !1,
	commitMount() {},
	getPublicInstance: (e) => e?.object,
	prepareForCommit: () => null,
	preparePortalMount: (e) => wn(e.getState().scene, e, "", {}),
	resetAfterCommit: Kr,
	shouldSetTextContent: () => !1,
	clearContainer: () => !1,
	hideInstance: Lr,
	unhideInstance: Rr,
	createTextInstance: Jr,
	hideTextInstance: Jr,
	unhideTextInstance: Jr,
	supportsMicrotasks: !0,
	scheduleMicrotask: Qr,
	scheduleTimeout: typeof setTimeout == "function" ? setTimeout : void 0,
	cancelTimeout: typeof clearTimeout == "function" ? clearTimeout : void 0,
	noTimeout: -1,
	getInstanceFromNode: () => null,
	beforeActiveInstanceBlur() {},
	afterActiveInstanceBlur() {},
	detachDeletedInstance() {},
	prepareScopeUpdate() {},
	getInstanceFromScope: () => null,
	shouldAttemptEagerTransition: () => !1,
	trackSchedulerEvent: () => {},
	resolveEventType: () => null,
	resolveEventTimeStamp: () => -1.1,
	requestPostPaintCallback() {},
	maySuspendCommit: () => !1,
	preloadInstance: () => !0,
	suspendInstance() {},
	waitForCommitToBeReady: () => null,
	NotPendingTransition: null,
	HostTransitionContext: /* @__PURE__ */ E.createContext(null),
	setCurrentUpdatePriority(e) {
		Xr = e;
	},
	getCurrentUpdatePriority() {
		return Xr;
	},
	resolveUpdatePriority() {
		if (Xr !== Nr) return Xr;
		let e = typeof window < "u" ? window.event?.type : void 0;
		return e === void 0 ? ur : Zr(e);
	},
	resetFormInstance() {},
	rendererPackageName: "@react-three/fiber",
	rendererVersion: _r.version,
	applyViewTransitionName(e, t, n) {},
	restoreViewTransitionName(e, t) {},
	cancelViewTransitionName(e, t, n) {},
	cancelRootViewTransitionName(e) {},
	restoreRootViewTransitionName(e) {},
	InstanceMeasurement: null,
	measureInstance: (e) => null,
	wasInstanceInViewport: (e) => !0,
	hasInstanceChanged: (e, t) => !1,
	hasInstanceAffectedParent: (e, t) => !1,
	suspendOnActiveViewTransition(e, t) {},
	startViewTransition(e, t, n, r, i, a, o, s, c, l, u) {
		return r(), i(), u?.(), o(), null;
	},
	startGestureTransition(e, t, n, r, i, a, o, s, c, l) {
		return o(), s(), l?.(), null;
	},
	stopViewTransition(e) {},
	addViewTransitionFinishedListener(e, t) {
		t();
	},
	createViewTransitionInstance: (e) => null,
	getCurrentGestureOffset(e) {
		throw Error("startGestureTransition is not yet supported in react-three-fiber.");
	},
	cloneMutableInstance(e, t) {
		return e;
	},
	cloneMutableTextInstance(e) {
		return e;
	},
	cloneRootViewTransitionContainer(e) {
		throw Error("Not implemented.");
	},
	removeRootViewTransitionClone(e, t) {
		throw Error("Not implemented.");
	},
	createFragmentInstance: (e) => null,
	updateFragmentInstanceFiber(e, t) {},
	commitNewChildToFragmentInstance(e, t) {},
	deleteChildFromFragmentInstance(e, t) {},
	measureClonedInstance: (e) => null,
	maySuspendCommitOnUpdate: (e, t, n) => !1,
	maySuspendCommitInSyncRender: (e, t) => !1,
	startSuspendingCommit: () => null,
	getSuspendedCommitReason: (e, t) => null
}), j = /* @__PURE__ */ new Map();
function ei(e, t) {
	let n = e.state;
	switch (t.type) {
		case "use": return n.status !== "disposed" && (e.state = { status: "open" }, !0);
		case "unmount": return n.status !== "disposed" && (e.state = {
			status: "closing",
			token: t.token
		}, !0);
		case "dispose": return n.status !== "closing" || n.token !== t.token ? !1 : (e.state = { status: "disposed" }, !0);
	}
}
function ti(e) {
	let t = j.get(e), n = t?.fiber, r = t?.store;
	t && console.warn("R3F.createRoot should only be called once!");
	let i = typeof reportError == "function" ? reportError : console.error, a = r || er(yi, bi), o = n || $r.createContainer(a, cr, null, !1, null, "", i, i, i, null), s = t || {
		fiber: o,
		store: a,
		state: { status: "open" },
		ready: Gn(void 0),
		configuration: {},
		ownsRenderer: !1
	};
	t || j.set(e, s);
	let c = !1;
	return {
		get ready() {
			return s.ready;
		},
		configure(t = {}) {
			if (!ei(s, { type: "use" })) return Kn(/* @__PURE__ */ Error("R3F: Cannot configure a root after disposal has started."));
			let n = s.ready, { promise: r, resolve: i, reject: o } = qn();
			s.ready = r;
			let c = (n) => {
				let r = a.getState();
				r.gl || (s.ownsRenderer = !Jn(t.gl), r.set({ gl: n })), hr(s, e, t), !s.unwatchDpr && (t.dpr === void 0 || Array.isArray(t.dpr)) && (s.unwatchDpr = gr(s)), i(this);
			}, l = () => {
				try {
					let n = a.getState().gl ?? Yn(e, t.gl);
					Wn(n) ? Promise.resolve(n).then(c).catch(o) : c(n);
				} catch (e) {
					o(e);
				}
			};
			return n.status === "pending" ? n.then(l, o) : l(), r;
		},
		render(t) {
			if (!ei(s, { type: "use" })) return a;
			if (!a.getState().gl && s.ready.status === "fulfilled" && this.configure(), s.ready.status === "rejected") throw s.ready.reason;
			let n = () => {
				if (s.state.status !== "open" || s.ready.status === "rejected") return;
				if (s.ready.status === "pending") {
					s.ready.then(n, i);
					return;
				}
				let r = s.configuration.previous?.onCreated, l = /*#__PURE__*/ (0, D.jsx)(ni, {
					store: a,
					children: t,
					onCreated: r,
					rootElement: e
				});
				c ? $r.updateContainer(l, o, null, hn) : (c = !0, $r.updateContainerSync(l, o, null, hn), $r.flushSyncWork());
			};
			return n(), a;
		},
		unmount() {
			j.get(e) === s && ii(e);
		}
	};
}
function ni({ store: e, children: t, onCreated: n, rootElement: r }) {
	return nn(() => {
		let t = e.getState();
		t.set((e) => ({ internal: {
			...e.internal,
			active: !0
		} })), n && n(t), e.getState().events.connected || t.events.connect == null || t.events.connect(r);
	}, []), /*#__PURE__*/ (0, D.jsx)($n.Provider, {
		value: e,
		children: t
	});
}
function ri(e) {
	try {
		return e();
	} catch (e) {
		console.warn("[R3F] Error while unmounting root; teardown may be incomplete:", e);
	}
}
function ii(e, t) {
	let n = j.get(e), r = Symbol("unmount");
	if (!n || !ei(n, {
		type: "unmount",
		token: r
	})) return;
	let i = () => {
		var a;
		if (n.ready.status === "pending") {
			n.ready.then(i, i);
			return;
		}
		if (!ei(n, {
			type: "dispose",
			token: r
		})) return;
		j.delete(e);
		let o = n.store.getState();
		o.internal.active = !1, ri(() => n.unwatchDpr == null ? void 0 : n.unwatchDpr()), ri(() => o.events.disconnect == null ? void 0 : o.events.disconnect()), (a = o.gl) != null && a.xr && ri(() => o.xr.disconnect()), o.scene && ri(() => xn(o.scene));
		let s = ri(() => Zn(o.gl, n.ownsRenderer));
		Wn(s) ? s.then(() => t?.(e)) : t?.(e);
	};
	$r.updateContainer(null, n.fiber, null, () => {
		n.state.status === "closing" && n.state.token === r && $r.updateContainer(null, n.fiber, null, i);
	});
}
var ai = /* @__PURE__ */ new Set(), oi = /* @__PURE__ */ new Set(), si = /* @__PURE__ */ new Set();
function ci(e, t) {
	if (e.size) for (let { callback: n } of e.values()) n(t);
}
function li(e, t) {
	switch (e) {
		case "before": return ci(ai, t);
		case "after": return ci(oi, t);
		case "tail": return ci(si, t);
	}
}
var ui, di;
function fi(e, t, n) {
	let r = t.clock.getDelta();
	t.frameloop === "never" && typeof e == "number" && (r = e - t.clock.elapsedTime, t.clock.oldTime = t.clock.elapsedTime, t.clock.elapsedTime = e), ui = t.internal.subscribers;
	for (let e = 0; e < ui.length; e++) di = ui[e], di.ref.current(di.store.getState(), r, n);
	return !t.internal.priority && t.gl.render && t.gl.render(t.scene, t.camera), t.internal.frames = Math.max(0, t.internal.frames - 1), t.frameloop === "always" ? 1 : t.internal.frames;
}
var pi = !1, mi = !1, hi, gi, _i;
function vi(e) {
	gi = requestAnimationFrame(vi), pi = !0, hi = 0, li("before", e), mi = !0;
	for (let n of j.values()) {
		var t;
		_i = n.store.getState(), _i.internal.active && (_i.frameloop === "always" || _i.internal.frames > 0) && !((t = _i.gl.xr) != null && t.isPresenting) && (hi += fi(e, _i));
	}
	if (mi = !1, li("after", e), hi === 0) return li("tail", e), pi = !1, cancelAnimationFrame(gi);
}
function yi(e, t = 1) {
	var n;
	if (!e) return j.forEach((e) => yi(e.store.getState(), t));
	(n = e.gl.xr) != null && n.isPresenting || !e.internal.active || e.frameloop === "never" || (t > 1 ? e.internal.frames = Math.min(60, e.internal.frames + t) : mi ? e.internal.frames = 2 : e.internal.frames = 1, pi || (pi = !0, requestAnimationFrame(vi)));
}
function bi(e, t = !0, n, r) {
	if (t && li("before", e), n) fi(e, n, r);
	else for (let t of j.values()) fi(e, t.store.getState());
	t && li("after", e);
}
var xi = {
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
function Si(e) {
	let { handlePointer: t } = Un(e);
	return {
		priority: 1,
		enabled: !0,
		compute(e, t, n) {
			t.pointer.set(e.offsetX / t.size.width * 2 - 1, -(e.offsetY / t.size.height) * 2 + 1), t.raycaster.setFromCamera(t.pointer, t.camera);
		},
		connected: void 0,
		handlers: Object.keys(xi).reduce((e, n) => ({
			...e,
			[n]: t(n)
		}), {}),
		update: () => {
			var t;
			let { events: n, internal: r } = e.getState();
			(t = r.lastEvent) != null && t.current && n.handlers && n.handlers.onPointerMove(r.lastEvent.current);
		},
		connect: (t) => {
			let { set: n, events: r } = e.getState();
			if (r.disconnect == null || r.disconnect(), n((e) => ({ events: {
				...e.events,
				connected: t
			} })), r.handlers) for (let e in r.handlers) {
				let n = r.handlers[e], [i, a] = xi[e];
				t.addEventListener(i, n, { passive: a });
			}
		},
		disconnect: () => {
			let { set: t, events: n } = e.getState();
			if (n.connected) {
				if (n.handlers) for (let e in n.handlers) {
					let t = n.handlers[e], [r] = xi[e];
					n.connected.removeEventListener(r, t);
				}
				t((e) => ({ events: {
					...e.events,
					connected: void 0
				} }));
			}
		}
	};
}
// node_modules/react-use-measure/dist/index.js
function Ci(e, t) {
	let n;
	return (...r) => {
		window.clearTimeout(n), n = window.setTimeout(() => e(...r), t);
	};
}
function wi({ debounce: e, scroll: t, polyfill: n, offsetSize: r } = {
	debounce: 0,
	scroll: !1,
	offsetSize: !1
}) {
	let i = n || (typeof window > "u" ? class {} : window.ResizeObserver);
	if (!i) throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");
	let [a, o] = (0, E.useState)({
		left: 0,
		top: 0,
		width: 0,
		height: 0,
		bottom: 0,
		right: 0,
		x: 0,
		y: 0
	}), s = (0, E.useRef)({
		element: null,
		scrollContainers: null,
		resizeObserver: null,
		lastBounds: a,
		orientationHandler: null
	}), c = e ? typeof e == "number" ? e : e.scroll : null, l = e ? typeof e == "number" ? e : e.resize : null, u = (0, E.useRef)(!1);
	(0, E.useEffect)(() => (u.current = !0, () => void (u.current = !1)));
	let [d, f, p] = (0, E.useMemo)(() => {
		let e = () => {
			if (!s.current.element) return;
			let { left: e, top: t, width: n, height: i, bottom: a, right: c, x: l, y: d } = s.current.element.getBoundingClientRect(), f = {
				left: e,
				top: t,
				width: n,
				height: i,
				bottom: a,
				right: c,
				x: l,
				y: d
			};
			s.current.element instanceof HTMLElement && r && (f.height = s.current.element.offsetHeight, f.width = s.current.element.offsetWidth), Object.freeze(f), u.current && !ki(s.current.lastBounds, f) && o(s.current.lastBounds = f);
		};
		return [
			e,
			l ? Ci(e, l) : e,
			c ? Ci(e, c) : e
		];
	}, [
		o,
		r,
		c,
		l
	]);
	function m() {
		s.current.scrollContainers && (s.current.scrollContainers.forEach((e) => e.removeEventListener("scroll", p, !0)), s.current.scrollContainers = null), s.current.resizeObserver && (s.current.resizeObserver.disconnect(), s.current.resizeObserver = null), s.current.orientationHandler && ("orientation" in screen && "removeEventListener" in screen.orientation ? screen.orientation.removeEventListener("change", s.current.orientationHandler) : "onorientationchange" in window && window.removeEventListener("orientationchange", s.current.orientationHandler));
	}
	function h() {
		s.current.element && (s.current.resizeObserver = new i(p), s.current.resizeObserver.observe(s.current.element), t && s.current.scrollContainers && s.current.scrollContainers.forEach((e) => e.addEventListener("scroll", p, {
			capture: !0,
			passive: !0
		})), s.current.orientationHandler = () => {
			p();
		}, "orientation" in screen && "addEventListener" in screen.orientation ? screen.orientation.addEventListener("change", s.current.orientationHandler) : "onorientationchange" in window && window.addEventListener("orientationchange", s.current.orientationHandler));
	}
	return Ei(p, !!t), Ti(f), (0, E.useEffect)(() => {
		m(), h();
	}, [
		t,
		p,
		f
	]), (0, E.useEffect)(() => m, []), [
		(e) => {
			!e || e === s.current.element || (m(), s.current.element = e, s.current.scrollContainers = Di(e), h());
		},
		a,
		d
	];
}
function Ti(e) {
	(0, E.useEffect)(() => {
		let t = e;
		return window.addEventListener("resize", t), () => void window.removeEventListener("resize", t);
	}, [e]);
}
function Ei(e, t) {
	(0, E.useEffect)(() => {
		if (t) {
			let t = e;
			return window.addEventListener("scroll", t, {
				capture: !0,
				passive: !0
			}), () => void window.removeEventListener("scroll", t, !0);
		}
	}, [e, t]);
}
function Di(e) {
	let t = [];
	if (!e || e === document.body) return t;
	let { overflow: n, overflowX: r, overflowY: i } = window.getComputedStyle(e);
	return [
		n,
		r,
		i
	].some((e) => e === "auto" || e === "scroll") && t.push(e), [...t, ...Di(e.parentElement)];
}
var Oi = [
	"x",
	"y",
	"top",
	"bottom",
	"left",
	"right",
	"width",
	"height"
], ki = (e, t) => Oi.every((n) => e[n] === t[n]);
// node_modules/@react-three/fiber/dist/react-three-fiber.esm.js
function Ai({ ref: t, children: n, fallback: r, resize: i, style: a, gl: o, events: s = Si, eventSource: c, eventPrefix: l, shadows: u, linear: d, flat: f, legacy: p, orthographic: m, frameloop: h, dpr: g, performance: _, raycaster: v, camera: y, scene: b, onPointerMissed: ee, onCreated: te, ...ne }) {
	E.useMemo(() => jr(e), []);
	let x = cn(), [S, re] = wi({
		scroll: !0,
		debounce: {
			scroll: 50,
			resize: 0
		},
		...i
	}), ie = E.useRef(null), ae = E.useRef(null);
	E.useImperativeHandle(t, () => ie.current);
	let oe = rn(ee), se = E.useCallback((e) => oe.current == null ? void 0 : oe.current(e), [oe]), [ce, le] = E.useState(!1), [ue, de] = E.useState(!1);
	if (ce) throw ce;
	if (ue) throw ue;
	let fe = E.useRef(null), [pe, me] = on(), he = E.useRef(null), ge = () => c ? pn(c) ? c.current : c : ae.current;
	return E.useInsertionEffect(() => () => {
		let e = fe.current;
		fe.current = null, e?.unmount();
	}, []), nn(() => {
		let e = ie.current;
		re.width > 0 && re.height > 0 && e && (fe.current ||= ti(e), fe.current.configure({
			gl: o,
			scene: b,
			events: s,
			shadows: u,
			linear: d,
			flat: f,
			legacy: p,
			orthographic: m,
			frameloop: h,
			dpr: g,
			performance: _,
			raycaster: v,
			camera: y,
			size: re,
			onPointerMissed: se,
			onCreated: (e) => {
				he.current = e, e.events.connect == null || e.events.connect(ge() ?? ae.current), l && e.setEvents({ compute: (e, t) => {
					let n = e[l + "X"], r = e[l + "Y"];
					t.pointer.set(n / t.size.width * 2 - 1, -(r / t.size.height) * 2 + 1), t.raycaster.setFromCamera(t.pointer, t.camera);
				} }), te?.(e);
			}
		}).catch(de), fe.current.ready.status === "fulfilled" ? fe.current.render(/*#__PURE__*/ (0, D.jsx)(x, { children: /*#__PURE__*/ (0, D.jsx)(un, {
			set: de,
			children: /*#__PURE__*/ (0, D.jsx)(E.Suspense, {
				fallback: /*#__PURE__*/ (0, D.jsx)(ln, { set: le }),
				children: n ?? null
			})
		}) })) : fe.current.ready.status === "pending" && me(fe.current.ready));
	}), E.useEffect(() => {
		let e = he.current?.get(), t = ge();
		e && t && e.events.connected !== t && (e.events.connect == null || e.events.connect(t));
	}), E.useEffect(() => {
		let e = ie.current;
		return () => {
			var t;
			e.isConnected || (t = fe.current) == null || t.unmount();
		};
	}, []), /*#__PURE__*/ (0, D.jsxs)("div", {
		ref: ae,
		style: {
			position: "relative",
			width: "100%",
			height: "100%",
			overflow: "hidden",
			pointerEvents: c ? "none" : "auto",
			...a
		},
		...ne,
		children: [/*#__PURE__*/ (0, D.jsx)("div", {
			ref: S,
			style: {
				width: "100%",
				height: "100%"
			},
			children: /*#__PURE__*/ (0, D.jsx)("canvas", {
				ref: ie,
				style: { display: "block" },
				children: r
			})
		}), pe]
	});
}
function ji(e) {
	return /*#__PURE__*/ (0, D.jsx)(Yt, { children: /*#__PURE__*/ (0, D.jsx)(Ai, { ...e }) });
}
// node_modules/three/examples/jsm/utils/BufferGeometryUtils.js
function Mi(e, t) {
	if (t === nt) return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), e;
	if (t === et || t === tt) {
		let n = e.getIndex();
		if (n === null) {
			let t = [], r = e.getAttribute("position");
			if (r !== void 0) {
				for (let e = 0; e < r.count; e++) t.push(e);
				e.setIndex(t), n = e.getIndex();
			} else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), e;
		}
		let r = n.count - 2, i = [];
		if (t === et) for (let e = 1; e <= r; e++) i.push(n.getX(0)), i.push(n.getX(e)), i.push(n.getX(e + 1));
		else for (let e = 0; e < r; e++) e % 2 == 0 ? (i.push(n.getX(e)), i.push(n.getX(e + 1)), i.push(n.getX(e + 2))) : (i.push(n.getX(e + 2)), i.push(n.getX(e + 1)), i.push(n.getX(e)));
		i.length / 3 !== r && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
		let a = e.clone();
		return a.setIndex(i), a.clearGroups(), a;
	}
	return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", t), e;
}
// node_modules/three/examples/jsm/loaders/GLTFLoader.js
var Ni = class extends ve {
	constructor(e) {
		super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(e) {
			return new Ri(e);
		}), this.register(function(e) {
			return new zi(e);
		}), this.register(function(e) {
			return new Ji(e);
		}), this.register(function(e) {
			return new Yi(e);
		}), this.register(function(e) {
			return new Xi(e);
		}), this.register(function(e) {
			return new Vi(e);
		}), this.register(function(e) {
			return new Hi(e);
		}), this.register(function(e) {
			return new Ui(e);
		}), this.register(function(e) {
			return new Wi(e);
		}), this.register(function(e) {
			return new Li(e);
		}), this.register(function(e) {
			return new Gi(e);
		}), this.register(function(e) {
			return new Bi(e);
		}), this.register(function(e) {
			return new qi(e);
		}), this.register(function(e) {
			return new Ki(e);
		}), this.register(function(e) {
			return new Fi(e);
		}), this.register(function(e) {
			return new Zi(e);
		}), this.register(function(e) {
			return new Qi(e);
		});
	}
	load(e, t, n, r) {
		let i = this, a;
		if (this.resourcePath !== "") a = this.resourcePath;
		else if (this.path !== "") {
			let t = ye.extractUrlBase(e);
			a = ye.resolveURL(t, this.path);
		} else a = ye.extractUrlBase(e);
		this.manager.itemStart(e);
		let o = function(t) {
			r ? r(t) : console.error(t), i.manager.itemError(e), i.manager.itemEnd(e);
		}, s = new y(this.manager);
		s.setPath(this.path), s.setResponseType("arraybuffer"), s.setRequestHeader(this.requestHeader), s.setWithCredentials(this.withCredentials), s.load(e, function(n) {
			try {
				i.parse(n, a, function(n) {
					t(n), i.manager.itemEnd(e);
				}, o);
			} catch (e) {
				o(e);
			}
		}, n, o);
	}
	setDRACOLoader(e) {
		return this.dracoLoader = e, this;
	}
	setKTX2Loader(e) {
		return this.ktx2Loader = e, this;
	}
	setMeshoptDecoder(e) {
		return this.meshoptDecoder = e, this;
	}
	register(e) {
		return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
	}
	unregister(e) {
		return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
	}
	parse(e, t, n, r) {
		let i, a = {}, o = {}, s = new TextDecoder();
		if (typeof e == "string") i = JSON.parse(e);
		else if (e instanceof ArrayBuffer) {
			if (s.decode(new Uint8Array(e, 0, 4)) === $i) {
				try {
					a[M.KHR_BINARY_GLTF] = new na(e);
				} catch (e) {
					r && r(e);
					return;
				}
				i = JSON.parse(a[M.KHR_BINARY_GLTF].content);
			} else i = JSON.parse(s.decode(e));
		} else i = e;
		if (i.asset === void 0 || i.asset.version[0] < 2) {
			r && r(/* @__PURE__ */ Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
			return;
		}
		let c = new Ea(i, {
			path: t || this.resourcePath || "",
			crossOrigin: this.crossOrigin,
			requestHeader: this.requestHeader,
			manager: this.manager,
			ktx2Loader: this.ktx2Loader,
			meshoptDecoder: this.meshoptDecoder
		});
		c.fileLoader.setRequestHeader(this.requestHeader);
		for (let e = 0; e < this.pluginCallbacks.length; e++) {
			let t = this.pluginCallbacks[e](c);
			t.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), o[t.name] = t, a[t.name] = !0;
		}
		if (i.extensionsUsed) for (let e = 0; e < i.extensionsUsed.length; ++e) {
			let t = i.extensionsUsed[e], n = i.extensionsRequired || [];
			switch (t) {
				case M.KHR_MATERIALS_UNLIT:
					a[t] = new Ii();
					break;
				case M.KHR_DRACO_MESH_COMPRESSION:
					a[t] = new ra(i, this.dracoLoader);
					break;
				case M.KHR_TEXTURE_TRANSFORM:
					a[t] = new ia();
					break;
				case M.KHR_MESH_QUANTIZATION:
					a[t] = new aa();
					break;
				default: n.indexOf(t) >= 0 && o[t] === void 0 && console.warn("THREE.GLTFLoader: Unknown extension \"" + t + "\".");
			}
		}
		c.setExtensions(a), c.setPlugins(o), c.parse(n, r);
	}
	parseAsync(e, t) {
		let n = this;
		return new Promise(function(r, i) {
			n.parse(e, t, r, i);
		});
	}
};
function Pi() {
	let e = {};
	return {
		get: function(t) {
			return e[t];
		},
		add: function(t, n) {
			e[t] = n;
		},
		remove: function(t) {
			delete e[t];
		},
		removeAll: function() {
			e = {};
		}
	};
}
var M = {
	KHR_BINARY_GLTF: "KHR_binary_glTF",
	KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
	KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
	KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
	KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
	KHR_MATERIALS_IOR: "KHR_materials_ior",
	KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
	KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
	KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
	KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
	KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
	KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
	KHR_MATERIALS_VOLUME: "KHR_materials_volume",
	KHR_TEXTURE_BASISU: "KHR_texture_basisu",
	KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
	KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
	KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
	EXT_MATERIALS_BUMP: "EXT_materials_bump",
	EXT_TEXTURE_WEBP: "EXT_texture_webp",
	EXT_TEXTURE_AVIF: "EXT_texture_avif",
	EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
	EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
}, Fi = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_LIGHTS_PUNCTUAL, this.cache = {
			refs: {},
			uses: {}
		};
	}
	_markDefs() {
		let e = this.parser, t = this.parser.json.nodes || [];
		for (let n = 0, r = t.length; n < r; n++) {
			let r = t[n];
			r.extensions && r.extensions[this.name] && r.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, r.extensions[this.name].light);
		}
	}
	_loadLight(e) {
		let t = this.parser, n = "light:" + e, r = t.cache.get(n);
		if (r) return r;
		let i = t.json, a = ((i.extensions && i.extensions[this.name] || {}).lights || [])[e], o, s = new m(0xffffff);
		a.color !== void 0 && s.setRGB(a.color[0], a.color[1], a.color[2], ge);
		let c = a.range === void 0 ? 0 : a.range;
		switch (a.type) {
			case "directional":
				o = new g(s), o.target.position.set(0, 0, -1), o.add(o.target);
				break;
			case "point":
				o = new Pe(s), o.distance = c;
				break;
			case "spot":
				o = new Ze(s), o.distance = c, a.spot = a.spot || {}, a.spot.innerConeAngle = a.spot.innerConeAngle === void 0 ? 0 : a.spot.innerConeAngle, a.spot.outerConeAngle = a.spot.outerConeAngle === void 0 ? Math.PI / 4 : a.spot.outerConeAngle, o.angle = a.spot.outerConeAngle, o.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle, o.target.position.set(0, 0, -1), o.add(o.target);
				break;
			default: throw Error("THREE.GLTFLoader: Unexpected light type: " + a.type);
		}
		return o.position.set(0, 0, 0), o.decay = 2, va(o, a), a.intensity !== void 0 && (o.intensity = a.intensity), o.name = t.createUniqueName(a.name || "light_" + e), r = Promise.resolve(o), t.cache.add(n, r), r;
	}
	getDependency(e, t) {
		if (e === "light") return this._loadLight(t);
	}
	createNodeAttachment(e) {
		let t = this, n = this.parser, r = n.json.nodes[e], i = (r.extensions && r.extensions[this.name] || {}).light;
		return i === void 0 ? null : this._loadLight(i).then(function(e) {
			return n._getNodeRef(t.cache, i, e);
		});
	}
}, Ii = class {
	constructor() {
		this.name = M.KHR_MATERIALS_UNLIT;
	}
	getMaterialType() {
		return we;
	}
	extendParams(e, t, n) {
		let r = [];
		e.color = new m(1, 1, 1), e.opacity = 1;
		let i = t.pbrMetallicRoughness;
		if (i) {
			if (Array.isArray(i.baseColorFactor)) {
				let t = i.baseColorFactor;
				e.color.setRGB(t[0], t[1], t[2], ge), e.opacity = t[3];
			}
			i.baseColorTexture !== void 0 && r.push(n.assignTexture(e, "map", i.baseColorTexture, Ue));
		}
		return Promise.all(r);
	}
}, Li = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_MATERIALS_EMISSIVE_STRENGTH;
	}
	extendMaterialParams(e, t) {
		let n = this.parser.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		let r = n.extensions[this.name].emissiveStrength;
		return r !== void 0 && (t.emissiveIntensity = r), Promise.resolve();
	}
}, Ri = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_MATERIALS_CLEARCOAT;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : C;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		if (a.clearcoatFactor !== void 0 && (t.clearcoat = a.clearcoatFactor), a.clearcoatTexture !== void 0 && i.push(n.assignTexture(t, "clearcoatMap", a.clearcoatTexture)), a.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = a.clearcoatRoughnessFactor), a.clearcoatRoughnessTexture !== void 0 && i.push(n.assignTexture(t, "clearcoatRoughnessMap", a.clearcoatRoughnessTexture)), a.clearcoatNormalTexture !== void 0 && (i.push(n.assignTexture(t, "clearcoatNormalMap", a.clearcoatNormalTexture)), a.clearcoatNormalTexture.scale !== void 0)) {
			let e = a.clearcoatNormalTexture.scale;
			t.clearcoatNormalScale = new it(e, e);
		}
		return Promise.all(i);
	}
}, zi = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_MATERIALS_DISPERSION;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : C;
	}
	extendMaterialParams(e, t) {
		let n = this.parser.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		let r = n.extensions[this.name];
		return t.dispersion = r.dispersion === void 0 ? 0 : r.dispersion, Promise.resolve();
	}
}, Bi = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_MATERIALS_IRIDESCENCE;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : C;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		return a.iridescenceFactor !== void 0 && (t.iridescence = a.iridescenceFactor), a.iridescenceTexture !== void 0 && i.push(n.assignTexture(t, "iridescenceMap", a.iridescenceTexture)), a.iridescenceIor !== void 0 && (t.iridescenceIOR = a.iridescenceIor), t.iridescenceThicknessRange === void 0 && (t.iridescenceThicknessRange = [100, 400]), a.iridescenceThicknessMinimum !== void 0 && (t.iridescenceThicknessRange[0] = a.iridescenceThicknessMinimum), a.iridescenceThicknessMaximum !== void 0 && (t.iridescenceThicknessRange[1] = a.iridescenceThicknessMaximum), a.iridescenceThicknessTexture !== void 0 && i.push(n.assignTexture(t, "iridescenceThicknessMap", a.iridescenceThicknessTexture)), Promise.all(i);
	}
}, Vi = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_MATERIALS_SHEEN;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : C;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [];
		t.sheenColor = new m(0, 0, 0), t.sheenRoughness = 0, t.sheen = 1;
		let a = r.extensions[this.name];
		if (a.sheenColorFactor !== void 0) {
			let e = a.sheenColorFactor;
			t.sheenColor.setRGB(e[0], e[1], e[2], ge);
		}
		return a.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = a.sheenRoughnessFactor), a.sheenColorTexture !== void 0 && i.push(n.assignTexture(t, "sheenColorMap", a.sheenColorTexture, Ue)), a.sheenRoughnessTexture !== void 0 && i.push(n.assignTexture(t, "sheenRoughnessMap", a.sheenRoughnessTexture)), Promise.all(i);
	}
}, Hi = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_MATERIALS_TRANSMISSION;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : C;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		return a.transmissionFactor !== void 0 && (t.transmission = a.transmissionFactor), a.transmissionTexture !== void 0 && i.push(n.assignTexture(t, "transmissionMap", a.transmissionTexture)), Promise.all(i);
	}
}, Ui = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_MATERIALS_VOLUME;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : C;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		t.thickness = a.thicknessFactor === void 0 ? 0 : a.thicknessFactor, a.thicknessTexture !== void 0 && i.push(n.assignTexture(t, "thicknessMap", a.thicknessTexture)), t.attenuationDistance = a.attenuationDistance || 1e400;
		let o = a.attenuationColor || [
			1,
			1,
			1
		];
		return t.attenuationColor = new m().setRGB(o[0], o[1], o[2], ge), Promise.all(i);
	}
}, Wi = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_MATERIALS_IOR;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : C;
	}
	extendMaterialParams(e, t) {
		let n = this.parser.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		let r = n.extensions[this.name];
		return t.ior = r.ior === void 0 ? 1.5 : r.ior, Promise.resolve();
	}
}, Gi = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_MATERIALS_SPECULAR;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : C;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		t.specularIntensity = a.specularFactor === void 0 ? 1 : a.specularFactor, a.specularTexture !== void 0 && i.push(n.assignTexture(t, "specularIntensityMap", a.specularTexture));
		let o = a.specularColorFactor || [
			1,
			1,
			1
		];
		return t.specularColor = new m().setRGB(o[0], o[1], o[2], ge), a.specularColorTexture !== void 0 && i.push(n.assignTexture(t, "specularColorMap", a.specularColorTexture, Ue)), Promise.all(i);
	}
}, Ki = class {
	constructor(e) {
		this.parser = e, this.name = M.EXT_MATERIALS_BUMP;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : C;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		return t.bumpScale = a.bumpFactor === void 0 ? 1 : a.bumpFactor, a.bumpTexture !== void 0 && i.push(n.assignTexture(t, "bumpMap", a.bumpTexture)), Promise.all(i);
	}
}, qi = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_MATERIALS_ANISOTROPY;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : C;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		return a.anisotropyStrength !== void 0 && (t.anisotropy = a.anisotropyStrength), a.anisotropyRotation !== void 0 && (t.anisotropyRotation = a.anisotropyRotation), a.anisotropyTexture !== void 0 && i.push(n.assignTexture(t, "anisotropyMap", a.anisotropyTexture)), Promise.all(i);
	}
}, Ji = class {
	constructor(e) {
		this.parser = e, this.name = M.KHR_TEXTURE_BASISU;
	}
	loadTexture(e) {
		let t = this.parser, n = t.json, r = n.textures[e];
		if (!r.extensions || !r.extensions[this.name]) return null;
		let i = r.extensions[this.name], a = t.options.ktx2Loader;
		if (!a) {
			if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0) throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
			return null;
		}
		return t.loadTextureImage(e, i.source, a);
	}
}, Yi = class {
	constructor(e) {
		this.parser = e, this.name = M.EXT_TEXTURE_WEBP, this.isSupported = null;
	}
	loadTexture(e) {
		let t = this.name, n = this.parser, r = n.json, i = r.textures[e];
		if (!i.extensions || !i.extensions[t]) return null;
		let a = i.extensions[t], o = r.images[a.source], s = n.textureLoader;
		if (o.uri) {
			let e = n.options.manager.getHandler(o.uri);
			e !== null && (s = e);
		}
		return this.detectSupport().then(function(i) {
			if (i) return n.loadTextureImage(e, a.source, s);
			if (r.extensionsRequired && r.extensionsRequired.indexOf(t) >= 0) throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");
			return n.loadTexture(e);
		});
	}
	detectSupport() {
		return this.isSupported ||= new Promise(function(e) {
			let t = new Image();
			t.src = "data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA", t.onload = t.onerror = function() {
				e(t.height === 1);
			};
		}), this.isSupported;
	}
}, Xi = class {
	constructor(e) {
		this.parser = e, this.name = M.EXT_TEXTURE_AVIF, this.isSupported = null;
	}
	loadTexture(e) {
		let t = this.name, n = this.parser, r = n.json, i = r.textures[e];
		if (!i.extensions || !i.extensions[t]) return null;
		let a = i.extensions[t], o = r.images[a.source], s = n.textureLoader;
		if (o.uri) {
			let e = n.options.manager.getHandler(o.uri);
			e !== null && (s = e);
		}
		return this.detectSupport().then(function(i) {
			if (i) return n.loadTextureImage(e, a.source, s);
			if (r.extensionsRequired && r.extensionsRequired.indexOf(t) >= 0) throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");
			return n.loadTexture(e);
		});
	}
	detectSupport() {
		return this.isSupported ||= new Promise(function(e) {
			let t = new Image();
			t.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=", t.onload = t.onerror = function() {
				e(t.height === 1);
			};
		}), this.isSupported;
	}
}, Zi = class {
	constructor(e) {
		this.name = M.EXT_MESHOPT_COMPRESSION, this.parser = e;
	}
	loadBufferView(e) {
		let t = this.parser.json, n = t.bufferViews[e];
		if (n.extensions && n.extensions[this.name]) {
			let e = n.extensions[this.name], r = this.parser.getDependency("buffer", e.buffer), i = this.parser.options.meshoptDecoder;
			if (!i || !i.supported) {
				if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0) throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
				return null;
			}
			return r.then(function(t) {
				let n = e.byteOffset || 0, r = e.byteLength || 0, a = e.count, o = e.byteStride, s = new Uint8Array(t, n, r);
				return i.decodeGltfBufferAsync ? i.decodeGltfBufferAsync(a, o, s, e.mode, e.filter).then(function(e) {
					return e.buffer;
				}) : i.ready.then(function() {
					let t = new ArrayBuffer(a * o);
					return i.decodeGltfBuffer(new Uint8Array(t), a, o, s, e.mode, e.filter), t;
				});
			});
		}
		return null;
	}
}, Qi = class {
	constructor(e) {
		this.name = M.EXT_MESH_GPU_INSTANCING, this.parser = e;
	}
	createNodeMesh(e) {
		let t = this.parser.json, n = t.nodes[e];
		if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null;
		let r = t.meshes[n.mesh];
		for (let e of r.primitives) if (e.mode !== la.TRIANGLES && e.mode !== la.TRIANGLE_STRIP && e.mode !== la.TRIANGLE_FAN && e.mode !== void 0) return null;
		let i = n.extensions[this.name].attributes, a = [], o = {};
		for (let e in i) a.push(this.parser.getDependency("accessor", i[e]).then((t) => (o[e] = t, o[e])));
		return a.length < 1 ? null : (a.push(this.parser.createNodeMesh(e)), Promise.all(a).then((e) => {
			let t = e.pop(), n = t.isGroup ? t.children : [t], r = e[0].count, i = [];
			for (let e of n) {
				let t = new Se(), n = new at(), a = new Re(), s = new at(1, 1, 1), c = new re(e.geometry, e.material, r);
				for (let e = 0; e < r; e++) o.TRANSLATION && n.fromBufferAttribute(o.TRANSLATION, e), o.ROTATION && a.fromBufferAttribute(o.ROTATION, e), o.SCALE && s.fromBufferAttribute(o.SCALE, e), c.setMatrixAt(e, t.compose(n, a, s));
				for (let t in o) if (t === "_COLOR_0") {
					let e = o[t];
					c.instanceColor = new S(e.array, e.itemSize, e.normalized);
				} else t !== "TRANSLATION" && t !== "ROTATION" && t !== "SCALE" && e.geometry.setAttribute(t, o[t]);
				je.prototype.copy.call(c, e), this.parser.assignFinalMaterial(c), i.push(c);
			}
			return t.isGroup ? (t.clear(), t.add(...i), t) : i[0];
		}));
	}
}, $i = "glTF", ea = 12, ta = {
	JSON: 0x4e4f534a,
	BIN: 5130562
}, na = class {
	constructor(e) {
		this.name = M.KHR_BINARY_GLTF, this.content = null, this.body = null;
		let t = new DataView(e, 0, ea), n = new TextDecoder();
		if (this.header = {
			magic: n.decode(new Uint8Array(e.slice(0, 4))),
			version: t.getUint32(4, !0),
			length: t.getUint32(8, !0)
		}, this.header.magic !== $i) throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
		if (this.header.version < 2) throw Error("THREE.GLTFLoader: Legacy binary file detected.");
		let r = this.header.length - ea, i = new DataView(e, ea), a = 0;
		for (; a < r;) {
			let t = i.getUint32(a, !0);
			a += 4;
			let r = i.getUint32(a, !0);
			if (a += 4, r === ta.JSON) {
				let r = new Uint8Array(e, ea + a, t);
				this.content = n.decode(r);
			} else if (r === ta.BIN) {
				let n = ea + a;
				this.body = e.slice(n, n + t);
			}
			a += t;
		}
		if (this.content === null) throw Error("THREE.GLTFLoader: JSON content not found.");
	}
}, ra = class {
	constructor(e, t) {
		if (!t) throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
		this.name = M.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = t, this.dracoLoader.preload();
	}
	decodePrimitive(e, t) {
		let n = this.json, r = this.dracoLoader, i = e.extensions[this.name].bufferView, a = e.extensions[this.name].attributes, o = {}, s = {}, c = {};
		for (let e in a) {
			let t = fa[e] || e.toLowerCase();
			o[t] = a[e];
		}
		for (let t in e.attributes) {
			let r = fa[t] || t.toLowerCase();
			if (a[t] !== void 0) {
				let i = n.accessors[e.attributes[t]];
				c[r] = ua[i.componentType].name, s[r] = i.normalized === !0;
			}
		}
		return t.getDependency("bufferView", i).then(function(e) {
			return new Promise(function(t, n) {
				r.decodeDracoFile(e, function(e) {
					for (let t in e.attributes) {
						let n = e.attributes[t], r = s[t];
						r !== void 0 && (n.normalized = r);
					}
					t(e);
				}, o, c, ge, n);
			});
		});
	}
}, ia = class {
	constructor() {
		this.name = M.KHR_TEXTURE_TRANSFORM;
	}
	extendTexture(e, t) {
		return (t.texCoord === void 0 || t.texCoord === e.channel) && t.offset === void 0 && t.rotation === void 0 && t.scale === void 0 || (e = e.clone(), t.texCoord !== void 0 && (e.channel = t.texCoord), t.offset !== void 0 && e.offset.fromArray(t.offset), t.rotation !== void 0 && (e.rotation = t.rotation), t.scale !== void 0 && e.repeat.fromArray(t.scale), e.needsUpdate = !0), e;
	}
}, aa = class {
	constructor() {
		this.name = M.KHR_MESH_QUANTIZATION;
	}
}, oa = class extends oe {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	copySampleValue_(e) {
		let t = this.resultBuffer, n = this.sampleValues, r = this.valueSize, i = e * r * 3 + r;
		for (let e = 0; e !== r; e++) t[e] = n[i + e];
		return t;
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = o * 2, c = o * 3, l = r - t, u = (n - t) / l, d = u * u, f = d * u, p = e * c, m = p - c, h = -2 * f + 3 * d, g = f - d, _ = 1 - h, v = g - d + u;
		for (let e = 0; e !== o; e++) {
			let t = a[m + e + o], n = a[m + e + s] * l, r = a[p + e + o], c = a[p + e] * l;
			i[e] = _ * t + v * n + h * r + g * c;
		}
		return i;
	}
}, sa = new Re(), ca = class extends oa {
	interpolate_(e, t, n, r) {
		let i = super.interpolate_(e, t, n, r);
		return sa.fromArray(i).normalize().toArray(i), i;
	}
}, la = {
	FLOAT: 5126,
	FLOAT_MAT3: 35675,
	FLOAT_MAT4: 35676,
	FLOAT_VEC2: 35664,
	FLOAT_VEC3: 35665,
	FLOAT_VEC4: 35666,
	LINEAR: 9729,
	REPEAT: 10497,
	SAMPLER_2D: 35678,
	POINTS: 0,
	LINES: 1,
	LINE_LOOP: 2,
	LINE_STRIP: 3,
	TRIANGLES: 4,
	TRIANGLE_STRIP: 5,
	TRIANGLE_FAN: 6,
	UNSIGNED_BYTE: 5121,
	UNSIGNED_SHORT: 5123
}, ua = {
	5120: Int8Array,
	5121: Uint8Array,
	5122: Int16Array,
	5123: Uint16Array,
	5125: Uint32Array,
	5126: Float32Array
}, N = {
	9728: Ee,
	9729: pe,
	9984: Oe,
	9985: he,
	9986: De,
	9987: me
}, P = {
	33071: f,
	33648: Te,
	10497: He
}, da = {
	SCALAR: 1,
	VEC2: 2,
	VEC3: 3,
	VEC4: 4,
	MAT2: 4,
	MAT3: 9,
	MAT4: 16
}, fa = {
	POSITION: "position",
	NORMAL: "normal",
	TANGENT: "tangent",
	TEXCOORD_0: "uv",
	TEXCOORD_1: "uv1",
	TEXCOORD_2: "uv2",
	TEXCOORD_3: "uv3",
	COLOR_0: "color",
	WEIGHTS_0: "skinWeight",
	JOINTS_0: "skinIndex"
}, pa = {
	scale: "scale",
	translation: "position",
	rotation: "quaternion",
	weights: "morphTargetInfluences"
}, ma = {
	CUBICSPLINE: void 0,
	LINEAR: ce,
	STEP: se
}, ha = {
	OPAQUE: "OPAQUE",
	MASK: "MASK",
	BLEND: "BLEND"
};
function ga(e) {
	return e.DefaultMaterial === void 0 && (e.DefaultMaterial = new w({
		color: 0xffffff,
		emissive: 0,
		metalness: 1,
		roughness: 1,
		transparent: !1,
		depthTest: !0,
		side: ee
	})), e.DefaultMaterial;
}
function _a(e, t, n) {
	for (let r in n.extensions) e[r] === void 0 && (t.userData.gltfExtensions = t.userData.gltfExtensions || {}, t.userData.gltfExtensions[r] = n.extensions[r]);
}
function va(e, t) {
	t.extras !== void 0 && (typeof t.extras == "object" ? Object.assign(e.userData, t.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
}
function ya(e, t, n) {
	let r = !1, i = !1, a = !1;
	for (let e = 0, n = t.length; e < n; e++) {
		let n = t[e];
		if (n.POSITION !== void 0 && (r = !0), n.NORMAL !== void 0 && (i = !0), n.COLOR_0 !== void 0 && (a = !0), r && i && a) break;
	}
	if (!r && !i && !a) return Promise.resolve(e);
	let o = [], s = [], c = [];
	for (let l = 0, u = t.length; l < u; l++) {
		let u = t[l];
		if (r) {
			let t = u.POSITION === void 0 ? e.attributes.position : n.getDependency("accessor", u.POSITION);
			o.push(t);
		}
		if (i) {
			let t = u.NORMAL === void 0 ? e.attributes.normal : n.getDependency("accessor", u.NORMAL);
			s.push(t);
		}
		if (a) {
			let t = u.COLOR_0 === void 0 ? e.attributes.color : n.getDependency("accessor", u.COLOR_0);
			c.push(t);
		}
	}
	return Promise.all([
		Promise.all(o),
		Promise.all(s),
		Promise.all(c)
	]).then(function(t) {
		let n = t[0], o = t[1], s = t[2];
		return r && (e.morphAttributes.position = n), i && (e.morphAttributes.normal = o), a && (e.morphAttributes.color = s), e.morphTargetsRelative = !0, e;
	});
}
function ba(e, t) {
	if (e.updateMorphTargets(), t.weights !== void 0) for (let n = 0, r = t.weights.length; n < r; n++) e.morphTargetInfluences[n] = t.weights[n];
	if (t.extras && Array.isArray(t.extras.targetNames)) {
		let n = t.extras.targetNames;
		if (e.morphTargetInfluences.length === n.length) {
			e.morphTargetDictionary = {};
			for (let t = 0, r = n.length; t < r; t++) e.morphTargetDictionary[n[t]] = t;
		} else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
	}
}
function xa(e) {
	let t, n = e.extensions && e.extensions[M.KHR_DRACO_MESH_COMPRESSION];
	if (t = n ? "draco:" + n.bufferView + ":" + n.indices + ":" + Sa(n.attributes) : e.indices + ":" + Sa(e.attributes) + ":" + e.mode, e.targets !== void 0) for (let n = 0, r = e.targets.length; n < r; n++) t += ":" + Sa(e.targets[n]);
	return t;
}
function Sa(e) {
	let t = "", n = Object.keys(e).sort();
	for (let r = 0, i = n.length; r < i; r++) t += n[r] + ":" + e[n[r]] + ";";
	return t;
}
function Ca(e) {
	switch (e) {
		case Int8Array: return 1 / 127;
		case Uint8Array: return 1 / 255;
		case Int16Array: return 1 / 32767;
		case Uint16Array: return 1 / 65535;
		default: throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
	}
}
function wa(e) {
	return e.search(/\.jpe?g($|\?)/i) > 0 || e.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : e.search(/\.webp($|\?)/i) > 0 || e.search(/^data\:image\/webp/) === 0 ? "image/webp" : e.search(/\.ktx2($|\?)/i) > 0 || e.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png";
}
var Ta = new Se(), Ea = class {
	constructor(e = {}, t = {}) {
		this.json = e, this.extensions = {}, this.plugins = {}, this.options = t, this.cache = new Pi(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = {
			refs: {},
			uses: {}
		}, this.cameraCache = {
			refs: {},
			uses: {}
		}, this.lightCache = {
			refs: {},
			uses: {}
		}, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
		let n = !1, r = -1, i = !1, a = -1;
		if (typeof navigator < "u") {
			let e = navigator.userAgent;
			n = /^((?!chrome|android).)*safari/i.test(e) === !0;
			let t = e.match(/Version\/(\d+)/);
			r = n && t ? parseInt(t[1], 10) : -1, i = e.indexOf("Firefox") > -1, a = i ? e.match(/Firefox\/([0-9]+)\./)[1] : -1;
		}
		this.textureLoader = typeof createImageBitmap > "u" || n && r < 17 || i && a < 98 ? new $e(this.options.manager) : new x(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new y(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0);
	}
	setExtensions(e) {
		this.extensions = e;
	}
	setPlugins(e) {
		this.plugins = e;
	}
	parse(e, t) {
		let n = this, r = this.json, i = this.extensions;
		this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(e) {
			return e._markDefs && e._markDefs();
		}), Promise.all(this._invokeAll(function(e) {
			return e.beforeRoot && e.beforeRoot();
		})).then(function() {
			return Promise.all([
				n.getDependencies("scene"),
				n.getDependencies("animation"),
				n.getDependencies("camera")
			]);
		}).then(function(t) {
			let a = {
				scene: t[0][r.scene || 0],
				scenes: t[0],
				animations: t[1],
				cameras: t[2],
				asset: r.asset,
				parser: n,
				userData: {}
			};
			return _a(i, a, r), va(a, r), Promise.all(n._invokeAll(function(e) {
				return e.afterRoot && e.afterRoot(a);
			})).then(function() {
				for (let e of a.scenes) e.updateMatrixWorld();
				e(a);
			});
		}).catch(t);
	}
	_markDefs() {
		let e = this.json.nodes || [], t = this.json.skins || [], n = this.json.meshes || [];
		for (let n = 0, r = t.length; n < r; n++) {
			let r = t[n].joints;
			for (let t = 0, n = r.length; t < n; t++) e[r[t]].isBone = !0;
		}
		for (let t = 0, r = e.length; t < r; t++) {
			let r = e[t];
			r.mesh !== void 0 && (this._addNodeRef(this.meshCache, r.mesh), r.skin !== void 0 && (n[r.mesh].isSkinnedMesh = !0)), r.camera !== void 0 && this._addNodeRef(this.cameraCache, r.camera);
		}
	}
	_addNodeRef(e, t) {
		t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
	}
	_getNodeRef(e, t, n) {
		if (e.refs[t] <= 1) return n;
		let r = n.clone(), i = (e, t) => {
			let n = this.associations.get(e);
			n != null && this.associations.set(t, n);
			for (let [n, r] of e.children.entries()) i(r, t.children[n]);
		};
		return i(n, r), r.name += "_instance_" + e.uses[t]++, r;
	}
	_invokeOne(e) {
		let t = Object.values(this.plugins);
		t.push(this);
		for (let n = 0; n < t.length; n++) {
			let r = e(t[n]);
			if (r) return r;
		}
		return null;
	}
	_invokeAll(e) {
		let t = Object.values(this.plugins);
		t.unshift(this);
		let n = [];
		for (let r = 0; r < t.length; r++) {
			let i = e(t[r]);
			i && n.push(i);
		}
		return n;
	}
	getDependency(e, t) {
		let n = e + ":" + t, r = this.cache.get(n);
		if (!r) {
			switch (e) {
				case "scene":
					r = this.loadScene(t);
					break;
				case "node":
					r = this._invokeOne(function(e) {
						return e.loadNode && e.loadNode(t);
					});
					break;
				case "mesh":
					r = this._invokeOne(function(e) {
						return e.loadMesh && e.loadMesh(t);
					});
					break;
				case "accessor":
					r = this.loadAccessor(t);
					break;
				case "bufferView":
					r = this._invokeOne(function(e) {
						return e.loadBufferView && e.loadBufferView(t);
					});
					break;
				case "buffer":
					r = this.loadBuffer(t);
					break;
				case "material":
					r = this._invokeOne(function(e) {
						return e.loadMaterial && e.loadMaterial(t);
					});
					break;
				case "texture":
					r = this._invokeOne(function(e) {
						return e.loadTexture && e.loadTexture(t);
					});
					break;
				case "skin":
					r = this.loadSkin(t);
					break;
				case "animation":
					r = this._invokeOne(function(e) {
						return e.loadAnimation && e.loadAnimation(t);
					});
					break;
				case "camera":
					r = this.loadCamera(t);
					break;
				default: if (r = this._invokeOne(function(n) {
					return n != this && n.getDependency && n.getDependency(e, t);
				}), !r) throw Error("Unknown type: " + e);
			}
			this.cache.add(n, r);
		}
		return r;
	}
	getDependencies(e) {
		let t = this.cache.get(e);
		if (!t) {
			let n = this, r = this.json[e + (e === "mesh" ? "es" : "s")] || [];
			t = Promise.all(r.map(function(t, r) {
				return n.getDependency(e, r);
			})), this.cache.add(e, t);
		}
		return t;
	}
	loadBuffer(e) {
		let t = this.json.buffers[e], n = this.fileLoader;
		if (t.type && t.type !== "arraybuffer") throw Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
		if (t.uri === void 0 && e === 0) return Promise.resolve(this.extensions[M.KHR_BINARY_GLTF].body);
		let r = this.options;
		return new Promise(function(e, i) {
			n.load(ye.resolveURL(t.uri, r.path), e, void 0, function() {
				i(/* @__PURE__ */ Error("THREE.GLTFLoader: Failed to load buffer \"" + t.uri + "\"."));
			});
		});
	}
	loadBufferView(e) {
		let t = this.json.bufferViews[e];
		return this.getDependency("buffer", t.buffer).then(function(e) {
			let n = t.byteLength || 0, r = t.byteOffset || 0;
			return e.slice(r, r + n);
		});
	}
	loadAccessor(e) {
		let t = this, n = this.json, r = this.json.accessors[e];
		if (r.bufferView === void 0 && r.sparse === void 0) {
			let e = da[r.type], t = ua[r.componentType], n = r.normalized === !0, i = new t(r.count * e);
			return Promise.resolve(new l(i, e, n));
		}
		let i = [];
		return r.bufferView === void 0 ? i.push(null) : i.push(this.getDependency("bufferView", r.bufferView)), r.sparse !== void 0 && (i.push(this.getDependency("bufferView", r.sparse.indices.bufferView)), i.push(this.getDependency("bufferView", r.sparse.values.bufferView))), Promise.all(i).then(function(e) {
			let i = e[0], a = da[r.type], o = ua[r.componentType], s = o.BYTES_PER_ELEMENT, c = s * a, u = r.byteOffset || 0, d = r.bufferView === void 0 ? void 0 : n.bufferViews[r.bufferView].byteStride, f = r.normalized === !0, p, m;
			if (d && d !== c) {
				let e = Math.floor(u / d), n = "InterleavedBuffer:" + r.bufferView + ":" + r.componentType + ":" + e + ":" + r.count, c = t.cache.get(n);
				c || (p = new o(i, e * d, r.count * d / s), c = new ie(p, d / s), t.cache.add(n, c)), m = new ae(c, a, u % d / s, f);
			} else p = i === null ? new o(r.count * a) : new o(i, u, r.count * a), m = new l(p, a, f);
			if (r.sparse !== void 0) {
				let t = da.SCALAR, n = ua[r.sparse.indices.componentType], s = r.sparse.indices.byteOffset || 0, c = r.sparse.values.byteOffset || 0, u = new n(e[1], s, r.sparse.count * t), d = new o(e[2], c, r.sparse.count * a);
				i !== null && (m = new l(m.array.slice(), m.itemSize, m.normalized)), m.normalized = !1;
				for (let e = 0, t = u.length; e < t; e++) {
					let t = u[e];
					if (m.setX(t, d[e * a]), a >= 2 && m.setY(t, d[e * a + 1]), a >= 3 && m.setZ(t, d[e * a + 2]), a >= 4 && m.setW(t, d[e * a + 3]), a >= 5) throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
				}
				m.normalized = f;
			}
			return m;
		});
	}
	loadTexture(e) {
		let t = this.json, n = this.options, r = t.textures[e].source, i = t.images[r], a = this.textureLoader;
		if (i.uri) {
			let e = n.manager.getHandler(i.uri);
			e !== null && (a = e);
		}
		return this.loadTextureImage(e, r, a);
	}
	loadTextureImage(e, t, n) {
		let r = this, i = this.json, a = i.textures[e], o = i.images[t], s = (o.uri || o.bufferView) + ":" + a.sampler;
		if (this.textureCache[s]) return this.textureCache[s];
		let c = this.loadImageSource(t, n).then(function(t) {
			t.flipY = !1, t.name = a.name || o.name || "", t.name === "" && typeof o.uri == "string" && o.uri.startsWith("data:image/") === !1 && (t.name = o.uri);
			let n = (i.samplers || {})[a.sampler] || {};
			return t.magFilter = N[n.magFilter] || pe, t.minFilter = N[n.minFilter] || me, t.wrapS = P[n.wrapS] || He, t.wrapT = P[n.wrapT] || He, t.generateMipmaps = !t.isCompressedTexture && t.minFilter !== Ee && t.minFilter !== pe, r.associations.set(t, { textures: e }), t;
		}).catch(function() {
			return null;
		});
		return this.textureCache[s] = c, c;
	}
	loadImageSource(e, t) {
		let n = this, r = this.json, i = this.options;
		if (this.sourceCache[e] !== void 0) return this.sourceCache[e].then((e) => e.clone());
		let a = r.images[e], o = self.URL || self.webkitURL, s = a.uri || "", c = !1;
		if (a.bufferView !== void 0) s = n.getDependency("bufferView", a.bufferView).then(function(e) {
			c = !0;
			let t = new Blob([e], { type: a.mimeType });
			return s = o.createObjectURL(t), s;
		});
		else if (a.uri === void 0) throw Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
		let l = Promise.resolve(s).then(function(e) {
			return new Promise(function(n, r) {
				let a = n;
				t.isImageBitmapLoader === !0 && (a = function(e) {
					let t = new Qe(e);
					t.needsUpdate = !0, n(t);
				}), t.load(ye.resolveURL(e, i.path), a, void 0, r);
			});
		}).then(function(e) {
			return c === !0 && o.revokeObjectURL(s), va(e, a), e.userData.mimeType = a.mimeType || wa(a.uri), e;
		}).catch(function(e) {
			throw console.error("THREE.GLTFLoader: Couldn't load texture", s), e;
		});
		return this.sourceCache[e] = l, l;
	}
	assignTexture(e, t, n, r) {
		let i = this;
		return this.getDependency("texture", n.index).then(function(a) {
			if (!a) return null;
			if (n.texCoord !== void 0 && n.texCoord > 0 && (a = a.clone(), a.channel = n.texCoord), i.extensions[M.KHR_TEXTURE_TRANSFORM]) {
				let e = n.extensions === void 0 ? void 0 : n.extensions[M.KHR_TEXTURE_TRANSFORM];
				if (e) {
					let t = i.associations.get(a);
					a = i.extensions[M.KHR_TEXTURE_TRANSFORM].extendTexture(a, e), i.associations.set(a, t);
				}
			}
			return r !== void 0 && (a.colorSpace = r), e[t] = a, a;
		});
	}
	assignFinalMaterial(e) {
		let t = e.geometry, n = e.material, r = t.attributes.tangent === void 0, i = t.attributes.color !== void 0, a = t.attributes.normal === void 0;
		if (e.isPoints) {
			let e = "PointsMaterial:" + n.uuid, t = this.cache.get(e);
			t || (t = new Ie(), be.prototype.copy.call(t, n), t.color.copy(n.color), t.map = n.map, t.sizeAttenuation = !1, this.cache.add(e, t)), n = t;
		} else if (e.isLine) {
			let e = "LineBasicMaterial:" + n.uuid, t = this.cache.get(e);
			t || (t = new ue(), be.prototype.copy.call(t, n), t.color.copy(n.color), t.map = n.map, this.cache.add(e, t)), n = t;
		}
		if (r || i || a) {
			let e = "ClonedMaterial:" + n.uuid + ":";
			r && (e += "derivative-tangents:"), i && (e += "vertex-colors:"), a && (e += "flat-shading:");
			let t = this.cache.get(e);
			t || (t = n.clone(), i && (t.vertexColors = !0), a && (t.flatShading = !0), r && (t.normalScale && (t.normalScale.y *= -1), t.clearcoatNormalScale && (t.clearcoatNormalScale.y *= -1)), this.cache.add(e, t), this.associations.set(t, this.associations.get(n))), n = t;
		}
		e.material = n;
	}
	getMaterialType() {
		return w;
	}
	loadMaterial(e) {
		let t = this, n = this.json, r = this.extensions, i = n.materials[e], a, o = {}, s = i.extensions || {}, c = [];
		if (s[M.KHR_MATERIALS_UNLIT]) {
			let e = r[M.KHR_MATERIALS_UNLIT];
			a = e.getMaterialType(), c.push(e.extendParams(o, i, t));
		} else {
			let n = i.pbrMetallicRoughness || {};
			if (o.color = new m(1, 1, 1), o.opacity = 1, Array.isArray(n.baseColorFactor)) {
				let e = n.baseColorFactor;
				o.color.setRGB(e[0], e[1], e[2], ge), o.opacity = e[3];
			}
			n.baseColorTexture !== void 0 && c.push(t.assignTexture(o, "map", n.baseColorTexture, Ue)), o.metalness = n.metallicFactor === void 0 ? 1 : n.metallicFactor, o.roughness = n.roughnessFactor === void 0 ? 1 : n.roughnessFactor, n.metallicRoughnessTexture !== void 0 && (c.push(t.assignTexture(o, "metalnessMap", n.metallicRoughnessTexture)), c.push(t.assignTexture(o, "roughnessMap", n.metallicRoughnessTexture))), a = this._invokeOne(function(t) {
				return t.getMaterialType && t.getMaterialType(e);
			}), c.push(Promise.all(this._invokeAll(function(t) {
				return t.extendMaterialParams && t.extendMaterialParams(e, o);
			})));
		}
		i.doubleSided === !0 && (o.side = _);
		let l = i.alphaMode || ha.OPAQUE;
		if (l === ha.BLEND ? (o.transparent = !0, o.depthWrite = !1) : (o.transparent = !1, l === ha.MASK && (o.alphaTest = i.alphaCutoff === void 0 ? .5 : i.alphaCutoff)), i.normalTexture !== void 0 && a !== we && (c.push(t.assignTexture(o, "normalMap", i.normalTexture)), o.normalScale = new it(1, 1), i.normalTexture.scale !== void 0)) {
			let e = i.normalTexture.scale;
			o.normalScale.set(e, e);
		}
		if (i.occlusionTexture !== void 0 && a !== we && (c.push(t.assignTexture(o, "aoMap", i.occlusionTexture)), i.occlusionTexture.strength !== void 0 && (o.aoMapIntensity = i.occlusionTexture.strength)), i.emissiveFactor !== void 0 && a !== we) {
			let e = i.emissiveFactor;
			o.emissive = new m().setRGB(e[0], e[1], e[2], ge);
		}
		return i.emissiveTexture !== void 0 && a !== we && c.push(t.assignTexture(o, "emissiveMap", i.emissiveTexture, Ue)), Promise.all(c).then(function() {
			let n = new a(o);
			return i.name && (n.name = i.name), va(n, i), t.associations.set(n, { materials: e }), i.extensions && _a(r, n, i), n;
		});
	}
	createUniqueName(e) {
		let t = Le.sanitizeNodeName(e || "");
		return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : (this.nodeNamesUsed[t] = 0, t);
	}
	loadGeometries(e) {
		let t = this, n = this.extensions, r = this.primitiveCache;
		function i(e) {
			return n[M.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e, t).then(function(n) {
				return Oa(n, e, t);
			});
		}
		let a = [];
		for (let n = 0, o = e.length; n < o; n++) {
			let o = e[n], s = xa(o), c = r[s];
			if (c) a.push(c.promise);
			else {
				let e;
				e = o.extensions && o.extensions[M.KHR_DRACO_MESH_COMPRESSION] ? i(o) : Oa(new u(), o, t), r[s] = {
					primitive: o,
					promise: e
				}, a.push(e);
			}
		}
		return Promise.all(a);
	}
	loadMesh(e) {
		let t = this, n = this.json, r = this.extensions, i = n.meshes[e], a = i.primitives, o = [];
		for (let e = 0, t = a.length; e < t; e++) {
			let t = a[e].material === void 0 ? ga(this.cache) : this.getDependency("material", a[e].material);
			o.push(t);
		}
		return o.push(t.loadGeometries(a)), Promise.all(o).then(function(n) {
			let o = n.slice(0, n.length - 1), s = n[n.length - 1], c = [];
			for (let n = 0, l = s.length; n < l; n++) {
				let l = s[n], u = a[n], d, f = o[n];
				if (u.mode === la.TRIANGLES || u.mode === la.TRIANGLE_STRIP || u.mode === la.TRIANGLE_FAN || u.mode === void 0) d = i.isSkinnedMesh === !0 ? new Ye(l, f) : new Ce(l, f), d.isSkinnedMesh === !0 && d.normalizeSkinWeights(), u.mode === la.TRIANGLE_STRIP ? d.geometry = Mi(d.geometry, tt) : u.mode === la.TRIANGLE_FAN && (d.geometry = Mi(d.geometry, et));
				else if (u.mode === la.LINES) d = new fe(l, f);
				else if (u.mode === la.LINE_STRIP) d = new le(l, f);
				else if (u.mode === la.LINE_LOOP) d = new de(l, f);
				else if (u.mode === la.POINTS) d = new Fe(l, f);
				else throw Error("THREE.GLTFLoader: Primitive mode unsupported: " + u.mode);
				Object.keys(d.geometry.morphAttributes).length > 0 && ba(d, i), d.name = t.createUniqueName(i.name || "mesh_" + e), va(d, i), u.extensions && _a(r, d, u), t.assignFinalMaterial(d), c.push(d);
			}
			for (let n = 0, r = c.length; n < r; n++) t.associations.set(c[n], {
				meshes: e,
				primitives: n
			});
			if (c.length === 1) return i.extensions && _a(r, c[0], i), c[0];
			let l = new te();
			i.extensions && _a(r, l, i), t.associations.set(l, { meshes: e });
			for (let e = 0, t = c.length; e < t; e++) l.add(c[e]);
			return l;
		});
	}
	loadCamera(e) {
		let t, n = this.json.cameras[e], r = n[n.type];
		if (!r) console.warn("THREE.GLTFLoader: Missing camera parameters.");
		else return n.type === "perspective" ? t = new Ne(xe.radToDeg(r.yfov), r.aspectRatio || 1, r.znear || 1, r.zfar || 2e6) : n.type === "orthographic" && (t = new Me(-r.xmag, r.xmag, r.ymag, -r.ymag, r.znear, r.zfar)), n.name && (t.name = this.createUniqueName(n.name)), va(t, n), Promise.resolve(t);
	}
	loadSkin(e) {
		let t = this.json.skins[e], n = [];
		for (let e = 0, r = t.joints.length; e < r; e++) n.push(this._loadNodeShallow(t.joints[e]));
		return t.inverseBindMatrices === void 0 ? n.push(null) : n.push(this.getDependency("accessor", t.inverseBindMatrices)), Promise.all(n).then(function(e) {
			let n = e.pop(), r = e, i = [], a = [];
			for (let e = 0, o = r.length; e < o; e++) {
				let o = r[e];
				if (o) {
					i.push(o);
					let t = new Se();
					n !== null && t.fromArray(n.array, e * 16), a.push(t);
				} else console.warn("THREE.GLTFLoader: Joint \"%s\" could not be found.", t.joints[e]);
			}
			return new Je(i, a);
		});
	}
	loadAnimation(e) {
		let t = this.json, n = this, r = t.animations[e], a = r.name ? r.name : "animation_" + e, o = [], s = [], c = [], l = [], u = [];
		for (let e = 0, t = r.channels.length; e < t; e++) {
			let t = r.channels[e], n = r.samplers[t.sampler], i = t.target, a = i.node, d = r.parameters === void 0 ? n.input : r.parameters[n.input], f = r.parameters === void 0 ? n.output : r.parameters[n.output];
			i.node !== void 0 && (o.push(this.getDependency("node", a)), s.push(this.getDependency("accessor", d)), c.push(this.getDependency("accessor", f)), l.push(n), u.push(i));
		}
		return Promise.all([
			Promise.all(o),
			Promise.all(s),
			Promise.all(c),
			Promise.all(l),
			Promise.all(u)
		]).then(function(e) {
			let t = e[0], r = e[1], o = e[2], s = e[3], c = e[4], l = [];
			for (let e = 0, i = t.length; e < i; e++) {
				let i = t[e], a = r[e], u = o[e], d = s[e], f = c[e];
				if (i === void 0) continue;
				i.updateMatrix && i.updateMatrix();
				let p = n._createAnimationTracks(i, a, u, d, f);
				if (p) for (let e = 0; e < p.length; e++) l.push(p[e]);
			}
			return new i(a, void 0, l);
		});
	}
	createNodeMesh(e) {
		let t = this.json, n = this, r = t.nodes[e];
		return r.mesh === void 0 ? null : n.getDependency("mesh", r.mesh).then(function(e) {
			let t = n._getNodeRef(n.meshCache, r.mesh, e);
			return r.weights !== void 0 && t.traverse(function(e) {
				if (e.isMesh) for (let t = 0, n = r.weights.length; t < n; t++) e.morphTargetInfluences[t] = r.weights[t];
			}), t;
		});
	}
	loadNode(e) {
		let t = this.json, n = this, r = t.nodes[e], i = n._loadNodeShallow(e), a = [], o = r.children || [];
		for (let e = 0, t = o.length; e < t; e++) a.push(n.getDependency("node", o[e]));
		let s = r.skin === void 0 ? Promise.resolve(null) : n.getDependency("skin", r.skin);
		return Promise.all([
			i,
			Promise.all(a),
			s
		]).then(function(e) {
			let t = e[0], n = e[1], r = e[2];
			r !== null && t.traverse(function(e) {
				e.isSkinnedMesh && e.bind(r, Ta);
			});
			for (let e = 0, r = n.length; e < r; e++) t.add(n[e]);
			return t;
		});
	}
	_loadNodeShallow(e) {
		let t = this.json, n = this.extensions, r = this;
		if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
		let i = t.nodes[e], a = i.name ? r.createUniqueName(i.name) : "", s = [], c = r._invokeOne(function(t) {
			return t.createNodeMesh && t.createNodeMesh(e);
		});
		return c && s.push(c), i.camera !== void 0 && s.push(r.getDependency("camera", i.camera).then(function(e) {
			return r._getNodeRef(r.cameraCache, i.camera, e);
		})), r._invokeAll(function(t) {
			return t.createNodeAttachment && t.createNodeAttachment(e);
		}).forEach(function(e) {
			s.push(e);
		}), this.nodeCache[e] = Promise.all(s).then(function(t) {
			let s;
			if (s = i.isBone === !0 ? new o() : t.length > 1 ? new te() : t.length === 1 ? t[0] : new je(), s !== t[0]) for (let e = 0, n = t.length; e < n; e++) s.add(t[e]);
			if (i.name && (s.userData.name = i.name, s.name = a), va(s, i), i.extensions && _a(n, s, i), i.matrix !== void 0) {
				let e = new Se();
				e.fromArray(i.matrix), s.applyMatrix4(e);
			} else i.translation !== void 0 && s.position.fromArray(i.translation), i.rotation !== void 0 && s.quaternion.fromArray(i.rotation), i.scale !== void 0 && s.scale.fromArray(i.scale);
			return r.associations.has(s) || r.associations.set(s, {}), r.associations.get(s).nodes = e, s;
		}), this.nodeCache[e];
	}
	loadScene(e) {
		let t = this.extensions, n = this.json.scenes[e], r = this, i = new te();
		n.name && (i.name = r.createUniqueName(n.name)), va(i, n), n.extensions && _a(t, i, n);
		let a = n.nodes || [], o = [];
		for (let e = 0, t = a.length; e < t; e++) o.push(r.getDependency("node", a[e]));
		return Promise.all(o).then(function(e) {
			for (let t = 0, n = e.length; t < n; t++) i.add(e[t]);
			return r.associations = ((e) => {
				let t = /* @__PURE__ */ new Map();
				for (let [e, n] of r.associations) (e instanceof be || e instanceof Qe) && t.set(e, n);
				return e.traverse((e) => {
					let n = r.associations.get(e);
					n != null && t.set(e, n);
				}), t;
			})(i), i;
		});
	}
	_createAnimationTracks(e, t, n, r, i) {
		let a = [], o = e.name ? e.name : e.uuid, s = [];
		pa[i.path] === pa.weights ? e.traverse(function(e) {
			e.morphTargetInfluences && s.push(e.name ? e.name : e.uuid);
		}) : s.push(o);
		let c;
		switch (pa[i.path]) {
			case pa.weights:
				c = Ae;
				break;
			case pa.rotation:
				c = ze;
				break;
			case pa.position:
			case pa.scale:
				c = ot;
				break;
			default: c = n.itemSize === 1 ? Ae : ot;
		}
		let l = r.interpolation === void 0 ? ce : ma[r.interpolation], u = this._getArrayFromAccessor(n);
		for (let e = 0, n = s.length; e < n; e++) {
			let n = new c(s[e] + "." + pa[i.path], t.array, u, l);
			r.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(n), a.push(n);
		}
		return a;
	}
	_getArrayFromAccessor(e) {
		let t = e.array;
		if (e.normalized) {
			let e = Ca(t.constructor), n = new Float32Array(t.length);
			for (let r = 0, i = t.length; r < i; r++) n[r] = t[r] * e;
			t = n;
		}
		return t;
	}
	_createCubicSplineTrackInterpolant(e) {
		e.createInterpolant = function(e) {
			return new (this instanceof ze ? ca : oa)(this.times, this.values, this.getValueSize() / 3, e);
		}, e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0;
	}
};
function Da(e, t, n) {
	let r = t.attributes, i = new s();
	if (r.POSITION !== void 0) {
		let e = n.json.accessors[r.POSITION], t = e.min, a = e.max;
		if (t !== void 0 && a !== void 0) {
			if (i.set(new at(t[0], t[1], t[2]), new at(a[0], a[1], a[2])), e.normalized) {
				let t = Ca(ua[e.componentType]);
				i.min.multiplyScalar(t), i.max.multiplyScalar(t);
			}
		} else {
			console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			return;
		}
	} else return;
	let a = t.targets;
	if (a !== void 0) {
		let e = new at(), t = new at();
		for (let r = 0, i = a.length; r < i; r++) {
			let i = a[r];
			if (i.POSITION !== void 0) {
				let r = n.json.accessors[i.POSITION], a = r.min, o = r.max;
				if (a !== void 0 && o !== void 0) {
					if (t.setX(Math.max(Math.abs(a[0]), Math.abs(o[0]))), t.setY(Math.max(Math.abs(a[1]), Math.abs(o[1]))), t.setZ(Math.max(Math.abs(a[2]), Math.abs(o[2]))), r.normalized) {
						let e = Ca(ua[r.componentType]);
						t.multiplyScalar(e);
					}
					e.max(t);
				} else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			}
		}
		i.expandByVector(e);
	}
	e.boundingBox = i;
	let o = new Xe();
	i.getCenter(o.center), o.radius = i.min.distanceTo(i.max) / 2, e.boundingSphere = o;
}
function Oa(e, t, n) {
	let r = t.attributes, i = [];
	function a(t, r) {
		return n.getDependency("accessor", t).then(function(t) {
			e.setAttribute(r, t);
		});
	}
	for (let t in r) {
		let n = fa[t] || t.toLowerCase();
		n in e.attributes || i.push(a(r[t], n));
	}
	if (t.indices !== void 0 && !e.index) {
		let r = n.getDependency("accessor", t.indices).then(function(t) {
			e.setIndex(t);
		});
		i.push(r);
	}
	return h.workingColorSpace !== ge && "COLOR_0" in r && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${h.workingColorSpace}" not supported.`), va(e, t), Da(e, t, n), Promise.all(i).then(function() {
		return t.targets === void 0 ? e : ya(e, t.targets, n);
	});
}
// src/state.js
var ka = import.meta.url.replace(/[^/]*$/, ""), Aa = new URLSearchParams(location.search), F = {
	el: null,
	pin: null,
	p: 0,
	raw: 0,
	vel: 0,
	t: 0,
	px: 0,
	py: 0,
	sx: 0,
	sy: 0,
	mobile: !1,
	tier: 2,
	open: 0,
	headZ: -34,
	camZ: 12,
	flash: 0,
	running: !0,
	soft: !1,
	scale: 1,
	cap: 1,
	cap0: 1,
	floor: .5,
	bloom: !0,
	dens: 1,
	pinQ: !1,
	ready: !1,
	warm: null,
	ms: 0,
	worst: 0,
	fix: null,
	metric: {
		top: 0,
		run: 1
	}
}, ja = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), Ma = (e, t, n) => {
	let r = ja((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, Na = (e, t, n) => e + (t - e) * n, Pa = (e, t, n, r) => Na(e, t, 1 - Math.exp(-n * r)), Fa = -132, Ia = (e) => .9 * Math.sin((e - -34) * .11) * Ma(-34, -44, e) * Ma(Fa, -118, e), La = (e) => Na(-.975 + .22 * Math.sin((e - -34) * .07), -.3, Ma(-112, -130, e)), Ra = (t, n = new e.Vector3()) => n.set(Ia(t), La(t), t), za = {
	a: [
		[21, 104],
		[50, 16],
		[70, 16],
		[99, 104],
		[80.5, 104],
		[60, 41.5],
		[39.5, 104]
	],
	bar: {
		x0: 10,
		x1: 110,
		y: 73,
		r: 7
	},
	node: 9.5
}, Ba = {
	z: -34,
	k: .075
}, Va = {
	z: Fa,
	k: 2.2
}, Ha = {
	r: 3,
	open: .733,
	iris: 2.02
}, Ua = [
	"Mail",
	"Calendar",
	"Documents",
	"Contacts & CRM",
	"Databases",
	"Your own computers"
], Wa = [
	"ui-graph",
	"ui-calendar",
	"ui-engines",
	"ui-whiteboard",
	"ui-governance",
	"ui-assistant"
], Ga = [
	13.1,
	12.3,
	11.7,
	12.8,
	11,
	15.4,
	10.1,
	13.5,
	9.6,
	11.9,
	10.1,
	13.7,
	12.4,
	12.9,
	14.1,
	12.7,
	12.3,
	12.8,
	12.4,
	10.6,
	11.5,
	13.4,
	13.5,
	13.4,
	10.8
], Ka = 12.4, qa = (e, t) => {
	let n = +!e, r = ja(33 / t, 15, 25);
	return [
		[
			0,
			-6 * n,
			e ? -2.5 : 0,
			e ? 21 : r,
			-6 * n,
			e ? -2.5 : 0,
			0
		],
		[
			.07,
			-3 * n,
			e ? -1.2 : 0,
			e ? 15 : r * .66,
			-2.4 * n,
			e ? -.9 : 0,
			0
		],
		[
			.125,
			0,
			0,
			6.2,
			0,
			0,
			0
		],
		[
			.2,
			0,
			0,
			-1.5,
			0,
			0,
			-12
		],
		[
			.27,
			0,
			.5,
			-9.5,
			0,
			0,
			-30
		],
		[
			.36,
			0,
			.5,
			e ? -15 : -19.5,
			0,
			-.1,
			-34
		],
		[
			.44,
			0,
			-.35,
			-33,
			0,
			-.3,
			-46
		],
		[
			.52,
			0,
			.45,
			-45,
			0,
			.1,
			-57
		],
		[
			.6,
			0,
			.5,
			-59,
			0,
			.2,
			-71
		],
		[
			.68,
			0,
			.45,
			-73,
			0,
			.35,
			-85
		],
		[
			.775,
			0,
			.5,
			-91,
			0,
			.5,
			-101
		],
		[
			.815,
			0,
			.6,
			-99.5,
			-1.2 * n,
			.6,
			-112
		],
		[
			.87,
			-2.4 * n,
			e ? .2 : 1,
			e ? -100 : -104,
			-2.4 * n,
			e ? .2 : .6,
			-116
		],
		[
			.93,
			-1.4 * n,
			2.3,
			-114,
			-1.2 * n,
			.9,
			-128
		],
		[
			1,
			-2.5 * n,
			e ? -1.1 : .45,
			e ? -119 : -121.5,
			-2.5 * n,
			e ? -1.1 : .25,
			Fa
		]
	];
}, Ja = qa(!1, 16 / 9), Ya = (e) => {
	F.mobile = e, Ja = qa(e, innerWidth / Math.max(1, innerHeight));
}, Xa = (e, t, n, r, i) => .5 * (2 * t + (-e + n) * i + (2 * e - 5 * t + 4 * n - r) * i * i + (-e + 3 * t - 3 * n + r) * i * i * i);
function Za(e, t, n) {
	let r = 0;
	for (; r < Ja.length - 2 && e > Ja[r + 1][0];) r++;
	let i = Ja[Math.max(0, r - 1)], a = Ja[r], o = Ja[r + 1], s = Ja[Math.min(Ja.length - 1, r + 2)], c = ja((e - a[0]) / (o[0] - a[0])), l = (e) => Xa(i[e], a[e], o[e], s[e], c), u = l(3), d = l(6);
	t.set(l(1) + .55 * Ia(u), l(2), u), n.set(l(4) + .8 * Ia(d), l(5), d);
}
var Qa = {
	hero: [
		-1,
		-1,
		.02,
		.055
	],
	cloud: [
		.215,
		.245,
		.285,
		.31
	],
	line: [
		.33,
		.36,
		.405,
		.43
	],
	tools: [
		.47,
		.5,
		.565,
		.595
	],
	place: [
		.64,
		.67,
		.745,
		.775
	],
	speed: [
		.835,
		.86,
		.895,
		.915
	],
	end: [
		.955,
		.985,
		2,
		2
	]
}, $a = (e, t) => Math.min(Ma(e[0], e[1], t), 1 - Ma(e[2], e[3], t)), eo = {
	name: "CopyShader",
	uniforms: {
		tDiffuse: { value: null },
		opacity: { value: 1 }
	},
	vertexShader: "\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n\n		uniform float opacity;\n\n		uniform sampler2D tDiffuse;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vec4 texel = texture2D( tDiffuse, vUv );\n			gl_FragColor = opacity * texel;\n\n\n		}"
}, to = class {
	constructor() {
		this.isPass = !0, this.enabled = !0, this.needsSwap = !0, this.clear = !1, this.renderToScreen = !1;
	}
	setSize() {}
	render() {
		console.error("THREE.Pass: .render() must be implemented in derived pass.");
	}
	dispose() {}
}, no = new Me(-1, 1, 1, -1, 0, 1), I = new class extends u {
	constructor() {
		super(), this.setAttribute("position", new b([
			-1,
			3,
			0,
			-1,
			-1,
			0,
			3,
			-1,
			0
		], 3)), this.setAttribute("uv", new b([
			0,
			2,
			0,
			0,
			2,
			0
		], 2));
	}
}(), ro = class {
	constructor(e) {
		this._mesh = new Ce(I, e);
	}
	dispose() {
		this._mesh.geometry.dispose();
	}
	render(e) {
		e.render(this._mesh, no);
	}
	get material() {
		return this._mesh.material;
	}
	set material(e) {
		this._mesh.material = e;
	}
}, io = class extends to {
	constructor(e, t) {
		super(), this.textureID = t === void 0 ? "tDiffuse" : t, e instanceof Ke ? (this.uniforms = e.uniforms, this.material = e) : e && (this.uniforms = rt.clone(e.uniforms), this.material = new Ke({
			name: e.name === void 0 ? "unspecified" : e.name,
			defines: Object.assign({}, e.defines),
			uniforms: this.uniforms,
			vertexShader: e.vertexShader,
			fragmentShader: e.fragmentShader
		})), this.fsQuad = new ro(this.material);
	}
	render(e, t, n) {
		this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this.fsQuad.material = this.material, this.renderToScreen ? (e.setRenderTarget(null), this.fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this.fsQuad.render(e));
	}
	dispose() {
		this.material.dispose(), this.fsQuad.dispose();
	}
}, ao = class extends to {
	constructor(e, t) {
		super(), this.scene = e, this.camera = t, this.clear = !0, this.needsSwap = !1, this.inverse = !1;
	}
	render(e, t, n) {
		let r = e.getContext(), i = e.state;
		i.buffers.color.setMask(!1), i.buffers.depth.setMask(!1), i.buffers.color.setLocked(!0), i.buffers.depth.setLocked(!0);
		let a, o;
		this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), i.buffers.stencil.setTest(!0), i.buffers.stencil.setOp(r.REPLACE, r.REPLACE, r.REPLACE), i.buffers.stencil.setFunc(r.ALWAYS, a, 0xffffffff), i.buffers.stencil.setClear(o), i.buffers.stencil.setLocked(!0), e.setRenderTarget(n), this.clear && e.clear(), e.render(this.scene, this.camera), e.setRenderTarget(t), this.clear && e.clear(), e.render(this.scene, this.camera), i.buffers.color.setLocked(!1), i.buffers.depth.setLocked(!1), i.buffers.color.setMask(!0), i.buffers.depth.setMask(!0), i.buffers.stencil.setLocked(!1), i.buffers.stencil.setFunc(r.EQUAL, 1, 0xffffffff), i.buffers.stencil.setOp(r.KEEP, r.KEEP, r.KEEP), i.buffers.stencil.setLocked(!0);
	}
}, oo = class extends to {
	constructor() {
		super(), this.needsSwap = !1;
	}
	render(e) {
		e.state.buffers.stencil.setLocked(!1), e.state.buffers.stencil.setTest(!1);
	}
}, so = class {
	constructor(e, t) {
		if (this.renderer = e, this._pixelRatio = e.getPixelRatio(), t === void 0) {
			let n = e.getSize(new it());
			this._width = n.width, this._height = n.height, t = new st(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: ne }), t.texture.name = "EffectComposer.rt1";
		} else this._width = t.width, this._height = t.height;
		this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new io(eo), this.copyPass.material.blending = T, this.clock = new p();
	}
	swapBuffers() {
		let e = this.readBuffer;
		this.readBuffer = this.writeBuffer, this.writeBuffer = e;
	}
	addPass(e) {
		this.passes.push(e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
	}
	insertPass(e, t) {
		this.passes.splice(t, 0, e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
	}
	removePass(e) {
		let t = this.passes.indexOf(e);
		t !== -1 && this.passes.splice(t, 1);
	}
	isLastEnabledPass(e) {
		for (let t = e + 1; t < this.passes.length; t++) if (this.passes[t].enabled) return !1;
		return !0;
	}
	render(e) {
		e === void 0 && (e = this.clock.getDelta());
		let t = this.renderer.getRenderTarget(), n = !1;
		for (let t = 0, r = this.passes.length; t < r; t++) {
			let r = this.passes[t];
			if (r.enabled !== !1) {
				if (r.renderToScreen = this.renderToScreen && this.isLastEnabledPass(t), r.render(this.renderer, this.writeBuffer, this.readBuffer, e, n), r.needsSwap) {
					if (n) {
						let t = this.renderer.getContext(), n = this.renderer.state.buffers.stencil;
						n.setFunc(t.NOTEQUAL, 1, 0xffffffff), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e), n.setFunc(t.EQUAL, 1, 0xffffffff);
					}
					this.swapBuffers();
				}
				ao !== void 0 && (r instanceof ao ? n = !0 : r instanceof oo && (n = !1));
			}
		}
		this.renderer.setRenderTarget(t);
	}
	reset(e) {
		if (e === void 0) {
			let t = this.renderer.getSize(new it());
			this._pixelRatio = this.renderer.getPixelRatio(), this._width = t.width, this._height = t.height, e = this.renderTarget1.clone(), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
		}
		this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2;
	}
	setSize(e, t) {
		this._width = e, this._height = t;
		let n = this._width * this._pixelRatio, r = this._height * this._pixelRatio;
		this.renderTarget1.setSize(n, r), this.renderTarget2.setSize(n, r);
		for (let e = 0; e < this.passes.length; e++) this.passes[e].setSize(n, r);
	}
	setPixelRatio(e) {
		this._pixelRatio = e, this.setSize(this._width, this._height);
	}
	dispose() {
		this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
	}
}, co = class extends to {
	constructor(e, t, n = null, r = null, i = null) {
		super(), this.scene = e, this.camera = t, this.overrideMaterial = n, this.clearColor = r, this.clearAlpha = i, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new m();
	}
	render(e, t, n) {
		let r = e.autoClear;
		e.autoClear = !1;
		let i, a;
		this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (e.getClearColor(this._oldClearColor), e.setClearColor(this.clearColor, e.getClearAlpha())), this.clearAlpha !== null && (i = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha)), this.clearDepth == 1 && e.clearDepth(), e.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), e.render(this.scene, this.camera), this.clearColor !== null && e.setClearColor(this._oldClearColor), this.clearAlpha !== null && e.setClearAlpha(i), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), e.autoClear = r;
	}
}, lo = {
	name: "LuminosityHighPassShader",
	shaderID: "luminosityHighPass",
	uniforms: {
		tDiffuse: { value: null },
		luminosityThreshold: { value: 1 },
		smoothWidth: { value: 1 },
		defaultColor: { value: new m(0) },
		defaultOpacity: { value: 0 }
	},
	vertexShader: "\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n\n		uniform sampler2D tDiffuse;\n		uniform vec3 defaultColor;\n		uniform float defaultOpacity;\n		uniform float luminosityThreshold;\n		uniform float smoothWidth;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vec4 texel = texture2D( tDiffuse, vUv );\n\n			float v = luminance( texel.xyz );\n\n			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );\n\n			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );\n\n			gl_FragColor = mix( outputColor, texel, alpha );\n\n		}"
}, uo = class e extends to {
	constructor(e, t, r, i) {
		super(), this.strength = t === void 0 ? 1 : t, this.radius = r, this.threshold = i, this.resolution = e === void 0 ? new it(256, 256) : new it(e.x, e.y), this.clearColor = new m(0, 0, 0), this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
		let a = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
		this.renderTargetBright = new st(a, o, { type: ne }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
		for (let e = 0; e < this.nMips; e++) {
			let t = new st(a, o, { type: ne });
			t.texture.name = "UnrealBloomPass.h" + e, t.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(t);
			let n = new st(a, o, { type: ne });
			n.texture.name = "UnrealBloomPass.v" + e, n.texture.generateMipmaps = !1, this.renderTargetsVertical.push(n), a = Math.round(a / 2), o = Math.round(o / 2);
		}
		let s = lo;
		this.highPassUniforms = rt.clone(s.uniforms), this.highPassUniforms.luminosityThreshold.value = i, this.highPassUniforms.smoothWidth.value = .01, this.materialHighPassFilter = new Ke({
			uniforms: this.highPassUniforms,
			vertexShader: s.vertexShader,
			fragmentShader: s.fragmentShader
		}), this.separableBlurMaterials = [];
		let c = [
			3,
			5,
			7,
			9,
			11
		];
		a = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
		for (let e = 0; e < this.nMips; e++) this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[e])), this.separableBlurMaterials[e].uniforms.invSize.value = new it(1 / a, 1 / o), a = Math.round(a / 2), o = Math.round(o / 2);
		this.compositeMaterial = this.getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = t, this.compositeMaterial.uniforms.bloomRadius.value = .1;
		let l = [
			1,
			.8,
			.6,
			.4,
			.2
		];
		this.compositeMaterial.uniforms.bloomFactors.value = l, this.bloomTintColors = [
			new at(1, 1, 1),
			new at(1, 1, 1),
			new at(1, 1, 1),
			new at(1, 1, 1),
			new at(1, 1, 1)
		], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors;
		let u = eo;
		this.copyUniforms = rt.clone(u.uniforms), this.blendMaterial = new Ke({
			uniforms: this.copyUniforms,
			vertexShader: u.vertexShader,
			fragmentShader: u.fragmentShader,
			blending: n,
			depthTest: !1,
			depthWrite: !1,
			transparent: !0
		}), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new m(), this.oldClearAlpha = 1, this.basic = new we(), this.fsQuad = new ro(null);
	}
	dispose() {
		for (let e = 0; e < this.renderTargetsHorizontal.length; e++) this.renderTargetsHorizontal[e].dispose();
		for (let e = 0; e < this.renderTargetsVertical.length; e++) this.renderTargetsVertical[e].dispose();
		this.renderTargetBright.dispose();
		for (let e = 0; e < this.separableBlurMaterials.length; e++) this.separableBlurMaterials[e].dispose();
		this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this.basic.dispose(), this.fsQuad.dispose();
	}
	setSize(e, t) {
		let n = Math.round(e / 2), r = Math.round(t / 2);
		this.renderTargetBright.setSize(n, r);
		for (let e = 0; e < this.nMips; e++) this.renderTargetsHorizontal[e].setSize(n, r), this.renderTargetsVertical[e].setSize(n, r), this.separableBlurMaterials[e].uniforms.invSize.value = new it(1 / n, 1 / r), n = Math.round(n / 2), r = Math.round(r / 2);
	}
	render(t, n, r, i, a) {
		t.getClearColor(this._oldClearColor), this.oldClearAlpha = t.getClearAlpha();
		let o = t.autoClear;
		t.autoClear = !1, t.setClearColor(this.clearColor, 0), a && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this.fsQuad.material = this.basic, this.basic.map = r.texture, t.setRenderTarget(null), t.clear(), this.fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = r.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this.fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this.fsQuad.render(t);
		let s = this.renderTargetBright;
		for (let n = 0; n < this.nMips; n++) this.fsQuad.material = this.separableBlurMaterials[n], this.separableBlurMaterials[n].uniforms.colorTexture.value = s.texture, this.separableBlurMaterials[n].uniforms.direction.value = e.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[n]), t.clear(), this.fsQuad.render(t), this.separableBlurMaterials[n].uniforms.colorTexture.value = this.renderTargetsHorizontal[n].texture, this.separableBlurMaterials[n].uniforms.direction.value = e.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[n]), t.clear(), this.fsQuad.render(t), s = this.renderTargetsVertical[n];
		this.fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this.fsQuad.render(t), this.fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, a && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(r), this.fsQuad.render(t)), t.setClearColor(this._oldClearColor, this.oldClearAlpha), t.autoClear = o;
	}
	getSeperableBlurMaterial(e) {
		let t = [];
		for (let n = 0; n < e; n++) t.push(.39894 * Math.exp(-.5 * n * n / (e * e)) / e);
		return new Ke({
			defines: { KERNEL_RADIUS: e },
			uniforms: {
				colorTexture: { value: null },
				invSize: { value: new it(.5, .5) },
				direction: { value: new it(.5, .5) },
				gaussianCoefficients: { value: t }
			},
			vertexShader: "varying vec2 vUv;\n				void main() {\n					vUv = uv;\n					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n				}",
			fragmentShader: "#include <common>\n				varying vec2 vUv;\n				uniform sampler2D colorTexture;\n				uniform vec2 invSize;\n				uniform vec2 direction;\n				uniform float gaussianCoefficients[KERNEL_RADIUS];\n\n				void main() {\n					float weightSum = gaussianCoefficients[0];\n					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;\n					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {\n						float x = float(i);\n						float w = gaussianCoefficients[i];\n						vec2 uvOffset = direction * invSize * x;\n						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;\n						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;\n						diffuseSum += (sample1 + sample2) * w;\n						weightSum += 2.0 * w;\n					}\n					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);\n				}"
		});
	}
	getCompositeMaterial(e) {
		return new Ke({
			defines: { NUM_MIPS: e },
			uniforms: {
				blurTexture1: { value: null },
				blurTexture2: { value: null },
				blurTexture3: { value: null },
				blurTexture4: { value: null },
				blurTexture5: { value: null },
				bloomStrength: { value: 1 },
				bloomFactors: { value: null },
				bloomTintColors: { value: null },
				bloomRadius: { value: 0 }
			},
			vertexShader: "varying vec2 vUv;\n				void main() {\n					vUv = uv;\n					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n				}",
			fragmentShader: "varying vec2 vUv;\n				uniform sampler2D blurTexture1;\n				uniform sampler2D blurTexture2;\n				uniform sampler2D blurTexture3;\n				uniform sampler2D blurTexture4;\n				uniform sampler2D blurTexture5;\n				uniform float bloomStrength;\n				uniform float bloomRadius;\n				uniform float bloomFactors[NUM_MIPS];\n				uniform vec3 bloomTintColors[NUM_MIPS];\n\n				float lerpBloomFactor(const in float factor) {\n					float mirrorFactor = 1.2 - factor;\n					return mix(factor, mirrorFactor, bloomRadius);\n				}\n\n				void main() {\n					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +\n						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +\n						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +\n						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +\n						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );\n				}"
		});
	}
};
uo.BlurDirectionX = new it(1, 0), uo.BlurDirectionY = new it(0, 1);
// node_modules/three/examples/jsm/shaders/OutputShader.js
var fo = {
	name: "OutputShader",
	uniforms: {
		tDiffuse: { value: null },
		toneMappingExposure: { value: 1 }
	},
	vertexShader: "\n		precision highp float;\n\n		uniform mat4 modelViewMatrix;\n		uniform mat4 projectionMatrix;\n\n		attribute vec3 position;\n		attribute vec2 uv;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n	\n		precision highp float;\n\n		uniform sampler2D tDiffuse;\n\n		#include <tonemapping_pars_fragment>\n		#include <colorspace_pars_fragment>\n\n		varying vec2 vUv;\n\n		void main() {\n\n			gl_FragColor = texture2D( tDiffuse, vUv );\n\n			// tone mapping\n\n			#ifdef LINEAR_TONE_MAPPING\n\n				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );\n\n			#elif defined( REINHARD_TONE_MAPPING )\n\n				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );\n\n			#elif defined( CINEON_TONE_MAPPING )\n\n				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );\n\n			#elif defined( ACES_FILMIC_TONE_MAPPING )\n\n				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );\n\n			#elif defined( AGX_TONE_MAPPING )\n\n				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );\n\n			#elif defined( NEUTRAL_TONE_MAPPING )\n\n				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );\n\n			#endif\n\n			// color space\n\n			#ifdef SRGB_TRANSFER\n\n				gl_FragColor = sRGBTransferOETF( gl_FragColor );\n\n			#endif\n\n		}"
}, po = class extends to {
	constructor() {
		super();
		let e = fo;
		this.uniforms = rt.clone(e.uniforms), this.material = new Be({
			name: e.name,
			uniforms: this.uniforms,
			vertexShader: e.vertexShader,
			fragmentShader: e.fragmentShader
		}), this.fsQuad = new ro(this.material), this._outputColorSpace = null, this._toneMapping = null;
	}
	render(e, n, i) {
		this.uniforms.tDiffuse.value = i.texture, this.uniforms.toneMappingExposure.value = e.toneMappingExposure, (this._outputColorSpace !== e.outputColorSpace || this._toneMapping !== e.toneMapping) && (this._outputColorSpace = e.outputColorSpace, this._toneMapping = e.toneMapping, this.material.defines = {}, h.getTransfer(this._outputColorSpace) === We && (this.material.defines.SRGB_TRANSFER = ""), this._toneMapping === _e ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === Ve ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === d ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === t ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === r ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === ke && (this.material.defines.NEUTRAL_TONE_MAPPING = ""), this.material.needsUpdate = !0), this.renderToScreen === !0 ? (e.setRenderTarget(null), this.fsQuad.render(e)) : (e.setRenderTarget(n), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this.fsQuad.render(e));
	}
	dispose() {
		this.material.dispose(), this.fsQuad.dispose();
	}
}, mo = class extends Ge {
	constructor() {
		super();
		let e = new c();
		e.deleteAttribute("uv");
		let t = new w({ side: a }), n = new w(), r = new Pe(0xffffff, 900, 28, 2);
		r.position.set(.418, 16.199, .3), this.add(r);
		let i = new Ce(e, t);
		i.position.set(-.757, 13.219, .717), i.scale.set(31.713, 28.305, 28.591), this.add(i);
		let o = new Ce(e, n);
		o.position.set(-10.906, 2.009, 1.846), o.rotation.set(0, -.195, 0), o.scale.set(2.328, 7.905, 4.651), this.add(o);
		let s = new Ce(e, n);
		s.position.set(-5.607, -.754, -.758), s.rotation.set(0, .994, 0), s.scale.set(1.97, 1.534, 3.955), this.add(s);
		let l = new Ce(e, n);
		l.position.set(6.167, .857, 7.803), l.rotation.set(0, .561, 0), l.scale.set(3.927, 6.285, 3.687), this.add(l);
		let u = new Ce(e, n);
		u.position.set(-2.017, .018, 6.124), u.rotation.set(0, .333, 0), u.scale.set(2.002, 4.566, 2.064), this.add(u);
		let d = new Ce(e, n);
		d.position.set(2.291, -.756, -2.621), d.rotation.set(0, -.286, 0), d.scale.set(1.546, 1.552, 1.496), this.add(d);
		let f = new Ce(e, n);
		f.position.set(-2.193, -.369, -5.547), f.rotation.set(0, .516, 0), f.scale.set(3.875, 3.487, 2.986), this.add(f);
		let p = new Ce(e, ho(50));
		p.position.set(-16.116, 14.37, 8.208), p.scale.set(.1, 2.428, 2.739), this.add(p);
		let m = new Ce(e, ho(50));
		m.position.set(-16.109, 18.021, -8.207), m.scale.set(.1, 2.425, 2.751), this.add(m);
		let h = new Ce(e, ho(17));
		h.position.set(14.904, 12.198, -1.832), h.scale.set(.15, 4.265, 6.331), this.add(h);
		let g = new Ce(e, ho(43));
		g.position.set(-.462, 8.89, 14.52), g.scale.set(4.38, 5.441, .088), this.add(g);
		let _ = new Ce(e, ho(20));
		_.position.set(3.235, 11.486, -12.541), _.scale.set(2.5, 2, .1), this.add(_);
		let v = new Ce(e, ho(100));
		v.position.set(0, 20, 0), v.scale.set(1, .1, 1), this.add(v);
	}
	dispose() {
		let e = /* @__PURE__ */ new Set();
		this.traverse((t) => {
			t.isMesh && (e.add(t.geometry), e.add(t.material));
		});
		for (let t of e) t.dispose();
	}
};
function ho(e) {
	let t = new we();
	return t.color.setScalar(e), t;
}
// src/Rig.jsx
var go = 18.5;
function _o() {
	let { camera: t, gl: n, scene: r, size: i, setDpr: a } = nr(), o = (0, E.useMemo)(() => new e.Vector3(), []), s = (0, E.useMemo)(() => new e.Vector3(), []), c = (0, E.useMemo)(() => {
		let e = Object.keys(Qa).map((e) => {
			let t = document.querySelector(`[data-jc="${e}"]`);
			return {
				k: e,
				el: t,
				inner: t && t.querySelector(".jc-in"),
				v: -1
			};
		}).filter((e) => e.el), t = null;
		return Aa.has("fps") && (t = document.createElement("p"), t.className = "j-hud", F.pin.append(t)), {
			ch: e,
			dots: [...document.querySelectorAll(".j-rail button")],
			cur: -1,
			hud: t
		};
	}, []), l = (0, E.useMemo)(() => /* @__PURE__ */ new Uint8Array(4), []), u = (0, E.useRef)({
		n: 0,
		sum: 0,
		hi: 0,
		skip: 20,
		calm: 0,
		trial: 0,
		retry: 0,
		disp: 16.7,
		wn: 0,
		wsum: 0,
		worst: 0
	}), d = (0, E.useMemo)(() => {
		let i = new e.WebGLRenderTarget(4, 4, {
			type: e.HalfFloatType,
			samples: F.soft ? 0 : 4
		}), a = new so(n, i);
		a.addPass(new co(r, t));
		let o = new uo(new e.Vector2(256, 256), .5, .75, 1);
		return a.addPass(o), a.addPass(new po()), {
			c: a,
			bloom: o
		};
	}, [
		n,
		r,
		t
	]);
	return (0, E.useEffect)(() => {
		d.c.setPixelRatio(n.getPixelRatio()), d.c.setSize(i.width, i.height);
	}, [
		d,
		n,
		i
	]), (0, E.useEffect)(() => () => d.c.dispose(), [d]), (0, E.useEffect)(() => {
		let i = new e.PMREMGenerator(n);
		r.environment = i.fromScene(new mo(), .04).texture, r.environmentIntensity = .55, i.dispose(), F.scene = r, F.prof = Aa.has("prof"), n.toneMapping = e.NeutralToneMapping, n.setClearColor(0, 1);
		let a = !0;
		F.warm = () => {
			try {
				F.bloom && n.setRenderTarget(d.c.renderTarget1);
				let e = n.compileAsync(r, t);
				return n.setRenderTarget(null), e;
			} catch {
				return n.setRenderTarget(null), Promise.resolve();
			}
		};
		let o = () => {
			a && (F.ready = !0);
		}, s = setTimeout(o, 3500), c = requestAnimationFrame(() => F.warm().then(o, o));
		return () => {
			a = !1, clearTimeout(s), cancelAnimationFrame(c), F.warm = null;
		};
	}, [
		n,
		r,
		t,
		d
	]), rr((e, n) => {
		let r = Math.min(n, .05), i = F.metric;
		if (F.fix != null) F.raw = F.p = F.fix, F.vel = 0;
		else {
			F.raw = ja((scrollY - i.top) / i.run);
			let e = F.p;
			F.p = Pa(F.p, F.raw, 5, r), Math.abs(F.p - F.raw) < 2e-5 && (F.p = F.raw), F.vel = Pa(F.vel, (F.p - e) / r, 7, r);
		}
		F.t += r, F.sx = Pa(F.sx, F.px, 3.5, r), F.sy = Pa(F.sy, F.py, 3.5, r), F.flash = Pa(F.flash, 0, 4, r), Za(F.p, o, s);
		let l = .3 + .5 * ja(F.p * 6);
		o.x += F.sx * .42 * l, o.y += F.sy * .26 * l, t.position.copy(o), t.lookAt(s), t.rotateZ(ja(F.vel * -.5, -.12, .12));
		let d = (F.mobile ? 52 : 40) + ja(Math.abs(F.vel) * 55, 0, 18);
		Math.abs(d - t.fov) > .02 && (t.fov = Pa(t.fov, d, 5, r), t.updateProjectionMatrix()), F.camZ = o.z, F.headZ = ja(o.z - 15, Fa, -34);
		let f = 0;
		c.ch.forEach((e, t) => {
			let n = Math.round($a(Qa[e.k], F.p) * 50) / 50;
			if (n > .5 && (f = t), n !== e.v) {
				let t = n > .4, r = e.v > .4;
				e.v = n, e.el.style.opacity = n, e.inner && (e.inner.style.transform = `translate3d(0,${((1 - n) * 26).toFixed(1)}px,0)`), (t !== r || e.el.inert === t) && (e.el.classList.toggle("on", t), e.el.inert = !t), n > 0 !== e.shown && (e.shown = n > 0, e.el.classList.toggle("in", e.shown));
			}
		}), f !== c.cur && (c.cur = f, c.dots.forEach((e, t) => e.setAttribute("aria-current", t === f ? "step" : "false")));
		let p = u.current, m = n * 1e3, h = performance.now(), g = (e) => {
			F.scale = e, a(e), p.skip = 10;
		};
		if (p.wn++, p.wsum += m, m > p.worst && (p.worst = m), p.wn >= 30 && (F.ms = p.wsum / p.wn, F.worst = p.worst, p.wn = 0, p.wsum = 0, p.worst = 0, c.hud && (c.hud.textContent = `frame ${F.ms.toFixed(1)} ms · worst ${F.worst.toFixed(0)} · scale ${F.scale.toFixed(2)} · bloom ${F.bloom ? "on" : "off"} · points ${Math.round(F.dens * 100)}%${F.soft ? " · software renderer" : ""}`)), !F.pinQ && F.ready && m < 250) {
			if (p.skip > 0) p.skip--;
			else if (p.n++, p.sum += m, m > p.hi && (p.hi = m), p.n === 20) {
				let e = (p.sum - p.hi) / 19;
				p.n = 0, p.sum = 0, p.hi = 0, p.disp = Math.min(p.disp, Math.max(6.9, e)), h > p.retry && F.cap < F.cap0 && (F.cap = F.cap0), e > go ? (p.calm = 0, p.trial ? (F.cap = p.trial, g(p.trial), p.trial = 0, p.retry = h + 2e4) : p.trialBloom ? (F.bloom = !1, p.trialBloom = !1, p.noBloom = !0, p.skip = 10) : F.scale > F.floor + .01 ? g(Math.max(F.floor, F.scale * ja(Math.sqrt(14.5 / e), .6, .92))) : F.bloom ? (F.bloom = !1, p.skip = 10) : F.dens > .4 && (F.dens = Math.max(.36, F.dens * .6), p.skip = 10)) : (p.trial = 0, p.trialBloom = !1, e <= p.disp * 1.08 || e < 13 ? ++p.calm >= 3 && h > p.retry && (F.dens < 1 ? (F.dens = Math.min(1, F.dens * 1.5), p.skip = 10) : F.scale < F.cap - .01 ? (p.trial = F.scale, g(Math.min(F.cap, F.scale * 1.15))) : F.bloom || F.soft || p.noBloom || (F.bloom = !0, p.trialBloom = !0, p.skip = 10), p.calm = 0) : p.calm = 0);
			}
		}
	}, -10), rr(() => {
		let e = F.prof ? performance.now() : 0;
		if (F.bloom ? (d.c._pr !== n.getPixelRatio() && (d.c._pr = n.getPixelRatio(), d.c.setPixelRatio(d.c._pr)), d.c.render()) : n.render(r, t), F.prof) {
			let t = n.getContext();
			t.readPixels(0, 0, 1, 1, t.RGBA, t.UNSIGNED_BYTE, l);
			let r = performance.now() - e;
			F.draw = F.draw ? F.draw * .9 + r * .1 : r, F.calls = n.info.render.calls, F.tris = n.info.render.triangles;
		}
	}, 1), null;
}
// src/shaders.js
var vo = "\n  #include <tonemapping_fragment>\n  #include <colorspace_fragment>", yo = "\n  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }\n  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);\n    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }\n  // value noise that wraps every 'per' cells along x: lets a pattern go round a circle without a seam\n  float pn(vec2 p, float per) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);\n    float x0 = mod(i.x, per), x1 = mod(i.x + 1., per);\n    return mix(mix(hash(vec2(x0, i.y)), hash(vec2(x1, i.y)), f.x), mix(hash(vec2(x0, i.y + 1.)), hash(vec2(x1, i.y + 1.)), f.x), f.y); }\n", bo = "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", xo = {
	vertexShader: bo,
	fragmentShader: `
    uniform float uTime, uPupil, uGain; varying vec2 vUv; ${yo}
    void main() {
      vec2 q = vUv * 2. - 1.; float r = length(q); if (r > 1. || r < uPupil - .004) discard;
      float ang = atan(q.y, q.x) / 6.2831853 + .5;
      float t = clamp((r - uPupil) / (1. - uPupil), 0., 1.);             // 0 at the pupil edge, 1 at the rim
      float slow = uTime * .03;
      float fib = pn(vec2(ang * 46., t * 2.4 + slow), 46.) * .6 + pn(vec2(ang * 110., t * 4. - slow), 110.) * .4;
      float fine = pn(vec2(ang * 260., t * 3.), 260.);
      float clump = pn(vec2(ang * 9., t * 1.5 + 3.), 9.);
      vec3 deep = vec3(.012, .03, .2), mid = vec3(.09, .2, .78), hi = vec3(.5, .6, 1.);
      vec3 c = mix(hi, mid, smoothstep(0., .42, t)); c = mix(c, deep, smoothstep(.4, 1., t));
      c *= .32 + 1.15 * fib * (.55 + .45 * clump);
      c += hi * pow(fine, 5.) * (1. - t) * 1.3;                         // thin bright filaments near the pupil
      float wob = .2 + .07 * pn(vec2(ang * 18., 1.), 18.);
      c += hi * smoothstep(.07, 0., abs(t - wob)) * .45;                 // the collar
      c *= 1. - .92 * smoothstep(.78, 1., t);                           // limbal ring
      c += vec3(.55, .66, 1.) * smoothstep(.06, 0., t) * 1.1;           // light catching the pupil edge
      c *= uGain;
      float a = smoothstep(uPupil - .004, uPupil + .008, r);
      gl_FragColor = vec4(c, a);${vo}
    }`
}, So = {
	vertexShader: "varying vec2 vN; void main() { vN = position.xy; gl_Position = vec4(position.xy, 0., 1.); }",
	fragmentShader: `
    uniform vec2 uC; uniform float uR, uOpen, uAspect, uLid, uTime, uVig; varying vec2 vN; ${yo}
    void main() {
      vec2 d = vN - uC; d.x *= uAspect; d /= uR;                         // in eye radii, from the eye's centre
      float prof = max(0., 1. - d.x * d.x / 2.56);                      // the almond: widest in the middle, closed at 1.6 radii
      float up = uOpen * 0.9 * pow(prof, .7), lo = uOpen * 0.8 * pow(prof, .95);
      float m = d.y > 0. ? d.y - up : -d.y - lo;                        // above 0: behind a lid
      float cover = smoothstep(-.012, .012, m) * uLid;
      float rim = exp(-abs(m) * 46.) * prof * uLid * (1. - smoothstep(1.25, 2.4, uOpen));
      vec2 v = vN * vec2(.82, 1.); float vig = smoothstep(.55, 1.5, length(v)) * uVig;
      float g = (hash(gl_FragCoord.xy + fract(uTime) * 91.7) - .5) * .028;
      vec3 c = vec3(.45, .56, 1.) * rim * 1.6 + g;
      float a = clamp(max(cover, vig) + rim * .5, 0., 1.);
      gl_FragColor = vec4(c, a);${vo}
    }`
}, Co = {
	vertexShader: bo,
	fragmentShader: `
    uniform float uOff, uAmt; varying vec2 vUv; ${yo}
    void main() {
      float lane = floor(vUv.x * 150.), h = hash(vec2(lane, 7.));
      float inl = 1. - abs(fract(vUv.x * 150.) - .5) * 2.;
      float z = vUv.y * (3. + h * 5.) + uOff * (.6 + h) + h * 30.;
      float seg = smoothstep(.72, 1., fract(z)) * step(.72, h);
      float ends = smoothstep(0., .25, vUv.y) * smoothstep(1., .55, vUv.y);
      gl_FragColor = vec4(mix(vec3(.3, .42, 1.), vec3(.8, .86, 1.), h) * seg * pow(inl, 6.) * ends * uAmt * 1.25, 1.);${vo}
    }`
}, wo = {
	vertexShader: "varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
	fragmentShader: `
    uniform float uTime, uAmt; varying vec3 vD; ${yo}
    float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
    void main() {
      vec3 d = normalize(vD); vec2 p = vec2(atan(d.x, -d.z) * 1.6, d.y * 2.4);
      float n = fbm(p * 1.4 + vec2(uTime * .008, 0.)), n2 = fbm(p * 3.1 - vec2(0., uTime * .006) + n);
      float band = exp(-d.y * d.y * 5.);
      vec3 c = vec3(.035, .07, .34) * smoothstep(.38, .85, n) * band + vec3(.16, .2, .6) * pow(n2, 5.) * band * .6;
      c += vec3(.05, .09, .4) * exp(-dot(d.xy, d.xy) * 7.) * step(d.z, 0.) * .5;   // a far glow where the line leads
      gl_FragColor = vec4(c * uAmt, 1.);${vo}
    }`
}, To = {
	vertexShader: "\n    attribute vec3 aTo; attribute vec4 aRnd; attribute float aKind;\n    uniform float uTime, uMorph, uScale, uPush; uniform vec3 uRayO, uRayD;\n    varying float vA; varying vec3 vC;\n    void main() {\n      float m = clamp(uMorph * 1.5 - aRnd.x * .5, 0., 1.); m = m * m * (3. - 2. * m); m *= step(.5, aKind);\n      vec3 p = mix(position, aTo, m);\n      float calm = mix(1., .07, m);\n      p += calm * .42 * vec3(sin(uTime * .31 + aRnd.y * 40.), cos(uTime * .27 + aRnd.z * 40.), sin(uTime * .23 + aRnd.w * 40.));\n      float mid = sin(m * 3.14159); float sw = aRnd.y * 6.2831 + uTime * .6;\n      p.xy += mid * 1.5 * vec2(cos(sw), sin(sw)); p.z += mid * 2.5 * (aRnd.z - .5);\n      vec3 w = p - uRayO; vec3 perp = w - dot(w, uRayD) * uRayD; float dd = dot(perp, perp);\n      p += normalize(perp + 1e-4) * uPush * exp(-dd * .9) * mix(1., .35, m);\n      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;\n      float tw = .75 + .25 * sin(uTime * (1.5 + aRnd.w * 3.) + aRnd.x * 50.);\n      vA = smoothstep(.4, 2.6, -mv.z) * (1. - smoothstep(55., 95., -mv.z)) * tw;\n      // a point right in front of the camera would be a large, faint square: it is capped, and one that is invisible is not drawn at all\n      gl_PointSize = min((.55 + aRnd.w * .9) * mix(1., .8, m) * uScale / max(.1, -mv.z), uScale * .42);\n      if (vA < .004) gl_Position = vec4(2., 2., 2., 1.);\n      vec3 cool = mix(vec3(.36, .46, 1.), vec3(.86, .9, 1.), aRnd.x);\n      vC = mix(cool * .8, aKind > 1.5 ? vec3(.5, .62, 1.) * 1.9 : vec3(.92, .94, 1.) * 1.05, m);\n    }",
	fragmentShader: `
    varying float vA; varying vec3 vC;
    void main() { float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .05, d); a *= a;
      gl_FragColor = vec4(vC * a * vA, 1.);${vo} }`
}, L = {
	vertexShader: "varying vec2 vUv; varying float vD; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = -mv.z; gl_Position = projectionMatrix * mv; }",
	fragmentShader: `
    uniform float uTime, uHead, uGain, uFlow; uniform vec3 uCol; varying vec2 vUv; varying float vD;
    void main() {
      if (vUv.x > uHead || vD < 3.) discard;                       // never a fat tube right under the camera
      float nearFade = smoothstep(3., 16., vD);
      float tip = smoothstep(.035, 0., uHead - vUv.x);
      float pulse = pow(.5 + .5 * sin(vUv.x * uFlow - uTime * 3.2), 10.);
      gl_FragColor = vec4(uCol * (uGain * (.75 + 1.3 * pulse) + tip * 3.) * (.05 + .95 * nearFade), 1.);${vo}
    }`
}, Eo = {
	vertexShader: bo,
	fragmentShader: `
    uniform sampler2D map; uniform float uA, uAspect; varying vec2 vUv;
    void main() {
      vec2 p = (vUv - .5) * vec2(uAspect, 1.), h = vec2(uAspect, 1.) * .5; float rad = .035;
      vec2 q = abs(p) - h + rad; float sd = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - rad;
      float aa = fwidth(sd) * 1.2; float inside = 1. - smoothstep(-aa, aa, sd);
      vec3 c = texture2D(map, vUv).rgb * .86;
      c += vec3(.55, .65, 1.) * smoothstep(-.012, 0., sd) * .5;          // edge light
      c += vec3(.04, .05, .09) * smoothstep(.2, 1., vUv.y);
      gl_FragColor = vec4(c, inside * uA);${vo}
    }`
}, Do = {
	vertexShader: "\n    attribute float aH; uniform float uGrow; varying vec2 vUv; varying float vH;\n    void main() { vUv = uv; float idx = float(gl_InstanceID);\n      float g = clamp(uGrow * 2.2 - idx / 25. * 1.2, 0., 1.); g = 1. - pow(1. - g, 3.); vH = g;\n      vec3 p = position; p.y = (p.y + .5) * aH * g;\n      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.); }",
	fragmentShader: `
    varying vec2 vUv; varying float vH;
    void main() { vec3 c = mix(vec3(.03, .06, .34), vec3(.5, .62, 1.) * 1.5, pow(vUv.y, 2.6)); c += vec3(.8, .9, 1.4) * smoothstep(.985, 1., vUv.y); c *= .82 + .18 * smoothstep(0., .12, vUv.x) * smoothstep(1., .88, vUv.x); gl_FragColor = vec4(c * vH, 1.);${vo} }`
};
// src/Fx.jsx
function Oo() {
	let t = (0, E.useMemo)(() => new e.ShaderMaterial({
		...So,
		transparent: !0,
		depthTest: !1,
		depthWrite: !1,
		uniforms: {
			uC: { value: new e.Vector2() },
			uR: { value: 1 },
			uOpen: { value: 0 },
			uAspect: { value: 1 },
			uLid: { value: 1 },
			uTime: { value: 0 },
			uVig: { value: .7 }
		}
	}), []), n = (0, E.useMemo)(() => new e.BufferGeometry().setAttribute("position", new e.Float32BufferAttribute([
		-1,
		-1,
		0,
		3,
		-1,
		0,
		-1,
		3,
		0
	], 3)), []), r = (0, E.useMemo)(() => new e.Vector3(), []), i = (0, E.useRef)({
		at: 3.2,
		k: 0,
		born: 0
	}), a = (0, E.useRef)();
	return rr(({ camera: e, size: n }, o) => {
		let s = Math.min(o, .05), c = t.uniforms, l = i.current;
		F.ready && (l.born += s);
		let u = 1 - (1 - ja((l.born - .35) / 1.5)) ** 4;
		if (F.t > l.at && F.p < .05 && (l.k = 1, l.at = F.t + 3.5 + Math.random() * 4), l.k = Math.max(0, l.k - s * 5.5), F.open = u * (1 - .94 * Math.sin(Math.min(1, l.k) * Math.PI)) + Ma(.02, .13, F.p) * 4, a.current.visible = !(F.soft && F.p > .155), !a.current.visible) return;
		r.set(0, 0, 0).project(e), c.uC.value.set(r.x, r.y);
		let d = Math.max(.5, e.position.z);
		c.uR.value = Ha.r / (d * Math.tan(e.fov * Math.PI / 360)), c.uAspect.value = n.width / n.height, c.uOpen.value = F.open, c.uLid.value = 1 - Ma(.12, .15, F.p), c.uTime.value = F.t;
	}), /* @__PURE__ */ (0, D.jsx)("mesh", {
		name: "lids",
		ref: a,
		geometry: n,
		material: t,
		frustumCulled: !1,
		renderOrder: 999
	});
}
function ko() {
	let t = (0, E.useRef)(), n = (0, E.useMemo)(() => new e.ShaderMaterial({
		...Co,
		side: e.BackSide,
		transparent: !0,
		depthWrite: !1,
		depthTest: !1,
		blending: e.AdditiveBlending,
		uniforms: {
			uOff: { value: 0 },
			uAmt: { value: 0 }
		}
	}), []), r = (0, E.useMemo)(() => new e.CylinderGeometry(2.6, 2.6, 70, 96, 1, !0).rotateX(Math.PI / 2), []);
	return rr(({ camera: e }, r) => {
		let i = Math.min(r, .05), a = t.current, o = Math.abs(F.vel), s = Ma(.1, .17, F.p) * (1 - Ma(.2, .27, F.p)), c = Ma(.765, .8, F.p) * (1 - Ma(.82, .86, F.p)), l = ja(o * 7 - .12) + s * .6 + c * .6;
		n.uniforms.uAmt.value = Pa(n.uniforms.uAmt.value, l, 6, i), n.uniforms.uOff.value += i * (.25 + F.vel * 26 + s * 2 + c * 2), a.visible = n.uniforms.uAmt.value > .01, a.position.copy(e.position), a.quaternion.copy(e.quaternion);
	}), /* @__PURE__ */ (0, D.jsx)("mesh", {
		name: "warp",
		ref: t,
		geometry: r,
		material: n,
		frustumCulled: !1,
		renderOrder: -5
	});
}
function Ao() {
	let t = (0, E.useRef)(), n = (0, E.useMemo)(() => new e.ShaderMaterial({
		...wo,
		side: e.BackSide,
		depthWrite: !1,
		depthTest: !1,
		uniforms: {
			uTime: { value: 0 },
			uAmt: { value: 0 }
		}
	}), []);
	return rr(({ camera: e }) => {
		let r = t.current;
		r.visible = !F.soft && F.p > .14, r.visible && (r.position.copy(e.position), n.uniforms.uTime.value = F.t, n.uniforms.uAmt.value = Ma(.15, .26, F.p));
	}), /* @__PURE__ */ (0, D.jsx)("mesh", {
		name: "nebula",
		ref: t,
		material: n,
		frustumCulled: !1,
		renderOrder: -10,
		children: /* @__PURE__ */ (0, D.jsx)("sphereGeometry", { args: [
			150,
			32,
			20
		] })
	});
}
// src/Eye.jsx
function jo() {
	let t = (0, E.useRef)(), n = (0, E.useRef)({
		x: 0,
		y: 0,
		at: 1
	}), r = (0, E.useMemo)(() => ({
		zi: Ha.r * Math.cos(Ha.open),
		shell: new e.SphereGeometry(Ha.r, 128, 72, 0, Math.PI * 2, Ha.open, Math.PI - Ha.open).rotateX(Math.PI / 2),
		shellMat: new e.MeshPhysicalMaterial({
			color: 658191,
			roughness: .22,
			metalness: .2,
			clearcoat: +!F.soft,
			clearcoatRoughness: .1,
			envMapIntensity: 1.5
		}),
		irisMat: new e.ShaderMaterial({
			...xo,
			transparent: !0,
			uniforms: {
				uTime: { value: 0 },
				uPupil: { value: .34 },
				uGain: { value: 1 }
			}
		}),
		dome: new e.SphereGeometry(2.62, 96, 40, 0, Math.PI * 2, 0, .874).rotateX(Math.PI / 2),
		domeMat: new e.MeshPhysicalMaterial({
			color: 0,
			roughness: .04,
			metalness: 0,
			clearcoat: +!F.soft,
			clearcoatRoughness: .02,
			envMapIntensity: 1.6,
			transparent: !0,
			blending: e.AdditiveBlending,
			depthWrite: !1
		}),
		ringMat: new e.MeshBasicMaterial({
			color: new e.Color(.5, .62, 1).multiplyScalar(1.5),
			toneMapped: !0
		})
	}), []);
	return rr(({ camera: e, size: i }, a) => {
		let o = t.current, s = Math.min(a, .05);
		if (o.visible = F.p < .235, !o.visible) return;
		let c = 1 - Ma(.025, .1, F.p), l = n.current, u = o.position.clone().project(e), d = F.sx - u.x, f = F.sy - u.y;
		F.t > l.at && (l.x = (Math.random() - .5) * .07, l.y = (Math.random() - .5) * .05, l.at = F.t + .8 + Math.random() * 2.6);
		let p = Math.atan2(e.position.x, e.position.z) * .8 * c + ja(d * .42, -.5, .5) * c + l.x * c, m = (-ja(f * .34, -.36, .36) + l.y) * c;
		o.rotation.y = Pa(o.rotation.y, p, 7, s), o.rotation.x = Pa(o.rotation.x, m, 7, s);
		let h = Math.exp(-(d * d * (i.width / i.height) ** 2 + f * f) * 5), g = .34 + .018 * Math.sin(F.t * 1.3) - .09 * h * c - .1 * F.flash, _ = r.irisMat.uniforms;
		_.uPupil.value = Pa(_.uPupil.value, Na(g, .94, Ma(.05, .15, F.p)), 6, s), _.uTime.value = F.t, r.domeMat.opacity = 1 - Ma(.1, .14, F.p);
	}), /* @__PURE__ */ (0, D.jsxs)("group", {
		name: "eye",
		ref: t,
		children: [
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				name: "shell",
				geometry: r.shell,
				material: r.shellMat
			}),
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				name: "iris",
				"position-z": r.zi - .02,
				material: r.irisMat,
				renderOrder: -2,
				children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", { args: [Ha.iris * 2, Ha.iris * 2] })
			}),
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				"position-z": r.zi - .005,
				material: r.ringMat,
				children: /* @__PURE__ */ (0, D.jsx)("torusGeometry", { args: [
					Ha.iris + .005,
					.012,
					8,
					160
				] })
			}),
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				name: "dome",
				geometry: r.dome,
				material: r.domeMat,
				"position-z": .55,
				renderOrder: 5
			})
		]
	});
}
// src/Cloud.jsx
var Mo = (e, t, n) => {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
};
function No(t, n) {
	let r = t + n, i = new Float32Array(r * 3), a = new Float32Array(r * 3), o = new Float32Array(r * 4), s = new Float32Array(r), c = Math.random, { a: l, bar: u, node: d } = za, f = Ba.k, p = (e, t, n, r) => {
		a[e * 3] = (t - 60) * f, a[e * 3 + 1] = (60 - n) * f, a[e * 3 + 2] = Ba.z + r * f;
	}, m = l.map((e, t) => [e, l[(t + 1) % l.length]]), h = m.map(([e, t]) => Math.hypot(t[0] - e[0], t[1] - e[1])), g = h.reduce((e, t) => e + t, 0);
	for (let e = 0; e < r; e++) {
		if (o.set([
			c(),
			c(),
			c(),
			c()
		], e * 4), e >= t) {
			let t = -5 - c() * (-Fa + 22), n = 2.4 + Math.sqrt(c()) * 17, r = c() * 6.2832;
			i.set([
				Ia(t) + Math.cos(r) * n,
				Math.sin(r) * n * .72,
				t
			], e * 3), a.set([
				i[e * 3],
				i[e * 3 + 1],
				i[e * 3 + 2]
			], e * 3);
			continue;
		}
		let n = e / t;
		if (n < .2) {
			let t = c() * g, n = 0;
			for (; t > h[n];) t -= h[n++];
			let [r, i] = m[n], a = t / h[n];
			p(e, r[0] + (i[0] - r[0]) * a, r[1] + (i[1] - r[1]) * a, (c() - .5) * 11), s[e] = 1;
		} else if (n < .52) {
			let t, n;
			do
				t = 21 + c() * 78, n = 16 + c() * 88;
			while (!Mo(t, n, l));
			p(e, t, n, (c() < .5 ? -1 : 1) * 5.5 + (c() - .5)), s[e] = 1;
		} else if (n < .8) {
			let t = c() * 6.2832, n = u.x0 + c() * (u.x1 - u.x0);
			p(e, n, u.y + Math.cos(t) * u.r, Math.sin(t) * u.r), s[e] = 2;
		} else {
			let t = c() * 6.2832, r = c() * 2 - 1, i = Math.sqrt(1 - r * r), a = n < .9 ? u.x0 : u.x1;
			p(e, a + i * Math.cos(t) * d, u.y + i * Math.sin(t) * d, r * d), s[e] = 2;
		}
		let r = 3 + Math.cbrt(c()) * 9, f = c() * 6.2832, _ = c() * 2 - 1, v = Math.sqrt(1 - _ * _);
		i.set([
			v * Math.cos(f) * r,
			v * Math.sin(f) * r * .7,
			Ba.z + 9 + _ * r * 1.7
		], e * 3);
	}
	let _ = (e, t) => {
		let n = new Float32Array(e.length);
		for (let i = 0; i < r; i++) for (let r = 0; r < t; r++) n[v[i] * t + r] = e[i * t + r];
		return n;
	}, v = Array.from({ length: r }, (e, t) => t);
	for (let e = r - 1; e > 0; e--) {
		let t = c() * (e + 1) | 0;
		[v[e], v[t]] = [v[t], v[e]];
	}
	let y = new e.BufferGeometry();
	return y.setAttribute("position", new e.BufferAttribute(_(i, 3), 3)), y.setAttribute("aTo", new e.BufferAttribute(_(a, 3), 3)), y.setAttribute("aRnd", new e.BufferAttribute(_(o, 4), 4)), y.setAttribute("aKind", new e.BufferAttribute(_(s, 1), 1)), y.userData.n = r, y;
}
function Po() {
	let t = F.mobile || F.soft, n = (0, E.useMemo)(() => No(t ? 11e3 : 3e4, t ? 5e3 : 12e3), []), r = (0, E.useMemo)(() => new e.ShaderMaterial({
		...To,
		transparent: !0,
		depthWrite: !1,
		blending: e.AdditiveBlending,
		uniforms: {
			uTime: { value: 0 },
			uMorph: { value: 0 },
			uScale: { value: 60 },
			uPush: { value: 0 },
			uRayO: { value: new e.Vector3() },
			uRayD: { value: new e.Vector3(0, 0, -1) }
		}
	}), []), i = (0, E.useMemo)(() => new e.Raycaster(), []), a = (0, E.useMemo)(() => new e.Vector2(), []), { gl: o } = nr();
	return rr(({ camera: e, size: t }, s) => {
		let c = r.uniforms;
		c.uTime.value = F.t, c.uMorph.value = Ma(.275, .365, F.p), c.uScale.value = t.height * o.getPixelRatio() * (F.mobile ? .085 : F.soft ? .082 : .07) * (1 + (1 - F.dens) * .3);
		let l = Math.round(n.userData.n * F.dens);
		n.drawRange.count !== l && n.setDrawRange(0, l), i.setFromCamera(a.set(F.sx, F.sy), e), c.uRayO.value.copy(i.ray.origin), c.uRayD.value.copy(i.ray.direction), c.uPush.value = Pa(c.uPush.value, F.p > .17 && F.p < .46 ? 1.1 : 0, 3, Math.min(s, .05));
	}), /* @__PURE__ */ (0, D.jsx)("points", {
		name: "cloud",
		geometry: n,
		material: r,
		frustumCulled: !1
	});
}
// src/Line.jsx
var Fo = new e.Color(.42, .54, 1), Io = (t, n, r) => new e.ShaderMaterial({
	...L,
	transparent: r,
	depthWrite: !r,
	blending: r ? e.AdditiveBlending : e.NormalBlending,
	uniforms: {
		uTime: { value: 0 },
		uHead: { value: 0 },
		uGain: { value: t },
		uFlow: { value: n },
		uCol: { value: Fo }
	}
});
function Lo() {
	let t = (0, E.useMemo)(() => {
		let t = [];
		for (let e = -34; e >= Fa; e -= 2) t.push(Ra(e));
		let n = new e.CatmullRomCurve3(t);
		return {
			core: new e.TubeGeometry(n, 420, .022, 8),
			halo: new e.TubeGeometry(n, 420, .1, 8),
			coreMat: Io(1.5, 260, !1),
			haloMat: Io(.1, 260, !0)
		};
	}, []), n = (0, E.useRef)(), r = (0, E.useMemo)(() => new e.Vector3(), []);
	return rr(() => {
		let e = (-34 - F.headZ) / (-34 - Fa) * Ma(.33, .37, F.p);
		for (let n of [t.coreMat, t.haloMat]) n.uniforms.uTime.value = F.t, n.uniforms.uHead.value = e;
		let i = -34 - e * (-34 - Fa);
		n.current.position.copy(Ra(i, r)), n.current.visible = e > .002 && e < .995;
	}), /* @__PURE__ */ (0, D.jsxs)("group", {
		name: "line",
		children: [
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				geometry: t.core,
				material: t.coreMat,
				frustumCulled: !1
			}),
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				geometry: t.halo,
				material: t.haloMat,
				frustumCulled: !1
			}),
			/* @__PURE__ */ (0, D.jsxs)("mesh", {
				ref: n,
				children: [/* @__PURE__ */ (0, D.jsx)("sphereGeometry", { args: [
					.07,
					16,
					12
				] }), /* @__PURE__ */ (0, D.jsx)("meshBasicMaterial", {
					color: [
						3,
						3.6,
						6
					],
					toneMapped: !1
				})]
			})
		]
	});
}
var Ro = {
	Mail: (e) => {
		e.strokeRect(46, 70, 164, 116), e.beginPath(), e.moveTo(46, 76), e.lineTo(128, 140), e.lineTo(210, 76), e.stroke();
	},
	Calendar: (e) => {
		e.strokeRect(50, 62, 156, 138), e.beginPath(), e.moveTo(50, 104), e.lineTo(206, 104), e.moveTo(92, 44), e.lineTo(92, 78), e.moveTo(164, 44), e.lineTo(164, 78), e.stroke(), e.fillRect(84, 130, 26, 26), e.fillRect(146, 130, 26, 26);
	},
	Documents: (e) => {
		e.beginPath(), e.moveTo(70, 40), e.lineTo(152, 40), e.lineTo(190, 78), e.lineTo(190, 216), e.lineTo(70, 216), e.closePath(), e.stroke(), e.beginPath(), e.moveTo(98, 118), e.lineTo(162, 118), e.moveTo(98, 150), e.lineTo(162, 150), e.moveTo(98, 182), e.lineTo(140, 182), e.stroke();
	},
	"Contacts & CRM": (e) => {
		e.beginPath(), e.arc(128, 96, 36, 0, 7), e.stroke(), e.beginPath(), e.arc(128, 222, 76, Math.PI * 1.12, Math.PI * 1.88), e.stroke();
	},
	Databases: (e) => {
		for (let t of [
			70,
			128,
			186
		]) e.beginPath(), e.ellipse(128, t, 72, 24, 0, 0, 7), e.stroke();
		e.beginPath(), e.moveTo(56, 70), e.lineTo(56, 186), e.moveTo(200, 70), e.lineTo(200, 186), e.stroke();
	},
	"Your own computers": (e) => {
		e.strokeRect(44, 56, 168, 112), e.beginPath(), e.moveTo(128, 168), e.lineTo(128, 204), e.moveTo(84, 206), e.lineTo(172, 206), e.stroke();
	}
}, zo = (t) => {
	let n = Object.assign(document.createElement("canvas"), {
		width: 256,
		height: 256
	}), r = n.getContext("2d");
	r.strokeStyle = r.fillStyle = "#fff", r.lineWidth = 13, r.lineJoin = r.lineCap = "round", Ro[t](r);
	let i = new e.CanvasTexture(n);
	return i.anisotropy = 8, i;
}, Bo = (t) => {
	let n = Object.assign(document.createElement("canvas"), {
		width: 768,
		height: 128
	}), r = n.getContext("2d");
	r.font = "600 58px \"Schibsted Grotesk\", system-ui, sans-serif", r.textAlign = "center", r.textBaseline = "middle", r.fillStyle = "#fff", r.fillText(t, 384, 66);
	let i = new e.CanvasTexture(n);
	return i.anisotropy = 8, i.colorSpace = e.SRGBColorSpace, i;
};
function Vo({ keyGeo: t }) {
	let n = (0, E.useRef)([]), r = (0, E.useMemo)(() => Ua.map((t, n) => {
		let r = -47.5 - n * 3.9, i = n % 2 ? 1 : -1, a = F.mobile ? 1.25 : 2.5, o = Ra(r), s = new e.Vector3(o.x + i * (a + n % 3 * .25), .55 + n % 3 * .3, r), c = new e.Vector3((s.x + o.x) / 2, o.y - .1, r - .6);
		return {
			name: t,
			z: r,
			side: i,
			at: s,
			wire: new e.TubeGeometry(new e.QuadraticBezierCurve3(s.clone().add(new e.Vector3(0, -.5, 0)), c, Ra(r - 1.6)), 48, .016, 6),
			wireMat: Io(1.2, 30, !1),
			a: 0,
			body: new e.MeshPhysicalMaterial({
				color: 1382173,
				roughness: .24,
				metalness: .3,
				clearcoat: 1,
				clearcoatRoughness: .14,
				envMapIntensity: 1.3,
				emissive: new e.Color(2310344),
				emissiveIntensity: 0
			}),
			face: new e.MeshBasicMaterial({
				map: zo(t),
				transparent: !0,
				depthWrite: !1,
				blending: e.AdditiveBlending,
				toneMapped: !1
			}),
			text: new e.MeshBasicMaterial({
				map: Bo(t),
				transparent: !0,
				depthWrite: !1,
				opacity: 0
			})
		};
	}), []);
	return rr(({ camera: e }, t) => {
		let i = Math.min(t, .05);
		r.forEach((e, t) => {
			let r = n.current[t];
			if (!r || (r.visible = F.camZ < e.z + 34 && F.camZ > e.z - 1, !r.visible)) return;
			e.a = Pa(e.a, +(F.headZ < e.z), 4, i);
			let a = Ma(30, 16, F.camZ - e.z);
			r.position.set(e.at.x, e.at.y + Math.sin(F.t * .9 + t * 1.7) * .07, e.at.z), r.scale.setScalar((.6 + .4 * a) * (1 + .06 * Math.sin(Math.min(1, e.a * 1.4) * Math.PI))), r.rotation.set(1.22 + F.sy * .12, -e.side * .42 + F.sx * .14, e.side * .05), e.body.emissiveIntensity = .2 * e.a, e.face.color.setScalar(.3 + 1.9 * e.a), e.text.opacity = a * (.45 + .55 * e.a), e.wireMat.uniforms.uTime.value = F.t, e.wireMat.uniforms.uHead.value = e.a;
		});
	}), r.map((e, r) => /* @__PURE__ */ (0, D.jsxs)("group", {
		name: "tools",
		children: [/* @__PURE__ */ (0, D.jsxs)("group", {
			ref: (e) => n.current[r] = e,
			visible: !1,
			children: [
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					geometry: t,
					material: e.body
				}),
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					"position-y": .19,
					"rotation-x": -Math.PI / 2,
					material: e.face,
					children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", { args: [.62, .62] })
				}),
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					position: [
						0,
						.02,
						.86
					],
					"rotation-x": -Math.PI / 2,
					material: e.text,
					children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", { args: [2.1, .35] })
				})
			]
		}), /* @__PURE__ */ (0, D.jsx)("mesh", {
			geometry: e.wire,
			material: e.wireMat,
			frustumCulled: !1
		})]
	}, e.name));
}
// node_modules/three/examples/jsm/loaders/FontLoader.js
var Ho = class extends ve {
	constructor(e) {
		super(e);
	}
	load(e, t, n, r) {
		let i = this, a = new y(this.manager);
		a.setPath(this.path), a.setRequestHeader(this.requestHeader), a.setWithCredentials(this.withCredentials), a.load(e, function(e) {
			let n = i.parse(JSON.parse(e));
			t && t(n);
		}, n, r);
	}
	parse(e) {
		return new Uo(e);
	}
}, Uo = class {
	constructor(e) {
		this.isFont = !0, this.type = "Font", this.data = e;
	}
	generateShapes(e, t = 100) {
		let n = [], r = Wo(e, t, this.data);
		for (let e = 0, t = r.length; e < t; e++) n.push(...r[e].toShapes());
		return n;
	}
};
function Wo(e, t, n) {
	let r = Array.from(e), i = t / n.resolution, a = (n.boundingBox.yMax - n.boundingBox.yMin + n.underlineThickness) * i, o = [], s = 0, c = 0;
	for (let e = 0; e < r.length; e++) {
		let t = r[e];
		if (t === "\n") s = 0, c -= a;
		else {
			let e = Go(t, i, s, c, n);
			s += e.offsetX, o.push(e.path);
		}
	}
	return o;
}
function Go(e, t, n, r, i) {
	let a = i.glyphs[e] || i.glyphs["?"];
	if (!a) {
		console.error("THREE.Font: character \"" + e + "\" does not exists in font family " + i.familyName + ".");
		return;
	}
	let o = new qe(), s, c, l, u, d, f, p, m;
	if (a.o) {
		let e = a._cachedOutline ||= a.o.split(" ");
		for (let i = 0, a = e.length; i < a;) switch (e[i++]) {
			case "m":
				s = e[i++] * t + n, c = e[i++] * t + r, o.moveTo(s, c);
				break;
			case "l":
				s = e[i++] * t + n, c = e[i++] * t + r, o.lineTo(s, c);
				break;
			case "q":
				l = e[i++] * t + n, u = e[i++] * t + r, d = e[i++] * t + n, f = e[i++] * t + r, o.quadraticCurveTo(d, f, l, u);
				break;
			case "b": l = e[i++] * t + n, u = e[i++] * t + r, d = e[i++] * t + n, f = e[i++] * t + r, p = e[i++] * t + n, m = e[i++] * t + r, o.bezierCurveTo(d, f, p, m, l, u);
		}
	}
	return {
		offsetX: a.ha * t,
		path: o
	};
}
// node_modules/three/examples/jsm/geometries/TextGeometry.js
var R = class extends v {
	constructor(e, t = {}) {
		let n = t.font;
		if (n === void 0) super();
		else {
			let r = n.generateShapes(e, t.size);
			t.depth === void 0 && t.height !== void 0 && console.warn("THREE.TextGeometry: .height is now depreciated. Please use .depth instead"), t.depth = t.depth === void 0 ? t.height === void 0 ? 50 : t.height : t.depth, t.bevelThickness === void 0 && (t.bevelThickness = 10), t.bevelSize === void 0 && (t.bevelSize = 8), t.bevelEnabled === void 0 && (t.bevelEnabled = !1), super(r, t);
		}
		this.type = "TextGeometry";
	}
}, Ko = {
	glyphs: {
		A: {
			x_min: 0,
			x_max: 966.671875,
			ha: 1069,
			o: "m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 810 l 340 376 l 623 376 "
		},
		S: {
			x_min: 0,
			x_max: 826,
			ha: 915,
			o: "m 826 306 q 701 55 826 148 q 423 -29 587 -29 q 138 60 255 -29 q 0 318 13 154 l 208 318 q 288 192 216 238 q 437 152 352 152 q 559 181 506 152 q 623 282 623 217 q 466 411 623 372 q 176 487 197 478 q 18 719 18 557 q 136 958 18 869 q 399 1040 244 1040 q 670 956 561 1040 q 791 713 791 864 l 591 713 q 526 826 583 786 q 393 866 469 866 q 277 838 326 866 q 218 742 218 804 q 374 617 218 655 q 667 542 646 552 q 826 306 826 471 "
		},
		P: {
			x_min: 0,
			x_max: 771,
			ha: 838,
			o: "m 208 361 l 208 0 l 0 0 l 0 1013 l 450 1013 q 682 919 593 1013 q 771 682 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 421 837 l 208 837 l 208 544 l 410 544 q 525 579 480 544 q 571 683 571 615 q 527 792 571 747 q 421 837 484 837 "
		}
	},
	cssFontWeight: "bold",
	ascender: 1216,
	underlinePosition: -100,
	cssFontStyle: "normal",
	boundingBox: {
		yMin: -333,
		xMin: -162,
		yMax: 1216,
		xMax: 1681
	},
	resolution: 1e3,
	original_font_information: {
		postscript_name: "Helvetiker-Bold",
		version_string: "Version 1.00 2004 initial release",
		vendor_url: "http://www.magenta.gr",
		full_font_name: "Helvetiker Bold",
		font_family_name: "Helvetiker",
		copyright: "Copyright (c) Magenta ltd, 2004.",
		description: "",
		trademark: "",
		designer: "",
		designer_url: "",
		unique_font_identifier: "Magenta ltd:Helvetiker Bold:22-10-104",
		license_url: "http://www.ellak.gr/fonts/MgOpen/license.html",
		license_description: "Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r\n\r\nPermission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license (\"Fonts\") and associated documentation files (the \"Font Software\"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions: \r\n\r\nThe above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.\r\n\r\nThe Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word \"MgOpen\", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.\r\n\r\nThis License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the \"MgOpen\" name.\r\n\r\nThe Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself. \r\n\r\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.",
		manufacturer_name: "Magenta ltd",
		font_sub_family_name: "Bold"
	},
	descender: -334,
	familyName: "Helvetiker",
	lineHeight: 1549,
	underlineThickness: 50
};
// src/Ends.jsx
function qo() {
	let t = sr(e.TextureLoader, Wa.map((e) => `${ka}../img/${e}.jpg`)), n = (0, E.useRef)([]), r = (0, E.useMemo)(() => Wa.map((n, r) => {
		let i = r === Wa.length - 1, a = i ? -103.5 : -78 - r * 4.4, o = r % 2 ? 1 : -1, s = Ra(a), c = F.mobile ? 1.5 : 3.25, l = i ? F.mobile ? 3.3 : 6 : F.mobile ? 2.7 : 4.3, u = t[r];
		return u.colorSpace = e.SRGBColorSpace, u.anisotropy = 8, {
			last: i,
			z: a,
			side: o,
			w: l,
			x: i ? s.x : s.x + o * c,
			y: i ? .62 : .75 + r % 3 * .22,
			yaw: i ? 0 : -o * (F.mobile ? .5 : .62),
			mat: new e.ShaderMaterial({
				...Eo,
				transparent: !0,
				depthWrite: !1,
				uniforms: {
					map: { value: u },
					uA: { value: 0 },
					uAspect: { value: 1.6 }
				}
			})
		};
	}), [t]);
	return rr(() => {
		r.forEach((e, t) => {
			let r = n.current[t];
			if (!r) return;
			let i = F.camZ - e.z;
			if (r.visible = i < 34 && i > -.5, !r.visible) return;
			let a = Ma(32, 19, i) * Ma(e.last ? .4 : .8, e.last ? 3.2 : 3, i);
			e.mat.uniforms.uA.value = a, r.position.set(e.x, e.y + Math.sin(F.t * .7 + t * 2.1) * .06 - (1 - Ma(32, 17, i)) * .7, e.z), r.rotation.set(-F.sy * .05, e.yaw + F.sx * .07, 0);
		});
	}), r.map((e, t) => /* @__PURE__ */ (0, D.jsx)("mesh", {
		name: "screens",
		ref: (e) => n.current[t] = e,
		material: e.mat,
		visible: !1,
		renderOrder: 2,
		children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", { args: [e.w, e.w / 1.6] })
	}, t));
}
function Jo() {
	let t = (0, E.useRef)(), n = (0, E.useRef)(), r = .19, i = .36, a = (0, E.useMemo)(() => {
		let t = new e.BoxGeometry(.2, 1, .2);
		return t.setAttribute("aH", new e.InstancedBufferAttribute(new Float32Array(Ga.map((e) => e * r)), 1)), {
			geo: t,
			mat: new e.ShaderMaterial({
				...Do,
				uniforms: { uGrow: { value: 0 } }
			}),
			med: new e.MeshBasicMaterial({
				color: 0xffffff,
				transparent: !0,
				opacity: 0
			})
		};
	}, []);
	rr(() => {
		let r = t.current;
		if (r.visible = F.p > .78 && F.p < .975, r.visible) {
			if (!a.done) {
				a.done = !0;
				let t = new e.Matrix4();
				Ga.forEach((e, r) => n.current.setMatrixAt(r, t.makeTranslation((r - 12) * i, 0, 0))), n.current.instanceMatrix.needsUpdate = !0;
			}
			a.mat.uniforms.uGrow.value = Ma(.81, .875, F.p), a.med.opacity = Ma(.865, .885, F.p) * .55;
		}
	});
	let o = F.mobile ? .5 : 1;
	return /* @__PURE__ */ (0, D.jsxs)("group", {
		name: "runs",
		ref: t,
		position: [
			F.mobile ? 0 : 1.15,
			F.mobile ? .25 : -1.2,
			-116
		],
		scale: o,
		visible: !1,
		children: [/* @__PURE__ */ (0, D.jsx)("instancedMesh", {
			ref: n,
			args: [
				a.geo,
				a.mat,
				Ga.length
			],
			frustumCulled: !1
		}), /* @__PURE__ */ (0, D.jsx)("mesh", {
			position: [
				0,
				Ka * r,
				.12
			],
			material: a.med,
			children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", { args: [Ga.length * i + .5, .012] })
		})]
	});
}
var Yo = [
	"A",
	"S",
	"A",
	"P"
], z = .09, Xo = 3.4, Zo = .62, Qo = .26;
function $o({ parts: t }) {
	let n = (0, E.useRef)(), r = (0, E.useRef)([]), i = (0, E.useRef)(), a = (0, E.useMemo)(() => ({
		a: new e.MeshPhysicalMaterial({
			color: 0xeef0f6,
			roughness: .28,
			metalness: 0,
			clearcoat: 1,
			clearcoatRoughness: .1,
			envMapIntensity: 1.1
		}),
		line: new e.MeshStandardMaterial({
			color: 1714842,
			roughness: .3,
			emissive: new e.Color(.36, .48, 1),
			emissiveIntensity: 1.6
		}),
		rays: new e.ShaderMaterial({
			transparent: !0,
			depthWrite: !1,
			blending: e.AdditiveBlending,
			side: e.DoubleSide,
			uniforms: {
				uT: { value: 0 },
				uG: { value: 1 }
			},
			vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
			fragmentShader: "varying vec2 vUv; uniform float uT, uG;\n        void main(){ vec2 q = vec2(vUv.x - .5, vUv.y + .12); float a = atan(q.x, q.y), r = length(q);\n          float s = .5 + .5 * sin(a * 38. + sin(a * 9. + uT * .35) * 2.2); s = pow(s, 3.) * .75 + .25;\n          float f = smoothstep(1., .08, vUv.y) * smoothstep(.5, .12, abs(vUv.x - .5)) * smoothstep(0., .04, vUv.y);\n          gl_FragColor = vec4(vec3(.3, .42, 1.) * s * f * f * uG * .55, 1.); }"
		})
	}), []), o = (0, E.useMemo)(() => {
		let n = new Ho().parse(Ko), r = {}, i = {};
		for (let e of new Set(Yo)) {
			let t = new R(e, {
				font: n,
				size: 1,
				depth: .3,
				curveSegments: 8,
				bevelEnabled: !0,
				bevelThickness: .035,
				bevelSize: .028,
				bevelSegments: 3
			});
			t.computeBoundingBox();
			let a = t.boundingBox;
			t.translate(-(a.min.x + a.max.x) / 2, -a.min.y, -.15), i[e] = a.max.x - a.min.x, r[e] = t;
		}
		let a = Yo.reduce((e, t) => e + i[t], 0) + z * (Yo.length - 1), o = -a / 2, s = Yo.map((e) => {
			let t = o + i[e] / 2;
			return o += i[e] + z, t;
		});
		t.Rod.computeBoundingBox();
		let c = t.Rod.boundingBox, l = c.max.x - c.min.x;
		return {
			geo: r,
			xs: s,
			total: a,
			k: l / a,
			y: (c.min.y + c.max.y) / 2,
			bar: new e.BoxGeometry(l * 1.06, .018, .05)
		};
	}, [t]);
	return rr((e, t) => {
		let o = n.current;
		if (o.visible = F.p > .84, !o.visible) return;
		let s = Ma(.88, 1, F.p), c = Math.min(t, .05);
		o.rotation.y = Pa(o.rotation.y, Na(-1.1, -.22, s) + F.sx * .3 + Math.sin(F.t * .5) * .04, 4, c), o.rotation.x = Pa(o.rotation.x, -F.sy * .14, 4, c), o.scale.setScalar(Va.k * Na(.55, 1, s));
		let l = 0;
		r.current.forEach((e, t) => {
			if (!e) return;
			let n = 1 - Ma(.86 + t * .022, .93 + t * .022, F.p), r = ((F.t - t * .17) % Xo + Xo) % Xo, i = 0, a = 1, o = 0;
			if (r < Zo) {
				let e = r / Zo, t = 4 * e * (1 - e);
				i = .42 * t, a = 1 + .16 * t, o = (.5 - e) * .16;
			} else if (r < .88) {
				let e = (r - Zo) / Qo;
				a = 1 - .2 * Math.sin(Math.PI * e) * (1 - e * .4), l += Math.sin(Math.PI * e);
			}
			let s = 1 / Math.sqrt(a);
			e.position.y = i + n * 2.4, e.scale.set(s, a, s), e.rotation.z = o + n * (t % 2 ? .5 : -.5);
		}), a.line.emissiveIntensity = 1.4 + .3 * Math.sin(F.t * 1.6) + l * 1.1 + ja(F.flash) * 2, i.current && (i.current.intensity = 2.2 + l * 1.6), a.rays.uniforms.uT.value = F.t, a.rays.uniforms.uG.value = s * (.8 + l * .5);
	}), /* @__PURE__ */ (0, D.jsx)("group", {
		name: "mark",
		ref: n,
		position: [
			0,
			-.3,
			Va.z
		],
		visible: !1,
		children: /* @__PURE__ */ (0, D.jsxs)("group", {
			"position-y": 13 / 60,
			children: [
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					geometry: o.bar,
					material: a.line,
					"position-y": o.y
				}),
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					material: a.rays,
					position: [
						0,
						o.y + o.k * 1.1,
						-.09
					],
					scale: [
						o.total * o.k * 1.9,
						o.k * 2.2,
						1
					],
					children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", {})
				}),
				/* @__PURE__ */ (0, D.jsx)("pointLight", {
					ref: i,
					position: [
						0,
						o.y - .02,
						.22
					],
					color: "#5b7bff",
					intensity: 2.2,
					distance: 1.6,
					decay: 1.6
				}),
				/* @__PURE__ */ (0, D.jsx)("group", {
					"position-y": o.y + .012,
					scale: o.k,
					children: Yo.map((e, t) => /* @__PURE__ */ (0, D.jsx)("mesh", {
						ref: (e) => r.current[t] = e,
						geometry: o.geo[e],
						material: a.a,
						"position-x": o.xs[t]
					}, t))
				})
			]
		})
	});
}
// src/main.jsx
var es = document.documentElement, ts = document.querySelector(".journey"), ns = document.getElementById("journey-gl"), rs = document.documentElement.classList.contains("still"), is = () => {
	try {
		let e = document.createElement("canvas").getContext("webgl2");
		if (!e) return null;
		let t = e.getExtension("WEBGL_debug_renderer_info"), n = String(t && e.getParameter(t.UNMASKED_RENDERER_WEBGL) || e.getParameter(e.RENDERER) || ""), r = e.getExtension("WEBGL_lose_context");
		return r && r.loseContext(), n;
	} catch {
		return null;
	}
}, as = () => es.classList.remove("jr", "in-journey"), os = class extends E.Component {
	state = { dead: !1 };
	static getDerivedStateFromError() {
		return { dead: !0 };
	}
	componentDidCatch(e) {
		console.warn("journey:", e), as();
	}
	render() {
		return this.state.dead ? null : this.props.children;
	}
};
function ss() {
	let e = sr(Ni, ka + "asap.glb"), t = (0, E.useMemo)(() => {
		let t = {};
		return e.scene.traverse((e) => {
			e.isMesh && (t[e.name] = e.geometry, e.name === "NodeL" && (t.nl = e.position.clone()), e.name === "NodeR" && (t.nr = e.position.clone()));
		}), t;
	}, [e]);
	return (0, E.useEffect)(() => {
		F.warm && F.warm();
	}, []), /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [/* @__PURE__ */ (0, D.jsx)(Vo, { keyGeo: t.Key }), /* @__PURE__ */ (0, D.jsx)($o, { parts: t })] });
}
function cs() {
	let [e, t] = (0, E.useState)(F.mobile), [n, r] = (0, E.useState)("always");
	return (0, E.useEffect)(() => {
		let e = () => {
			let e = innerWidth < 760, n = F.mobile;
			Ya(e), e !== n && t(e), F.metric.top = ts.getBoundingClientRect().top + scrollY, F.metric.run = Math.max(1, ts.offsetHeight - F.pin.offsetHeight);
			let r = F.pin.getBoundingClientRect();
			F.metric.w = r.width, F.metric.h = r.height;
		};
		e(), addEventListener("load", e);
		let n = (e) => {
			F.px = e.clientX / F.metric.w * 2 - 1, F.py = -(e.clientY / F.metric.h * 2 - 1);
		}, i = () => {
			F.flash = 1;
		};
		addEventListener("resize", e), addEventListener("pointermove", n, { passive: !0 }), addEventListener("pointerdown", i, { passive: !0 });
		let a = !0, o = () => r(a && !document.hidden ? "always" : "never"), s = new IntersectionObserver(([e]) => {
			a = e.isIntersecting, o();
		});
		s.observe(ts);
		let c = new IntersectionObserver(([e]) => es.classList.toggle("in-journey", e.isIntersecting), { rootMargin: "-55% 0px 0px 0px" });
		return c.observe(ts), document.addEventListener("visibilitychange", o), () => {
			removeEventListener("resize", e), removeEventListener("load", e), removeEventListener("pointermove", n), removeEventListener("pointerdown", i), s.disconnect(), c.disconnect(), document.removeEventListener("visibilitychange", o);
		};
	}, []), /* @__PURE__ */ (0, D.jsxs)(ji, {
		frameloop: n,
		dpr: F.scale,
		flat: !1,
		resize: {
			scroll: !1,
			debounce: {
				scroll: 50,
				resize: 0
			}
		},
		gl: {
			antialias: !F.soft,
			alpha: !1,
			stencil: !1,
			powerPreference: "high-performance"
		},
		camera: {
			fov: e ? 52 : 40,
			near: .05,
			far: 400,
			position: [
				0,
				0,
				12
			]
		},
		onCreated: ({ gl: e }) => e.domElement.addEventListener("webglcontextlost", as),
		children: [
			/* @__PURE__ */ (0, D.jsx)(_o, {}),
			/* @__PURE__ */ (0, D.jsx)("directionalLight", {
				position: [
					-5,
					7,
					9
				],
				intensity: 2.4
			}),
			/* @__PURE__ */ (0, D.jsx)("pointLight", {
				position: [
					5,
					-2,
					5
				],
				intensity: 40,
				color: "#4a6bff",
				distance: 30
			}),
			/* @__PURE__ */ (0, D.jsx)("pointLight", {
				position: [
					3,
					3,
					-124
				],
				intensity: 60,
				color: "#ffffff",
				distance: 40
			}),
			/* @__PURE__ */ (0, D.jsx)(Ao, {}),
			/* @__PURE__ */ (0, D.jsx)(ko, {}),
			/* @__PURE__ */ (0, D.jsx)(jo, {}),
			/* @__PURE__ */ (0, D.jsx)(Po, {}),
			/* @__PURE__ */ (0, D.jsx)(Lo, {}),
			/* @__PURE__ */ (0, D.jsx)(E.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, D.jsx)(ss, {})
			}),
			/* @__PURE__ */ (0, D.jsx)(E.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, D.jsx)(qo, {})
			}),
			/* @__PURE__ */ (0, D.jsx)(Jo, {}),
			/* @__PURE__ */ (0, D.jsx)(Oo, {})
		]
	}, e ? "m" : "d");
}
var ls = ts && ns && !rs && !Aa.has("static") ? is() : null;
if (ls == null) as();
else {
	F.el = ts, F.pin = ts.querySelector(".j-pin"), Ya(innerWidth < 760), F.soft = Aa.has("soft") || /llvmpipe|swiftshader|softpipe|software|basic render/i.test(ls), es.classList.toggle("soft", F.soft), F.cap0 = F.cap = F.soft ? 1 : Math.min(devicePixelRatio || 1, F.mobile ? 1.25 : 1.5), F.floor = F.soft ? .8 : .75, F.scale = F.cap, F.bloom = !F.soft;
	let e = Aa.get("q");
	e === "low" ? (F.scale = .6, F.bloom = !1) : e === "mid" ? (F.scale = Math.min(1, F.cap), F.bloom = !0) : e === "high" && (F.scale = F.cap, F.bloom = !0), Aa.get("s") && (F.scale = +Aa.get("s")), F.pinQ = !!(e || Aa.get("s")), F.fix = Aa.has("p") ? +Aa.get("p") : null, window.asapJourney = F, es.classList.add("jr", "in-journey");
	let t = Object.values(Qa).map((e) => Math.min(1, Math.max(0, (Math.max(0, e[1]) + Math.min(1, e[2])) / 2)));
	document.querySelectorAll(".j-rail button").forEach((e, n) => e.addEventListener("click", () => {
		scrollTo({
			top: F.metric.top + t[n] * F.metric.run,
			behavior: "smooth"
		});
	})), (0, jt.createRoot)(ns).render(/* @__PURE__ */ (0, D.jsx)(os, { children: /* @__PURE__ */ (0, D.jsx)(cs, {}) }));
}
