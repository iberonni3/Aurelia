import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, BookOpen, Award, FileText } from 'lucide-react'
import './PageShared.css'

const profileData: Record<string, {
    name: string; specialty: string; credentials: string; quote: string; image: string;
    bio: string; mastery: string[]; education: string[]; publications: string[];
}> = {
    'dr-amara-osei': {
        name: 'Dr. Amara Osei', specialty: 'Cardiothoracic Surgery', credentials: 'MD, FRCS, FACS',
        quote: 'Every incision is a promise. I take that promise seriously.',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=90&auto=format&fit=crop',
        bio: 'Dr. Osei is one of East Africa\'s most distinguished cardiothoracic surgeons, with over 22 years of experience at institutions including Johns Hopkins, the Royal Brompton Hospital, and Nairobi\'s Kenyatta National Hospital. His surgical philosophy centres on achieving extraordinary outcomes through meticulous preparation and precise execution. He is sought by patients from across the continent for complex cardiac reconstruction.',
        mastery: ['Coronary Artery Bypass Grafting', 'Valve Replacement & Repair', 'Minimally Invasive Cardiac Surgery', 'Heart Failure Management', 'Robotic-Assisted Thoracic Procedures'],
        education: ['MD, University of Ghana School of Medicine', 'FRCS, Royal College of Surgeons, Edinburgh', 'Fellowship, Johns Hopkins Hospital — Cardiothoracic Surgery', 'FACS, American College of Surgeons'],
        publications: ['Outcomes in Robotic Cardiac Surgery: An East African Perspective (2022)', 'Minimally Invasive Valve Repair — 10-Year Results (2019)', 'Patient Outcomes in High-Volume Cardiac Centres (2017)'],
    },
    'dr-isabelle-fontaine': {
        name: 'Dr. Isabelle Fontaine', specialty: 'Precision Oncology', credentials: 'MD, PhD, ESMO',
        quote: 'Medicine at its finest is anticipation — knowing before the body speaks.',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=90&auto=format&fit=crop',
        bio: 'Dr. Fontaine earned her PhD in molecular oncology from Paris Descartes University, where she pioneered novel biomarker protocols now adopted across European cancer centres. Her clinical practice combines genomic tumour profiling with patient-centred counselling, ensuring both biological precision and human compassion.',
        mastery: ['Genomic Tumour Profiling', 'Liquid Biopsy Diagnostics', 'Targeted Immunotherapy', 'Breast & Gynaecologic Oncology', 'Clinical Trial Design'],
        education: ['MD, Université Paris Descartes', 'PhD, Molecular Oncology — INSERM', 'Fellowship, Institut Curie, Paris', 'ESMO Member'],
        publications: ['Liquid Biopsy as a First-Line Diagnostic Tool (2023)', 'Targeting Biomarkers in Triple-Negative Breast Cancer (2021)', 'Precision Medicine: Promises and Practicalities (2020)'],
    },
    'dr-kenji-watanabe': {
        name: 'Dr. Kenji Watanabe', specialty: 'Neurological Sciences', credentials: 'MD, PhD, FAAN',
        quote: 'The mind is the final frontier. I am privileged to explore it carefully.',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=90&auto=format&fit=crop',
        bio: 'Born in Kyoto and trained across three continents, Dr. Watanabe has spent two decades at the frontier of neuroscience. He was instrumental in developing stroke recovery protocols now used in 14 countries, and his research on neuroplasticity has been cited over 2,000 times.',
        mastery: ['Stroke Diagnosis & Recovery', 'Epilepsy Management', 'Neurodegenerative Disease', 'Neurorehabilitation', 'Deep Brain Stimulation'],
        education: ['MD, Kyoto University Faculty of Medicine', 'PhD, Neuroscience — Tokyo Medical University', 'Fellowship, Massachusetts General Hospital, Boston', 'FAAN, American Academy of Neurology'],
        publications: ['Adaptive Neuroplasticity Post-Ischaemic Stroke (2022)', 'DBS Outcomes in Parkinson\'s — 15-Year Data (2020)', 'The Role of Sleep in Cognitive Reserve (2018)'],
    },
    'dr-sofia-marchetti': {
        name: 'Dr. Sofia Marchetti', specialty: 'Longevity Medicine', credentials: 'MD, MPH, FACP',
        quote: 'Vitality is not a gift. It is a discipline I help my patients master.',
        image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=800&q=90&auto=format&fit=crop',
        bio: 'Dr. Marchetti is a world leader in evidence-based longevity medicine, integrating metabolic science, epigenetic assessment, and performance optimisation into holistic executive health programmes. She founded Aurelia\'s flagship longevity programme and advises governments on population health policy.',
        mastery: ['Metabolic Health Optimisation', 'Epigenetic Assessment', 'Executive Wellness Programmes', 'Nutritional Medicine', 'Performance Physiology'],
        education: ['MD, Università di Bologna', 'MPH, Harvard School of Public Health', 'Residency, Internal Medicine — Mayo Clinic', 'FACP, American College of Physicians'],
        publications: ['Epigenetic Clocks and Biological Age (2023)', 'Metabolic Syndrome Reversal: Longitudinal Study (2021)', 'Sleep, Stress & Executive Performance (2019)'],
    },
    'dr-james-ochieng': {
        name: 'Dr. James Ochieng', specialty: 'Executive Cardiology', credentials: 'MD, FACC, FESC',
        quote: 'The heart does not lie. My work is learning to listen with precision.',
        image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&q=90&auto=format&fit=crop',
        bio: 'Dr. Ochieng is widely regarded as one of the continent\'s foremost cardiologists, combining interventional expertise with a proactive prevention philosophy. His particular expertise in cardiovascular risk management for high-performance executives has made him the physician of choice for leaders across government, industry, and sport.',
        mastery: ['Interventional Cardiology', 'Cardiovascular Risk Assessment', 'Advanced Echocardiography', 'Heart Failure Management', 'Executive Cardiac Monitoring'],
        education: ['MD, University of Nairobi', 'Residency, Cardiology — Groote Schuur Hospital, Cape Town', 'Fellowship, Cardiovascular Medicine — Cleveland Clinic', 'FACC & FESC'],
        publications: ['Cardiovascular Risk in Sub-Saharan African Executives (2022)', 'Echocardiographic Predictors of Cardiac Events (2020)', 'Exercise, Stress & the Executive Heart (2018)'],
    },
    'dr-nadia-kovacs': {
        name: 'Dr. Nadia Kovacs', specialty: 'Orthopaedic Reconstruction', credentials: 'MD, FRCSC, EFORT',
        quote: 'Movement is dignity. I restore both.',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=90&auto=format&fit=crop',
        bio: 'Dr. Kovacs has redefined what patients can expect from orthopaedic surgery. Trained in Budapest, Toronto, and Zurich, she specialises in complex joint reconstruction and sports medicine for professional athletes. Her accelerated recovery protocols consistently produce outcomes that exceed published benchmarks.',
        mastery: ['Complex Knee & Hip Replacement', 'Sports Medicine & Ligament Reconstruction', 'Joint Preservation Surgery', 'Revision Arthroplasty', 'Cartilage Restoration'],
        education: ['MD, Semmelweis University, Budapest', 'FRCSC, Royal College of Physicians & Surgeons, Canada', 'Fellowship, Orthopaedic Reconstruction — Schulthess Clinic, Zurich', 'EFORT Member'],
        publications: ['Accelerated Recovery Protocols in TKR (2023)', 'ACL Reconstruction Outcomes in Elite Athletes (2021)', 'Cartilage Repair: State of the Evidence (2019)'],
    },
}

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } }),
}

export default function PhysicianProfile() {
    const { id } = useParams<{ id: string }>()
    const doc = id ? profileData[id] : null

    if (!doc) return (
        <div className="page-hero page-hero--light" style={{ minHeight: '60vh' }}>
            <div className="container">
                <p>Physician not found.</p>
                <Link to="/physicians" className="btn-ghost" style={{ marginTop: '1rem' }}>
                    <ArrowLeft size={13} /> Back to Physicians
                </Link>
            </div>
        </div>
    )

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            {/* Profile Hero */}
            <div className="profile-hero">
                <div className="container">
                    <Link to="/physicians" className="profile-back">
                        <ArrowLeft size={14} /> All Physicians
                    </Link>
                    <div className="profile-hero__inner">
                        <motion.div className="profile-hero__image-wrap" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
                            <img src={doc.image} alt={doc.name} className="profile-hero__image" />
                        </motion.div>
                        <motion.div className="profile-hero__info" variants={fadeUp} initial="hidden" animate="visible" custom={1}>
                            <div className="section-tag">{doc.specialty}</div>
                            <h1 className="profile-hero__name">{doc.name}</h1>
                            <div className="profile-hero__creds">{doc.credentials}</div>
                            <blockquote className="profile-hero__quote">"{doc.quote}"</blockquote>
                            <Link to={`/booking?physician=${doc.name}`} className="btn-primary">
                                <Calendar size={14} /> Book a Private Consultation
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Profile Content */}
            <div className="profile-content">
                <div className="container">
                    <div className="profile-content__grid">
                        {/* Biography */}
                        <motion.div className="profile-section" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                            <div className="profile-section__icon"><BookOpen size={18} /></div>
                            <h2 className="profile-section__title">Biography</h2>
                            <p className="profile-section__body">{doc.bio}</p>
                        </motion.div>

                        {/* Mastery */}
                        <motion.div className="profile-section" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
                            <div className="profile-section__icon"><Award size={18} /></div>
                            <h2 className="profile-section__title">Areas of Mastery</h2>
                            <ul className="profile-list">
                                {doc.mastery.map(m => (
                                    <li key={m}><span className="specialty-section__sub-dot" />{m}</li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Education */}
                        <motion.div className="profile-section" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                            <div className="profile-section__icon"><Award size={18} /></div>
                            <h2 className="profile-section__title">Medical Credentials</h2>
                            <ul className="profile-list">
                                {doc.education.map(e => (
                                    <li key={e}><span className="specialty-section__sub-dot" />{e}</li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Publications */}
                        <motion.div className="profile-section" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
                            <div className="profile-section__icon"><FileText size={18} /></div>
                            <h2 className="profile-section__title">Research & Publications</h2>
                            <ul className="profile-list">
                                {doc.publications.map(p => (
                                    <li key={p} className="profile-list__pub"><span className="specialty-section__sub-dot" />{p}</li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Booking CTA */}
                    <motion.div className="profile-booking-cta" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                        <h3 className="profile-booking-cta__title">Schedule a Private Consultation</h3>
                        <p className="profile-booking-cta__body">
                            Your concierge coordinator will contact you within 24 hours to confirm your appointment with {doc.name}.
                        </p>
                        <Link to={`/booking?physician=${doc.name}`} className="btn-primary">
                            <Calendar size={14} /> Book Now
                        </Link>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    )
}
