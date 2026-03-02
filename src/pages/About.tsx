import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SplitType from 'split-type'
import './PageShared.css'

const values = [
    { title: 'Precision', body: 'We are obsessive about detail. Every diagnosis, every procedure, every interaction is held to the highest possible standard.' },
    { title: 'Discretion', body: 'Patient confidentiality is non-negotiable. We design our spaces, our processes, and our culture around the trust patients place in us.' },
    { title: 'Humanity', body: 'Clinical excellence without human connection is incomplete. We see the whole person, not only the case.' },
    { title: 'Excellence', body: 'We recruit, retain, and invest in only the finest minds in medicine. Complacency has no place at Aurelia.' },
]

const leadership = [
    { name: 'Prof. Adaora Nwosu', role: 'Medical Director & Co-Founder', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80&auto=format&fit=crop' },
    { name: 'Dr. Marcus Lehmann', role: 'Chief of Surgery', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&auto=format&fit=crop' },
    { name: 'Dr. Aisha Kamara', role: 'Head of Executive Health', image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&q=80&auto=format&fit=crop' },
]

const fadeUp: import('framer-motion').Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }),
}

export default function About() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const titleSplit = new SplitType('.about-hero__title', { types: 'words,chars' })
        const tl = gsap.timeline({ delay: 0.1 })

        tl.fromTo('.about-hero .section-tag',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        )

        tl.fromTo(titleSplit.chars,
            { y: 40, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 1, stagger: 0.02, ease: 'power4.out' },
            "-=0.6"
        )
    }, { scope: container })

    return (
        <motion.div ref={container} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            {/* Hero */}
            <section className="about-hero">
                <div className="about-hero__bg">
                    <img src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1600&q=85&auto=format&fit=crop" alt="Aurelia Medical Institute" className="about-hero__img" />
                    <div className="about-hero__overlay" />
                </div>
                <div className="about-hero__content container">
                    <div>
                        <div className="section-tag" style={{ color: 'var(--color-gold)' }}>Our Story</div>
                        <h1 className="about-hero__title">Built on Conviction.<br />Defined by Excellence.</h1>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="about-mission">
                <div className="container">
                    <div className="about-mission__inner">
                        <motion.div className="about-mission__text" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                            <div className="section-tag">Our Mission</div>
                            <h2 className="about-mission__title">Medicine Without Compromise</h2>
                            <p className="about-mission__body">
                                Aurelia Medical Institute was founded on a single, uncompromising belief: that every person deserves access to medicine practised at its absolute finest. We opened our doors over three decades ago with a commitment to combining the most advanced clinical science with an approach to patient care that restores dignity, confidence, and hope.
                            </p>
                            <p className="about-mission__body">
                                Today, we serve patients from 48 countries. Our physicians are drawn from the world's leading academic and clinical institutions. Our facilities set a standard that holds its own against any institution globally. And our culture — built on trust, precision, and genuine human care — remains exactly as it was conceived on the day we opened.
                            </p>
                        </motion.div>
                        <motion.div className="about-mission__image-wrap" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
                            <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=85&auto=format&fit=crop" alt="Aurelia precision medicine" className="about-mission__image" loading="lazy" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="about-values">
                <div className="container">
                    <motion.div className="about-values__header" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <div className="section-tag">What We Stand For</div>
                        <h2 className="about-values__title">Our Guiding Values</h2>
                    </motion.div>
                    <div className="about-values__grid">
                        {values.map((v, i) => (
                            <motion.div key={v.title} className="about-value-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                                <div className="about-value-card__number">0{i + 1}</div>
                                <h3 className="about-value-card__title">{v.title}</h3>
                                <p className="about-value-card__body">{v.body}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership */}
            <section className="about-leadership">
                <div className="container">
                    <motion.div className="about-leadership__header" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <div className="section-tag">Leadership</div>
                        <h2 className="about-leadership__title">The Minds Behind Aurelia</h2>
                    </motion.div>
                    <div className="about-leadership__grid">
                        {leadership.map((l, i) => (
                            <motion.div key={l.name} className="about-leader-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                                <img src={l.image} alt={l.name} className="about-leader-card__img" loading="lazy" />
                                <div className="about-leader-card__info">
                                    <h3 className="about-leader-card__name">{l.name}</h3>
                                    <div className="about-leader-card__role">{l.role}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="about-cta">
                <div className="container">
                    <motion.div className="about-cta__inner" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <h2 className="about-cta__title">Experience the Difference</h2>
                        <p className="about-cta__body">Schedule a private consultation and discover what medicine, at its very best, should feel like.</p>
                        <Link to="/booking" className="btn-primary">
                            Book a Consultation <ArrowRight size={14} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </motion.div>
    )
}
