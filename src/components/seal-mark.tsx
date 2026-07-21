const TICKS = Array.from({ length: 12 }, (_, i) => i);

export default function SealMark({ size = 56 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="text-brass"
      aria-hidden="true"
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="50"
        cy="50"
        r="37"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.6"
      />
      {TICKS.map((i) => {
        const angle = (i / TICKS.length) * 2 * Math.PI - Math.PI / 2;
        const outer = 46;
        const inner = i % 3 === 0 ? 40 : 43;
        const x1 = 50 + outer * Math.cos(angle);
        const y1 = 50 + outer * Math.sin(angle);
        const x2 = 50 + inner * Math.cos(angle);
        const y2 = 50 + inner * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="1.5"
          />
        );
      })}
      <text
        x="50"
        y="47"
        textAnchor="middle"
        className="fill-current font-display"
        fontSize="22"
      >
        F&C
      </text>
      <text
        x="50"
        y="63"
        textAnchor="middle"
        className="fill-current font-mono"
        fontSize="7"
        letterSpacing="1.5"
      >
        EST. NOW
      </text>
    </svg>
  );
}
