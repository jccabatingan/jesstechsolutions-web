import logo from '../assets/logo.png'
import { ArrowUpIcon } from './Icons'

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-row">
        <div className="footer-brand">
          <img src={logo} alt="" className="footer-logo" />
          JessTech Solutions
        </div>
        <p className="footer-copy">&copy; 2026 JessTech Solutions &ndash; All Rights Reserved</p>
        <a href="#home" className="back-top">
          Back to top <ArrowUpIcon width="13" height="13" />
        </a>
      </div>
    </footer>
  )
}
