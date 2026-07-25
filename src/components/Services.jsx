import { WindowsIcon, ChipIcon, GearIcon, WifiIcon, DownloadIcon, StackIcon } from './Icons'

const services = [
  {
    Icon: WindowsIcon,
    title: 'OS Installation',
    desc: 'Clean installs and setup for Windows and Linux, tuned and ready to use.',
  },
  {
    Icon: ChipIcon,
    title: 'Hardware Upgrades',
    desc: 'RAM and SSD/HDD upgrades that bring new life to an aging machine.',
  },
  {
    Icon: GearIcon,
    title: 'System Cleaning & Maintenance',
    desc: 'Removing clutter and bottlenecks so your system runs smoothly again.',
  },
  {
    Icon: WifiIcon,
    title: 'Network Setup',
    desc: 'Wi-Fi troubleshooting and network configuration for a stable connection.',
  },
  {
    Icon: DownloadIcon,
    title: 'Driver Installation',
    desc: 'The right drivers, correctly installed, so every device works as it should.',
  },
  {
    Icon: StackIcon,
    title: 'Virtual Machine Setup',
    desc: 'Isolated, well-configured VM environments for testing or daily use.',
  },
]

export default function Services() {
  return (
    <section className="section-soft" id="services" aria-labelledby="services-heading">
      <div className="wrap">
        <div className="section-head">
          <span className="section-eyebrow">Services</span>
          <h2 id="services-heading">What I can fix, upgrade, or set up</h2>
          <p>From a fresh OS install to a fully configured virtual machine — practical IT support for home and business systems.</p>
        </div>

        <div className="services-grid">
          {services.map(({ Icon, title, desc }) => (
            <div className="service-card" key={title}>
              <div className="service-icon">
                <Icon width="20" height="20" />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
