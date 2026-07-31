export default function WateringProgressRing({ progress, status, size = 48, strokeWidth = 4 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedProgress = Math.min(Math.max(progress, 0), 150);
  const offset = circumference - (Math.min(clampedProgress, 100) / 100) * circumference;

  const colorMap = {
    ok: { stroke: 'var(--color-success)', trail: 'var(--color-success-subtle)' },
    'due today': { stroke: 'var(--color-warning)', trail: 'var(--color-warning-subtle)' },
    overdue: { stroke: 'var(--color-danger)', trail: 'var(--color-danger-subtle)' },
  };
  const colors = colorMap[status] || colorMap.ok;

  const displayValue =
    status === 'overdue' ? '!' : status === 'due today' ? '!' : `${100 - Math.min(clampedProgress, 100)}%`;

  return (
    <div className="progress-ring" style={{ width: size, height: size }} id="progress-ring">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Trail */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.trail}
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.2s ease' }}
        />
      </svg>
      <span
        className="progress-ring__label"
        style={{ color: colors.stroke }}
      >
        {displayValue}
      </span>
    </div>
  );
}
