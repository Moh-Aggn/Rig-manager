import { X, TrendingUp, DollarSign, Clock } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState } from 'react';

interface MapPanelProps {
  isOpen: boolean;
  onClose: () => void;
  rigName: string;
}

export function MapPanel({ isOpen, onClose, rigName }: MapPanelProps) {
  const [zoom, setZoom] = useState(1);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  if (!isOpen) return null;

  // Kuwait Ahmadi area coordinates
  const mockMapPoints = [
    { 
      lat: 29.0773, 
      lng: 48.0835, 
      date: "01-Nov-2025", 
      location: "Ahmadi - South",
      well: "Well A-01",
      gain: 125000,
      duration: "12 days"
    },
    { 
      lat: 29.1125, 
      lng: 48.0532, 
      date: "08-Nov-2025", 
      location: "Ahmadi - Central",
      well: "Well B-05",
      gain: 98000,
      duration: "10 days"
    },
    { 
      lat: 29.0921, 
      lng: 48.1211, 
      date: "15-Nov-2025", 
      location: "Ahmadi - East",
      well: "Well C-12",
      gain: 142000,
      duration: "14 days"
    },
    { 
      lat: 29.1434, 
      lng: 48.0712, 
      date: "22-Nov-2025", 
      location: "Ahmadi - North",
      well: "Well D-08",
      gain: 87000,
      duration: "9 days"
    },
    { 
      lat: 29.1189, 
      lng: 48.0934, 
      date: "29-Nov-2025", 
      location: "Ahmadi - Current",
      well: "Well E-03",
      gain: 0,
      duration: "In Progress"
    },
  ];

  // Performance chart data
  const performanceData = mockMapPoints.slice(0, -1).map((point, index) => ({
    name: point.well,
    gain: point.gain / 1000, // Convert to thousands
    cumulative: mockMapPoints.slice(0, index + 1).reduce((sum, p) => sum + p.gain, 0) / 1000,
    efficiency: (point.gain / parseInt(point.duration)) / 100, // Gain per day
  }));

  const totalGain = mockMapPoints.reduce((sum, p) => sum + p.gain, 0);
  const avgGainPerJob = totalGain / (mockMapPoints.length - 1);
  const totalJobs = mockMapPoints.length - 1;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      {isOpen && (
        <div className="fixed right-0 top-0 h-full w-[600px] bg-white shadow-2xl z-50 flex flex-col">
          {/* Header */}
          <div className="border-b border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl text-[#1d293d]">Rig Performance</h2>
                <p className="text-sm text-gray-500 mt-1">{rigName} - Movement Track & Analytics</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Map Container */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Real Map with OpenStreetMap Style */}
            <div className="bg-gray-100 rounded-lg w-full h-[400px] mb-6 relative overflow-hidden">
              {/* OpenStreetMap-style base map */}
              <div 
                className="absolute inset-0 transition-transform duration-300 origin-center"
                style={{ transform: `scale(${zoom})` }}
              >
                {/* Map tiles - simulating OSM appearance */}
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('data:image/svg+xml;base64,${btoa(`
                      <svg width="1200" height="800" xmlns="http://www.w3.org/2000/svg">
                        <!-- Base map color -->
                        <rect width="1200" height="800" fill="#f2efe9"/>
                        
                        <!-- Roads and highways -->
                        <line x1="0" y1="200" x2="1200" y2="250" stroke="#fcd6a4" stroke-width="8"/>
                        <line x1="200" y1="0" x2="150" y2="800" stroke="#fcd6a4" stroke-width="6"/>
                        <line x1="400" y1="100" x2="800" y2="600" stroke="#ffffff" stroke-width="4"/>
                        <line x1="600" y1="0" x2="650" y2="800" stroke="#ffffff" stroke-width="3"/>
                        
                        <!-- Landmarks and areas -->
                        <rect x="50" y="50" width="150" height="100" fill="#e8eddb" opacity="0.7"/>
                        <rect x="300" y="300" width="200" height="150" fill="#e8eddb" opacity="0.7"/>
                        <rect x="700" y="100" width="180" height="120" fill="#e8eddb" opacity="0.7"/>
                        
                        <!-- Oil field areas -->
                        <circle cx="200" cy="150" r="40" fill="#d4e4f7" opacity="0.5"/>
                        <circle cx="500" cy="400" r="50" fill="#d4e4f7" opacity="0.5"/>
                        <circle cx="800" cy="250" r="45" fill="#d4e4f7" opacity="0.5"/>
                        
                        <!-- Grid lines for coordinates -->
                        <g stroke="#d0d0d0" stroke-width="0.5" opacity="0.3">
                          ${Array.from({ length: 20 }, (_, i) => `<line x1="${i * 60}" y1="0" x2="${i * 60}" y2="800"/>`).join('')}
                          ${Array.from({ length: 14 }, (_, i) => `<line x1="0" y1="${i * 60}" x2="1200" y2="${i * 60}"/>`).join('')}
                        </g>
                      </svg>
                    `)}')`
                  }}
                >
                  {/* Track overlay */}
                  <svg className="absolute inset-0 w-full h-full">
                    {/* Path line connecting all points */}
                    <polyline
                      points="100,80 200,120 320,200 420,150 500,280"
                      fill="none"
                      stroke="#0060a9"
                      strokeWidth="4"
                      strokeDasharray="8,4"
                      opacity="0.8"
                      className="pointer-events-none"
                    />
                    
                    {/* Interactive markers */}
                    {[
                      { x: 100, y: 80, index: 0, label: "Start" },
                      { x: 200, y: 120, index: 1 },
                      { x: 320, y: 200, index: 2 },
                      { x: 420, y: 150, index: 3 },
                      { x: 500, y: 280, index: 4, label: "Current" }
                    ].map((marker, i) => (
                      <g 
                        key={i}
                        onMouseEnter={() => setHoveredPoint(marker.index)}
                        onMouseLeave={() => setHoveredPoint(null)}
                        className="cursor-pointer"
                      >
                        {/* Hover area */}
                        <circle 
                          cx={marker.x} 
                          cy={marker.y} 
                          r="20" 
                          fill="transparent"
                          className="pointer-events-auto"
                        />
                        
                        {/* Marker */}
                        <circle 
                          cx={marker.x} 
                          cy={marker.y} 
                          r={marker.index === 0 ? 10 : marker.index === 4 ? 12 : 8}
                          fill={marker.index === 0 ? "#22c55e" : marker.index === 4 ? "#ef4444" : "#3b82f6"}
                          stroke="white"
                          strokeWidth={marker.index === 0 || marker.index === 4 ? 3 : 2.5}
                          className={`transition-all ${hoveredPoint === marker.index ? 'scale-125' : ''}`}
                        >
                          {marker.index === 4 && (
                            <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite"/>
                          )}
                        </circle>
                        
                        {/* Pulsing ring for current location */}
                        {marker.index === 4 && (
                          <circle 
                            cx={marker.x} 
                            cy={marker.y} 
                            r="20" 
                            fill="none" 
                            stroke="#ef4444" 
                            strokeWidth="2" 
                            opacity="0.3"
                          >
                            <animate attributeName="r" values="20;30;20" dur="1.5s" repeatCount="indefinite"/>
                            <animate attributeName="opacity" values="0.3;0;0.3" dur="1.5s" repeatCount="indefinite"/>
                          </circle>
                        )}
                        
                        {/* Label for start and current */}
                        {marker.label && !hoveredPoint && (
                          <text 
                            x={marker.x} 
                            y={marker.label === "Start" ? marker.y - 15 : marker.y + 25} 
                            textAnchor="middle" 
                            fill="#1d293d" 
                            fontSize="11" 
                            fontWeight="600"
                            className="pointer-events-none"
                          >
                            {marker.label}
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>

                  {/* Hover tooltip */}
                  {hoveredPoint !== null && mockMapPoints[hoveredPoint] && (
                    <div 
                      className="absolute bg-white rounded-lg shadow-xl border border-gray-200 p-3 z-10 pointer-events-none"
                      style={{
                        left: [100, 200, 320, 420, 500][hoveredPoint] + 'px',
                        top: ([80, 120, 200, 150, 280][hoveredPoint] - 100) + 'px',
                        transform: 'translateX(-50%)'
                      }}
                    >
                      <div className="text-xs space-y-1 min-w-[150px]">
                        <p className="font-semibold text-blue-700">{mockMapPoints[hoveredPoint].well}</p>
                        <p className="text-gray-600">{mockMapPoints[hoveredPoint].location}</p>
                        {mockMapPoints[hoveredPoint].gain > 0 && (
                          <div className="flex items-center gap-1 text-green-700 font-medium">
                            <TrendingUp className="w-3 h-3" />
                            <span>${(mockMapPoints[hoveredPoint].gain / 1000).toFixed(0)}K</span>
                          </div>
                        )}
                        <p className="text-gray-500 text-[10px]">{mockMapPoints[hoveredPoint].date}</p>
                      </div>
                    </div>
                  )}

                  {/* Map attribution */}
                  <div className="absolute top-2 left-2 bg-white/90 px-2 py-1 rounded text-[9px] text-gray-600 pointer-events-none">
                    © OpenStreetMap | Kuwait Ahmadi Area
                  </div>
                </div>
              </div>
              
              {/* Map controls */}
              <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-10">
                <button 
                  onClick={() => setZoom(prev => Math.min(prev + 0.2, 2))}
                  className="bg-white p-2 rounded-md shadow-lg hover:bg-gray-50 transition-colors w-8 h-8 flex items-center justify-center"
                >
                  <span className="text-lg leading-none">+</span>
                </button>
                <button 
                  onClick={() => setZoom(prev => Math.max(prev - 0.2, 0.6))}
                  className="bg-white p-2 rounded-md shadow-lg hover:bg-gray-50 transition-colors w-8 h-8 flex items-center justify-center"
                >
                  <span className="text-lg leading-none">−</span>
                </button>
              </div>
            </div>

            {/* Movement History with Performance */}
            <div>
              <h3 className="text-sm text-gray-600 mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Movement History with Performance
              </h3>
              <div className="space-y-3">
                {mockMapPoints.map((point, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                  >
                    {/* Timeline marker */}
                    <div className="flex flex-col items-center">
                      <div 
                        className={`w-3 h-3 rounded-full ${
                          index === mockMapPoints.length - 1 
                            ? 'bg-red-500 animate-pulse' 
                            : index === 0 
                            ? 'bg-green-500' 
                            : 'bg-blue-500'
                        }`}
                      />
                      {index !== mockMapPoints.length - 1 && (
                        <div className="w-0.5 h-full bg-gray-300 mt-1" />
                      )}
                    </div>
                    
                    {/* Location and performance info */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="text-sm font-medium text-[#1d293d]">{point.location}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{point.date}</p>
                        </div>
                        {index === mockMapPoints.length - 1 && (
                          <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded font-medium">
                            Current
                          </span>
                        )}
                        {index === 0 && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-medium">
                            Start
                          </span>
                        )}
                      </div>
                      
                      {/* Well and Gain Info */}
                      {point.well && (
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <div className="bg-white p-2 rounded border border-gray-200">
                            <p className="text-[10px] text-gray-500 uppercase">Well</p>
                            <p className="text-xs font-medium text-blue-700">{point.well}</p>
                          </div>
                          {point.gain > 0 && (
                            <div className="bg-white p-2 rounded border border-gray-200">
                              <p className="text-[10px] text-gray-500 uppercase">Gain</p>
                              <p className="text-xs font-medium text-green-700 flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                ${(point.gain / 1000).toFixed(0)}K
                              </p>
                            </div>
                          )}
                          <div className="bg-white p-2 rounded border border-gray-200">
                            <p className="text-[10px] text-gray-500 uppercase">Duration</p>
                            <p className="text-xs font-medium text-gray-700">{point.duration}</p>
                          </div>
                          {point.gain > 0 && (
                            <div className="bg-white p-2 rounded border border-gray-200">
                              <p className="text-[10px] text-gray-500 uppercase">Per Day</p>
                              <p className="text-xs font-medium text-orange-700">
                                ${(point.gain / parseInt(point.duration) / 1000).toFixed(1)}K
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                      
                      <p className="text-xs text-gray-400 mt-2">
                        {point.lat.toFixed(4)}°N, {point.lng.toFixed(4)}°E
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Charts */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-xs text-gray-600">Total Distance</p>
                <p className="text-lg text-[#0060a9] mt-1">~45 km</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-xs text-gray-600">Locations Visited</p>
                <p className="text-lg text-green-700 mt-1">{mockMapPoints.length}</p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm text-gray-600 mb-4">Performance Summary</h3>
              <div className="space-y-3">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600">Total Gain</p>
                  <p className="text-lg text-[#0060a9] mt-1">${totalGain.toLocaleString()}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600">Average Gain per Job</p>
                  <p className="text-lg text-[#0060a9] mt-1">${avgGainPerJob.toLocaleString()}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600">Total Jobs</p>
                  <p className="text-lg text-[#0060a9] mt-1">{totalJobs}</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm text-gray-600 mb-4">Performance Chart</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={performanceData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="gain" stroke="#0060a9" activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="cumulative" stroke="#3b82f6" activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="efficiency" stroke="#ef4444" activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </>
  );
}