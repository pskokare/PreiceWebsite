import React from 'react';

const AdvancedEngineeringPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Advanced Engineering
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Pushing the boundaries of innovation with cutting-edge engineering solutions.
          </p>
        </div>
        
        <div className="mt-10">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Advanced Solutions</h2>
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900">Cutting-Edge Technology</h3>
                  <p className="mt-2 text-gray-600">Leveraging the latest advancements in engineering to deliver superior solutions.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900">Research & Development</h3>
                  <p className="mt-2 text-gray-600">Dedicated to continuous improvement and innovation in our field.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900">Custom Solutions</h3>
                  <p className="mt-2 text-gray-600">Tailored engineering solutions to meet your specific requirements.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedEngineeringPage;
