import { MarineIllustration } from "@/components/marine-illustration";

// Christmas dressing, shown only while isChristmas() (src/lib/season.ts) is true. Idea: a vessel "dressed overall",
// with lights strung bow to mast to stern. Bulbs use port red, starboard green and a warm masthead lamp.
// Server-rendered SVG and CSS only (see "Christmas" in globals.css); every part is decorative except the greeting.
// Full class names, so Tailwind finds them in the source and keeps their styles.
const LAMPS = ["xmas-lamp", "xmas-port", "xmas-lamp", "xmas-starboard"] as const;
const round = (n: number) => Math.round(n * 100) / 100;

type Point = [number, number];
// A cable sagging between two points, with bulbs spaced along it.
function cable([x1, y1]: Point, [x2, y2]: Point, sag: number, bulbs: number) {
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + sag * 2;
  const at = (t: number): Point => [round((1 - t) ** 2 * x1 + 2 * t * (1 - t) * cx + t * t * x2), round((1 - t) ** 2 * y1 + 2 * t * (1 - t) * cy + t * t * y2)];
  return { d: `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, points: Array.from({ length: bulbs }, (_, i) => at((i + 1) / (bulbs + 1))) };
}

const TILE = 240;
const TILES = 16; // 3840px: wide enough for a 4K window; the overflow is clipped.
const garland = cable([0, 1], [TILE, 1], 8, 8);

// Hangs from the bottom edge of the header and scrolls away with the page, so it never covers content further down.
export function HeaderLights() {
  return (
    <div aria-hidden className="pointer-events-none relative z-30 h-0">
      <div className="absolute inset-x-0 top-0 flex h-8 overflow-hidden">
        {Array.from({ length: TILES }, (_, tile) => (
          <svg key={tile} width={TILE} height={32} viewBox={`0 0 ${TILE} 32`} className="shrink-0" focusable="false">
            <path d={garland.d} fill="none" stroke="#4d6a7f" strokeWidth={1.25} />
            {garland.points.map(([x, y], i) => (
              <g key={x} className={`xmas-bulb ${LAMPS[i % LAMPS.length]}`} style={{ animationDelay: `${tile * 160 + i * 20}ms` }}>
                <circle cx={x} cy={y + 6} r={7.5} opacity={0.2} />
                <path d={`M${x - 1.5} ${y} h3 v2.5 h-3 Z`} fill="#4d6a7f" />
                <ellipse cx={x} cy={y + 6} rx={2.7} ry={3.9} />
              </g>
            ))}
          </svg>
        ))}
      </div>
    </div>
  );
}

// Two depths of snow over the hero photographs, behind the text. The hero's pause button stops it with the photos.
export function HeroSnow() {
  return (
    <div aria-hidden className="hero-snow absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-snow-layer hero-snow-far" />
      <div className="hero-snow-layer hero-snow-near" />
    </div>
  );
}

export function HeroGreeting() {
  return (
    <p className="mb-7 flex items-center gap-3 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
      <svg aria-hidden focusable="false" viewBox="0 0 24 24" width={26} height={26} className="xmas-lamp shrink-0"><path d="M12 0 L13.7 10.3 L24 12 L13.7 13.7 L12 24 L10.3 13.7 L0 12 L10.3 10.3 Z" /></svg>
      Merry Christmas and a happy New Year
    </p>
  );
}

// Cable runs on the workboat drawing (240×120 canvas): stern, crane knuckle, mast head, bow.
const RIGGING = [cable([38, 65], [86, 27], 4, 6), cable([86, 27], [182, 22], 7, 11), cable([182, 22], [207, 68], 3, 6)];
const TREE_LIGHTS: Point[] = [[138, 47], [134.5, 53.5], [141.5, 54.5], [137.5, 60], [132, 64.5], [144.5, 65]];

function DressedVessel() {
  let n = 0;
  return (
    <MarineIllustration kind="workboat" tone="dark">
      {/* Christmas tree standing on the working deck */}
      <path className="ln" d="M138 72 V68" />
      <path className="ln xmas-tree" d="M138 39 L132.5 49 H135 L129.5 58.5 H132.5 L126.5 68 H149.5 L143.5 58.5 H146.5 L141 49 H143.5 Z" />
      {TREE_LIGHTS.map(([x, y], i) => <circle key={x} className={LAMPS[i % LAMPS.length]} cx={x} cy={y} r={0.95} />)}
      <path className="xmas-lamp" d="M138 34 L138.9 37.6 L142.5 38.5 L138.9 39.4 L138 43 L137.1 39.4 L133.5 38.5 L137.1 37.6 Z" />
      {RIGGING.map(run => (
        <g key={run.d}>
          <path className="ln th faint" d={run.d} />
          {run.points.map(([x, y]) => (
            <g key={x} className={LAMPS[n++ % LAMPS.length]}>
              <circle cx={x} cy={y} r={3.4} opacity={0.2} />
              <circle cx={x} cy={y} r={1.25} />
            </g>
          ))}
        </g>
      ))}
    </MarineIllustration>
  );
}

export function ChristmasBand() {
  return (
    <section aria-labelledby="christmas-title" className="surface-dark mt-16 overflow-hidden md:mt-20">
      <div className="container-wide grid items-center gap-8 py-12 md:py-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
        <div>
          <h2 id="christmas-title" className="font-display text-[2rem] font-extrabold leading-[1.1] md:text-[2.75rem]">Merry Christmas from Anchorship</h2>
          <p className="mt-5 max-w-md text-on-dark md:text-lg md:leading-8">To everyone at sea and ashore: we wish you calm water, a safe watch and a good start to 2027.</p>
        </div>
        <DressedVessel />
      </div>
    </section>
  );
}
