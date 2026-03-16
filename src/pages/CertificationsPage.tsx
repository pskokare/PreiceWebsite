import { motion } from 'framer-motion';

import { FaStar, FaAward, FaShieldAlt, FaUsers, FaClock, FaTools } from 'react-icons/fa';



const CertificationsPage = () => {

  const certificates = [

    { id: 1, name: 'ISO 9001:2015', image: '/images/certificate1.png' },

    { id: 2, name: 'GST', image: '/images/certificate2.jpg' },

    { id: 3, name: 'IEC Certificate', image: '/images/certificate3.png' },

    { id: 4, name: 'MPCB Certificate', image: '/images/certificate4.png' }

  ];



  return (

    <div className="min-h-screen">

      {/* Hero Section with Background */}

      <div

        className="relative h-64 md:h-80 w-full bg-cover bg-center bg-no-repeat"

        style={{

          backgroundImage: 'url(/images/certificationbackground.jpg)',

          position: 'relative',

          overflow: 'hidden'

        }}

      >

        {/* Left Shadow Overlay */}

        <div

          className="absolute left-0 top-0 h-full w-20 md:w-40 z-10"

          style={{

            background: 'linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)'

          }}

        ></div>



        {/* Right Shadow Overlay */}

        <div

          className="absolute right-0 top-0 h-full w-20 md:w-40 z-10"

          style={{

            background: 'linear-gradient(270deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)'

          }}

        ></div>



        {/* Main Overlay */}

        <div

          className="absolute inset-0 z-20"

          style={{

            background: 'linear-gradient(0deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.8) 100%)'

          }}

        ></div>



        {/* Content */}

        <div className="relative z-30 h-full flex items-center justify-center">

          <motion.div

            initial={{ opacity: 0, y: 20 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.6 }}

            className="text-center text-white"

          >

            <h1 className="text-5xl font-light font-bold text-white mb-4">

              <span className="text-white-400">CERTIFICATIONS</span>

            </h1>

          </motion.div>

        </div>

      </div>



{/* Company Introduction */}

<div className="w-full bg-white px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 pt-8 sm:pt-12 md:pt-16">

  <div className="w-full text-gray-700 leading-relaxed">

    <p className="mb-6 text-lg">

      Over the years, Precise has partnered closely with manufacturers and industry leaders to refine tooling solutions and streamline production processes. We strongly believe that customer insights drive improvement, and every project helps us evolve our methods to better match real-world requirements. This customer-first approach has strengthened trust and delivered consistent value through our products and services.

    </p>

    <p className="mb-6 text-lg">

      Our commitment to performance and dependability has been recognised through long-standing partnerships and repeat collaborations. These relationships motivate us to continuously upgrade our technologies, improve efficiency, and introduce innovative solutions that meet changing industry demands.

    </p>

    <p className="mb-6 text-lg">

      Built on a foundation of accuracy, consistency, and responsive service, Precise has developed lasting associations with clients across India and international markets. Working on diverse and complex projects has enabled us to deliver end-to-end solutions, from precise-engineered equipment to complete turnkey implementations.

    </p>

    <p className="mb-6 text-lg">

      From the very beginning, Precise has followed structured quality systems and professional management practices to maintain high operational standards. Workplace safety remains a core value of our culture, and we actively promote safe practices by working with experts and training our teams to uphold a secure and responsible working environment.

    </p>

  </div>

</div>





      {/* Certificates Section */}

      <div className="py-16 px-4">

        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">

            {certificates.map((cert, index) => (

              <motion.div

                key={cert.id}

                initial={{ opacity: 0, y: 20 }}

                animate={{ opacity: 1, y: 0 }}

                transition={{ delay: index * 0.1, duration: 0.5 }}

                className="bg-transparent rounded-lg overflow-hidden"

              >

                <div className="h-80 md:h-96 bg-white/5 backdrop-blur-sm rounded-xl p-2 shadow-2xl relative group border-2 border-gray-300/30 rounded-2xl overflow-hidden">

                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-gray-500 to-gray-700 text-white text-center py-2 font-medium text-sm md:text-base z-10 shadow-inner" style={{ backgroundImage: 'linear-gradient(145deg, #6b7280 0%, #4b5563 50%, #6b7280 100%)' }}>

                    {cert.name}

                  </div>

                  <div className="relative w-full h-full pt-10">

                    <img

                      src={cert.image}

                      alt={`Certificate ${cert.id}`}

                      className="w-full h-full object-contain drop-shadow-lg rounded-lg"

                      style={{

                        filter: 'drop-shadow(0 10px 8px rgba(0, 0, 0, 0.5))',

                        backgroundColor: 'transparent'

                      }}

                      onError={(e) => {

                        const target = e.target as HTMLImageElement;

                        target.src = '/images/certificate-placeholder.jpg';

                      }}

                    />

                    {/* View Icon Overlay */}

                    <a

                      href={cert.image}

                      target="_blank"

                      rel="noopener noreferrer"

                      className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 opacity-0 group-hover:opacity-100"

                    >

                      <div className="bg-white/90 p-2 rounded-full shadow-lg transform transition-all duration-300 group-hover:scale-110">

                        <svg

                          xmlns="http://www.w3.org/2000/svg"

                          className="h-5 w-5 text-gray-600"

                          fill="none"

                          viewBox="0 0 24 24"

                          stroke="currentColor"

                          style={{ filter: 'drop-shadow(0 0 1px rgba(0,0,0,0.3))' }}

                        >

                          <path

                            strokeLinecap="round"

                            strokeLinejoin="round"

                            strokeWidth={2}

                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"

                          />

                          <path

                            strokeLinecap="round"

                            strokeLinejoin="round"

                            strokeWidth={2}

                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"

                          />

                        </svg>

                      </div>

                    </a>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>



          {/* Features Section */}

          <div className="mt-16 px-4">

            <div className="max-w-7xl mx-auto">

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                {/* Item 1 */}

                <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex items-center space-x-3">

                  <div className="w-10 h-10 bg-blue-50 rounded-full flex-shrink-0 flex items-center justify-center">

                    <FaStar className="w-5 h-5 text-blue-500" />

                  </div>

                  <h3 className="text-sm font-medium text-gray-800">

                    2 Decades of Experience

                  </h3>

                </div>



                {/* Item 2 */}

                <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex items-center space-x-3">

                  <div className="w-10 h-10 bg-blue-50 rounded-full flex-shrink-0 flex items-center justify-center">

                    <FaAward className="w-5 h-5 text-blue-500" />

                  </div>

                  <h3 className="text-sm font-medium text-gray-800">

                    ISO 9001:2015 Certified

                  </h3>

                </div>



                {/* Item 3 */}

                <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex items-center space-x-3">

                  <div className="w-10 h-10 bg-blue-50 rounded-full flex-shrink-0 flex items-center justify-center">

                    <FaShieldAlt className="w-5 h-5 text-blue-500" />

                  </div>

                  <h3 className="text-sm font-medium text-gray-800">

                    Quality Assurance

                  </h3>

                </div>



                {/* Item 4 */}

                <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex items-center space-x-3">

                  <div className="w-10 h-10 bg-blue-50 rounded-full flex-shrink-0 flex items-center justify-center">

                    <FaUsers className="w-5 h-5 text-blue-500" />

                  </div>

                  <h3 className="text-sm font-medium text-gray-800">

                    Customer Satisfaction

                  </h3>

                </div>



                {/* Item 5 */}

                <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex items-center space-x-3">

                  <div className="w-10 h-10 bg-blue-50 rounded-full flex-shrink-0 flex items-center justify-center">

                    <FaClock className="w-5 h-5 text-blue-500" />

                  </div>

                  <h3 className="text-sm font-medium text-gray-800">

                    On Time Delivery

                  </h3>

                </div>



                {/* Item 6 */}

                <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex items-center space-x-3">

                  <div className="w-10 h-10 bg-blue-50 rounded-full flex-shrink-0 flex items-center justify-center">

                    <FaTools className="w-5 h-5 text-blue-500" />

                  </div>

                  <h3 className="text-sm font-medium text-gray-800">

                    Skillful Team

                  </h3>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};



export default CertificationsPage;