import React, { useState } from 'react';

interface SpecificationItem {
  name: string;
  value: string;
  unit?: string;
}

interface SpecificationCategory {
  category: string;
  items: SpecificationItem[];
}

const CarSpecification: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const specifications: SpecificationCategory[] = [
    {
      category: "Engine",
      items: [
        { name: "Engine Type", value: "1.2-litre, naturally aspirated", unit: "3-cylinder inline petrol" },
        { name: "Displacement", value: "1,198", unit: "cc" },
        { name: "Maximum Power", value: "87", unit: "hp @ 6,000 rpm" },
        { name: "Maximum Torque", value: "113", unit: "Nm @ 2,400-4,500 rpm" },
        { name: "Transmission", value: "CVT", unit: "(Continuously Variable Transmission)" },
        { name: "Fuel Type", value: "Petrol", unit: "" },
        { name: "Emission Standard", value: "BS6", unit: "" }
      ]
    },
    {
      category: "Performance",
      items: [
        { name: "0-100 km/h", value: "12.5", unit: "seconds" },
        { name: "Top Speed", value: "165", unit: "km/h" },
        { name: "Fuel Efficiency", value: "18.5", unit: "km/l (ARAI)" },
        { name: "City Fuel Efficiency", value: "15.2", unit: "km/l" },
        { name: "Highway Fuel Efficiency", value: "22.1", unit: "km/l" },
        { name: "CO2 Emissions", value: "120", unit: "g/km" }
      ]
    },
    {
      category: "Safety Features",
      items: [
        { name: "Airbags", value: "6", unit: "airbags" },
        { name: "ABS", value: "Yes", unit: "with EBD" },
        { name: "ESC", value: "Yes", unit: "(Electronic Stability Control)" },
        { name: "Hill Start Assist", value: "Yes", unit: "" },
        { name: "Rear Parking Sensors", value: "Yes", unit: "" },
        { name: "Reverse Camera", value: "Yes", unit: "with guidelines" },
        { name: "Tyre Pressure Monitor", value: "Yes", unit: "" },
        { name: "Child Safety Locks", value: "Yes", unit: "" }
      ]
    },
    {
      category: "Dimensions & Weight",
      items: [
        { name: "Length", value: "3,995", unit: "mm" },
        { name: "Width", value: "1,735", unit: "mm" },
        { name: "Height", value: "1,510", unit: "mm" },
        { name: "Wheelbase", value: "2,520", unit: "mm" },
        { name: "Ground Clearance", value: "170", unit: "mm" },
        { name: "Boot Space", value: "318", unit: "litres" },
        { name: "Kerb Weight", value: "1,045", unit: "kg" },
        { name: "Gross Weight", value: "1,500", unit: "kg" }
      ]
    },
    {
      category: "Comfort & Convenience",
      items: [
        { name: "Climate Control", value: "Automatic", unit: "dual-zone" },
        { name: "Infotainment", value: "7-inch", unit: "touchscreen" },
        { name: "Connectivity", value: "Apple CarPlay & Android Auto", unit: "" },
        { name: "Bluetooth", value: "Yes", unit: "" },
        { name: "USB Ports", value: "2", unit: "front & rear" },
        { name: "Steering Controls", value: "Yes", unit: "audio & cruise" },
        { name: "Keyless Entry", value: "Yes", unit: "" },
        { name: "Push Start", value: "Yes", unit: "" }
      ]
    },
    {
      category: "Wheels & Tires",
      items: [
        { name: "Wheel Size", value: "16-inch", unit: "alloy wheels" },
        { name: "Tire Size", value: "195/55 R16", unit: "" },
        { name: "Spare Wheel", value: "Steel", unit: "with full-size tire" },
        { name: "Wheel Type", value: "Alloy", unit: "diamond-cut" }
      ]
    }
  ];

  const selectedSpec = specifications.find(spec => spec.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Vehicle Specifications</h2>
        <p className="text-gray-600 text-sm">Click on a category to view detailed specifications</p>
      </div>

      <div className="flex gap-6 h-96">
        {/* Left Side - Specifications */}
        <div className="w-80 bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
          <div className="bg-gray-800 px-4 py-3">
            <h3 className="text-lg font-semibold text-white">SPECIFICATION</h3>
          </div>
          <div className="p-2 h-full overflow-y-auto">
            <div className="space-y-1">
              {specifications.map((spec, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedCategory(spec.category)}
                  className={`w-full text-left px-3 py-3 rounded-md transition-all duration-200 ${
                    selectedCategory === spec.category
                      ? 'bg-blue-100 text-blue-900 border-l-4 border-blue-500'
                      : 'hover:bg-gray-100 text-gray-700 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">{spec.category}</span>
                    <svg 
                      className={`h-4 w-4 transition-transform duration-200 ${
                        selectedCategory === spec.category ? 'rotate-90' : ''
                      }`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Values */}
        <div className="flex-1 bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
          <div className="bg-gray-800 px-4 py-3">
            <h3 className="text-lg font-semibold text-white">VALUES</h3>
          </div>
          <div className="p-4 h-full overflow-y-auto">
            {selectedSpec ? (
              <div className="space-y-3">
                {selectedSpec.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                    <div className="flex-1">
                      <span className="text-gray-700 text-sm font-medium">{item.name}</span>
                    </div>
                    <div className="text-right ml-3">
                      <span className="text-gray-900 font-semibold">{item.value}</span>
                      {item.unit && (
                        <span className="text-gray-500 text-xs ml-1">{item.unit}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-sm">Select a specification category to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compact Additional Info */}
      <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
        <div className="flex items-center">
          <svg className="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h4 className="text-sm font-semibold text-blue-900">Important Notes</h4>
            <p className="text-blue-800 text-xs mt-1">
              All specifications are subject to change. Fuel efficiency as per ARAI testing conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarSpecification;
