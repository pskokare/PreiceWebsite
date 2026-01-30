import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cpu, Settings, Wrench, Hammer, Zap, Shield, Users, Clock, Search, Filter, Eye, ShoppingCart, Award, Star, CheckCircle, Download, TrendingUp, Box, Package } from 'lucide-react'

import { LaptopOutlined, ToolOutlined, BuildOutlined, ThunderboltOutlined, CheckCircleOutlined } from '@ant-design/icons'

const ServicesPage = () => {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const services = [
    {
      id: 1,
      icon: <LaptopOutlined className="w-12 h-12 text-black" />,
      title: 'CNC Machining',
      description: 'PreciseCNC machining services with advanced 5-axis capabilities',
      features: [
        '5-Axis CNC Machining',
        'Tolerance up to ±0.005mm',
        'Multi-axis simultaneous operation',
        'Automated tool changing',
        'Real-time monitoring'
      ],
      image: '/images/facility1.jpg'
    },
    {
      id: 2,
      icon: <ToolOutlined className="w-12 h-12 text-black" />,
      title: 'Metal Fabrication',
      description: 'Comprehensive metal fabrication solutions for industrial applications',
      features: [
        'Custom fabrication',
        'Welding services',
        'Sheet metal work',
        'Assembly services',
        'Surface finishing'
      ],
      image: '/images/facility2.jpg'
    },
    {
      id: 3,
      icon: <BuildOutlined className="w-12 h-12 text-black" />,
      title: 'Tool Manufacturing',
      description: 'Custom tool design and manufacturing for specific industrial needs',
      features: [
        'Custom tool design',
        'Precisegrinding',
        'Heat treatment',
        'Quality inspection',
        'Tool reconditioning'
      ],
      image: '/images/facility3.jpg'
    },
    {
      id: 4,
      icon: <Hammer className="w-12 h-12 text-black" />,
      title: 'Heavy Engineering',
      description: 'Large-scale engineering projects and heavy machinery components',
      features: [
        'Heavy component machining',
        'Assembly of large systems',
        'Structural fabrication',
        'On-site installation',
        'Maintenance services'
      ],
      image: '/images/facility4.jpg'
    },
    {
      id: 5,
      icon: <ThunderboltOutlined className="w-12 h-12 text-black" />,
      title: 'Rapid Prototyping',
      description: 'Fast prototyping services for product development and testing',
      features: [
        '3D printing',
        'CNC prototyping',
        'Design validation',
        'Material testing',
        'Iteration support'
      ],
      image: '/images/facility5.jpg'
    },
    {
      id: 6,
      icon: <CheckCircleOutlined className="w-12 h-12 text-black" />,
      title: 'Quality Inspection',
      description: 'Comprehensive quality control and inspection services',
      features: [
        'CMM inspection',
        'Surface analysis',
        'Material testing',
        'Dimensional verification',
        'Certification services'
      ],
      image: '/images/facility6.jpg'
    }
  ]

  const processSteps = [
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">1</div>,
      title: 'Order Confirmation',
      description: 'Finalizing specifications and project requirements'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">2</div>,
      title: 'Technical Data Collection',
      description: 'Receiving CAD models, drawings, and design files'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">3</div>,
      title: 'Tool Engineering',
      description: 'CAD modeling, design analysis, and simulation'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">4</div>,
      title: 'Material Planning',
      description: 'Creating detailed BOM and assembly specifications'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">5</div>,
      title: 'Resource Sourcing',
      description: 'Procuring materials according to specifications'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">6</div>,
      title: 'Primary Machining',
      description: 'Conventional machining for roughing and sizing'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">7</div>,
      title: 'PreciseManufacturing',
      description: 'CAM programming and VMC Preciseoperations'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">8</div>,
      title: 'Assembly Integration',
      description: 'Pattern mounting and core box system assembly'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">9</div>,
      title: 'Quality Assurance',
      description: 'CMM inspection and functional testing'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">10</div>,
      title: 'Final Delivery',
      description: 'Packaging and dispatch to client'
    }
  ]


  const categories = [
    { id: 'all', name: 'All Products', icon: '', count: 8 },
    { id: 'cutting', name: 'Cutting Tools', icon: '', count: 3 },
    { id: 'machining', name: 'Machining Tools', icon: '', count: 4 },
    { id: 'measuring', name: 'Measuring Instruments', icon: '', count: 2 },
    { id: 'fabrication', name: 'Fabrication Equipment', icon: '', count: 3 }
  ]

  const products = [
    {
      id: 1,
      name: 'PreciseCNC Cutting Tool',
      category: 'cutting',
      image: '/images/productgallary1.png',
      description: 'High-PreciseCNC cutting tools for industrial applications with superior accuracy and durability',
      features: ['Carbide tipped', 'Long life', 'Preciseground', '±0.001mm tolerance'],
      specifications: ['Material: Tungsten Carbide', 'Coating: TiAlN', 'Diameter: 3-25mm', 'Flutes: 2-6'],
      rating: 4.8,
      reviews: 124,
      tags: ['Bestseller', 'New', 'Customizable']
    },
    {
      id: 9,
      name: 'PreciseMachining Module 13',
      category: 'machining',
      image: '/images/module13.png',
      description: 'High-Precisemachining module for complex industrial applications with advanced control systems',
      features: ['High torque', 'Precisebearings', 'Automatic tool changer', '±0.002mm accuracy'],
      specifications: ['Power: 5.5kW', 'Max Speed: 8000 RPM', 'Weight: 850kg', 'Control: CNC'],
      rating: 4.9,
      reviews: 92,
      tags: ['Heavy Duty', 'High precise', 'Industrial']
    },
    {
      id: 10,
      name: 'Industrial Module 6',
      category: 'fabrication',
      image: '/images/module6.jpeg',
      description: 'Versatile industrial module for various manufacturing processes with robust construction',
      features: ['Heavy-duty frame', 'Multi-axis control', 'Dust proof', 'Low maintenance'],
      specifications: ['Capacity: 10 tons', 'Dimensions: 2000x1500x1800mm', 'Power: 7.5kW', 'Control: PLC'],
      rating: 4.7,
      reviews: 78,
      tags: ['Heavy Duty', 'Durable', 'Versatile']
    },
    {
      id: 11,
      name: 'PreciseModule 11',
      category: 'measuring',
      image: '/images/mudule11.jpeg',
      description: 'High-accuracy measuring module for quality control and Preciseinspection',
      features: ['Digital readout', 'Temperature compensated', 'Auto-calibration', 'Data export'],
      specifications: ['Accuracy: ±0.001mm', 'Range: 0-300mm', 'Resolution: 0.001mm', 'Interface: USB/Bluetooth'],
      rating: 4.8,
      reviews: 105,
      tags: ['High Accuracy', 'Digital', 'Quality Control']
    },
    {
      id: 2,
      name: 'Industrial Drill Set',
      category: 'machining',
      image: '/images/productgallary2.jpg',
      description: 'Professional HSS drill bits for heavy-duty operations in various materials',
      features: ['HSS construction', 'Multiple sizes', 'Heat resistant', '135° point angle'],
      specifications: ['Set: 13 pieces', 'Size: 1-13mm', 'Material: High-Speed Steel', 'Coating: Black Oxide'],
      rating: 4.6,
      reviews: 89,
      tags: ['Complete Set', 'Heavy Duty']
    },
    {
      id: 3,
      name: 'Digital Caliper',
      category: 'measuring',
      image: '/images/productgallary3.png',
      description: 'High-Precisedigital measuring instrument with advanced features',
      features: ['LCD display', '0.001mm accuracy', 'Data output', 'IP54 protection'],
      specifications: ['Range: 0-150mm', 'Resolution: 0.01mm', 'Battery: SR44', 'Interface: USB'],
      rating: 4.9,
      reviews: 215,
      tags: ['Digital', 'High Accuracy', 'Export Quality']
    },
    {
      id: 4,
      name: 'Metal Shear Machine',
      category: 'fabrication',
      image: '/images/productgallary4.jpg',
      description: 'Heavy-duty hydraulic metal cutting and fabrication equipment',
      features: ['Hydraulic operation', 'Variable speed', 'Safety features', 'Automatic blade gap'],
      specifications: ['Capacity: 6mm', 'Throat: 400mm', 'Motor: 3HP', 'Weight: 850kg'],
      rating: 4.7,
      reviews: 67,
      tags: ['Industrial', 'Heavy Duty']
    },
    {
      id: 5,
      name: 'End Mill Set',
      category: 'machining',
      image: '/images/productgallary5.jpg',
      description: 'Professional end mill collection for CNC machining applications',
      features: ['Titanium coating', 'Various angles', 'High speed steel', 'Center cutting'],
      specifications: ['Set: 10 pieces', 'Shank: 6mm', 'Material: HSS-TiN', 'Coating: Titanium Nitride'],
      rating: 4.5,
      reviews: 92,
      tags: ['CNC', 'Professional Grade']
    },
    {
      id: 6,
      name: 'Laser Level',
      category: 'measuring',
      image: '/images/productgallary6.jpg',
      description: 'Professional laser measuring and leveling tool with self-leveling technology',
      features: ['Self-leveling', 'Multiple lines', 'High accuracy', 'Pulse mode'],
      specifications: ['Accuracy: ±1.5mm/10m', 'Range: 30m', 'Battery: Li-ion', 'Class: II laser'],
      rating: 4.8,
      reviews: 178,
      tags: ['Laser', 'Professional', 'Construction Grade']
    },
    {
      id: 7,
      name: 'Press Brake Tool',
      category: 'fabrication',
      image: '/images/productgallary7.jpg',
      description: 'Precisepress brake tooling for sheet metal forming operations',
      features: ['Custom sizes', 'Hardened steel', 'Preciseground', 'Quick change'],
      specifications: ['Material: 42CrMo', 'Hardness: 52-56 HRC', 'Length: 100-6000mm', 'Angle: 30-90°'],
      rating: 4.9,
      reviews: 56,
      tags: ['Custom', 'precise']
    },
    {
      id: 8,
      name: 'Tap Set',
      category: 'machining',
      image: '/images/productgallary8.jpg',
      description: 'Complete tap and die set for Precisethread cutting operations',
      features: ['Metric & imperial', 'Tapered taps', 'Durable case', 'HSS construction'],
      specifications: ['Set: 60 pieces', 'Size: M3-M12', 'Material: High-Speed Steel', 'Type: Spiral point'],
      rating: 4.4,
      reviews: 143,
      tags: ['Complete Set', 'Metric & Imperial']
    }
  ]

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.features.some(feature =>
        feature.toLowerCase().includes(searchTerm.toLowerCase())
      )
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Duplicate products for infinite scroll effect
  const duplicatedProducts = [...filteredProducts, ...filteredProducts, ...filteredProducts];

  return (
    <div className="pt-0 min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
      {/* Hero Section - Keeping the Services Hero */}
      <section className="pt-32 pb-16 md:pt-28 md:pb-28 px-4 min-h-[40vh] md:h-[45vh] lg:h-[55vh] relative bg-gradient-to-br from-modern-dark to-modern-dark/80 -mt-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100 z-0"
          style={{ backgroundImage: 'url("/images/aboutusback1.jpg")' }}
        ></div>

        {/* Overlay for subtle dim effect */}
        <div className="absolute inset-0 bg-black/30 z-0"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center relative z-20"
          >
            {/* Metallic Shiny Heading */}
            <h4 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-12 text-transparent bg-gradient-to-r from-gray-200 via-gray-400 to-white bg-[length:200%_200%] bg-clip-text animate-[shine_3s_linear_infinite]">
               <span className="text-transparent bg-gradient-to-r from-gray-200 via-gray-400 to-white bg-[length:200%_200%] bg-clip-text animate-[shine_3s_linear_infinite] text-5xl font-light font-bold text-white">
                OUR PRODUCT & SERVICES
              </span>
            </h4>

            {/* Description */}
            {/* <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto">
              Comprehensive manufacturing solutions and high-quality industrial tools with cutting-edge technology
              and uncompromising quality standards.
            </p> */}
          </motion.div>
        </div>

        {/* Tailwind Keyframes for Shine */}
        <style>
          {`
      @keyframes shine {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
    `}
        </style>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          {/* Section Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Products</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our wide range of high-Precisetools and equipment designed for industrial excellence.
            </p>
          </div>

          {/* Auto-scrolling Carousel */}
          {filteredProducts.length > 0 && (
            <div className="relative overflow-hidden py-4">
              <motion.div
                className="flex gap-6 w-max"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
              >
                {duplicatedProducts.map((product, index) => (
                  <div key={`${product.id}-${index}`} className="w-80 flex-shrink-0">
                    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 h-full flex flex-col relative group">

                      {/* Image with hover overlay */}
                      <div className="h-48 overflow-hidden relative group">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                      </div>

                      {/* Card Content */}
                      <div className="p-6 flex-1 flex flex-col">
                        <span className="text-sm font-medium text-red-600 bg-red-50 px-2 py-1 rounded mb-2">
                          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                        </span>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{product.description}</p>

                        {/* Tags */}
                        {product.tags && (
                          <div className="mt-auto flex flex-wrap gap-1 mb-4">
                            {product.tags.map((tag, i) => (
                              <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Gradient overlays for smooth edges */}
              <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
              <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
            </div>
          )}

          {/* No products fallback */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Package className="h-12 w-12 mx-auto text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900">No products found</h3>
              <p className="mt-1 text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
            </div>
          )}
        </div>
      </section>



      {/* Services Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="mt-2 text-gray-600 max-w-3xl mx-auto">
              Comprehensive manufacturing solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                isActive={activeService === service.id}
                onClick={() => setActiveService(activeService === service.id ? null : service.id)}
              />
            ))}
          </div>
        </div>
      </section>


      {/* Process Section */}
      <section className="py-8 pb-20 px-4 relative">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 w-full h-full z-0">
          <img 
            src="/images/process.jpg" 
            alt="Process Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 drop-shadow">
              Our Process
            </h3>
            <div className="w-20 h-0.5 bg-white mx-auto opacity-60"></div>
          </motion.div>

          {/* Steps */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 lg:gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="text-center relative"
              >
                {/* Card */}
                <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  <h3 className="text-sm font-semibold text-gray-900 mb-0.5 line-clamp-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-tight line-clamp-2">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>







    </div>
  )
}

const ServiceCard = ({ service, index, isActive, onClick }: {
  service: any;
  index: number;
  isActive: boolean;
  onClick: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div
        className="relative group cursor-pointer"
        onClick={onClick}
      >
        <div className="h-48 bg-gray-100 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 flex items-center justify-center p-3 rounded-lg text-red-600">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
          </div>
          <p className="text-gray-600 mb-4">{service.description}</p>

          <div className="flex items-center justify-between">
            <button
              className="text-gray-800 font-medium flex items-center gap-1 group"
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
            >
              {isActive ? 'Show less' : 'Learn more'}
              <svg
                className={`w-4 h-4 mt-0.5 transition-transform ${isActive ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          <motion.div
            className="overflow-hidden"
            initial={false}
            animate={{
              height: isActive ? 'auto' : 0,
              opacity: isActive ? 1 : 0,
              marginTop: isActive ? '1rem' : 0
            }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <ul className="space-y-2 pt-2 border-t border-gray-100">
              {service.features.map((feature: string, i: number) => (
                <li key={i} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
            {/* <button className="mt-4 w-full bg-black-600 text-white py-2 px-4 rounded-lg transition-colors">
              Get a Quote
            </button> */}
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
export default ServicesPage



