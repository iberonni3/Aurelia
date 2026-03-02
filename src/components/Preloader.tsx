import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useTheme } from '../providers/ThemeProvider'
import './Preloader.css'

export default function Preloader({ onComplete }: { onComplete: () => void }) {
    const { setTheme } = useTheme()
    const [progress, setProgress] = useState(0)
    const [isFinished, setIsFinished] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)
    const progressRef = useRef<HTMLDivElement>(null)
    const optionsRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const tl = gsap.timeline()

        // Fake loading progress
        const dummy = { val: 0 }
        tl.to(dummy, {
            val: 100,
            duration: 2.5,
            ease: 'power2.inOut',
            onUpdate: () => {
                setProgress(Math.round(dummy.val))
            }
        })

        // Fade out loader text, fade in options
        tl.to(progressRef.current, {
            opacity: 0,
            y: -20,
            duration: 0.5,
            onComplete: () => setIsFinished(true) // Remove the bar only after fade
        }, '+=0.2')

        tl.fromTo(optionsRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
            "-=0.2"
        )

        return () => {
            tl.kill()
        }
    }, [])

    const handleSelect = (selectedTheme: 'light' | 'dark') => {
        setTheme(selectedTheme)

        // Exit animation
        const tl = gsap.timeline({
            onComplete: onComplete
        })

        tl.to(optionsRef.current, { opacity: 0, y: -20, duration: 0.4 })
        tl.to(containerRef.current, {
            yPercent: -100,
            duration: 1,
            ease: 'power4.inOut'
        })
    }

    return (
        <div className="preloader" ref={containerRef}>
            <div className="preloader-inner">
                <div className="preloader-brand">AURELIA</div>

                {!isFinished && (
                    <div className="preloader-progress" ref={progressRef}>
                        <div className="preloader-bar-bg">
                            <div
                                className="preloader-bar-fg"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <div className="preloader-percent">{progress}%</div>
                    </div>
                )}

                <div
                    className="preloader-options"
                    ref={optionsRef}
                    style={{ opacity: 0 }}
                >
                    <h2>Select Your Experience</h2>
                    <div className="preloader-btns">
                        <button className="preloader-btn light" onClick={() => handleSelect('light')}>
                            Light Mode
                        </button>
                        <button className="preloader-btn dark" onClick={() => handleSelect('dark')}>
                            Dark Mode
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
