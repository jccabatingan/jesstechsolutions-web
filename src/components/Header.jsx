import { useState } from 'react'
import logo from '../assets/logo.png'
import { PhoneIcon } from './Icons'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav wrap">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="JessTech Solutions logo" className="brand-logo" />
          <span className="brand-name">JessTech <span>Solutions</span></span>
        </a>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          <li><a href="#home" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="#services" onClick={() => setOpen(false)}>Services</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
          <li><a href="https://jccabatingan.github.io/Portfolio-Website" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Portfolio</a></li>
        </ul>

        <div className="nav-cta">
          <a className="btn-call" href="tel:+639087061255">
            <PhoneIcon width="15" height="15" />
            0908 706 1255
          </a>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </header>
  )
}
