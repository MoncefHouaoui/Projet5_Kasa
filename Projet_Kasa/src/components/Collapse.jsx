import { useState } from 'react'

function Collapse({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="collapse">
      <button className="collapse__header" type="button" onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <span className={`collapse__arrow ${open ? 'collapse__arrow--open' : ''}`}>⌃</span>
      </button>

      <div className={`collapse__content ${open ? 'collapse__content--open' : ''}`}>
        <div className="collapse__inner">{children}</div>
      </div>
    </div>
  )
}

export default Collapse
