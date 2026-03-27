import { useState } from 'react'

function Collapse({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="collapse">
      <button className="collapse__header" type="button" onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <span className={`collapse__arrow ${open ? 'collapse__arrow--open' : ''}`} aria-hidden="true">
  <svg viewBox="0 0 24 24" className="collapse__arrow-icon">
    <path d="M6 14L12 8L18 14" />
  </svg>
</span>
      </button>

      <div className={`collapse__content ${open ? 'collapse__content--open' : ''}`}>
        <div className="collapse__inner">{children}</div>
      </div>
    </div>
  )
}

export default Collapse
