import './ComboCallout.css'

export default function ComboCallout({ callout }) {
  if (!callout) return null

  return (
    <div
      className="combo-callout"
      key={callout.key}
      role="alert"
      aria-label={`${callout.playerName} : combo de ${callout.value} !`}
    >
      <img className="combo-callout-image" src={`./combo${callout.value}.png`} alt="" />
      <span className="combo-callout-player">{callout.playerName}</span>
    </div>
  )
}
