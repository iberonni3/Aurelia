import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'
import './Home.css'

gsap.registerPlugin(ScrollTrigger)

const careAreas = [
    // ... existing data ...
    {
        tag: 'Precision Care',
        title: 'Individualized Medicine,\nAt Every Level',
        body: 'We combine advanced genomic analysis, AI-assisted diagnostics, and decades of clinical expertise to design care pathways built exclusively for you.',
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200&q=85&auto=format&fit=crop',
        flip: false,
    },
    {
        tag: 'Surgical Excellence',
        title: 'Mastery Under\nthe Finest Hands',
        body: `Our surgical suites are equipped with the latest robotic-assisted systems and staffed by internationally trained specialists who redefine what's possible.`,
        image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=1200&q=85&auto=format&fit=crop',
        flip: true,
    },
    {
        tag: 'Preventive Medicine',
        title: 'Longevity Is\nNot an Accident',
        body: 'Our executive wellness programmes blend cutting-edge biomarker tracking, cognitive assessments, and evidence-based lifestyle medicine for exceptional longevity.',
        image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=85&auto=format&fit=crop',
        flip: false,
    },
    {
        tag: 'Executive Health',
        title: 'Care Designed\nfor Those Who Lead',
        body: 'Discreet, comprehensive executive health programmes featuring private suites, priority scheduling, and dedicated coordinators available around the clock.',
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=85&auto=format&fit=crop',
        flip: true,
    },
]

const physicians = [
    {
        id: 'dr-amara-osei',
        name: 'Dr. Amara Osei',
        specialty: 'Cardiothoracic Surgery',
        quote: 'Every incision is a promise. I take that promise seriously.',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=85&auto=format&fit=crop',
    },
    {
        id: 'dr-isabelle-fontaine',
        name: 'Dr. Isabelle Fontaine',
        specialty: 'Precision Oncology',
        quote: 'Medicine at its finest is anticipation — knowing before the body speaks.',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=85&auto=format&fit=crop',
    },
    {
        id: 'dr-kenji-watanabe',
        name: 'Dr. Kenji Watanabe',
        specialty: 'Neurological Sciences',
        quote: 'The mind is the final frontier. I am privileged to explore it carefully.',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=85&auto=format&fit=crop',
    },
]

export default function Home() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        // Hero Animation
        const tl = gsap.timeline({ delay: 0.2 })

        tl.fromTo('.hero__img',
            { scale: 1.15, filter: 'brightness(0.5)' },
            { scale: 1, filter: 'brightness(1)', duration: 2.5, ease: 'power3.out' }
        )

        // Split text for dynamic entrance
        const titleText = new SplitType('.hero__title', { types: 'words,chars' })

        // Stagger characters of the title
        tl.fromTo(titleText.chars,
            { y: 60, opacity: 0, scale: 0.9, rotateX: -40 },
            { y: 0, opacity: 1, scale: 1, rotateX: 0, duration: 1.2, stagger: 0.03, ease: 'power4.out', transformOrigin: '0% 50% -50' },
            "-=1.8"
        )

        // Other hero elements staggered normally
        tl.fromTo('.gsap-hero-up:not(.hero__title)',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out' },
            "-=1.5"
        )

        // Cards Parallax & Entrance
        const cards = gsap.utils.toArray('.care-card') as HTMLElement[]
        cards.forEach((card) => {
            // Split text for lines
            const titleSplit = new SplitType(card.querySelector('.care-card__title') as HTMLElement, { types: 'lines' })
            const bodySplit = new SplitType(card.querySelector('.care-card__body') as HTMLElement, { types: 'lines' })

            // Gather all text elements to stagger
            const elementsToAnimate = [
                card.querySelector('.section-tag'),
                ...(titleSplit.lines || []),
                ...(bodySplit.lines || []),
                card.querySelector('.btn-ghost')?.parentElement
            ].filter(Boolean) // remove nulls

            gsap.fromTo(elementsToAnimate,
                { y: 30, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: 'power3.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 75%',
                    }
                }
            )

            // Image Parallax
            const img = card.querySelector('.care-card__image')
            if (img) {
                gsap.fromTo(img,
                    { yPercent: -15, scale: 1.1 },
                    {
                        yPercent: 15, scale: 1.1, ease: 'none',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        }
                    }
                )
            }
        })

        // Stats Counter
        const stats = gsap.utils.toArray('.stat-item') as HTMLElement[]
        gsap.fromTo(stats,
            { y: 30, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out',
                scrollTrigger: { trigger: '.stats-section', start: 'top 80%' }
            }
        )

        // Intro Statement Scrub
        const introSplit = new SplitType('.home-intro__quote', { types: 'lines' })
        gsap.fromTo(introSplit.lines,
            { opacity: 0, y: 30, rotateX: -20 },
            {
                opacity: 1, y: 0, rotateX: 0, duration: 1.2, stagger: 0.1, ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.home-intro',
                    start: 'top 80%',
                }
            }
        )

    }, { scope: container })

    return (
        <div className="home" ref={container}>
            {/* ── Hero ── */}
            <section className="hero">
                <div className="hero__bg">
                    <img
                        src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1800&q=90&auto=format&fit=crop"
                        alt="Aurelia Medical Institute interior"
                        className="hero__img"
                    />
                    <div className="hero__overlay" />
                </div>

                <div className="hero__content container">
                    <div className="section-tag gsap-hero-up" style={{ color: 'var(--color-gold)' }}>
                        Aurelia Medical Institute
                    </div>

                    <h1 className="hero__title">
                        Where Precision<br />Meets Presence.
                    </h1>

                    <p className="hero__subtitle gsap-hero-up">
                        Advanced medicine delivered with discretion<br className="hero__br" /> and uncompromising excellence.
                    </p>

                    <div className="hero__actions gsap-hero-up">
                        <Link to="/booking" className="btn-primary hero__cta-primary">
                            Schedule Private Consultation <ArrowRight size={14} />
                        </Link>
                        <Link to="/specialties" className="btn-secondary">
                            Explore Our Specialties
                        </Link>
                    </div>
                </div>

                <a href="#care-areas" className="hero__scroll gsap-hero-up">
                    <span className="hero__scroll-label">Discover</span>
                    <ChevronDown size={16} />
                </a>
            </section>

            {/* ── Intro Statement ── */}
            <section className="home-intro">
                <div className="container">
                    <div className="home-intro__inner">
                        <div className="section-tag">Our Philosophy</div>
                        <blockquote className="home-intro__quote">
                            "We do not simply treat conditions — we honour the complexity of each patient's life,
                            designing care that is as individual as the person who trusts us with it."
                        </blockquote>
                        <div className="home-intro__line" />
                        <p className="home-intro__attribution">— Aurelia Medical Institute</p>
                    </div>
                </div>
            </section>

            {/* ── Signature Care Areas ── */}
            <section id="care-areas" className="care-areas">
                {careAreas.map((area) => (
                    <div key={area.tag} className={`care-card ${area.flip ? 'care-card--flipped' : ''}`}>
                        <div className="care-card__image-wrap">
                            <img src={area.image} alt={area.tag} className="care-card__image" loading="lazy" />
                            <div className="care-card__image-overlay" />
                        </div>
                        <div className="care-card__text">
                            <div className="section-tag gsap-fade-up">{area.tag}</div>
                            <h2 className="care-card__title gsap-fade-up" style={{ whiteSpace: 'pre-line' }}>{area.title}</h2>
                            <p className="care-card__body gsap-fade-up">{area.body}</p>
                            <div className="gsap-fade-up">
                                <Link to="/specialties" className="btn-ghost">
                                    Discover More <ArrowRight size={13} />
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            {/* ── Distinguished Physicians ── */}
            <section className="physicians-preview">
                <div className="container">
                    <div className="physicians-preview__header">
                        <div className="section-tag">Our Physicians</div>
                        <h2 className="physicians-preview__title">Distinguished by<br />Expertise & Commitment</h2>
                        <p className="physicians-preview__subtitle">
                            Each of our specialists is selected not only for their credentials, but for their dedication to the patient as a whole person.
                        </p>
                    </div>

                    <div className="physicians-preview__grid">
                        {physicians.map((doc) => (
                            <Link to={`/physicians/${doc.id}`} key={doc.id} className="physician-card">
                                <div className="physician-card__portrait-wrap">
                                    <img src={doc.image} alt={doc.name} className="physician-card__portrait" loading="lazy" />
                                    <div className="physician-card__portrait-overlay" />
                                </div>
                                <div className="physician-card__info">
                                    <div className="physician-card__specialty">{doc.specialty}</div>
                                    <h3 className="physician-card__name">{doc.name}</h3>
                                    <p className="physician-card__quote">"{doc.quote}"</p>
                                    <div className="btn-ghost physician-card-cta">
                                        View Profile <ArrowRight size={13} />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="physicians-preview__footer">
                        <Link to="/physicians" className="btn-primary">
                            View All Physicians <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── International Patients Strip ── */}
            <section className="international-strip">
                <div className="international-strip__bg">
                    <img
                        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1800&q=85&auto=format&fit=crop"
                        alt="International healthcare destination"
                        className="international-strip__img"
                    />
                    <div className="international-strip__overlay" />
                </div>
                <div className="international-strip__content container">
                    <div>
                        <div className="section-tag">International Patients</div>
                        <h2 className="international-strip__title">Your Journey to Health<br />Begins Before You Arrive</h2>
                        <p className="international-strip__body">
                            From visa coordination and private airport transfers to luxury recovery suites and multilingual coordinators — we ensure your entire experience is seamless.
                        </p>
                        <Link to="/international" className="btn-ghost-light">
                            International Services <ArrowRight size={13} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── Stats ── */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats__grid">
                        {[
                            { value: '97%', label: 'Patient Satisfaction' },
                            { value: '240+', label: 'Specialist Physicians' },
                            { value: '48', label: 'Countries Served' },
                            { value: '30+', label: 'Years of Excellence' },
                        ].map((stat) => (
                            <div key={stat.label} className="stat-item">
                                <div className="stat-item__value">{stat.value}</div>
                                <div className="stat-item__label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Final CTA ── */}
            <section className="home-cta">
                <div className="container">
                    <div className="home-cta__inner">
                        <div className="section-tag">Begin Your Journey</div>
                        <h2 className="home-cta__title">Ready to Experience<br />Exceptional Care?</h2>
                        <p className="home-cta__body">
                            Your private consultation awaits. A dedicated concierge coordinator will guide you through every step.
                        </p>
                        <Link to="/booking" className="btn-primary">
                            Schedule a Private Consultation <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
