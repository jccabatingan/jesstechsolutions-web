import { MailIcon, FacebookIcon, LinkedInIcon, BriefcaseIcon, GlobeIcon, PhoneIcon } from './Icons'

const links = [
  {
    Icon: MailIcon,
    label: 'Email',
    value: 'jesuscabatinganwork@gmail.com',
    href: 'mailto:jesuscabatinganwork@gmail.com',
  },
  {
    Icon: FacebookIcon,
    label: 'Facebook',
    value: 'facebook.com/jesstechsupport',
    href: 'https://facebook.com/jesstechsupport',
    external: true,
  },
  {
    Icon: LinkedInIcon,
    label: 'LinkedIn',
    value: 'jesus-cabatingan-77932b358',
    href: 'https://www.linkedin.com/in/jesus-cabatingan-77932b358',
    external: true,
  },
  {
    Icon: BriefcaseIcon,
    label: 'Upwork',
    value: 'View freelancer profile',
    href: 'https://www.upwork.com/freelancers/~015017a93864e77cc8?viewMode=1',
    external: true,
  },
  {
    Icon: GlobeIcon,
    label: 'Portfolio',
    value: 'jccabatingan.github.io/Portfolio-Website',
    href: 'https://jccabatingan.github.io/Portfolio-Website',
    external: true,
  },
  {
    Icon: PhoneIcon,
    label: 'Mobile',
    value: '0908 706 1255',
    href: 'tel:+639087061255',
  },
]

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <div className="contact-panel">
          <div className="contact-intro">
            <span className="section-eyebrow contact-eyebrow">Contact</span>
            <h2 id="contact-heading">Let's fix what's slowing you down.</h2>
            <p>Reach out directly — I usually reply the same day.</p>
            <a href="tel:+639087061255" className="btn btn-primary">Call 0908 706 1255</a>
          </div>

          <ul className="contact-list">
            {links.map(({ Icon, label, value, href, external }) => (
              <li key={label}>
                <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                  <span className="ico"><Icon width="17" height="17" /></span>
                  <span className="lbl"><b>{label}</b><span>{value}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
