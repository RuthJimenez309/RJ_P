const colors = ["#ec980f", "#e4718a", "#f6b3bf", "#ec980f", "#ee93a5", "#d95f7b"];

export function Waves({ className = "" }: { className?: string }) {
  const step = 86;
  return (
    <svg className={`waves ${className}`} viewBox="0 0 860 900" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
      <g className="waves-move">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d={`M${i * step + 100},-450 q75,112 0,225 ${"t0,225 ".repeat(7)}`}
            fill="none"
            stroke={colors[i % colors.length]}
            strokeWidth={step + 14}
          />
        ))}
      </g>
    </svg>
  );
}
