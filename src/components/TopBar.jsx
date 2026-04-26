export default function TopBar({ left, center, right, variant = 'light', fixed = false }) {
  const classes = [
    'top-bar',
    `top-bar--${variant}`,
    fixed ? 'top-bar--fixed' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <nav className={classes}>
      <div className="top-bar__item top-bar__item--left">{left}</div>
      <div className="top-bar__item top-bar__item--center">{center}</div>
      <div className="top-bar__item top-bar__item--right">{right}</div>
    </nav>
  )
}
