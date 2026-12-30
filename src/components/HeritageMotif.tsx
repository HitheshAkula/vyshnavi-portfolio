/**
 * Subtle Indian heritage-inspired geometric line-art accents.
 * Kept whisper-thin so the portfolio feels like a luxury editorial monograph,
 * never overly decorative.
 */

export function LotusDivider({
  className = "",
  color = "#D4AF77",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}80)`,
        }}
      />
      <svg
        width="44"
        height="20"
        viewBox="0 0 44 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 opacity-85"
      >
        <path
          d="M22 2 C25 7, 25 13, 22 18 C19 13, 19 7, 22 2 Z"
          stroke={color}
          strokeWidth="0.9"
        />
        <path
          d="M22 17 C16 14, 13 9, 13 6 C17 7, 20 11, 22 17 Z"
          stroke={color}
          strokeWidth="0.85"
        />
        <path
          d="M22 17 C28 14, 31 9, 31 6 C27 7, 24 11, 22 17 Z"
          stroke={color}
          strokeWidth="0.85"
        />
        <path
          d="M4 10 L10 10 M34 10 L40 10"
          stroke={color}
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <circle cx="22" cy="10" r="1.4" fill={color} />
      </svg>
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(270deg, transparent, ${color}80)`,
        }}
      />
    </div>
  );
}

export function TempleArchFrame({
  className = "",
  color = "#D4AF77",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 24 L156 24 Q182 24 200 4 Q218 24 244 24 L400 24"
        stroke={color}
        strokeOpacity="0.65"
        strokeWidth="0.85"
      />
      <circle cx="200" cy="4" r="2.2" fill={color} fillOpacity="0.85" />
      <circle cx="152" cy="24" r="1.4" fill={color} fillOpacity="0.55" />
      <circle cx="248" cy="24" r="1.4" fill={color} fillOpacity="0.55" />
    </svg>
  );
}

export function CornerOrnament({
  className = "",
  color = "#D4AF77",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1 23 L1 5 Q1 1 5 1 L23 1"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <path d="M5 10 L5 5 L10 5" stroke={color} strokeWidth="0.75" strokeOpacity="0.45" />
      <circle cx="5" cy="5" r="1.2" fill={color} fillOpacity="0.8" />
    </svg>
  );
}

export function MandalaWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="250" cy="250" r="235" stroke="#D4AF77" strokeOpacity="0.16" strokeWidth="0.7" />
      <circle cx="250" cy="250" r="195" stroke="#D4AF77" strokeOpacity="0.12" strokeWidth="0.7" />
      <circle cx="250" cy="250" r="140" stroke="#D4AF77" strokeOpacity="0.14" strokeWidth="0.7" />
      <circle cx="250" cy="250" r="82" stroke="#D4AF77" strokeOpacity="0.14" strokeWidth="0.7" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180;
        const x1 = 250 + Math.cos(angle) * 82;
        const y1 = 250 + Math.sin(angle) * 82;
        const x2 = 250 + Math.cos(angle) * 235;
        const y2 = 250 + Math.sin(angle) * 235;
        const cx = 250 + Math.cos(angle + 0.14) * 165;
        const cy = 250 + Math.sin(angle + 0.14) * 165;
        return (
          <g key={i}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#D4AF77"
              strokeOpacity="0.09"
              strokeWidth="0.6"
            />
            <path
              d={`M ${250 + Math.cos(angle) * 140} ${250 + Math.sin(angle) * 140} Q ${cx} ${cy} ${250 + Math.cos(angle + 0.39) * 140} ${250 + Math.sin(angle + 0.39) * 140}`}
              stroke="#D4AF77"
              strokeOpacity="0.13"
              strokeWidth="0.75"
            />
          </g>
        );
      })}
    </svg>
  );
}
