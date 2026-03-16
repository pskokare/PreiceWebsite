import { motion } from 'framer-motion'
import { TrophyOutlined, AimOutlined, TeamOutlined, GlobalOutlined, ClockCircleOutlined, CheckCircleOutlined, ToolOutlined, CodeOutlined, DashboardOutlined, SafetyCertificateOutlined, ThunderboltOutlined, HeartOutlined } from '@ant-design/icons';
import { FcApproval } from "react-icons/fc";
import {
  MdEngineering,
  MdFactory,
  MdVerified,
  MdHealthAndSafety,
  MdBuild,
  MdSupportAgent,
} from "react-icons/md";


const AboutPage = () => {
  const stats = [
    { icon: <TrophyOutlined style={{ fontSize: '32px' }} />, number: '12+', label: 'Years of Excellence' },
    { icon: <TeamOutlined style={{ fontSize: '32px' }} />, number: '200+', label: 'Satisfied Clients' },
    { icon: <ToolOutlined style={{ fontSize: '32px' }} />, number: '5000+', label: 'Tools Delivered' },
    { icon: <CheckCircleOutlined style={{ fontSize: '32px' }} />, number: '99.8%', label: 'Quality Accuracy' }
  ]

  const capabilities = [
    {
      icon: <CodeOutlined style={{ fontSize: '24px' }} />,
      title: 'CAD/CAM Technology',
      description: 'Advanced CAD/CAM systems for precise design and manufacturing'
    },
    {
      icon: <ToolOutlined style={{ fontSize: '24px' }} />,
      title: 'Tool Manufacturing',
      description: 'Foundry Patterns, GDC/PDC dies, Press Tools, Plastic Moulds & Jigs-Fixtures'
    },
    {
      icon: <DashboardOutlined style={{ fontSize: '24px' }} />,
      title: 'Simulation',
      description: 'Yield improvement through in-house simulation technology'
    },
    {
      icon: <SafetyCertificateOutlined style={{ fontSize: '24px' }} />,
      title: 'Quality Assurance',
      description: 'Dimensional accuracy and high-quality finish guaranteed'
    }
  ]

  const benefits = [
    { icon: <FcApproval style={{ fontSize: '24px' }} />, text: 'Lowest Tool Manufacturing Cost' },
    { icon: <FcApproval style={{ fontSize: '24px' }} />, text: 'High Quality Finish' },
    { icon: <FcApproval style={{ fontSize: '24px' }} />, text: 'Dimensional Accuracy' },
    { icon: <FcApproval style={{ fontSize: '24px' }} />, text: 'Yield Improvement through Simulation' },
    { icon: <FcApproval style={{ fontSize: '24px' }} />, text: 'Long Functional Tool Life' },
    { icon: <FcApproval style={{ fontSize: '24px' }} />, text: 'Genuine & Nominal Pricing' }
  ]

  return (
    <>
      <GlobalStyles />
      <div className="pt-0 min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Background Image */}
        <section className="pt-24 pb-12 md:pt-20 md:pb-16 px-4 relative min-h-[40vh] md:h-[45vh] lg:h-[55vh] flex items-start overflow-hidden -mt-16">
          {/* Background Image */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 shadow-[inset_0_0_150px_80px_rgba(0,0,0,0.8)] z-10"></div>
            <div className="absolute inset-0 shadow-[inset_150px_0_150px_-80px_rgba(0,0,0,0.9)] z-10"></div>
            <div className="absolute inset-0 shadow-[inset_-150px_0_150px_-80px_rgba(0,0,0,0.9)] z-10"></div>
            <img
              src="/images/aboutusback1.jpg"
              alt="About Page Background"
              className="w-full h-full object-cover"
            />
            {/* Dark Overlay for text readability */}
            <div className="absolute inset-0 bg-black/80"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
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
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-300 leading-tight drop-shadow-2xl text-5xl font-light font-bold text-white"
              >
                ABOUT PRECISE
              </motion.h1>



              {/* Call to Action */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-8"
              >

              </motion.div>
            </motion.div>
          </div>
        </section>
        {/* Company Overview */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">

              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, x: -60, rotateY: 15 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <motion.div 
                  className="mb-2"
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-widest">
                    About Our Company
                  </div>
                  <motion.div 
                    className="flex flex-col items-start mt-1"
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <div className="h-0.5 w-12 bg-red-400 mb-0.5"></div>
                    <div className="h-0.5 w-16 bg-red-400"></div>
                  </motion.div>
                </motion.div>

                <motion.h3 
                  className="text-4xl md:text-5xl font-bold mb-8 text-gray-900"
                  initial={{ opacity: 0, y: 30, rotateX: 10 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <span className="italic text-gray-600">Excellence in</span>{" "}
                  <motion.span 
                    className="text-gray-700"
                    initial={{ scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                  >
                    Precise Tooling
                  </motion.span>
                </motion.h3>

                <div className="space-y-6">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    <strong>Precise Tools</strong> is engaged in the design, manufacturing, and supply of high-quality tooling solutions using advanced CAD/CAM technology.
                  </p>

                  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="font-semibold text-gray-900 mb-3 text-lg">
                      Our Manufacturing Facility
                    </h3>

                    <p className="text-gray-600 mb-4">
                      Equipped with modern machinery to manufacture complex and precise-engineered tooling such as:
                    </p>

                    <ul className="space-y-2">
                      {[
                        "Foundry Patterns",
                        "GDC / PDC Dies",
                        "Press Tools",
                        "Plastic Moulds",
                        "Jigs & Fixtures Equipment",
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircleOutlined style={{ fontSize: '16px', color: '#374151' }} />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* RIGHT CONTENT – KEY ADVANTAGES */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative p-px rounded-2xl bg-gradient-to-r from-transparent via-red-500 to-transparent"
                style={{
                  backgroundSize: '200% 200%',
                  backgroundPosition: '100% 0%',
                  animation: 'borderAnimation 3s ease-in-out forwards'
                }}
              >
                <div
                  className="relative p-8 rounded-2xl overflow-hidden h-full"
                  style={{
                    backgroundImage: 'url(/images/metalcasting.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-600/80 to-gray-900/70"></div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="p-2 bg-amber-500/20 rounded-lg">
                        <AimOutlined style={{ fontSize: '24px', color: '#f59e0b' }} />
                      </div>
                      <h5 className="text-2xl md:text-3xl font-bold text-white">Key Advantages</h5>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      {benefits.map((benefit, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="flex items-start space-x-3"
                        >
                          <span className="flex-shrink-0 mt-1">
                            {benefit.icon}
                          </span>
                          <span className="font-medium text-gray-100 leading-tight">{benefit.text.replace(' - ', '')}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10">
                      <p className="text-sm text-gray-300 flex items-center gap-2">
                        <HeartOutlined style={{ fontSize: '20px', color: '#f59e0b' }} />
                        <span className="font-medium">Client satisfaction is our prime concern</span> through reliable quality and timely delivery.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>
        <section
          className="relative w-full min-h-[65vh] flex items-center bg-fixed bg-center bg-cover"
          style={{
            backgroundImage: "url('/images/manufacturebackground.jpg')",
          }}
        >
          {/* Light Black Overlay */}
          <div className="absolute inset-0 bg-black/55"></div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center">
            {/* Heading */}
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-3xl font-semibold text-black mb-12"
            >
              Manufacturing <span className="text-black">Capabilities</span>
            </motion.h2>

            {/* Cards */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <motion.div 
                className="bg-black/80 border border-gray-500 p-8 rounded-2xl shadow-xl text-white cursor-pointer"
                initial={{ opacity: 0, y: 50, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  rotateX: 5,
                  transition: { duration: 0.3 }
                }}
              >
                <motion.h3 
                  className="text-xl font-semibold mb-2 text-red-500"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  Quality
                </motion.h3>
                <motion.p 
                  className="text-gray-100 text-lg"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  For Enduring Products
                </motion.p>
              </motion.div>

              <motion.div 
                className="bg-black/80 border border-gray-500 p-8 rounded-2xl shadow-xl text-white cursor-pointer"
                initial={{ opacity: 0, y: 50, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  rotateX: 5,
                  transition: { duration: 0.3 }
                }}
              >
                <motion.h3 
                  className="text-xl font-semibold mb-2 text-red-500"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  Innovation
                </motion.h3>
                <motion.p 
                  className="text-gray-100 text-lg"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  For Efficient Results
                </motion.p>
              </motion.div>

              <motion.div 
                className="bg-black/80 border border-gray-500 p-8 rounded-2xl shadow-xl text-white cursor-pointer"
                initial={{ opacity: 0, y: 50, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  rotateX: 5,
                  transition: { duration: 0.3 }
                }}
              >
                <motion.h3 
                  className="text-xl font-semibold mb-2 text-red-500"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  Growth
                </motion.h3>
                <motion.p 
                  className="text-gray-100 text-lg"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  For Building Credibility
                </motion.p>
              </motion.div>
            </div>

            {/* Description Text */}
            <motion.p 
              className="max-w-4xl mx-auto text-lg font-medium text-gray-100 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Precise Tools delivers comprehensive manufacturing solutions backed by
              decades of experience, cutting-edge technology, and an unwavering
              commitment to quality and customer satisfaction.
            </motion.p>
          </div>
        </section>
        <section className="w-full py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">

            {/* LEFT: IMAGE — 100% ORIGINAL QUALITY */}
            <div className="w-full">
              <img
                src="/images/metalcasting.png"
                alt="Metal Casting Machinery"
                className="w-full h-auto"
                loading="eager"
                draggable={false}
              />
            </div>

            {/* RIGHT: CONTENT */}
            <div>
              <div className="w-20 h-[3px] bg-red-600 mb-1"></div>
              <div className="w-12 h-[3px] bg-red-400"></div>



              <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
                Engineering Excellence Backed by Experience
              </h3>

              <div className="space-y-5 text-gray-700 leading-relaxed">
                <p>
                  <strong>Precise Tools</strong> is a trusted manufacturer of high-precise
                  engineering solutions, specializing in foundry patterns, foundry tooling,
                  dies, fixtures, and customized manufacturing equipment. We support
                  industries across India and international markets with reliable and
                  consistent manufacturing capabilities.
                </p>

                <p>
                  With more than two decades of experience, Precise Tools has delivered
                  technically critical tooling solutions for automobile, defence, heavy
                  engineering, farm equipment, and allied manufacturing sectors.
                </p>

                <p>
                  Our strength lies in advanced in-house design expertise and a modern
                  pattern shop, enabling complete support throughout the design and
                  manufacturing cycle. The equipment we produce ensures superior casting
                  quality, dimensional accuracy, and surface finish.
                </p>

                <p>
                  Driven by strong engineering principles and a customer-centric approach,
                  we provide cost-effective solutions that achieve accuracy in the first
                  attempt, reducing development time and trial costs.
                </p>
              </div>
            </div>

          </div>
        </section>


        <section
          className="relative w-full min-h-[20vh] flex items-center bg-fixed bg-center bg-cover"
          style={{ backgroundImage: "url('/images/iconbackground.jpg')" }}
        >

          {/* Left & Right Shadows */}
          <div className="absolute inset-0 flex">
            <div className="w-1/4 bg-gradient-to-r from-[#3b2a1a]/80 to-transparent"></div>
            <div className="flex-1"></div>
            <div className="w-1/4 bg-gradient-to-l from-[#3b2a1a]/80 to-transparent"></div>
          </div>
          <div className="absolute inset-0 bg-black/20"></div>

          {/* Brownish side shadows */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#3b2a1a]/70 via-black/40 to-[#3b2a1a]/70"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 text-white">
            {/* ICON ROW */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }} // triggers when 30% of section is visible
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.15 }, // stagger one by one
                },
              }}
              className="grid grid-cols-3 md:grid-cols-6 gap-10 text-center mb-10"
            >
              {[
                { icon: MdEngineering, label: "PreciseTooling" },
                { icon: MdFactory, label: "Facility Mgmt" },
                { icon: MdVerified, label: "Quality Control" },
                { icon: MdHealthAndSafety, label: "Hygiene & Safety" },
                { icon: MdBuild, label: "Custom Solutions" },
                { icon: MdSupportAgent, label: "Customer Support" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { y: -50, opacity: 0 }, // start above
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.6, ease: "easeOut" },
                    },
                  }}
                >
                  <item.icon className="mx-auto text-4xl mb-2 text-white" />
                  <p className="text-xs md:text-sm font-medium">{item.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>



      </div>
    </>
  );
};
// GlobalStyles component
type GlobalStylesProps = {};

const GlobalStyles: React.FC<GlobalStylesProps> = () => {
  const globalStyles = `
    @keyframes borderAnimation {
      0% { background-position: 100% 0%; }
      25% { background-position: 0% 0%; }
      50% { background-position: 0% 100%; }
      75% { background-position: 100% 100%; }
      100% { background-position: 100% 0%; }
    }
  `;
  return <style>{globalStyles}</style>;
};


// Main AboutPage component wrapper
const AboutPageWithSections = () => {
  return <AboutPage />;
};

export default AboutPageWithSections;