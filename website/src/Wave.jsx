// Animated voice-waveform bars. Used as the "voice agent" symbol across the page.
const BASE = [0.45, 0.8, 1, 0.7, 0.9, 0.55, 0.85, 0.6, 1, 0.5, 0.75]

export default function Wave({ bars = 5, h = 18, className = '', paused = false }) {
  return (
    <span
      className={`wave ${className} ${paused ? 'paused' : ''}`}
      style={{ '--h': `${h}px` }}
      aria-hidden="true"
    >
      {Array.from({ length: bars }).map((_, i) => (
        <i
          key={i}
          style={{
            '--s': BASE[i % BASE.length],
            animationDelay: `${((i * 0.137) % 1.1).toFixed(2)}s`,
          }}
        />
      ))}
    </span>
  )
}

export function Logo({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label="Marlowe and Vane logo">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22D3EE" />
          <stop offset=".55" stopColor="#8B7CFF" />
          <stop offset="1" stopColor="#FF7A45" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#lg)" />
      <path d="M20 6.5s-9.5 10-9.5 17a9.5 9.5 0 0 0 19 0c0-7-9.5-17-9.5-17z" fill="#fff" />
      <rect x="14.6" y="21" width="2.6" height="7" rx="1.3" fill="#7C6CF2" />
      <rect x="18.7" y="17.5" width="2.6" height="14" rx="1.3" fill="#7C6CF2" />
      <rect x="22.8" y="20" width="2.6" height="9" rx="1.3" fill="#7C6CF2" />
    </svg>
  )
}
