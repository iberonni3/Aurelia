import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronRight, Calendar, User, Stethoscope, Shield } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SplitType from 'split-type'
import './Booking.css'

const specialties = ['Precision Care', 'Surgical Excellence', 'Preventive Medicine', 'Executive Health', 'International Consultation']
const physicians: Record<string, string[]> = {
    'Precision Care': ['Dr. Isabelle Fontaine', 'Dr. Kenji Watanabe'],
    'Surgical Excellence': ['Dr. Amara Osei', 'Dr. Nadia Kovacs'],
    'Preventive Medicine': ['Dr. Sofia Marchetti'],
    'Executive Health': ['Dr. James Ochieng', 'Dr. Sofia Marchetti'],
    'International Consultation': ['Dr. Amara Osei', 'Dr. Isabelle Fontaine', 'Dr. Kenji Watanabe'],
}

const timeSlots = ['08:00 AM', '09:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '03:30 PM', '04:00 PM']

const steps = [
    { icon: Stethoscope, label: 'Specialty' },
    { icon: User, label: 'Physician' },
    { icon: Calendar, label: 'Date & Time' },
    { icon: Shield, label: 'Details' },
]

const fadeSlide: import('framer-motion').Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3 } },
}

export default function Booking() {
    const [step, setStep] = useState(0)
    const [specialty, setSpecialty] = useState('')
    const [physician, setPhysician] = useState('')
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', notes: '' })
    const [submitted, setSubmitted] = useState(false)
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (submitted) return

        const titleSplit = new SplitType('.page-hero__title', { types: 'words,chars' })
        const tl = gsap.timeline({ delay: 0.1 })

        tl.fromTo('.page-hero .section-tag',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        )

        tl.fromTo(titleSplit.chars,
            { y: 40, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.02, ease: 'power4.out' },
            "-=0.6"
        )

        tl.fromTo('.page-hero__subtitle',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
            "-=0.6"
        )
    }, { scope: container, dependencies: [submitted] })

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setSubmitted(true)
    }

    if (submitted) {
        return (
            <div className="booking-page">
                <div className="booking-page__inner">
                    <motion.div
                        className="booking-confirmation"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="booking-confirmation__check">
                            <Check size={32} strokeWidth={1.5} />
                        </div>
                        <h1 className="booking-confirmation__title">Request Received</h1>
                        <p className="booking-confirmation__body">
                            Your consultation request has been received. A concierge coordinator will contact you shortly to confirm your appointment with {physician || 'our team'}.
                        </p>
                        <div className="booking-confirmation__details">
                            {specialty && <div><span>Specialty</span><strong>{specialty}</strong></div>}
                            {physician && <div><span>Physician</span><strong>{physician}</strong></div>}
                            {date && <div><span>Requested Date</span><strong>{date}</strong></div>}
                            {time && <div><span>Preferred Time</span><strong>{time}</strong></div>}
                        </div>
                        <p className="booking-confirmation__note">
                            A member of our team will reach you within 24 hours at the contact details you provided.
                        </p>
                    </motion.div>
                </div>
            </div>
        )
    }

    return (
        <div className="booking-page" ref={container}>
            {/* Header */}
            <div className="page-hero page-hero--light booking-page-hero">
                <div className="container">
                    <div className="section-tag">Private Booking</div>
                    <h1 className="page-hero__title">Schedule a Consultation</h1>
                    <p className="page-hero__subtitle">Complete the steps below. A concierge coordinator will confirm every detail.</p>
                </div>
            </div>

            <div className="booking-page__inner">
                {/* Step Indicator */}
                <div className="booking-steps">
                    {steps.map((s, i) => {
                        const Icon = s.icon
                        return (
                            <div key={s.label} className={`booking-step ${i < step ? 'booking-step--done' : ''} ${i === step ? 'booking-step--active' : ''}`}>
                                <div className="booking-step__circle">
                                    {i < step ? <Check size={14} /> : <Icon size={14} />}
                                </div>
                                <span className="booking-step__label">{s.label}</span>
                                {i < steps.length - 1 && <div className="booking-step__line" />}
                            </div>
                        )
                    })}
                </div>

                {/* Step Content */}
                <div className="booking-content">
                    <AnimatePresence mode="wait">
                        {/* Step 0: Specialty */}
                        {step === 0 && (
                            <motion.div key="step0" variants={fadeSlide} initial="hidden" animate="visible" exit="exit">
                                <h2 className="booking-content__title">Select a Specialty</h2>
                                <div className="booking-options">
                                    {specialties.map(s => (
                                        <button
                                            key={s}
                                            className={`booking-option ${specialty === s ? 'active' : ''}`}
                                            onClick={() => { setSpecialty(s); setPhysician('') }}
                                        >
                                            <Stethoscope size={16} />
                                            {s}
                                            <ChevronRight size={14} className="booking-option__arrow" />
                                        </button>
                                    ))}
                                </div>
                                <div className="booking-nav">
                                    <span />
                                    <button className="btn-primary" onClick={() => setStep(1)} disabled={!specialty}>
                                        Continue <ChevronRight size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 1: Physician */}
                        {step === 1 && (
                            <motion.div key="step1" variants={fadeSlide} initial="hidden" animate="visible" exit="exit">
                                <h2 className="booking-content__title">Select a Physician</h2>
                                <div className="booking-options">
                                    {(physicians[specialty] || []).map(p => (
                                        <button
                                            key={p}
                                            className={`booking-option ${physician === p ? 'active' : ''}`}
                                            onClick={() => setPhysician(p)}
                                        >
                                            <User size={16} />
                                            {p}
                                            <ChevronRight size={14} className="booking-option__arrow" />
                                        </button>
                                    ))}
                                </div>
                                <div className="booking-nav">
                                    <button className="btn-ghost" onClick={() => setStep(0)}>Back</button>
                                    <button className="btn-primary" onClick={() => setStep(2)} disabled={!physician}>
                                        Continue <ChevronRight size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 2: Date & Time */}
                        {step === 2 && (
                            <motion.div key="step2" variants={fadeSlide} initial="hidden" animate="visible" exit="exit">
                                <h2 className="booking-content__title">Choose a Date & Time</h2>
                                <div className="booking-date-wrap">
                                    <div className="booking-date-field">
                                        <label>Preferred Date</label>
                                        <input
                                            type="date"
                                            className="booking-input"
                                            value={date}
                                            min={new Date().toISOString().split('T')[0]}
                                            onChange={e => setDate(e.target.value)}
                                        />
                                    </div>
                                    <div className="booking-time-slots">
                                        <label>Preferred Time</label>
                                        <div className="time-slots">
                                            {timeSlots.map(t => (
                                                <button
                                                    key={t}
                                                    className={`time-slot ${time === t ? 'active' : ''}`}
                                                    onClick={() => setTime(t)}
                                                >
                                                    {t}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="booking-nav">
                                    <button className="btn-ghost" onClick={() => setStep(1)}>Back</button>
                                    <button className="btn-primary" onClick={() => setStep(3)} disabled={!date || !time}>
                                        Continue <ChevronRight size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 3: Personal Details */}
                        {step === 3 && (
                            <motion.div key="step3" variants={fadeSlide} initial="hidden" animate="visible" exit="exit">
                                <h2 className="booking-content__title">Your Details</h2>
                                <p className="booking-privacy-note">
                                    <Shield size={13} /> All information is handled with strict medical confidentiality.
                                </p>
                                <form onSubmit={handleSubmit} className="booking-form">
                                    <div className="booking-form__row">
                                        <div className="booking-form__field">
                                            <label>First Name</label>
                                            <input className="booking-input" required value={form.firstName} onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))} placeholder="First name" />
                                        </div>
                                        <div className="booking-form__field">
                                            <label>Last Name</label>
                                            <input className="booking-input" required value={form.lastName} onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))} placeholder="Last name" />
                                        </div>
                                    </div>
                                    <div className="booking-form__row">
                                        <div className="booking-form__field">
                                            <label>Email Address</label>
                                            <input className="booking-input" type="email" required value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="your@email.com" />
                                        </div>
                                        <div className="booking-form__field">
                                            <label>Phone Number</label>
                                            <input className="booking-input" type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+1 000 000 0000" />
                                        </div>
                                    </div>
                                    <div className="booking-form__field">
                                        <label>Reason for Visit <span>(optional)</span></label>
                                        <textarea className="booking-input booking-textarea" rows={3} value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} placeholder="Briefly describe your concern or how we may best prepare..." />
                                    </div>
                                    <div className="booking-nav">
                                        <button type="button" className="btn-ghost" onClick={() => setStep(2)}>Back</button>
                                        <button type="submit" className="btn-primary">
                                            Submit Request <Check size={14} />
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}
