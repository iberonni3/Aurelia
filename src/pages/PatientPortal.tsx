import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Lock, Eye, EyeOff, Shield, FileText, MessageSquare, Pill, CreditCard, TestTube2, LogOut } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SplitType from 'split-type'
import './PatientPortal.css'

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
}

const portalSections = [
    { icon: FileText, label: 'Medical Records', desc: 'View and download your full medical history, treatment summaries, and clinical notes.' },
    { icon: MessageSquare, label: 'Secure Messaging', desc: 'Communicate directly with your care team through our encrypted messaging platform.' },
    { icon: Pill, label: 'Prescription Refills', desc: 'Request prescription renewals, view current medications, and track dispensing history.' },
    { icon: CreditCard, label: 'Billing & Invoices', desc: 'Access itemised invoices, make secure payments, and download financial records.' },
    { icon: TestTube2, label: 'Lab Results', desc: 'View and download your laboratory results with clinical commentary from your physician.' },
    { icon: Shield, label: 'Account Security', desc: 'Manage multi-factor authentication, trusted devices, and session activity.' },
]

export default function PatientPortal() {
    const [showPassword, setShowPassword] = useState(false)
    const [loggedIn, setLoggedIn] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [mfaStep, setMfaStep] = useState(false)
    const [mfaCode, setMfaCode] = useState('')
    const dashboardRef = useRef<HTMLDivElement>(null)

    function handleLogin(e: React.FormEvent) {
        e.preventDefault()
        if (email && password) setMfaStep(true)
    }

    function handleMfa(e: React.FormEvent) {
        e.preventDefault()
        setLoggedIn(true)
    }

    // Portal Dashboard Animation
    useGSAP(() => {
        if (!loggedIn) return

        const titleSplit = new SplitType('.portal-dashboard__greeting', { types: 'words,chars' })
        const tl = gsap.timeline({ delay: 0.2 })

        tl.fromTo('.portal-dashboard .section-tag',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        )

        tl.fromTo(titleSplit.chars,
            { y: 40, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.02, ease: 'power4.out' },
            "-=0.6"
        )
    }, { scope: dashboardRef, dependencies: [loggedIn] })

    if (loggedIn) {
        return (
            <motion.div ref={dashboardRef} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="portal-dashboard">
                <div className="portal-dashboard__header">
                    <div className="container">
                        <div className="portal-dashboard__title-row">
                            <div>
                                <div className="section-tag">Patient Portal</div>
                                <h1 className="portal-dashboard__greeting">Welcome back,<br /><em>Valued Patient</em></h1>
                            </div>
                            <button className="portal-logout" onClick={() => { setLoggedIn(false); setMfaStep(false); setEmail(''); setPassword(''); setMfaCode('') }}>
                                <LogOut size={14} /> Sign Out
                            </button>
                        </div>
                    </div>
                </div>
                <div className="portal-dashboard__grid-wrap">
                    <div className="container">
                        <div className="portal-grid">
                            {portalSections.map((s, i) => {
                                const Icon = s.icon
                                return (
                                    <motion.div key={s.label} className="portal-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                                        <div className="portal-card__icon"><Icon size={20} /></div>
                                        <h3 className="portal-card__title">{s.label}</h3>
                                        <p className="portal-card__desc">{s.desc}</p>
                                        <button className="btn-ghost portal-card__action">Access <Lock size={11} /></button>
                                    </motion.div>
                                )
                            })}
                        </div>
                        <div className="portal-security-note">
                            <Shield size={13} />
                            <span>Your session is encrypted end-to-end. Aurelia adheres to HIPAA and GDPR standards for all patient data.</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        )
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="portal-login-page">
            <div className="portal-login-bg">
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80&auto=format&fit=crop" alt="Aurelia Institute" />
                <div className="portal-login-bg__overlay" />
            </div>

            <div className="portal-login-card">
                <div className="portal-login-logo">
                    <span className="footer__logo-mark">A</span>
                </div>
                <div className="portal-login-brand">AURELIA</div>
                <div className="portal-login-subtitle">Patient Portal</div>

                {!mfaStep ? (
                    <form onSubmit={handleLogin} className="portal-login-form">
                        <div className="portal-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                className="portal-input"
                            />
                        </div>
                        <div className="portal-field">
                            <label>Password</label>
                            <div className="portal-input-wrap">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="portal-input"
                                />
                                <button type="button" className="portal-eye" onClick={() => setShowPassword(p => !p)}>
                                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>
                        </div>
                        <div className="portal-forgot"><a href="#">Forgot credentials?</a></div>
                        <button type="submit" className="btn-primary portal-login-btn">
                            <Lock size={13} /> Proceed Securely
                        </button>
                        <div className="portal-security-badge">
                            <Shield size={12} /> Multi-factor authentication is required
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleMfa} className="portal-login-form">
                        <div className="portal-mfa-info">
                            A 6-digit verification code has been sent to your registered device.
                        </div>
                        <div className="portal-field">
                            <label>Verification Code</label>
                            <input
                                type="text"
                                maxLength={6}
                                required
                                value={mfaCode}
                                onChange={e => setMfaCode(e.target.value)}
                                placeholder="000000"
                                className="portal-input portal-mfa-input"
                            />
                        </div>
                        <button type="submit" className="btn-primary portal-login-btn">
                            <Shield size={13} /> Verify & Enter Portal
                        </button>
                        <button type="button" className="portal-back" onClick={() => setMfaStep(false)}>
                            ← Back
                        </button>
                    </form>
                )}
            </div>
        </motion.div>
    )
}
