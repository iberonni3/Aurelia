import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SplitType from 'split-type'
import './PageShared.css'

const specialties = [
    {
        tag: 'Precision Care',
        title: 'Individualized Medicine',
        description: 'We begin every patient relationship with a comprehensive diagnostic review — genomic profiling, biomarker mapping, and a multidisciplinary case conference — to engineer a care plan that belongs to you alone.',
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000&q=85&auto=format&fit=crop',
        sub: ['Genomic Medicine', 'Biomarker Analysis', 'Multidisciplinary Consultation', 'Personalised Treatment Plans'],
    },
    {
        tag: 'Surgical Excellence',
        title: 'Mastery of Procedure',
        description: 'Every surgical discipline is represented by a specialist trained at the world\'s foremost institutions. Our operating suites feature the latest robotic-assisted and minimally invasive technologies.',
        image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=1000&q=85&auto=format&fit=crop',
        sub: ['Robotic Surgery', 'Minimally Invasive Procedures', 'Cardiothoracic Surgery', 'Orthopaedic Reconstruction'],
    },
    {
        tag: 'Preventive Medicine',
        title: 'Longevity Engineered',
        description: 'Aurelia\'s preventive medicine programme is one of the most comprehensive available anywhere. We look years ahead, designing interventions that keep you performing at your highest level.',
        image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1000&q=85&auto=format&fit=crop',
        sub: ['Executive Wellness Screening', 'Cognitive Health', 'Metabolic Optimisation', 'Longevity Medicine'],
    },
    {
        tag: 'Executive Health',
        title: 'Care for Those Who Lead',
        description: 'A subscription-based executive health programme offering priority access, private suites, same-day appointments, and a dedicated health coordinator available on your schedule.',
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000&q=85&auto=format&fit=crop',
        sub: ['Private Health Suites', 'Priority Scheduling', 'Dedicated Coordinator', 'Confidential Case Management'],
    },
    {
        tag: 'International Patients',
        title: 'Seamless Global Care',
        description: 'From the first enquiry to post-treatment follow-up at home, we manage every detail so that patients traveling from abroad can focus entirely on their health.',
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1000&q=85&auto=format&fit=crop',
        sub: ['Visa & Travel Coordination', 'Luxury Accommodation', 'Airport Transfers', 'Multilingual Support'],
    },
]

export default function Specialties() {
    const container = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const titleSplit = new SplitType('.page-hero__title', { types: 'words,chars' })
        const tl = gsap.timeline({ delay: 0.1 })

        tl.fromTo('.page-hero .section-tag',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        )

        tl.fromTo(titleSplit.chars,
            { y: 40, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 1, stagger: 0.02, ease: 'power4.out' },
            "-=0.6"
        )

        tl.fromTo('.page-hero__subtitle',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
            "-=0.6"
        )

        // Specialty Cards Scroll Entrance with SplitType
        const cards = gsap.utils.toArray('.specialty-section') as HTMLElement[]
        cards.forEach((card) => {
            const titleSplit = new SplitType(card.querySelector('.specialty-section__title') as HTMLElement, { types: 'lines' })
            const descSplit = new SplitType(card.querySelector('.specialty-section__desc') as HTMLElement, { types: 'lines' })

            const elements = [
                card.querySelector('.section-tag'),
                ...(titleSplit.lines || []),
                ...(descSplit.lines || []),
                card.querySelector('.specialty-section__subs'),
                card.querySelector('.btn-ghost')
            ].filter(Boolean)

            gsap.fromTo(elements,
                { y: 30, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: 'power3.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 75%',
                    }
                }
            )
        })

    }, { scope: container })

    return (
        <motion.div
            ref={container}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Page Hero */}
            <div className="page-hero page-hero--light">
                <div className="container">
                    <div>
                        <div className="section-tag">Care Areas</div>
                        <h1 className="page-hero__title">Our Specialties</h1>
                        <p className="page-hero__subtitle">
                            Five domains of excellence, designed around the patient rather than the condition.
                        </p>
                    </div>
                </div>
            </div>

            {/* Specialties List */}
            <div className="specialties-list">
                {specialties.map((s, i) => (
                    <section
                        key={s.tag}
                        className={`specialty-section ${i % 2 !== 0 ? 'specialty-section--alt' : ''}`}
                    >
                        <div className="specialty-section__image-wrap">
                            <img src={s.image} alt={s.tag} className="specialty-section__image" loading="lazy" />
                        </div>
                        <div className="specialty-section__content">
                            <div className="section-tag">{s.tag}</div>
                            <h2 className="specialty-section__title">{s.title}</h2>
                            <p className="specialty-section__desc">{s.description}</p>
                            <ul className="specialty-section__subs">
                                {s.sub.map(item => (
                                    <li key={item}>
                                        <span className="specialty-section__sub-dot" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/booking" className="btn-ghost">
                                Book a Consultation <ArrowRight size={13} />
                            </Link>
                        </div>
                    </section>
                ))}
            </div>
        </motion.div>
    )
}
