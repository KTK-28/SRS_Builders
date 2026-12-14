
"use client";

import React, { useState } from "react";

export interface RoomSpec {
  id: string;
  name: string;
  floor: "ground" | "first";
  dims: string;
  approxSqFt: number;
  vastu: string;
  category: "living" | "bedroom" | "kitchen" | "outdoor" | "utility";
  features: string[];
}

export const ROOMS_GROUND: RoomSpec[] = [
  {
    id: "g-parking",
    name: "Covered Car Porch & Driveway",
    floor: "ground",
    dims: "11'6\" × 15'8\"",
    approxSqFt: 180,
    vastu: "North-West Front / Easy street access",
    category: "outdoor",
    features: [
      "Heavy-duty anti-skid paver tiles",
      "Dedicated SUV parking bay",
      "Direct covered passage into foyer",
      "EV charging conduit point ready",
    ],
  },
  {
    id: "g-garden",
    name: "Front Landscape Garden",
    floor: "ground",
    dims: "13'0\" × 4'0\"",
    approxSqFt: 52,
    vastu: "North-East / Auspicious Ishanya greenery",
    category: "outdoor",
    features: [
      "Natural turf with ornamental flora",
      "Direct morning sunlight exposure (East)",
      "Enhances entrance curb appeal",
      "Concealed drip irrigation line",
    ],
  },
  {
    id: "g-foyer",
    name: "Entrance Foyer",
    floor: "ground",
    dims: "4'6\" Wide",
    approxSqFt: 45,
    vastu: "East Facing Main Entrance (Purva)",
    category: "living",
    features: [
      "Grand teak wood entrance door",
      "Shoe console niche",
      "Decorative wall paneling with LED backlight",
      "Video doorbell & intercom provision",
    ],
  },
  {
    id: "g-drawing",
    name: "Formal Drawing Room",
    floor: "ground",
    dims: "12'0\" × 10'6\"",
    approxSqFt: 126,
    vastu: "East Front / Abundant morning sunlight",
    category: "living",
    features: [
      "Italian marble finish vitrified flooring",
      "Designer false ceiling with cove LED lighting",
      "Large picture window overlooking front garden",
      "Separate formal guest reception zone",
    ],
  },
  {
    id: "g-puja",
    name: "Puja Room",
    floor: "ground",
    dims: "Dedicated Niche",
    approxSqFt: 20,
    vastu: "North-East (Ishanya Kon) / Auspicious",
    category: "living",
    features: [
      "Marble carved backdrop space",
      "Dedicated diya & incense shelf",
      "East-facing prayer orientation",
      "Soft ambient spotlighting",
    ],
  },
  {
    id: "g-passage",
    name: "Central Circulation Passage",
    floor: "ground",
    dims: "4'0\" Wide",
    approxSqFt: 48,
    vastu: "Seamless East-West airflow",
    category: "living",
    features: [
      "Seamless transition between formal & family spaces",
      "Wash basin vanity placement",
      "Concealed storage cabinet",
      "Flush door architraves",
    ],
  },
  {
    id: "g-kitchen",
    name: "Modular Kitchen",
    floor: "ground",
    dims: "7'2\" × 10'3\"",
    approxSqFt: 74,
    vastu: "South-East (Agni Kon) / Optimal Cooking Vastu",
    category: "kitchen",
    features: [
      "Granite counter with twin SS sink",
      "Chimney ducting & hob layout",
      "East-facing cooking stove orientation",
      "Dedicated water purifier & fridge points",
    ],
  },
  {
    id: "g-stairs",
    name: "Architectural Staircase",
    floor: "ground",
    dims: "7'6\" × 10'2\"",
    approxSqFt: 76,
    vastu: "South / Clockwise ascending steps",
    category: "utility",
    features: [
      "Elegantly curved dog-legged design",
      "Toughened glass & SS handrails",
      "Under-stair smart storage space",
      "Footlight illumination ready",
    ],
  },
  {
    id: "g-lobby",
    name: "Family Living & Dining Lounge",
    floor: "ground",
    dims: "14'9\" × 14'11\"",
    approxSqFt: 220,
    vastu: "Brahmasthan / Central vibrant heart of home",
    category: "living",
    features: [
      "Spacious 6-seater dining table zone",
      "Direct connectivity to kitchen & bedrooms",
      "Double-height feeling with staircase vista",
      "Split AC point provision",
    ],
  },
  {
    id: "g-master-bed",
    name: "Ground Floor Master Bedroom",
    floor: "ground",
    dims: "14'0\" × 12'6\"",
    approxSqFt: 175,
    vastu: "South-West (Nairutya) / Master Strength & Rest",
    category: "bedroom",
    features: [
      "Laminated wooden flooring",
      "Full-height wardrobe recess",
      "King-size bed layout with side nightstands",
      "Rear garden & utility ventilation window",
    ],
  },
  {
    id: "g-toilet",
    name: "Master Bathroom & Toilet",
    floor: "ground",
    dims: "9'11\" × 7'6\"",
    approxSqFt: 74,
    vastu: "West zone / Proper drainage orientation",
    category: "utility",
    features: [
      "Full-height designer ceramic wall tiles",
      "Glass shower partition area",
      "Wall-hung commode with concealed cistern",
      "Premium Grohe/Kohler brassware fittings",
    ],
  },
  {
    id: "g-utility",
    name: "Rear Utility & OTS Cutout",
    floor: "ground",
    dims: "10'6\" × 4'0\"",
    approxSqFt: 42,
    vastu: "North-West open ventilation shaft",
    category: "utility",
    features: [
      "Washing machine water inlet/outlet",
      "Open-to-sky natural cross breeze",
      "Outdoor wash sink provision",
      "Weather-resistant louvers",
    ],
  },
];

export const ROOMS_FIRST: RoomSpec[] = [
  {
    id: "f-terrace-covered",
    name: "Covered Sit-Out Terrace (C. Terrace)",
    floor: "first",
    dims: "11'6\" × 9'3\"",
    approxSqFt: 106,
    vastu: "North-West open sky canopy",
    category: "outdoor",
    features: [
      "Weatherproof shaded pergola roof",
      "Evening leisure & family tea zone",
      "Potted plants & deck seating area",
      "Soft exterior wall sconces",
    ],
  },
  {
    id: "f-balcony",
    name: "Front Scenic Balcony",
    floor: "first",
    dims: "4'6\" Wide",
    approxSqFt: 46,
    vastu: "East Facing / Fresh morning breeze",
    category: "outdoor",
    features: [
      "Toughened glass safety railing",
      "Panoramic avenue street vista",
      "Weatherproof wooden ceiling finish",
      "Outdoor coffee table seating",
    ],
  },
  {
    id: "f-bed2",
    name: "Bedroom 2 (Front Master Suite)",
    floor: "first",
    dims: "12'0\" × 12'3\"",
    approxSqFt: 147,
    vastu: "North-East / Refreshing front elevation",
    category: "bedroom",
    features: [
      "Direct sliding glass access to front balcony",
      "Full-length wardrobe niche",
      "Work desk / vanity setup",
      "Wooden floor finish",
    ],
  },
  {
    id: "f-passage",
    name: "Upper Lounge Passage",
    floor: "first",
    dims: "4'0\" Wide",
    approxSqFt: 44,
    vastu: "Central upstairs corridor",
    category: "living",
    features: [
      "Connecting both upper suites smoothly",
      "Linen closet storage nook",
      "Night-time path lighting",
      "Direct terrace access door",
    ],
  },
  {
    id: "f-terrace-open",
    name: "Open Cutout Terrace",
    floor: "first",
    dims: "7'2\" × 9'1\"",
    approxSqFt: 65,
    vastu: "Open ventilation shaft",
    category: "outdoor",
    features: [
      "Stairwell natural sky lighting",
      "Rainwater diversion system",
      "Safety parapet wall",
      "Fresh air circulation well",
    ],
  },
  {
    id: "f-stairs",
    name: "Upper Stairwell Landing",
    floor: "first",
    dims: "7'10\" × 11'1\"",
    approxSqFt: 86,
    vastu: "South zone vertical spine",
    category: "utility",
    features: [
      "Curved designer landing",
      "Rooftop terrace access staircase",
      "Large wall for family gallery",
      "Skylight illumination point",
    ],
  },
  {
    id: "f-toilet-front",
    name: "Suite 2 Bath & Dressing Room",
    floor: "first",
    dims: "6'3\" × 13'0\"",
    approxSqFt: 81,
    vastu: "East-Central / Private bath orientation",
    category: "utility",
    features: [
      "Walk-in closet dressing area",
      "Large vanity counter with mirror backlighting",
      "Premium shower enclosure",
      "Hot water solar geyser line",
    ],
  },
  {
    id: "f-bed3",
    name: "Bedroom 3 (Rear Private Suite)",
    floor: "first",
    dims: "14'0\" × 11'6\"",
    approxSqFt: 161,
    vastu: "South-West / Quiet sanctuary",
    category: "bedroom",
    features: [
      "Private and quiet rear garden vista",
      "Walk-in dressing space",
      "TV unit & study console",
      "Premium vitrified tiles",
    ],
  },
  {
    id: "f-toilet-rear",
    name: "Suite 3 Bathroom & Toilet",
    floor: "first",
    dims: "9'11\" × 7'6\"",
    approxSqFt: 74,
    vastu: "West zone / Vertical plumbing alignment",
    category: "utility",
    features: [
      "Mirror alignment with Ground floor bath for easy plumbing",
      "Anti-skid matte porcelain tiles",
      "Exhaust shaft connectivity",
      "Concealed sanitaryware",
    ],
  },
];

export const ROOMS_WEST_GROUND: RoomSpec[] = [
  {
    id: "w-g-parking",
    name: "Covered Car Porch & Driveway",
    floor: "ground",
    dims: "10'8\" × 15'6\"",
    approxSqFt: 165,
    vastu: "North-West Front / Direct 40 Ft Road Access",
    category: "outdoor",
    features: [
      "Heavy-duty anti-skid charcoal paver tiles",
      "Dedicated sedan & SUV parking bay",
      "Direct stepped entry to Foyer and Lobby vestibule",
      "EV charging conduit point ready",
    ],
  },
  {
    id: "w-g-garden",
    name: "Front Landscape Garden",
    floor: "ground",
    dims: "13'1\" × 4'0\"",
    approxSqFt: 52,
    vastu: "South-West Front Lawn / Welcoming greenery",
    category: "outdoor",
    features: [
      "Natural turf border overlooking 40 ft Spine Road",
      "Evening sunset warmth & curb appeal",
      "Architectural column verandah backdrop",
      "Concealed drip irrigation line",
    ],
  },
  {
    id: "w-g-foyer",
    name: "Entrance Foyer",
    floor: "ground",
    dims: "4'6\" Wide",
    approxSqFt: 45,
    vastu: "West Facing Main Entrance (Paschim)",
    category: "living",
    features: [
      "Raised verandah porch with side steps from driveway",
      "Double architectural columns framing garden",
      "Grand double-leaf entrance door into Drawing Room",
      "Video doorbell & intercom provision",
    ],
  },
  {
    id: "w-g-drawing",
    name: "Formal Drawing Room",
    floor: "ground",
    dims: "13'0\" × 10'6\"",
    approxSqFt: 137,
    vastu: "West Front / Bright afternoon & sunset light",
    category: "living",
    features: [
      "L-shaped luxury sectional seating & TV feature wall",
      "Italian marble finish vitrified flooring",
      "Large picture window overlooking front garden",
      "Wide open arch connection into central Lobby",
    ],
  },
  {
    id: "w-g-lobby",
    name: "Family Living & Dining Lobby",
    floor: "ground",
    dims: "18'0\" × 14'6\"",
    approxSqFt: 261,
    vastu: "Brahmasthan / Expansive central social hub",
    category: "living",
    features: [
      "Grand 18 ft wide living & 6-seater dining lounge",
      "Framed by sweeping curved architectural staircase",
      "Direct stepped side entry from Car Porch",
      "Seamless open flow to Kitchen & Drawing Room",
    ],
  },
  {
    id: "w-g-stairs",
    name: "Sweeping Curved Staircase",
    floor: "ground",
    dims: "Curved Open-Well",
    approxSqFt: 75,
    vastu: "South / Clockwise graceful curve",
    category: "utility",
    features: [
      "Signature radial curved fan steps around Dining zone",
      "Designer glass & SS balustrades",
      "Architectural focal centerpiece in Lobby",
      "Step footlight illumination provision",
    ],
  },
  {
    id: "w-g-toilet",
    name: "Master Bathroom & Toilet",
    floor: "ground",
    dims: "6'0\" × 9'9\"",
    approxSqFt: 59,
    vastu: "North-West Zone / Dedicated wet area",
    category: "utility",
    features: [
      "Anti-skid matte stone tiles",
      "Separated shower/tub zone & wall-hung commode",
      "Vanity counter with backlit mirror",
      "Direct access to walk-in Dressing & Lobby",
    ],
  },
  {
    id: "w-g-dress",
    name: "Walk-In Dressing Room",
    floor: "ground",
    dims: "6'0\" × 7'6\"",
    approxSqFt: 45,
    vastu: "North-West / Connected Master Suite buffer",
    category: "utility",
    features: [
      "Full-height modular wardrobe wall",
      "Private buffer connecting Master Bedroom & Toilet",
      "Warm recessed ceiling lighting",
      "Dedicated mirror & grooming vanity niche",
    ],
  },
  {
    id: "w-g-bed",
    name: "Ground Floor Master Bedroom",
    floor: "ground",
    dims: "14'6\" × 11'8\"",
    approxSqFt: 169,
    vastu: "North-East / Rear Quiet Sanctuary",
    category: "bedroom",
    features: [
      "Chamfered corner double-entry into Lobby",
      "Full-height slatted wall wardrobe",
      "King-size bed orientation with ornate rug & TV wall",
      "Rear Utility shaft ventilation window",
    ],
  },
  {
    id: "w-g-utility",
    name: "Rear Open Utility / OTS",
    floor: "ground",
    dims: "11'5\" × 3'3\"",
    approxSqFt: 37,
    vastu: "East Rear / Morning light & airflow shaft",
    category: "utility",
    features: [
      "Open-to-sky ventilation & morning light well",
      "Washing machine plumbing & drain points",
      "Natural cross-ventilation for rear suite",
      "Weather-resistant safety louvers",
    ],
  },
  {
    id: "w-g-kitchen",
    name: "Modular Kitchen",
    floor: "ground",
    dims: "9'5\" × 12'0\"",
    approxSqFt: 113,
    vastu: "South-East (Agni Kon) / Ideal Vastu Placement",
    category: "kitchen",
    features: [
      "Spacious 9'5\" × 12'0\" L-shaped granite counter",
      "East-facing cooking hob orientation (Agni Kon)",
      "Wide arch opening directly into Dining Lobby",
      "Dedicated fridge, chimney & RO points",
    ],
  },
];

export const ROOMS_WEST_FIRST: RoomSpec[] = [
  {
    id: "w-f-terrace-covered",
    name: "Covered Sit-Out Terrace (C. Terrace)",
    floor: "first",
    dims: "10'6\" × 9'3\"",
    approxSqFt: 97,
    vastu: "North-West Evening Sit-Out Canopy",
    category: "outdoor",
    features: [
      "Seamless marble sit-out verandah above Car Porch",
      "Evening sunset views over the 40 ft Spine Road",
      "Walkout connection to Front Scenic Balcony",
      "Outdoor lounge seating & warm facade lighting",
    ],
  },
  {
    id: "w-f-balcony",
    name: "Front Scenic Balcony",
    floor: "first",
    dims: "4'6\" Wide",
    approxSqFt: 42,
    vastu: "West Facing / Breezy sunset views",
    category: "outdoor",
    features: [
      "Direct access from Bedroom 2 front door",
      "Glass & parapet railing overlooking front garden",
      "Open flow into Covered Sit-Out Terrace",
      "Planter ledge & ambient wall lights",
    ],
  },
  {
    id: "w-f-bed2",
    name: "Bedroom 2 (Front Master Suite)",
    floor: "first",
    dims: "12'0\" × 12'11\"",
    approxSqFt: 155,
    vastu: "South-West / Front Suite Sanctuary",
    category: "bedroom",
    features: [
      "Full-height slatted wardrobe along right wall",
      "King-size bed orientation with ornate rug",
      "Direct access door to Front Balcony & Terrace",
      "Attached Suite 2 Bathroom & Vanity",
    ],
  },
  {
    id: "w-f-toilet-front",
    name: "Suite 2 Bathroom & Toilet",
    floor: "first",
    dims: "10'6\" × 5'5\"",
    approxSqFt: 57,
    vastu: "North-West Zone / Attached to Bed 2",
    category: "utility",
    features: [
      "Wide L-format stone-tiled luxury washroom",
      "Backlit vanity washbasin counter",
      "Wall-hung commode & separate shower area",
      "Private inward door opening from Bedroom 2",
    ],
  },
  {
    id: "w-f-toilet-rear",
    name: "Suite 3 Bathroom & Toilet",
    floor: "first",
    dims: "6'0\" × 11'1\"",
    approxSqFt: 67,
    vastu: "North-West / Stacked plumbing alignment",
    category: "utility",
    features: [
      "Aligned vertically above Ground floor Dressing & Bath",
      "Stone checkerboard anti-skid tiles",
      "Dedicated vanity washbasin & shower zone",
      "Direct access into Rear Bedroom 3",
    ],
  },
  {
    id: "w-f-lobby",
    name: "Upper Lounge Lobby",
    floor: "first",
    dims: "7'11\" × 13'6\"",
    approxSqFt: 107,
    vastu: "Brahmasthan / Central upstairs gallery",
    category: "living",
    features: [
      "Overlooks double-height dining void below",
      "Connects both upstairs Suites & Open Terrace",
      "Bright marble gallery with natural skylight",
      "Chamfered corner entry into Rear Suite",
    ],
  },
  {
    id: "w-f-stairs",
    name: "Curved Staircase Void (DN)",
    floor: "first",
    dims: "Double-Height Void",
    approxSqFt: 75,
    vastu: "South-East / Flowing spiral descent",
    category: "utility",
    features: [
      "Curved architectural void looking down to Dining Lobby",
      "Radial sweeping descent (DN) steps",
      "Toughened glass balcony balustrade",
      "Feature chandelier vertical drop point",
    ],
  },
  {
    id: "w-f-terrace-open",
    name: "Open Cutout Terrace & Roof Stair",
    floor: "first",
    dims: "9'5\" × 12'0\"",
    approxSqFt: 113,
    vastu: "South-East (Agni Kon) / Morning sunrise deck",
    category: "outdoor",
    features: [
      "Spacious open-to-sky sunrise terrace above Kitchen",
      "Integrated staircase flight ascending to rooftop (UP)",
      "Direct inward entry door from Upper Lobby",
      "Safety parapet & rainwater outlet",
    ],
  },
  {
    id: "w-f-bed3",
    name: "Bedroom 3 (Rear Private Suite)",
    floor: "first",
    dims: "14'6\" × 11'8\"",
    approxSqFt: 169,
    vastu: "North-East / Quiet rear morning light",
    category: "bedroom",
    features: [
      "Identical grand layout above Ground Master Suite",
      "Full-height slatted wall wardrobe",
      "Chamfered entry door into Upper Lobby",
      "Rear OTS shaft ventilation windows",
    ],
  },
];

const ALL_VFP_ROOMS = [...ROOMS_GROUND, ...ROOMS_FIRST, ...ROOMS_WEST_GROUND, ...ROOMS_WEST_FIRST];

function roomActionProps(id: string, onSelect: (id: string) => void) {
  const room = ALL_VFP_ROOMS.find((r) => r.id === id);
  return {
    role: "button" as const,
    tabIndex: 0,
    "aria-label": room ? `${room.name} (${room.dims})` : id,
    onClick: () => onSelect(id),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect(id);
      }
    },
  };
}

export function VillaFloorPlanExplorer() {
  const [facingCollection, setFacingCollection] = useState<"east" | "west">("east");
  const [activeFloor, setActiveFloor] = useState<"ground" | "first" | "dual">("ground");
  const [selectedRoomId, setSelectedRoomId] = useState<string>("g-drawing");

  const isWest = facingCollection === "west";
  const allRooms = isWest
    ? [...ROOMS_WEST_GROUND, ...ROOMS_WEST_FIRST]
    : [...ROOMS_GROUND, ...ROOMS_FIRST];
  const currentRooms =
    activeFloor === "dual"
      ? allRooms
      : isWest
        ? activeFloor === "first"
          ? ROOMS_WEST_FIRST
          : ROOMS_WEST_GROUND
        : activeFloor === "first"
          ? ROOMS_FIRST
          : ROOMS_GROUND;
  const selectedRoom = allRooms.find((r) => r.id === selectedRoomId) || currentRooms[0];

  const handleSelectCollection = (facing: "east" | "west") => {
    setFacingCollection(facing);
    if (facing === "east") {
      setSelectedRoomId(activeFloor === "first" ? "f-bed2" : "g-drawing");
    } else {
      setSelectedRoomId(activeFloor === "first" ? "w-f-bed2" : "w-g-drawing");
    }
  };

  return (
    <section className="vfp-section" id="villa-floor-plan">
      {/* Top-Level Villa Facing Collection Selector */}
      <div className="vfp-collection-bar" role="tablist" aria-label="Villa facing collection">
        <button
          role="tab"
          aria-selected={facingCollection === "east"}
          className={`vfp-collection-btn ${facingCollection === "east" ? "active" : ""}`}
          onClick={() => handleSelectCollection("east")}
        >
          <span className="vfp-collection-icon">🌅</span>
          <span className="vfp-collection-copy">
            <strong>25 × 50 East-Facing Villa</strong>
            <small>Plots 46–62 · G + 1 Plan (2,035 Sq.Ft.)</small>
          </span>
        </button>

        <button
          role="tab"
          aria-selected={facingCollection === "west"}
          className={`vfp-collection-btn ${facingCollection === "west" ? "active" : ""}`}
          onClick={() => handleSelectCollection("west")}
        >
          <span className="vfp-collection-icon">🌇</span>
          <span className="vfp-collection-copy">
            <strong>25 × 50 West-Facing Villa</strong>
            <small>Plots 1–35 · G + 1 Plan (2,035 Sq.Ft.)</small>
          </span>
        </button>
      </div>

      {/* Section Header */}
      <div className="vfp-header">
        <div className="vfp-header-text">
          <span className="vfp-eyebrow">Architectural Blueprint · Sai Aashiyana</span>
          <h2>
            {isWest
              ? "25 × 50 West-Facing Luxury Villa Plan"
              : "25 × 50 East-Facing Luxury Villa Plan"}
          </h2>
          <p className="vfp-subtitle">
            {isWest
              ? "Custom-engineered G + 1 villa for West-Facing plots (Plots 1–35 along the 40 ft main road). Features South-East Agni Kon Kitchen, double-height curved stairwell void, 18 ft wide Lobby & dual Terraces."
              : "Custom-engineered for East-Facing plots (Plots 46–62). Pure architectural vector layout with accurate room dimensions, Vastu alignments, and lifestyle specifications."}
          </p>
        </div>

        {/* Floor Switcher Buttons */}
        <div className="vfp-floor-toggle" role="group" aria-label="Floor level selection">
          <button
            className={`vfp-toggle-btn ${activeFloor === "ground" ? "active" : ""}`}
            onClick={() => {
              setActiveFloor("ground");
              setSelectedRoomId(isWest ? "w-g-drawing" : "g-drawing");
            }}
          >
            <span className="vfp-toggle-icon">🏡</span>
            Ground Floor Plan
          </button>
          <button
            className={`vfp-toggle-btn ${activeFloor === "first" ? "active" : ""}`}
            onClick={() => {
              setActiveFloor("first");
              setSelectedRoomId(isWest ? "w-f-bed2" : "f-bed2");
            }}
          >
            <span className="vfp-toggle-icon">🏢</span>
            First Floor Plan
          </button>
          <button
            className={`vfp-toggle-btn ${activeFloor === "dual" ? "active" : ""}`}
            onClick={() => {
              setActiveFloor("dual");
            }}
          >
            <span className="vfp-toggle-icon">📑</span>
            Both Floors (Dual View)
          </button>
        </div>
      </div>

      {/* Key Architectural Metric Badges (Unified across East & West 25x50 Villa Collections) */}
      <div className="vfp-metrics-bar">
        <div className="vfp-metric-card">
          <span className="vfp-metric-label">Plot Dimensions</span>
          <strong className="vfp-metric-val">25&apos; × 50&apos;</strong>
          <span className="vfp-metric-sub">1,250 Sq.Ft. Parcel</span>
        </div>
        <div className="vfp-metric-card">
          <span className="vfp-metric-label">Built-up Area</span>
          <strong className="vfp-metric-val">2,035.00 Sq.Ft.</strong>
          <span className="vfp-metric-sub">G + 1 Luxury Villa</span>
        </div>
        <div className="vfp-metric-card">
          <span className="vfp-metric-label">Carpet Area</span>
          <strong className="vfp-metric-val">1,387.00 Sq.Ft.</strong>
          <span className="vfp-metric-sub">Net Usable Living Area</span>
        </div>
        <div className="vfp-metric-card">
          <span className="vfp-metric-label">Orientation & Vastu</span>
          <strong className="vfp-metric-val" style={{ color: isWest ? "#c2410c" : "#b45309" }}>
            {isWest ? "West-Facing" : "East-Facing"}
          </strong>
          <span className="vfp-metric-sub">
            {isWest ? "Paschim Vastu Compliant" : "Purva Vastu Compliant"}
          </span>
        </div>
        <div className="vfp-metric-card">
          <span className="vfp-metric-label">Configuration</span>
          <strong className="vfp-metric-val">3 BHK + Lounge</strong>
          <span className="vfp-metric-sub">
            {isWest ? "Dress · Garden · Porch · Terrace" : "Puja · Garden · Porch · Terrace"}
          </span>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="vfp-studio">
        {/* Left Column: Pure Architectural Vector Floor Plan Canvas */}
        <div className="vfp-canvas-card">
          <div className="vfp-canvas-head">
            <div className="vfp-canvas-title">
              <span className="vfp-badge-dot" />
              <strong>
                {isWest
                  ? activeFloor === "ground"
                    ? "GROUND FLOOR PLAN (25' × 50' WEST FACING)"
                    : activeFloor === "first"
                      ? "FIRST FLOOR PLAN (25' × 50' WEST FACING)"
                      : "GROUND & FIRST FLOOR PLANS (25' × 50' WEST FACING)"
                  : activeFloor === "ground"
                    ? "GROUND FLOOR PLAN (25' × 50' EAST FACING)"
                    : activeFloor === "first"
                      ? "FIRST FLOOR PLAN (25' × 50' EAST FACING)"
                      : "GROUND & FIRST FLOOR PLANS (DUAL ARCHITECTURAL VIEW)"}
              </strong>
            </div>
            <span className="vfp-canvas-hint">Tap any room or space to inspect dimensions & Vastu</span>
          </div>

          <div className="vfp-canvas-body">
            {activeFloor === "dual" ? (
              /* Dual Side-by-Side View */
              <div className="vfp-dual-wrap">
                <div className="vfp-dual-pane">
                  <div className="vfp-pane-label">Ground Floor Plan</div>
                  {isWest ? (
                    <WestGroundFloorSVG selectedId={selectedRoomId} onSelect={setSelectedRoomId} />
                  ) : (
                    <GroundFloorSVG selectedId={selectedRoomId} onSelect={setSelectedRoomId} />
                  )}
                </div>
                <div className="vfp-dual-pane">
                  <div className="vfp-pane-label">First Floor Plan</div>
                  {isWest ? (
                    <WestFirstFloorSVG selectedId={selectedRoomId} onSelect={setSelectedRoomId} />
                  ) : (
                    <FirstFloorSVG selectedId={selectedRoomId} onSelect={setSelectedRoomId} />
                  )}
                </div>
              </div>
            ) : activeFloor === "ground" ? (
              /* Single Focused Ground Floor */
              <div className="vfp-focused-wrap">
                {isWest ? (
                  <WestGroundFloorSVG selectedId={selectedRoomId} onSelect={setSelectedRoomId} />
                ) : (
                  <GroundFloorSVG selectedId={selectedRoomId} onSelect={setSelectedRoomId} />
                )}
              </div>
            ) : (
              /* Single Focused First Floor */
              <div className="vfp-focused-wrap">
                {isWest ? (
                  <WestFirstFloorSVG selectedId={selectedRoomId} onSelect={setSelectedRoomId} />
                ) : (
                  <FirstFloorSVG selectedId={selectedRoomId} onSelect={setSelectedRoomId} />
                )}
              </div>
            )}
          </div>

          <div className="vfp-canvas-foot">
            <span className="vfp-foot-note">
              {isWest
                ? "✦ Orientation: West 40 ft Spine Road frontage is at the bottom · Kitchen sits in South-East (Agni Kon) at top-right"
                : "✦ Orientation: East road frontage is at the bottom · Master bedroom suite is placed in South-West (Nairutya) at top-left"}
            </span>
          </div>
        </div>

        {/* Right Column: Detailed Selected Room Inspector & Room Directory */}
        <div className="vfp-details-col">
          {/* Active Room Detailed Inspector Card */}
          {selectedRoom && (
            <div className="vfp-inspector-card">
              <div className="vfp-inspector-head">
                <span className="vfp-tag-category">{selectedRoom.category.toUpperCase()} SPACE</span>
                <h3>{selectedRoom.name}</h3>
                <span className="vfp-floor-badge">
                  {selectedRoom.floor === "ground" ? "Ground Floor" : "First Floor"}
                </span>
              </div>

              <div className="vfp-spec-grid">
                <div className="vfp-spec-box">
                  <span className="vfp-spec-lbl">Architectural Dimensions</span>
                  <strong className="vfp-spec-val">{selectedRoom.dims}</strong>
                </div>
                <div className="vfp-spec-box">
                  <span className="vfp-spec-lbl">Approx. Carpet Area</span>
                  <strong className="vfp-spec-val">~{selectedRoom.approxSqFt} Sq.Ft.</strong>
                </div>
                <div className="vfp-spec-box full-width">
                  <span className="vfp-spec-lbl">Vastu Orientation</span>
                  <strong className="vfp-spec-val" style={{ color: "#b45309" }}>
                    ✦ {selectedRoom.vastu}
                  </strong>
                </div>
              </div>

              <div className="vfp-features-block">
                <h4>Design Specifications & Amenities</h4>
                <ul className="vfp-feat-list">
                  {selectedRoom.features.map((f, idx) => (
                    <li key={idx}>
                      <span className="vfp-feat-bullet">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct WhatsApp Call to Action for this Villa */}
              <a
                href={`https://wa.me/919983933333?text=${encodeURIComponent(
                  isWest
                      ? "Hi SRS Build Ventures, I am interested in the 25x50 West-Facing Villa (Built-up 2035 sq.ft, Carpet 1387 sq.ft) on Plots 1-35 (40 ft Spine Road) at Sai Aashiyana. Please share available plot numbers, construction quotes, and floor plans."
                      : "Hi SRS Build Ventures, I am interested in the 25x50 East-Facing Villa (Built-up 2035 sq.ft, Carpet 1387 sq.ft) on Plots 46-62 at Sai Aashiyana. Please share available plot numbers, construction quotes, and floor plans."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="vfp-wa-button"
              >
                {isWest
                  ? "Enquire for 25×50 West Villa on WhatsApp →"
                  : "Enquire for 25×50 East Villa on WhatsApp →"}
              </a>
            </div>
          )}

          {/* Quick Room Selector Directory */}
          <div className="vfp-room-list-card">
            <h4>
              {isWest ? "West Villa · " : ""}
              {activeFloor === "dual"
                ? "Ground & First Floor Spaces"
                : activeFloor === "first"
                  ? "First Floor Spaces"
                  : "Ground Floor Spaces"}
            </h4>
            <div className="vfp-pills-wrap">
              {currentRooms.map((r) => {
                const isSelected = selectedRoomId === r.id;
                return (
                  <button
                    key={r.id}
                    className={`vfp-room-pill ${isSelected ? "active" : ""}`}
                    onClick={() => setSelectedRoomId(r.id)}
                  >
                    <strong>{r.name}</strong>
                    <span>{r.dims}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================================================================
   PURE ARCHITECTURAL VECTOR SVG COMPONENTS (100% CAD RECREATION)
   =================================================================== */

// GROUND FLOOR PLAN SVG — Accurate CAD Brochure Recreation (25' × 50' East Facing)
function GroundFloorSVG({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const isSel = (id: string) => selectedId === id;

  return (
    <svg
      viewBox="0 0 380 730"
      className="vfp-pure-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Rich Walnut Wood Flooring (Master Bedroom) */}
        <pattern id="vfp-wood" width="20" height="10" patternUnits="userSpaceOnUse">
          <rect width="20" height="10" fill="#8f5522" />
          <line x1="0" y1="10" x2="20" y2="10" stroke="#6f3e14" strokeWidth="0.8" />
          <line x1="10" y1="0" x2="10" y2="10" stroke="#7c4719" strokeWidth="0.7" />
        </pattern>
        {/* Dark Charcoal Driveway Pavers (Car Porch) */}
        <pattern id="vfp-paver" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#4f4d4a" />
          <line x1="0" y1="14" x2="14" y2="14" stroke="#3c3a37" strokeWidth="0.8" />
          <line x1="14" y1="0" x2="14" y2="14" stroke="#3c3a37" strokeWidth="0.8" />
        </pattern>
        {/* Deep Lush Garden Turf */}
        <pattern id="vfp-grass" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#3b5314" />
          <circle cx="2" cy="2" r="1.1" fill="#2d410d" opacity="0.7" />
          <circle cx="6" cy="6" r="1" fill="#4c691c" opacity="0.6" />
        </pattern>
        {/* Stone Checker Tile (Toilet) */}
        <pattern id="vfp-bath-tile" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#8e887f" />
          <rect x="12" width="12" height="12" fill="#7c766d" />
          <rect y="12" width="12" height="12" fill="#7c766d" />
          <rect x="12" y="12" width="12" height="12" fill="#8e887f" />
          <path d="M0,12 H24 M12,0 V24" stroke="#666058" strokeWidth="0.5" />
        </pattern>
        {/* Granite Countertop Speckle (Kitchen) */}
        <pattern id="vfp-granite" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#6d6d6b" />
          <circle cx="3" cy="4" r="0.8" fill="#525250" />
          <circle cx="7" cy="8" r="0.7" fill="#888885" />
        </pattern>
        {/* White Marble Vitrified Floor */}
        <pattern id="vfp-marble" width="36" height="36" patternUnits="userSpaceOnUse">
          <rect width="36" height="36" fill="#faf9f6" />
          <line x1="0" y1="36" x2="36" y2="36" stroke="#ece8df" strokeWidth="0.7" />
          <line x1="36" y1="0" x2="36" y2="36" stroke="#ece8df" strokeWidth="0.7" />
          <path d="M4,12 Q18,16 32,8" fill="none" stroke="#e4dfd4" strokeWidth="0.6" opacity="0.7" />
        </pattern>
        {/* Active Selection Glow */}
        <filter id="vfp-glow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#b45309" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* Main Plot Base Silhouette (Rear Top y=28 to Garden Bottom y=672; Car Porch extends to y=698) */}
      <rect x="28" y="28" width="324" height="644" fill="#faf9f6" />

      {/* ── 1. PARKING / CAR PORCH (11'6" × 15'8" — Bottom Left extending out) ── */}
      <g
        {...roomActionProps("g-parking", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-parking") ? "url(#vfp-glow)" : undefined}
      >
        <rect
          x="28"
          y="468"
          width="150"
          height="230"
          fill="url(#vfp-paver)"
          stroke={isSel("g-parking") ? "#d97706" : "none"}
          strokeWidth={isSel("g-parking") ? 2.5 : 0}
        />
        {/* Sleek Parked Sedan (Left side of Car Porch) */}
        <g transform="translate(74, 514)">
          <ellipse cx="0" cy="70" rx="28" ry="72" fill="#000" opacity="0.35" />
          {/* Main Metallic Dark Bronze/Charcoal Car Body */}
          <rect x="-25" y="0" width="50" height="136" rx="18" fill="#231f1b" stroke="#0d0b09" strokeWidth="1.2" />
          {/* Hood & Roof Highlights */}
          <path d="M -20,24 Q 0,14 20,24 L 18,98 Q 0,104 -18,98 Z" fill="#171512" />
          <rect x="-15" y="38" width="30" height="44" rx="7" fill="#3a332b" stroke="#52483c" strokeWidth="0.8" />
          {/* Windshield & Rear Glass */}
          <path d="M -17,30 Q 0,22 17,30 L 14,42 L -14,42 Z" fill="#0e1316" />
          <path d="M -14,82 L 14,82 L 16,96 Q 0,101 -16,96 Z" fill="#0e1316" />
          {/* Side Mirrors */}
          <ellipse cx="-27" cy="40" rx="3" ry="5" fill="#2b2621" />
          <ellipse cx="27" cy="40" rx="3" ry="5" fill="#2b2621" />
          {/* Headlights & Taillights */}
          <ellipse cx="-16" cy="7" rx="4.5" ry="2.2" fill="#f6e58d" opacity="0.9" />
          <ellipse cx="16" cy="7" rx="4.5" ry="2.2" fill="#f6e58d" opacity="0.9" />
          <rect x="-18" y="131" width="9" height="2.5" rx="1" fill="#c0392b" />
          <rect x="9" y="131" rx="1" width="9" height="2.5" fill="#c0392b" />
        </g>
        <text x="141" y="592" textAnchor="middle" fontSize="8" fill="#f5efe6" fontWeight="bold" letterSpacing="0.4">
          PARKING
        </text>
        <text x="141" y="603" textAnchor="middle" fontSize="6.8" fill="#d8d0c5">
          11&apos;6&quot; × 15&apos;8&quot;
        </text>
        {isSel("g-parking") && (
          <rect x="29" y="469" width="148" height="228" fill="rgba(201,169,107,0.18)" stroke="#d97706" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 2. FRONT LANDSCAPE GARDEN (13'0" × 4'0" — Bottom Right) ── */}
      <g
        {...roomActionProps("g-garden", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-garden") ? "url(#vfp-glow)" : undefined}
      >
        <rect
          x="178"
          y="618"
          width="174"
          height="54"
          fill="url(#vfp-grass)"
        />
        <text x="265" y="644" textAnchor="middle" fontSize="8.5" fill="#e9f5db" fontWeight="bold">
          GARDEN
        </text>
        <text x="265" y="656" textAnchor="middle" fontSize="7" fill="#d4e7be">
          13&apos;0&quot; × 4&apos;0&quot;
        </text>
        {isSel("g-garden") && (
          <rect x="179" y="619" width="172" height="52" fill="rgba(201,169,107,0.22)" stroke="#d97706" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 3. ENTRANCE FOYER (4'6" WIDE — Above Garden, Steps from Parking) ── */}
      <g
        {...roomActionProps("g-foyer", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-foyer") ? "url(#vfp-glow)" : undefined}
      >
        <rect x="178" y="558" width="174" height="60" fill="url(#vfp-marble)" />
        {/* 3 Entrance Steps from Car Porch up into Foyer */}
        <line x1="178" y1="558" x2="178" y2="618" stroke="#8a8275" strokeWidth="1" />
        <line x1="185" y1="558" x2="185" y2="618" stroke="#8a8275" strokeWidth="1" />
        <line x1="192" y1="558" x2="192" y2="618" stroke="#8a8275" strokeWidth="1" />
        {/* Front Foyer Columns bordering Garden */}
        <rect x="178" y="612" width="7" height="7" fill="#202523" />
        <rect x="262" y="612" width="7" height="7" fill="#202523" />
        <rect x="345" y="612" width="7" height="7" fill="#202523" />
        <text x="272" y="591" textAnchor="middle" fontSize="8" fill="#202523" fontWeight="bold">
          FOYER 4&apos;6&quot; WIDE
        </text>
        {isSel("g-foyer") && (
          <rect x="179" y="559" width="172" height="58" fill="rgba(201,169,107,0.22)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 4. FORMAL DRAWING ROOM (12'0" × 10'6") ── */}
      <g
        {...roomActionProps("g-drawing", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-drawing") ? "url(#vfp-glow)" : undefined}
      >
        <rect x="178" y="388" width="174" height="170" fill="url(#vfp-marble)" />

        {/* Slim TV Console mounted on Left Wall */}
        <rect x="182" y="454" width="10" height="58" rx="1.5" fill="#3a291a" stroke="#1f150c" strokeWidth="1" />
        <rect x="184" y="466" width="3" height="34" fill="#111" />

        {/* Large Gold/Mustard L-Shaped Sectional Sofa (Right & Top-Right against Puja) */}
        <g transform="translate(250, 422)">
          {/* Top-Left / Chaise Wing */}
          <rect x="0" y="0" width="92" height="28" rx="3" fill="#c99c4a" stroke="#8d6620" strokeWidth="1" />
          {/* Right Main Sofa Section */}
          <rect x="62" y="26" width="30" height="86" rx="3" fill="#c99c4a" stroke="#8d6620" strokeWidth="1" />
          {/* Bottom-Left Lounge Arm */}
          <rect x="0" y="88" width="64" height="24" rx="3" fill="#c99c4a" stroke="#8d6620" strokeWidth="1" />
          {/* Sofa Seat Cushion Lines & Throw Pillows */}
          <line x1="31" y1="2" x2="31" y2="26" stroke="#a67c30" strokeWidth="0.8" />
          <line x1="62" y1="2" x2="62" y2="26" stroke="#a67c30" strokeWidth="0.8" />
          <line x1="64" y1="54" x2="90" y2="54" stroke="#a67c30" strokeWidth="0.8" />
          <line x1="64" y1="84" x2="90" y2="84" stroke="#a67c30" strokeWidth="0.8" />
          <rect x="70" y="7" width="13" height="11" rx="2" fill="#e6c47e" transform="rotate(20, 76, 12)" />
          <rect x="37" y="7" width="13" height="11" rx="2" fill="#e6c47e" transform="rotate(-15, 43, 12)" />
          {/* Square Dark Coffee Table with Glass/Center Decor inside L */}
          <rect x="14" y="40" width="36" height="36" rx="3" fill="#2b2118" stroke="#140e09" strokeWidth="1.2" />
          <circle cx="32" cy="58" r="5" fill="#d9cbb8" opacity="0.8" />
          {/* Dark Side Table / Planter at Bottom-Right Corner */}
          <rect x="66" y="109" width="23" height="13" rx="2" fill="#1e2421" />
        </g>

        {/* Double Main Entrance Door at Bottom-Left of Drawing Room (from Foyer) */}
        <path d="M 196,558 A 24,24 0 0,1 220,534" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <path d="M 244,558 A 24,24 0 0,0 220,534" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <line x1="196" y1="558" x2="196" y2="534" stroke="#6d4c2f" strokeWidth="1.5" />
        <line x1="244" y1="558" x2="244" y2="534" stroke="#6d4c2f" strokeWidth="1.5" />

        <text x="214" y="414" textAnchor="middle" fontSize="7" fill="#202523" fontWeight="bold">
          DRAWING ROOM
        </text>
        <text x="214" y="424" textAnchor="middle" fontSize="6.5" fill="#666">
          12&apos;0&quot; × 10&apos;6&quot;
        </text>

        {isSel("g-drawing") && (
          <rect x="179" y="389" width="172" height="168" fill="rgba(201,169,107,0.18)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 5. PUJA NICHE (North-East of Drawing Room, Top-Right Wall) ── */}
      <g
        {...roomActionProps("g-puja", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-puja") ? "url(#vfp-glow)" : undefined}
      >
        <rect
          x="262"
          y="388"
          width="88"
          height="24"
          fill="#fbf6eb"
          stroke={isSel("g-puja") ? "#b45309" : "#9a8a73"}
          strokeWidth={isSel("g-puja") ? 2 : 1}
        />
        <text x="306" y="403" textAnchor="middle" fontSize="7" fill="#7a531a" fontWeight="bold" letterSpacing="0.8">
          PUJA
        </text>
      </g>

      {/* ── 6. 4'0" WIDE PASSAGE (Between Kitchen & Drawing Room) ── */}
      <g
        {...roomActionProps("g-passage", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-passage") ? "url(#vfp-glow)" : undefined}
      >
        <rect x="125" y="388" width="53" height="122" fill="url(#vfp-marble)" />
        {/* Passage Entrance Double Door Swing & Steps to Parking */}
        <path d="M 127,484 A 24,24 0 0,0 151,460" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <path d="M 176,484 A 24,24 0 0,1 151,460" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        {/* Two Steps down to Car Porch */}
        <line x1="125" y1="494" x2="178" y2="494" stroke="#666" strokeWidth="1" />
        <line x1="125" y1="502" x2="178" y2="502" stroke="#666" strokeWidth="1" />
        <line x1="125" y1="510" x2="178" y2="510" stroke="#202523" strokeWidth="2.5" />

        <text x="151" y="420" textAnchor="middle" fontSize="6.5" fill="#202523" fontWeight="bold">
          4&apos;0&quot; WIDE
        </text>
        <text x="151" y="430" textAnchor="middle" fontSize="6.5" fill="#444" fontWeight="600">
          PASSAGE
        </text>

        {isSel("g-passage") && (
          <rect x="126" y="389" width="51" height="120" fill="rgba(201,169,107,0.22)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 7. MODULAR KITCHEN (7'2" × 10'3" — Left Middle) ── */}
      <g
        {...roomActionProps("g-kitchen", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-kitchen") ? "url(#vfp-glow)" : undefined}
      >
        <rect x="28" y="334" width="97" height="134" fill="#f5f3ee" />
        {/* Granite L/U Countertop along Left & Bottom Walls */}
        <path
          d="M 28,334 L 54,334 L 54,442 L 125,442 L 125,468 L 28,468 Z"
          fill="url(#vfp-granite)"
          stroke="#444"
          strokeWidth="0.8"
        />
        {/* 3-Burner Built-in Hob on Bottom Counter */}
        <rect x="64" y="446" width="44" height="18" rx="2" fill="#2d3436" stroke="#b2bec3" strokeWidth="0.7" />
        <circle cx="74" cy="455" r="3.5" fill="#636e72" stroke="#dfe6e9" strokeWidth="0.6" />
        <circle cx="86" cy="455" r="3" fill="#636e72" stroke="#dfe6e9" strokeWidth="0.6" />
        <circle cx="98" cy="455" r="3.5" fill="#636e72" stroke="#dfe6e9" strokeWidth="0.6" />
        {/* SS Sink on Left Counter */}
        <rect x="33" y="370" width="17" height="32" rx="2" fill="#b2bec3" stroke="#636e72" strokeWidth="0.7" />
        <rect x="35" y="373" width="13" height="12" fill="#dfe6e9" />
        <rect x="35" y="388" width="13" height="12" fill="#dfe6e9" />

        <text x="86" y="390" textAnchor="middle" fontSize="8" fill="#202523" fontWeight="bold">
          KITCHEN
        </text>
        <text x="86" y="401" textAnchor="middle" fontSize="6.8" fill="#666">
          7&apos;2&quot; × 10&apos;3&quot;
        </text>

        {isSel("g-kitchen") && (
          <rect x="29" y="335" width="95" height="132" fill="rgba(201,169,107,0.22)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 8 & 9. LOBBY / DINING & CURVED ARCHITECTURAL STAIRCASE ── */}
      {/* Open Lobby Base (14'9" × 14'11" — avoids overlapping Kitchen top below y=334) */}
      <g
        {...roomActionProps("g-lobby", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-lobby") ? "url(#vfp-glow)" : undefined}
      >
        <path d="M 28,190 H 352 V 388 H 125 V 334 H 28 Z" fill="url(#vfp-marble)" />

        {/* Vertical 6-Seater Luxury Dining Table (Right Side of Lobby) */}
        <g transform="translate(284, 286)">
          {/* Top & Bottom Head Chairs */}
          <rect x="-12" y="-56" width="24" height="14" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          <rect x="-12" y="42" width="24" height="14" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          {/* Left 2 Chairs */}
          <rect x="-36" y="-28" width="14" height="22" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          <rect x="-36" y="6" width="14" height="22" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          {/* Right 2 Chairs */}
          <rect x="22" y="-28" width="14" height="22" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          <rect x="22" y="6" width="14" height="22" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          {/* Table Frame & Gold/Marble Centerpiece Top */}
          <rect x="-22" y="-42" width="44" height="84" rx="3" fill="#2d241c" stroke="#16110d" strokeWidth="1.2" />
          <rect x="-16" y="-36" width="32" height="72" rx="2" fill="#c7b28a" />
          {/* Subtle Dining Plates */}
          <circle cx="-8" cy="-18" r="4.5" fill="#faf7f0" stroke="#9c8a73" strokeWidth="0.6" />
          <circle cx="8" cy="-18" r="4.5" fill="#faf7f0" stroke="#9c8a73" strokeWidth="0.6" />
          <circle cx="-8" cy="18" r="4.5" fill="#faf7f0" stroke="#9c8a73" strokeWidth="0.6" />
          <circle cx="8" cy="18" r="4.5" fill="#faf7f0" stroke="#9c8a73" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="6" fill="#9c7a44" opacity="0.85" />
        </g>

        <text x="234" y="218" textAnchor="middle" fontSize="8" fill="#202523" fontWeight="bold">
          LOBBY
        </text>
        <text x="234" y="229" textAnchor="middle" fontSize="6.8" fill="#555">
          14&apos;9&quot; × 14&apos;11&quot;
        </text>

        {isSel("g-lobby") && (
          <rect x="178" y="191" width="173" height="196" fill="rgba(201,169,107,0.18)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* Curved Architectural Staircase (7'6" × 10'2" projecting from Left Wall) */}
      <g
        {...roomActionProps("g-stairs", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-stairs") ? "url(#vfp-glow)" : undefined}
      >
        {/* Stairway Outer Curved Profile & Void */}
        <path
          d="M 28,192 L 200,192 L 200,260 Q 200,330 130,330 L 28,330 Z"
          fill="#fbfaf7"
          stroke="#444"
          strokeWidth="1.2"
        />
        {/* Inner Curved Open-Well Cutout with Dashed Diagonal Void Cross */}
        <path
          d="M 58,218 L 176,218 L 176,256 Q 176,304 128,304 L 58,304 Z"
          fill="#faf9f6"
          stroke="#666"
          strokeWidth="1"
        />
        <line x1="58" y1="218" x2="176" y2="304" stroke="#999" strokeWidth="0.7" strokeDasharray="3,2" />
        <line x1="58" y1="304" x2="176" y2="218" stroke="#999" strokeWidth="0.7" strokeDasharray="3,2" />

        {/* Top Flight Vertical Treads */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={`t-${i}`} x1={62 + i * 13} y1="192" x2={62 + i * 13} y2="218" stroke="#777" strokeWidth="0.8" />
        ))}
        {/* Left Turn Horizontal Treads */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={`l-${i}`} x1="28" y1={218 + i * 12} x2="58" y2={218 + i * 12} stroke="#777" strokeWidth="0.8" />
        ))}
        {/* Bottom Flight Vertical Treads */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={`b-${i}`} x1={62 + i * 13} y1="304" x2={62 + i * 13} y2="330" stroke="#777" strokeWidth="0.8" />
        ))}
        {/* Directional UP Arrow along Bottom Flight */}
        <path d="M 140,317 L 70,317 L 77,313 M 70,317 L 77,321" fill="none" stroke="#202523" strokeWidth="1.4" strokeLinecap="round" />

        <text x="116" y="256" textAnchor="middle" fontSize="7.5" fill="#202523" fontWeight="bold">
          STAIR
        </text>
        <text x="116" y="266" textAnchor="middle" fontSize="6.8" fill="#555">
          7&apos;6&quot; × 10&apos;2&quot;
        </text>

        {isSel("g-stairs") && (
          <path
            d="M 29,193 L 199,193 L 199,260 Q 199,329 130,329 L 29,329 Z"
            fill="rgba(201,169,107,0.22)"
            stroke="#b45309"
            strokeWidth="2.5"
          />
        )}
      </g>

      {/* ── 10. GROUND FLOOR MASTER BEDROOM (14'0" × 12'6" — Top Left Nairutya) ── */}
      <g
        {...roomActionProps("g-master-bed", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-master-bed") ? "url(#vfp-glow)" : undefined}
      >
        <rect x="28" y="28" width="186" height="162" fill="url(#vfp-wood)" />

        {/* Full-Height Slatted Wardrobe on Left Wall */}
        <rect x="30" y="32" width="18" height="154" fill="#3a2310" stroke="#1f1106" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <line key={`w-${i}`} x1="32" y1={38 + i * 12} x2="46" y2={38 + i * 12} stroke="#634022" strokeWidth="1" />
        ))}

        {/* Top Wall TV Console / Dresser */}
        <rect x="102" y="31" width="52" height="11" rx="1.5" fill="#e6d3b3" stroke="#5c3818" strokeWidth="0.9" />
        <rect x="116" y="33" width="24" height="4" rx="1" fill="#2d2015" />

        {/* Ornate Patterned Area Rug */}
        <rect x="64" y="64" width="114" height="108" rx="2" fill="#4f290e" stroke="#d4a359" strokeWidth="1.8" />
        <rect x="70" y="70" width="102" height="96" fill="none" stroke="#b8843f" strokeWidth="1" strokeDasharray="3,2" />

        {/* King Bed — Headboard & Nightstands at BOTTOM (against Lobby wall, facing North/Top) */}
        <g transform="translate(86, 86)">
          {/* Nightstands with warm table lamps */}
          <rect x="-18" y="76" width="14" height="16" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="-11" cy="84" r="4" fill="#f7d794" />
          <rect x="74" y="76" width="14" height="16" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="81" cy="84" r="4" fill="#f7d794" />
          {/* Mattress & Bed Frame */}
          <rect x="0" y="0" width="70" height="92" rx="3" fill="#faf5ee" stroke="#5c3818" strokeWidth="1.2" />
          {/* Dark Headboard at Bottom */}
          <rect x="-3" y="90" width="76" height="8" rx="2" fill="#321907" />
          {/* Gold Accent Runner / Blanket at Foot (Top) */}
          <rect x="3" y="4" width="64" height="34" rx="1.5" fill="#b4833e" opacity="0.9" />
          {/* Two Pillows at Bottom Headboard */}
          <rect x="6" y="70" width="26" height="15" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
          <rect x="38" y="70" width="26" height="15" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
        </g>

        <text x="121" y="53" textAnchor="middle" fontSize="8" fill="#fef5e7" fontWeight="bold" stroke="#3b200a" strokeWidth="0.3">
          BEDROOM
        </text>
        <text x="121" y="63" textAnchor="middle" fontSize="6.8" fill="#f5e6cf">
          14&apos;0&quot; × 12&apos;6&quot;
        </text>

        {isSel("g-master-bed") && (
          <rect x="29" y="29" width="184" height="160" fill="rgba(201,169,107,0.22)" stroke="#f59e0b" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 11. MASTER BATHROOM & TOILET (9'11" × 7'6" — Top Right below Utility) ── */}
      <g
        {...roomActionProps("g-toilet", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-toilet") ? "url(#vfp-glow)" : undefined}
      >
        <rect x="214" y="84" width="138" height="106" fill="url(#vfp-bath-tile)" />

        {/* Wardrobe / Linen Cabinet along Bottom-Left Wall */}
        <rect x="217" y="170" width="72" height="17" fill="#4f3318" stroke="#291808" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <line key={`tw-${i}`} x1={222 + i * 7.5} y1="172" x2={222 + i * 7.5} y2="185" stroke="#c7a069" strokeWidth="1" />
        ))}

        {/* Wall-Hung WC / Commode (Top-Right mounted on Right Wall, facing Left) */}
        <g transform="translate(316, 98)">
          <rect x="25" y="0" width="6" height="18" rx="1" fill="#dcd8d0" />
          <ellipse cx="14" cy="9" rx="13" ry="8.5" fill="#f8f6f2" stroke="#8a8275" strokeWidth="0.9" />
        </g>

        {/* Vanity Counter & Washbasin (Bottom-Right mounted on Right Wall) */}
        <rect x="320" y="136" width="28" height="44" fill="#d9e2e0" stroke="#7c8784" strokeWidth="0.9" />
        <ellipse cx="332" cy="158" rx="9" ry="13" fill="#ffffff" stroke="#8a9693" strokeWidth="0.8" />

        <text x="258" y="122" textAnchor="middle" fontSize="8" fill="#1e1b18" fontWeight="bold">
          TOILET
        </text>
        <text x="258" y="133" textAnchor="middle" fontSize="6.8" fill="#2c2824">
          9&apos;11&quot; × 7&apos;6&quot;
        </text>

        {isSel("g-toilet") && (
          <rect x="215" y="85" width="136" height="104" fill="rgba(201,169,107,0.22)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 12. REAR UTILITY / OTS (10'6" × 4'0" — Top Right Corner) ── */}
      <g
        {...roomActionProps("g-utility", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("g-utility") ? "url(#vfp-glow)" : undefined}
      >
        <rect x="214" y="28" width="138" height="56" fill="#6b6966" />
        <line x1="214" y1="56" x2="352" y2="56" stroke="#555350" strokeWidth="0.6" />
        <line x1="260" y1="28" x2="260" y2="84" stroke="#555350" strokeWidth="0.6" />
        <line x1="306" y1="28" x2="306" y2="84" stroke="#555350" strokeWidth="0.6" />
        <text x="283" y="54" textAnchor="middle" fontSize="8" fill="#f2efe9" fontWeight="bold">
          UTILITY
        </text>
        <text x="283" y="65" textAnchor="middle" fontSize="6.8" fill="#dcd7ce">
          10&apos;6&quot; × 4&apos;0&quot;
        </text>
        {isSel("g-utility") && (
          <rect x="215" y="29" width="136" height="54" fill="rgba(201,169,107,0.25)" stroke="#f59e0b" strokeWidth="2.5" />
        )}
      </g>

      {/* ── ARCHITECTURAL STRUCTURAL WALLS & OPENINGS OVERLAY ── */}
      <g stroke="#202523" strokeLinecap="square" fill="none">
        {/* Outer Boundary Wall */}
        <path d="M 28,468 V 28 H 352 V 672 H 178 V 618" strokeWidth="5.5" />
        {/* Left wall of Car Porch (open driveway at bottom) */}
        <line x1="28" y1="468" x2="28" y2="698" strokeWidth="4" />

        {/* Rear Zone Horizontal Wall (Continuous Straight Divider below Master Bed & Toilet) */}
        <line x1="28" y1="190" x2="352" y2="190" strokeWidth="4" />
        {/* Bedroom / Toilet+Utility Vertical Divider */}
        <line x1="214" y1="28" x2="214" y2="190" strokeWidth="4" />
        {/* Utility / Toilet Divider (with Vent/Door gap on left) */}
        <line x1="214" y1="84" x2="265" y2="84" strokeWidth="3.5" />
        <line x1="295" y1="84" x2="352" y2="84" strokeWidth="3.5" />

        {/* Kitchen Top Wall (with opening at top-right into Lobby/Stair) */}
        <line x1="28" y1="334" x2="105" y2="334" strokeWidth="3.5" />
        {/* Kitchen / Car Porch Bottom Wall */}
        <line x1="28" y1="468" x2="125" y2="468" strokeWidth="4" />
        {/* Kitchen & Passage Left Wall (Separates Kitchen & Passage Steps from Car Porch) */}
        <line x1="125" y1="388" x2="125" y2="510" strokeWidth="3.5" />

        {/* Passage / Drawing Room Wall (with Lobby opening above Drawing Room) */}
        <line x1="178" y1="388" x2="178" y2="558" strokeWidth="4" />
        {/* Lobby / Drawing Room Horizontal Wall (Open arch on left, wall behind Puja on right) */}
        <line x1="246" y1="388" x2="352" y2="388" strokeWidth="4" />

        {/* Drawing Room / Foyer Wall (with Entrance Door Gap x=196..244) */}
        <line x1="178" y1="558" x2="196" y2="558" strokeWidth="4" />
        <line x1="244" y1="558" x2="352" y2="558" strokeWidth="4" />
      </g>
    </svg>
  );
}

// FIRST FLOOR PLAN SVG — Accurate CAD Brochure Recreation (25' × 50' East Facing)
function FirstFloorSVG({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const isSel = (id: string) => selectedId === id;

  return (
    <svg
      viewBox="0 0 380 730"
      className="vfp-pure-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="vfp-wood2" width="20" height="10" patternUnits="userSpaceOnUse">
          <rect width="20" height="10" fill="#8f5522" />
          <line x1="0" y1="10" x2="20" y2="10" stroke="#6f3e14" strokeWidth="0.8" />
          <line x1="10" y1="0" x2="10" y2="10" stroke="#7c4719" strokeWidth="0.7" />
        </pattern>
        <pattern id="vfp-bath-tile2" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#8e887f" />
          <rect x="12" width="12" height="12" fill="#7c766d" />
          <rect y="12" width="12" height="12" fill="#7c766d" />
          <rect x="12" y="12" width="12" height="12" fill="#8e887f" />
          <path d="M0,12 H24 M12,0 V24" stroke="#666058" strokeWidth="0.5" />
        </pattern>
        <pattern id="vfp-marble2" width="36" height="36" patternUnits="userSpaceOnUse">
          <rect width="36" height="36" fill="#faf9f6" />
          <line x1="0" y1="36" x2="36" y2="36" stroke="#ece8df" strokeWidth="0.7" />
          <line x1="36" y1="0" x2="36" y2="36" stroke="#ece8df" strokeWidth="0.7" />
          <path d="M4,12 Q18,16 32,8" fill="none" stroke="#e4dfd4" strokeWidth="0.6" opacity="0.7" />
        </pattern>
        <filter id="vfp-glow2" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#b45309" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* Subtle CAD Projection Lines of Ground Floor Footprint Underneath */}
      <g stroke="#cfc8bc" strokeWidth="1" fill="none">
        <rect x="28" y="602" width="150" height="96" />
        <rect x="178" y="602" width="174" height="70" />
        <rect x="264" y="536" width="88" height="66" strokeDasharray="3,2" />
      </g>

      {/* Top-Right Rear Open-to-Sky Ventilation Shaft Cutout (above Ground Utility) */}
      <g>
        <rect x="214" y="28" width="138" height="50" fill="#ffffff" stroke="#8a8275" strokeWidth="1" />
        <line x1="214" y1="28" x2="352" y2="78" stroke="#8a8275" strokeWidth="0.8" strokeDasharray="4,3" />
        <line x1="214" y1="78" x2="352" y2="28" stroke="#8a8275" strokeWidth="0.8" strokeDasharray="4,3" />
      </g>

      {/* ── 1. COVERED SIT-OUT TERRACE (11'6" × 9'3" — C. TERRACE) ── */}
      <g
        {...roomActionProps("f-terrace-covered", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("f-terrace-covered") ? "url(#vfp-glow2)" : undefined}
      >
        <rect x="28" y="468" width="150" height="134" fill="url(#vfp-marble2)" />
        <text x="103" y="535" textAnchor="middle" fontSize="8" fill="#202523" fontWeight="bold">
          C. TERRACE
        </text>
        <text x="103" y="546" textAnchor="middle" fontSize="6.8" fill="#555">
          11&apos;6&quot; × 9&apos;3&quot;
        </text>
        {isSel("f-terrace-covered") && (
          <rect x="29" y="469" width="148" height="132" fill="rgba(201,169,107,0.22)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 2. FRONT SCENIC BALCONY (4'6" WIDE) ── */}
      <g
        {...roomActionProps("f-balcony", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("f-balcony") ? "url(#vfp-glow2)" : undefined}
      >
        <rect x="178" y="536" width="86" height="66" fill="url(#vfp-marble2)" />
        {/* Dashed separation & 4'6" dimension tick between C. Terrace & Balcony */}
        <line x1="178" y1="536" x2="178" y2="602" stroke="#bbb3a6" strokeWidth="0.9" strokeDasharray="3,2" />
        <text x="221" y="568" textAnchor="middle" fontSize="7.2" fill="#202523" fontWeight="bold">
          BALCONY
        </text>
        <text x="221" y="578" textAnchor="middle" fontSize="6.5" fill="#555">
          4&apos;6&quot; WIDE
        </text>
        {isSel("f-balcony") && (
          <rect x="179" y="537" width="84" height="64" fill="rgba(201,169,107,0.22)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 3. UPPER PASSAGE & LOUNGE HALLWAY (4'0" WIDE PASSAGE) ── */}
      <g
        {...roomActionProps("f-passage", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("f-passage") ? "url(#vfp-glow2)" : undefined}
      >
        <path
          d="M 28,178 H 264 V 348 H 178 V 468 H 125 V 316 H 28 Z"
          fill="url(#vfp-marble2)"
        />
        {/* Double Door opening from Passage out onto Covered Terrace */}
        <path d="M 127,468 A 24,24 0 0,1 151,444" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <path d="M 176,468 A 24,24 0 0,0 151,444" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <line x1="127" y1="468" x2="127" y2="444" stroke="#6d4c2f" strokeWidth="1.2" />
        <line x1="176" y1="468" x2="176" y2="444" stroke="#6d4c2f" strokeWidth="1.2" />

        {/* Subtle Hallway Dimension Callouts */}
        <text x="155" y="200" textAnchor="middle" fontSize="6" fill="#666">3&apos;-10&quot;</text>
        <text x="232" y="268" textAnchor="middle" fontSize="6" fill="#666">3&apos;-8&quot;</text>
        <text x="151" y="395" textAnchor="middle" fontSize="6.5" fill="#202523" fontWeight="bold">
          4&apos;0&quot; WIDE
        </text>
        <text x="151" y="405" textAnchor="middle" fontSize="6.5" fill="#444" fontWeight="600">
          PASSAGE
        </text>

        {isSel("f-passage") && (
          <path
            d="M 200,179 H 263 V 347 H 177 V 467 H 126 V 316 H 200 Z"
            fill="rgba(201,169,107,0.18)"
            stroke="#b45309"
            strokeWidth="2.5"
          />
        )}
      </g>

      {/* ── 4. CURVED UPPER STAIRWELL LANDING (7'10" × 11'1") ── */}
      <g
        {...roomActionProps("f-stairs", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("f-stairs") ? "url(#vfp-glow2)" : undefined}
      >
        {/* Outer D-Shaped Stair Boundary */}
        <path
          d="M 28,178 L 200,178 L 200,248 Q 200,316 130,316 L 28,316 Z"
          fill="#fbfaf7"
          stroke="#444"
          strokeWidth="1.2"
        />
        {/* Inner Curved Open-Well Void with Diagonal Cross Lines */}
        <path
          d="M 58,205 L 176,205 L 176,244 Q 176,290 128,290 L 58,290 Z"
          fill="#faf9f6"
          stroke="#666"
          strokeWidth="1"
        />
        <line x1="58" y1="205" x2="176" y2="290" stroke="#999" strokeWidth="0.7" strokeDasharray="3,2" />
        <line x1="58" y1="290" x2="176" y2="205" stroke="#999" strokeWidth="0.7" strokeDasharray="3,2" />

        {/* Top Flight Treads & Arrow */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={`ft-${i}`} x1={62 + i * 13} y1="178" x2={62 + i * 13} y2="205" stroke="#777" strokeWidth="0.8" />
        ))}
        <path d="M 136,192 L 72,192 L 79,188 M 72,192 L 79,196" fill="none" stroke="#202523" strokeWidth="1.3" strokeLinecap="round" />

        {/* Left Turn Treads */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={`fl-${i}`} x1="28" y1={205 + i * 12} x2="58" y2={205 + i * 12} stroke="#777" strokeWidth="0.8" />
        ))}
        {/* Bottom Flight Treads */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={`fb-${i}`} x1={62 + i * 13} y1="290" x2={62 + i * 13} y2="316" stroke="#777" strokeWidth="0.8" />
        ))}

        <text x="116" y="242" textAnchor="middle" fontSize="7" fill="#202523" fontWeight="bold">
          STAIR
        </text>
        <text x="116" y="252" textAnchor="middle" fontSize="6.5" fill="#555">
          11&apos;1&quot;
        </text>

        {isSel("f-stairs") && (
          <path
            d="M 29,179 L 199,179 L 199,248 Q 199,315 130,315 L 29,315 Z"
            fill="rgba(201,169,107,0.22)"
            stroke="#b45309"
            strokeWidth="2.5"
          />
        )}
      </g>

      {/* ── 5. OPEN CUTOUT TERRACE & ROOFTOP STAIR (7'2" × 9'1") ── */}
      <g
        {...roomActionProps("f-terrace-open", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("f-terrace-open") ? "url(#vfp-glow2)" : undefined}
      >
        <rect x="28" y="316" width="97" height="152" fill="#fbfaf7" />
        {/* Rooftop Staircase Flight along Left Wall */}
        <rect x="28" y="316" width="28" height="152" fill="#f2efe9" stroke="#777" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <line key={`ot-${i}`} x1="28" y1={328 + i * 11} x2="56" y2={328 + i * 11} stroke="#777" strokeWidth="0.8" />
        ))}
        {/* Bottom Return Flight Treads & Arrow */}
        <rect x="56" y="440" width="42" height="28" fill="#f2efe9" stroke="#777" strokeWidth="0.9" />
        {[0, 1, 2, 3].map((i) => (
          <line key={`ob-${i}`} x1={64 + i * 10} y1="440" x2={64 + i * 10} y2="468" stroke="#777" strokeWidth="0.8" />
        ))}
        <path d="M 94,454 L 62,454 L 68,450 M 62,454 L 68,458" fill="none" stroke="#202523" strokeWidth="1.2" strokeLinecap="round" />

        {/* Diagonal Cutout Void Lines */}
        <line x1="28" y1="316" x2="125" y2="468" stroke="#999" strokeWidth="0.8" strokeDasharray="4,3" />
        <line x1="28" y1="468" x2="125" y2="316" stroke="#999" strokeWidth="0.8" strokeDasharray="4,3" />

        {/* Door Swing from Passage into Open Terrace */}
        <path d="M 125,332 A 22,22 0 0,0 103,354" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <line x1="125" y1="332" x2="103" y2="332" stroke="#6d4c2f" strokeWidth="1.2" />

        <text x="86" y="388" textAnchor="middle" fontSize="6.8" fill="#202523" fontWeight="bold">
          OPEN TERRACE
        </text>
        <text x="86" y="398" textAnchor="middle" fontSize="6.5" fill="#555">
          7&apos;2&quot; × 9&apos;1&quot;
        </text>

        {isSel("f-terrace-open") && (
          <rect x="29" y="317" width="95" height="150" fill="rgba(201,169,107,0.22)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 6. BEDROOM 2 — FRONT SUITE (12'0" × 12'3") ── */}
      <g
        {...roomActionProps("f-bed2", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("f-bed2") ? "url(#vfp-glow2)" : undefined}
      >
        <rect x="178" y="348" width="174" height="188" fill="url(#vfp-wood2)" />

        {/* Right Wall TV Console / Dresser */}
        <rect x="339" y="418" width="10" height="58" rx="1.5" fill="#e6d3b3" stroke="#5c3818" strokeWidth="0.9" />
        <rect x="344" y="430" width="3" height="34" fill="#2d2015" />

        {/* Ornate Patterned Area Rug */}
        <rect x="196" y="396" width="110" height="106" rx="2" fill="#4f290e" stroke="#d4a359" strokeWidth="1.8" />
        <rect x="202" y="402" width="98" height="94" fill="none" stroke="#b8843f" strokeWidth="1" strokeDasharray="3,2" />

        {/* King Bed — Horizontal with Headboard & Nightstands on LEFT Wall */}
        <g transform="translate(188, 416)">
          {/* Nightstands with warm table lamps */}
          <rect x="-4" y="-16" width="16" height="14" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="4" cy="-9" r="3.8" fill="#f7d794" />
          <rect x="-4" y="70" width="16" height="14" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="4" cy="77" r="3.8" fill="#f7d794" />
          {/* Mattress & Bed Frame */}
          <rect x="0" y="0" width="92" height="68" rx="3" fill="#faf5ee" stroke="#5c3818" strokeWidth="1.2" />
          {/* Dark Headboard at Left */}
          <rect x="-6" y="-2" width="8" height="72" rx="2" fill="#321907" />
          {/* Gold Accent Runner at Foot (Right) */}
          <rect x="54" y="3" width="34" height="62" rx="1.5" fill="#b4833e" opacity="0.9" />
          {/* Two Pillows at Left Headboard */}
          <rect x="6" y="6" width="15" height="26" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
          <rect x="6" y="36" width="15" height="26" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
        </g>

        {/* Bottom Sliding Balcony Window */}
        <rect x="278" y="534" width="48" height="5" fill="#dce6e8" stroke="#202523" strokeWidth="1" />

        <text x="265" y="372" textAnchor="middle" fontSize="8" fill="#fef5e7" fontWeight="bold" stroke="#3b200a" strokeWidth="0.3">
          BEDROOM 2
        </text>
        <text x="265" y="383" textAnchor="middle" fontSize="6.8" fill="#f5e6cf">
          12&apos;0&quot; × 12&apos;3&quot;
        </text>

        {isSel("f-bed2") && (
          <rect x="179" y="349" width="172" height="186" fill="rgba(201,169,107,0.22)" stroke="#f59e0b" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 7. SUITE 2 BATH & DRESSING (6'3" × 13'0" — Middle Right) ── */}
      <g
        {...roomActionProps("f-toilet-front", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("f-toilet-front") ? "url(#vfp-glow2)" : undefined}
      >
        <rect x="264" y="178" width="88" height="170" fill="url(#vfp-bath-tile2)" />

        {/* Wall-Hung WC / Commode (Upper Right mounted on Right Wall) */}
        <g transform="translate(316, 214)">
          <rect x="25" y="0" width="6" height="18" rx="1" fill="#dcd8d0" />
          <ellipse cx="14" cy="9" rx="13" ry="8.5" fill="#f8f6f2" stroke="#8a8275" strokeWidth="0.9" />
        </g>

        {/* Vanity Counter & Washbasin (Middle Right on Right Wall) */}
        <rect x="322" y="250" width="26" height="42" fill="#d9e2e0" stroke="#7c8784" strokeWidth="0.9" />
        <ellipse cx="334" cy="271" rx="8" ry="12" fill="#ffffff" stroke="#8a9693" strokeWidth="0.8" />

        {/* Vertical Slatted Dressing Wardrobe (Bottom Right Corner) */}
        <rect x="322" y="298" width="26" height="46" fill="#4f3318" stroke="#291808" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={`sw-${i}`} x1="325" y1={303 + i * 7} x2="345" y2={303 + i * 7} stroke="#c7a069" strokeWidth="1" />
        ))}

        {/* Door Swing at Bottom-Left into Bedroom 2 */}
        <path d="M 272,348 A 24,24 0 0,1 296,324" fill="none" stroke="#dcd7ce" strokeWidth="0.9" strokeDasharray="3,2" />

        <text x="296" y="266" textAnchor="middle" fontSize="7.5" fill="#1e1b18" fontWeight="bold">
          TOILET
        </text>
        <text x="296" y="277" textAnchor="middle" fontSize="6.5" fill="#2c2824">
          6&apos;3&quot; × 13&apos;0&quot;
        </text>

        {isSel("f-toilet-front") && (
          <rect x="265" y="179" width="86" height="168" fill="rgba(201,169,107,0.22)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 8. BEDROOM 3 — REAR PRIVATE SUITE (14'0" × 11'6") ── */}
      <g
        {...roomActionProps("f-bed3", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("f-bed3") ? "url(#vfp-glow2)" : undefined}
      >
        <rect x="28" y="28" width="186" height="150" fill="url(#vfp-wood2)" />

        {/* Full-Height Slatted Wardrobe on Left Wall */}
        <rect x="30" y="32" width="18" height="142" fill="#3a2310" stroke="#1f1106" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <line key={`rw-${i}`} x1="32" y1={38 + i * 12} x2="46" y2={38 + i * 12} stroke="#634022" strokeWidth="1" />
        ))}

        {/* Top Wall TV Console / Dresser */}
        <rect x="102" y="31" width="52" height="10" rx="1.5" fill="#e6d3b3" stroke="#5c3818" strokeWidth="0.9" />
        <rect x="116" y="33" width="24" height="3.5" rx="1" fill="#2d2015" />

        {/* Ornate Patterned Area Rug */}
        <rect x="64" y="60" width="114" height="100" rx="2" fill="#4f290e" stroke="#d4a359" strokeWidth="1.8" />
        <rect x="70" y="66" width="102" height="88" fill="none" stroke="#b8843f" strokeWidth="1" strokeDasharray="3,2" />

        {/* King Bed — Headboard & Nightstands at BOTTOM */}
        <g transform="translate(86, 78)">
          <rect x="-18" y="72" width="14" height="15" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="-11" cy="79.5" r="3.8" fill="#f7d794" />
          <rect x="74" y="72" width="14" height="15" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="81" cy="79.5" r="3.8" fill="#f7d794" />
          <rect x="0" y="0" width="70" height="86" rx="3" fill="#faf5ee" stroke="#5c3818" strokeWidth="1.2" />
          <rect x="-3" y="84" width="76" height="8" rx="2" fill="#321907" />
          <rect x="3" y="4" width="64" height="32" rx="1.5" fill="#b4833e" opacity="0.9" />
          <rect x="6" y="65" width="26" height="14" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
          <rect x="38" y="65" width="26" height="14" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
        </g>

        <text x="121" y="50" textAnchor="middle" fontSize="8" fill="#fef5e7" fontWeight="bold" stroke="#3b200a" strokeWidth="0.3">
          BEDROOM 3
        </text>
        <text x="121" y="60" textAnchor="middle" fontSize="6.8" fill="#f5e6cf">
          14&apos;0&quot; × 11&apos;6&quot;
        </text>

        {isSel("f-bed3") && (
          <rect x="29" y="29" width="184" height="148" fill="rgba(201,169,107,0.22)" stroke="#f59e0b" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 9. SUITE 3 BATHROOM & TOILET (9'11" × 7'6" — Top Right below OTS) ── */}
      <g
        {...roomActionProps("f-toilet-rear", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("f-toilet-rear") ? "url(#vfp-glow2)" : undefined}
      >
        <rect x="214" y="78" width="138" height="100" fill="url(#vfp-bath-tile2)" />

        {/* Top-Left Vanity Counter & Washbasin (below OTS Shaft) */}
        <rect x="217" y="81" width="54" height="22" fill="#d9e2e0" stroke="#7c8784" strokeWidth="0.9" />
        <ellipse cx="244" cy="92" rx="12" ry="7.5" fill="#ffffff" stroke="#8a9693" strokeWidth="0.8" />

        {/* Wall-Hung WC / Commode (Top-Right mounted on Right Wall) */}
        <g transform="translate(316, 86)">
          <rect x="25" y="0" width="6" height="18" rx="1" fill="#dcd8d0" />
          <ellipse cx="14" cy="9" rx="13" ry="8.5" fill="#f8f6f2" stroke="#8a8275" strokeWidth="0.9" />
        </g>

        {/* Bottom-Left Slatted Wardrobe */}
        <rect x="217" y="158" width="76" height="17" fill="#4f3318" stroke="#291808" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <line key={`rtw-${i}`} x1={222 + i * 7.5} y1="160" x2={222 + i * 7.5} y2="173" stroke="#c7a069" strokeWidth="1" />
        ))}

        <text x="278" y="130" textAnchor="middle" fontSize="8" fill="#1e1b18" fontWeight="bold">
          TOILET
        </text>
        <text x="278" y="141" textAnchor="middle" fontSize="6.8" fill="#2c2824">
          9&apos;11&quot; × 7&apos;6&quot;
        </text>

        {isSel("f-toilet-rear") && (
          <rect x="215" y="79" width="136" height="98" fill="rgba(201,169,107,0.22)" stroke="#b45309" strokeWidth="2.5" />
        )}
      </g>

      {/* ── ARCHITECTURAL STRUCTURAL WALLS & OPENINGS OVERLAY ── */}
      <g stroke="#202523" strokeLinecap="square" fill="none">
        {/* Outer Boundary Silhouette */}
        <path d="M 28,602 V 28 H 214" strokeWidth="5.5" />
        <path d="M 352,78 V 536 H 264 V 602 H 28" strokeWidth="5" />
        {/* Front Balcony Columns */}
        <rect x="25" y="598" width="7" height="7" fill="#202523" />
        <rect x="260" y="598" width="7" height="7" fill="#202523" />

        {/* Rear Zone Horizontal Wall (Continuous straight divider below Bed 3 & Toilet) */}
        <line x1="28" y1="178" x2="352" y2="178" strokeWidth="4" />
        {/* Bed 3 / Toilet Vertical Divider */}
        <line x1="214" y1="28" x2="214" y2="178" strokeWidth="4" />
        {/* OTS / Rear Toilet Top Wall (with small vent window on left) */}
        <line x1="214" y1="78" x2="275" y2="78" strokeWidth="3.5" />
        <line x1="300" y1="78" x2="352" y2="78" strokeWidth="3.5" />

        {/* Suite 2 Toilet Left Wall */}
        <line x1="264" y1="178" x2="264" y2="348" strokeWidth="4" />
        {/* Suite 2 Toilet / Bed 2 Horizontal Wall (with Door Gap on left x=264..304) */}
        <line x1="304" y1="348" x2="352" y2="348" strokeWidth="3.5" />

        {/* Bedroom 2 Left Wall (separates Bed 2 from 4'0" Passage; open top entry x=178..242) */}
        <line x1="178" y1="348" x2="178" y2="536" strokeWidth="4" />
        <line x1="242" y1="348" x2="264" y2="348" strokeWidth="3.5" />
        {/* Bedroom 2 Bottom Wall */}
        <line x1="178" y1="536" x2="264" y2="536" strokeWidth="4" />

        {/* Open Terrace Walls */}
        <line x1="28" y1="468" x2="125" y2="468" strokeWidth="4" />
        <line x1="125" y1="316" x2="125" y2="332" strokeWidth="3.5" />
        <line x1="125" y1="362" x2="125" y2="468" strokeWidth="3.5" />
      </g>
    </svg>
  );
}

// WEST-FACING GROUND FLOOR PLAN SVG — Accurate CAD Brochure Recreation (25' × 50' West Facing)
function WestGroundFloorSVG({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const isSel = (id: string) => selectedId === id;

  return (
    <svg
      viewBox="0 0 380 730"
      className="vfp-pure-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="vfp-wood3" width="20" height="10" patternUnits="userSpaceOnUse">
          <rect width="20" height="10" fill="#8f5522" />
          <line x1="0" y1="10" x2="20" y2="10" stroke="#6f3e14" strokeWidth="0.8" />
          <line x1="10" y1="0" x2="10" y2="10" stroke="#7c4719" strokeWidth="0.7" />
        </pattern>
        <pattern id="vfp-paver3" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#4f4d4a" />
          <line x1="0" y1="14" x2="14" y2="14" stroke="#3c3a37" strokeWidth="0.8" />
          <line x1="14" y1="0" x2="14" y2="14" stroke="#3c3a37" strokeWidth="0.8" />
        </pattern>
        <pattern id="vfp-grass3" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#3b5314" />
          <circle cx="2" cy="2" r="1.1" fill="#2d410d" opacity="0.7" />
          <circle cx="6" cy="6" r="1" fill="#4c691c" opacity="0.6" />
        </pattern>
        <pattern id="vfp-bath-tile3" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#8e887f" />
          <rect x="12" width="12" height="12" fill="#7c766d" />
          <rect y="12" width="12" height="12" fill="#7c766d" />
          <rect x="12" y="12" width="12" height="12" fill="#8e887f" />
          <path d="M0,12 H24 M12,0 V24" stroke="#666058" strokeWidth="0.5" />
        </pattern>
        <pattern id="vfp-granite3" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#6d6d6b" />
          <circle cx="3" cy="4" r="0.8" fill="#525250" />
          <circle cx="7" cy="8" r="0.7" fill="#888885" />
        </pattern>
        <pattern id="vfp-marble3" width="36" height="36" patternUnits="userSpaceOnUse">
          <rect width="36" height="36" fill="#faf9f6" />
          <line x1="0" y1="36" x2="36" y2="36" stroke="#ece8df" strokeWidth="0.7" />
          <line x1="36" y1="0" x2="36" y2="36" stroke="#ece8df" strokeWidth="0.7" />
          <path d="M4,12 Q18,16 32,8" fill="none" stroke="#e4dfd4" strokeWidth="0.6" opacity="0.7" />
        </pattern>
        <filter id="vfp-glow3" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#c2410c" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* Main Plot Base */}
      <rect x="28" y="28" width="324" height="634" fill="#faf9f6" />

      {/* ── 1. PARKING / CAR PORCH (10'8" × 15'6" — Bottom Left) ── */}
      <g
        {...roomActionProps("w-g-parking", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-parking") ? "url(#vfp-glow3)" : undefined}
      >
        <rect x="28" y="424" width="138" height="264" fill="url(#vfp-paver3)" />
        {/* Sleek Parked Sedan (Left side of Car Porch) */}
        <g transform="translate(70, 502)">
          <ellipse cx="0" cy="70" rx="27" ry="72" fill="#000" opacity="0.35" />
          <rect x="-24" y="0" width="48" height="136" rx="18" fill="#231f1b" stroke="#0d0b09" strokeWidth="1.2" />
          <path d="M -19,24 Q 0,14 19,24 L 17,98 Q 0,104 -17,98 Z" fill="#171512" />
          <rect x="-14" y="38" width="28" height="44" rx="7" fill="#3a332b" stroke="#52483c" strokeWidth="0.8" />
          <path d="M -16,30 Q 0,22 16,30 L 13,42 L -13,42 Z" fill="#0e1316" />
          <path d="M -13,82 L 13,82 L 15,96 Q 0,101 -15,96 Z" fill="#0e1316" />
          <ellipse cx="-26" cy="40" rx="3" ry="5" fill="#2b2621" />
          <ellipse cx="26" cy="40" rx="3" ry="5" fill="#2b2621" />
          <ellipse cx="-15" cy="7" rx="4.5" ry="2.2" fill="#f6e58d" opacity="0.9" />
          <ellipse cx="15" cy="7" rx="4.5" ry="2.2" fill="#f6e58d" opacity="0.9" />
          <rect x="-17" y="131" width="9" height="2.5" rx="1" fill="#c0392b" />
          <rect x="8" y="131" width="9" height="2.5" rx="1" fill="#c0392b" />
        </g>
        <text x="132" y="564" textAnchor="middle" fontSize="7.5" fill="#f5efe6" fontWeight="bold">
          PARKING
        </text>
        <text x="132" y="575" textAnchor="middle" fontSize="6.5" fill="#d8d0c5">
          10&apos;8&quot; × 15&apos;6&quot;
        </text>
        {isSel("w-g-parking") && (
          <rect x="29" y="425" width="136" height="262" fill="rgba(201,169,107,0.18)" stroke="#d97706" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 2. FRONT GARDEN (13'1" × 4'0" — Bottom Right) ── */}
      <g
        {...roomActionProps("w-g-garden", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-garden") ? "url(#vfp-glow3)" : undefined}
      >
        <rect x="166" y="604" width="186" height="58" fill="url(#vfp-grass3)" />
        <text x="259" y="632" textAnchor="middle" fontSize="8.5" fill="#e9f5db" fontWeight="bold">
          GARDEN
        </text>
        <text x="259" y="644" textAnchor="middle" fontSize="7" fill="#d4e7be">
          13&apos;1&quot; × 4&apos;0&quot;
        </text>
        {isSel("w-g-garden") && (
          <rect x="167" y="605" width="184" height="56" fill="rgba(201,169,107,0.22)" stroke="#d97706" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 3. ENTRANCE FOYER (4'6" WIDE) ── */}
      <g
        {...roomActionProps("w-g-foyer", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-foyer") ? "url(#vfp-glow3)" : undefined}
      >
        <rect x="166" y="544" width="186" height="60" fill="url(#vfp-marble3)" />
        {/* Side Steps up from Driveway into Foyer */}
        <line x1="166" y1="544" x2="166" y2="604" stroke="#8a8275" strokeWidth="1" />
        <line x1="173" y1="544" x2="173" y2="604" stroke="#8a8275" strokeWidth="1" />
        <line x1="180" y1="544" x2="180" y2="604" stroke="#8a8275" strokeWidth="1" />
        <text x="157" y="576" textAnchor="middle" fontSize="6" fill="#f5efe6" fontWeight="bold">UP</text>
        {/* Two Round Porch Columns along Garden Edge */}
        <circle cx="254" cy="604" r="4.5" fill="#faf9f6" stroke="#202523" strokeWidth="1.5" />
        <circle cx="314" cy="604" r="4.5" fill="#faf9f6" stroke="#202523" strokeWidth="1.5" />
        <text x="215" y="574" textAnchor="middle" fontSize="7.5" fill="#202523" fontWeight="bold">
          FOYER
        </text>
        <text x="215" y="584" textAnchor="middle" fontSize="6.5" fill="#555">
          4&apos;6&quot; WIDE
        </text>
        {isSel("w-g-foyer") && (
          <rect x="167" y="545" width="184" height="58" fill="rgba(201,169,107,0.22)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 4. FORMAL DRAWING ROOM (13'0" × 10'6") ── */}
      <g
        {...roomActionProps("w-g-drawing", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-drawing") ? "url(#vfp-glow3)" : undefined}
      >
        <rect x="166" y="374" width="186" height="170" fill="url(#vfp-marble3)" />

        {/* Slim TV Console on Left Wall */}
        <rect x="170" y="438" width="10" height="58" rx="1.5" fill="#3a291a" stroke="#1f150c" strokeWidth="1" />
        <rect x="172" y="450" width="3" height="34" fill="#111" />

        {/* Gold/Mustard L-Shaped Sectional Sofa on Right & Top-Right */}
        <g transform="translate(248, 386)">
          <rect x="0" y="0" width="96" height="30" rx="3" fill="#c99c4a" stroke="#8d6620" strokeWidth="1" />
          <rect x="64" y="28" width="32" height="88" rx="3" fill="#c99c4a" stroke="#8d6620" strokeWidth="1" />
          <rect x="0" y="90" width="66" height="26" rx="3" fill="#c99c4a" stroke="#8d6620" strokeWidth="1" />
          <line x1="32" y1="2" x2="32" y2="28" stroke="#a67c30" strokeWidth="0.8" />
          <line x1="64" y1="2" x2="64" y2="28" stroke="#a67c30" strokeWidth="0.8" />
          <line x1="66" y1="56" x2="94" y2="56" stroke="#a67c30" strokeWidth="0.8" />
          <line x1="66" y1="86" x2="94" y2="86" stroke="#a67c30" strokeWidth="0.8" />
          <rect x="72" y="8" width="14" height="11" rx="2" fill="#e6c47e" transform="rotate(20, 79, 13)" />
          <rect x="38" y="8" width="14" height="11" rx="2" fill="#e6c47e" transform="rotate(-15, 45, 13)" />
          <rect x="15" y="42" width="38" height="36" rx="3" fill="#2b2118" stroke="#140e09" strokeWidth="1.2" />
          <circle cx="34" cy="60" r="5" fill="#d9cbb8" opacity="0.8" />
          <rect x="68" y="112" width="24" height="13" rx="2" fill="#1e2421" />
        </g>

        {/* Double Main Entrance Door at Bottom-Left */}
        <path d="M 184,544 A 24,24 0 0,1 208,520" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <path d="M 232,544 A 24,24 0 0,0 208,520" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <line x1="184" y1="544" x2="184" y2="520" stroke="#6d4c2f" strokeWidth="1.4" />
        <line x1="232" y1="544" x2="232" y2="520" stroke="#6d4c2f" strokeWidth="1.4" />
        {/* Bottom-Right Picture Window */}
        <rect x="260" y="542" width="54" height="5" fill="#dce6e8" stroke="#202523" strokeWidth="1" />

        {/* Dashed Beam Arch across Top Opening to Lobby */}
        <line x1="166" y1="371" x2="294" y2="371" stroke="#666" strokeWidth="1" strokeDasharray="4,3" />
        <line x1="166" y1="377" x2="294" y2="377" stroke="#666" strokeWidth="1" strokeDasharray="4,3" />

        <text x="210" y="424" textAnchor="middle" fontSize="7.2" fill="#202523" fontWeight="bold">
          DRAWING ROOM
        </text>
        <text x="210" y="434" textAnchor="middle" fontSize="6.5" fill="#666">
          13&apos;0&quot; × 10&apos;6&quot;
        </text>

        {isSel("w-g-drawing") && (
          <rect x="167" y="375" width="184" height="168" fill="rgba(201,169,107,0.18)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 5. LOBBY & DINING (18'0" × 14'6" — Center Hub with Vestibule Entry) ── */}
      <g
        {...roomActionProps("w-g-lobby", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-lobby") ? "url(#vfp-glow3)" : undefined}
      >
        <path
          d="M 186,204 L 218,172 V 190 H 352 V 374 H 166 V 468 H 114 V 204 Z"
          fill="url(#vfp-marble3)"
        />

        {/* Side Entrance Vestibule Double Door & Steps from Parking */}
        <path d="M 116,442 A 24,24 0 0,0 140,418" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <path d="M 164,442 A 24,24 0 0,1 140,418" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <line x1="114" y1="452" x2="166" y2="452" stroke="#666" strokeWidth="1" />
        <line x1="114" y1="460" x2="166" y2="460" stroke="#666" strokeWidth="1" />
        <line x1="114" y1="468" x2="166" y2="468" stroke="#202523" strokeWidth="2.5" />
        <text x="140" y="480" textAnchor="middle" fontSize="6" fill="#f5efe6" fontWeight="bold">UP</text>

        {/* Curved Dashed Void Frame around Vertical 6-Seater Dining Table */}
        <rect
          x="208"
          y="224"
          width="68"
          height="104"
          rx="20"
          fill="none"
          stroke="#777"
          strokeWidth="0.9"
          strokeDasharray="3,2"
        />

        {/* Vertical 6-Seater Luxury Dining Table */}
        <g transform="translate(242, 276)">
          <rect x="-11" y="-50" width="22" height="12" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          <rect x="-11" y="38" width="22" height="12" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          <rect x="-33" y="-25" width="12" height="20" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          <rect x="-33" y="5" width="12" height="20" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          <rect x="21" y="-25" width="12" height="20" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          <rect x="21" y="5" width="12" height="20" rx="2" fill="#9c8a73" stroke="#5c4d3c" strokeWidth="0.9" />
          <rect x="-19" y="-37" width="38" height="74" rx="3" fill="#2d241c" stroke="#16110d" strokeWidth="1.2" />
          <rect x="-14" y="-32" width="28" height="64" rx="2" fill="#c7b28a" />
          <circle cx="-7" cy="-16" r="4" fill="#faf7f0" stroke="#9c8a73" strokeWidth="0.6" />
          <circle cx="7" cy="-16" r="4" fill="#faf7f0" stroke="#9c8a73" strokeWidth="0.6" />
          <circle cx="-7" cy="16" r="4" fill="#faf7f0" stroke="#9c8a73" strokeWidth="0.6" />
          <circle cx="7" cy="16" r="4" fill="#faf7f0" stroke="#9c8a73" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="5" fill="#9c7a44" opacity="0.85" />
        </g>

        <text x="158" y="282" textAnchor="middle" fontSize="8" fill="#202523" fontWeight="bold">
          LOBBY
        </text>
        <text x="158" y="293" textAnchor="middle" fontSize="6.8" fill="#555">
          18&apos;0&quot; × 14&apos;6&quot;
        </text>

        {isSel("w-g-lobby") && (
          <path
            d="M 187,205 L 219,173 V 191 H 276 V 373 H 165 V 467 H 115 V 205 Z"
            fill="rgba(201,169,107,0.16)"
            stroke="#c2410c"
            strokeWidth="2.5"
          />
        )}
      </g>

      {/* ── 6. SWEEPING CURVED STAIRCASE (Right Side of Lobby) ── */}
      <g
        {...roomActionProps("w-g-stairs", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-stairs") ? "url(#vfp-glow3)" : undefined}
      >
        {/* Outer Stair Sweep Footprint */}
        <path
          d="M 276,190 H 352 V 280 A 86,86 0 0,1 266,366 V 328 A 48,48 0 0,0 314,280 V 224 H 276 Z"
          fill="#fbfaf7"
          stroke="#444"
          strokeWidth="1"
        />
        {/* Top Steps & UP Arrow */}
        {[0, 1, 2, 3].map((i) => (
          <line key={`wt-${i}`} x1={276 + i * 12} y1="190" x2={276 + i * 12} y2="224" stroke="#666" strokeWidth="0.8" />
        ))}
        <text x="270" y="210" textAnchor="end" fontSize="6.5" fill="#202523" fontWeight="bold">UP</text>
        {/* Right Vertical Steps */}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`wr-${i}`} x1="314" y1={224 + i * 14} x2="352" y2={224 + i * 14} stroke="#666" strokeWidth="0.8" />
        ))}
        {/* Radial Curved Fan Steps sweeping around bottom-right */}
        {[15, 30, 45, 60, 75, 90].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 266 + 48 * Math.cos(rad);
          const y1 = 280 + 48 * Math.sin(rad);
          const x2 = 266 + 86 * Math.cos(rad);
          const y2 = 280 + 86 * Math.sin(rad);
          return <line key={`wa-${deg}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#666" strokeWidth="0.8" />;
        })}
        {isSel("w-g-stairs") && (
          <path
            d="M 276,191 H 351 V 280 A 85,85 0 0,1 267,365 V 328 A 48,48 0 0,0 314,280 V 224 H 276 Z"
            fill="rgba(201,169,107,0.28)"
            stroke="#c2410c"
            strokeWidth="2.5"
          />
        )}
      </g>

      {/* ── 7 & 8. WALK-IN DRESS (6'0" × 7'6") & TOILET (6'0" × 9'9") ── */}
      {/* DRESS */}
      <g
        {...roomActionProps("w-g-dress", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-dress") ? "url(#vfp-glow3)" : undefined}
      >
        <rect x="28" y="204" width="86" height="100" fill="url(#vfp-bath-tile3)" />
        {/* Left Wall Slatted Wardrobe */}
        <rect x="30" y="208" width="18" height="92" fill="#3a2310" stroke="#1f1106" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={`dw-${i}`} x1="32" y1={214 + i * 11} x2="46" y2={214 + i * 11} stroke="#634022" strokeWidth="1" />
        ))}
        {/* Top-Right Compact Dressing Seat / Fixture */}
        <ellipse cx="101" cy="242" rx="8" ry="6" fill="#f8f6f2" stroke="#8a8275" strokeWidth="0.9" />
        <text x="74" y="264" textAnchor="middle" fontSize="7" fill="#1e1b18" fontWeight="bold">
          DRESS
        </text>
        <text x="74" y="274" textAnchor="middle" fontSize="6.2" fill="#2c2824">
          6&apos;0&quot; × 7&apos;6&quot;
        </text>
        {isSel("w-g-dress") && (
          <rect x="29" y="205" width="84" height="98" fill="rgba(201,169,107,0.22)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* TOILET */}
      <g
        {...roomActionProps("w-g-toilet", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-toilet") ? "url(#vfp-glow3)" : undefined}
      >
        <rect x="28" y="304" width="86" height="120" fill="url(#vfp-bath-tile3)" />
        {/* Partial Divider between Dress & Toilet */}
        <line x1="28" y1="304" x2="86" y2="304" stroke="#444" strokeWidth="1.5" />
        {/* Vanity Counter + Sink (Top-Left) */}
        <rect x="30" y="310" width="22" height="32" fill="#d9e2e0" stroke="#7c8784" strokeWidth="0.9" />
        <ellipse cx="41" cy="326" rx="7" ry="10" fill="#ffffff" stroke="#8a9693" strokeWidth="0.8" />
        {/* Wall-Hung WC (Middle-Left) */}
        <g transform="translate(30, 344)">
          <rect x="0" y="0" width="5" height="14" rx="1" fill="#dcd8d0" />
          <ellipse cx="14" cy="7" rx="10" ry="6.5" fill="#f8f6f2" stroke="#8a8275" strokeWidth="0.9" />
        </g>
        {/* Rounded Shower / Bath Platform (Bottom-Left) */}
        <path d="M 30,378 H 64 A 14,14 0 0,1 78,392 A 14,14 0 0,1 64,406 H 30 Z" fill="#f2efe9" stroke="#7c766d" strokeWidth="1" />
        {/* Door Swing on Right Wall into Lobby */}
        <path d="M 114,358 A 24,24 0 0,0 90,382" fill="none" stroke="#dcd7ce" strokeWidth="0.9" strokeDasharray="3,2" />

        <text x="80" y="352" textAnchor="middle" fontSize="7" fill="#1e1b18" fontWeight="bold">
          TOILET
        </text>
        <text x="80" y="362" textAnchor="middle" fontSize="6.2" fill="#2c2824">
          6&apos;0&quot; × 9&apos;9&quot;
        </text>
        {isSel("w-g-toilet") && (
          <rect x="29" y="305" width="84" height="118" fill="rgba(201,169,107,0.22)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 9. REAR OPEN UTILITY / OTS (11'5" × 3'3" — Top Left) ── */}
      <g
        {...roomActionProps("w-g-utility", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-utility") ? "url(#vfp-glow3)" : undefined}
      >
        <rect x="28" y="28" width="190" height="44" fill="#ffffff" stroke="#8a8275" strokeWidth="1" />
        <line x1="28" y1="28" x2="218" y2="72" stroke="#8a8275" strokeWidth="0.8" strokeDasharray="4,3" />
        <line x1="28" y1="72" x2="218" y2="28" stroke="#8a8275" strokeWidth="0.8" strokeDasharray="4,3" />
        <text x="123" y="48" textAnchor="middle" fontSize="7.2" fill="#202523" fontWeight="bold">
          UTILITY
        </text>
        <text x="123" y="58" textAnchor="middle" fontSize="6.4" fill="#555">
          11&apos;5&quot; × 3&apos;3&quot;
        </text>
        {isSel("w-g-utility") && (
          <rect x="29" y="29" width="188" height="42" fill="rgba(201,169,107,0.22)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 10. MASTER BEDROOM (14'6" × 11'8" — Top Left below Utility, Chamfered Entry) ── */}
      <g
        {...roomActionProps("w-g-bed", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-bed") ? "url(#vfp-glow3)" : undefined}
      >
        <path d="M 28,72 H 218 V 172 L 186,204 H 28 Z" fill="url(#vfp-wood3)" />

        {/* Left Full-Height Slatted Wardrobe */}
        <rect x="30" y="76" width="18" height="124" fill="#3a2310" stroke="#1f1106" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <line key={`bw-${i}`} x1="32" y1={82 + i * 12} x2="46" y2={82 + i * 12} stroke="#634022" strokeWidth="1" />
        ))}

        {/* Ornate Patterned Rug */}
        <rect x="64" y="80" width="114" height="94" rx="2" fill="#4f290e" stroke="#d4a359" strokeWidth="1.8" />
        <rect x="70" y="86" width="102" height="82" fill="none" stroke="#b8843f" strokeWidth="1" strokeDasharray="3,2" />

        {/* King Bed — Headboard & Lamps at TOP Wall, Foot pointing South */}
        <g transform="translate(86, 76)">
          <rect x="-18" y="4" width="14" height="15" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="-11" cy="11.5" r="3.8" fill="#f7d794" />
          <rect x="74" y="4" width="14" height="15" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="81" cy="11.5" r="3.8" fill="#f7d794" />
          <rect x="0" y="2" width="70" height="84" rx="3" fill="#faf5ee" stroke="#5c3818" strokeWidth="1.2" />
          <rect x="-3" y="-2" width="76" height="7" rx="2" fill="#321907" />
          <rect x="3" y="50" width="64" height="32" rx="1.5" fill="#b4833e" opacity="0.9" />
          <rect x="6" y="10" width="26" height="14" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
          <rect x="38" y="10" width="26" height="14" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
        </g>

        {/* Bottom Wall TV Console */}
        <rect x="92" y="191" width="52" height="10" rx="1.5" fill="#e6d3b3" stroke="#5c3818" strokeWidth="0.9" />
        <rect x="106" y="194" width="24" height="3.5" rx="1" fill="#2d2015" />

        {/* Chamfered Corner Door Swing into Lobby */}
        <line x1="186" y1="204" x2="170" y2="188" stroke="#e8dcc8" strokeWidth="1.2" />
        <path d="M 170,188 A 22,22 0 0,1 202,188" fill="none" stroke="#e8dcc8" strokeWidth="0.8" strokeDasharray="3,2" />

        <text x="120" y="179" textAnchor="middle" fontSize="7.5" fill="#fef5e7" fontWeight="bold" stroke="#3b200a" strokeWidth="0.3">
          BEDROOM
        </text>
        <text x="120" y="188" textAnchor="middle" fontSize="6.5" fill="#f5e6cf">
          14&apos;6&quot; × 11&apos;8&quot;
        </text>

        {isSel("w-g-bed") && (
          <path d="M 29,73 H 217 V 172 L 186,203 H 29 Z" fill="rgba(201,169,107,0.22)" stroke="#f59e0b" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 11. MODULAR KITCHEN (9'5" × 12'0" — Top Right Agni Kon) ── */}
      <g
        {...roomActionProps("w-g-kitchen", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-g-kitchen") ? "url(#vfp-glow3)" : undefined}
      >
        <rect x="218" y="28" width="134" height="162" fill="url(#vfp-marble3)" />
        {/* Granite L-Counter along TOP & RIGHT walls */}
        <path
          d="M 218,28 H 352 V 164 H 324 V 54 H 218 Z"
          fill="url(#vfp-granite3)"
          stroke="#444"
          strokeWidth="0.8"
        />
        {/* 4-Burner Built-In Hob centered on Top Counter */}
        <rect x="256" y="32" width="44" height="18" rx="2" fill="#2d3436" stroke="#b2bec3" strokeWidth="0.7" />
        <circle cx="266" cy="41" r="3.5" fill="#636e72" stroke="#dfe6e9" strokeWidth="0.6" />
        <circle cx="278" cy="41" r="3" fill="#636e72" stroke="#dfe6e9" strokeWidth="0.6" />
        <circle cx="290" cy="41" r="3.5" fill="#636e72" stroke="#dfe6e9" strokeWidth="0.6" />

        {/* Dashed Beam Opening along Bottom Edge into Lobby */}
        <line x1="218" y1="186" x2="352" y2="186" stroke="#666" strokeWidth="1" strokeDasharray="4,3" />
        <line x1="218" y1="192" x2="352" y2="192" stroke="#666" strokeWidth="1" strokeDasharray="4,3" />

        <text x="276" y="108" textAnchor="middle" fontSize="8" fill="#202523" fontWeight="bold">
          KITCHEN
        </text>
        <text x="276" y="119" textAnchor="middle" fontSize="6.8" fill="#555">
          9&apos;5&quot; × 12&apos;0&quot;
        </text>

        {isSel("w-g-kitchen") && (
          <rect x="219" y="29" width="132" height="160" fill="rgba(201,169,107,0.22)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* ── ARCHITECTURAL STRUCTURAL WALLS & OPENINGS OVERLAY ── */}
      <g stroke="#202523" strokeLinecap="square" fill="none">
        {/* Outer Plot Wall */}
        <path d="M 28,424 V 28 H 352 V 662 H 166 V 604" strokeWidth="5.5" />
        <line x1="28" y1="424" x2="28" y2="688" strokeWidth="4" />

        {/* Utility / Bedroom Divider (with Rear Vent Opening) */}
        <line x1="28" y1="72" x2="72" y2="72" strokeWidth="3.5" />
        <line x1="158" y1="72" x2="218" y2="72" strokeWidth="3.5" />

        {/* Bedroom / Kitchen Vertical Wall */}
        <line x1="218" y1="28" x2="218" y2="172" strokeWidth="4" />
        {/* Chamfered Bedroom Wall to Lobby + Bottom Divider */}
        <line x1="218" y1="172" x2="186" y2="204" strokeWidth="4" />
        <line x1="114" y1="204" x2="186" y2="204" strokeWidth="4" />

        {/* Dress + Toilet Right Wall (with Door Gap into Lobby y=354..394) */}
        <line x1="114" y1="204" x2="114" y2="354" strokeWidth="4" />
        <line x1="114" y1="394" x2="114" y2="468" strokeWidth="4" />
        {/* Toilet Bottom Wall (Separates Toilet from Car Porch) */}
        <line x1="28" y1="424" x2="114" y2="424" strokeWidth="4" />

        {/* Drawing Room Left Wall */}
        <line x1="166" y1="374" x2="166" y2="544" strokeWidth="4" />
        {/* Drawing Room Bottom Wall (with Main Entrance Door Gap x=184..232) */}
        <line x1="166" y1="544" x2="184" y2="544" strokeWidth="4" />
        <line x1="232" y1="544" x2="352" y2="544" strokeWidth="4" />
      </g>
    </svg>
  );
}

// WEST-FACING FIRST FLOOR PLAN SVG — Accurate CAD Brochure Recreation (25' × 50' West Facing)
function WestFirstFloorSVG({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const isSel = (id: string) => selectedId === id;

  return (
    <svg
      viewBox="0 0 380 730"
      className="vfp-pure-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="vfp-wood4" width="20" height="10" patternUnits="userSpaceOnUse">
          <rect width="20" height="10" fill="#8f5522" />
          <line x1="0" y1="10" x2="20" y2="10" stroke="#6f3e14" strokeWidth="0.8" />
          <line x1="10" y1="0" x2="10" y2="10" stroke="#7c4719" strokeWidth="0.7" />
        </pattern>
        <pattern id="vfp-bath-tile4" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#8e887f" />
          <rect x="12" width="12" height="12" fill="#7c766d" />
          <rect y="12" width="12" height="12" fill="#7c766d" />
          <rect x="12" y="12" width="12" height="12" fill="#8e887f" />
          <path d="M0,12 H24 M12,0 V24" stroke="#666058" strokeWidth="0.5" />
        </pattern>
        <pattern id="vfp-terrace-tile4" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#ede6da" />
          <line x1="0" y1="22" x2="22" y2="22" stroke="#dcd3c4" strokeWidth="0.7" />
          <line x1="22" y1="0" x2="22" y2="22" stroke="#dcd3c4" strokeWidth="0.7" />
        </pattern>
        <pattern id="vfp-marble4" width="36" height="36" patternUnits="userSpaceOnUse">
          <rect width="36" height="36" fill="#faf9f6" />
          <line x1="0" y1="36" x2="36" y2="36" stroke="#ece8df" strokeWidth="0.7" />
          <line x1="36" y1="0" x2="36" y2="36" stroke="#ece8df" strokeWidth="0.7" />
          <path d="M4,12 Q18,16 32,8" fill="none" stroke="#e4dfd4" strokeWidth="0.6" opacity="0.7" />
        </pattern>
        <filter id="vfp-glow4" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#c2410c" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* Subtle CAD Projection Lines of Ground Floor Footprint Underneath */}
      <g stroke="#cfc8bc" strokeWidth="1" fill="none">
        <rect x="28" y="598" width="138" height="90" />
        <rect x="166" y="598" width="186" height="64" />
        <rect x="260" y="536" width="92" height="62" strokeDasharray="3,2" />
      </g>

      {/* Top-Left Rear Open-to-Sky Ventilation Shaft Cutout (above Ground Utility) */}
      <g>
        <rect x="28" y="28" width="190" height="44" fill="#ffffff" stroke="#8a8275" strokeWidth="1" />
        <line x1="28" y1="28" x2="218" y2="72" stroke="#8a8275" strokeWidth="0.8" strokeDasharray="4,3" />
        <line x1="28" y1="72" x2="218" y2="28" stroke="#8a8275" strokeWidth="0.8" strokeDasharray="4,3" />
      </g>

      {/* ── 1. COVERED SIT-OUT TERRACE (10'6" × 9'3" — Bottom Left) ── */}
      <g
        {...roomActionProps("w-f-terrace-covered", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-f-terrace-covered") ? "url(#vfp-glow4)" : undefined}
      >
        <rect x="28" y="424" width="148" height="174" fill="url(#vfp-marble4)" />
        <text x="102" y="510" textAnchor="middle" fontSize="8" fill="#202523" fontWeight="bold">
          C. TERRACE
        </text>
        <text x="102" y="521" textAnchor="middle" fontSize="6.8" fill="#555">
          10&apos;6&quot; × 9&apos;3&quot;
        </text>
        {isSel("w-f-terrace-covered") && (
          <rect x="29" y="425" width="146" height="172" fill="rgba(201,169,107,0.22)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 2. FRONT SCENIC BALCONY (4'6" WIDE) ── */}
      <g
        {...roomActionProps("w-f-balcony", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-f-balcony") ? "url(#vfp-glow4)" : undefined}
      >
        <rect x="176" y="536" width="84" height="62" fill="url(#vfp-marble4)" />
        <line x1="176" y1="536" x2="176" y2="598" stroke="#bbb3a6" strokeWidth="0.9" strokeDasharray="3,2" />
        <text x="218" y="566" textAnchor="middle" fontSize="7.2" fill="#202523" fontWeight="bold">
          BALCONY
        </text>
        <text x="218" y="576" textAnchor="middle" fontSize="6.5" fill="#555">
          4&apos;6&quot; WIDE
        </text>
        {isSel("w-f-balcony") && (
          <rect x="177" y="537" width="82" height="60" fill="rgba(201,169,107,0.22)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 3. UPPER LOUNGE LOBBY (7'11" × 13'6" — Center Gallery) ── */}
      <g
        {...roomActionProps("w-f-lobby", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-f-lobby") ? "url(#vfp-glow4)" : undefined}
      >
        <path
          d="M 186,204 L 218,172 V 190 H 352 V 358 H 114 V 204 Z"
          fill="url(#vfp-marble4)"
        />
        <text x="158" y="276" textAnchor="middle" fontSize="7.5" fill="#202523" fontWeight="bold">
          UPPER LOBBY
        </text>
        <text x="158" y="287" textAnchor="middle" fontSize="6.5" fill="#555">
          7&apos;11&quot; × 13&apos;6&quot;
        </text>
        {isSel("w-f-lobby") && (
          <path
            d="M 187,205 L 219,173 V 191 H 264 V 357 H 115 V 205 Z"
            fill="rgba(201,169,107,0.18)"
            stroke="#c2410c"
            strokeWidth="2.5"
          />
        )}
      </g>

      {/* ── 4. CURVED DOUBLE-HEIGHT STAIR VOID & SWEEP (Right of Upper Lobby) ── */}
      <g
        {...roomActionProps("w-f-stairs", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-f-stairs") ? "url(#vfp-glow4)" : undefined}
      >
        {/* Double-Height Curved Stair Void Cutout with Diagonal X */}
        <path
          d="M 206,240 Q 206,214 232,214 H 294 V 280 Q 294,316 258,316 H 206 Z"
          fill="#ffffff"
          stroke="#444"
          strokeWidth="1.2"
        />
        <line x1="210" y1="218" x2="290" y2="312" stroke="#8a8275" strokeWidth="0.8" />
        <line x1="210" y1="312" x2="290" y2="218" stroke="#8a8275" strokeWidth="0.8" />

        {/* Sweeping Curved Descent Staircase (Right Wall & Bottom-Right Sweep) */}
        <path
          d="M 294,190 H 352 V 280 A 78,78 0 0,1 274,358 H 254 V 316 Q 294,316 294,280 Z"
          fill="#fbfaf7"
          stroke="#444"
          strokeWidth="1"
        />
        {/* Straight Right Flight Treads */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={`wfr-${i}`} x1="294" y1={196 + i * 14} x2="352" y2={196 + i * 14} stroke="#666" strokeWidth="0.8" />
        ))}
        {/* Radial Curved Fan Steps */}
        {[15, 30, 45, 60, 75, 90].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 274 + 38 * Math.cos(rad);
          const y1 = 280 + 38 * Math.sin(rad);
          const x2 = 274 + 78 * Math.cos(rad);
          const y2 = 280 + 78 * Math.sin(rad);
          return <line key={`wfa-${deg}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#666" strokeWidth="0.8" />;
        })}
        {/* DN Arrow */}
        <path d="M 248,342 L 266,342 L 260,338 M 266,342 L 260,346" fill="none" stroke="#202523" strokeWidth="1.2" strokeLinecap="round" />
        <text x="242" y="344" textAnchor="end" fontSize="6.5" fill="#202523" fontWeight="bold">DN</text>

        {isSel("w-f-stairs") && (
          <path
            d="M 294,191 H 351 V 280 A 77,77 0 0,1 274,357 H 254 V 316 H 207 V 240 Q 207,215 232,215 H 294 Z"
            fill="rgba(201,169,107,0.22)"
            stroke="#c2410c"
            strokeWidth="2.5"
          />
        )}
      </g>

      {/* ── 5. SUITE 3 BATHROOM & TOILET (6'0" × 11'1" — Upper Left) ── */}
      <g
        {...roomActionProps("w-f-toilet-rear", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-f-toilet-rear") ? "url(#vfp-glow4)" : undefined}
      >
        <rect x="28" y="204" width="86" height="154" fill="url(#vfp-bath-tile4)" />
        {/* Top-Left Vanity Counter & Round Washbasin */}
        <rect x="30" y="214" width="24" height="44" fill="#d9e2e0" stroke="#7c8784" strokeWidth="0.9" />
        <ellipse cx="43" cy="236" rx="8" ry="11" fill="#ffffff" stroke="#8a9693" strokeWidth="0.8" />
        {/* Middle-Left Rounded WC / Shower fixture */}
        <g transform="translate(30, 276)">
          <rect x="0" y="0" width="5" height="18" rx="1" fill="#dcd8d0" />
          <ellipse cx="16" cy="9" rx="12" ry="8" fill="#f8f6f2" stroke="#8a8275" strokeWidth="0.9" />
        </g>

        <text x="74" y="328" textAnchor="middle" fontSize="7" fill="#1e1b18" fontWeight="bold">
          TOILET
        </text>
        <text x="74" y="338" textAnchor="middle" fontSize="6.2" fill="#2c2824">
          6&apos;0&quot; × 11&apos;1&quot;
        </text>
        {isSel("w-f-toilet-rear") && (
          <rect x="29" y="205" width="84" height="152" fill="rgba(201,169,107,0.22)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 6. SUITE 2 BATHROOM & TOILET (10'6" × 5'5" — Wide L/Span attached to Bed 2) ── */}
      <g
        {...roomActionProps("w-f-toilet-front", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-f-toilet-front") ? "url(#vfp-glow4)" : undefined}
      >
        <rect x="28" y="358" width="148" height="66" fill="url(#vfp-bath-tile4)" />
        {/* Top-Center WC mounted on Top Wall facing Down */}
        <g transform="translate(86, 360)">
          <rect x="0" y="0" width="18" height="5" rx="1" fill="#dcd8d0" />
          <ellipse cx="9" cy="14" rx="8" ry="11" fill="#f8f6f2" stroke="#8a8275" strokeWidth="0.9" />
        </g>
        {/* Top-Right Vanity Counter & Round Washbasin */}
        <rect x="116" y="360" width="52" height="22" fill="#d9e2e0" stroke="#7c8784" strokeWidth="0.9" />
        <ellipse cx="142" cy="371" rx="11" ry="8" fill="#ffffff" stroke="#8a9693" strokeWidth="0.8" />
        {/* Door Swing on Right Wall from Bedroom 2 */}
        <path d="M 176,422 A 24,24 0 0,0 152,398" fill="none" stroke="#dcd7ce" strokeWidth="0.9" strokeDasharray="3,2" />

        <text x="58" y="394" textAnchor="middle" fontSize="7" fill="#1e1b18" fontWeight="bold">
          TOILET
        </text>
        <text x="58" y="404" textAnchor="middle" fontSize="6.2" fill="#2c2824">
          10&apos;6&quot; × 5&apos;5&quot;
        </text>
        {isSel("w-f-toilet-front") && (
          <rect x="29" y="359" width="146" height="64" fill="rgba(201,169,107,0.22)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 7. BEDROOM 2 — FRONT MASTER SUITE (12'0" × 12'11" — Lower Right) ── */}
      <g
        {...roomActionProps("w-f-bed2", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-f-bed2") ? "url(#vfp-glow4)" : undefined}
      >
        <rect x="176" y="358" width="176" height="178" fill="url(#vfp-wood4)" />

        {/* Right Full-Height Slatted Wardrobe */}
        <rect x="331" y="362" width="18" height="170" fill="#3a2310" stroke="#1f1106" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <line key={`f2w-${i}`} x1="333" y1={368 + i * 13} x2="347" y2={368 + i * 13} stroke="#634022" strokeWidth="1" />
        ))}

        {/* Ornate Patterned Rug */}
        <rect x="200" y="370" width="112" height="100" rx="2" fill="#4f290e" stroke="#d4a359" strokeWidth="1.8" />
        <rect x="206" y="376" width="100" height="88" fill="none" stroke="#b8843f" strokeWidth="1" strokeDasharray="3,2" />

        {/* King Bed — Headboard & Glowing Lamp at TOP Wall */}
        <g transform="translate(221, 364)">
          <rect x="-18" y="4" width="14" height="15" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="-11" cy="11.5" r="3.8" fill="#f7d794" />
          <rect x="74" y="4" width="14" height="15" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="81" cy="11.5" r="3.8" fill="#f7d794" />
          <rect x="0" y="2" width="70" height="84" rx="3" fill="#faf5ee" stroke="#5c3818" strokeWidth="1.2" />
          <rect x="-3" y="-2" width="76" height="7" rx="2" fill="#321907" />
          <rect x="3" y="50" width="64" height="32" rx="1.5" fill="#b4833e" opacity="0.9" />
          <rect x="6" y="10" width="26" height="14" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
          <rect x="38" y="10" width="26" height="14" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
        </g>

        {/* Bottom-Left Balcony Door Swing & Bottom-Right Window */}
        <path d="M 192,536 A 24,24 0 0,1 216,512" fill="none" stroke="#e8dcc8" strokeWidth="0.9" strokeDasharray="3,2" />
        <line x1="192" y1="536" x2="192" y2="512" stroke="#e8dcc8" strokeWidth="1.2" />
        <rect x="266" y="534" width="44" height="5" fill="#dce6e8" stroke="#202523" strokeWidth="1" />

        <text x="256" y="494" textAnchor="middle" fontSize="8" fill="#fef5e7" fontWeight="bold" stroke="#3b200a" strokeWidth="0.3">
          BEDROOM 2
        </text>
        <text x="256" y="505" textAnchor="middle" fontSize="6.8" fill="#f5e6cf">
          12&apos;0&quot; × 12&apos;11&quot;
        </text>

        {isSel("w-f-bed2") && (
          <rect x="177" y="359" width="174" height="176" fill="rgba(201,169,107,0.22)" stroke="#f59e0b" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 8. REAR BEDROOM 3 (14'6" × 11'8" — Top Left) ── */}
      <g
        {...roomActionProps("w-f-bed3", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-f-bed3") ? "url(#vfp-glow4)" : undefined}
      >
        <path d="M 28,72 H 218 V 172 L 186,204 H 28 Z" fill="url(#vfp-wood4)" />

        {/* Left Full-Height Slatted Wardrobe */}
        <rect x="30" y="76" width="18" height="124" fill="#3a2310" stroke="#1f1106" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <line key={`f3w-${i}`} x1="32" y1={82 + i * 12} x2="46" y2={82 + i * 12} stroke="#634022" strokeWidth="1" />
        ))}

        {/* Ornate Patterned Rug */}
        <rect x="64" y="80" width="114" height="94" rx="2" fill="#4f290e" stroke="#d4a359" strokeWidth="1.8" />
        <rect x="70" y="86" width="102" height="82" fill="none" stroke="#b8843f" strokeWidth="1" strokeDasharray="3,2" />

        {/* King Bed at TOP Wall */}
        <g transform="translate(86, 76)">
          <rect x="-18" y="4" width="14" height="15" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="-11" cy="11.5" r="3.8" fill="#f7d794" />
          <rect x="74" y="4" width="14" height="15" rx="2" fill="#3b200a" stroke="#1e0f04" strokeWidth="0.8" />
          <circle cx="81" cy="11.5" r="3.8" fill="#f7d794" />
          <rect x="0" y="2" width="70" height="84" rx="3" fill="#faf5ee" stroke="#5c3818" strokeWidth="1.2" />
          <rect x="-3" y="-2" width="76" height="7" rx="2" fill="#321907" />
          <rect x="3" y="50" width="64" height="32" rx="1.5" fill="#b4833e" opacity="0.9" />
          <rect x="6" y="10" width="26" height="14" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
          <rect x="38" y="10" width="26" height="14" rx="2.5" fill="#e8dcc8" stroke="#c5bcae" strokeWidth="0.8" />
        </g>

        {/* Bottom Wall TV Console */}
        <rect x="92" y="191" width="52" height="10" rx="1.5" fill="#e6d3b3" stroke="#5c3818" strokeWidth="0.9" />
        <rect x="106" y="194" width="24" height="3.5" rx="1" fill="#2d2015" />

        {/* Chamfered Entry Door Swing */}
        <line x1="186" y1="204" x2="170" y2="188" stroke="#e8dcc8" strokeWidth="1.2" />
        <path d="M 170,188 A 22,22 0 0,1 202,188" fill="none" stroke="#e8dcc8" strokeWidth="0.8" strokeDasharray="3,2" />

        <text x="120" y="179" textAnchor="middle" fontSize="7.5" fill="#fef5e7" fontWeight="bold" stroke="#3b200a" strokeWidth="0.3">
          BEDROOM 3
        </text>
        <text x="120" y="188" textAnchor="middle" fontSize="6.5" fill="#f5e6cf">
          14&apos;6&quot; × 11&apos;8&quot;
        </text>

        {isSel("w-f-bed3") && (
          <path d="M 29,73 H 217 V 172 L 186,203 H 29 Z" fill="rgba(201,169,107,0.22)" stroke="#f59e0b" strokeWidth="2.5" />
        )}
      </g>

      {/* ── 9. OPEN TERRACE & ROOFTOP STAIR (9'5" × 12'0" — Top Right) ── */}
      <g
        {...roomActionProps("w-f-terrace-open", onSelect)}
        style={{ cursor: "pointer" }}
        filter={isSel("w-f-terrace-open") ? "url(#vfp-glow4)" : undefined}
      >
        <rect x="218" y="28" width="134" height="162" fill="url(#vfp-terrace-tile4)" />
        {/* Diagonal Cutout Dashed Lines */}
        <line x1="218" y1="28" x2="352" y2="190" stroke="#777" strokeWidth="0.8" strokeDasharray="4,3" />
        <line x1="218" y1="190" x2="352" y2="28" stroke="#777" strokeWidth="0.8" strokeDasharray="4,3" />

        {/* Rooftop Staircase Flight along Right Wall & Top Return */}
        <rect x="318" y="28" width="34" height="162" fill="#f5f2eb" stroke="#666" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <line key={`rt-${i}`} x1="318" y1={52 + i * 13} x2="352" y2={52 + i * 13} stroke="#666" strokeWidth="0.8" />
        ))}
        {/* Top Return Treads & UP Arrow */}
        <rect x="288" y="28" width="30" height="24" fill="#f5f2eb" stroke="#666" strokeWidth="0.9" />
        <line x1="303" y1="28" x2="303" y2="52" stroke="#666" strokeWidth="0.8" />
        <text x="282" y="42" textAnchor="end" fontSize="6.5" fill="#202523" fontWeight="bold">UP</text>

        {/* Door Swing from Upper Lobby at Bottom-Left of Open Terrace */}
        <path d="M 222,190 A 24,24 0 0,0 246,166" fill="none" stroke="#8c7a62" strokeWidth="0.9" strokeDasharray="3,2" />
        <line x1="222" y1="190" x2="222" y2="166" stroke="#6d4c2f" strokeWidth="1.2" />

        <text x="268" y="106" textAnchor="middle" fontSize="7" fill="#202523" fontWeight="bold">
          OPEN TERRACE
        </text>
        <text x="268" y="116" textAnchor="middle" fontSize="6.4" fill="#555">
          9&apos;5&quot; × 12&apos;0&quot;
        </text>

        {isSel("w-f-terrace-open") && (
          <rect x="219" y="29" width="132" height="160" fill="rgba(201,169,107,0.22)" stroke="#c2410c" strokeWidth="2.5" />
        )}
      </g>

      {/* ── ARCHITECTURAL STRUCTURAL WALLS & OPENINGS OVERLAY ── */}
      <g stroke="#202523" strokeLinecap="square" fill="none">
        {/* Outer Boundary Silhouette */}
        <path d="M 28,598 V 28 H 352 V 536 H 260 V 598 H 28" strokeWidth="5.5" />
        {/* Front Balcony Columns */}
        <rect x="25" y="594" width="7" height="7" fill="#202523" />
        <rect x="256" y="594" width="7" height="7" fill="#202523" />

        {/* Rear OTS / Bedroom 3 Divider */}
        <line x1="28" y1="72" x2="72" y2="72" strokeWidth="3.5" />
        <line x1="158" y1="72" x2="218" y2="72" strokeWidth="3.5" />

        {/* Bedroom 3 / Open Terrace Vertical Wall + Chamfer */}
        <line x1="218" y1="28" x2="218" y2="172" strokeWidth="4" />
        <line x1="218" y1="172" x2="186" y2="204" strokeWidth="4" />
        <line x1="114" y1="204" x2="186" y2="204" strokeWidth="4" />

        {/* Open Terrace Bottom Wall (with Door Gap x=222..252) */}
        <line x1="252" y1="190" x2="352" y2="190" strokeWidth="3.5" />

        {/* Upper Toilet Right Wall */}
        <line x1="114" y1="204" x2="114" y2="358" strokeWidth="4" />
        {/* Divider between Upper Toilet & Lower Wide Toilet */}
        <line x1="28" y1="358" x2="176" y2="358" strokeWidth="4" />
        {/* Bottom Wall of Lower Toilet */}
        <line x1="28" y1="424" x2="176" y2="424" strokeWidth="4" />

        {/* Bedroom 2 Left Wall (separates Bed 2 from C. Terrace; with Toilet Door Gap at top y=396..424) */}
        <line x1="176" y1="358" x2="176" y2="394" strokeWidth="3.5" />
        <line x1="176" y1="424" x2="176" y2="536" strokeWidth="4" />
        {/* Bedroom 2 Top Wall (with Lobby Entry Door Gap x=176..218) */}
        <line x1="218" y1="358" x2="352" y2="358" strokeWidth="4" />
        {/* Bedroom 2 Bottom Wall (with Balcony Door Gap x=190..222) */}
        <line x1="176" y1="536" x2="190" y2="536" strokeWidth="4" />
        <line x1="222" y1="536" x2="260" y2="536" strokeWidth="4" />
      </g>
    </svg>
  );
}
