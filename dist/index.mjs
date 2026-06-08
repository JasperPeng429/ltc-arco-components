import { jsx as O, jsxs as pe } from "react/jsx-runtime";
import { Select as he, Tooltip as ge } from "@arco-design/web-react";
import { useMemoizedFn as B, useRequest as me } from "ahooks";
import { isNil as G, isArray as Z, debounce as ye } from "lodash";
import I, { memo as re, useMemo as H, useState as V, useRef as z, useCallback as Y, createContext as be, useContext as ve, useEffect as W } from "react";
const Q = { value: "value", label: "label" }, we = ({
  options: e = [],
  fieldNames: t,
  value: n,
  onChange: o,
  ...a
}) => {
  const d = (t == null ? void 0 : t.value) ?? Q.value, i = (t == null ? void 0 : t.label) ?? Q.label, c = H(() => t ? e.map((p) => ({
    value: p[d],
    label: p[i],
    extra: p
  })) : e, [e, d, i, t]), P = H(() => G(n) || !t ? n : a.labelInValue ? Z(n) ? n.map((p) => ({
    value: p[d],
    label: p[i]
  })) : { value: n[d], label: n[i] } : n, [n, t, d, i, a.labelInValue, a.mode]), m = B((p, h) => {
    if (!o)
      return;
    if (!t) {
      o(p);
      return;
    }
    const l = a.mode === "multiple" || a.mode === "tags", r = Z(h) && h.every((s) => G(s));
    if (a.labelInValue)
      if (r) {
        const s = l ? p.map((f) => ({
          [d]: f.value,
          [i]: f.label
        })) : { [d]: p.value, [i]: p.label };
        o(s);
      } else {
        const s = l ? h == null ? void 0 : h.map((f) => ({
          [d]: f.value,
          [i]: f.label
        })) : { [d]: h == null ? void 0 : h.value, [i]: h == null ? void 0 : h.label };
        o(s);
      }
    else
      o(p);
  });
  return /* @__PURE__ */ O(
    he,
    {
      options: c,
      ...a,
      value: P,
      onChange: m
    }
  );
}, ke = re(we), ee = 50, Pe = ({
  request: e,
  remoteSearch: t = !0,
  pagination: n = !1,
  cacheKey: o,
  debounceWait: a = 500,
  fieldNames: d,
  renderLabel: i,
  ...c
}) => {
  const P = typeof n == "object" ? n.pageSize ?? ee : ee, m = typeof n == "object" ? n.initialPage ?? 1 : 1, [p, h] = V([]), l = z(m), r = z(""), s = z(!0), f = (u, y) => {
    var w;
    return (w = y.props.children) == null ? void 0 : w.toLowerCase().includes(u.toLowerCase());
  }, b = t ? !1 : c.filterOption ?? f, S = B(async (u, y) => e({ keyword: u, page: y, pageSize: P })), {
    data: v = [],
    loading: x,
    run: k
  } = me(S, {
    manual: !0,
    cacheKey: o,
    onSuccess: (u, [, y]) => {
      n && (h(y === m ? u : (w) => [...w, ...u]), s.current = u.length >= P);
    }
  }), C = H(() => {
    const u = n ? p : v || [], y = (d == null ? void 0 : d.label) ?? "label";
    return i ? u.map((w) => ({
      ...w,
      [y]: i(w)
    })) : u;
  }, [p, v]), j = Y(
    ye((u) => {
      k(u, m);
    }, a),
    [k, a]
  ), M = B((u) => {
    var y;
    u ? C.length === 0 && (l.current = m, k("", m)) : t && r.current && (r.current = "", l.current = m, k("", m)), (y = c.onVisibleChange) == null || y.call(c, u);
  }), A = B((u) => {
    r.current = u, l.current = m, n && h([]), j(u);
  }), F = B((u) => {
    var L;
    if (!n || !s.current || x)
      return;
    const { scrollTop: y, scrollHeight: w, clientHeight: K } = u;
    w - y - K < 50 && (l.current += 1, k(r.current, l.current)), (L = c.onPopupScroll) == null || L.call(c, u);
  });
  return /* @__PURE__ */ O(
    ke,
    {
      loading: x,
      showSearch: {
        retainInputValue: !1,
        retainInputValueWhileSelect: !t
      },
      ...c,
      fieldNames: d,
      options: C,
      filterOption: b,
      onVisibleChange: M,
      onSearch: t ? A : c.onSearch,
      onPopupScroll: n ? F : c.onPopupScroll
    }
  );
}, Ne = re(Pe);
function $() {
  return $ = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var o in n)
        ({}).hasOwnProperty.call(n, o) && (e[o] = n[o]);
    }
    return e;
  }, $.apply(null, arguments);
}
function R(e) {
  "@babel/helpers - typeof";
  return R = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, R(e);
}
function Se(e, t) {
  if (R(e) != "object" || !e)
    return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t || "default");
    if (R(o) != "object")
      return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function xe(e) {
  var t = Se(e, "string");
  return R(t) == "symbol" ? t : t + "";
}
function _e(e, t, n) {
  return (t = xe(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var Me = be({
  prefixCls: "arco"
});
function te(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function ne(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? te(Object(n), !0).forEach(function(o) {
      _e(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : te(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function Oe(e, t) {
  var n = ve(Me), o = n.prefixCls, a = o === void 0 ? "arco" : o, d = e.spin, i = e.className, c = ne(ne({
    "aria-hidden": !0,
    focusable: !1,
    ref: t
  }, e), {}, {
    className: "".concat(i ? i + " " : "").concat(a, "-icon ").concat(a, "-icon-apps")
  });
  return d && (c.className = "".concat(c.className, " ").concat(a, "-icon-loading")), delete c.spin, delete c.isIcon, /* @__PURE__ */ I.createElement("svg", $({
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "4",
    viewBox: "0 0 48 48"
  }, c), /* @__PURE__ */ I.createElement("path", {
    strokeLinejoin: "round",
    d: "M7 7H20V20H7z"
  }), /* @__PURE__ */ I.createElement("path", {
    strokeLinejoin: "round",
    d: "M28 7H41V20H28z"
  }), /* @__PURE__ */ I.createElement("path", {
    strokeLinejoin: "round",
    d: "M7 28H20V41H7z"
  }), /* @__PURE__ */ I.createElement("path", {
    strokeLinejoin: "round",
    d: "M28 28H41V41H28z"
  }));
}
var q = /* @__PURE__ */ I.forwardRef(Oe);
q.defaultProps = {
  isIcon: !0
};
q.displayName = "IconApps";
const ze = q, Ce = (e) => e.defaultPosition ? {
  x: e.defaultPosition.x,
  y: e.defaultPosition.y,
  docked: null
} : {
  x: window.innerWidth - e.mainButtonSize - 32,
  y: window.innerHeight - e.mainButtonSize - 32,
  docked: null
}, De = (e) => {
  try {
    const t = localStorage.getItem(e.storageKey);
    if (t) {
      const n = JSON.parse(t);
      return U(n, e);
    }
  } catch (t) {
    console.warn("Failed to load floating nav position:", t);
  }
  return Ce(e);
}, T = (e, t) => {
  try {
    localStorage.setItem(t, JSON.stringify(e));
  } catch (n) {
    console.warn("Failed to save floating nav position:", n);
  }
}, U = (e, t) => {
  const n = window.innerWidth - t.mainButtonSize, o = window.innerHeight - t.mainButtonSize;
  return {
    ...e,
    x: Math.max(0, Math.min(e.x, n)),
    y: Math.max(0, Math.min(e.y, o))
  };
}, oe = (e, t) => {
  const n = window.innerWidth;
  return e < t.dockThreshold ? "left" : e > n - t.mainButtonSize - t.dockThreshold ? "right" : null;
}, Ee = (e, t) => {
  const { onDragStart: n } = t || {}, [o, a] = V(
    () => De(e)
  ), [d, i] = V(!1), c = z({
    isDragging: !1,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
    hasMoved: !1
  }), P = Y(
    (l) => {
      if (!e.enabled)
        return;
      const r = l.currentTarget.getBoundingClientRect();
      c.current = {
        isDragging: !0,
        startX: l.clientX,
        startY: l.clientY,
        offsetX: l.clientX - r.left,
        offsetY: l.clientY - r.top,
        hasMoved: !1
      };
    },
    [e.enabled]
  );
  W(() => {
    if (!e.enabled)
      return;
    const l = (s) => {
      const f = c.current;
      if (!f.isDragging)
        return;
      const b = Math.abs(s.clientX - f.startX), S = Math.abs(s.clientY - f.startY);
      if (!f.hasMoved && (b > e.dragThreshold || S > e.dragThreshold) && (f.hasMoved = !0, i(!0), n == null || n()), f.hasMoved) {
        const v = s.clientX - f.offsetX, x = s.clientY - f.offsetY, k = U({ x: v, y: x, docked: null }, e);
        a(k);
      }
    }, r = () => {
      const s = c.current;
      if (!s.isDragging)
        return;
      const f = s.hasMoved;
      if (s.isDragging = !1, s.hasMoved = !1, f) {
        const b = oe(o.x, e), S = { ...o, docked: b };
        a(S), T(S, e.storageKey);
      }
      i(!1);
    };
    return document.addEventListener("pointermove", l), document.addEventListener("pointerup", r), () => {
      document.removeEventListener("pointermove", l), document.removeEventListener("pointerup", r);
    };
  }, [o, n, e]), W(() => {
    const l = () => {
      a((r) => {
        const s = U(r, e), f = r.docked ? oe(s.x, e) : null, b = { ...s, docked: f };
        return b.x !== r.x || b.y !== r.y || b.docked !== r.docked ? (T(b, e.storageKey), b) : r;
      });
    };
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [e]);
  const m = Y(() => {
    if (!o.docked)
      return;
    const r = {
      x: o.docked === "left" ? e.dockOffset : window.innerWidth - e.mainButtonSize - e.dockOffset,
      y: o.y,
      docked: null
    };
    a(r), T(r, e.storageKey);
  }, [o, e]), p = Y(() => {
    const l = window.innerWidth, r = o.x < l / 2, s = {
      x: o.x,
      y: o.y,
      docked: r ? "left" : "right"
    };
    a(s), T(s, e.storageKey);
  }, [o, e.storageKey]), h = {
    left: o.docked === "left" ? -e.mainButtonSize / 2 : o.x,
    top: o.y,
    ...o.docked === "right" && {
      left: window.innerWidth - e.mainButtonSize / 2
    }
  };
  return {
    position: o,
    isDragging: d,
    containerStyle: h,
    handlers: {
      onPointerDown: P
    },
    undock: m,
    reDock: p
  };
}, Ie = "_container_1sfsz_1", je = "_dragging_1sfsz_7", Be = "_docked_1sfsz_11", Re = "_mainButton_1sfsz_14", Ae = "_mainButtonActive_1sfsz_36", Le = "_mainIcon_1sfsz_39", Xe = "_satellite_1sfsz_42", Te = "_satelliteExpanded_1sfsz_61", Ye = "_logoPlaceholder_1sfsz_64", _ = {
  container: Ie,
  dragging: je,
  docked: Be,
  mainButton: Re,
  mainButtonActive: Ae,
  mainIcon: Le,
  satellite: Xe,
  satelliteExpanded: Te,
  logoPlaceholder: Ye
}, He = () => typeof navigator > "u" ? !1 : /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent), Ve = (e) => {
  const {
    items: t,
    storageKey: n = "floating_nav_position",
    defaultPosition: o,
    draggable: a = !0,
    orbitRadius: d = 80,
    mainButtonSize: i = 64,
    icon: c,
    satelliteSpread: P = 60,
    dockThreshold: m = 40,
    dockOffset: p = 20,
    dragThreshold: h = 5,
    tooltipContent: l = "快捷切换应用",
    buttonClassName: r,
    buttonStyle: s,
    className: f,
    style: b,
    onItemClick: S
  } = e, [v, x] = V(!1), k = z(null), C = z(!1), j = z(!1), { position: M, isDragging: A, containerStyle: F, handlers: u, undock: y, reDock: w } = Ee(
    {
      enabled: a,
      storageKey: n,
      mainButtonSize: i,
      dockThreshold: m,
      dockOffset: p,
      dragThreshold: h,
      defaultPosition: o
    },
    {
      onDragStart: () => {
        x(!1), C.current = !0;
      }
    }
  );
  W(() => {
    if (!v)
      return;
    const g = (E) => {
      k.current && !k.current.contains(E.target) && (x(!1), j.current && (w(), j.current = !1));
    }, D = setTimeout(() => {
      document.addEventListener("click", g);
    }, 0);
    return () => {
      clearTimeout(D), document.removeEventListener("click", g);
    };
  }, [v, w]);
  const K = () => {
    if (C.current) {
      C.current = !1;
      return;
    }
    M.docked ? (y(), j.current = !0, x(!0)) : x((g) => !g);
  }, L = (g) => {
    S ? S(g) : window.open(g.url, "_blank");
  }, se = H(() => {
    const g = M.x + i / 2, D = M.y + i / 2, E = window.innerWidth / 2, X = window.innerHeight / 2, le = Math.atan2(
      X - D,
      E - g
    );
    return t.map((Fe, ce) => {
      const ue = t.length, J = P * Math.PI / 180, N = le - J / 2 + J / (ue - 1) * ce, de = d * Math.cos(N), fe = d * Math.sin(N);
      return { x: de, y: fe };
    });
  }, [M.x, M.y, t.length, P, d, i]), ae = [
    _.container,
    A && _.dragging,
    M.docked && _.docked,
    f
  ].filter(Boolean).join(" "), ie = [
    _.mainButton,
    v && _.mainButtonActive,
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ pe(
    "div",
    {
      className: ae,
      ref: k,
      style: { ...F, ...b },
      children: [
        t.map((g, D) => {
          const E = se[D], X = g.size || 52;
          return /* @__PURE__ */ O(
            "div",
            {
              className: `${_.satellite} ${v ? _.satelliteExpanded : ""}`,
              style: {
                width: X,
                height: X,
                backgroundImage: g.logo ? `url(${g.logo})` : void 0,
                backgroundSize: "104% 104%",
                backgroundPosition: "center",
                transform: v ? `translate(calc(-50% + ${E.x}px), calc(-50% + ${E.y}px))` : "translate(-50%, -50%)",
                transitionDelay: v ? `${D * 50}ms` : "0ms",
                opacity: v ? 1 : 0
              },
              onClick: () => L(g),
              children: !g.logo && /* @__PURE__ */ O("span", { className: _.logoPlaceholder, children: g.name[0] })
            },
            g.key
          );
        }),
        /* @__PURE__ */ O(ge, { content: l, position: "top", disabled: A, children: /* @__PURE__ */ O(
          "div",
          {
            className: ie,
            style: { width: i, height: i, ...s },
            onPointerDown: a ? u.onPointerDown : void 0,
            onClick: (g) => {
              g.stopPropagation(), K();
            },
            children: c || /* @__PURE__ */ O(ze, { className: _.mainIcon })
          }
        ) })
      ]
    }
  );
}, Ge = (e) => {
  const { hideOnMobile: t = !0 } = e;
  return t && He() ? null : /* @__PURE__ */ O(Ve, { ...e });
};
export {
  Ge as MFloatingNav,
  Ne as MRemoteSelect,
  ke as MSelect
};
