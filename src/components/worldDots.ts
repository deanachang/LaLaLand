// A dotted world map, generated once from rough continent outlines (longitude, latitude).
// It's stylized on purpose: dots hide how simple the outlines are.

export type ContinentId = "northAmerica" | "southAmerica" | "europe" | "africa" | "asia" | "oceania";

type Polygon = number[][];

const LAND: Record<ContinentId, Polygon[]> = {
    northAmerica: [
        [[-168,66],[-162,70],[-140,70],[-125,72],[-95,74],[-80,73],[-62,66],[-55,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-83,29],[-90,30],[-97,27],[-97,22],[-92,18],[-87,21],[-88,16],[-83,10],[-79,8],[-82,7],[-86,12],[-92,14],[-105,20],[-110,24],[-112,29],[-117,32],[-124,40],[-124,48],[-133,56],[-150,60],[-165,60]],
        [[-55,60],[-43,60],[-20,70],[-18,80],[-35,83],[-60,82],[-72,78],[-55,70]],
        [[-90,72],[-80,73],[-75,80],[-90,82],[-110,78],[-120,74],[-105,70]],
    ],
    southAmerica: [
        [[-79,8],[-72,12],[-62,11],[-52,5],[-50,0],[-35,-6],[-39,-15],[-41,-22],[-48,-26],[-58,-35],[-63,-41],[-66,-47],[-69,-52],[-72,-54],[-75,-50],[-73,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,-1],[-77,4]],
    ],
    europe: [
        [[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[5,53],[8,57],[5,62],[12,66],[18,70],[28,71],[40,68],[45,66],[60,68],[60,55],[50,47],[40,46],[30,45],[28,41],[23,38],[20,40],[18,40],[16,38],[12,44],[8,44],[3,43],[-1,37]],
        [[-6,50],[1,51],[2,53],[-2,57],[-5,59],[-7,57],[-5,54]],
        [[-10,52],[-6,52],[-6,55],[-10,54]],
        [[-24,64],[-14,64],[-14,66],[-22,66]],
    ],
    africa: [
        [[-17,15],[-17,21],[-13,28],[-6,35],[10,37],[11,33],[20,31],[32,31],[34,28],[39,16],[43,12],[51,12],[48,5],[40,-3],[40,-15],[35,-24],[32,-29],[27,-34],[19,-35],[17,-29],[12,-17],[13,-6],[9,-1],[9,4],[4,6],[-8,4],[-13,8]],
        [[44,-25],[47,-25],[50,-15],[49,-12],[44,-16]],
    ],
    asia: [
        [[26,41],[36,36],[35,32],[34,28],[43,13],[52,16],[57,22],[59,22],[56,26],[62,25],[67,24],[72,21],[77,8],[80,15],[87,22],[92,21],[94,16],[98,8],[100,4],[104,1],[103,8],[105,10],[109,12],[108,21],[118,24],[122,30],[121,35],[126,38],[129,35],[130,42],[140,48],[142,54],[136,55],[140,60],[156,61],[163,60],[160,52],[163,58],[177,62],[180,66],[180,71],[160,70],[140,73],[110,77],[100,79],[80,73],[70,73],[60,68],[60,55],[50,47],[40,46],[42,42]],
        [[130,31],[135,34],[140,36],[142,40],[141,45],[145,44],[140,41],[136,37],[131,34]],
        [[95,5],[106,-6],[104,-6],[98,2]],
        [[109,1],[117,7],[119,1],[116,-4],[110,-3]],
        [[105,-6],[115,-8],[114,-9],[106,-7]],
        [[120,18],[122,18],[126,7],[122,7],[120,14]],
        [[80,6],[82,7],[81,10],[79,9]],
    ],
    oceania: [
        [[114,-22],[122,-18],[130,-12],[137,-12],[136,-15],[142,-11],[146,-19],[153,-25],[151,-34],[146,-39],[140,-38],[135,-35],[130,-32],[115,-34],[113,-26]],
        [[172,-34],[178,-38],[175,-42],[167,-46],[171,-41]],
        [[131,-1],[141,-3],[150,-10],[143,-9],[138,-8]],
    ],
};

const TOP_LAT = 83;
const BOTTOM_LAT = -57;
const STEP = 2.2; // degrees between dots. Smaller = more, finer dots.

export const MAP_WIDTH = 360;
export const MAP_HEIGHT = TOP_LAT - BOTTOM_LAT;

function isInside(lon: number, lat: number, poly: Polygon) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i];
        const [xj, yj] = poly[j];
        if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
            inside = !inside;
        }
    }
    return inside;
}

export type Dot = { x: number; y: number };

function buildDots() {
    const result = {} as Record<ContinentId, Dot[]>;
    const ids = Object.keys(LAND) as ContinentId[];
    ids.forEach(function (id) { result[id] = []; });

    let row = 0;
    for (let lat = TOP_LAT - 1; lat > BOTTOM_LAT; lat -= STEP, row++) {
        const shift = row % 2 === 0 ? 0 : STEP / 2; // offset every other row for a honeycomb look
        for (let lon = -180 + shift; lon < 180; lon += STEP) {
            for (const id of ids) {
                if (LAND[id].some(function (p) { return isInside(lon, lat, p); })) {
                    result[id].push({ x: lon + 180, y: TOP_LAT - lat });
                    break;
                }
            }
        }
    }
    return result;
}

export const DOTS = buildDots();

// Turns a longitude/latitude into a % position on the map, for placing the stat callouts.
export function toMapPercent(lon: number, lat: number) {
    return {
        left: ((lon + 180) / MAP_WIDTH) * 100,
        top: ((TOP_LAT - lat) / MAP_HEIGHT) * 100,
    };
}

// Which continent is at this spot on the map? u and v go 0 → 1 across and down the map.
export function continentAt(u: number, v: number): ContinentId | null {
    const lon = u * MAP_WIDTH - 180;
    const lat = TOP_LAT - v * MAP_HEIGHT;
    const ids = Object.keys(LAND) as ContinentId[];
    for (const id of ids) {
        if (LAND[id].some(function (p) { return isInside(lon, lat, p); })) { return id; }
    }
    return null;
}