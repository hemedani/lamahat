/**
 * Hero illustration — an Islamic fanous (lantern) hanging inside a mihrab
 * arch, set against a quiet field of faint stars and three softly flickering
 * orbit rings.
 *
 * Pure decorative SVG: every colour comes from the `--lamp-*` / palette tokens
 * in `globals.css`, so it reads as a glowing brass lantern in the dark
 * "Observatory" theme and a warm ink-and-gold engraving in the light
 * "Manuscript" theme. A soft fade mask eases the chain and the finial into
 * the background at the top and bottom; motion (flame flicker, breathing
 * halo, slow orbit, star twinkle) is disabled by the global
 * `prefers-reduced-motion` rule.
 */

const STARS: ReadonlyArray<{
  x: number;
  y: number;
  r: number;
  delay: string;
  color: string;
}> = [
  { x: 68, y: 92, r: 1.5, delay: "0s", color: "text-saffron" },
  { x: 342, y: 118, r: 1.2, delay: "1.1s", color: "text-turquoise" },
  { x: 118, y: 170, r: 1.1, delay: "2.4s", color: "text-iris" },
  { x: 302, y: 196, r: 1.6, delay: "0.7s", color: "text-saffron" },
  { x: 52, y: 268, r: 1.3, delay: "1.8s", color: "text-rose" },
  { x: 372, y: 290, r: 1.1, delay: "3.1s", color: "text-sky" },
  { x: 78, y: 352, r: 1.7, delay: "0.4s", color: "text-turquoise" },
  { x: 356, y: 372, r: 1.4, delay: "2.2s", color: "text-saffron" },
  { x: 44, y: 430, r: 1.1, delay: "2.9s", color: "text-iris" },
  { x: 388, y: 452, r: 1.5, delay: "1.3s", color: "text-rose" },
  { x: 94, y: 500, r: 1.2, delay: "0.9s", color: "text-saffron" },
  { x: 330, y: 512, r: 1.6, delay: "3.4s", color: "text-turquoise" },
  { x: 146, y: 566, r: 1.1, delay: "2s", color: "text-iris" },
  { x: 286, y: 580, r: 1.3, delay: "1.6s", color: "text-saffron" },
  { x: 30, y: 560, r: 0.9, delay: "3.7s", color: "text-sky" },
  { x: 398, y: 190, r: 0.9, delay: "2.6s", color: "text-rose" },
];

function Star({
  x,
  y,
  r,
  delay,
  color,
}: {
  x: number;
  y: number;
  r: number;
  delay: string;
  color: string;
}) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      className={`fanous-star ${color}`}
      style={{ animationDelay: delay }}
    >
      <circle r={r * 3.4} className="fanous-star-halo" />
      <circle r={r} className="fanous-star-core" />
    </g>
  );
}

export function HeroLamp({ className = "" }: { className?: string }) {
  return (
    <figure className={`relative mx-auto w-full max-w-[430px] ${className}`.trim()}>
      <svg
        viewBox="0 0 420 640"
        className="fanous-svg h-auto w-full overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="fanousHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" className="fanous-halo-stop-0" />
            <stop offset="42%" className="fanous-halo-stop-1" />
            <stop offset="100%" className="fanous-halo-stop-2" />
          </radialGradient>
          <radialGradient id="fanousGlass" cx="50%" cy="50%" r="58%">
            <stop offset="0%" className="fanous-glass-stop-0" />
            <stop offset="58%" className="fanous-glass-stop-1" />
            <stop offset="100%" className="fanous-glass-stop-2" />
          </radialGradient>
          <linearGradient id="fanousArchFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" className="fanous-arch-stop-0" />
            <stop offset="100%" className="fanous-arch-stop-1" />
          </linearGradient>
          <radialGradient id="fanousFlame" cx="50%" cy="72%" r="70%">
            <stop offset="0%" className="fanous-flame-stop-0" />
            <stop offset="62%" className="fanous-flame-stop-1" />
            <stop offset="100%" className="fanous-flame-stop-2" />
          </radialGradient>
          <radialGradient id="fanousFlameCore" cx="50%" cy="70%" r="70%">
            <stop offset="0%" className="fanous-flame-core-stop-0" />
            <stop offset="100%" className="fanous-flame-core-stop-1" />
          </radialGradient>
          {/* Soft fade at the very top (chain tip, arch point) and bottom (finial, arch feet) */}
          <linearGradient
            id="fanousFadeGrad"
            x1="0"
            y1="40"
            x2="0"
            y2="620"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="white" stopOpacity="0.15" />
            <stop offset="0.1" stopColor="white" stopOpacity="0.65" />
            <stop offset="0.24" stopColor="white" stopOpacity="1" />
            <stop offset="0.78" stopColor="white" stopOpacity="1" />
            <stop offset="0.9" stopColor="white" stopOpacity="0.7" />
            <stop offset="1" stopColor="white" stopOpacity="0.2" />
          </linearGradient>
          <mask
            id="fanousFade"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="420"
            height="640"
          >
            <rect x="0" y="0" width="420" height="640" fill="url(#fanousFadeGrad)" />
          </mask>
        </defs>

        {/* Halo */}
        <circle
          cx="210"
          cy="366"
          r="178"
          fill="url(#fanousHalo)"
          stroke="none"
          className="fanous-halo-pulse"
        />

        {/* Mihrab arch */}
        <g mask="url(#fanousFade)">
          <path
            d="M46 612V268C46 164 112 98 210 54C308 98 374 164 374 268V612Z"
            fill="url(#fanousArchFill)"
            className="fanous-arch"
          />
          <path
            d="M70 612V282C70 188 128 128 210 88C292 128 350 188 350 282V612"
            className="fanous-arch-inner"
          />
        </g>

        {/* Faint star field */}
        <g className="fanous-stars">
          {STARS.map((star) => (
            <Star key={`${star.x}-${star.y}`} {...star} />
          ))}
        </g>

        {/* Observatory orbit rings — three quiet, slowly flickering rings */}
        <g className="fanous-orbit">
          <g className="fanous-ring-pulse">
            <circle
              cx="210"
              cy="366"
              r="176"
              className="fanous-ring animate-spin-slow"
              strokeDasharray="2.5 9"
            />
          </g>
          <g className="fanous-ring-pulse fanous-ring-pulse-b">
            <circle
              cx="210"
              cy="366"
              r="148"
              className="fanous-ring animate-spin-reverse"
              strokeDasharray="2 10"
              style={{ animationDuration: "96s" }}
            />
          </g>
          <g className="fanous-ring-pulse fanous-ring-pulse-c">
            <circle
              cx="210"
              cy="366"
              r="120"
              className="fanous-ring animate-spin-slow"
              strokeDasharray="1.5 8"
              style={{ animationDuration: "118s" }}
            />
          </g>
          <circle cx="386" cy="366" r="3" className="fanous-orbit-dot-a" />
          <circle cx="34" cy="366" r="2.4" className="fanous-orbit-dot-b" />
        </g>

        <g mask="url(#fanousFade)">
          {/* Chain */}
          <g className="fanous-chain">
            <circle cx="210" cy="68" r="3.6" />
            <path d="M210 72V198" className="fanous-chain-line" />
            {[88, 106, 124, 142, 160, 178].map((y) => (
              <path
                key={y}
                d={`M210 ${y - 4}l3.4 4-3.4 4-3.4-4Z`}
                className="fanous-chain-bead"
              />
            ))}
            <circle cx="210" cy="198" r="7" className="fanous-ring-strong" />
          </g>

          {/* ── The fanous ─────────────────────────────────────────────── */}
          <g className="fanous-lantern">
            {/* Dome + crown + collar — softened */}
            <g className="fanous-soft">
              <path
                d="M210 205C192 211 181 227 179 245H241C239 227 228 211 210 205Z"
                className="fanous-brass"
              />
              <path d="M210 206V245" className="fanous-brass-line" opacity="0.4" />
              <path
                d="M190 213C196 222 199 233 200 245M230 213C224 222 221 233 220 245"
                className="fanous-brass-line"
                opacity="0.35"
              />
              <path d="M172 245H248L252 257H168Z" className="fanous-brass" />
              {[180, 190, 200, 210, 220, 230, 240].map((x) => (
                <circle key={x} cx={x} cy={251} r="1.3" className="fanous-brass-dot" />
              ))}
              <path d="M168 257H252L257 272H163Z" className="fanous-brass" />
              {[176, 193, 210, 227, 244].map((x) => (
                <path
                  key={x}
                  d={`M${x} 261.2l2.4 3-2.4 3-2.4-3Z`}
                  className="fanous-brass-dot"
                />
              ))}
            </g>

            {/* Glass body */}
            <path
              d="M170 272H250C280 284 296 304 296 336C296 372 288 412 268 446C262 456 258 466 256 472H164C162 466 158 456 152 446C132 412 124 372 124 336C124 304 140 284 170 272Z"
              fill="url(#fanousGlass)"
              className="fanous-glass-body"
            />

            {/* Inner glow */}
            <circle cx="210" cy="384" r="62" fill="url(#fanousHalo)" stroke="none" opacity="0.6" />

            {/* Brass ribs + bands */}
            <path d="M210 272V472" className="fanous-brass-line" />
            <path
              d="M188 274C168 310 160 354 166 404C168 430 174 454 182 472"
              className="fanous-brass-line"
            />
            <path
              d="M232 274C252 310 260 354 254 404C252 430 246 454 238 472"
              className="fanous-brass-line"
            />
            <path
              d="M138 320C178 330 242 330 282 320M152 430C186 439 234 439 268 430"
              className="fanous-brass-line-soft"
            />

            {/* Flame */}
            <g className="fanous-flame">
              <path
                d="M210 330C224 352 232 369 232 384C232 401 222 412 210 412C198 412 188 401 188 384C188 369 196 352 210 330Z"
                fill="url(#fanousFlame)"
              />
              <path
                d="M210 358C218 371 222 381 222 390C222 400 216 406 210 406C204 406 198 400 198 390C198 381 202 371 210 358Z"
                fill="url(#fanousFlameCore)"
              />
            </g>

            {/* Oil lamp + stem */}
            <path d="M194 412H226L221 421H199Z" className="fanous-brass" />
            <path d="M210 421V458" className="fanous-brass-line" />
            <path d="M198 458H222L218 466H202Z" className="fanous-brass" />

            {/* Base collars + finial — softened */}
            <g className="fanous-soft">
              <path d="M170 472H250L258 492H162Z" className="fanous-brass" />
              {[180, 195, 210, 225, 240].map((x) => (
                <circle key={x} cx={x} cy={482} r="1.4" className="fanous-brass-dot" />
              ))}
              <path d="M176 492H244L235 505H185Z" className="fanous-brass" />
              <circle cx="210" cy="509" r="4.6" className="fanous-brass" />
              <path d="M210 514V528" className="fanous-brass-line" />
              <path d="M210 528L216 538L210 552L204 538Z" className="fanous-brass" />
            </g>
          </g>
        </g>

        {/* Plinth */}
        <g className="fanous-plinth">
          <path d="M28 612H392" />
          <path d="M62 622H358" opacity="0.45" />
          <circle cx="28" cy="612" r="2" />
          <circle cx="392" cy="612" r="2" />
        </g>
      </svg>
    </figure>
  );
}
