const C = {
  sky: "#eef1e8",
  hillFar: "#a9c3ab",
  hillMid: "#5c8f72",
  hillNear: "#1f5f4f",
  sun: "#efa93b",
  road: "#e3ddcb",
  roadLine: "#c9622f",
  ink: "#15281f",
  water: "#3f8f9c",
  clay: "#e0623c",
};

function Sun() {
  return <circle cx="330" cy="62" r="30" fill={C.sun} opacity="0.9" />;
}

function Birds() {
  return (
    <g stroke={C.ink} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.55">
      <path d="M60 50 q8 -10 16 0 q8 -10 16 0" />
      <path d="M100 70 q6 -8 12 0 q6 -8 12 0" />
    </g>
  );
}

function Road() {
  return (
    <g>
      <path
        d="M -10 300 C 100 230, 140 230, 180 260 C 230 300, 280 210, 410 230"
        fill="none"
        stroke={C.road}
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M -10 300 C 100 230, 140 230, 180 260 C 230 300, 280 210, 410 230"
        fill="none"
        stroke={C.roadLine}
        strokeWidth="2.5"
        strokeDasharray="10 10"
        strokeLinecap="round"
      />
    </g>
  );
}

function CarGlyph({ x = 205, y = 250 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-22" y="-10" width="44" height="16" rx="6" fill={C.ink} />
      <rect x="-14" y="-20" width="26" height="14" rx="5" fill={C.ink} />
      <circle cx="-12" cy="8" r="6" fill={C.sky} stroke={C.ink} strokeWidth="3" />
      <circle cx="14" cy="8" r="6" fill={C.sky} stroke={C.ink} strokeWidth="3" />
    </g>
  );
}

function HillsBase({ children }) {
  return (
    <>
      <rect width="400" height="300" fill={C.sky} />
      <Sun />
      <Birds />
      <path d="M0 190 Q100 140 200 185 T400 175 V300 H0 Z" fill={C.hillFar} />
      <path d="M0 220 Q120 170 230 215 T400 205 V300 H0 Z" fill={C.hillMid} />
      {children}
    </>
  );
}

const SCENES = {
  hills: (
    <HillsBase>
      <Road />
      <CarGlyph />
      <path d="M0 258 Q140 230 260 262 T400 250 V300 H0 Z" fill={C.hillNear} />
    </HillsBase>
  ),
  coffee: (
    <HillsBase>
      <path d="M0 258 Q140 230 260 262 T400 250 V300 H0 Z" fill={C.hillNear} />
      {Array.from({ length: 7 }).map((_, i) => (
        <circle key={i} cx={40 + i * 48} cy={272 - (i % 2) * 6} r="10" fill="#2f6b46" />
      ))}
      <CarGlyph x={330} y={266} />
    </HillsBase>
  ),
  heritage: (
    <HillsBase>
      <path d="M0 258 Q140 230 260 262 T400 250 V300 H0 Z" fill={C.hillNear} />
      <g transform="translate(180,190)">
        <polygon points="0,-70 -18,0 18,0" fill={C.clay} />
        <rect x="-26" y="0" width="52" height="60" fill="#c9622f" />
        <rect x="-34" y="52" width="68" height="14" fill={C.ink} opacity="0.7" />
      </g>
      <Road />
    </HillsBase>
  ),
  forest: (
    <HillsBase>
      <path d="M0 258 Q140 230 260 262 T400 250 V300 H0 Z" fill={C.hillNear} />
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i} transform={`translate(${60 + i * 70} 250)`}>
          <rect x="-3" y="0" width="6" height="24" fill="#5b3a24" />
          <polygon points="0,-42 -16,4 16,4" fill="#2f6b46" />
        </g>
      ))}
      <CarGlyph x={250} y={280} />
    </HillsBase>
  ),
  beach: (
    <HillsBase>
      <path d="M0 240 Q140 200 260 235 T400 220 V300 H0 Z" fill={C.water} opacity="0.85" />
      <path d="M0 268 Q140 248 260 270 T400 260 V300 H0 Z" fill="#f0e2bd" />
      <g transform="translate(320,240)">
        <rect x="-3" y="0" width="6" height="40" fill="#5b3a24" />
        <path d="M0 0 Q30 -10 34 -30" stroke="#2f6b46" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M0 0 Q-28 -6 -34 -24" stroke="#2f6b46" strokeWidth="8" fill="none" strokeLinecap="round" />
      </g>
    </HillsBase>
  ),
  city: (
    <HillsBase>
      <path d="M0 258 Q140 230 260 262 T400 250 V300 H0 Z" fill={C.hillNear} />
      {[60, 110, 160, 210, 260, 310].map((x, i) => (
        <rect
          key={x}
          x={x}
          y={300 - (40 + (i % 3) * 22)}
          width="34"
          height={40 + (i % 3) * 22}
          fill={i % 2 ? "#2f6b46" : "#3c7a5a"}
        />
      ))}
    </HillsBase>
  ),
  car: (
    <HillsBase>
      <path d="M0 258 Q140 230 260 262 T400 250 V300 H0 Z" fill={C.hillNear} />
      <Road />
      <g transform="translate(200,240) scale(2.1)">
        <CarGlyph x={0} y={0} />
      </g>
    </HillsBase>
  ),
  airport: (
    <HillsBase>
      <path d="M0 258 Q140 230 260 262 T400 250 V300 H0 Z" fill={C.hillNear} />
      <g transform="translate(150,110) rotate(-18)">
        <path d="M0 0 L60 6 L20 18 L0 34 L-6 18 L-40 14 Z" fill={C.ink} />
      </g>
      <path d="M40 130 L340 90" stroke={C.ink} strokeWidth="1.5" strokeDasharray="4 8" opacity="0.4" />
    </HillsBase>
  ),
};

export default function Scene({ variant = "hills", className = "" }) {
  const content = SCENES[variant] || SCENES.hills;
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label={`${variant} illustration`}
      preserveAspectRatio="xMidYMid slice"
    >
      {content}
    </svg>
  );
}
