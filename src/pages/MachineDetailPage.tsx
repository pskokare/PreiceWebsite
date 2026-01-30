// import React, { useState } from 'react';
// import { useLocation, Link } from 'react-router-dom';
// import { ArrowLeft, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';

// type PageContent = {
//   title: string;
//   description: string;
//   details: string[];
//   image: string;
// };

// const MachineDetailPage = () => {
//   const location = useLocation();
//   const { title, description, details, image } = (location.state || {}) as PageContent;

//   if (!location.state) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center p-8 max-w-2xl">
//           <h1 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h1>
//           <p className="text-gray-600 mb-6">The page you're looking for doesn't exist or has been moved.</p>
//           <Link
//             to="/"
//             className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors"
//           >
//             <ArrowLeft className="mr-2 w-4 h-4" />
//             Back to Home
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const images = [
//     '/images/DIESMAKING.jpg',
//     '/images/corosol2.2.jpg',
//     '/images/corosol2.3.png'
//   ];

//   const nextImage = () => {
//     setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
//   };

//   const prevImage = () => {
//     setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero Section */}
//       <div className="relative h-[60vh] w-full overflow-hidden">
//         {/* Background Image with Gradient Overlay */}
//         <div
//           className="absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-500"
//           style={{
//             backgroundImage: `url(${images[currentImageIndex]})`,
//             filter: 'brightness(0.7)'
//           }}
//         >
//           <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>
//         </div>

//         {/* Breadcrumb Navigation - Left Side */}
//         <div className="absolute top-8 left-0 w-full z-10">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <nav className="flex justify-start" aria-label="Breadcrumb">
//               <ol className="flex items-center space-x-2 text-sm text-white/80">
//                 <li>
//                   <Link to="/" className="hover:text-white transition-colors">Home</Link>
//                 </li>
//                 <li className="text-white/50">/</li>
//                 <li>
//                   <Link to="/services" className="hover:text-white transition-colors">Services</Link>
//                 </li>
//                 <li className="text-white/50">/</li>
//                 <li className="text-white" aria-current="page">
//                   Dies Making
//                 </li>
//               </ol>
//             </nav>
//           </div>
//         </div>

//         {/* Main Content - Centered */}
//         <div className="relative z-10 h-full flex items-center justify-center">
//           <div className="text-center px-4 sm:px-6 lg:px-8">
//             <h1 className="text-7xl md:text-7xl lg:text-4xl font-bold text-white leading-tight">
//               DIES MAKING
//             </h1>
//           </div>
//         </div>

//         {/* Pointed Cut at Bottom */}
//         <div className="absolute bottom-0 left-0 w-full h-20">
//           <svg
//             viewBox="0 0 1440 100"
//             preserveAspectRatio="none"
//             className="w-full h-full"
//           >
//             <path
//               d="M0,100 L0,0 C360,0 720,0 1440,100 L0,100 Z"
//               className="fill-white"
//             ></path>
//           </svg>
//         </div>
//       </div>

//       {/* Main Content */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
//         <div className="grid md:grid-cols-2 gap-8 items-start">
//           <div className="space-y-8">
//             <div className="relative -ml-7 -mt-3">
//               <img
//                 src="/images/corosol1.png"
//                 alt="Core Center Core Box with Hydraulic Arrangement"
//                 className="w-6/6 h-auto rounded-lg"
//               />
//             </div>
//             <div className="text-gray-900 pl-4 pr-8">
//               <h3 className="text-xl font-semibold mb-3">Gravity Die Casting (GDC)</h3>
//               <p className="text-gray-700">
//                 Applications of these dies have found place in a lot of sectors. GDC dies in defence and automobile sector demand high functionality and superior reliability. Alpha has stood the test of time in these equipments and we are ready to take on new challenges in these fields using new materials and designs.
//               </p>
//               <div className="pt-16 mt-10">
//                 <img
//                   src="/images/hero1.png"
//                   alt="Gravity die casting for oil sump"
//                   className="w-4/5 h-auto rounded-lg mx-auto"
//                 />
//                 <div className="w-full">
//                   <p className="text-center text-gray-600 mt-4">Gravity die casting for oil sump</p>
//                   <hr className="w-full h-0.5 bg-black my-4" />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="text-gray-900 mt-24 space-y-6">
//             <p>
//               Core Center Core Box with Hydraulic Arrangement is designed to deliver accurate and consistent core production for shell molding applications. Built with a robust hydraulic clamping system, it ensures precise alignment, uniform pressure, and reliable performance. Our solutions cater to a wide range of foundry requirements, from standard core boxes to customized systems for industrial and automotive applications.
//             </p>
//             <div className="pt-5">
//               <img
//                 src="/images/corosol1.1.png"
//                 alt="Core Box with Hydraulic Arrangement"
//                 className="w-full h-66 object-cover rounded-lg"
//               />
//               <p className="text-center text-gray-600 mt-2">Gravity die casting for oil sump (GDC)</p>
//               <div className="w-full h-0.5 bg-gradient-to-r from-red-600 via-red-400 to-black my-10"></div>
//               <div className="pl-4">
//                 <h3 className="text-xl font-semibold mb-3">High pressure die casting (HPDC)</h3>
//                 <p className="text-gray-700">
//                   Pressurised die casting applications are suited for equipment with detailed features and can be found across industrial applications. HPDC die casting dies manufactured by Alpha have performed beyond expectations at customer's end and fostered trust in our engineering.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* Workflow Section */}
//       <section className="py-12 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl font-bold text-gray-900 mb-4">WORKFLOW</h2>
//             <p className="text-gray-700 max-w-3xl mx-auto">
//               At Precise, we support you across all stages of development and manufacturing of dies and related equipment.
//               Explore our workflow and connect with us for assistance at any stage of the process.
//               We are committed to delivering complete and reliable solutions to meet your challenges.
//             </p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//             {/* Understanding Requirements */}
//             <div className="text-center p-3">
//               <div className="bg-gray-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-3">
//                 <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
//                 </svg>
//               </div>
//               <h3 className="font-medium text-gray-900 text-sm">Understanding Requirements</h3>
//             </div>

//             {/* Project Management */}
//             <div className="text-center p-3">
//               <div className="bg-gray-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-3">
//                 <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
//                 </svg>
//               </div>
//               <h3 className="font-medium text-gray-900 text-sm">Project Management</h3>
//             </div>

//             {/* Development & Designing */}
//             <div className="text-center p-3">
//               <div className="bg-gray-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-3">
//                 <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37 1 .608 2.296.07 2.572-1.065z"></path>
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                 </svg>
//               </div>
//               <h3 className="font-medium text-gray-900 text-sm">Development & Designing</h3>
//             </div>

//             {/* Planning & Manufacturing */}
//             <div className="text-center p-3">
//               <div className="bg-gray-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-3">
//                 <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
//                 </svg>
//               </div>
//               <h3 className="font-medium text-gray-900 text-sm">Planning & Manufacturing</h3>
//             </div>

//             {/* Sampling & Testing */}
//             <div className="text-center p-3">
//               <div className="bg-gray-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-3">
//                 <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
//                 </svg>
//               </div>
//               <h3 className="font-medium text-gray-900 text-sm">Sampling & Testing</h3>
//             </div>

//             {/* Process Development */}
//             <div className="text-center p-3">
//               <div className="bg-gray-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-3">
//                 <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
//                 </svg>
//               </div>
//               <h3 className="font-medium text-gray-900 text-sm">Process Development</h3>
//             </div>
//           </div>
//         </div>
//       </section>
//       {/* Back to Top Button */}
//       <div className="fixed bottom-8 right-8">
//         <button
//           onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//           className="p-3 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
//           aria-label="Back to top"
//         >
//           <ChevronUp className="w-6 h-6" />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default MachineDetailPage;


import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, ChevronUp, CheckCircle, FileText, Users, Layout, Settings, BarChart, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

type PageContent = {
  title: string;
  description: string;
  details: string[];
  image: string;
};

const MachineDetailPage = () => {
  const location = useLocation();
  const { title, description, details, image } = (location.state || {}) as PageContent;

  if (!location.state) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 max-w-2xl bg-white rounded-2xl shadow-lg">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Page Not Found</h1>
          <p className="text-gray-600 mb-6">The page you're looking for doesn't exist or has been moved.</p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors duration-200"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    '/images/DIESMAKING.jpg',
    '/images/corosol2.2.jpg',
    '/images/corosol2.3.png'
  ];

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  // Workflow steps data - Matching the screenshot layout
  const workflowSteps = [
    {
      title: "Understanding Requirements",
      icon: <Users className="w-8 h-8" />,
      number: "01"
    },
    {
      title: "Project Management",
      icon: <BarChart className="w-8 h-8" />,
      number: "02"
    },
    {
      title: "Development & Designing",
      icon: <Layout className="w-8 h-8" />,
      number: "03"
    },
    {
      title: "Planning & Manufacturing",
      icon: <Settings className="w-8 h-8" />,
      number: "04"
    },
    {
      title: "Sampling & Testing",
      icon: <CheckCircle className="w-8 h-8" />,
      number: "05"
    },
    {
      title: "Process Development",
      icon: <Zap className="w-8 h-8" />,
      number: "06"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-500"
          style={{
            backgroundImage: `url(${images[currentImageIndex]})`,
            filter: 'brightness(0.8)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
        </div>

        {/* Breadcrumb Navigation */}
        <div className="absolute top-8 left-0 w-full z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex justify-start" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-2 text-sm text-gray-300">
                <li>
                  <Link to="/" className="hover:text-white transition-colors duration-200">Home</Link>
                </li>
                <li className="text-gray-400">/</li>
                <li>
                  <Link to="/services" className="hover:text-white transition-colors duration-200">Services</Link>
                </li>
                <li className="text-gray-400">/</li>
                <li className="text-white font-medium" aria-current="page">
                  Dies Making
                </li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Carousel Navigation */}
        <div className="absolute top-1/2 left-4 right-4 transform -translate-y-1/2 z-10 flex justify-between">
          <button
            onClick={prevImage}
            className="p-3 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-all duration-300"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={nextImage}
            className="p-3 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-all duration-300"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Main Content - Centered */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4 sm:px-6 lg:px-8">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4"
            >
              DIES MAKING
            </motion.h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Engineering for Superior Die Casting Solutions
            </p>
          </div>
        </div>

        {/* Pointed Cut at Bottom - Adjusted to move main content up */}
        <div className="absolute bottom-0 left-0 w-full h-12">
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <path
              d="M0,100 L0,0 C360,0 720,0 1440,100 L0,100 Z"
              className="fill-white"
            ></path>
          </svg>
        </div>
      </div>

      {/* Main Section - Moved up */}
      <div className="w-full bg-white -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left Column */}
            <div className="space-y-8">
              <div className="relative">
                <img
                  src="/images/corosol1.png"
                  alt="Core Center Core Box with Hydraulic Arrangement"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              <div className="text-gray-900">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Gravity Die Casting (GDC)</h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Applications of these dies have found place in a lot of sectors. GDC dies in defence and automobile sector demand high functionality and superior reliability. Precise has stood the test of time in these equipments and we are ready to take on new challenges in these fields using new materials and designs.
                </p>
                <div className="mt-16 pt-12 border-t border-gray-200">
                  <img
                    src="/images/hero1.png"
                    alt="Gravity die casting for oil sump"
                    className="w-full h-auto rounded-lg"
                  />
                  <p className="text-center text-gray-600 mt-6 text-lg">Gravity die casting for oil sump</p>
                  <div className="w-24 h-1 bg-gray-300 mx-auto mt-4"></div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="text-gray-900 space-y-8">
              <div className="p-6 rounded-xl border border-gray-200">
                <p className="text-gray-700 leading-relaxed text-lg">
                  Core Center Core Box with Hydraulic Arrangement is designed to deliver accurate and consistent core production for shell molding applications. Built with a robust hydraulic clamping system, it ensures precise alignment, uniform pressure, and reliable performance.
                </p>
              </div>
              
              <div className="pt-8">
                <img
                  src="/images/corosol1.1.png"
                  alt="Core Box with Hydraulic Arrangement"
                  className="w-full h-72 object-cover rounded-lg"
                />
                <p className="text-center text-gray-600 mt-6 text-lg">Gravity die casting for oil sump (GDC)</p>
                
                <div className="relative my-16">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-6 bg-white text-gray-500 text-lg">
                      Precise Engineering
                    </span>
                  </div>
                </div>
                
                <div className="pl-0">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">High Pressure Die Casting (HPDC)</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Pressurised die casting applications are suited for equipment with detailed features and can be found across industrial applications. HPDC die casting dies manufactured by Precise have performed beyond expectations at customer's end and fostered trust in our engineering.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spacing Gap */}
      <div className="h-12 bg-white"></div>

      {/* Workflow Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h4 className="text-2xl md:text-4xl font-bold text-gray-900 mb-8">
              WORKFLOW
            </h4>
            <div className="max-w-3xl mx-auto">
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                At Precise, we can help you in all facets of development and manufacturing of dies and related equipment. 
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Take a look at our Workflow and contact us for assistance in any of the represented areas. 
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                We assure you of providing a complete solution to your challenges.
              </p>
            </div>
          </div>

          {/* Workflow Steps - Single Line Layout */}
          <div className="flex flex-col items-center">
            {/* Icons in one line */}
            <div className="flex flex-wrap justify-center gap-8 lg:gap-12 mb-8">
              {workflowSteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  {/* Icon with number */}
                  <div className="relative w-24 h-24 mb-4">
                    {/* Outer circle */}
                    <div className="absolute inset-0 bg-gray-100 rounded-full"></div>
                    {/* Inner circle with icon */}
                    <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
                      <div className="text-gray-900">
                        {step.icon}
                      </div>
                    </div>
                    {/* Number circle */}
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {step.number}
                    </div>
                  </div>
                  
                  {/* Title - Not bold */}
                  <div className="w-40 text-center">
                    <p className="text-gray-900 text-base font-normal">
                      {step.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spacing between workflow and CTA */}
          <div className="mt-16"></div>

          {/* CTA Section */}
          <div className="text-center pt-12 border-t border-gray-200">
            <div className="max-w-2xl mx-auto">
              <p className="text-gray-700 text-lg mb-8">
                Ready to discuss your project requirements? Get in touch with our team of experts.
              </p>
              <div className="flex flex-wrap gap-6 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-gray-900 text-white font-medium rounded-lg hover:bg-black focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 transition-all duration-200 text-lg"
                >
                  Contact Us
                  <ChevronRight className="ml-3 w-5 h-5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center px-8 py-4 bg-white text-gray-900 font-medium rounded-lg border-2 border-gray-900 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 transition-all duration-200 text-lg"
                >
                  View All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Spacing */}
      <div className="h-12 bg-gray-50"></div>

      {/* Back to Top Button */}
      <div className="fixed bottom-8 right-8 z-30">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-4 bg-gray-900 text-white rounded-full hover:bg-black focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 transition-all duration-300"
          aria-label="Back to top"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default MachineDetailPage;