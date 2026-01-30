import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';
import {
  BuildOutlined,
  SafetyCertificateOutlined,
  VerifiedOutlined,
  SmileOutlined,
  ClockCircleOutlined,
  TeamOutlined
} from "@ant-design/icons";

import { Link } from 'react-router-dom';

// Animated Counter Component
interface AnimatedCounterProps {
  value: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value }) => {
  const count = useSpring(0, { duration: 2 });
  const displayValue = useTransform(count, (val) => Math.round(val));

  useEffect(() => {
    const numValue = parseInt(value.replace(/\D/g, ''));
    count.set(numValue);
  }, [value, count]);

  return <motion.span>{displayValue}</motion.span>;
};

// Carousel images
const carouselImages = [
   {
    src: '/images/corosol4.png',
    title: 'We offer a wide range of foundry solutions.',
    description: 'Precise understands and meets customer needs with precise.',
    features: [
      'Collaborative project development',
      'Customized solutions for unique requirements',
      'End-to-end project support'
    ],
    link: '/customer-approach',
    pageTitle: 'Our Customer-Centric Approach',
    pageContent: {
      description: 'At the heart of our business is a deep commitment to understanding and exceeding customer expectations through personalized service and tailored solutions.',
      details: [
        'Dedicated account management',
        'Customized project planning',
        'Transparent communication',
        'On-time delivery guarantee',
        'Comprehensive after-sales support'
      ],
      image: '/images/customer-approach-detail.jpg'
    }
  },
  {
    src: '/images/corosol1.png',
    title: 'A proud team of experienced engineers with an innovative approach.',
    description: 'A proud team of experienced engineers with an innovative approach.',
    features: [
      'Qualified team of engineers and professionals',
      'Ready to take on new industry challenges',
      'Dedicated to excellence in every project'
    ],
    link: '/engineering-team',
    pageTitle: 'Experienced Engineering Team',
    pageContent: {
      description: 'Our team of experienced engineers brings together decades of combined expertise in Precise engineering and manufacturing. We pride ourselves on delivering innovative solutions to complex engineering challenges.',
      details: [
        'Highly qualified engineers with specialized training',
        'State-of-the-art technology and tools',
        'Proven track record of successful projects',
        'Continuous training and development programs',
        'Customer-focused approach to every project'
      ],
      image: '/images/engineering-team-detail.jpg'
    }
  },
  
  {
    src: '/images/corosol3.png',
    title: 'Your partner in manufacturing of foundry tooling, dies and fixtures.',
    description: 'Allied expertise in design, simulation and reverse engineering.',
    features: [
      'Established capabilities in technically critical projects',
      'Simulation of castings and design optimization',
      'Guaranteed reliable results'
    ],
    link: '/advanced-engineering',
    pageTitle: 'Advanced Engineering Services',
    pageContent: {
      description: 'Leveraging cutting-edge technology and innovative approaches to solve complex engineering challenges and optimize product performance.',
      details: [
        '3D scanning and reverse engineering',
        'Finite Element Analysis (FEA)',
        'Computational Fluid Dynamics (CFD)',
        'Design for Manufacturability (DFM)',
        'Rapid prototyping and testing'
      ],
      image: '/images/advanced-engineering-detail.jpg'
    }
  },
 
  {
    src: '/images/corosol2.png',
    title: 'Foundry Solutions',
    description: 'We offer a wide range of foundry solutions.',
    features: [
      'Over 2 decades of experience in the field',
      'High reputation in foundry tooling solutions',
      'Proven track record of success'
    ],
    link: '/foundry-solutions',
    pageTitle: 'Foundry Solutions',
    pageContent: {
      description: 'Comprehensive foundry solutions tailored to meet the most demanding manufacturing requirements. Our expertise spans across various industries and applications.',
      details: [
        'Custom tooling and pattern making',
        'Precise casting solutions',
        'Quality control and assurance',
        'Rapid prototyping',
        'Material expertise in various alloys'
      ],
      image: '/images/foundry-solutions-detail.jpg'
    }
  },
];

// Company story data
const companyStory = {
  founded: '2012',
  mission: 'To deliver precise-engineered solutions with the highest quality standards, pushing the boundaries of manufacturing excellence.',
  vision: 'To be the global leader in Precise engineering, setting industry benchmarks for innovation and quality.',
  values: [
    'Excellence in Quality',
    'Customer Focus',
    'Innovation',
    'Integrity',
    'Sustainability'
  ]
};

// Stats data
const stats = [
  {
    value: '20+',
    label: 'Years of Experience',
    iconComponent: <span className="text-blue-600 text-2xl">🏭</span>
  },
  {
    value: '500+',
    label: 'Projects Completed',
    iconComponent: <span className="text-blue-600 text-2xl">✅</span>
  },
  {
    value: '100+',
    label: 'Satisfied Clients',
    iconComponent: <span className="text-blue-600 text-2xl">👥</span>
  },
  {
    value: '50+',
    label: 'Expert Engineers',
    iconComponent: <span className="text-blue-600 text-2xl">👨‍💼</span>
  }
];

const HomePage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? carouselImages.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section 
        className="relative min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: "url('/images/ourstory.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          position: 'relative'
        }}
      >
        <div className="absolute inset-0 bg-white bg-opacity-70"></div>
        <div className="w-full max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Machine Info */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h4 className="text-2xl md:text-3xl lg:text-4xl font-normal text-gray-900 leading-tight mb-6">
                  {carouselImages[currentImageIndex].title}
                </h4>
                <div className="text-gray-800 mb-8 max-w-2xl">
                  <p className="mb-6 text-lg leading-relaxed">
                    {carouselImages[currentImageIndex].description} {carouselImages[currentImageIndex].features.join(' ')}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  <Link
                    to={carouselImages[currentImageIndex].link}
                    className="inline-flex items-center justify-center px-8 py-3 bg-transparent text-gray-900 border border-gray-900 font-small rounded-md hover:bg-gray-100 transition-colors duration-300"
                    state={{
                      title: carouselImages[currentImageIndex].pageTitle,
                      ...carouselImages[currentImageIndex].pageContent
                    }}
                  >
                    Know More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-8 py-3 bg-transparent text-gray-900 border border-gray-900 font-medium rounded-md hover:bg-gray-100 transition-colors duration-300"
                  >
                    Contact Us
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Right Side - Image Carousel */}
            <div className="relative w-full h-full">
              <div className="relative overflow-hidden rounded-xl w-full h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <div className="w-full h-[500px] lg:h-[70vh] flex items-center justify-center p-4 lg:p-0">
                      <img
                        src={carouselImages[currentImageIndex].src}
                        alt={carouselImages[currentImageIndex].title}
                        className="w-full h-full object-contain border border-black/20 rounded-lg shadow-xl"
                        style={{ maxWidth: '100%', maxHeight: '100%' }}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = '/images/fallback.jpg';
                        }}
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Carousel Navigation - Hidden */}
              <div className="hidden">
                <button
                  onClick={prevImage}
                  aria-label="Previous image hidden"
                ></button>
                {carouselImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    aria-label={`Go to slide ${index + 1} hidden`}
                  ></button>
                ))}
                <button
                  onClick={nextImage}
                  aria-label="Next image hidden"
                ></button>
              </div>
            </div>
          </div>
        </div>
        {/* Decorative Divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/30 to-transparent">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-600/70 to-transparent h-0.5 -mt-px"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-transparent h-px blur-sm"></div>
        </div>
      </section>

      {/* Company Story Section */}
      <section 
        className="py-20 relative overflow-hidden"
        style={{
          backgroundImage: "url('/images/ourstory.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          position: 'relative'
        }}
      >
        {/* White overlay */}
        <div className="absolute inset-0 bg-white/70"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start gap-12 mb-16">
            <motion.div
              className="md:w-1/3 lg:w-1/4"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-4xl md:text-4xl font-bold text-gray-900 mb-6">
                Our <span className="text-red-600 bg-clip-text bg-gradient-to-r from-red-600 to-red-800">Story</span>
              </h4>
              <div className="w-20 h-1 bg-red-600 mb-6 rounded-full"></div>
              <p className="text-lg text-gray-600">
                Since <span className="font-semibold text-red-600">{companyStory.founded}</span>, we've been committed to excellence in Precise engineering.
              </p>
            </motion.div>

            <motion.div
              className="md:w-2/3 lg:w-3/4 bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-md border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-gray-700 text-lg leading-relaxed">
                From our humble beginnings as a tool manufacturing unit, we've grown into a globally recognized precise engineering company. Our journey has been marked by innovation, dedication to quality, and an unwavering commitment to our customers' success.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="order-2 md:order-1"
            >
              <div className="relative w-full h-full overflow-hidden rounded-lg">
                <img
                  src="/images/metalcasting1.png"
                  alt="Precision Metal Casting"
                  className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/images/fallback.jpg';
                  }}
                />
              </div>
            </motion.div>

            <motion.div 
              className="space-y-8 order-1 md:order-2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-md border border-gray-100">
                <div className="w-12 h-1 bg-red-600 mb-4 rounded-full"></div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  {companyStory.mission}
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-md border border-gray-100">
                <div className="w-12 h-1 bg-red-600 mb-4 rounded-full"></div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  {companyStory.vision}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Competency Section with Background Image */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Image with Lighter Overlay */}
        <div
          className="absolute inset-0 z-0 overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center scale-100 transform-gpu"
            style={{
              backgroundImage: "url('/images/gallaryback2.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              filter: 'blur(2px)'
            }}
          ></div>
          <div className="absolute inset-0 bg-black/50">
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80"></div>
          </div>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
          {/* Top Row */}
          <div className="flex flex-col lg:flex-row items-start gap-12">
            {/* Left Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/3 relative"
            >
              <div className="relative z-20">
                <div className="absolute -left-8 -top-4 w-16 h-1 bg-red-600"></div>
                <h3 className="text-3xl font-bold leading-tight">
                  <span className="text-gray-900">WHAT MAKES</span><br />
                  <span className="text-red-600">US</span><br />
                  <span className="text-gray-900">COMPETENT?</span>
                </h3>
              </div>

            </motion.div>

            {/* Right Cards */}
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Challenging projects",
                  subtitle: "Successfully delivered",
                },
                {
                  title: "Top tier customers",
                  subtitle: "Satisfied tooling solutions",
                },
                {
                  title: "Well resourced",
                  subtitle: "People and infrastructure",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-red-600 p-6 text-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                >
                  <h3 className="text-xl font-semibold mb-1">
                    {item.title}
                  </h3>
                  <p className="text-red-100 text-sm">
                    {item.subtitle}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Quote Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto mt-16 border border-gray-300 p-8 text-center relative bg-white/90 backdrop-blur-md"
          >
            <div className="absolute inset-0 border-4 border-red-600/20 m-2 pointer-events-none "></div>
            <p className="text-gray-800 text-lg">
              By embracing modern technology and advanced machinery, we ensure precise, dependable tools delivered right the first time.
            </p>
            <p className="text-gray-900 font-semibold mt-2 text-red-600">
              "First-time-right solutions with assured dimensional accuracy."
            </p>
          </motion.div>

          {/* Side Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black/80 to-transparent z-20"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black/80 to-transparent z-20"></div>

        </div>
      </section>


      {/* Machinery Showcase Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Our State-of-the-Art <span className="text-red-600">Machinery</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Equipped with advanced technology and Precise engineering tools to deliver exceptional quality and performance.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: item * 0.1 }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 bg-white"
              >
                <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                  <img
                    src={`/images/facility${item}.jpg`}
                    alt={`Machinery ${item}`}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {[
                      'CNC Milling Machine',
                      'Precise Lathe',
                      'Grinding Equipment',
                      'EDM Machine',
                      'CMM Machine',
                      'Laser Cutting Machine'
                    ][item - 1]}
                  </h3>
                  <p className="text-gray-600">
                    {[
                      'High-Precise 5-axis CNC milling with advanced automation',
                      'Computer-controlled lathe for complex turning operations',
                      'Surface and cylindrical grinding for perfect finishes',
                      'Electrical discharge machining for intricate shapes',
                      'Coordinate measuring machine for quality assurance',
                      'Laser cutting for precise and clean cuts'
                    ][item - 1]}
                  </p>
                </div>
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <button className="text-white font-medium flex items-center group-hover:translate-y-0 translate-y-2 transition-transform duration-300">
                    View Details <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div> */}
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">

          </div>
        </div>
      </section>



<section className="py-10 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Heading */}
    <div className="mb-10">
      <h2 className="text-3xl font-bold text-gray-900">
        WHY CHOOSE <span className="text-red-600">US</span>
      </h2>
      <div className="mt-3 w-16 h-1 bg-gray-300">
        <div className="w-8 h-1 bg-red-600"></div>
      </div>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

      {[
        { title: "2 Decades of Experience", icon: <BuildOutlined /> },
        { title: "ISO Certified Processes", icon: <SafetyCertificateOutlined /> },
        { title: "Quality Assurance", icon: <VerifiedOutlined /> },
        { title: "Customer Satisfaction", icon: <SmileOutlined /> },
        { title: "On Time Delivery", icon: <ClockCircleOutlined /> },
        { title: "Skillful Team", icon: <TeamOutlined /> },
      ].map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          className="group flex items-center gap-4 border border-gray-200 bg-gray-50 px-6 py-5 transition-all duration-300 hover:border-red-600"
        >
          {/* Icon */}
          <div className="w-12 h-12 flex items-center justify-center bg-gray-200 text-gray-600 text-xl group-hover:bg-red-50 group-hover:text-red-600 transition-all">
            {item.icon}
          </div>

          {/* Text */}
          <p className="text-gray-800 font-medium group-hover:text-red-600 transition-colors">
            {item.title}
          </p>
        </motion.div>
      ))}
    </div>

  </div>
</section>



    </div>
  );
};

export default HomePage;
