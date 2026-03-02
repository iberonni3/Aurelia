import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, ChevronRight } from 'lucide-react'
import './Footer.css'

const specialties = ['Precision Care', 'Surgical Excellence', 'Preventive Medicine', 'Executive Health', 'International Patients']
const quickLinks = [
    { label: 'About Aurelia', to: '/about' },
    { label: 'Our Physicians', to: '/physicians' },
    { label: 'Book a Consultation', to: '/booking' },
    { label: 'Patient Portal', to: '/portal' },
    { label: 'Specialties', to: '/specialties' },
]

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__top">
                <div className="container">
                    <div className="footer__grid">
                        {/* Brand Column */}
                        <div className="footer__brand">
                            <div className="footer__logo">
                                <span className="footer__logo-mark">A</span>
                                <div>
                                    <div className="footer__logo-name">AURELIA</div>
                                    <div className="footer__logo-sub">Medical Institute</div>
                                </div>
                            </div>
                            <p className="footer__tagline">
                                Where precision meets presence. Advanced medicine delivered with discretion and uncompromising excellence.
                            </p>
                            <div className="footer__emergency">
                                <span className="footer__emergency-dot" />
                                <span>Emergency: <a href="tel:+18002873542">+1 (800) 287-3542</a></span>
                            </div>
                        </div>

                        {/* Specialties */}
                        <div className="footer__col">
                            <h4 className="footer__col-title">Specialties</h4>
                            <ul className="footer__col-list">
                                {specialties.map((s) => (
                                    <li key={s}>
                                        <Link to="/specialties" className="footer__col-link">
                                            <ChevronRight size={12} />
                                            {s}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Quick Links */}
                        <div className="footer__col">
                            <h4 className="footer__col-title">Navigate</h4>
                            <ul className="footer__col-list">
                                {quickLinks.map((l) => (
                                    <li key={l.to}>
                                        <Link to={l.to} className="footer__col-link">
                                            <ChevronRight size={12} />
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="footer__col">
                            <h4 className="footer__col-title">Contact</h4>
                            <div className="footer__contact-items">
                                <div className="footer__contact-item">
                                    <MapPin size={14} />
                                    <span>14 Aurelia Avenue, Suite 100<br />Nairobi, Kenya 00100</span>
                                </div>
                                <div className="footer__contact-item">
                                    <Phone size={14} />
                                    <span>+254 (0) 700 287 354</span>
                                </div>
                                <div className="footer__contact-item">
                                    <Clock size={14} />
                                    <span>Mon – Fri: 7:00 AM – 8:00 PM<br />Sat: 8:00 AM – 4:00 PM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer__bottom">
                <div className="container">
                    <div className="footer__bottom-inner">
                        <p>© 2025 Aurelia Medical Institute. All rights reserved.</p>
                        <div className="footer__bottom-links">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">HIPAA Notice</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
