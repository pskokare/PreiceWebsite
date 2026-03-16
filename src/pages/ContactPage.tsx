import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, X, ChevronDown, ChevronUp } from 'lucide-react'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false)
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitted(true)
    setIsSubmitting(false)
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: ''
    })
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const faqData = [
    {
      question: "What types of metal components do you manufacture?",
      answer: "We manufacture a wide range of metal components including Precisemachined parts, tooling components, die casting parts, sheet metal fabrications, and custom metal assemblies for various industrial applications."
    },
    {
      question: "What materials do you work with?",
      answer: "We work with various metals including steel (carbon steel, stainless steel), aluminum alloys, brass, copper, titanium, and specialized alloys based on customer requirements and industry specifications."
    },
    {
      question: "What is your typical lead time for orders?",
      answer: "Lead times vary based on complexity and quantity. Standard orders typically take 2-4 weeks, while complex custom components may require 6-8 weeks. We always provide accurate delivery timelines with our quotations."
    },
    {
      question: "Do you provide CAD design and engineering services?",
      answer: "Yes, we offer complete CAD design services, reverse engineering, and technical consultation. Our engineering team can assist with design optimization for manufacturability and cost efficiency."
    },
    {
      question: "What quality certifications do you have?",
      answer: "We are ISO 9001:2015 certified and follow strict quality control protocols including CMM inspection, material testing, and process validation to ensure the highest quality standards."
    },
    {
      question: "What is your minimum order quantity (MOQ)?",
      answer: "MOQ varies based on product complexity and material. We can accommodate prototype quantities as low as 1-10 pieces for development, and scale up to mass production volumes."
    },
    {
      question: "Do you offer prototype manufacturing services?",
      answer: "Yes, we specialize in rapid prototyping and low-volume production runs. Our prototyping services help validate designs before committing to full-scale production."
    },
    {
      question: "What industries do you serve?",
      answer: "We serve multiple industries including automotive, aerospace, defense, heavy machinery, electrical equipment, consumer goods, and general manufacturing sectors."
    },
    {
      question: "How do you ensure Preciseand accuracy?",
      answer: "We use advanced CNC machinery, coordinate measuring machines (CMM), and strict process controls. Our tolerance capabilities go up to ±0.005mm for Precisecomponents."
    },
    {
      question: "Do you provide after-sales support and warranty?",
      answer: "Yes, we provide comprehensive after-sales support, technical assistance, and warranty on our products. Our team is available for any post-delivery queries or issues."
    }
  ]

  const contactInfo = [
    {
      icon: <Phone className="w-5 h-5" />,
      title: 'Phone',
      details: ['+91 98765 43210', '+91 87654 32109']
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Email',
      details: ['info@precisetools.com', 'sales@precisetools.com']
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Address',
      details: [
        'Industrial Area, Phase 2',
        'Mumbai - 400001, Maharashtra'
      ]
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: 'Business Hours',
      details: [
        'Mon - Fri: 9:00 AM - 6:00 PM',
        'Sat: 9:00 AM - 2:00 PM',
        'Sun: Closed'
      ]
    }
  ]

  return (
    <div className="min-h-screen">
      <style jsx global>{`
        /* Global styles for select dropdown */
        select {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
          background-color: white;
          color: black;
        }
        
        select option {
          color: black;
          background-color: white;
          padding: 8px 12px;
        }
        
        select:focus {
          outline: 2px solid #ef4444;
          outline-offset: 2px;
        }
      `}</style>
      {/* Hero Section */}
      <section className="relative min-h-[40vh] md:h-[45vh] lg:h-[55vh] flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="/images/contactback.jpg" 
            alt="Contact Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="max-w-4xl mx-auto relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-light font-bold text-white mt-2">CONTACT US</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Get in touch with our team to discuss your requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <div key={index} className="text-center p-6 border border-gray-200 rounded">
              <div className="text-red-600 mb-3 flex justify-center">
                {info.icon}
              </div>
              <h3 className="text-gray-900 mb-2">{info.title}</h3>
              <div className="space-y-1 text-gray-600">
                {info.details.map((detail, i) => (
                  <p key={i} className="text-sm">{detail}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative p-8 rounded shadow-sm overflow-hidden"
            >
              <div className="absolute inset-0">
                <img 
                  src="/images/servicesbackground.jpg" 
                  alt="Form Background" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30"></div>
              </div>
              <div className="relative z-10">
                <h2 className="text-2xl text-black mb-6 font-medium">Send us a Message</h2>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-600/20 border border-green-600 rounded-lg p-4 mb-6 flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <p className="text-green-800 font-medium">Thank you! Your message has been sent successfully.</p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-white/90 border border-gray-300 rounded-lg text-black placeholder-gray-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-white/90 border border-gray-300 rounded-lg text-black placeholder-gray-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/90 border border-gray-300 rounded-lg text-black placeholder-gray-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/90 border border-gray-300 rounded-lg text-black placeholder-gray-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        placeholder="Your Company"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white/90 text-black"
                    >
                      <option value="" className="text-black">Select a subject</option>
                      <option value="quote" className="text-black">Request for Quote</option>
                      <option value="product" className="text-black">Product Inquiry</option>
                      <option value="service" className="text-black">Service Information</option>
                      <option value="partnership" className="text-black">Partnership Opportunity</option>
                      <option value="support" className="text-black">Technical Support</option>
                      <option value="other" className="text-black">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-white/90 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-red-600 text-white font-medium rounded hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200 flex items-center justify-center gap-2 border border-white/20"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Map Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-6 rounded shadow-sm h-full flex flex-col"
            >
              <h2 className="text-2xl text-gray-800 mb-6">Our Location</h2>
              <div className="bg-gray-100 rounded overflow-hidden h-64 flex-1 relative">
                {/* Map Placeholder with Grid */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100">
                  {/* Grid Pattern */}
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: 'linear-gradient(to right, #9ca3af 1px, transparent 1px), linear-gradient(to bottom, #9ca3af 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                  }}></div>
                  
                  {/* Location Marker */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                    <div className="relative">
                      <div className="w-12 h-12 bg-red-600/20 rounded-full flex items-center justify-center mx-auto">
                        <MapPin className="w-6 h-6 text-red-600" />
                      </div>
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-red-600 rotate-45"></div>
                    </div>
                    <div className="mt-6 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-sm inline-block">
                      <p className="text-sm font-medium text-gray-800">Precise Tools India</p>
                      <p className="text-xs text-gray-600">Industrial Area, Phase 2</p>
                      <p className="text-xs text-gray-600">Mumbai - 400001, Maharashtra</p>
                    </div>
                  </div>
                  
                  {/* Compass */}
                  <div className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow">
                    <div className="w-8 h-8 rounded-full border-2 border-gray-200 flex items-center justify-center">
                      <span className="text-xs font-medium text-gray-700">N</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <Phone className="w-4 h-4 text-red-600" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Mail className="w-4 h-4 text-red-600" />
                  <span>info@precisetools.com</span>
                </div>
              </div>

              {/* FAQ Link */}
              <div className="bg-white p-6 border border-gray-200 rounded">
                <div className="flex items-start gap-4">
                  <div className="bg-red-50 p-2 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg text-gray-900 mb-2">
                      Common Inquiries
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      Explore our comprehensive FAQ section for detailed information about our manufacturing capabilities and services.
                    </p>
                    <button 
                      onClick={() => setIsFaqModalOpen(true)}
                      className="text-sm text-red-600 hover:text-red-700 transition-colors font-medium inline-flex items-center gap-1"
                    >
                      View All Questions
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Modal */}
      {isFaqModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Frequently Asked Questions</h2>
                  <p className="text-white/90">
                    Find answers to common questions about our metal manufacturing services
                  </p>
                </div>
                <button
                  onClick={() => setIsFaqModalOpen(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="space-y-4">
                {faqData.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 pr-4">
                        {faq.question}
                      </h3>
                      <div className="flex-shrink-0">
                        {expandedFaq === index ? (
                          <ChevronUp className="w-5 h-5 text-red-600" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                    </button>
                    {expandedFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-4"
                      >
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <p className="text-gray-600">
                    Still have questions? We're here to help!
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="tel:+919876543210"
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      Call Us
                    </a>
                    <a
                      href="mailto:info@precisetools.com"
                      className="px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      Email Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default ContactPage