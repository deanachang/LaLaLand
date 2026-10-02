import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import "./Problem.css";
import { between } from "./between";
import { DOTS, MAP_WIDTH, MAP_HEIGHT, continentAt, type ContinentId } from "./worldDots";
import boxImage from "../assets/home/box.png";
import mapAsia from "../assets/home/asia.png";
import mapEurope from "../assets/home/europe.png";
import mapAfrica from "../assets/home/africa.png";
import mapAustralia from "../assets/home/australia.png";
import mapNorth from "../assets/home/north.png";
import mapSouth from "../assets/home/south.png";
   
type MapArt = { ratio: number; base?: string; continents: Record<ContinentId, string> };
const MAP_ART = {
    ratio: 2000 / 1000, 
    continents: {
        asia: mapAsia,
        europe: mapEurope,
        africa: mapAfrica,
        northAmerica: mapNorth,
        southAmerica: mapSouth,
        oceania: mapAustralia,
    },
} as MapArt | null;

type RegionId = ContinentId | "world";
type MapStat = { value: string; label: string };
type Region = { id: RegionId; name: string; color: string; stats: MapStat[] };

const REGIONS: Region[] = [
    {
        id: "world", name: "The world", color: "#ffffff",
        stats: [
            { value: "173,727", label: "solid organ transplants were performed worldwide in 2024" },
            { value: "<10%", label: "of the worldwide need is met" },
        ],
    },
    { id: "asia", name: "Asia", color: "#bcfbb0", stats: [{ value: "300,000", label: "are on the waiting list for organ transplantation in China each year." }, { value: "1 in 6", label: "people experience biopsy-confirmed acute rejection in South Korea." }] },
    { id: "europe", name: "Europe", color: "#f6f993", stats: [{ value: "1 person every hour", label: "die waiting for an organ in 2024." }, { value: "30-40%", label: "experience heart-transplant rejection within the first year." }] },
    { id: "africa", name: "Africa", color: "#fecf7e", stats: [{ value: "2 in 3", label: "surveyed African countries had no kidney-transplant services." }, { value: "1 in 13", label: "heart-transplant referrals died during assessment." }] },
    { id: "northAmerica", name: "North America", color: "#fb9393", stats: [{ value: "109,817", label: "people are on the national waiting list." }, { value: "12", label: "people die each day waiting for an organ." }] },
    { id: "southAmerica", name: "South America", color: "#faa1ca", stats: [{ value: "Over 7,000", label: "people are waiting for organs in Argentina." }, { value: "33 children", label: "died waiting for a heart in Brazil in 2025." }] },
    { id: "oceania", name: "Australia", color: "#a0e3fc", stats: [{ value: "2,000", label: "Australians are currently on the organ-transplant waiting lists." }, { value: "381", label: "patients died before receiving a kidney transplant in a national study." }] },
];

const CONTINENT_IDS = Object.keys(DOTS) as ContinentId[];

function regionById(id: RegionId) {
    return REGIONS.find(function (r) { return r.id === id; }) ?? REGIONS[0];
}

type PillStat = { value: string; label: string; image?: string };

const PILL_STATS: PillStat[] = [
    { value: "Every day", label: "anti-rejection pills, for as long as the organ lasts" },
    { value: "For life", label: "stopping them means the body attacks the organ" },
    { value: "10+", label: "pills a day is common in the first year" },
    { value: "Infections", label: "hit harder when the immune system is held down" },
    { value: "Up to 100×", label: "higher risk of some skin cancers" },
    { value: "10–30%", label: "of recipients develop diabetes after transplant" },
    { value: "Kidneys", label: "can be damaged over time by the core anti-rejection drugs" },
    { value: "Tremors", label: "a common side effect" },
    { value: "Bone loss", label: "from long-term steroids" },
    { value: "Weight gain", label: "from long-term steroids" },
    { value: "Insomnia", label: "and mood swings" },
    { value: "High BP", label: "is very common after transplant" },
    { value: "20–50%", label: "of kidney recipients miss doses, a leading cause of rejection" },
    { value: "10–15 yrs", label: "is roughly how long a deceased-donor kidney lasts" },
];

const PILL_COLORS: [string, string][] = [
    ["#ff7a6b", "#fff1ec"], ["#4f8cff", "#e6efff"], ["#ffc93c", "#fff8e1"], ["#3ccf91", "#e4f9ef"],
    ["#b28bff", "#f2ecff"], ["#ff9b3d", "#fff2e3"], ["#ff6fa8", "#ffeef5"], ["#2ec4d6", "#e2f8fb"],
];

const LINE_1_AT = 0.02;
const LINE_2_AT = 0.06;
const MAP_AT = 0.1;
const FRAME_2_AT = 0.46; 
const LINE_3_AT = 0.5;
const LINE_4_AT = 0.54;
const BOX_AT = 0.6;
const FIRST_PILL_AT = 0.65;
const LAST_PILL_AT = 0.95;

function fixedRandom(seed: number) {
    const x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
}

const GOLDEN_ANGLE = 137.508;

const PILLS = PILL_STATS.map(function (stat, i) {
    const t = PILL_STATS.length > 1 ? i / (PILL_STATS.length - 1) : 0;
    const angle = ((i * GOLDEN_ANGLE + fixedRandom(i) * 30) * Math.PI) / 180;
    // % of the stage size. The CSS also clamps it so pills never leave the frame.
    const distance = 18 + t * 16 + fixedRandom(i + 100) * 8;
    const [colorA, colorB] = PILL_COLORS[i % PILL_COLORS.length];
    return {
        ...stat,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        rotate: (fixedRandom(i + 200) - 0.5) * 50,
        scale: 0.85 + fixedRandom(i + 300) * 0.25,
        floatDelay: fixedRandom(i + 400) * 3,
        colorA,
        colorB,
        showAt: FIRST_PILL_AT + (LAST_PILL_AT - FIRST_PILL_AT) * Math.sqrt(t),
    };
});

const DotContinent = memo(function DotContinent(props: { id: ContinentId; className: string }) {
    return (
        <g className={props.className} style={{ "--c": regionById(props.id).color } as CSSProperties}>
            {DOTS[props.id].map(function (d, i) {
                return <circle key={i} cx={d.x} cy={d.y} r={0.8} />;
            })}
        </g>
    );
});

type HitMap = { w: number; h: number; data: Uint8ClampedArray };
type PointerLike = { clientX: number; clientY: number; currentTarget: HTMLElement };

export function Problem() {
    const sectionRef = useRef<HTMLElement>(null);
    const [selected, setSelected] = useState<RegionId>("world");
    const [hovered, setHovered] = useState<ContinentId | null>(null);
    const hitMaps = useRef<Partial<Record<ContinentId, HitMap>>>({});

    useEffect(function () {
        const section = sectionRef.current;
        if (section === null) { return; }

        const frame1 = section.querySelector(".problem-frame-1");
        const frame2 = section.querySelector<HTMLElement>(".problem-frame-2");
        const lines = [1, 2, 3, 4].map(function (n) { return section.querySelector(".problem-line-" + n); });
        const mapLayout = section.querySelector(".map-layout");
        const box = section.querySelector<HTMLElement>(".problem-box");
        const pills = section.querySelectorAll(".pill");
        let lastPillCount = 0;

        const whenScrolling = function () {
            const rect = section.getBoundingClientRect();
            const pinnedLength = rect.height - window.innerHeight;
            const progress = between(-rect.top, 0, pinnedLength);

            frame1?.classList.toggle("active", progress < FRAME_2_AT);
            lines[0]?.classList.toggle("in", progress > LINE_1_AT);
            lines[1]?.classList.toggle("in", progress > LINE_2_AT);
            mapLayout?.classList.toggle("in", progress > MAP_AT);

            frame2?.classList.toggle("active", progress >= FRAME_2_AT);
            lines[2]?.classList.toggle("in", progress > LINE_3_AT);
            lines[3]?.classList.toggle("in", progress > LINE_4_AT);
            box?.classList.toggle("in", progress > BOX_AT);

            let pillCount = 0;
            for (let i = 0; i < pills.length; i++) {
                const isIn = progress > PILLS[i].showAt;
                pills[i].classList.toggle("in", isIn);
                if (isIn) { pillCount++; }
            }
            frame2?.style.setProperty("--pile", String(pillCount / PILLS.length));

            if (box !== null && pillCount > lastPillCount) {
                box.classList.remove("rattle");
                void box.offsetWidth;
                box.classList.add("rattle");
            }
            lastPillCount = pillCount;
        };

        whenScrolling();
        window.addEventListener("scroll", whenScrolling, { passive: true });
        window.addEventListener("resize", whenScrolling);
        return function () {
            window.removeEventListener("scroll", whenScrolling);
            window.removeEventListener("resize", whenScrolling);
        };
    }, []);

    useEffect(function () {
        if (MAP_ART === null) { return; }
        const art = MAP_ART;
        let cancelled = false;

        CONTINENT_IDS.forEach(function (id) {
            const img = new Image();
            img.onload = function () {
                if (cancelled) { return; }
                const w = 400; // a small copy is plenty for click detection
                const h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
                const canvas = document.createElement("canvas");
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext("2d", { willReadFrequently: true });
                if (ctx === null) { return; }
                ctx.drawImage(img, 0, 0, w, h);
                hitMaps.current[id] = { w, h, data: ctx.getImageData(0, 0, w, h).data };
            };
            img.src = art.continents[id];
        });

        return function () { cancelled = true; };
    }, []);

    function continentUnder(e: PointerLike): ContinentId | null {
        const rect = e.currentTarget.getBoundingClientRect();
        const u = (e.clientX - rect.left) / rect.width;
        const v = (e.clientY - rect.top) / rect.height;
        if (u < 0 || u > 1 || v < 0 || v > 1) { return null; }

        if (MAP_ART === null) { return continentAt(u, v); }

        for (let i = CONTINENT_IDS.length - 1; i >= 0; i--) {
            const id = CONTINENT_IDS[i];
            const m = hitMaps.current[id];
            if (!m) { continue; }
            const x = Math.min(m.w - 1, Math.floor(u * m.w));
            const y = Math.min(m.h - 1, Math.floor(v * m.h));
            if (m.data[(y * m.w + x) * 4 + 3] > 30) { return id; } 
        }
        return null;
    }

    function choose(id: RegionId) {
        setSelected(id === selected ? "world" : id);
    }

    function continentClass(id: ContinentId) {
        return "continent" + (id === selected ? " lit" : "") + (id === hovered ? " hover" : "");
    }

    const region = regionById(selected);
    const ratio = MAP_ART ? MAP_ART.ratio : MAP_WIDTH / MAP_HEIGHT;
    const mapClass =
        "world-map" + (selected !== "world" ? " has-active" : "") + (hovered ? " is-hovering" : "");

    return (
        <section className="home-problem" ref={sectionRef}>
            <div className="home-problem-screen">

                {/* ---------- FRAME 1: map ---------- */}
                <div className="problem-frame problem-frame-1">
                    <div className="problem-text">
                        <p className="problem-line problem-line-1">
                            Every donor is a second chance at a new life.
                        </p>
                        <p className="problem-line problem-line-2">
                            But the body doesn't always see it that way.
                        </p>
                    </div>

                    <div className="map-layout">
                        <div className="map-area">
                            <div
                                className={mapClass}
                                style={{ "--ratio": ratio } as CSSProperties}
                                onPointerMove={function (e) { setHovered(continentUnder(e)); }}
                                onPointerLeave={function () { setHovered(null); }}
                                onClick={function (e) {
                                    const id = continentUnder(e);
                                    if (id !== null) { choose(id); }
                                }}
                                aria-hidden="true"
                            >
                                {MAP_ART ? (
                                    <>
                                        {MAP_ART.base && <img className="map-base" src={MAP_ART.base} alt="" />}
                                        {CONTINENT_IDS.map(function (id) {
                                            return (
                                                <img
                                                    key={id}
                                                    className={continentClass(id) + " continent-art"}
                                                    style={{ "--c": regionById(id).color } as CSSProperties}
                                                    src={MAP_ART!.continents[id]}
                                                    alt=""
                                                    draggable={false}
                                                />
                                            );
                                        })}
                                    </>
                                ) : (
                                    <svg className="world-map-dots" viewBox={"0 0 " + MAP_WIDTH + " " + MAP_HEIGHT}>
                                        {CONTINENT_IDS.map(function (id) {
                                            return <DotContinent key={id} id={id} className={continentClass(id)} />;
                                        })}
                                    </svg>
                                )}
                            </div>
                        </div>

                        <aside className="map-panel" style={{ "--c": region.color } as CSSProperties} aria-live="polite">
                            <div className="map-panel-stats" key={selected}>
                                <h3 className="map-panel-name">{region.name}</h3>
                                {region.stats.map(function (stat, i) {
                                    return (
                                        <div className="map-stat" key={i}>
                                            <span className="map-stat-value">{stat.value}</span>
                                            <span className="map-stat-label">{stat.label}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            <p className="map-hint">Tap a continent to see its numbers.</p>

                            <div className="map-chips">
                                {REGIONS.map(function (r) {
                                    return (
                                        <button
                                            key={r.id}
                                            type="button"
                                            className={"map-chip" + (r.id === selected ? " active" : "")}
                                            style={{ "--c": r.color } as CSSProperties}
                                            aria-pressed={r.id === selected}
                                            onClick={function () { setSelected(r.id); }}
                                        >
                                            {r.name}
                                        </button>
                                    );
                                })}
                            </div>
                        </aside>
                    </div>
                </div>

                {/* ---------- FRAME 2: pills ---------- */}
                <div className="problem-frame problem-frame-2">
                    <div className="problem-text">
                        <p className="problem-line problem-line-3">
                            Even a perfect match is still a stranger to the immune system.
                        </p>
                        <p className="problem-line problem-line-4">
                            So recipients hold it back with immunosuppressants. Every day, for life.
                        </p>
                    </div>

                    <div className="problem-stage">
                        <img className="problem-box" src={boxImage} alt="Organ transport box" />

                        {PILLS.map(function (pill, i) {
                            const style = {
                                "--x": pill.x,
                                "--y": pill.y,
                                "--r": pill.rotate,
                                "--s": pill.scale,
                                "--a": pill.colorA,
                                "--b": pill.colorB,
                                "--z": 10 + i,
                                "--float-delay": pill.floatDelay,
                            } as CSSProperties;

                            return (
                                <div className="pill" style={style} key={i}>
                                    <div className="pill-body">
                                        <div className="pill-shape">
                                            {pill.image ? (
                                                <img className="pill-art" src={pill.image} alt="" />
                                            ) : (
                                                <>
                                                    <span className="pill-half a" />
                                                    <span className="pill-half b" />
                                                </>
                                            )}
                                            <span className="pill-value">{pill.value}</span>
                                        </div>
                                        <span className="pill-label">{pill.label}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
}