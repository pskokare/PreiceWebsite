import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CodeOutlined,
  ToolOutlined,
  BuildOutlined,
  ThunderboltOutlined,
  CheckCircleOutlined,
  DashboardOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  ApiOutlined,
  RobotOutlined,
  CloudServerOutlined,
  PhoneOutlined,
  CheckOutlined,
  DownOutlined
} from '@ant-design/icons';

const ServicesPage = () => {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const services = [
    {
      id: 1,
      icon: <CodeOutlined style={{ fontSize: '32px' }} />,
      title: 'CNC Machining',
      description: 'Precise CNC machining services with advanced 5-axis capabilities',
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
      id: 4,
      icon: <ThunderboltOutlined style={{ fontSize: '32px' }} />,
      title: 'Rapid Prototyping',
      description: 'Quick turn prototyping services for product development',
      features: [
        '3D printing',
        'CNC prototyping',
        'Rapid tooling',
        'Functional testing',
        'Design for manufacturability'
      ],
      image: '/images/facility4.jpg'
    },
    {
      id: 3,
      icon: <BuildOutlined style={{ fontSize: '32px' }} />,
      title: 'Tool & Die Making',
      description: 'High-precision tool and die manufacturing',
      features: [
        'Progressive dies',
        'Injection molds',
        'Stamping dies',
        'Jigs & fixtures',
        'Precision grinding'
      ],
      image: '/images/facility3.jpg'
    },
    {
      id: 2,
      icon: <ToolOutlined style={{ fontSize: '32px' }} />,
      title: 'Metal Fabrication',
      description: 'Comprehensive metal fabrication solutions for industrial applications',
      features: [
        'Laser cutting',
        'Metal forming',
        'Welding services',
        'Custom fabrication',
        'Quality inspection'
      ],
      image: '/images/facility2.jpg'
    },
    {
      id: 5,
      icon: <ThunderboltOutlined style={{ fontSize: '32px' }} />,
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
      icon: <SafetyCertificateOutlined style={{ fontSize: '32px' }} />,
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
      <section className="pt-24 pb-12 md:pt-20 md:pb-16 px-4 relative min-h-[40vh] md:h-[45vh] lg:h-[55vh] flex items-start overflow-hidden -mt-16">
        {/* Background Image with overlay */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Center shadow - stronger and larger */}
          <div className="absolute inset-0 shadow-[inset_0_0_250px_120px_rgba(0,0,0,0.9)] z-10"></div>
          
          {/* Side shadows - wider and more intense */}
          <div className="absolute inset-0 shadow-[inset_190px_0_200px_-100px_rgba(0,0,0,0.95)] z-10"></div>
          <div className="absolute inset-0 shadow-[inset_-190px_0_200px_-100px_rgba(0,0,0,0.95)] z-10"></div>
          
          {/* Top shadow - added for more depth */}
          <div className="absolute inset-0 shadow-[inset_0_150px_150px_-100px_rgba(0,0,0,0.9)] z-10"></div>
          <img
            src="/images/aboutusback2.jpg"
            alt="Services Background"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay for text readability - slightly darker */}
          <div className="absolute inset-0 bg-black/90"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center relative z-20"
          >
            {/* Metallic Shiny Heading */}
            {/* Since 2012 Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block"
            >
              <span className="inline-block mt-8 px-4 py-2 bg-gradient-to-r from-red-300 to-red-700 text-white rounded-full text-sm font-bold shadow-2xl backdrop-blur-sm">
                Since 2012
              </span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-300 leading-tight drop-shadow-2xl text-5xl font-light font-bold text-white">
              OUR PRODUCT & SERVICES
            </h1>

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
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto px-4">
          {/* Section Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Products</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
Explore our wide range of high-precision tools and equipment, designed to support accuracy-driven manufacturing and industrial performance.            </p>
          </div>

          {/* Products Content */}
          <div className="flex flex-col md:flex-row gap-8 items-center">
            {/* Left Side - Image */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative overflow-hidden"
              >
                <img
                  src="/images/Shell Mould 2 Wheeler Cylinder Block1..png"
                  alt="Shell Mould 2 Wheeler Cylinder Block"
                  className="w-5/6 h-auto object-contain mx-auto"
                />
              </motion.div>
            </div>

            {/* Right Side - Content */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <h4 className="text-2xl md:text-3xl text-gray-900">
                  Sleeve Cylinder Pattern – Two Wheeler Block                </h4>
                <p className="text-gray-600">
                  Designed for creating precise sleeve cavities in two-wheeler engine blocks, ensuring accurate alignment, uniform thickness, and reliable engine performance.                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Sleeve Cylinder Pattern Section */}
      <section className="pt-8 pb-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto -mt-6">
          <div className="flex flex-col md:flex-row gap-2 md:gap-4 items-center">
            {/* Left Side - Content */}
            <div className="w-full md:w-1/2 px-2 md:px-4">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <h4 className="text-2xl md:text-3xl  text-gray-900">
                  Sleeve Cylinder Pattern – Two Wheeler Block
                </h4>
                <p className="text-gray-600">
                  This pattern is used to form accurate sleeve cavities in two-wheeler cylinder blocks. It helps maintain precise alignment, consistent wall thickness, and smooth internal surfaces, contributing to better engine durability and performance.
                </p>
              </motion.div>
            </div>

            {/* Right Side - Image */}
            <div className="w-full md:w-1/2 px-2 md:px-4">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex justify-center"
              >
                <img
                  src="/images/Shell Mould 2 Wheeler Cylinder Block2..png"
                  alt="Sleeve Cylinder Pattern - Two Wheeler Block"
                  className="w-full max-w-lg object-contain"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* GDC Dies Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center">
            {/* Left Side - Image */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src="/images/GDC Dies.png"
                  alt="GDC Dies"
                  className="w-full max-w-xl mx-auto object-contain"
                />
              </motion.div>
            </div>

            {/* Right Side - Content */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h4 className="text-2xl md:text-3xl  text-gray-900">
                  GDC Dies
                </h4>
                <div className="space-y-4 text-gray-600">
                  <p>
                    <span className="font-semibold">Water Inlet GDC Die:</span> Enables precise casting of water inlet components with accurate flow paths.
                  </p>
                  <p>
                    <span className="font-semibold">Water Outlet GDC Die:</span> Supports consistent and dimensionally stable water outlet castings.
                  </p>
                  <p>
                    <span className="font-semibold">3 Cyl Rocker Cover GDC Die:</span> Ensures accurate formation of multi-cylinder rocker covers.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Shell Core Box Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row-reverse gap-4 md:gap-8 items-center">
            {/* Right Side - Image */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src="/images/ShellCOre-Box24.png"
                  alt="Shell Core Box 24x36 HPA"
                  className="w-full max-w-xl mx-auto object-contain"
                />
              </motion.div>
            </div>

            {/* Left Side - Content */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h4 className="text-2xl md:text-3xl  text-gray-900">
                  Hand Mould Dies
                </h4>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Hand mould dies are designed for manual moulding operations, offering flexibility in design and control during casting. 
                  </p>
                  <h4 className="text-xl font-semibold text-gray-900 mt-6">
                    Shell Core Box – 24 × 36 HPA (Shooted)
                  </h4>
                  <p>
                    This shell core box is engineered for high-pressure air (HPA) core shooting, ensuring uniform core density, accurate geometry, and repeatable results. The 24 × 36 size supports stable core production for complex cast components.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Green-sand Patterns Section */}
      <section className="py-12 px-4 bg-white ">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center">
            {/* Left Side - Image */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src="/images/Green-sand Patterns..png"
                  alt="Green-sand Patterns"
                  className="w-full max-w-xl mx-auto object-contain"
                />
              </motion.div>
            </div>

            {/* Right Side - Content */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <h3 className="text-2xl md:text-3xl text-gray-900">
                  Green-sand Patterns
                </h3>
                
                <div className="space-y-6 text-gray-600">
                  <div>
                    <h4 className="text-xl text-gray-900">Shell Core Box – 24 × 36 HPA (Shooted)</h4>
                    <p className="mt-2">
                      Designed for high-pressure air core shooting, this core box delivers uniform sand compaction, accurate core geometry, and consistent repeatability for complex cast components.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl text-gray-900">Shell Core Box – 24 × 24 HPA (Shooted)</h4>
                    <p className="mt-2">
                      A compact HPA shell core box engineered for precise core formation, ensuring dimensional stability, smooth surfaces, and reliable production in medium-scale applications.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl text-gray-900">Stack Mould Shell Core Box</h4>
                    <p className="mt-2">
                      This stack mould shell core box enables multiple core production in a single setup, improving productivity while maintaining accuracy, uniformity, and consistent core quality.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive manufacturing solutions tailored to your specific requirements with precision and expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              >
                {/* Decorative element */}
                <div className="absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-red-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Icon Container */}
                <div className="w-full flex justify-center mb-6">
                  <div className="text-4xl text-gray-800">
                    {React.cloneElement(service.icon, { style: { fontSize: '32px' } })}
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
                
                {/* Features List */}
                <ul className="space-y-2 mt-4">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                {/* Hover effect line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-red-600 transition-all duration-300 group-hover:w-full"></div>
              </motion.div>
            ))}
          </div>

 
        </div>
      </section>


      {/* Process Section */}
      <section className="py-8 pb-20 px-4 relative">-        {/* Background Image with Overlay */}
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
                  <CheckOutlined className="text-green-500 mr-2 mt-0.5" style={{ fontSize: '16px' }} />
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



