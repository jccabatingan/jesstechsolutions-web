import { ShieldCheckIcon } from './Icons'

export default function About() {
  return (
    <section aria-labelledby="about-heading">
      <div className="wrap about-grid">
        <div className="badge-card">
          <div className="badge-icon">
            <ShieldCheckIcon width="22" height="22" />
          </div>
          <h3>Certified Technical Support Engineer</h3>
          <p>Ensign College &middot; troubleshooting, systems, and customer support.</p>
        </div>

        <div className="about-copy">
          <span className="section-eyebrow">About</span>
          <h2 id="about-heading">A steady hand for the systems you rely on.</h2>
          <p>
            <span className="name">I'm Jess Cabatingan</span>, a Certified Technical Support
            Engineer based in Cebu. I specialize in system troubleshooting, OS installation,
            hardware upgrades, virtual machine setup, and customer support — the kind of work
            that keeps your computer, and your day, running without interruption.
          </p>
          <div className="about-facts">
            <div className="fact"><strong>6</strong><span>Core services offered</span></div>
            <div className="fact"><strong>Cebu</strong><span>Local &amp; remote support</span></div>
            <div className="fact"><strong>1:1</strong><span>Direct, personal support</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
