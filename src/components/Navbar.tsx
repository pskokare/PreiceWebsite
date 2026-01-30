import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Search } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT US', path: '/about' },
    { name: 'SERVICES', path: '/services' },
    // { name: 'INNOVATION', path: '/innovation' },
    { name: 'GALLERY', path: '/gallery' },
    { name: 'CERTIFICATIONS', path: '/certifications' },
    { name: 'CONTACT US', path: '/contact' }
  ]

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-800 text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-1 flex-shrink-0" />
              <span>+91 1234567890</span>
            </div>
            <div className="h-4 w-px bg-gray-600"></div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-1 flex-shrink-0" />
              <span>info@precisetools.com</span>
            </div>
            <div className="hidden md:flex items-center">
              <div className="h-4 w-px bg-gray-600 mx-2"></div>
              <span>S.NO.20, 2/1, OPP. MSEB POWER HOUSE, SATARA ROAD, TAL: KOREGAON, SATARA, MAHARASHTRA - 415010</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img 
                src="/images/preciselogo.png" 
                alt="Precise Tools" 
                className="h-12 md:h-16 object-contain"
                onError={(e) => {
                  const imgElement = e.target as HTMLImageElement;
                  imgElement.onerror = null;
                  imgElement.style.display = 'none';
                  imgElement.parentElement!.innerHTML = '<div class="text-2xl font-bold text-gray-800">PRECISE TOOLS</div>';
                }}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <div key={item.name} className="relative group">
                  <Link
                    to={item.path}
                    className={`px-4 py-6 text-sm uppercase font-medium transition-all duration-300 ${
                      location.pathname === item.path
                        ? 'text-red-600' 
                        : 'text-gray-700 hover:text-red-600'
                    }`}
                  >
                    {item.name}
                    <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-red-600 transition-all duration-300 ${
                      location.pathname === item.path ? 'w-4/5' : 'group-hover:w-4/5'
                    }`}></div>
                  </Link>
                </div>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-gray-800 hover:text-blue-600 transition-colors p-2.5"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className={`lg:hidden transition-all duration-300 ${
            isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}>
            <div className="bg-white shadow-lg mt-2 py-2">
              {navItems.map((item) => (
                <div key={item.name} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-6 py-3 text-sm font-medium uppercase ${
                      location.pathname === item.path 
                        ? 'text-blue-600' 
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {item.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>

    </>
  )
}

export default Navbar