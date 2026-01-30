import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'
import MachineDetailPage from './pages/MachineDetailPage'
import EngineeringTeamPage from './pages/EngineeringTeamPage'
import AdvancedEngineeringPage from './pages/AdvancedEngineeringPage'
import CustomerApproachPage from './pages/CustomerApproachPage'
import DiesMakingPage from './pages/DiesMakingPage'
import CertificationsPage from './pages/CertificationsPage'

// Scroll to top component
const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-modern-platinum text-modern-dark flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Machine Detail Pages */}
            <Route path="/engineering-team" element={<MachineDetailPage />} />
            <Route path="/foundry-solutions" element={<MachineDetailPage />} />
            <Route path="/advanced-engineering" element={<CustomerApproachPage />} />
            <Route path="/customer-approach" element={<CustomerApproachPage />} />
            <Route path="/dies-making" element={<DiesMakingPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App