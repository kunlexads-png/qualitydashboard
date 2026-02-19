
import React, { useState } from 'react';
import { 
  AlertTriangle, CheckCircle2, Thermometer, Droplets, Zap, 
  Activity, Scale, Bug, Server, Clock, Filter, AlertOctagon,
  Factory, XCircle, Brain, Lightbulb, Wrench
} from 'lucide-react';
import { AlertLevel, Anomaly } from '../types';

const SAMPLE_ALERTS: Anomaly[] = [
  {
    id: '1',
    title: 'High Moisture Detected',
    message: 'Sensor A-12 detects 14% moisture content. Immediate drying required.',
    rootCause: 'Moisture is high because drying time was too short (terminated 2 hours early).',
    correctiveAction: 'Increase drying time by 4 hours and re-check moisture content.',
    level: AlertLevel.CRITICAL,
    category: 'Moisture',
    timestamp: 'Just now',
    product: 'Cocoa'
  },
  {
    id: '4',
    title: 'Broken Kernel Increase',
    message: 'Broken percentage rising (currently 8%). Check shelling speed settings.',
    rootCause: 'Broken kernels increased due to machine vibration in Sheller #4.',
    correctiveAction: 'Adjust sorting machine settings: Reduce drum speed by 10%.',
    level: AlertLevel.WARNING,
    category: 'Quality',
    timestamp: '1 hour ago',
    product: 'Cashew'
  },
  {
    id: '6',
    title: 'Defect Spike (Region 3)',
    message: 'Abnormal rise in mold defects detected from recent Zone 3 deliveries.',
    rootCause: 'Defect spike from Region 3 due to rain impact during recent harvest days.',
    correctiveAction: 'Separate low-grade batches from Region 3. Change supplier mix if quality issues persist.',
    level: AlertLevel.CRITICAL,
    category: 'Quality',
    timestamp: '3 hours ago',
    product: 'Cocoa'
  },
  {
    id: '2',
    title: 'Machine Anomaly Detection',
    message: 'Roaster #3 vibration signature deviates by 25%. Possible bearing failure impending.',
    rootCause: 'Vibration pattern matches characteristic wear on main drive shaft bearings.',
    correctiveAction: 'Machine maintenance required: Inspect main drive shaft bearings immediately.',
    level: AlertLevel.CRITICAL,
    category: 'Machine',
    timestamp: '12 min ago',
    product: 'System'
  },
  {
    id: '3',
    title: 'Color Not Uniform',
    message: 'Optical sorter detected 12% discoloration variance in Batch #C-202.',
    rootCause: 'Uneven roasting temperature caused by blocked airflow in Zone 2.',
    correctiveAction: 'Recalibrate optical sorter sensitivity to High for color grading.',
    level: AlertLevel.WARNING,
    category: 'Quality',
    timestamp: '42 min ago',
    product: 'Cashew'
  },
  {
    id: '5',
    title: 'Temperature/Humidity Spike',
    message: 'Warehouse Zone B humidity rose 15% in 10 mins. Ventilation check recommended.',
    rootCause: 'Ventilation system failure in Sector 4.',
    correctiveAction: 'Improve storage ventilation: Activate auxiliary fans in Zone B.',
    level: AlertLevel.WARNING,
    category: 'Environment',
    timestamp: '2 hours ago',
    product: 'System'
  },
  {
    id: '7',
    title: 'Size Not Consistent',
    message: 'Kernel size deviation detected in grading mechanism. Recalibration needed.',
    level: AlertLevel.WARNING,
    category: 'Quality',
    timestamp: '4 hours ago',
    product: 'Cashew'
  },
  {
    id: '8',
    title: 'Processing Normal',
    message: 'Line B operating at 98% efficiency with no defects detected.',
    level: AlertLevel.GOOD,
    category: 'Processing',
    timestamp: '5 hours ago',
    product: 'System'
  }
];

const AnomalyAlerts: React.FC = () => {
  const [filter, setFilter] = useState<'All' | AlertLevel>('All');

  const filteredAlerts = filter === 'All' 
    ? SAMPLE_ALERTS 
    : SAMPLE_ALERTS.filter(a => a.level === filter);

  const getIcon = (category: string) => {
    switch(category) {
      case 'Moisture': return Droplets;
      case 'Quality': return Scale;
      case 'Machine': return Factory;
      case 'Environment': return Thermometer;
      case 'Processing': return Activity;
      default: return AlertOctagon;
    }
  };

  const getStyles = (level: AlertLevel) => {
    switch(level) {
      case AlertLevel.CRITICAL:
        return {
          container: 'bg-red-50 border-red-200 hover:bg-red-100',
          iconBg: 'bg-red-100 text-red-600',
          title: 'text-red-800',
          badge: 'bg-red-100 text-red-700 border-red-200'
        };
      case AlertLevel.WARNING:
        return {
          container: 'bg-orange-50 border-orange-200 hover:bg-orange-100',
          iconBg: 'bg-orange-100 text-orange-600',
          title: 'text-orange-800',
          badge: 'bg-orange-100 text-orange-700 border-orange-200'
        };
      case AlertLevel.GOOD:
        return {
          container: 'bg-green-50 border-green-200 hover:bg-green-100',
          iconBg: 'bg-green-100 text-green-600',
          title: 'text-green-800',
          badge: 'bg-green-100 text-green-700 border-green-200'
        };
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden animate-fade-in">
      <div className="p-4 sm:p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="font-bold text-lg text-[#1A1A1A] flex items-center gap-2">
             <Activity className="w-5 h-5 text-[#4B0082]" />
             Real-time Anomaly Detection
          </h3>
          <p className="text-sm text-gray-500 mt-1">AI-monitored alerts for moisture, defects, and machine health</p>
        </div>
        
        <div className="flex gap-2 bg-gray-50 p-1 rounded-lg">
           {(['All', AlertLevel.CRITICAL, AlertLevel.WARNING, AlertLevel.GOOD] as const).map((tab) => (
             <button
               key={tab}
               onClick={() => setFilter(tab)}
               className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                 filter === tab 
                   ? 'bg-white text-[#4B0082] shadow-sm' 
                   : 'text-gray-500 hover:text-gray-700'
               }`}
             >
               {tab}
             </button>
           ))}
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {filteredAlerts.map((alert) => {
          const Icon = getIcon(alert.category);
          const style = getStyles(alert.level);
          
          return (
            <div key={alert.id} className={`p-4 sm:p-5 transition-colors border-l-4 ${style.container} ${
              alert.level === AlertLevel.CRITICAL ? 'border-l-red-500' :
              alert.level === AlertLevel.WARNING ? 'border-l-orange-500' :
              'border-l-green-500'
            }`}>
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-full shrink-0 ${style.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className={`font-bold text-sm sm:text-base truncate ${style.title}`}>
                      {alert.title}
                    </h4>
                    <span className="text-xs text-gray-500 whitespace-nowrap flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {alert.timestamp}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-700 mb-2">{alert.message}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${style.badge}`}>
                      {alert.level}
                    </span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded border bg-gray-100 text-gray-600 border-gray-200">
                      {alert.category}
                    </span>
                    {alert.product && alert.product !== 'System' && (
                       <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded border bg-pink-100 text-pink-700 border-pink-200">
                        {alert.product}
                      </span>
                    )}
                  </div>

                  {/* AI Root Cause Analysis */}
                  <div className="flex flex-col gap-2 mt-3">
                    {alert.rootCause && (
                      <div className="p-3 bg-white/60 rounded-lg border border-white/50 flex items-start gap-3 shadow-sm">
                        <div className="bg-[#4B0082] p-1 rounded-full mt-0.5">
                          <Brain className="w-3 h-3 text-white" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-[#4B0082] uppercase tracking-wide mb-0.5 flex items-center gap-1">
                             Root Cause Analysis
                          </p>
                          <p className="text-sm font-medium text-gray-900 leading-snug">
                            {alert.rootCause}
                          </p>
                        </div>
                      </div>
                    )}
                    
                    {/* Corrective Action Recommendation */}
                    {alert.correctiveAction && (
                      <div className="p-3 bg-blue-50/60 rounded-lg border border-blue-100 flex items-start gap-3 shadow-sm">
                        <div className="bg-blue-600 p-1 rounded-full mt-0.5">
                          <Wrench className="w-3 h-3 text-white" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-blue-800 uppercase tracking-wide mb-0.5 flex items-center gap-1">
                            Recommended Action
                          </p>
                          <p className="text-sm font-medium text-gray-900 leading-snug">
                            {alert.correctiveAction}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        
        {filteredAlerts.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <CheckCircle2 className="w-10 h-10 mx-auto mb-3 text-gray-300" />
            <p>No alerts found for this category.</p>
          </div>
        )}
      </div>
      
      <div className="bg-gray-50 p-3 text-center border-t border-gray-100 text-xs text-gray-500">
        AI Monitoring Active • detecting anomalies every 30s
      </div>
    </div>
  );
};

export default AnomalyAlerts;
