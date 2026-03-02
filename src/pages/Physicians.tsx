import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Search } from 'lucide-react'
import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SplitType from 'split-type'
import './PageShared.css'

const doctors = [
    // ... keep same ...
    {
        id: 'dr-nadia-kovacs',
        name: 'Dr. Nadia Kovacs',
        specialty: 'Orthopaedic Reconstruction',
        credentials: 'MD, FRCSC, EFORT',
        quote: 'Movement is dignity. I restore both.',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=85&auto=format&fit=crop',
        dept: 'Surgical Excellence',
    },
]

const depts = ['All', 'Precision Care', 'Surgical Excellence', 'Preventive Medicine', 'Executive Health']

const fadeUp: import('framer-motion').Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } }),
}

export default function Physicians() {
    const [filter, setFilter] = useState('All')
    const [search, setSearch] = useState('')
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

        tl.fromTo(['.page-hero__subtitle', '.physicians-filters'],
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
            "-=0.6"
        )
    }, { scope: container })

    const filtered = doctors.filter(d => {
        const matchDept = filter === 'All' || d.dept === filter
        const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase())
        return matchDept && matchSearch
    })

    return (
        <motion.div ref={container} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <div className="page-hero page-hero--light">
                <div className="container">
                    <div>
                        <div className="section-tag">Medical Faculty</div>
                        <h1 className="page-hero__title">Our Physicians</h1>
                        <p className="page-hero__subtitle">
                            Internationally trained specialists united by an unwavering commitment to patient excellence.
                        </p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="physicians-filters" style={{ opacity: 0 }}>
                <div className="container">
                    <div className="physicians-filters__inner">
                        <div className="physicians-filters__deps">
                            {depts.map(d => (
                                <button
                                    key={d}
                                    className={`physicians-filter-btn ${filter === d ? 'active' : ''}`}
                                    onClick={() => setFilter(d)}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>
                        <div className="physicians-search">
                            <Search size={15} />
                            <input
                                type="text"
                                placeholder="Search by name or specialty..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="physicians-page-grid-wrap">
                <div className="container">
                    <div className="physicians-page-grid">
                        {filtered.map((doc, i) => (
                            <motion.div
                                key={doc.id}
                                className="phys-page-card"
                                initial="hidden"
                                animate="visible"
                                variants={fadeUp}
                                custom={i}
                            >
                                <div className="phys-page-card__img-wrap">
                                    <img src={doc.image} alt={doc.name} className="phys-page-card__img" loading="lazy" />
                                    <div className="phys-page-card__img-overlay" />
                                </div>
                                <div className="phys-page-card__body">
                                    <div className="phys-page-card__dept">{doc.dept}</div>
                                    <h2 className="phys-page-card__name">{doc.name}</h2>
                                    <div className="phys-page-card__spec">{doc.specialty}</div>
                                    <div className="phys-page-card__creds">{doc.credentials}</div>
                                    <p className="phys-page-card__quote">"{doc.quote}"</p>
                                    <Link to={`/physicians/${doc.id}`} className="btn-ghost">
                                        View Profile <ArrowRight size={13} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    {filtered.length === 0 && (
                        <div className="physicians-empty">No physicians found for your criteria.</div>
                    )}
                </div>
            </div>
        </motion.div>
    )
}
