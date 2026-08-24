export function BlueprintPortrait() {
  return (
    <svg
      viewBox="0 0 480 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <pattern id="bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="rgba(59,130,246,0.12)"
            strokeWidth="1"
          />
        </pattern>
        <linearGradient id="bp-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <rect width="480" height="560" fill="url(#bp-grid)" rx="24" />
      <rect
        x="0.5"
        y="0.5"
        width="479"
        height="559"
        rx="24"
        stroke="rgba(59,130,246,0.35)"
      />

      {/* wireframe bust silhouette */}
      <g stroke="url(#bp-fade)" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M240 90 C 190 90 160 130 160 180 C 160 220 180 250 205 265 L 205 300 C 140 320 90 370 80 460 L 80 500 L 400 500 L 400 460 C 390 370 340 320 275 300 L 275 265 C 300 250 320 220 320 180 C 320 130 290 90 240 90 Z" />
        <ellipse cx="240" cy="178" rx="60" ry="70" opacity="0.6" />
        <path d="M180 175 Q240 140 300 175" opacity="0.6" />
        <path d="M105 470 L 375 470" opacity="0.4" />
      </g>

      {/* blueprint node graph overlay */}
      <g stroke="#3b82f6" strokeWidth="1.5">
        <circle cx="90" cy="130" r="4" fill="#3b82f6" />
        <circle cx="390" cy="150" r="4" fill="#3b82f6" />
        <circle cx="60" cy="340" r="4" fill="#3b82f6" />
        <circle cx="420" cy="380" r="4" fill="#3b82f6" />
        <circle cx="240" cy="60" r="4" fill="#3b82f6" />
        <path d="M90 130 L 160 165" opacity="0.5" strokeDasharray="4 4" />
        <path d="M390 150 L 320 175" opacity="0.5" strokeDasharray="4 4" />
        <path d="M60 340 L 130 330" opacity="0.5" strokeDasharray="4 4" />
        <path d="M420 380 L 350 360" opacity="0.5" strokeDasharray="4 4" />
        <path d="M240 60 L 240 90" opacity="0.5" strokeDasharray="4 4" />
      </g>

      <text
        x="90"
        y="115"
        fill="#a1a1aa"
        fontSize="11"
        fontFamily="monospace"
        letterSpacing="1"
      >
        BP_Character
      </text>
      <text
        x="330"
        y="145"
        fill="#a1a1aa"
        fontSize="11"
        fontFamily="monospace"
        letterSpacing="1"
      >
        EventTick
      </text>
      <text
        x="20"
        y="335"
        fill="#a1a1aa"
        fontSize="11"
        fontFamily="monospace"
        letterSpacing="1"
      >
        Optimize
      </text>
    </svg>
  );
}
