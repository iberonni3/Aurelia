import { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './providers/ThemeProvider'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Specialties from './pages/Specialties'
import Physicians from './pages/Physicians'
import PhysicianProfile from './pages/PhysicianProfile'
import Booking from './pages/Booking'
import International from './pages/International'
import PatientPortal from './pages/PatientPortal'
import About from './pages/About'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/specialties" element={<Specialties />} />
        <Route path="/physicians" element={<Physicians />} />
        <Route path="/physicians/:id" element={<PhysicianProfile />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/international" element={<International />} />
        <Route path="/portal" element={<PatientPortal />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </AnimatePresence>
  )
}

function MainLayout() {
  useSmoothScroll()
  const [loaded, setLoaded] = useState(() => {
    // Check if user has already seen the preloader in this session
    return sessionStorage.getItem('aurelia-preloader-seen') === 'true'
  })

  const handleComplete = () => {
    sessionStorage.setItem('aurelia-preloader-seen', 'true')
    setLoaded(true)
  }

  return (
    <>
      {!loaded && <Preloader onComplete={handleComplete} />}

      {/* Hide the app until preloader is completely finished */}
      <div style={{
        display: loaded ? 'flex' : 'none',
        flexDirection: 'column',
        minHeight: '100vh',
        opacity: loaded ? 1 : 0,
        transition: 'opacity 1s ease'
      }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </>
  )
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <MainLayout />
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
