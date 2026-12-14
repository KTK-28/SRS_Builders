"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { JdaApprovedSeal } from "./jda-seal";

export interface Amenity {
  letter: string;
  name: string;
  fullName: string;
  shortDesc: string;
  longDesc: string;
  themeColor: string;
  tx: number;
  ty: number;
  zoom: number;
}

export interface Plot {
  id: string;
  label: string | number;
  type: "residential" | "commercial";
  facing: string;
  roadWidth: string;
  areaSqFt: number;
  dims: string;
  vastu: string;
  tags: string[];
  x: number;
  y: number;
  w: number;
  h: number;
}

// Blueprint-accurate township amenities list (Letters A through L)
export const AMENITIES: Amenity[] = [
  {
    letter: "A",
    name: "Main Gate",
    fullName: "A. MAIN GATE",
    shortDesc: "Grand entrance gateway with 24x7 security",
    longDesc: "Grand architectural portal with guarded boom barriers, RFID resident entry, visitor intercom, and CCTV surveillance on the 40 ft road.",
    themeColor: "#c9a96b",
    tx: 259,
    ty: 956,
    zoom: 2.4,
  },
  {
    letter: "B",
    name: "Commercial Shops",
    fullName: "B. COMMERCIAL SHOPS",
    shortDesc: "Frontage convenience arcade (Shops 01–04)",
    longDesc: "Four daily convenience retail shops (01 to 04) situated immediately beside the entry gate for daily groceries and essential services.",
    themeColor: "#b27c44",
    tx: 188,
    ty: 924,
    zoom: 2.8,
  },
  {
    letter: "C",
    name: "40' Wide Roads",
    fullName: "C. 40' WIDE ROADS WITH PAVER BLOCK",
    shortDesc: "Interlocking heavy-duty paver boulevard",
    longDesc: "40 ft wide central spine avenue engineered with high-density interlocking paver blocks, stormwater trenches, and avenue plantation.",
    themeColor: "#756d5f",
    tx: 259,
    ty: 680,
    zoom: 1.8,
  },
  {
    letter: "D",
    name: "Central Garden",
    fullName: "D. CENTRAL GARDEN",
    shortDesc: "Landscaped median boulevard island",
    longDesc: "Slender central green median island separating the 40' spine and 30' interior road, lined with date palms, manicured turf, and floral shrub beds.",
    themeColor: "#5e8554",
    tx: 212,
    ty: 360,
    zoom: 2.2,
  },
  {
    letter: "E",
    name: "Pergola Seating",
    fullName: "E. PERGOLA SEATING",
    shortDesc: "Shaded wooden pavilion in Central Garden base",
    longDesc: "Architectural timber pergola with wooden seating benches, nestled directly inside the rounded southern base of Central Garden D with a road loop around it.",
    themeColor: "#875b2e",
    tx: 208,
    ty: 470,
    zoom: 3.2,
  },
  {
    letter: "F",
    name: "Kids Play Area",
    fullName: "F. KIDS PLAY AREA",
    shortDesc: "Child-safe outdoor playground",
    longDesc: "Dedicated children's park equipped with rubberized safety flooring, swings, slides, climbing frames, and bench seating for parents.",
    themeColor: "#8c6b4a",
    tx: 162,
    ty: 216,
    zoom: 3.0,
  },
  {
    letter: "G",
    name: "Open Gym",
    fullName: "G. OPEN GYM",
    shortDesc: "Outdoor calisthenics fitness zone",
    longDesc: "Weatherproof outdoor fitness stations featuring air walkers, chest presses, pull bars, and stretching zones overlooking the garden.",
    themeColor: "#6e5b42",
    tx: 118,
    ty: 216,
    zoom: 3.0,
  },
  {
    letter: "H",
    name: "Lush Garden",
    fullName: "H. LUSH GARDEN",
    shortDesc: "Central township park & community lawn",
    longDesc: "Expansive multi-tier landscaped green lawn wrapped in walking track L, providing an open community recreation and celebration ground.",
    themeColor: "#5e8554",
    tx: 160,
    ty: 155,
    zoom: 2.2,
  },
  {
    letter: "I",
    name: "Senior Citizen Area",
    fullName: "I. SENIOR CITIZEN AREA",
    shortDesc: "Quiet shaded pavilion for elders",
    longDesc: "Peaceful recessed garden gazebo with reflexology floor strips, shaded benches, and calm greenery reserved exclusively for senior residents.",
    themeColor: "#8c7b64",
    tx: 150,
    ty: 116,
    zoom: 3.2,
  },
  {
    letter: "J",
    name: "Mini Club",
    fullName: "J. MINI CLUB",
    shortDesc: "Community club & recreation lounge",
    longDesc: "Two-story resident clubhouse offering indoor board games, multipurpose hall for family gatherings, reception lounge, and changing rooms.",
    themeColor: "#2a3d4f",
    tx: 202,
    ty: 96,
    zoom: 2.8,
  },
  {
    letter: "K",
    name: "Swimming Pool",
    fullName: "K. SWIMMING POOL",
    shortDesc: "Resort-style pool at northern boundary apex",
    longDesc: "Outdoor crystal-blue swimming pool situated at the northern property apex directly beside Mini Club J, complete with deck lounger space.",
    themeColor: "#388da8",
    tx: 150,
    ty: 78,
    zoom: 3.0,
  },
  {
    letter: "L",
    name: "Walking Track",
    fullName: "L. WALKING TRACK",
    shortDesc: "Perimeter jogging track looping Lush Garden H",
    longDesc: "Continuous paved pedestrian & jogging trail looping completely around the perimeter of Lush Garden H, linking the gym, playground, club, and relaxation alcoves.",
    themeColor: "#705f3b",
    tx: 160,
    ty: 155,
    zoom: 2.2,
  },
];

function makePlots(): Plot[] {
  const plots: Plot[] = [];

  // East row plots: 1 to 35 along the 40 ft road (facing West)
  const rY: Record<number, { y: number; h: number }> = {
    1: { y: 940, h: 24 },
    2: { y: 916, h: 24 },
    3: { y: 892, h: 24 },
    4: { y: 868, h: 24 },
    5: { y: 844, h: 24 },
    6: { y: 820, h: 24 },
    7: { y: 796, h: 24 },
    8: { y: 772, h: 24 },
    9: { y: 748, h: 24 },
    10: { y: 724, h: 24 },
    11: { y: 700, h: 24 },
    12: { y: 676, h: 24 },
    13: { y: 652, h: 24 },
    14: { y: 628, h: 24 },
    15: { y: 604, h: 24 },
    16: { y: 580, h: 24 },
    17: { y: 556, h: 24 },
    18: { y: 532, h: 24 },
    19: { y: 508, h: 24 },
    20: { y: 482, h: 26 },
    21: { y: 456, h: 26 },
    22: { y: 430, h: 26 },
    23: { y: 404, h: 26 },
    24: { y: 378, h: 26 },
    25: { y: 352, h: 26 },
    26: { y: 326, h: 26 },
    27: { y: 300, h: 26 },
    28: { y: 274, h: 26 },
    29: { y: 248, h: 26 },
    30: { y: 222, h: 26 },
    31: { y: 196, h: 26 },
    32: { y: 168, h: 28 },
    33: { y: 138, h: 30 },
    34: { y: 107, h: 31 },
    35: { y: 75, h: 32 },
  };

  for (let i = 1; i <= 35; i++) {
    const isCorner = [1, 20, 21, 35].includes(i);
    const isPark = i >= 22 && i <= 30;
    const tags: string[] = [];
    if (isCorner) tags.push("Corner Plot");
    if (isPark) tags.push("Park Facing");
    if (i === 1) tags.push("Entrance Vista");
    if (i === 35) tags.push("North Vista");
    const a = isCorner ? 1500 : isPark ? 1350 : 1200;
    const d = isCorner ? "30×50" : isPark ? "30×45" : "30×40";
    const { y, h } = rY[i] ?? { y: 940 - (i - 1) * 24, h: 23 };
    plots.push({
      id: `p${i}`,
      label: i,
      type: "residential",
      facing: "West-Facing",
      roadWidth: "40 ft",
      areaSqFt: a,
      dims: d,
      tags,
      vastu: "West Road Frontage",
      x: 295,
      y,
      w: 72,
      h: h - 1.5,
    });
  }

  // Commercial Shops 01-04 (Arcade inside Main Gate)
  const shops = [
    { num: "01", x: 155, y: 907, w: 17, h: 22 },
    { num: "02", x: 172, y: 907, w: 17, h: 22 },
    { num: "03", x: 189, y: 907, w: 17, h: 22 },
    { num: "04", x: 206, y: 907, w: 17, h: 22 },
  ];
  for (const s of shops) {
    plots.push({
      id: `shop-${s.num}`,
      label: `Shop ${s.num}`,
      type: "commercial",
      facing: "East-Facing",
      roadWidth: "40 ft",
      areaSqFt: 350,
      dims: "12×30",
      tags: ["Commercial", "Entrance Arcade"],
      vastu: "Auspicious Commercial Frontage",
      x: s.x,
      y: s.y,
      w: s.w - 1,
      h: s.h,
    });
  }

  // West row lower plots: 62 down to 46 (Plot 46 has clear road on its north)
  const lY: Record<number, { y: number; h: number }> = {
    62: { y: 884, h: 23 },
    61: { y: 860, h: 24 },
    60: { y: 836, h: 24 },
    59: { y: 812, h: 24 },
    58: { y: 788, h: 24 },
    57: { y: 764, h: 24 },
    56: { y: 740, h: 24 },
    55: { y: 716, h: 24 },
    54: { y: 692, h: 24 },
    53: { y: 668, h: 24 },
    52: { y: 644, h: 24 },
    51: { y: 620, h: 24 },
    50: { y: 596, h: 24 },
    49: { y: 572, h: 24 },
    48: { y: 548, h: 24 },
    47: { y: 524, h: 24 },
    46: { y: 498, h: 26 },
  };
  for (let i = 62; i >= 46; i--) {
    const isCorner = i === 46 || i === 62;
    const tags: string[] = [];
    if (isCorner) tags.push("Corner Plot");
    if (i === 62) tags.push("Arcade Adjacent");
    if (i === 46) tags.push("Pergola Vista");
    const { y, h } = lY[i] ?? { y: 884 - (62 - i) * 24, h: 23 };
    plots.push({
      id: `p${i}`,
      label: i,
      type: "residential",
      facing: "East-Facing",
      roadWidth: "40 ft",
      areaSqFt: isCorner ? 1400 : 1150,
      dims: isCorner ? "28×50" : "25×46",
      tags,
      vastu: "East Sunrise Facing",
      x: 153,
      y,
      w: 72,
      h: h - 1.5,
    });
  }

  // West row upper plots: 45 down to 36 (facing East into 30 ft road, angled parcel)
  const uY: Record<number, { y: number; h: number; x: number; w: number }> = {
    45: { y: 462, h: 24, x: 80, w: 68 },
    44: { y: 438, h: 24, x: 82, w: 68 },
    43: { y: 414, h: 24, x: 84, w: 68 },
    42: { y: 390, h: 24, x: 86, w: 68 },
    41: { y: 366, h: 24, x: 88, w: 68 },
    40: { y: 342, h: 24, x: 90, w: 68 },
    39: { y: 318, h: 24, x: 92, w: 68 },
    38: { y: 294, h: 24, x: 94, w: 68 },
    37: { y: 266, h: 28, x: 96, w: 68 },
    36: { y: 230, h: 36, x: 98, w: 88 }, // Plot 36 spans across base of G & F
  };
  for (let i = 45; i >= 36; i--) {
    const isCorner = i === 36 || i === 45;
    const tags: string[] = ["Park Facing"];
    if (isCorner) tags.push("Corner Plot");
    if (i === 36) tags.push("Garden Facing");
    const item = uY[i];
    plots.push({
      id: `p${i}`,
      label: i,
      type: "residential",
      facing: "East-Facing",
      roadWidth: "30 ft",
      areaSqFt: isCorner ? 1600 : 1350,
      dims: isCorner ? "32×50" : "30×45",
      tags,
      vastu: "Garden Frontage",
      x: item.x,
      y: item.y,
      w: item.w,
      h: item.h - 1.5,
    });
  }

  return plots;
}

const ALL_PLOTS = makePlots();

export function MasterPlanExplorer() {
  const [selectedPlot, setSelectedPlot] = useState<Plot | null>(null);
  const [hoveredPlot, setHoveredPlot] = useState<string | null>(null);
  const [activeAmenity, setActiveAmenity] = useState<Amenity | null>(null);
  const [viewMode, setViewMode] = useState<"2d" | "3d">("2d");
  const [sunTime, setSunTime] = useState<"none" | "morning" | "noon" | "evening">("none");

  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const viewRef = useRef({ scale: 1, offset: { x: 0, y: 0 } });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const didDragRef = useRef(false);

  const commitView = useCallback((nextScale: number, nextOffset: { x: number; y: number }) => {
    viewRef.current = { scale: nextScale, offset: nextOffset };
    setScale(nextScale);
    setOffset(nextOffset);
  }, []);

  const commitOffset = useCallback((nextOffset: { x: number; y: number }) => {
    viewRef.current.offset = nextOffset;
    setOffset(nextOffset);
  }, []);

  const SVG_W = 420;
  const SVG_H = 1060;

  // Toggle sunlight simulation (tapping active button turns it off)
  const toggleSunTime = (time: "morning" | "noon" | "evening") => {
    setSunTime((prev) => (prev === time ? "none" : time));
  };

  // Switch 2D / 3D perspective mode (clicking active tab keeps that mode active)
  const toggleViewMode = (mode: "2d" | "3d") => {
    setViewMode(mode);
  };

  // Dynamic shadow properties based on the sunlight direction
  const sunShadow = {
    none: { dx: 0, dy: 1.5, dev: 2.5, color: "#352b22", opacity: 0.16 },
    morning: { dx: -7, dy: 4, dev: 3.5, color: "#2d2013", opacity: 0.35 },
    noon: { dx: 0, dy: 3, dev: 2, color: "#24180d", opacity: 0.28 },
    evening: { dx: 7, dy: 4, dev: 3.5, color: "#361b0c", opacity: 0.35 },
  }[sunTime];

  // Clamping offset so map stays comfortably within view
  const clampOffset = useCallback(
    (ox: number, oy: number, sc: number) => {
      const el = stageRef.current;
      if (!el) return { x: ox, y: oy };
      const minX = Math.min(0, el.clientWidth - SVG_W * sc);
      const minY = Math.min(0, el.clientHeight - SVG_H * sc);
      const maxX = Math.max(0, el.clientWidth - SVG_W * sc);
      const maxY = Math.max(0, el.clientHeight - SVG_H * sc);

      return {
        x: Math.max(minX - 120, Math.min(maxX + 120, ox)),
        y: Math.max(minY - 120, Math.min(maxY + 120, oy)),
      };
    },
    [SVG_W, SVG_H]
  );

  // Smooth fit to full layout
  const resetView = useCallback(() => {
    setActiveAmenity(null);
    setSelectedPlot(null);
    const el = stageRef.current;
    if (!el) {
      commitView(1, { x: 0, y: 0 });
      return;
    }
    const scH = el.clientHeight / SVG_H;
    const scW = el.clientWidth / SVG_W;
    const isMobile = window.innerWidth < 768;
    const fitScale = isMobile
      ? Math.max(scH * 0.98, scW * 0.98)
      : Math.min(Math.max(scH * 0.96, scW * 0.94), 1.15);
    const ox = (el.clientWidth - SVG_W * fitScale) / 2;
    const oy = Math.max(8, (el.clientHeight - SVG_H * fitScale) / 2);
    commitView(fitScale, { x: ox, y: oy });
  }, [SVG_W, SVG_H, commitView]);

  useEffect(() => {
    resetView();
    const handleResize = () => resetView();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [resetView]);

  // Fly to an amenity location with smooth centering & zoom
  const flyTo = useCallback(
    (amenity: Amenity) => {
      if (activeAmenity?.letter === amenity.letter) {
        resetView();
        return;
      }
      setActiveAmenity(amenity);
      setSelectedPlot(null);
      const el = stageRef.current;
      if (!el) return;
      const sc = amenity.zoom;
      const ox = el.clientWidth / 2 - amenity.tx * sc;
      const oy = el.clientHeight / 2 - amenity.ty * sc;
      commitView(sc, clampOffset(ox, oy, sc));
    },
    [activeAmenity, clampOffset, commitView, resetView]
  );

  const applyZoom = (nextScale: number, anchorX?: number, anchorY?: number) => {
    const { scale: prevScale, offset: prevOffset } = viewRef.current;
    const ns = Math.max(0.45, Math.min(4.5, nextScale));
    if (ns === prevScale) return;
    const el = stageRef.current;
    if (!el) {
      commitView(ns, prevOffset);
      return;
    }
    const cx = anchorX ?? el.clientWidth / 2;
    const cy = anchorY ?? el.clientHeight / 2;
    commitView(
      ns,
      clampOffset(cx - (cx - prevOffset.x) * (ns / prevScale), cy - (cy - prevOffset.y) * (ns / prevScale), ns)
    );
  };

  const zoomIn = () => applyZoom(viewRef.current.scale + 0.35);

  const zoomOut = () => applyZoom(viewRef.current.scale - 0.35);

  // Mouse pan handling
  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    didDragRef.current = false;
    const { offset: curOffset } = viewRef.current;
    dragStart.current = { x: e.clientX, y: e.clientY, ox: curOffset.x, oy: curOffset.y };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    if (Math.hypot(dx, dy) > 5) {
      didDragRef.current = true;
    }
    commitOffset(clampOffset(dragStart.current.ox + dx, dragStart.current.oy + dy, viewRef.current.scale));
  };

  const onMouseUp = () => setIsDragging(false);

  // Touch pan handling with pinch-to-zoom support
  const touchRef = useRef<{ x: number; y: number; ox: number; oy: number; dist?: number }>({
    x: 0,
    y: 0,
    ox: 0,
    oy: 0,
  });

  const onTouchStart = (e: React.TouchEvent) => {
    didDragRef.current = false;
    const curOffset = viewRef.current.offset;
    if (e.touches.length === 1) {
      const t = e.touches[0];
      touchRef.current = { x: t.clientX, y: t.clientY, ox: curOffset.x, oy: curOffset.y };
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      touchRef.current = {
        ...touchRef.current,
        dist: Math.hypot(dx, dy),
      };
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const t = e.touches[0];
      const dx = t.clientX - touchRef.current.x;
      const dy = t.clientY - touchRef.current.y;
      if (Math.hypot(dx, dy) > 5) {
        didDragRef.current = true;
      }
      commitOffset(clampOffset(touchRef.current.ox + dx, touchRef.current.oy + dy, viewRef.current.scale));
    } else if (e.touches.length === 2 && touchRef.current.dist) {
      didDragRef.current = true;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const newDist = Math.hypot(dx, dy);
      const factor = newDist / touchRef.current.dist;
      const rect = stageRef.current?.getBoundingClientRect();
      const midX = rect ? (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left : undefined;
      const midY = rect ? (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top : undefined;
      touchRef.current.dist = newDist;
      applyZoom(viewRef.current.scale * factor, midX, midY);
    }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const t = e.touches[0];
      const curOffset = viewRef.current.offset;
      touchRef.current = { x: t.clientX, y: t.clientY, ox: curOffset.x, oy: curOffset.y, dist: undefined };
    } else {
      touchRef.current.dist = undefined;
    }
  };

  // Wheel zoom
  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.15 : 0.15;
    const rect = stageRef.current?.getBoundingClientRect();
    const mx = rect ? e.clientX - rect.left : undefined;
    const my = rect ? e.clientY - rect.top : undefined;
    applyZoom(viewRef.current.scale + delta, mx, my);
  };

  const svgActionProps = (label: string, action: (e: React.SyntheticEvent) => void) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": label,
    style: { cursor: "pointer" },
    onClick: action,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        action(e);
      }
    },
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const h = (e: WheelEvent) => e.preventDefault();
    el.addEventListener("wheel", h, { passive: false });
    return () => el.removeEventListener("wheel", h);
  }, []);

  // Escape key to reset
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPlot(null);
        if (activeAmenity) resetView();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [activeAmenity, resetView]);

  const fmtINR = (n: number) => new Intl.NumberFormat("en-IN").format(n);

  return (
    <section className="mp-section" id="master-plan">
      {/* Clean header with title and direct reset */}
      <div className="mp-header">
        <div className="mp-header-text">
          <div className="mp-header-eyebrow-row">
            <p className="eyebrow">Sai Aashiyana · Jodhpur · RERA: RAJ/P/2024/3127</p>
            <JdaApprovedSeal tone="light" compact />
          </div>
          <h2>Interactive Master Layout Plan</h2>
          <p className="mp-subtitle">
            Tap any amenity below or on the layout to inspect location · Tap plots for dimensions & details
          </p>
        </div>
        <button className="mp-reset-btn" onClick={resetView}>
          <span className="mp-reset-icon">↺</span> Reset Overview
        </button>
      </div>

      {/* Interactive Controls Bar: 2D/3D & Sunlight Simulation */}
      <div className="mp-toolbar">
        <div className="mp-toolbar-left">
          {/* 2D / 3D Segmented Toggle */}
          <div className="mp-view-group" role="group" aria-label="Perspective view selection">
            <button
              className={`mp-view-btn ${viewMode === "2d" ? "active" : ""}`}
              onClick={() => toggleViewMode("2d")}
              title="2D Orthographic architectural plan view"
            >
              <span className="mp-btn-icon">📐</span>
              2D Plan
            </button>
            <button
              className={`mp-view-btn ${viewMode === "3d" ? "active" : ""}`}
              onClick={() => toggleViewMode("3d")}
              title="3D Isometric model perspective view (tap to toggle)"
            >
              <span className="mp-btn-icon">🏛️</span>
              3D View
            </button>
          </div>

          {/* Sunlight Direction Controls with Tap-to-Toggle */}
          <div className="mp-sun-group">
            <span className="mp-sun-title">Sunlight:</span>
            <div className="mp-sun-pills">
              <button
                className={`mp-sun-pill ${sunTime === "none" ? "active" : ""}`}
                onClick={() => setSunTime("none")}
                title="Neutral daylight illumination"
              >
                Neutral
              </button>
              <button
                className={`mp-sun-pill ${sunTime === "morning" ? "active-morning" : ""}`}
                onClick={() => toggleSunTime("morning")}
                title={sunTime === "morning" ? "Tap to remove morning sunlight" : "Morning Sun (East) · Tap to activate"}
              >
                <span className="mp-pill-dot" style={{ background: "#f59e0b" }} />
                🌅 Morning (East) {sunTime === "morning" ? "✕" : ""}
              </button>
              <button
                className={`mp-sun-pill ${sunTime === "noon" ? "active-noon" : ""}`}
                onClick={() => toggleSunTime("noon")}
                title={sunTime === "noon" ? "Tap to remove noon sunlight" : "Noon Sun · Tap to activate"}
              >
                <span className="mp-pill-dot" style={{ background: "#fbbf24" }} />
                ☀️ Noon {sunTime === "noon" ? "✕" : ""}
              </button>
              <button
                className={`mp-sun-pill ${sunTime === "evening" ? "active-evening" : ""}`}
                onClick={() => toggleSunTime("evening")}
                title={sunTime === "evening" ? "Tap to remove evening sunlight" : "Evening Sun (West) · Tap to activate"}
              >
                <span className="mp-pill-dot" style={{ background: "#ea580c" }} />
                🌇 Evening (West) {sunTime === "evening" ? "✕" : ""}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile amenity quick-chips strip */}
      <div className="mp-mobile-strip">
        <button
          className={`mp-strip-chip ${!activeAmenity ? "active" : ""}`}
          onClick={resetView}
        >
          Overview
        </button>
        {AMENITIES.map((a) => (
          <button
            key={`mob-${a.letter}`}
            className={`mp-strip-chip ${activeAmenity?.letter === a.letter ? "active" : ""}`}
            onClick={() => flyTo(a)}
          >
            <span className="mp-chip-dot" style={{ background: a.themeColor }} />
            {a.fullName}
          </button>
        ))}
      </div>

      {/* Main Studio: Left Directory & Right Centered Interactive Stage */}
      <div className="mp-studio">
        {/* Left Amenity Directory */}
        <aside className="mp-sidebar">
          <div className="mp-sidebar-head">
            <span className="mp-sidebar-eyebrow">Township Highlights</span>
            <h3>Plan Legend (A–L)</h3>
            <p>Tap any highlight to zoom & view in layout</p>
          </div>

          <div className="mp-sidebar-list">
            {AMENITIES.map((a) => {
              const isActive = activeAmenity?.letter === a.letter;
              return (
                <button
                  key={`side-${a.letter}`}
                  className={`mp-amenity-card ${isActive ? "active" : ""}`}
                  onClick={() => flyTo(a)}
                >
                  <div className="mp-amenity-card-badge" style={{ background: a.themeColor }}>
                    {a.letter}
                  </div>
                  <div className="mp-amenity-card-body">
                    <strong>{a.fullName}</strong>
                    <span>{a.shortDesc}</span>
                  </div>
                  <span className="mp-amenity-card-arrow">{isActive ? "●" : "→"}</span>
                </button>
              );
            })}
          </div>

          <div className="mp-sidebar-foot">
            <button className="mp-foot-reset" onClick={resetView}>
              Reset to Full Layout
            </button>
          </div>
        </aside>

        {/* Right Stage: Centered Vector Master Plan Canvas */}
        <div className="mp-stage-wrap">
          {/* Stacked Top Floating Banners (prevent sunlight & focus overlap) */}
          {(sunTime !== "none" || activeAmenity) && (
            <div className="mp-top-stack">
              {sunTime !== "none" && (
                <div className="mp-sun-toast">
                  <span className="mp-sun-toast-icon">
                    {sunTime === "morning" ? "🌅" : sunTime === "noon" ? "☀️" : "🌇"}
                  </span>
                  <div className="mp-sun-toast-body">
                    <strong>
                      {sunTime === "morning"
                        ? "Morning Sunlight · Approaching from East"
                        : sunTime === "noon"
                        ? "Midday Sunlight · Overhead Solar Apex"
                        : "Evening Sunlight · Approaching from West"}
                    </strong>
                    <p>
                      {sunTime === "morning"
                        ? "Direct sunrise illumination on East-facing plots (Plots 36–62 & Commercial Arcade). West plots enjoy morning shade."
                        : sunTime === "noon"
                        ? "100% direct overhead daylight illumination across the 40' paver boulevard, Central Garden, and amenities."
                        : "Golden-hour sunset light shines onto West-facing plots (Plots 1–35) with cooler evening breezes."}
                    </p>
                  </div>
                  <button
                    className="mp-sun-toast-close"
                    onClick={() => setSunTime("none")}
                    title="Dismiss sunlight mode"
                    aria-label="Close sunlight mode"
                  >
                    ✕
                  </button>
                </div>
              )}

              {activeAmenity && (
                <div className="mp-focus-card">
                  <div className="mp-focus-header">
                    <span className="mp-focus-badge" style={{ background: activeAmenity.themeColor }}>
                      {activeAmenity.letter}
                    </span>
                    <div className="mp-focus-titles">
                      <h4>{activeAmenity.fullName}</h4>
                      <p>{activeAmenity.shortDesc}</p>
                    </div>
                    <button className="mp-focus-close" onClick={resetView} aria-label="Close">
                      ✕
                    </button>
                  </div>
                  <p className="mp-focus-body">{activeAmenity.longDesc}</p>
                </div>
              )}
            </div>
          )}

          {/* Floating Plot Details Modal */}
          {selectedPlot && (
            <div className="mp-plot-card" onClick={(e) => e.stopPropagation()}>
              <button
                className="mp-plot-close"
                onClick={() => setSelectedPlot(null)}
                aria-label="Close"
              >
                ✕
              </button>
              <div className="mp-plot-header">
                <span className="mp-plot-type-tag">
                  {selectedPlot.type === "commercial" ? "Commercial Arcade" : "Residential Plot"}
                </span>
                <h3>
                  {selectedPlot.type === "commercial"
                    ? selectedPlot.label
                    : `Plot ${selectedPlot.label}`}
                </h3>
              </div>
              <div className="mp-plot-grid">
                <div className="mp-plot-stat">
                  <span>Plot Area</span>
                  <strong>{fmtINR(selectedPlot.areaSqFt)} sq.ft</strong>
                </div>
                <div className="mp-plot-stat">
                  <span>Dimensions</span>
                  <strong>{selectedPlot.dims} ft</strong>
                </div>
                <div className="mp-plot-stat">
                  <span>Orientation</span>
                  <strong>{selectedPlot.facing}</strong>
                </div>
                <div className="mp-plot-stat">
                  <span>Road Frontage</span>
                  <strong>{selectedPlot.roadWidth} Paver Road</strong>
                </div>
                <div className="mp-plot-stat">
                  <span>Vastu Compliance</span>
                  <strong>{selectedPlot.vastu}</strong>
                </div>
                <div className="mp-plot-stat">
                  <span>Sunlight Direction</span>
                  <strong style={{ color: selectedPlot.facing.includes("East") ? "#b45309" : "#c2410c" }}>
                    {selectedPlot.facing.includes("East")
                      ? "🌅 Morning Sun (Purva Vastu)"
                      : "🌇 Evening Sun (Pashchim Vastu)"}
                  </strong>
                </div>
                <div className="mp-plot-stat">
                  <span>Status</span>
                  <strong style={{ color: "#4f7a40" }}>Available for Booking</strong>
                </div>
              </div>
              {selectedPlot.tags.length > 0 && (
                <div className="mp-plot-tags">
                  {selectedPlot.tags.map((t) => (
                    <span key={t} className="mp-plot-tag">
                      ✦ {t}
                    </span>
                  ))}
                </div>
              )}
              <a
                href={`https://wa.me/919983933333?text=${encodeURIComponent(
                  `Hi SRS Build Ventures, I am interested in ${
                    selectedPlot.type === "commercial"
                      ? selectedPlot.label
                      : `Plot ${selectedPlot.label}`
                  } (${selectedPlot.facing}, ${selectedPlot.areaSqFt} sq.ft) at Sai Aashiyana. Please share layout plan and booking details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mp-wa-btn"
              >
                Enquire on WhatsApp →
              </a>
            </div>
          )}

          {/* Clean Floating Stage Controls */}
          <div className="mp-stage-dock">
            <button className="mp-dock-btn" onClick={zoomIn} title="Zoom in">
              +
            </button>
            <span className="mp-dock-zoom">{Math.round(scale * 100)}%</span>
            <button className="mp-dock-btn" onClick={zoomOut} title="Zoom out">
              −
            </button>
            <button className="mp-dock-btn" onClick={resetView} title="Reset view">
              ↺
            </button>
          </div>

          {/* Blueprint Scale & Compass Badge */}
          <div className="mp-compass-badge">
            <svg viewBox="0 0 44 44" width="40" height="40">
              <circle
                cx="22"
                cy="22"
                r="20"
                fill="rgba(253,251,247,0.92)"
                stroke="#c4b196"
                strokeWidth="1.2"
              />
              <g transform="rotate(30, 22, 22)">
                <polygon points="22,4 25.5,20 22,18 18.5,20" fill="#a84334" />
                <polygon points="22,40 25.5,24 22,26 18.5,24" fill="#6e6b66" />
                <text
                  x="22"
                  y="10"
                  textAnchor="middle"
                  fill="#a84334"
                  fontSize="6.5"
                  fontWeight="bold"
                >
                  N
                </text>
              </g>
            </svg>
            <div className="mp-scale-tag">SCALE 1 : 50</div>
          </div>

          {/* Interactive Pan & Zoom Canvas */}
          <div
            ref={stageRef}
            className={`mp-stage ${isDragging ? "dragging" : ""} ${viewMode === "3d" ? "is-3d" : ""}`}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onClickCapture={(e) => {
              if (didDragRef.current) {
                e.stopPropagation();
                didDragRef.current = false;
              }
            }}
            onWheel={onWheel}
          >
            <div
              className="mp-transform-root"
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
                transformOrigin: "0 0",
                transition: isDragging ? "none" : "transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1)",
              }}
            >
              <svg
                width={SVG_W}
                height={SVG_H}
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                className={`mp-svg ${viewMode === "3d" ? "is-3d" : ""}`}
              >
                <defs>
                  {/* Dynamic Sunlight Cast Shadow Filter */}
                  <filter id="sun-shadow" x="-35%" y="-35%" width="170%" height="170%">
                    <feDropShadow
                      dx={sunShadow.dx}
                      dy={sunShadow.dy}
                      stdDeviation={sunShadow.dev}
                      floodColor={sunShadow.color}
                      floodOpacity={sunShadow.opacity}
                    />
                  </filter>
                  <filter id="theme-shadow" x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#352b22" floodOpacity="0.18" />
                  </filter>
                  <filter id="focus-glow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <pattern
                    id="paver-pattern"
                    width="6"
                    height="6"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="6" height="6" fill="#e8e2d5" />
                    <line x1="0" y1="6" x2="6" y2="6" stroke="#ded6c7" strokeWidth="0.8" />
                    <line x1="6" y1="0" x2="6" y2="6" stroke="#ded6c7" strokeWidth="0.8" />
                  </pattern>

                  {/* Dynamic Sunlight Gradients */}
                  <linearGradient id="sun-morning-grad" x1="100%" y1="25%" x2="0%" y2="75%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.30" />
                    <stop offset="35%" stopColor="#fbbf24" stopOpacity="0.14" />
                    <stop offset="70%" stopColor="#fef3c7" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>

                  <linearGradient id="sun-evening-grad" x1="0%" y1="25%" x2="100%" y2="75%">
                    <stop offset="0%" stopColor="#ea580c" stopOpacity="0.30" />
                    <stop offset="35%" stopColor="#f97316" stopOpacity="0.14" />
                    <stop offset="70%" stopColor="#ffedd5" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>

                  <radialGradient id="sun-noon-grad" cx="50%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#fef08a" stopOpacity="0.26" />
                    <stop offset="45%" stopColor="#fde047" stopOpacity="0.10" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Base Land Boundary in Theme Sand */}
                <rect width={SVG_W} height={SVG_H} fill="#f7f3eb" />

                {/* Sunlight Ambient Wash Overlays */}
                {sunTime === "morning" && (
                  <rect width={SVG_W} height={SVG_H} fill="url(#sun-morning-grad)" pointerEvents="none" />
                )}
                {sunTime === "evening" && (
                  <rect width={SVG_W} height={SVG_H} fill="url(#sun-evening-grad)" pointerEvents="none" />
                )}
                {sunTime === "noon" && (
                  <rect width={SVG_W} height={SVG_H} fill="url(#sun-noon-grad)" pointerEvents="none" />
                )}

                {/* External Road 80 Ft Wide at Bottom */}
                <rect x="0" y="1022" width={SVG_W} height="38" fill="#dfd7c8" stroke="#cfc4b2" strokeWidth="1" />
                <path d="M 0 1022 Q 210 1028 420 1022" stroke="#bfa588" strokeWidth="1" fill="none" strokeDasharray="6,4" />
                <text
                  x="210"
                  y="1046"
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="#4a4237"
                  fontWeight="600"
                  letterSpacing="2"
                >
                  ROAD 80 FT. WIDE
                </text>

                {/* ── ROAD NETWORK: CONTINUOUS PAVED SURFACE ENCIRCLING CENTRAL GARDEN ISLAND ── */}
                
                {/* 1. Main 40 Ft East Spine Road */}
                <rect x="225" y="68" width="70" height="956" fill="url(#paver-pattern)" stroke="#d2c7b5" strokeWidth="1" />
                
                {/* 2. South Connecting Road loop: between Plot 46 (top y=498) and Pergola E */}
                <polygon
                  points="153,498 225,498 225,464 153,464"
                  fill="url(#paver-pattern)"
                  stroke="#d2c7b5"
                  strokeWidth="0.8"
                />

                {/* 3. 30 Ft Interior Road running West of Central Garden */}
                <polygon
                  points="148,464 196,464 226,180 180,180"
                  fill="url(#paver-pattern)"
                  stroke="#d2c7b5"
                  strokeWidth="0.8"
                />

                {/* 4. North Connecting Road loop: above tip of D curving into 40' road under H/F */}
                <polygon
                  points="180,180 236,180 236,150 180,150"
                  fill="url(#paver-pattern)"
                  stroke="#d2c7b5"
                  strokeWidth="0.8"
                />

                {/* Road center dash on 40' spine */}
                <line x1="262" y1="70" x2="262" y2="956" stroke="#c8bca8" strokeWidth="1.2" strokeDasharray="10,8" />
                
                {/* Road center dash on 30' road looping around D */}
                <path
                  d="M 230,510 Q 185,500 170,460 L 202,185 Q 215,160 250,160"
                  stroke="#c8bca8"
                  strokeWidth="1"
                  strokeDasharray="6,5"
                  fill="none"
                />

                {/* Khasra Survey Markers */}
                <text x="25" y="680" fontSize="7" fill="#a89f92" letterSpacing="0.8">KHASRA</text>
                <text x="25" y="692" fontSize="7" fill="#a89f92" letterSpacing="0.8">NO 82/2</text>
                <text x="380" y="590" fontSize="7" fill="#a89f92" letterSpacing="0.8">KHASRA</text>
                <text x="380" y="602" fontSize="7" fill="#a89f92" letterSpacing="0.8">NO 82/1</text>
                <text x="330" y="995" fontSize="7" fill="#a89f92" letterSpacing="0.8">KHASRA NO 92-93</text>

                {/* ── C. 40' WIDE ROAD & 30' WIDE ROAD TEXT LABELS ── */}
                <g
                  {...svgActionProps(AMENITIES[2].fullName, () => flyTo(AMENITIES[2]))}
                  className="mp-map-target"
                >
                  <text
                    x="259"
                    y="680"
                    textAnchor="middle"
                    fontSize="8.5"
                    fill="#5c5447"
                    fontWeight="700"
                    transform="rotate(-90, 259, 680)"
                    letterSpacing="2"
                  >
                    C · 40&apos; WIDE ROAD (PAVER BLOCK)
                  </text>
                  <text
                    x="172"
                    y="340"
                    textAnchor="middle"
                    fontSize="6.5"
                    fill="#706859"
                    fontWeight="600"
                    transform="rotate(-77, 172, 340)"
                    letterSpacing="1.2"
                  >
                    30&apos; WIDE ROAD
                  </text>
                </g>

                {/* ── D. CENTRAL GARDEN (ISLAND MEDIAN BOULEVARD COMPLETELY ENCIRCLED BY ROAD) ── */}
                <g
                  {...svgActionProps(AMENITIES[3].fullName, () => flyTo(AMENITIES[3]))}
                  filter={activeAmenity?.letter === "D" ? "url(#focus-glow)" : undefined}
                >
                  {/* Tapered triangular median garden island with road on all 4 sides */}
                  <path
                    d="M 194,476 Q 209,484 224,476 L 224,196 Q 223,192 221,196 L 194,476 Z"
                    fill="#5e8554"
                    stroke="#43633a"
                    strokeWidth="1.5"
                  />

                  {/* Transverse curved section divider lines matching blueprint */}
                  <path d="M 202,410 Q 213,414 224,410" stroke="#43633a" strokeWidth="1" fill="none" opacity="0.7" />
                  <path d="M 210,335 Q 217,339 224,335" stroke="#43633a" strokeWidth="1" fill="none" opacity="0.7" />
                  <path d="M 218,260 Q 221,263 224,260" stroke="#43633a" strokeWidth="1" fill="none" opacity="0.7" />

                  {/* Palm clusters along the tapered median */}
                  <circle cx="221" cy="226" r="3.5" fill="#3e5f35" opacity="0.7" />
                  <circle cx="218" cy="285" r="4" fill="#3e5f35" opacity="0.7" />
                  <circle cx="214" cy="365" r="4.5" fill="#3e5f35" opacity="0.7" />
                  <circle cx="208" cy="435" r="4.5" fill="#3e5f35" opacity="0.7" />

                  {/* Direct Letter D Label on Central Garden */}
                  <text x="214" y="375" textAnchor="middle" fontSize="13" fill="#202523" fontWeight="bold">
                    D
                  </text>
                </g>

                {/* ── E. PERGOLA SEATING (INSIDE BASE OF D, WITH ROAD LOOPING TO ITS SOUTH) ── */}
                <g
                  {...svgActionProps(AMENITIES[4].fullName, (e) => {
                    e.stopPropagation();
                    flyTo(AMENITIES[4]);
                  })}
                  filter={activeAmenity?.letter === "E" ? "url(#focus-glow)" : undefined}
                >
                  {/* Pergola pavilion structure built inside the rounded base of garden D */}
                  <rect
                    x="198"
                    y="454"
                    width="22"
                    height="20"
                    rx="1.5"
                    fill="#875b2e"
                    stroke="#543615"
                    strokeWidth="1.2"
                  />
                  {/* Timber decking rafters */}
                  <line x1="198" y1="458" x2="220" y2="458" stroke="#dfc89d" strokeWidth="0.8" />
                  <line x1="198" y1="462" x2="220" y2="462" stroke="#dfc89d" strokeWidth="0.8" />
                  <line x1="198" y1="466" x2="220" y2="466" stroke="#dfc89d" strokeWidth="0.8" />
                  <line x1="198" y1="470" x2="220" y2="470" stroke="#dfc89d" strokeWidth="0.8" />

                  {/* Pergola Post Corners */}
                  <rect x="197" y="453" width="2.5" height="2.5" fill="#35200e" />
                  <rect x="218.5" y="453" width="2.5" height="2.5" fill="#35200e" />
                  <rect x="197" y="471.5" width="2.5" height="2.5" fill="#35200e" />
                  <rect x="218.5" y="471.5" width="2.5" height="2.5" fill="#35200e" />

                  {/* Blueprint-faithful red indicator arrow & label E in the south road loop */}
                  <path d="M 205,502 L 209,484" stroke="#a84334" strokeWidth="1.5" fill="none" />
                  <polygon points="209,481 206,487 212,487" fill="#a84334" />
                  <text x="214" y="504" textAnchor="start" fontSize="9" fill="#a84334" fontWeight="bold">
                    E
                  </text>
                </g>

                {/* ── NORTH AMENITIES CLUSTER (EXACT 1:1 BLUEPRINT ARCHITECTURE) ── */}

                {/* 1. G. OPEN GYM & F. KIDS PLAY AREA (Flush right above Plot 36) */}
                <g>
                  {/* G. OPEN GYM */}
                  <g
                    {...svgActionProps(AMENITIES[6].fullName, () => flyTo(AMENITIES[6]))}
                    filter={activeAmenity?.letter === "G" ? "url(#focus-glow)" : undefined}
                  >
                    <rect
                      x="96"
                      y="204"
                      width="44"
                      height="24"
                      fill="#caa782"
                      stroke="#6e573e"
                      strokeWidth="1.2"
                    />
                    <text x="118" y="220" textAnchor="middle" fontSize="11" fill="#202523" fontWeight="bold">
                      G
                    </text>
                  </g>

                  {/* F. KIDS PLAY AREA */}
                  <g
                    {...svgActionProps(AMENITIES[5].fullName, () => flyTo(AMENITIES[5]))}
                    filter={activeAmenity?.letter === "F" ? "url(#focus-glow)" : undefined}
                  >
                    <rect
                      x="140"
                      y="204"
                      width="44"
                      height="24"
                      fill="#caa782"
                      stroke="#6e573e"
                      strokeWidth="1.2"
                    />
                    <text x="162" y="220" textAnchor="middle" fontSize="11" fill="#202523" fontWeight="bold">
                      F
                    </text>
                  </g>
                </g>

                {/* 2. L. WALKING TRACK (Continuous tan perimeter ribbon wrapping around H) */}
                <g
                  {...svgActionProps(AMENITIES[11].fullName, () => flyTo(AMENITIES[11]))}
                  filter={activeAmenity?.letter === "L" ? "url(#focus-glow)" : undefined}
                >
                  {/* Outer track boundary path */}
                  <path
                    d="M 96,204 L 118,96 L 180,96 L 180,130 L 224,130 L 224,158 Q 224,188 184,204 Z"
                    fill="#ded4c3"
                    stroke="#8c7b64"
                    strokeWidth="1.5"
                  />
                  {/* Outer green garden border line like blueprint */}
                  <path
                    d="M 94,204 L 116,94 L 182,94 L 182,128 L 226,128 L 226,158 Q 226,190 184,206 Z"
                    fill="none"
                    stroke="#43633a"
                    strokeWidth="1.2"
                  />
                </g>

                {/* 3. H. LUSH GARDEN (Central community lawn polygon inside track L) */}
                <g
                  {...svgActionProps(AMENITIES[7].fullName, () => flyTo(AMENITIES[7]))}
                  filter={activeAmenity?.letter === "H" ? "url(#focus-glow)" : undefined}
                >
                  {/* Blueprint organic lawn polygon */}
                  <path
                    d="M 106,196 L 126,104 L 172,104 L 172,138 L 214,138 L 214,158 Q 214,180 180,196 Z"
                    fill="#5e8554"
                    stroke="#43633a"
                    strokeWidth="1.5"
                  />
                  {/* Centered H label matching blueprint */}
                  <text x="154" y="166" textAnchor="middle" fontSize="15" fill="#202523" fontWeight="bold">
                    H
                  </text>
                </g>

                {/* 4. I. SENIOR CITIZEN AREA (Recessed square pavilion at north of H under K) */}
                <g
                  {...svgActionProps(AMENITIES[8].fullName, () => flyTo(AMENITIES[8]))}
                  filter={activeAmenity?.letter === "I" ? "url(#focus-glow)" : undefined}
                >
                  <rect
                    x="138"
                    y="106"
                    width="24"
                    height="20"
                    fill="#dfd3be"
                    stroke="#6e5b42"
                    strokeWidth="1.2"
                  />
                  <text x="150" y="120.5" textAnchor="middle" fontSize="11" fill="#202523" fontWeight="bold">
                    I
                  </text>
                </g>

                {/* 5. J. MINI CLUB (Dark blue building polygon directly beside K in north-east) */}
                <g
                  {...svgActionProps(AMENITIES[9].fullName, () => flyTo(AMENITIES[9]))}
                  filter={activeAmenity?.letter === "J" ? "url(#focus-glow)" : undefined}
                >
                  <rect
                    x="180"
                    y="66"
                    width="44"
                    height="64"
                    fill="#2a3d4f"
                    stroke="#182531"
                    strokeWidth="1.2"
                  />
                  <text x="202" y="103" textAnchor="middle" fontSize="14" fill="#ffffff" fontWeight="bold">
                    J
                  </text>
                </g>

                {/* 6. K. SWIMMING POOL (Angled pool enclosure at top boundary apex touching J) */}
                <g
                  {...svgActionProps(AMENITIES[10].fullName, () => flyTo(AMENITIES[10]))}
                  filter={activeAmenity?.letter === "K" ? "url(#focus-glow)" : undefined}
                >
                  <polygon
                    points="124,60 180,66 180,96 118,96"
                    fill="#388da8"
                    stroke="#1e4e58"
                    strokeWidth="1.2"
                  />
                  <text x="149" y="82" textAnchor="middle" fontSize="13" fill="#202523" fontWeight="bold">
                    K
                  </text>
                </g>

                {/* 7. L POINTER LINE (Matching blueprint pointer) */}
                <g pointerEvents="none">
                  <line x1="72" y1="152" x2="102" y2="148" stroke="#202523" strokeWidth="1" />
                  <polygon points="102,148 97,146 98,150" fill="#202523" />
                  <text x="66" y="155" textAnchor="middle" fontSize="12" fill="#202523" fontWeight="bold">
                    L
                  </text>
                </g>

                {/* ── B. COMMERCIAL SHOPS (01 to 04) ── */}
                <g
                  {...svgActionProps(AMENITIES[1].fullName, () => flyTo(AMENITIES[1]))}
                  filter={activeAmenity?.letter === "B" ? "url(#focus-glow)" : undefined}
                >
                  <text x="188" y="899" textAnchor="middle" fontSize="6.5" fill="#a67c3b" fontWeight="bold">
                    B · COMMERCIAL SHOPS
                  </text>
                </g>

                {/* ── A. MAIN GATE ── */}
                <g
                  {...svgActionProps(AMENITIES[0].fullName, () => flyTo(AMENITIES[0]))}
                  filter={activeAmenity?.letter === "A" ? "url(#focus-glow)" : undefined}
                >
                  <rect
                    x="226"
                    y="956"
                    width="68"
                    height="12"
                    rx="3"
                    fill="#202523"
                    stroke="#c9a96b"
                    strokeWidth="1.2"
                  />
                  <line x1="226" y1="962" x2="294" y2="962" stroke="#c9a96b" strokeWidth="1" strokeDasharray="3,2" />
                  <text x="260" y="964.5" textAnchor="middle" fontSize="6.5" fill="#f7f4ee" fontWeight="bold" letterSpacing="0.8">
                    A · MAIN GATE
                  </text>
                </g>

                {/* ── RESIDENTIAL & COMMERCIAL PLOTS (THEME COLORS & SUNLIGHT RESPONSE) ── */}
                {ALL_PLOTS.map((plot) => {
                  const isHovered = hoveredPlot === plot.id;
                  const isSelected = selectedPlot?.id === plot.id;
                  const isCommercial = plot.type === "commercial";
                  const isEastFacing = plot.facing.includes("East");
                  const isSunlit =
                    (sunTime === "morning" && isEastFacing) ||
                    (sunTime === "evening" && !isEastFacing) ||
                    sunTime === "noon";

                  // Luxury theme coloring with sunlight response
                  const fill = isSelected
                    ? "#c9a96b"
                    : isHovered
                    ? "#f0e6d6"
                    : isSunlit
                    ? sunTime === "morning"
                      ? "#fffdf5"
                      : sunTime === "evening"
                      ? "#fff8f0"
                      : "#fefdf2"
                    : isCommercial
                    ? "#f5ebd9"
                    : "#fdfbf7";

                  const stroke = isSelected
                    ? "#6e5223"
                    : isHovered
                    ? "#a88448"
                    : isSunlit
                    ? sunTime === "morning"
                      ? "#d97706"
                      : sunTime === "evening"
                      ? "#ea580c"
                      : "#ca8a04"
                    : isCommercial
                    ? "#bfa373"
                    : "#c8b398";

                  const textFill = "#202523";

                  return (
                    <g
                      key={plot.id}
                      {...svgActionProps(
                        plot.type === "commercial"
                          ? `${plot.label}, ${plot.areaSqFt} sq.ft`
                          : `Plot ${plot.label}, ${plot.facing}, ${plot.areaSqFt} sq.ft`,
                        () => {
                          setSelectedPlot(plot);
                          setActiveAmenity(null);
                        }
                      )}
                      onMouseEnter={() => setHoveredPlot(plot.id)}
                      onMouseLeave={() => setHoveredPlot(null)}
                      filter={isSelected ? "url(#theme-shadow)" : "url(#sun-shadow)"}
                    >
                      <rect
                        x={plot.x}
                        y={plot.y}
                        width={plot.w}
                        height={plot.h}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isSelected ? 2 : isSunlit ? 1.4 : 1}
                        rx={isCommercial ? 2 : 1}
                      />
                      <text
                        x={plot.x + plot.w / 2}
                        y={plot.y + plot.h / 2 + 3.2}
                        textAnchor="middle"
                        fontSize={isCommercial ? 5.8 : plot.h < 22 ? 7 : 8}
                        fill={textFill}
                        fontWeight={isSelected || isCommercial ? "700" : "600"}
                        pointerEvents="none"
                      >
                        {isCommercial ? String(plot.label).replace("Shop ", "S-") : plot.label}
                      </text>
                    </g>
                  );
                })}

                {/* ── VISUAL SUNLIGHT DIRECTION MARKERS (WITH COMPASS ORIENTATION) ── */}
                {/* 1. Morning Sun approaching from East (right) */}
                {sunTime === "morning" && (
                  <g transform="translate(372, 220)" pointerEvents="none">
                    <circle cx="0" cy="0" r="32" fill="#f59e0b" opacity="0.12" />
                    <circle cx="0" cy="0" r="18" fill="#f59e0b" opacity="0.25" />
                    <circle cx="0" cy="0" r="9" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
                    {/* Directional sunlight beams pointing West into township */}
                    <line x1="-12" y1="0" x2="-32" y2="0" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,2" />
                    <line x1="-10" y1="-8" x2="-26" y2="-18" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2" />
                    <line x1="-10" y1="8" x2="-26" y2="18" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2" />
                    <rect x="-38" y="16" width="76" height="15" rx="3" fill="#202523" opacity="0.88" />
                    <text x="0" y="27" textAnchor="middle" fontSize="6.5" fill="#fef3c7" fontWeight="bold" letterSpacing="0.8">
                      EAST · SUNRISE
                    </text>
                  </g>
                )}

                {/* 2. Evening Sun approaching from West (left) */}
                {sunTime === "evening" && (
                  <g transform="translate(48, 220)" pointerEvents="none">
                    <circle cx="0" cy="0" r="32" fill="#ea580c" opacity="0.12" />
                    <circle cx="0" cy="0" r="18" fill="#ea580c" opacity="0.25" />
                    <circle cx="0" cy="0" r="9" fill="#ea580c" stroke="#ffffff" strokeWidth="1.5" />
                    {/* Directional sunlight beams pointing East into township */}
                    <line x1="12" y1="0" x2="32" y2="0" stroke="#ea580c" strokeWidth="2" strokeDasharray="3,2" />
                    <line x1="10" y1="-8" x2="26" y2="-18" stroke="#ea580c" strokeWidth="1.5" strokeDasharray="3,2" />
                    <line x1="10" y1="8" x2="26" y2="18" stroke="#ea580c" strokeWidth="1.5" strokeDasharray="3,2" />
                    <rect x="-38" y="16" width="76" height="15" rx="3" fill="#202523" opacity="0.88" />
                    <text x="0" y="27" textAnchor="middle" fontSize="6.5" fill="#ffedd5" fontWeight="bold" letterSpacing="0.8">
                      WEST · SUNSET
                    </text>
                  </g>
                )}

                {/* 3. Midday Overhead Sun */}
                {sunTime === "noon" && (
                  <g transform="translate(210, 42)" pointerEvents="none">
                    <circle cx="0" cy="0" r="24" fill="#fbbf24" opacity="0.16" />
                    <circle cx="0" cy="0" r="14" fill="#fbbf24" opacity="0.32" />
                    <circle cx="0" cy="0" r="8" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
                    <line x1="0" y1="11" x2="0" y2="22" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="2,2" />
                    <line x1="-8" y1="8" x2="-16" y2="16" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="2,2" />
                    <line x1="8" y1="8" x2="16" y2="16" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="2,2" />
                    <rect x="-44" y="24" width="88" height="15" rx="3" fill="#202523" opacity="0.88" />
                    <text x="0" y="35" textAnchor="middle" fontSize="6.5" fill="#fef9c3" fontWeight="bold" letterSpacing="0.8">
                      OVERHEAD · NOON
                    </text>
                  </g>
                )}

                {/* Highlight Pulse Rings on Active Amenity */}
                {AMENITIES.map((a) => {
                  const isActive = activeAmenity?.letter === a.letter;
                  if (!isActive) return null;
                  return (
                    <g key={`pulse-${a.letter}`} pointerEvents="none">
                      <circle
                        cx={a.tx}
                        cy={a.ty}
                        r="24"
                        fill="none"
                        stroke="#c9a96b"
                        strokeWidth="2.5"
                        opacity="0.8"
                        className="mp-pulse-ring"
                      />
                      <circle
                        cx={a.tx}
                        cy={a.ty}
                        r="11"
                        fill={a.themeColor}
                        stroke="#fff"
                        strokeWidth="2"
                      />
                      <text
                        x={a.tx}
                        y={a.ty + 3.8}
                        textAnchor="middle"
                        fontSize="8"
                        fill="#fff"
                        fontWeight="700"
                      >
                        {a.letter}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
