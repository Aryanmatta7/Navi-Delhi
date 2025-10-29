import React, { useState } from 'react';
// import { MapPin, Clock, DollarSign, Wind, Sun, Navigation } from 'lucide-react';

// Mock data for Delhi metro stations
const metroStations = [
  { id: 1, name: 'Rajiv Chowk', line: 'Blue/Yellow', lat: 28.6328, lng: 77.2197 },
  { id: 2, name: 'Connaught Place', line: 'Yellow', lat: 28.6304, lng: 77.2177 },
  { id: 3, name: 'Kashmere Gate', line: 'Red/Yellow/Violet', lat: 28.6676, lng: 77.2285 },
  { id: 4, name: 'Chandni Chowk', line: 'Yellow', lat: 28.6505, lng: 77.2303 },
  { id: 5, name: 'New Delhi', line: 'Yellow', lat: 28.6431, lng: 77.2197 },
  { id: 6, name: 'Hauz Khas', line: 'Yellow/Magenta', lat: 28.5494, lng: 77.2062 },
  { id: 7, name: 'Dwarka Sector 21', line: 'Blue', lat: 28.5522, lng: 77.0590 },
  { id: 8, name: 'Noida City Centre', line: 'Blue', lat: 28.5747, lng: 77.3560 },
];

// Generate mock routes
const generateRoutes = (origin, destination) => {
  const routes = [];

  // Route 1: Metro + Walk
  routes.push({
    id: 1,
    segments: [
      { type: 'walk', duration: 8, distance: 0.6, aqi: 180, temp: 35 },
      { type: 'metro', duration: 25, stations: 5, cost: 30, aqi: 50, temp: 24 },
      { type: 'walk', duration: 5, distance: 0.4, aqi: 165, temp: 36 },
    ],
    totalTime: 38,
    totalCost: 30,
    avgAQI: 132,
    heatExposure: 13,
  });

  // Route 2: E-rickshaw + Metro + Walk
  routes.push({
    id: 2,
    segments: [
      { type: 'e-rickshaw', duration: 12, distance: 2.1, cost: 20, aqi: 195, temp: 37 },
      { type: 'metro', duration: 20, stations: 4, cost: 30, aqi: 50, temp: 24 },
      { type: 'walk', duration: 3, distance: 0.2, aqi: 160, temp: 35 },
    ],
    totalTime: 35,
    totalCost: 50,
    avgAQI: 135,
    heatExposure: 15,
  });

  // Route 3: Walk + Metro + E-rickshaw
  routes.push({
    id: 3,
    segments: [
      { type: 'walk', duration: 6, distance: 0.5, aqi: 170, temp: 35 },
      { type: 'metro', duration: 28, stations: 6, cost: 40, aqi: 50, temp: 24 },
      { type: 'e-rickshaw', duration: 8, distance: 1.5, cost: 15, aqi: 175, temp: 36 },
    ],
    totalTime: 42,
    totalCost: 55,
    avgAQI: 132,
    heatExposure: 14,
  });

  // Calculate scores (simple heuristic)
  routes.forEach((route) => {
    route.score =
      ((50 - route.totalTime) * 2 +
        (100 - route.totalCost) * 1 +
        (300 - route.avgAQI) * 1.5 +
        (30 - route.heatExposure) * 2) /
      6.5;
  });

  return routes.sort((a, b) => b.score - a.score);
};

function Draft() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [routes, setRoutes] = useState([]);
  const [maxWalkDist, setMaxWalkDist] = useState(1);
  const [aqiSensitivity, setAqiSensitivity] = useState(5);

  const handleSearch = () => {
    if (origin && destination) {
      const generatedRoutes = generateRoutes(origin, destination);
      setRoutes(generatedRoutes);
    }
  };

  const getSegmentIcon = (type) => {
    switch (type) {
      case 'metro':
        return '🚇';
      case 'walk':
        return '🚶';
      case 'e-rickshaw':
        return '🛺';
      default:
        return '📍';
    }
  };

  const getAQIColor = (aqi) => {
    if (aqi < 50) return 'text-green-600';
    if (aqi < 100) return 'text-yellow-600';
    if (aqi < 200) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-900 mb-2 flex items-center justify-center gap-2">
            <Navigation className="w-8 h-8" />
            NaviDelhi
          </h1>
          <p className="text-gray-600">Smart Urban Mobility for a Healthier Commute</p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Origin</label>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Select origin...</option>
                {metroStations.map((station) => (
                  <option key={station.id} value={station.name}>
                    {station.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Select destination...</option>
                {metroStations.map((station) => (
                  <option key={station.id} value={station.name}>
                    {station.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Preferences */}
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Walking Distance: {maxWalkDist} km
              </label>
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.5"
                value={maxWalkDist}
                onChange={(e) => setMaxWalkDist(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                AQI Sensitivity: {aqiSensitivity}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={aqiSensitivity}
                onChange={(e) => setAqiSensitivity(parseInt(e.target.value, 10))}
                className="w-full"
              />
            </div>
          </div>

          <button
            onClick={handleSearch}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Find Optimal Routes
          </button>
        </div>

        {/* Routes Display */}
        {routes.length > 0 && (
          <div className="space-y-4">
            {routes.map((route, idx) => (
              <div key={route.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-indigo-600 text-white px-3 py-1 rounded-full font-semibold">Route {idx + 1}</span>
                    <span className="text-sm text-gray-500">Score: {route.score.toFixed(1)}/100</span>
                  </div>
                </div>

                {/* Route Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="text-xs text-gray-500">Time</div>
                      <div className="font-semibold">{route.totalTime} min</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <div>
                      <div className="text-xs text-gray-500">Cost</div>
                      <div className="font-semibold">₹{route.totalCost}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className={`w-5 h-5 ${getAQIColor(route.avgAQI)}`} />
                    <div>
                      <div className="text-xs text-gray-500">Avg AQI</div>
                      <div className="font-semibold">{route.avgAQI}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sun className="w-5 h-5 text-orange-600" />
                    <div>
                      <div className="text-xs text-gray-500">Heat Exp.</div>
                      <div className="font-semibold">{route.heatExposure} min</div>
                    </div>
                  </div>
                </div>

                {/* Segments */}
                <div className="space-y-2">
                  <div className="text-sm font-medium text-gray-700 mb-2">Route Segments:</div>
                  {route.segments.map((segment, segIdx) => (
                    <div key={segIdx} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                      <span className="text-2xl">{getSegmentIcon(segment.type)}</span>
                      <div className="flex-1">
                        <div className="font-medium capitalize">{segment.type}</div>
                        <div className="text-sm text-gray-600">
                          {segment.duration} min
                          {segment.distance && ` • ${segment.distance} km`}
                          {segment.stations && ` • ${segment.stations} stations`}
                          {segment.cost && ` • ₹${segment.cost}`}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-xs ${getAQIColor(segment.aqi)}`}>AQI {segment.aqi}</div>
                        <div className="text-xs text-gray-500">{segment.temp}°C</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {routes.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Select origin and destination to see route options</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Draft;