import { h } from "../utils/h.js";
function renderNatureBackground({
  isNight = false,
  isRaining = false,
  flyers = []
}) {
  const stars = [
    { top: "8%", left: "12%", size: 3, delay: "0s" },
    { top: "15%", left: "22%", size: 2, delay: "0.4s" },
    { top: "6%", left: "34%", size: 3.5, delay: "0.8s" },
    { top: "18%", left: "42%", size: 2, delay: "1.2s" },
    { top: "10%", left: "50%", size: 4, delay: "0.2s" },
    { top: "7%", left: "62%", size: 2.5, delay: "0.6s" },
    { top: "16%", left: "70%", size: 3, delay: "1.4s" },
    { top: "9%", left: "80%", size: 2, delay: "0.9s" },
    { top: "22%", left: "88%", size: 3.5, delay: "0.3s" },
    { top: "13%", left: "94%", size: 2, delay: "1.1s" },
    { top: "25%", left: "8%", size: 2.5, delay: "0.5s" },
    { top: "28%", left: "26%", size: 3, delay: "1.0s" },
    { top: "32%", left: "38%", size: 2, delay: "0.7s" },
    { top: "24%", left: "56%", size: 3, delay: "1.3s" },
    { top: "30%", left: "68%", size: 2, delay: "0.1s" },
    { top: "27%", left: "82%", size: 3, delay: "1.5s" },
    { top: "35%", left: "18%", size: 2.5, delay: "0.8s" },
    { top: "38%", left: "48%", size: 2, delay: "0.4s" },
    { top: "36%", left: "78%", size: 2.5, delay: "1.2s" },
    { top: "40%", left: "92%", size: 3, delay: "0.6s" }
  ];
  const rainDrops = Array.from({ length: 42 }).map((_, i) => ({
    id: i,
    left: `${(i * 2.4 + i % 5 * 0.3) % 100}%`,
    delay: `${(i * 0.17 % 0.8).toFixed(2)}s`,
    duration: `${0.65 + i % 4 * 0.08}s`,
    height: 18 + i % 5 * 6,
    opacity: 0.55 + i % 3 * 0.15
  }));
  return /* @__PURE__ */ h(
    "div",
    {
      id: "nature-sky-container",
      className: "absolute inset-0 overflow-hidden select-none",
      title: "Double click the sky to see an airplane, helicopter, or birds fly by!"
    },
    /* @__PURE__ */ h(
      "div",
      {
        className: `absolute inset-0 transition-colors duration-1000 ${isNight ? "bg-gradient-to-b from-[#070B19] via-[#0F172A] to-[#1E293B]" : isRaining ? "bg-gradient-to-b from-[#475569] via-[#64748B] to-[#94A3B8]" : "bg-gradient-to-b from-[#60A5FA] via-[#93C5FD] to-[#BAE6FD]"}`
      }
    ),
    isNight && /* @__PURE__ */ h("div", { className: "absolute inset-0 pointer-events-none transition-opacity duration-1000 opacity-100" }, stars.map((s, idx) => /* @__PURE__ */ h(
      "div",
      {
        key: idx,
        className: "absolute rounded-full bg-white shadow-[0_0_6px_#FFFFFF] animate-pulse",
        style: {
          top: s.top,
          left: s.left,
          width: `${s.size}px`,
          height: `${s.size}px`,
          animationDelay: s.delay,
          animationDuration: "2.5s"
        }
      }
    )), [
      { top: "11%", left: "38%" },
      { top: "20%", left: "64%" },
      { top: "14%", left: "84%" },
      { top: "28%", left: "15%" }
    ].map((sp, i) => /* @__PURE__ */ h(
      "svg",
      {
        key: i,
        viewBox: "0 0 24 24",
        className: "absolute w-4 h-4 text-amber-200 fill-current animate-pulse opacity-90 drop-shadow-[0_0_8px_#FDE047]",
        style: { top: sp.top, left: sp.left, animationDelay: `${i * 0.6}s` }
      },
      /* @__PURE__ */ h("polygon", { points: "12,0 15,9 24,12 15,15 12,24 9,15 0,12 9,9" })
    ))),
    /* @__PURE__ */ h(
      "div",
      {
        id: "celestial-toggle-btn",
        title: isNight ? "Click to switch to Day (Sun)!" : "Click to switch to Night (Moon)!",
        className: "absolute top-20 sm:top-24 left-6 sm:left-12 w-20 sm:w-28 h-20 sm:h-28 z-10 cursor-pointer pointer-events-auto hover:scale-105 active:scale-95 transition-all duration-300 drop-shadow-xl"
      },
      !isNight ? (
        /* Cheerful Smiling Sun */
        /* @__PURE__ */ h("div", { className: "relative w-full h-full" }, /* @__PURE__ */ h("div", { className: "absolute inset-0 animate-[spin_24s_linear_infinite]" }, [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => /* @__PURE__ */ h(
          "div",
          {
            key: deg,
            className: "absolute top-1/2 left-1/2 w-2.5 sm:w-3.5 h-7 sm:h-9 bg-[#FDE047] rounded-full -translate-x-1/2 -translate-y-1/2 origin-center",
            style: {
              transform: `rotate(${deg}deg) translateY(-32px)`
            }
          }
        ))), /* @__PURE__ */ h("div", { className: "absolute inset-2 sm:inset-3 rounded-full bg-gradient-to-tr from-[#F59E0B] to-[#FDE047] shadow-lg flex items-center justify-center" }, /* @__PURE__ */ h("svg", { viewBox: "0 0 40 40", className: "w-3/4 h-3/4" }, /* @__PURE__ */ h("circle", { cx: "14", cy: "16", r: "2.2", fill: "#78350F" }), /* @__PURE__ */ h("circle", { cx: "14.6", cy: "15.4", r: "0.8", fill: "#FFFFFF" }), /* @__PURE__ */ h("circle", { cx: "26", cy: "16", r: "2.2", fill: "#78350F" }), /* @__PURE__ */ h("circle", { cx: "26.6", cy: "15.4", r: "0.8", fill: "#FFFFFF" }), /* @__PURE__ */ h("ellipse", { cx: "11", cy: "20", rx: "2", ry: "1.2", fill: "#F43F5E", opacity: "0.6" }), /* @__PURE__ */ h("ellipse", { cx: "29", cy: "20", rx: "2", ry: "1.2", fill: "#F43F5E", opacity: "0.6" }), /* @__PURE__ */ h("path", { d: "M 15 22 Q 20 27 25 22", stroke: "#78350F", strokeWidth: "2", strokeLinecap: "round", fill: "none" }))))
      ) : (
        /* Cheerful Glowing Moon */
        /* @__PURE__ */ h("div", { className: "relative w-full h-full flex items-center justify-center" }, /* @__PURE__ */ h("div", { className: "absolute inset-0 rounded-full bg-amber-200/20 blur-md animate-pulse" }), /* @__PURE__ */ h("div", { className: "relative w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-gradient-to-tr from-[#FEF08A] via-[#FDE047] to-[#FFFBEB] shadow-[0_0_24px_rgba(254,240,138,0.5)] border-2 border-amber-300 flex items-center justify-center" }, /* @__PURE__ */ h("circle", { cx: "12", cy: "12", r: "3", fill: "#FACC15", opacity: "0.35" }), /* @__PURE__ */ h("circle", { cx: "18", cy: "8", r: "1.8", fill: "#FACC15", opacity: "0.35" }), /* @__PURE__ */ h("circle", { cx: "8", cy: "22", r: "2.2", fill: "#FACC15", opacity: "0.35" }), /* @__PURE__ */ h("svg", { viewBox: "0 0 40 40", className: "w-3/4 h-3/4" }, /* @__PURE__ */ h("path", { d: "M 11 16 Q 14 13 17 16", stroke: "#854D0E", strokeWidth: "2", strokeLinecap: "round", fill: "none" }), /* @__PURE__ */ h("path", { d: "M 23 16 Q 26 13 29 16", stroke: "#854D0E", strokeWidth: "2", strokeLinecap: "round", fill: "none" }), /* @__PURE__ */ h("ellipse", { cx: "12", cy: "20", rx: "2.5", ry: "1.5", fill: "#FB7185", opacity: "0.6" }), /* @__PURE__ */ h("ellipse", { cx: "28", cy: "20", rx: "2.5", ry: "1.5", fill: "#FB7185", opacity: "0.6" }), /* @__PURE__ */ h("path", { d: "M 16 22 Q 20 26 24 22", stroke: "#854D0E", strokeWidth: "2", strokeLinecap: "round", fill: "none" }))))
      )
    ),
    /* @__PURE__ */ h(
      "div",
      {
        id: "rain-toggle-btn",
        title: isRaining ? "Click cloud to stop rain!" : "Click cloud to make it rain!",
        className: "absolute top-24 sm:top-28 left-[28%] sm:left-[32%] z-10 cursor-pointer pointer-events-auto hover:scale-105 active:scale-95 transition-transform duration-200"
      },
      /* @__PURE__ */ h(
        "svg",
        {
          width: "124",
          height: "50",
          viewBox: "0 0 120 48",
          className: `transition-colors duration-500 drop-shadow-md ${isRaining ? "fill-[#64748B] text-[#475569]" : isNight ? "fill-[#475569] text-[#334155]" : "fill-white text-slate-100"}`
        },
        /* @__PURE__ */ h("circle", { cx: "30", cy: "28", r: "18" }),
        /* @__PURE__ */ h("circle", { cx: "56", cy: "20", r: "20" }),
        /* @__PURE__ */ h("circle", { cx: "82", cy: "24", r: "16" }),
        /* @__PURE__ */ h("rect", { x: "24", y: "24", width: "70", height: "20", rx: "8" }),
        isRaining && /* @__PURE__ */ h("path", { d: "M 24 38 Q 60 44 94 38 Z", fill: "#334155", opacity: "0.4" })
      )
    ),
    /* @__PURE__ */ h(
      "div",
      {
        id: "rain-toggle-btn-2",
        title: isRaining ? "Click cloud to stop rain!" : "Click cloud to make it rain!",
        className: "absolute top-28 sm:top-32 right-[20%] z-10 cursor-pointer pointer-events-auto hover:scale-105 active:scale-95 transition-transform duration-200"
      },
      /* @__PURE__ */ h(
        "svg",
        {
          width: "90",
          height: "38",
          viewBox: "0 0 100 42",
          className: `transition-colors duration-500 drop-shadow-md ${isRaining ? "fill-[#64748B] text-[#475569]" : isNight ? "fill-[#475569] text-[#334155]" : "fill-white text-slate-100"}`
        },
        /* @__PURE__ */ h("circle", { cx: "25", cy: "24", r: "15" }),
        /* @__PURE__ */ h("circle", { cx: "48", cy: "18", r: "17" }),
        /* @__PURE__ */ h("circle", { cx: "70", cy: "21", r: "14" }),
        /* @__PURE__ */ h("rect", { x: "20", y: "21", width: "60", height: "17", rx: "6" }),
        isRaining && /* @__PURE__ */ h("path", { d: "M 20 34 Q 50 40 80 34 Z", fill: "#334155", opacity: "0.4" })
      )
    ),
    isRaining && /* @__PURE__ */ h("div", { className: "absolute inset-0 pointer-events-none z-20 overflow-hidden" }, rainDrops.map((drop) => /* @__PURE__ */ h(
      "div",
      {
        key: drop.id,
        className: "absolute w-[2px] bg-gradient-to-b from-transparent via-[#60A5FA] to-[#38BDF8] rounded-full animate-rain-fall",
        style: {
          left: drop.left,
          height: `${drop.height}px`,
          animationDelay: drop.delay,
          animationDuration: drop.duration,
          opacity: drop.opacity
        }
      }
    ))),
    /* @__PURE__ */ h("div", { className: "absolute inset-0 pointer-events-none z-25 overflow-hidden" }, flyers.map((flyer) => /* @__PURE__ */ h(
      "div",
      {
        key: flyer.id,
        className: "absolute left-0 animate-sky-fly will-change-transform",
        style: {
          top: `${flyer.topPercent}%`
        }
      },
      flyer.type === "airplane" && /* @__PURE__ */ h("div", { className: "relative flex items-center" }, /* @__PURE__ */ h("svg", { width: "130", height: "60", viewBox: "0 0 130 60", className: "drop-shadow-lg" }, /* @__PURE__ */ h("circle", { cx: "6", cy: "30", r: "4.5", fill: "#FFFFFF", opacity: "0.75" }), /* @__PURE__ */ h("circle", { cx: "16", cy: "30", r: "6", fill: "#FFFFFF", opacity: "0.85" }), /* @__PURE__ */ h("circle", { cx: "26", cy: "30", r: "5", fill: "#FFFFFF", opacity: "0.9" }), /* @__PURE__ */ h("polygon", { points: "32,30 20,12 36,12 44,30", fill: "#EF4444", stroke: "#B91C1C", strokeWidth: "1.5" }), /* @__PURE__ */ h("polygon", { points: "26,14 34,14 30,22", fill: "#FFFFFF" }), /* @__PURE__ */ h(
        "path",
        {
          d: "M 32 30 Q 32 20 60 20 L 105 20 Q 120 20 120 30 Q 120 40 105 40 L 40 40 Q 32 40 32 30 Z",
          fill: "#EF4444",
          stroke: "#B91C1C",
          strokeWidth: "2"
        }
      ), /* @__PURE__ */ h("path", { d: "M 40 34 L 114 34 L 110 38 L 40 38 Z", fill: "#FFFFFF" }), /* @__PURE__ */ h("polygon", { points: "68,30 52,48 76,48 88,30", fill: "#E2E8F0", stroke: "#94A3B8", strokeWidth: "1.5" }), /* @__PURE__ */ h("path", { d: "M 88 22 L 102 22 Q 106 22 108 26 L 88 26 Z", fill: "#38BDF8", stroke: "#0284C7", strokeWidth: "1" }), /* @__PURE__ */ h("circle", { cx: "56", cy: "27", r: "3", fill: "#BAE6FD", stroke: "#0284C7", strokeWidth: "0.8" }), /* @__PURE__ */ h("circle", { cx: "68", cy: "27", r: "3", fill: "#BAE6FD", stroke: "#0284C7", strokeWidth: "0.8" }), /* @__PURE__ */ h("circle", { cx: "80", cy: "27", r: "3", fill: "#BAE6FD", stroke: "#0284C7", strokeWidth: "0.8" }), /* @__PURE__ */ h("ellipse", { cx: "120", cy: "30", rx: "4", ry: "6", fill: "#F59E0B", stroke: "#B45309", strokeWidth: "1" }), /* @__PURE__ */ h("g", { className: "animate-[spin_0.15s_linear_infinite] origin-[122px_30px]" }, /* @__PURE__ */ h("ellipse", { cx: "122", cy: "18", rx: "2", ry: "12", fill: "#E2E8F0", opacity: "0.85" }), /* @__PURE__ */ h("ellipse", { cx: "122", cy: "42", rx: "2", ry: "12", fill: "#E2E8F0", opacity: "0.85" })))),
      flyer.type === "helicopter" && /* @__PURE__ */ h("div", { className: "relative" }, /* @__PURE__ */ h("svg", { width: "120", height: "65", viewBox: "0 0 120 65", className: "drop-shadow-lg" }, /* @__PURE__ */ h("rect", { x: "18", y: "27", width: "46", height: "7", rx: "3.5", fill: "#F59E0B", stroke: "#B45309", strokeWidth: "1.5" }), /* @__PURE__ */ h("polygon", { points: "18,27 12,18 20,18 22,27", fill: "#F59E0B", stroke: "#B45309", strokeWidth: "1.5" }), /* @__PURE__ */ h("g", { className: "animate-[spin_0.12s_linear_infinite] origin-[14px_22px]" }, /* @__PURE__ */ h("line", { x1: "14", y1: "12", x2: "14", y2: "32", stroke: "#475569", strokeWidth: "2.5", strokeLinecap: "round" })), /* @__PURE__ */ h(
        "path",
        {
          d: "M 54 36 L 54 22 Q 54 14 72 14 L 92 14 Q 106 14 106 28 Q 106 42 90 42 L 62 42 Q 54 42 54 36 Z",
          fill: "#FBBF24",
          stroke: "#B45309",
          strokeWidth: "2"
        }
      ), /* @__PURE__ */ h("path", { d: "M 56 36 L 102 36 Q 100 42 90 42 L 62 42 Z", fill: "#0284C7" }), /* @__PURE__ */ h(
        "path",
        {
          d: "M 78 18 L 94 18 Q 102 18 102 28 L 78 28 Z",
          fill: "#BAE6FD",
          stroke: "#0284C7",
          strokeWidth: "1.5"
        }
      ), /* @__PURE__ */ h("circle", { cx: "86", cy: "24", r: "3.5", fill: "#1E293B" }), /* @__PURE__ */ h("rect", { x: "74", y: "8", width: "5", height: "7", fill: "#475569" }), /* @__PURE__ */ h("g", { className: "animate-[spin_0.12s_linear_infinite] origin-[76.5px_8px]" }, /* @__PURE__ */ h("ellipse", { cx: "76.5", cy: "8", rx: "46", ry: "2.5", fill: "#334155", opacity: "0.85" })), /* @__PURE__ */ h("line", { x1: "64", y1: "42", x2: "60", y2: "52", stroke: "#475569", strokeWidth: "2", strokeLinecap: "round" }), /* @__PURE__ */ h("line", { x1: "88", y1: "42", x2: "84", y2: "52", stroke: "#475569", strokeWidth: "2", strokeLinecap: "round" }), /* @__PURE__ */ h("line", { x1: "50", y1: "52", x2: "100", y2: "52", stroke: "#334155", strokeWidth: "3", strokeLinecap: "round" }))),
      flyer.type === "birds" && /* @__PURE__ */ h("div", { className: "relative w-44 h-24" }, [
        { x: 120, y: 18, scale: 1.1, delay: "0s" },
        { x: 80, y: 6, scale: 0.95, delay: "0.12s" },
        { x: 75, y: 34, scale: 0.95, delay: "0.08s" },
        { x: 30, y: 0, scale: 0.85, delay: "0.2s" },
        { x: 26, y: 44, scale: 0.85, delay: "0.15s" }
      ].map((bird, i) => /* @__PURE__ */ h(
        "div",
        {
          key: i,
          className: "absolute",
          style: {
            left: `${bird.x}px`,
            top: `${bird.y}px`,
            transform: `scale(${bird.scale})`
          }
        },
        /* @__PURE__ */ h("svg", { width: "34", height: "22", viewBox: "0 0 34 22", className: "drop-shadow" }, /* @__PURE__ */ h(
          "g",
          {
            className: "animate-wing-flap origin-[16px_10px]",
            style: { animationDelay: bird.delay }
          },
          /* @__PURE__ */ h(
            "path",
            {
              d: "M 6 12 Q 14 2 18 10 Q 22 2 30 12",
              stroke: isNight ? "#93C5FD" : "#1E40AF",
              strokeWidth: "3.5",
              strokeLinecap: "round",
              fill: "none"
            }
          )
        ), /* @__PURE__ */ h("ellipse", { cx: "18", cy: "11", rx: "4.5", ry: "2.5", fill: isNight ? "#BFDBFE" : "#2563EB" }), /* @__PURE__ */ h("polygon", { points: "22,10 26,11 22,12", fill: "#F59E0B" }))
      )))
    ))),
    /* @__PURE__ */ h(
      "svg",
      {
        className: "absolute bottom-36 sm:bottom-44 w-full h-44 sm:h-56 z-0 pointer-events-none transition-colors duration-1000",
        preserveAspectRatio: "none",
        viewBox: "0 0 1440 220"
      },
      /* @__PURE__ */ h(
        "path",
        {
          d: "M 0 220 L 0 110 L 160 50 L 340 130 L 520 40 L 720 140 L 910 30 L 1100 120 L 1280 60 L 1440 100 L 1440 220 Z",
          fill: isNight ? "#0F172A" : "#93C5FD",
          opacity: isNight ? 0.9 : 0.7
        }
      ),
      /* @__PURE__ */ h("polygon", { points: "160,50 130,76 190,76", fill: isNight ? "#334155" : "#EFF6FF", opacity: "0.9" }),
      /* @__PURE__ */ h("polygon", { points: "520,40 485,72 555,72", fill: isNight ? "#334155" : "#EFF6FF", opacity: "0.9" }),
      /* @__PURE__ */ h("polygon", { points: "910,30 870,68 950,68", fill: isNight ? "#334155" : "#EFF6FF", opacity: "0.9" }),
      /* @__PURE__ */ h("polygon", { points: "1280,60 1250,84 1310,84", fill: isNight ? "#334155" : "#EFF6FF", opacity: "0.9" })
    ),
    /* @__PURE__ */ h(
      "svg",
      {
        className: "absolute bottom-20 sm:bottom-28 w-full h-48 sm:h-64 z-1 pointer-events-none transition-colors duration-1000",
        preserveAspectRatio: "none",
        viewBox: "0 0 1440 260"
      },
      /* @__PURE__ */ h(
        "path",
        {
          d: "M 0 150 Q 240 60 520 120 Q 820 180 1120 90 Q 1320 30 1440 80 L 1440 260 L 0 260 Z",
          fill: isNight ? "#064E3B" : "#86EFAC"
        }
      ),
      /* @__PURE__ */ h(
        "path",
        {
          d: "M 0 190 Q 320 110 680 160 Q 1040 210 1440 130 L 1440 260 L 0 260 Z",
          fill: isNight ? "#065F46" : "#4ADE80",
          opacity: isNight ? 0.9 : 0.85
        }
      ),
      /* @__PURE__ */ h("g", { fill: isNight ? "#022C22" : "#15803D" }, /* @__PURE__ */ h("polygon", { points: "180,120 170,145 190,145" }), /* @__PURE__ */ h("polygon", { points: "180,132 166,160 194,160" }), /* @__PURE__ */ h("polygon", { points: "460,95 450,118 470,118" }), /* @__PURE__ */ h("polygon", { points: "460,108 446,132 474,132" }), /* @__PURE__ */ h("polygon", { points: "760,140 750,165 770,165" }), /* @__PURE__ */ h("polygon", { points: "760,152 746,180 774,180" }), /* @__PURE__ */ h("polygon", { points: "1020,110 1010,135 1030,135" }), /* @__PURE__ */ h("polygon", { points: "1020,122 1006,150 1034,150" })),
      /* @__PURE__ */ h("g", { fill: isNight ? "#047857" : "#16A34A" }, /* @__PURE__ */ h("circle", { cx: "280", cy: "100", r: "20" }), /* @__PURE__ */ h("circle", { cx: "620", cy: "130", r: "18" }), /* @__PURE__ */ h("circle", { cx: "880", cy: "155", r: "22" }), /* @__PURE__ */ h("circle", { cx: "1200", cy: "120", r: "18" }), /* @__PURE__ */ h("circle", { cx: "1320", cy: "105", r: "16" })),
      /* @__PURE__ */ h("circle", { cx: "275", cy: "96", r: "3", fill: "#EF4444" }),
      /* @__PURE__ */ h("circle", { cx: "288", cy: "104", r: "3", fill: "#EF4444" }),
      /* @__PURE__ */ h("circle", { cx: "875", cy: "150", r: "3.5", fill: "#EF4444" }),
      /* @__PURE__ */ h("circle", { cx: "890", cy: "158", r: "3.5", fill: "#EF4444" })
    ),
    /* @__PURE__ */ h(
      "svg",
      {
        className: "absolute bottom-0 w-full h-52 sm:h-64 z-2 pointer-events-none transition-colors duration-1000",
        preserveAspectRatio: "none",
        viewBox: "0 0 1440 240"
      },
      /* @__PURE__ */ h(
        "path",
        {
          d: "M 0 120 Q 360 150 720 110 Q 1080 70 1440 110 L 1440 240 L 0 240 Z",
          fill: isNight ? "#064E3B" : "#22C55E"
        }
      ),
      /* @__PURE__ */ h("g", { fill: isNight ? "#FDE047" : "#FBBF24" }, /* @__PURE__ */ h("circle", { cx: "90", cy: "170", r: "4" }), /* @__PURE__ */ h("circle", { cx: "220", cy: "185", r: "4" }), /* @__PURE__ */ h("circle", { cx: "410", cy: "175", r: "4" }), /* @__PURE__ */ h("circle", { cx: "620", cy: "190", r: "4" }), /* @__PURE__ */ h("circle", { cx: "850", cy: "180", r: "4" }), /* @__PURE__ */ h("circle", { cx: "1060", cy: "175", r: "4" }), /* @__PURE__ */ h("circle", { cx: "1280", cy: "185", r: "4" })),
      /* @__PURE__ */ h("g", { fill: "#FFFFFF" }, /* @__PURE__ */ h("circle", { cx: "90", cy: "165", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "95", cy: "170", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "85", cy: "170", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "90", cy: "175", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "410", cy: "170", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "415", cy: "175", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "405", cy: "175", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "410", cy: "180", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "1060", cy: "170", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "1065", cy: "175", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "1055", cy: "175", r: "2.5" }), /* @__PURE__ */ h("circle", { cx: "1060", cy: "180", r: "2.5" })),
      /* @__PURE__ */ h("g", { fill: "#EF4444" }, /* @__PURE__ */ h("circle", { cx: "220", cy: "182", r: "3" }), /* @__PURE__ */ h("circle", { cx: "620", cy: "187", r: "3" }), /* @__PURE__ */ h("circle", { cx: "850", cy: "177", r: "3" }), /* @__PURE__ */ h("circle", { cx: "1280", cy: "182", r: "3" }))
    )
  );
}
;
export {
  renderNatureBackground
};
