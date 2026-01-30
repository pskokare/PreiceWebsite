import React from 'react';

const DiesMakingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Dies Making
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            precise-engineered dies for your manufacturing needs.
          </p>
        </div>
        
        <div className="mt-10">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Dies Making Services</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900">Custom Die Design</h3>
                  <p className="mt-2 text-gray-600">Tailored die solutions designed to meet your specific manufacturing requirements.</p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900">PreciseManufacturing</h3>
                  <p className="mt-2 text-gray-600">High-Precisedies manufactured with the latest technology and strict quality control.</p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900">Prototype Development</h3>
                  <p className="mt-2 text-gray-600">Rapid prototyping to test and validate die designs before full production.</p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900">Maintenance & Repair</h3>
                  <p className="mt-2 text-gray-600">Expert maintenance and repair services to extend the life of your dies.</p>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Our Process</h3>
                <ol className="space-y-4">
                  <li className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-800 font-medium">1</div>
                    </div>
                    <p className="ml-3 text-gray-700">Initial consultation to understand your requirements</p>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-800 font-medium">2</div>
                    </div>
                    <p className="ml-3 text-gray-700">Design and engineering of the die</p>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-800 font-medium">3</div>
                    </div>
                    <p className="ml-3 text-gray-700">Prototype development and testing</p>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-800 font-medium">4</div>
                    </div>
                    <p className="ml-3 text-gray-700">Production and quality assurance</p>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-800 font-medium">5</div>
                    </div>
                    <p className="ml-3 text-gray-700">Delivery and after-sales support</p>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiesMakingPage;
