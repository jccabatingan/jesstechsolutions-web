import heroDevices from '../assets/hero-devices.jpg'
import { ShieldCheckIcon } from './Icons'

const badges = ['Professional', 'Reliable', 'Affordable']

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div>
          <div className="trust-badges">
            {badges.map((b) => (
              <span className="trust-badge" key={b}>
                <ShieldCheckIcon width="14" height="14" />
                {b}
              </span>
            ))}
          </div>

          <span className="eyebrow">Certified Technical Support Engineer &middot; Lapu-Lapu City, Cebu</span>
          <h1>Reliable IT Support<br />You Can <em>Trust</em>.</h1>
          <p className="lead">
            I'm Jess Cabatingan — I fix, upgrade, and set up the systems your work depends on,
            for clients across Cebu and online.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Get in touch</a>
            <a
              href="https://jccabatingan.github.io/Portfolio-Website"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              View portfolio
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img src={heroDevices} alt="Desktop and laptop set up by JessTech Solutions — problem solved, performance improved" />
        </div>
      </div>
    </section>
  )
}
