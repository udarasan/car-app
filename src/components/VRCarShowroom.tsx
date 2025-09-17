import React from 'react';

const VRCarShowroom: React.FC = () => {
  return (
    <div id="vr-experience" className="w-full h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto p-6 ">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">VR Car Experience</h2>
          <p className="text-gray-600">Explore the Toyota Innova in virtual reality</p>
        </div>
        
        {/* VR Embed Container */}
        <div className="relative w-full h-[600px] bg-white rounded-lg shadow-lg overflow-hidden">
          <iframe
            src="https://www.toyotabharat.com/virtual-showroom/innova.html"
            title="Toyota Innova VR Experience"
            className="w-full h-full border-0"
            allowFullScreen
            allow="vr; accelerometer; gyroscope; magnetometer; camera"
          />
          
          {/* Loading overlay */}
          <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-sm text-gray-600">Loading VR Experience...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VRCarShowroom;
