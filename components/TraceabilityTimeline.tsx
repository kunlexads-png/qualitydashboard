import React from 'react';
import { 
  Sprout, Truck, Warehouse, Factory, Ship, 
  MapPin, Calendar, User, CheckCircle2, AlertTriangle
} from 'lucide-react';
import { TraceabilityStage } from '../types';

const MOCK_TRACEABILITY_DATA: TraceabilityStage[] = [
  {
    stage: 'Farm',
    location: 'Kouame Plantation, Soubre',
    date: '2025-05-10',
    operator: 'Jean Kouame (Farmer)',
    metrics: [
      { label: 'Harvest Date', value: 'May 10' },
      { label: 'Rainfall', value: 'Normal', status: 'good' },
      { label: 'Pesticide', value: 'None Detected', status: 'good' }
    ]
  },
  {
    stage: 'Transport',
    location: 'Transit to Yamoussoukro',
    date: '2025-05-11',
    operator: 'Logistics West Africa',
    metrics: [
      { label: 'Transit Time', value: '6 Hours' },
      { label: 'Avg Temp', value: '28°C', status: 'good' },
      { label: 'Humidity', value: '62%', status: 'warning' }
    ]
  },
  {
    stage: 'Warehouse',
    location: 'Central Depot, Zone B',
    date: '2025-05-12',
    operator: 'Inventory Mgr: A. Diallo',
    metrics: [
      { label: 'Storage Time', value: '48 Hours' },
      { label: 'Silo ID', value: '#S-402' },
      { label: 'Fumigation', value: 'Completed', status: 'good' }
    ]
  },
  {
    stage: 'Factory',
    location: 'OFI Processing Plant',
    date: '2025-05-14',
    operator: 'Shift Lead: S. Konan',
    metrics: [
      { label: 'Processing', value: 'Cleaning/Sorting' },
      { label: 'Machine Efficiency', value: '98%', status: 'good' },
      { label: 'Waste Removed', value: '1.2%' }
    ]
  },
  {
    stage: 'Export',
    location: 'Port of Abidjan',
    date: 'Pending',
    operator: 'Global Shipping Line',
    metrics: [
      { label: 'Container', value: 'TGHU-8829' },
      { label: 'Final Grade', value: 'Grade A', status: 'good' },
      { label: 'Destination', value: 'Rotterdam' }
    ]
  }
];

const TraceabilityTimeline: React.FC = () => {
  const getIcon = (stage: string) => {
    switch (stage) {
      case 'Farm': return Sprout;
      case 'Transport': return Truck;
      case 'Warehouse': return Warehouse;
      case 'Factory': return Factory;
      case 'Export': return Ship;
      default: return Sprout;
    }
  };

  return (
    <div className="mt-6 pt-6 border-t border-gray-100">
      <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2 mb-6">
        <MapPin className="w-4 h-4 text-[#4B0082]" /> Supply Chain Traceability (Farm → Factory → Export)
      </h4>
      
      <div className="relative">
        {/* Connecting Line (Desktop) */}
        <div className="hidden lg:block absolute top-6 left-0 w-full h-1 bg-gray-200 -z-10 rounded-full"></div>
        
        {/* Connecting Line (Mobile) */}
        <div className="lg:hidden absolute top-0 left-6 h-full w-1 bg-gray-200 -z-10 rounded-full"></div>

        <div className="flex flex-col lg:flex-row justify-between gap-6 lg:gap-2">
          {MOCK_TRACEABILITY_DATA.map((step, index) => {
            const Icon = getIcon(step.stage);
            return (
              <div key={index} className="flex lg:flex-col gap-4 lg:gap-4 lg:items-center bg-white lg:bg-transparent p-4 lg:p-0 rounded-xl border lg:border-none border-gray-100 shadow-sm lg:shadow-none lg:w-1/5">
                
                {/* Icon Circle */}
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center border-4 border-white shrink-0 shadow-sm z-10
                  ${index === 4 ? 'bg-gray-100 text-gray-400' : 'bg-[#4B0082] text-white'}
                `}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Content */}
                <div className="flex-1 lg:text-center">
                  <div className="flex flex-col lg:items-center">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-0.5">{step.stage}</span>
                    <h5 className="font-bold text-sm text-gray-900 leading-tight mb-1">{step.location}</h5>
                    <div className="flex lg:justify-center items-center gap-2 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {step.date}</span>
                    </div>
                  </div>

                  {/* Metrics Box */}
                  <div className="bg-pink-50/50 p-2 rounded-lg border border-pink-100 text-xs space-y-1.5 text-left">
                     <div className="flex items-center gap-1.5 text-gray-600 border-b border-pink-100 pb-1 mb-1">
                        <User className="w-3 h-3" /> <span className="truncate">{step.operator}</span>
                     </div>
                     {step.metrics.map((m, i) => (
                       <div key={i} className="flex justify-between items-center">
                         <span className="text-gray-500">{m.label}:</span>
                         <span className={`font-medium flex items-center gap-1 ${
                           m.status === 'good' ? 'text-green-600' : 
                           m.status === 'warning' ? 'text-orange-600' : 
                           m.status === 'critical' ? 'text-red-600' : 'text-gray-800'
                         }`}>
                           {m.value}
                           {m.status === 'warning' && <AlertTriangle className="w-2.5 h-2.5" />}
                           {m.status === 'good' && <CheckCircle2 className="w-2.5 h-2.5" />}
                         </span>
                       </div>
                     ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TraceabilityTimeline;
