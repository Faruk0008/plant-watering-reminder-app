export default function WateringProgressRing({ progress, status, size = 56, strokeWidth = 5 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedProgress = Math.min(Math.max(progress, 0), 150);
  const offset = circumference - (Math.min(clampedProgress, 100) / 100) * circumference;

  const colorMap = {
    ok: { stroke: '#22c55e', trail: 'rgba(34,197,94,0.15)' },
    'due today': { stroke: '#eab308', trail: 'rgba(234,179,8,0.15)' },
    overdue: { stroke: '#ef4444', trail: 'rgba(239,68,68,0.15)' },
  };
  const colors = colorMap[status] || colorMap.ok;

  const displayValue =
    status === 'overdue' ? '!' : status === 'due today' ? '💧' : `${100 - Math.min(clampedProgress, 100)}%`;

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
          style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.3s ease' }}
        />
      </svg>
      <span
        className="progress-ring__label"
        style={{ color: colors.stroke, fontSize: status === 'due today' ? '1rem' : '0.65rem' }}
      >
        {displayValue}
      </span>
    </div>
  );
}
