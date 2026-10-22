export type Tone = 'consumer' | 'engaged' | 'passive' | 'overall'

export type BarDatum = {
  label: string
  value: number
  display: string
  tone: Tone
}

/**
 * Horizontal bar chart drawn from documented project figures only.
 * Every bar is scaled from zero against `max`, and every value is printed as text.
 */
export function BarChart({ id, title, unit, data, max }: {
  id: string
  title: string
  unit: string
  data: BarDatum[]
  max: number
}) {
  return (
    <div className="chart">
      <p className="chart-title" id={`${id}-title`}>
        {title} <span>{unit}</span>
      </p>
      <ul className="bars" aria-labelledby={`${id}-title`}>
        {data.map(d => (
          <li key={d.label}>
            <span className="bar-label">{d.label}</span>
            <span className="bar-value">{d.display}</span>
            <span className="bar-track" aria-hidden="true">
              <span className={`bar-fill tone-${d.tone}`} style={{ width: `${(d.value / max) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
