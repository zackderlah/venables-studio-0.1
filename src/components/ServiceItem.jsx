export default function ServiceItem({ id, title, description, features }) {
  return (
    <li className="service-item">
      <div className="service-id">{id}</div>
      <div className="service-content">
        <h3>{title}</h3>
        <p>{description}</p>
        {features?.length ? (
          <ul className="feature-list">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  )
}
