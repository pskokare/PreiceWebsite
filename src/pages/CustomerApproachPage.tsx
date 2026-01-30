import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Users, BarChart, Layout, Settings, CheckCircle, Zap, ArrowLeft } from 'lucide-react';


interface PageContent {
  title: string;
  description: string;
  details: string[];
  image: string;
}

const CustomerApproachPage = () => {





  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [images] = useState<string[]>([]); // Add your images array here



  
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



  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };



  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh] max-h-[600px] overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0 transform transition-all duration-1000 hover:scale-105"
          style={{
            backgroundImage: 'url(/images/foundrytooling.jpg)',
            filter: 'brightness(0.7)'
          }}
        >
          {/* Dark overlay with subtle pattern */}
          <div className="absolute inset-0 bg-black/60 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.8)_100%)]"></div>

          {/* Side shadows with depth */}
          <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
          <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black/90 via-black/50 to-transparent"></div>

          {/* Enhanced gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/70"></div>

          {/* Subtle vignette effect */}
          <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.8)]"></div>

          {/* Subtle light reflection effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20"></div>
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
                <li className="text-white font-medium">Foundry Tooling</li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
          <div
            className="mb-8 transform transition-all duration-700 hover:scale-105"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <h4 className="text-4xl md:text-5xl lg:text-4xl font-bold text-white mb-6 drop-shadow-xl">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                FOUNDRY TOOLINGS
              </span>
            </h4>
            <p className="text-xl text-gray-200 max-w-3xl leading-relaxed tracking-wide">
              <span className="bg-black/30 px-4 py-2 rounded-lg inline-block backdrop-blur-sm">
                Our commitment to excellence in every interaction
              </span>
            </p>
          </div>

        </div>

        {/* Sharp Pointed Bottom Shape */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 80"
            className="w-full h-16 md:h-20 text-white"
            preserveAspectRatio="none"
          >
            <path
              d="M0,80 L0,20 C300,60 500,0 720,20 C900,40 1100,0 1440,40 L1440,80 Z"
              fill="white"
            />
          </svg>
        </div>
      </div>

      {/* Foundry Tooling Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 relative pb-4">
            Foundry Tooling
            <span className="absolute bottom-0 left-0 w-24 h-1 bg-red-300"></span>
          </h2>

          <div className="mt-8 space-y-6 text-gray-700 leading-relaxed">
            <p className="pl-4 border-l-4 border-gray-200">
              Precise specializes in delivering reliable and efficient foundry tooling solutions, covering both conventional designs and advanced tooling configurations. Known for consistency and timely execution, we support a wide range of tooling requirements across the foundry industry.
            </p>

            <p className="pl-4 border-l-4 border-gray-200">
              We have partnered with a diverse customer base and successfully handled challenging projects across industries such as automotive, agriculture, aviation, and industrial manufacturing.
            </p>

         
            <div className="mt-8 flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/2 flex items-center justify-center">
                <img
                  src="/images/corosol3.png"
                  alt="Core center core box with hydraulic arrangement"
                  className="max-w-md w-full h-auto"
                  style={{ maxHeight: '300px' }}
                />
              </div>
              <div className="w-full md:w-1/2 text-sm text-gray-600 mt-12 md:mt-16">
                <p className="text-lg text-red-600 font-medium mb-6">Core center core box with hydraulic arrangement</p>
                <p className="leading-relaxed">
                  Core Center Core Box with Hydraulic Arrangement is used in foundries to manufacture accurate and consistent sand cores required for metal casting. The machine applies hydraulic clamping to securely hold the core box while resin-coated sand is blown and cured inside. This ensures precise core dimensions, strong core formation, and reliable repeatability, making it ideal for automotive and industrial casting applications.
                </p>
              </div>
            </div>


            <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="w-full md:w-1/2">
                <p className="text-lg text-red-600 font-medium mb-4">Cold Core Box</p>
                <p className="text-gray-600 leading-relaxed">
                  This equipment is used in foundry operations to accurately form and support sand moulds or cores, ensuring precise shape, dimensional consistency, and reliable quality in metal casting production.
                </p>
              </div>
              <div className="w-full md:w-1/2 flex items-center justify-end">
                <img
                  src="/images/coldcorebox.png"
                  alt="Cold core box"
                  className="max-w-md w-full h-auto"
                  style={{ maxHeight: '300px' }}
                />
              </div>
            </div>


            <div className="mt-20 flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-2/3">
                <img
                  src="/images/patternmaking.png"
                  alt="Pattern Making"
                  className="w-full max-w-2xl h-auto"
                  style={{ maxHeight: '400px' }}
                />
              </div>
              <div className="w-full md:w-1/2 text-sm text-gray-600 flex flex-col justify-center">  {/* Added flex and justify-center */}
                <p className="text-lg text-red-600 font-medium mb-4">Pattern making</p>
                <p className="leading-relaxed">
                  State-of-the-art manufacturing technology has helped us achieve the perfect pattern making setup and we have been able to consistently produce critical patterns which have stood the test of production in all kinds of industries.
                </p>
                <p className="font-medium mt-4">• Metallic • Wooden • PU</p>
              </div>
            </div>

            {/* Core Boxes Section */}
            <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="w-full md:w-1/2">
                <h3 className="text-lg text-red-600 font-medium mb-4">Core Boxes</h3>
                <p className="text-gray-600 leading-relaxed">
                  Core boxes are a critical element of the moulding process. At Precise, our core box solutions are designed with a strong focus on accuracy, production efficiency, and long-term durability, ensuring dependable performance in demanding foundry environments.
                </p>
              </div>
              <div className="w-full md:w-1/2 flex justify-end gap-4">
                <img
                  src="/images/coreboxes.png"
                  alt="Core Boxes"
                  className="w-full max-w-md h-72 object-contain"
                />
                <img
                  src="/images/coreboxes1.png"
                  alt="Core Boxes"
                  className="w-full max-w-md h-72 object-contain"
                />
              </div>
            </div>

            
      {/* Spacing Gap */}
      <div className="h-12 bg-white"></div>


            {/* Image Gallery Section */}
            <div className="mt-16 p-8 md:p-12 lg:p-16">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {[4, 5, 6, 7, 8].map((num) => (
                  <div key={num} className="flex flex-col items-center border-2 border-gray-300 rounded-lg p-2 hover:shadow-md transition-shadow duration-300">
                    <img
                      src={`/images/module${num}.jpeg`}
                      alt="Shell Mould Casting"
                      className="w-full h-40 object-cover rounded"
                    />
                  </div>
                ))}
              </div>
              <h3 className="text-lg text-red-600 font-medium text-center mt-6">
                Shell Mould Casting
              </h3>
              <p className="text-gray-600 text-center mt-4 max-w-3xl mx-auto leading-relaxed">
                Shell mould casting is a Precisecasting process that uses resin-coated sand to create strong, smooth moulds, enabling accurate dimensions, excellent surface finish, and consistent quality in metal cast components.
              </p>
            </div>





      {/* Workflow Section */}
      <section className="py-12 ">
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

          {/* Workflow Steps - Single Row Layout */}
          <div className="w-full overflow-x-auto py-4">
            <div className="flex justify-between items-start min-w-max w-full px-4">
              {workflowSteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center px-2 flex-shrink-0 w-1/6">
                  {/* Icon with number */}
                  <div className="relative w-20 h-20 mb-3">
                    {/* Outer circle */}
                    <div className="absolute inset-0 bg-gray-100 rounded-full"></div>
                    {/* Inner circle with icon */}
                    <div className="absolute inset-3 bg-white rounded-full flex items-center justify-center">
                      <div className="text-gray-900">
                        {step.icon}
                      </div>
                    </div>
                    {/* Number circle */}
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-medium">
                      {step.number}
                    </div>
                  </div>
                  
                  {/* Title */}
                  <div className="w-full text-center">
                    <p className="text-gray-900 text-sm font-normal leading-tight">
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




          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerApproachPage;
