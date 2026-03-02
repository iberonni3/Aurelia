import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const navLinks = [
    { label: 'About', to: '/about' },
    { label: 'Specialties', to: '/specialties' },
    { label: 'Physicians', to: '/physicians' },
    { label: 'International', to: '/international' },
    { label: 'Patient Portal', to: '/portal' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const location = useLocation()
    const isHome = location.pathname === '/'

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        setMobileOpen(false)
    }, [location.pathname])

    const navClass = [
        'navbar',
        isHome && !scrolled ? 'navbar--transparent' : 'navbar--solid',
        scrolled ? 'navbar--scrolled' : '',
    ].filter(Boolean).join(' ')

    return (
        <>
            {/* Emergency Bar */}
            <div className="emergency-bar">
                <span className="emergency-dot" />
                Emergency Line: +1 (800) 287-3542 — Available 24 Hours
            </div>

            <nav className={navClass}>
                <div className="navbar__inner">
                    {/* Logo */}
                    <Link to="/" className="navbar__logo">
                        <span className="navbar__logo-mark">A</span>
                        <span className="navbar__logo-text">AURELIA</span>
                    </Link>

                    {/* Desktop Nav */}
                    <ul className="navbar__links">
                        {navLinks.map((link) => (
                            <li key={link.to}>
                                <Link
                                    to={link.to}
                                    className={`navbar__link ${location.pathname === link.to ? 'navbar__link--active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* CTA */}
                    <div className="navbar__actions">
                        <Link to="/booking" className="navbar__cta">
                            Book Consultation
                        </Link>
                        <button
                            className="navbar__mobile-toggle"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="navbar__mobile">
                        <ul className="navbar__mobile-links">
                            {navLinks.map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to} className="navbar__mobile-link">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link to="/booking" className="navbar__mobile-cta">
                                    Book Consultation
                                </Link>
                            </li>
                        </ul>
                    </div>
                )}
            </nav>
        </>
    )
}
