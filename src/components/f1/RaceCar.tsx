import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  primary?: string;
  secondary?: string;
  spinning?: boolean;
  idSuffix?: string;
};

export function RaceCar({
  className,
  primary = "#e10600",
  secondary = "#0e0e14",
  spinning = true,
  idSuffix = "base",
}: Props) {
  const body = `carBody-${idSuffix}`;
  const gloss = `carGloss-${idSuffix}`;
  const shade = `carShade-${idSuffix}`;
  const tyre = `carTyre-${idSuffix}`;
  const rim = `carRim-${idSuffix}`;
  const glass = `carGlass-${idSuffix}`;
  const ground = `carGround-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 900 300"
      role="img"
      aria-label="Formula 1 car"
      className={cn("w-full", className)}
    >
      <title>Formula 1 car</title>
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="18%" stopColor={primary} />
          <stop offset="72%" stopColor={primary} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={gloss} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a2a34" />
          <stop offset="100%" stopColor="#08080c" />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ad7ff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#0b1c2a" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={tyre} cx="0.42" cy="0.35" r="0.75">
          <stop offset="0%" stopColor="#3a3a44" />
          <stop offset="55%" stopColor="#17171d" />
          <stop offset="100%" stopColor="#0a0a0e" />
        </radialGradient>
        <radialGradient id={rim} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0%" stopColor="#f2f2f6" />
          <stop offset="70%" stopColor="#b9b9c4" />
          <stop offset="100%" stopColor="#6c6c78" />
        </radialGradient>
        <linearGradient id={ground} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="25%" stopColor="#000" stopOpacity="0.55" />
          <stop offset="75%" stopColor="#000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="450" cy="268" rx="330" ry="14" fill={`url(#${ground})`} />

      <g>
        <path
          d="M120 236 L150 236 L156 214 L742 214 L748 236 L780 236 L780 244 L120 244 Z"
          fill={`url(#${shade})`}
        />
        <path d="M156 214 L742 214 L742 222 L156 222 Z" fill="#1a1a22" />
      </g>

      <g>
        <path d="M96 210 L214 210 L214 230 L96 230 Z" fill={`url(#${shade})`} />
        <path
          d="M60 206 L250 206 C258 206 262 210 262 216 L262 222 C262 228 258 232 250 232 L60 232 C52 232 48 228 48 222 L48 216 C48 210 52 206 60 206 Z"
          fill={secondary}
        />
        <path d="M60 210 L250 210 L250 216 L60 216 Z" fill="#f4f4f8" opacity="0.85" />
        <path d="M78 232 L96 232 L104 244 L86 244 Z" fill="#15151c" />
        <path d="M214 232 L232 232 L240 244 L222 244 Z" fill="#15151c" />
      </g>

      <path
        d="M262 214
           C300 214 330 210 352 202
           C372 194 392 186 420 182
           L470 178
           C488 152 512 140 545 140
           C572 140 590 148 600 162
           L648 160
           C676 158 700 166 716 178
           L752 200
           L760 214
           Z"
        fill={`url(#${body})`}
      />

      <path
        d="M470 178 L520 176 C536 152 556 146 578 150 L600 162 L560 168 Z"
        fill="#0d0d13"
        opacity="0.55"
      />

      <path
        d="M300 208 C340 202 380 192 420 184 L470 179 L470 186 C420 192 360 202 302 212 Z"
        fill={`url(#${gloss})`}
        opacity="0.55"
      />

      <path
        d="M497 158 C512 138 540 130 566 134 C584 137 594 146 598 158 L586 160 C578 148 566 143 552 143 C534 143 518 149 508 160 Z"
        fill="#101019"
      />
      <path
        d="M508 160 C518 149 534 143 552 143 C566 143 578 148 586 160 Z"
        fill={`url(#${glass})`}
      />
      <ellipse cx="547" cy="150" rx="13" ry="9" fill="#0a0a10" />
      <path d="M534 141 C540 134 556 134 562 141 Z" fill="#dfe6ec" opacity="0.8" />

      <path d="M596 162 L648 160 L648 176 L600 178 Z" fill="#101019" opacity="0.7" />
      <path d="M604 166 L642 165 L642 172 L604 173 Z" fill={primary} opacity="0.5" />

      <path
        d="M660 172 L736 168 C748 168 754 176 752 186 L744 206 L672 206 C664 196 660 184 660 172 Z"
        fill="#12121a"
        opacity="0.85"
      />
      <path d="M676 178 L738 175 L736 184 L676 187 Z" fill={primary} opacity="0.35" />

      <g>
        <path
          d="M744 196 L860 190 C868 190 872 194 872 200 L872 206 C872 212 868 216 860 216 L744 220 Z"
          fill={secondary}
        />
        <path d="M752 196 L860 191 L860 200 L752 204 Z" fill="#f4f4f8" opacity="0.8" />
        <path d="M782 118 L866 114 C874 114 878 118 878 124 L878 132 C878 138 874 142 866 142 L782 146 Z" fill={secondary} />
        <path d="M790 119 L866 115 L866 124 L790 128 Z" fill={primary} opacity="0.85" />
        <path d="M770 122 L790 122 L800 200 L780 200 Z" fill="#15151c" />
        <path d="M862 118 L878 118 L878 200 L862 200 Z" fill="#15151c" opacity="0.9" />
        <path d="M786 148 L872 145 L872 152 L786 155 Z" fill="#1c1c25" />
      </g>

      <path d="M470 182 L560 176 L560 184 L470 190 Z" fill="#ffffff" opacity="0.22" />
      <circle cx="500" cy="188" r="8" fill="#f4f4f8" opacity="0.9" />
      <text
        x="500"
        y="192"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#15151c"
        fontFamily="system-ui, sans-serif"
      >
        1
      </text>

      <g>
        <path d="M300 200 L360 196 L364 210 L300 212 Z" fill="#0c0c12" opacity="0.7" />
        <path d="M694 168 L716 176 L706 190 L688 182 Z" fill="#0c0c12" opacity="0.6" />
      </g>

      <g>
        <circle cx="252" cy="212" r="58" fill={`url(#${tyre})`} />
        <circle cx="252" cy="212" r="58" fill="none" stroke="#05050a" strokeWidth="2" />
        <circle cx="252" cy="212" r="44" fill="none" stroke="#2c2c36" strokeWidth="3" />
        <g
          className={spinning ? "animate-wheel-spin" : undefined}
          style={{ transformOrigin: "252px 212px" }}
        >
          <circle cx="252" cy="212" r="26" fill={`url(#${rim})`} />
          <circle cx="252" cy="212" r="9" fill="#3a3a44" />
          {[0, 45, 90, 135].map((angle) => (
            <rect
              key={angle}
              x="250"
              y="188"
              width="4"
              height="48"
              rx="2"
              fill="#8b8b97"
              transform={`rotate(${angle} 252 212)`}
            />
          ))}
        </g>
        <path
          d="M212 168 C236 152 272 152 296 166 L302 176 C276 162 236 162 214 178 Z"
          fill="#15151c"
          opacity="0.85"
        />
      </g>

      <g>
        <circle cx="748" cy="212" r="64" fill={`url(#${tyre})`} />
        <circle cx="748" cy="212" r="64" fill="none" stroke="#05050a" strokeWidth="2" />
        <circle cx="748" cy="212" r="49" fill="none" stroke="#2c2c36" strokeWidth="3" />
        <g
          className={spinning ? "animate-wheel-spin" : undefined}
          style={{ transformOrigin: "748px 212px" }}
        >
          <circle cx="748" cy="212" r="28" fill={`url(#${rim})`} />
          <circle cx="748" cy="212" r="10" fill="#3a3a44" />
          {[20, 65, 110, 155].map((angle) => (
            <rect
              key={angle}
              x="746"
              y="186"
              width="4"
              height="52"
              rx="2"
              fill="#8b8b97"
              transform={`rotate(${angle} 748 212)`}
            />
          ))}
        </g>
        <path
          d="M700 162 C726 144 772 144 798 160 L804 172 C776 156 726 156 702 174 Z"
          fill="#15151c"
          opacity="0.85"
        />
      </g>

      <path
        d="M310 214 L690 214 L690 222 L310 222 Z"
        fill="#0a0a10"
        opacity="0.55"
      />
    </svg>
  );
}
