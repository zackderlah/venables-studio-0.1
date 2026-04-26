import { Fragment } from 'react'

export default function TimelineStage({ index, label, description, features, reversed = false }) {
  return (
    <div className={`timeline-stage${reversed ? ' stage-even' : ''}`}>
      <div className="stage-header">
        <span className="stage-index">{index}</span>
        <h2 className="stage-label">
          {label.map((part, i) => (
            <Fragment key={`${part}-${i}`}>
              {part}
              {i < label.length - 1 && <br />}
            </Fragment>
          ))}
        </h2>
      </div>
      <div className="stage-details">
        <p>{description}</p>
        <ul className="feature-list">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
