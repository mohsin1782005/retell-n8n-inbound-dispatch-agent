// Splits text into words that lift and recolour individually on hover.
export default function HoverText({ children, className = '' }) {
  const words = String(children).split(' ')
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className={`hw ${className}`}>{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  )
}

// Letter-by-letter bounce for the brand name.
export function Letters({ text }) {
  return (
    <>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="lt" style={{ transitionDelay: `${i * 22}ms` }}>
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </>
  )
}
