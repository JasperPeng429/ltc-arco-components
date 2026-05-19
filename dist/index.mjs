import { jsx as R } from "react/jsx-runtime";
import { Select as S } from "@arco-design/web-react";
import { useMemoizedFn as y } from "ahooks";
import { isNil as z, isArray as A, debounce as T } from "lodash";
import { memo as D, useMemo as x, useCallback as _ } from "react";
const E = { value: "value", label: "label" }, $ = ({
  options: a = [],
  fieldNames: t,
  value: e,
  onChange: s,
  ...b
}) => {
  const c = (t == null ? void 0 : t.value) ?? E.value, r = (t == null ? void 0 : t.label) ?? E.label, f = x(() => t ? a.map((l) => ({
    value: l[c],
    label: l[r],
    extra: l
  })) : a, [a, c, r, t]), F = x(() => z(e) || !t ? e : b.labelInValue ? A(e) ? e.map((l) => ({
    value: l[c],
    label: l[r]
  })) : { value: e[c], label: e[r] } : e, [e, t, c, r, b.labelInValue, b.mode]), V = y((l, u) => {
    if (!s)
      return;
    if (!t) {
      s(l);
      return;
    }
    const v = b.mode === "multiple" || b.mode === "tags", w = A(u) && u.every((I) => z(I));
    if (b.labelInValue)
      if (w) {
        const I = v ? l.map((O) => ({
          [c]: O.value,
          [r]: O.label
        })) : { [c]: l.value, [r]: l.label };
        s(I);
      } else {
        const I = v ? u == null ? void 0 : u.map((O) => ({
          [c]: O.value,
          [r]: O.label
        })) : { [c]: u == null ? void 0 : u.value, [r]: u == null ? void 0 : u.label };
        s(I);
      }
    else
      s(l);
  });
  return /* @__PURE__ */ R(
    S,
    {
      options: f,
      ...b,
      value: F,
      onChange: V
    }
  );
}, h = D($), j = ({
  options: a = [],
  loading: t = !1,
  onSearch: e,
  onLoadMore: s,
  hasMore: b = !1,
  debounceWait: c = 500,
  renderLabel: r,
  remoteSearch: f = !0,
  fieldNames: F,
  onPopupScroll: V,
  ...l
}) => {
  const u = _(
    T((n) => {
      e == null || e(n);
    }, c),
    [e, c]
  ), v = y((n) => {
    if (!b || t)
      return;
    const { scrollTop: M, scrollHeight: i, clientHeight: H } = n;
    i - M - H < 50 && (s == null || s()), V == null || V(n);
  }), w = x(() => {
    if (!r)
      return a;
    const n = (F == null ? void 0 : F.label) ?? "label";
    return a.map((M) => ({
      ...M,
      [n]: r(M)
    }));
  }, [a, r, F]), I = (n, M) => {
    var i;
    return (i = M.props.children) == null ? void 0 : i.toLowerCase().includes(n.toLowerCase());
  }, O = f ? !1 : l.filterOption ?? I;
  return /* @__PURE__ */ R(
    h,
    {
      loading: t,
      showSearch: {
        retainInputValue: !1,
        retainInputValueWhileSelect: !f
      },
      ...l,
      fieldNames: F,
      options: w,
      onSearch: f ? u : void 0,
      onPopupScroll: s ? v : V,
      filterOption: O
    }
  );
}, q = D(j);
export {
  q as MRemoteSelect,
  h as MSelect
};
