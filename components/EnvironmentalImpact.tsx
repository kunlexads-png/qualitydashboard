
import React from 'react';
import { 
  Thermometer, Droplets, CloudRain, Wind, Warehouse, 
  Sun, Cloud, CloudLightning, AlertTriangle, ArrowUp, ArrowDown,
  Plane, Umbrella
} from 'lucide-react';

const EnvironmentalImpact: React.FC = () => {
  // Mock Real-time Sensor Data
  const liveMetrics = [
    { 
      label: 'Ambient Temperature', 
      value: '28.4', 
      unit: '°C', 
      trend: '+1.2', 
      icon: Thermometer,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-100'
    },
    { 
      label: 'Relative Humidity', 
      value: '68', 
      unit: '%', 
      trend: '+4.5', 
      icon: Droplets,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100',
      alert: true // High humidity alert
    },
    { 
      label: 'Precipitation (24h)', 
      value: '12', 
      unit: 'mm', 
      trend: '-2.0', 
      icon: CloudRain,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-100'
    }
  ];

  // Mock Storage Zones
  const storageZones = [
    { id: 'WH-A', name: 'Main Warehouse (Cocoa)', temp: '26°C', humidity: '62%', status: 'Optimal' },
    { id: 'WH-B', name: 'Cold Storage (Cashew)', temp: '18°C', humidity: '55%', status: 'Optimal' },
    { id: 'SILO-3', name: 'Drying Silo 3', temp: '45°C', humidity: '12%', status: 'Warning' }, // Too hot/dry maybe? Or just active
  ];

  // Mock Forecast Impact
  const forecast = [
    { day: 'Today', icon: CloudRain, temp: '28°C', hum: '75%', impact: 'High humidity risk. Pause sun drying operations.' },
    { day: 'Tomorrow', icon: Cloud, temp: '29°C', hum: '65%', impact: 'Moderate conditions. Monitor outdoor stocks.' },
    { day: 'Wed', icon: Sun, temp: '32°C', hum: '55%', impact: 'Optimal drying conditions. Maximize throughput.' },
    { day: 'Thu', icon: CloudLightning, temp: '27°C', hum: '80%', impact: 'Storm warning. Secure all outdoor drying mats.' },
  ];

  return (
    <div className="space-y-6 mb-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 1. Live Environmental Metrics */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
            <Wind className="w-5 h-5 text-[#4B0082]" /> Live Environmental Monitoring
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {liveMetrics.map((metric, idx) => (
              <div key={idx} className={`p-4 rounded-xl border ${metric.borderColor} ${metric.bgColor} relative overflow-hidden`}>
                <div className="flex justify-between items-start mb-2">
                  <metric.icon className={`w-6 h-6 ${metric.color}`} />
                  {metric.alert && <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />}
                </div>
                <p className="text-xs text-gray-600 font-medium">{metric.label}</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className={`text-2xl font-bold ${metric.color}`}>{metric.value}</span>
                  <span className={`text-sm font-medium ${metric.color}`}>{metric.unit}</span>
                </div>
                <div className="flex items-center gap-1 mt-2 text-xs opacity-70">
                   {metric.trend.startsWith('+') ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                   <span>{metric.trend}% vs avg</span>
                </div>
              </div>
            ))}
          </div>

          {/* Storage Conditions Table */}
          <div className="mt-6">
            <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
              <Warehouse className="w-4 h-4" /> Storage Conditions (Smart Sensors)
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="px-3 py-2 rounded-l-lg">Zone</th>
                    <th className="px-3 py-2">Temp</th>
                    <th className="px-3 py-2">Humidity</th>
                    <th className="px-3 py-2 rounded-r-lg text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {storageZones.map((zone) => (
                    <tr key={zone.id}>
                      <td className="px-3 py-2 font-medium text-gray-800">{zone.name}</td>
                      <td className="px-3 py-2 text-gray-600">{zone.temp}</td>
                      <td className="px-3 py-2 text-gray-600">{zone.humidity}</td>
                      <td className="px-3 py-2 text-right">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold border ${
                          zone.status === 'Optimal' ? 'bg-green-100 text-green-700 border-green-200' :
                          'bg-orange-100 text-orange-700 border-orange-200'
                        }`}>
                          {zone.status === 'Optimal' ? <span className="w-1.5 h-1.5 rounded-full bg-green-500"/> : <AlertTriangle className="w-3 h-3"/>}
                          {zone.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 2. Weather Forecast & Impact */}
        <div className="bg-gradient-to-b from-[#4B0082] to-[#6a1b9a] rounded-xl shadow-md p-5 text-white">
          <div className="flex justify-between items-center mb-4">
             <h3 className="font-bold flex items-center gap-2">
               <Sun className="w-5 h-5 text-yellow-300" /> Weather Impact
             </h3>
             <span className="text-xs bg-white/20 px-2 py-1 rounded text-white/90">4-Day Outlook</span>
          </div>

          <div className="space-y-4">
            {forecast.map((day, idx) => (
              <div key={idx} className="bg-white/10 rounded-lg p-3 backdrop-blur-sm border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm">{day.day}</span>
                  <div className="flex items-center gap-3 text-sm">
                    <day.icon className="w-4 h-4 text-white/80" />
                    <span>{day.temp}</span>
                    <span className="text-white/60">|</span>
                    <span className="flex items-center gap-1"><Droplets className="w-3 h-3" /> {day.hum}</span>
                  </div>
                </div>
                <div className="text-xs text-pink-100 bg-black/20 p-2 rounded flex items-start gap-2">
                   {day.impact.includes('risk') || day.impact.includes('warning') ? (
                     <AlertTriangle className="w-3 h-3 text-orange-300 shrink-0 mt-0.5" />
                   ) : (
                     <Sun className="w-3 h-3 text-yellow-300 shrink-0 mt-0.5" />
                   )}
                   {day.impact}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/20 text-center">
            <p className="text-xs text-white/70 mb-2">AI Logistics Recommendation</p>
            <div className="flex gap-2 justify-center">
               <button className="flex items-center gap-1 px-3 py-1.5 bg-white text-[#4B0082] text-xs font-bold rounded shadow-sm hover:bg-gray-50">
                 <Umbrella className="w-3 h-3" /> Cover Stock
               </button>
               <button className="flex items-center gap-1 px-3 py-1.5 bg-white/20 text-white text-xs font-bold rounded hover:bg-white/30">
                 <Plane className="w-3 h-3" /> Expedite
               </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default EnvironmentalImpact;
