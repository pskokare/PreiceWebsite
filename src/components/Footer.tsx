import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Factory, Navigation, Building, PhoneCall, Facebook, Linkedin, Instagram, Twitter, ArrowUpRight, Send, Clock, Mailbox } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden border-t border-gray-800">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800"></div>
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
          
          {/* Company Identity */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="bg-white p-2 rounded">
                <img src="/images/preciselogo.png" alt="Precise Tools Logo" className="h-10 w-auto" />
              </div>
            </div>
            
            <p className="text-gray-300 mb-3 text-sm leading-relaxed border-l-2 border-red-600 pl-4">
              Leading manufacturer of precise engineering solutions including Foundry Patterns, GDC, LPDC Dies, 
              Jigs & Fixtures, and precise machining works with advanced CAD/CAM technology.
            </p>
            
            <div className="flex items-center space-x-3 mb-3">
              {/* Social Media Icons */}
              <div className="h-8 w-px bg-gray-700"></div>
              <div className="flex space-x-3">
                {[
                  { icon: Facebook, color: 'hover:bg-blue-600', label: 'Facebook' },
                  { icon: Linkedin, color: 'hover:bg-blue-700', label: 'LinkedIn' },
                  { icon: Instagram, color: 'hover:bg-pink-600', label: 'Instagram' },
                  { icon: Twitter, color: 'hover:bg-sky-500', label: 'Twitter' }
                ].map((social, index) => (
                  <motion.a 
                    key={index}
                    href="#" 
                    className="w-10 h-10 bg-white/5 hover:bg-red-600 rounded-lg flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-red-500/50"
                    aria-label={social.label}
                    whileHover={{ y: -2 }}
                  >
                    <social.icon className="w-4 h-4 text-gray-300 hover:text-white" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Contact Info */}
            <div>
              <h3 className="text-base font-semibold text-white mb-4 flex items-center">
                <Phone className="w-4 h-4 text-red-400 mr-2" />
                Contact Us
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-red-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <PhoneCall className="w-3.5 h-3.5 text-red-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">Phone</p>
                    <a href="tel:+919579153784" className="text-white text-sm font-medium hover:text-red-400 transition-colors">
                      +91 95791 53784
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-red-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Mail className="w-3.5 h-3.5 text-red-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">Email</p>
                    <a href="mailto:precisetoolsdevp@gmail.com" className="text-white text-sm font-medium hover:text-red-400 transition-colors">
                      precisetoolsdevp@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-red-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="w-3.5 h-3.5 text-red-400" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <div>
                        <p className="text-gray-400 text-xs mb-1">Working Hours</p>
                        <p className="text-white text-sm ">Mon - Sat: 9:00 - 18:00</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Registered Office */}
            <div>
              <h3 className="text-base font-semibold text-white mb-4 flex items-center">
                <Building className="w-4 h-4 text-red-400 mr-2" />
                Registered Office
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-red-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-red-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">Address</p>
                    <p className="text-white text-sm">
                      S. NO. 4A/15B/4C, F- B-304,<br />
                      VASTUPLAZA, KHED,<br />
                      SATARA, MAHARASHTRA – 415002
                    </p>
                    <motion.div 
                      className="flex items-center space-x-3 mt-3 pt-3 border-t border-gray-800"
                      whileHover={{ y: -2 }}
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center shadow-md flex-shrink-0">
                        <span className="text-white font-bold text-sm">ISO</span>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Certified</div>
                        <div className="text-sm font-semibold text-white">ISO 9001:2015</div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Manufacturing Unit */}
            <div>
              <h3 className="text-base font-semibold text-white mb-4 flex items-center">
                <Factory className="w-4 h-4 text-red-400 mr-2" />
                Manufacturing Unit
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-red-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Navigation className="w-3.5 h-3.5 text-red-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">Factory Address</p>
                    <p className="text-white text-sm">
                      S.NO.20, 2/1, OPP. MSEB POWER HOUSE,<br />
                      SATARA ROAD, TAL: KOREGAON,<br />
                      SATARA, MAHARASHTRA - 415010
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-4 mt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0 text-center md:text-left">
              <p className="text-gray-400 text-xs tracking-wide">
                {currentYear} <span className="text-white font-semibold">PRECISE TOOLS</span>. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1 tracking-wide">
                precise Engineering Solutions | Since 2012
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { label: 'Privacy Policy', url: '/privacy' },
                { label: 'Terms of Service', url: '/terms' },
                { label: 'Sitemap', url: '/sitemap' },
                { label: 'Careers', url: '/careers' }
              ].map((item, index) => (
                <motion.a 
                  key={index}
                  href={item.url} 
                  className="text-gray-400 hover:text-red-400 text-xs font-medium transition-colors flex items-center group"
                  whileHover={{ y: -1 }}
                >
                  {item.label}
                  <span className="ml-1 opacity-0 group-hover:opacity-100 group-hover:ml-1.5 transition-all text-red-400">→</span>
                </motion.a>
              ))}
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-gray-500 text-xs">
              Registered under the Companies Act, 2013 | CIN: U28990MH2021PTC363456
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Accent */}
      <div className="h-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600"></div>
    </footer>
  )
}

// Animation styles
const styles = `
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }
  .animate-float { 
    animation: float 6s ease-in-out infinite; 
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
  }
  .animate-pulse { 
    animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite; 
  }
`;

// Add styles to the document head
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = styles;
  document.head.appendChild(styleElement);
}

export default Footer