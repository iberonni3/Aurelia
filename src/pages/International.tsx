import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe, Car, Home as HomeIcon, Users } from 'lucide-react'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SplitType from 'split-type'
import './PageShared.css'

const services = [
    { icon: Globe, title: 'Visa & Travel Assistance', desc: 'Our International Desk manages visa invitation letters, medical visa applications, and all documentation required for your entry and stay. We work with embassies across 48 countries.' },
    { icon: Car, title: 'Private Airport Transfers', desc: 'Discreet, chauffeured transfers from arrival to Aurelia and back. Our vehicles are equipped for medical needs and are available around the clock.' },
    { icon: HomeIcon, title: 'Luxury Recovery Suites', desc: 'Private luxury suites with en-suite bathrooms, family accommodation, secure Wi-Fi, chef-prepared meals, and daily medical review — designed so recovery feels like hospitality.' },
    { icon: Users, title: 'Multilingual Coordinators', desc: 'Coordinators fluent in English, French, Arabic, Swahili, Mandarin, and Portuguese are assigned to your case from first enquiry through to post-treatment follow-up at home.' },
]

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.8 } }),
}

export default function International() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const titleSplit = new SplitType('.intl-hero__title', { types: 'words,chars' })
        const tl = gsap.timeline({ delay: 0.1 })

        tl.fromTo('.intl-hero .section-tag',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        )

        tl.fromTo(titleSplit.chars,
            { y: 40, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 1, stagger: 0.02, ease: 'power4.out' },
            "-=0.6"
        )

        tl.fromTo(['.intl-hero__subtitle', '.intl-hero .btn-primary'],
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
            "-=0.6"
        )
    }, { scope: container })

    return (
        <motion.div ref={container} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            {/* Hero */}
            <section className="intl-hero">
                <div className="intl-hero__bg">
                    <img
                        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1800&q=85&auto=format&fit=crop"
                        alt="International patients at Aurelia"
                        className="intl-hero__img"
                    />
                    <div className="intl-hero__overlay" />
                </div>
                <div className="intl-hero__content container">
                    <div>
                        <div className="section-tag" style={{ color: 'var(--color-gold)' }}>International Patients</div>
                        <h1 className="intl-hero__title">Your Journey to Health<br />Begins Before You Arrive</h1>
                        <p className="intl-hero__subtitle">
                            Aurelia provides a completely managed experience for international patients — from first enquiry to recovery at home.
                        </p>
                        <Link to="/booking" className="btn-primary" style={{ background: 'var(--color-gold)', color: 'var(--color-charcoal)' }}>
                            Begin Your Enquiry <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="intl-services">
                <div className="container">
                    <motion.div className="intl-services__header" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <div className="section-tag">What We Offer</div>
                        <h2 className="intl-services__title">Seamless from<br />Departure to Departure</h2>
                    </motion.div>
                    <div className="intl-services__grid">
                        {services.map((s, i) => {
                            const Icon = s.icon
                            return (
                                <motion.div key={s.title} className="intl-service-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                                    <div className="intl-service-card__icon"><Icon size={22} /></div>
                                    <h3 className="intl-service-card__title">{s.title}</h3>
                                    <p className="intl-service-card__desc">{s.desc}</p>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Journey Steps */}
            <section className="intl-journey">
                <div className="container">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <div className="section-tag">Your Journey</div>
                        <h2 className="intl-journey__title">How It Works</h2>
                    </motion.div>
                    <div className="intl-journey__steps">
                        {[
                            { n: '01', t: 'Initial Enquiry', d: 'Submit your enquiry online or by phone. Our International Desk responds within 4 hours.' },
                            { n: '02', t: 'Medical Review', d: 'We request your records and assemble a specialist panel to review your case before you travel.' },
                            { n: '03', t: 'Treatment Plan & Quote', d: 'You receive a comprehensive, transparent treatment plan and cost estimate with no hidden charges.' },
                            { n: '04', t: 'Travel & Arrival', d: 'Visa paperwork, flight recommendations, and your private transfer are arranged by our team.' },
                            { n: '05', t: 'Treatment & Recovery', d: 'World-class clinical care in a private suite, with family accommodation and dedicated nursing.' },
                            { n: '06', t: 'Aftercare at Home', d: 'Your treating physician coordinates with your local doctor and provides follow-up via secure video consultation.' },
                        ].map((step, i) => (
                            <motion.div key={step.n} className="intl-step" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i * 0.5}>
                                <div className="intl-step__number">{step.n}</div>
                                <div className="intl-step__body">
                                    <h4 className="intl-step__title">{step.t}</h4>
                                    <p className="intl-step__desc">{step.d}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Recovery Suites */}
            <section className="intl-suites">
                <div className="intl-suites__image-wrap">
                    <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=85&auto=format&fit=crop" alt="Aurelia luxury recovery suites" className="intl-suites__image" loading="lazy" />
                </div>
                <div className="intl-suites__content">
                    <div className="section-tag">Recovery Suites</div>
                    <h2 className="intl-suites__title">Recovery Designed<br />for Distinction</h2>
                    <p className="intl-suites__body">
                        Our private suites are furnished to hotel standard, offering full en-suite bathrooms, family accommodation in an adjoining room, secure high-speed connectivity, and chef-prepared nutrition plans supervised by our clinical dieticians.
                    </p>
                    <ul className="intl-suites__features">
                        {['En-Suite Private Accommodation', '24-Hour Nursing', 'Chef-Prepared Meals', 'Family Rooms Adjacent', 'Concierge Services', 'Secure High-Speed Wi-Fi'].map(f => (
                            <li key={f}><span className="specialty-section__sub-dot" />{f}</li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* CTA */}
            <section className="intl-cta">
                <div className="container">
                    <motion.div className="intl-cta__inner" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <h2 className="intl-cta__title">Begin Your Enquiry Today</h2>
                        <p className="intl-cta__body">Our International Desk is available 7 days a week, 365 days a year.</p>
                        <Link to="/booking" className="btn-primary">
                            Start International Enquiry <ArrowRight size={14} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </motion.div>
    )
}
