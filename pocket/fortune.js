"use strict";
var F = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // worker/src/fortune.ts
  var fortune_exports = {};
  __export(fortune_exports, {
    GLYPHS: () => GLYPHS,
    SIGNS: () => SIGNS,
    STEMS: () => STEMS,
    TAROT: () => TAROT,
    computeReading: () => computeReading,
    dayStem: () => dayStem,
    jstToday: () => jstToday,
    parseBirth: () => parseBirth,
    readingMaterial: () => readingMaterial,
    stemRelation: () => stemRelation,
    sunLonAt: () => sunLonAt,
    sunSign: () => sunSign
  });
  var STEMS = [
    { k: "\u7532", img: "\u5927\u304D\u306A\u6728", t: "\u307E\u3063\u3059\u3050\u4F38\u3073\u308B\u82AF\u306E\u5F37\u3055", el: "\u6728" },
    { k: "\u4E59", img: "\u8349\u82B1", t: "\u3057\u306A\u3084\u304B\u306B\u5468\u308A\u3068\u7D50\u3073\u3064\u304F\u529B", el: "\u6728" },
    { k: "\u4E19", img: "\u592A\u967D", t: "\u305D\u3053\u306B\u3044\u308B\u3060\u3051\u3067\u5834\u3092\u660E\u308B\u304F\u3059\u308B\u529B", el: "\u706B" },
    { k: "\u4E01", img: "\u706F\u706B", t: "\u8FD1\u304F\u306E\u4EBA\u3092\u9759\u304B\u306B\u6E29\u3081\u308B\u529B", el: "\u706B" },
    { k: "\u620A", img: "\u5C71", t: "\u52D5\u3058\u305A\u306B\u4EBA\u3092\u53D7\u3051\u6B62\u3081\u308B\u5668", el: "\u571F" },
    { k: "\u5DF1", img: "\u7530\u7551", t: "\u4EBA\u3092\u80B2\u3066\u3001\u5B9F\u3089\u305B\u308B\u9762\u5012\u898B\u306E\u3088\u3055", el: "\u571F" },
    { k: "\u5E9A", img: "\u92FC", t: "\u8FF7\u3044\u3092\u65AD\u3061\u5207\u308B\u6C7A\u65AD\u306E\u5F37\u3055", el: "\u91D1" },
    { k: "\u8F9B", img: "\u5B9D\u77F3", t: "\u78E8\u304F\u307B\u3069\u5149\u308B\u7E4A\u7D30\u306A\u611F\u6027", el: "\u91D1" },
    { k: "\u58EC", img: "\u5927\u6D77", t: "\u4F55\u3067\u3082\u53D7\u3051\u5165\u308C\u308B\u61D0\u306E\u6DF1\u3055", el: "\u6C34" },
    { k: "\u7678", img: "\u96E8\u9732", t: "\u4EBA\u306E\u5FC3\u306B\u3057\u307F\u3053\u3080\u7D30\u3084\u304B\u3055", el: "\u6C34" }
  ];
  var SIGNS = ["\u7261\u7F8A", "\u7261\u725B", "\u53CC\u5B50", "\u87F9", "\u7345\u5B50", "\u4E59\u5973", "\u5929\u79E4", "\u880D", "\u5C04\u624B", "\u5C71\u7F8A", "\u6C34\u74F6", "\u9B5A"];
  var GLYPHS = ["\u2648", "\u2649", "\u264A", "\u264B", "\u264C", "\u264D", "\u264E", "\u264F", "\u2650", "\u2651", "\u2652", "\u2653"];
  var SIGN_ELEMENT = ["\u706B", "\u5730", "\u98A8", "\u6C34", "\u706B", "\u5730", "\u98A8", "\u6C34", "\u706B", "\u5730", "\u98A8", "\u6C34"];
  var TAROT = [
    { n: "\u611A\u8005", w: "\u306F\u3058\u307E\u308A\u30FB\u8EAB\u8EFD\u3055" },
    { n: "\u9B54\u8853\u5E2B", w: "\u624B\u5143\u306B\u3042\u308B\u3082\u306E\u3067\u59CB\u3081\u308B" },
    { n: "\u5973\u6559\u7687", w: "\u9759\u304B\u306B\u611F\u3058\u53D6\u308B" },
    { n: "\u5973\u5E1D", w: "\u6E80\u3061\u308B\u30FB\u81EA\u5206\u3092\u5927\u4E8B\u306B\u3059\u308B" },
    { n: "\u7687\u5E1D", w: "\u571F\u53F0\u3092\u6574\u3048\u308B" },
    { n: "\u6559\u7687", w: "\u4FE1\u983C\u3067\u304D\u308B\u8A00\u8449" },
    { n: "\u604B\u4EBA", w: "\u9078\u3076\u30FB\u5FC3\u304C\u52D5\u304F" },
    { n: "\u6226\u8ECA", w: "\u9032\u3080\u529B" },
    { n: "\u529B", w: "\u3084\u3055\u3057\u3044\u5F37\u3055" },
    { n: "\u96A0\u8005", w: "\u3072\u3068\u308A\u3067\u898B\u3064\u3081\u308B\u6642\u9593" },
    { n: "\u904B\u547D\u306E\u8F2A", w: "\u6D41\u308C\u306E\u5909\u308F\u308A\u76EE" },
    { n: "\u6B63\u7FA9", w: "\u91E3\u308A\u5408\u3044\u3092\u53D6\u308B" },
    { n: "\u540A\u308B\u3055\u308C\u305F\u7537", w: "\u898B\u65B9\u3092\u5909\u3048\u308B" },
    { n: "\u6B7B\u795E", w: "\u533A\u5207\u308A\u30FB\u7D42\u308F\u308A\u3068\u59CB\u307E\u308A" },
    { n: "\u7BC0\u5236", w: "\u307B\u3069\u3088\u304F\u6DF7\u305C\u308B" },
    { n: "\u60AA\u9B54", w: "\u624B\u653E\u305B\u306A\u3044\u6C17\u6301\u3061" },
    { n: "\u5854", w: "\u601D\u3044\u8FBC\u307F\u304C\u307B\u3069\u3051\u308B" },
    { n: "\u661F", w: "\u5C0F\u3055\u306A\u5E0C\u671B" },
    { n: "\u6708", w: "\u306F\u3063\u304D\u308A\u3057\u306A\u3044\u4E0D\u5B89" },
    { n: "\u592A\u967D", w: "\u7D20\u76F4\u306A\u660E\u308B\u3055" },
    { n: "\u5BE9\u5224", w: "\u547C\u3073\u304B\u3051\u306B\u6C17\u3065\u304F" },
    { n: "\u4E16\u754C", w: "\u3072\u3068\u533A\u5207\u308A\u306E\u9054\u6210" }
  ];
  var JST_OFFSET_MIN = 9 * 60;
  function sunLonAt(utcMs) {
    const n = (utcMs - Date.UTC(2e3, 0, 1, 12)) / 864e5;
    const L = 280.46 + 0.9856474 * n;
    const g = (357.528 + 0.9856003 * n) * Math.PI / 180;
    return ((L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) % 360 + 360) % 360;
  }
  function jstToUtcMs(y, m, d, hh = 0, mm = 0) {
    return Date.UTC(y, m - 1, d, hh, mm) - JST_OFFSET_MIN * 6e4;
  }
  function dayStem(y, m, d) {
    const days = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2e3, 0, 1)) / 864e5);
    return STEMS[((54 + days) % 60 + 60) % 60 % 10];
  }
  function sunSign(y, m, d, time) {
    const signOf = (lon) => Math.floor(lon / 30);
    if (time) {
      const lon = sunLonAt(jstToUtcMs(y, m, d, time.hh, time.mm));
      const i = signOf(lon);
      return { sign: SIGNS[i] + "\u5EA7", glyph: GLYPHS[i], candidates: [], boundary: false, lon, element: SIGN_ELEMENT[i] };
    }
    const a = sunLonAt(jstToUtcMs(y, m, d, 0, 0));
    const b = sunLonAt(jstToUtcMs(y, m, d, 24, 0));
    const ia = signOf(a);
    const ib = signOf(b);
    const noon = sunLonAt(jstToUtcMs(y, m, d, 12, 0));
    if (ia !== ib) {
      return {
        sign: null,
        glyph: null,
        candidates: [SIGNS[ia] + "\u5EA7", SIGNS[ib] + "\u5EA7"],
        boundary: true,
        lon: noon,
        element: null
      };
    }
    return { sign: SIGNS[ia] + "\u5EA7", glyph: GLYPHS[ia], candidates: [], boundary: false, lon: noon, element: SIGN_ELEMENT[ia] };
  }
  var GEN = { \u6728: "\u706B", \u706B: "\u571F", \u571F: "\u91D1", \u91D1: "\u6C34", \u6C34: "\u6728" };
  var CTRL = { \u6728: "\u571F", \u571F: "\u6C34", \u6C34: "\u706B", \u706B: "\u91D1", \u91D1: "\u6728" };
  function stemRelation(me, today) {
    if (me === today) return "\u540C\u3058\u8CEA\u306E\u65E5\uFF08\u81EA\u5206\u3089\u3057\u3055\u304C\u51FA\u3084\u3059\u3044\u65E5\uFF09";
    if (GEN[today] === me) return "\u4ECA\u65E5\u304C\u672C\u4EBA\u3092\u751F\u304B\u3059\u65E5\uFF08\u652F\u3048\u3092\u53D7\u3051\u53D6\u308A\u3084\u3059\u3044\u65E5\uFF09";
    if (GEN[me] === today) return "\u672C\u4EBA\u304C\u4ECA\u65E5\u3092\u751F\u304B\u3059\u65E5\uFF08\u8868\u306B\u51FA\u3059\u30FB\u4EBA\u306B\u6E21\u3059\u65E5\uFF09";
    if (CTRL[me] === today) return "\u672C\u4EBA\u304C\u4ECA\u65E5\u306B\u50CD\u304D\u304B\u3051\u308B\u65E5\uFF08\u624B\u3092\u52D5\u304B\u3059\u3068\u5F62\u306B\u306A\u308A\u3084\u3059\u3044\u65E5\uFF09";
    return "\u4ECA\u65E5\u304C\u672C\u4EBA\u306B\u50CD\u304D\u304B\u3051\u308B\u65E5\uFF08\u5C11\u3057\u6C17\u3092\u5F35\u308A\u3084\u3059\u3044\u65E5\u3002\u4F11\u3080\u306E\u3082\u9078\u3093\u3067\u3044\u3044\uFF09";
  }
  function signRelation(me, today) {
    if (!me) return "\uFF08\u672C\u4EBA\u306E\u661F\u5EA7\u304C\u5883\u76EE\u306A\u306E\u3067\u3001\u6BD4\u3079\u306A\u3044\uFF09";
    if (me === today) return "\u540C\u3058\u8981\u7D20\uFF08\u306A\u3058\u307F\u3084\u3059\u3044\u65E5\uFF09";
    const pair = /* @__PURE__ */ new Set([me, today]);
    if (pair.has("\u706B") && pair.has("\u98A8") || pair.has("\u5730") && pair.has("\u6C34")) return "\u88DC\u3044\u5408\u3046\u8981\u7D20\uFF08\u6D41\u308C\u306B\u4E57\u308A\u3084\u3059\u3044\u65E5\uFF09";
    return "\u9055\u3046\u8981\u7D20\uFF08\u65B0\u3057\u3044\u898B\u65B9\u304C\u5165\u308A\u3084\u3059\u3044\u65E5\uFF09";
  }
  function seeded(seed, n) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % n;
  }
  function parseBirth(input, today = /* @__PURE__ */ new Date()) {
    if (typeof input.birth !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(input.birth)) return null;
    const [y, m, d] = input.birth.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
    if (y < 1920 || dt.getTime() > today.getTime()) return null;
    let time;
    if (input.time != null && input.time !== "") {
      if (typeof input.time !== "string" || !/^\d{2}:\d{2}$/.test(input.time)) return null;
      const [hh, mm] = input.time.split(":").map(Number);
      if (hh > 23 || mm > 59) return null;
      time = { hh, mm };
    }
    return { y, m, d, time };
  }
  function jstToday(now = /* @__PURE__ */ new Date()) {
    const j = new Date(now.getTime() + JST_OFFSET_MIN * 6e4);
    const y = j.getUTCFullYear();
    const m = j.getUTCMonth() + 1;
    const d = j.getUTCDate();
    return { y, m, d, key: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}` };
  }
  function computeReading(input, now = /* @__PURE__ */ new Date()) {
    const p = parseBirth(input, now);
    if (!p) return null;
    const sun = sunSign(p.y, p.m, p.d, p.time);
    const stem = dayStem(p.y, p.m, p.d);
    const t = jstToday(now);
    const tStem = dayStem(t.y, t.m, t.d);
    const tSun = sunSign(t.y, t.m, t.d, { hh: 12, mm: 0 });
    const tElement = tSun.element ?? "\u706B";
    const card = TAROT[seeded(`${t.key}|${input.birth}`, TAROT.length)];
    return {
      birth: input.birth,
      time: p.time ? input.time : null,
      sun,
      stem: { k: stem.k, img: stem.img, t: stem.t, el: stem.el },
      today: {
        date: t.key,
        stem: { k: tStem.k, img: tStem.img, el: tStem.el },
        stemRelation: stemRelation(stem.el, tStem.el),
        sunSign: tSun.sign ?? "",
        signRelation: signRelation(sun.element, tElement),
        card: { n: card.n, w: card.w }
      }
    };
  }
  function readingMaterial(r) {
    const sign = r.sun.boundary ? `${r.sun.candidates.join("\u304B")}\uFF08\u5883\u76EE\u306E\u65E5\u3067\u751F\u307E\u308C\u305F\u6642\u523B\u304C\u5206\u304B\u3089\u306A\u3044\u305F\u3081\u3001\u3069\u3061\u3089\u304B\u306F\u6C7A\u3081\u306A\u3044\uFF09` : `${r.sun.sign}`;
    return [
      `\u751F\u5E74\u6708\u65E5\uFF1A${r.birth}${r.time ? ` ${r.time}\u751F\u307E\u308C` : "\uFF08\u6642\u523B\u306F\u672A\u5165\u529B\uFF09"}`,
      `\u592A\u967D\u661F\u5EA7\uFF1A${sign}`,
      `\u65E5\u5E72\uFF08\u56DB\u67F1\u63A8\u547D\uFF09\uFF1A${r.stem.k}\uFF08${r.stem.img}\u30FB${r.stem.t}\uFF09`,
      `\u4ECA\u65E5\uFF08${r.today.date}\uFF09\u306E\u65E5\u5E72\uFF1A${r.today.stem.k}\uFF08${r.today.stem.img}\uFF09\u2192 \u672C\u4EBA\u3068\u306E\u95A2\u4FC2\uFF1A${r.today.stemRelation}`,
      `\u4ECA\u65E5\u306E\u592A\u967D\u661F\u5EA7\uFF1A${r.today.sunSign} \u2192 \u672C\u4EBA\u306E\u661F\u5EA7\u3068\u306E\u95A2\u4FC2\uFF1A${r.today.signRelation}`,
      `\u4ECA\u65E5\u306E\u4E00\u679A\uFF08\u30BF\u30ED\u30C3\u30C8\u30FB\u5927\u30A2\u30EB\u30AB\u30CA\uFF09\uFF1A${r.today.card.n}\uFF08${r.today.card.w}\uFF09`
    ].join("\n");
  }
  return __toCommonJS(fortune_exports);
})();
