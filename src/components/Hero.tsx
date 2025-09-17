import React from 'react';
import raizeHero from '../assets/raize-hero.webp';
import car1 from '../assets/1.png';
import car2 from '../assets/2.png';
import car3 from '../assets/3.png';
import car4 from '../assets/4.png';

const Hero: React.FC = () => {
  const colorOptions = [
    { color: 'bg-red-500', name: 'Red' },
    { color: 'bg-blue-500', name: 'Blue' },
    { color: 'bg-gray-400', name: 'Gray' },
    { color: 'bg-white border-2 border-gray-300', name: 'White' },
    { color: 'bg-yellow-400', name: 'Yellow' },
    { color: 'bg-black', name: 'Black' },
    { color: 'bg-gray-800', name: 'Dark Gray' },
  ];

  const carBrands = [
    { brand: 'TOYOTA', model: 'MVP', image: car1 },
    { brand: 'HONDA', model: 'Hatchback', image: car2 },
    { brand: 'BENZ', model: 'SUV', image: car3 },
    { brand: 'NISSAN', model: 'SEDAN', image: car4 },
    { brand: 'HYUNDAI', model: 'Hatchback', image: car1 },
    { brand: 'AUDI', model: 'SUV', image: car2 },
    { brand: 'TOYOTA', model: 'S', image: car3 },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Main Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        {/* Toyota Raize Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black uppercase tracking-wide">
            TOYOTA RAIZE G 2025
          </h1>
        </div>

        {/* Hero Car Image */}
        <div className="relative mb-8">
          <div className="flex justify-center">
            <div className="relative">
              <img
                src={raizeHero}
                alt="Toyota Raize G 2025"
                className="w-full max-w-2xl h-auto object-contain"
              />
              {/* 360 Image indicator */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-black bg-opacity-75 text-white text-xs px-3 py-1 rounded-full">
                  &lt; 360 Image &gt;
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Color Options */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
            {colorOptions.map((option, index) => (
              <button
                key={index}
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full ${option.color} hover:scale-110 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400`}
                aria-label={`${option.name} color option`}
                title={option.name}
              />
            ))}
          </div>
        </div>

        {/* Car Selection Grid */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 lg:p-8">
          <div className="overflow-x-auto">
            <div className="min-w-full">
              {/* Header Row */}
              <div className="grid grid-cols-7 gap-2 sm:gap-4 mb-6">
                {carBrands.map((car, index) => (
                  <div key={index} className="text-center">
                    <h3 className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wide">
                      {car.brand}
                    </h3>
                  </div>
                ))}
              </div>

              {/* Car Images Row */}
              <div className="grid grid-cols-7 gap-2 sm:gap-4">
                {carBrands.map((car, index) => (
                  <div key={index} className="text-center group">
                    <div className="bg-white rounded-lg p-2 sm:p-3 shadow-sm hover:shadow-md transition-shadow duration-200">
                      <img
                        src={car.image}
                        alt={`${car.brand} ${car.model}`}
                        className="w-full h-16 sm:h-20 lg:h-24 object-contain mb-2 group-hover:scale-105 transition-transform duration-200"
                      />
                      <p className="text-xs sm:text-sm font-medium text-gray-700 uppercase">
                        {car.model}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
