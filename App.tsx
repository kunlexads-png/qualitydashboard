
import React, { useState, useEffect } from 'react';
import { 
  CloudRain, Thermometer, Wind, Zap, Activity, AlertTriangle, CheckCircle, 
  Leaf, Nut, Map, FileText, Upload, ChevronRight, Search, Menu, MessageCircle, Download,
  Award, ThumbsUp, Brain, TrendingUp, Droplets, AlertOctagon, TrendingDown,
  ArrowRight, BarChart3, PieChart, LineChart as LineChartIcon, Layers, Factory, Wrench,
  LogOut, Users, Database
} from 'lucide-react';
import AIChat from './components/AIChat';
import ComputerVision from './components/ComputerVision';
import AnomalyAlerts from './components/AnomalyAlerts';
import BatchTracking from './components/BatchTracking';
import EnvironmentalImpact from './components/EnvironmentalImpact';
import SupplierRegionAnalysis from './components/SupplierRegionAnalysis';
import ReportingTools from './components/ReportingTools';
import Login from './components/Login';
import UserManagement from './components/UserManagement';
import DataUploadCenter from './components/DataUploadCenter'; // Imported new module
import { 
  MoistureTrendChart, DefectTypeChart, KernelSizeDistribution, DefectForecastChart,
  DefectRateTrendChart, QualityScoreTrendChart, RiskTrendChart, ProcessEfficiencyChart
} from './components/Charts';
import { getPrediction } from './services/geminiService';
import { AlertLevel, ProductType, User } from './types';

// --- Shared Components (KPI Card, RiskCard, etc.) ---
const KPI_Card = ({ title, value, unit, change, trend, status, icon: Icon }: any) => {
  const statusColors = {
    [AlertLevel.CRITICAL]: 'bg-red-50 text-red-700 border-red-200',
    [AlertLevel.WARNING]: 'bg-orange-50 text-orange-700 border-orange-200',
    [AlertLevel.GOOD]: 'bg-pink-50 text-gray-900 border-pink-100'
  };

  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-500';

  return (
    <div className={`p-4 sm:p-5 rounded-xl border shadow-sm transition-all hover:shadow-md ${statusColors[status]}`}>
      <div className="flex justify-between items-start mb-2">
        <p className="text-xs sm:text-sm font-medium opacity-70 truncate pr-2">{title}</p>
        <Icon className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${status === AlertLevel.GOOD ? 'text-[#4B0082]' : ''}`} />
      </div>
      <div className="flex items-baseline gap-1">
        <h3 className="text-xl sm:text-2xl font-bold truncate">{value}</h3>
        {unit && <span className="text-xs sm:text-sm opacity-70 whitespace-nowrap">{unit}</span>}
      </div>
      {change !== undefined && (
        <div className={`flex items-center gap-1 mt-2 text-[10px] sm:text-xs font-medium ${trendColor}`}>
          <span>{trend === 'up' ? '↑' : '↓'} {Math.abs(change)}%</span>
          <span className="text-gray-400 font-normal ml-1 hidden sm:inline">vs last batch</span>
        </div>
      )}
    </div>
  );
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-4 sm:mb-6">
    <h2 className="text-lg sm:text-xl font-bold text-[#1A1A1A]">{title}</h2>
    {subtitle && <p className="text-xs sm:text-sm text-gray-500 mt-1">{subtitle}</p>}
  </div>
);

const RiskCard = ({ title, level, probability, icon: Icon }: { title: string, level: 'Low' | 'Medium' | 'High', probability: string, icon: any }) => {
  const colors = {
    Low: 'bg-green-50 text-green-800 border-green-200',
    Medium: 'bg-orange-50 text-orange-800 border-orange-200',
    High: 'bg-red-50 text-red-800 border-red-200'
  };

  return (
    <div className={`p-4 rounded-xl border ${colors[level]} flex items-center justify-between`}>
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-white/50`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold text-sm">{title}</h4>
          <p className="text-xs opacity-80">Risk Level: {level}</p>
        </div>
      </div>
      <div className="text-right">
        <span className="text-lg font-bold">{probability}</span>
        <p className="text-[10px] uppercase font-bold tracking-wider opacity-60">Prob.</p>
      </div>
    </div>
  );
};

// --- AIPredictionsSection ---
const AIPredictionsSection = () => (
  <div className="bg-pink-50 rounded-xl border border-pink-100 shadow-sm overflow-hidden mb-6">
    <div className="p-4 sm:p-6 border-b border-pink-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h3 className="text-lg font-bold text-[#4B0082] flex items-center gap-2">
          <Brain className="w-5 h-5" /> AI Future Intelligence
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">Predictive analytics for next 30 days</p>
      </div>
      <div className="flex bg-pink-100 p-1 rounded-lg">
        <button className="px-3 py-1 text-xs font-medium bg-pink-50 text-gray-800 shadow rounded-md">Cocoa</button>
        <button className="px-3 py-1 text-xs font-medium text-gray-500 hover:text-gray-700">Cashew</button>
      </div>
    </div>

    <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Col 1: Defect Forecast Chart */}
      <div className="lg:col-span-2">
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-semibold text-gray-800 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-gray-500" /> Defect Rate Forecast
          </h4>
          <span className="text-xs px-2 py-1 bg-indigo-50 text-indigo-700 rounded font-medium">7 / 14 / 30 Days</span>
        </div>
        <DefectForecastChart />
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div className="p-2 bg-pink-100 rounded-lg">
            <p className="text-xs text-gray-500">7 Days</p>
            <p className="font-bold text-gray-800">2.4%</p>
          </div>
          <div className="p-2 bg-pink-100 rounded-lg">
            <p className="text-xs text-gray-500">14 Days</p>
            <p className="font-bold text-green-600">2.1%</p>
          </div>
          <div className="p-2 bg-pink-100 rounded-lg">
            <p className="text-xs text-gray-500">30 Days</p>
            <p className="font-bold text-green-600">1.8%</p>
          </div>
        </div>
      </div>

      {/* Col 2: Risks & Yield */}
      <div className="space-y-4">
        <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-xs font-bold text-indigo-800 uppercase tracking-wide">Future Grade Prediction</p>
              <h3 className="text-2xl font-bold text-[#4B0082] mt-1">Grade A</h3>
            </div>
            <Award className="w-6 h-6 text-[#4B0082]" />
          </div>
          <div className="w-full bg-white/50 h-1.5 rounded-full overflow-hidden mb-1">
             <div className="bg-[#4B0082] h-full w-[94%]"></div>
          </div>
          <p className="text-xs text-indigo-700">94% Confidence Level</p>
        </div>

        <div className="p-4 bg-pink-50 border border-pink-200 rounded-xl shadow-sm">
           <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-green-600" /> Yield Forecast
              </span>
              <span className="text-xs font-bold text-green-600">+1.2%</span>
           </div>
           <p className="text-xs text-gray-500 leading-relaxed">
             Yield expected to reach <span className="font-bold text-gray-800">83.6%</span> next week due to improved drying conditions.
           </p>
        </div>

        <RiskCard 
          title="Spoilage / Mold Risk" 
          level="Low" 
          probability="12%" 
          icon={Droplets} 
        />
        
        <RiskCard 
          title="Aflatoxin Risk" 
          level="Low" 
          probability="< 1%" 
          icon={AlertOctagon} 
        />
        
        <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-between">
           <div className="flex items-center gap-2">
             <CloudRain className="w-4 h-4 text-blue-600" />
             <span className="text-sm font-medium text-blue-900">Moisture Trend</span>
           </div>
           <span className="text-sm font-bold text-blue-700">Decreasing (-0.4%)</span>
        </div>
      </div>
    </div>
  </div>
);

// --- Section Components ---

const OverviewSection = () => (
  <div className="space-y-6 sm:space-y-8 animate-fade-in">
    {/* Key Metrics */}
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
      <KPI_Card title="Quality Score" value="94.2" unit="/ 100" change={1.2} trend="up" status={AlertLevel.GOOD} icon={Activity} />
      <KPI_Card title="Defect Rate" value="2.8" unit="%" change={0.5} trend="down" status={AlertLevel.WARNING} icon={AlertTriangle} />
      <KPI_Card title="Moisture" value="7.1" unit="%" change={0.1} trend="stable" status={AlertLevel.GOOD} icon={CloudRain} />
      <KPI_Card title="Grade" value="Grade A" unit="Premium" status={AlertLevel.GOOD} icon={Award} />
      <KPI_Card title="Foreign Matter" value="0.02" unit="%" change={0.01} trend="down" status={AlertLevel.GOOD} icon={Search} />
      <KPI_Card title="Yield" value="82.4" unit="%" change={0.8} trend="up" status={AlertLevel.GOOD} icon={TrendingUp} />
      <KPI_Card title="Batch Status" value="PASS" unit="#CI-2024" status={AlertLevel.GOOD} icon={ThumbsUp} />
      <KPI_Card title="AI Prediction" value="Low Risk" unit="98% Conf." status={AlertLevel.GOOD} icon={Brain} />
    </div>
    <EnvironmentalImpact />
    <AIPredictionsSection />
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-pink-50 p-4 sm:p-6 rounded-xl border border-pink-100 shadow-sm">
        <SectionHeader title="Live Anomaly Detection" subtitle="Real-time optical sorting insights" />
        <div className="space-y-4">
           <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <h4 className="font-semibold text-red-800 mb-2 flex items-center gap-2 text-sm sm:text-base">
              <Thermometer className="w-4 h-4 text-red-600" /> High Moisture Detected
            </h4>
            <p className="text-xs sm:text-sm text-red-700 mb-3">Sensor A-12 detects 14% moisture content. Immediate drying required to prevent mold.</p>
            <button className="text-xs bg-white border border-red-200 px-3 py-1 rounded-md hover:bg-red-50 text-red-700 w-full sm:w-auto transition-colors">View Details</button>
          </div>
           <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <h4 className="font-semibold text-orange-800 mb-2 flex items-center gap-2 text-sm sm:text-base">
              <Nut className="w-4 h-4 text-orange-600" /> Color Not Uniform
            </h4>
            <p className="text-xs sm:text-sm text-orange-700 mb-3">Batch #442 shows high variation in bean coloration. 12% discoloration detected.</p>
            <button className="text-xs bg-white border border-orange-200 px-3 py-1 rounded-md hover:bg-orange-50 text-orange-700 w-full sm:w-auto transition-colors">View Details</button>
          </div>
        </div>
      </div>
      <div className="bg-pink-50 p-4 sm:p-6 rounded-xl border border-pink-100 shadow-sm">
        <SectionHeader title="Recent Alerts" />
        <div className="space-y-3 sm:space-y-4">
          {[
            { msg: "High moisture in Silo 4", time: "2 min ago", level: "critical" },
            { msg: "Broken kernel increase detected", time: "1h ago", level: "warning" },
            { msg: "Size consistent for Batch #991", time: "4h ago", level: "good" },
          ].map((alert, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-pink-100/50 hover:bg-pink-100 transition">
              <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                alert.level === 'critical' ? 'bg-red-500' : 
                alert.level === 'warning' ? 'bg-orange-500' : 'bg-green-500'
              }`} />
              <div>
                <p className="text-sm font-medium text-gray-800 leading-tight">{alert.msg}</p>
                <p className="text-xs text-gray-500 mt-0.5">{alert.time}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 py-2 text-sm text-[#4B0082] font-medium border border-[#4B0082] rounded-lg hover:bg-indigo-50 transition active:scale-[0.98]">
          View All Alerts
        </button>
      </div>
    </div>
  </div>
);

const AnalyticsSection = () => (
  <div className="space-y-6 animate-fade-in">
    <SectionHeader title="Trend Analysis & Insights" subtitle="Deep dive into time-based quality metrics and operational performance." />
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#4B0082]" /> Quality Score Timeline
          </h3>
          <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md font-medium">Target: 92+</span>
        </div>
        <QualityScoreTrendChart />
      </div>
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" /> Defect Rate Trend
          </h3>
          <div className="flex gap-2 text-xs">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#4B0082]"></span> Cocoa</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#F4A300]"></span> Cashew</span>
          </div>
        </div>
        <DefectRateTrendChart />
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
          <CloudRain className="w-5 h-5 text-blue-500" /> Moisture Trend
        </h3>
        <MoistureTrendChart />
      </div>
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
          <AlertOctagon className="w-5 h-5 text-red-500" /> Aflatoxin/Mold Risk
        </h3>
        <RiskTrendChart />
      </div>
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-yellow-500" /> Process Efficiency
        </h3>
        <ProcessEfficiencyChart />
      </div>
    </div>
    <SectionHeader title="Supplier & Region Comparison" subtitle="Identify top performers and regional risks." />
    <SupplierRegionAnalysis />
  </div>
);

const ProductSection = ({ product }: { product: ProductType }) => (
  <div className="space-y-6 animate-fade-in">
    <ComputerVision product={product} />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-pink-50 p-4 sm:p-6 rounded-xl border border-pink-100 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3 sm:gap-0">
          <div>
            <h3 className="font-bold text-lg text-[#1A1A1A] flex items-center gap-2">
              {product === ProductType.COCOA ? <Leaf className="text-[#00A36C]" /> : <Nut className="text-[#F4A300]" />}
              {product} Quality Metrics
            </h3>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none px-3 py-1.5 text-xs font-medium bg-pink-100 rounded-md text-gray-600 hover:bg-pink-200 transition">Daily</button>
            <button className="flex-1 sm:flex-none px-3 py-1.5 text-xs font-medium bg-[#4B0082] text-white rounded-md shadow-sm">Weekly</button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-semibold text-gray-500 mb-4">Moisture Consistency Trend</h4>
            <MoistureTrendChart />
          </div>
          <div>
             <h4 className="text-sm font-semibold text-gray-500 mb-4">
               {product === ProductType.COCOA ? 'Defect Type Breakdown' : 'Kernel Size Distribution'}
             </h4>
             {product === ProductType.COCOA ? <DefectTypeChart /> : <KernelSizeDistribution />}
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div className="bg-pink-50 p-4 sm:p-6 rounded-xl border border-pink-100 shadow-sm h-full">
           <h3 className="font-bold text-lg mb-4">AI Recommendations</h3>
           <ul className="space-y-4">
             <li className="p-3 bg-amber-50 rounded-lg border border-amber-100 transition hover:shadow-sm">
               <div className="flex gap-2">
                 <Wrench className="w-4 h-4 text-amber-600 mt-1 shrink-0" />
                 <div>
                   <p className="text-sm font-semibold text-amber-800">Machine Maintenance Required</p>
                   <p className="text-xs text-amber-700 mt-1">Vibration detected in Sheller #4. Inspect bearings immediately.</p>
                 </div>
               </div>
             </li>
             <li className="p-3 bg-blue-50 rounded-lg border border-blue-100 transition hover:shadow-sm">
               <div className="flex gap-2">
                 <Wind className="w-4 h-4 text-blue-600 mt-1 shrink-0" />
                 <div>
                   <p className="text-sm font-semibold text-blue-800">Improve Storage Ventilation</p>
                   <p className="text-xs text-blue-700 mt-1">Humidity spike in Zone B. Activate auxiliary fans.</p>
                 </div>
               </div>
             </li>
             <li className="p-3 bg-red-50 rounded-lg border border-red-100 transition hover:shadow-sm">
               <div className="flex gap-2">
                 <Factory className="w-4 h-4 text-red-600 mt-1 shrink-0" />
                 <div>
                   <p className="text-sm font-semibold text-red-800">Change Supplier Mix</p>
                   <p className="text-xs text-red-700 mt-1">High defect rate from Region 3. Pause procurement from this zone.</p>
                 </div>
               </div>
             </li>
           </ul>
        </div>
      </div>
    </div>
  </div>
);

const AlertsSection = () => (
  <div className="space-y-6 animate-fade-in">
    <SectionHeader title="System Alerts & Notifications" subtitle="Real-time monitoring of quality anomalies" />
    <AnomalyAlerts />
  </div>
);

const ReportsSection = () => (
  <ReportingTools />
);

// --- Main App ---

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [weather, setWeather] = useState({ temp: 28, humidity: 65, rain: 10 });

  useEffect(() => {
    const interval = setInterval(() => {
      setWeather(prev => ({
        temp: prev.temp + (Math.random() - 0.5),
        humidity: Math.min(100, Math.max(0, prev.humidity + (Math.random() * 2 - 1))),
        rain: prev.rain
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!currentUser) {
    return <Login onLogin={setCurrentUser} />;
  }

  // Permission Logic
  const canViewReports = currentUser.role === 'MANAGER' || currentUser.role === 'ADMIN';
  const canManageUsers = currentUser.role === 'ADMIN';

  const menuItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'cocoa', label: 'Cocoa' },
    { id: 'cashew', label: 'Cashew' },
    { id: 'tracking', label: 'Tracking' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'alerts', label: 'Alerts' },
    { id: 'upload', label: 'Upload' }, // Added Upload to menu
  ];

  if (canViewReports) menuItems.push({ id: 'reports', label: 'Reports' });
  if (canManageUsers) menuItems.push({ id: 'users', label: 'Users' });

  return (
    <div className="min-h-screen bg-pink-100 text-[#1A1A1A] font-sans pb-safe">
      {/* Top Header */}
      <header className="bg-pink-50 border-b border-pink-200 sticky top-0 z-40 transition-shadow hover:shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-[#4B0082] text-white w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg font-bold text-lg sm:text-xl tracking-tighter shadow-sm shrink-0">
              OFI
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">AI QUALITY</h1>
              <p className="text-xs text-gray-500 hidden sm:block">Cocoa & Cashew Operations</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
             <div className="flex items-center gap-4 text-sm text-gray-600 bg-pink-100/50 px-3 py-1.5 rounded-full border border-pink-200">
               <div className="flex items-center gap-1">
                 <Thermometer className="w-4 h-4 text-orange-500" />
                 <span>{weather.temp.toFixed(1)}°C</span>
               </div>
               <div className="flex items-center gap-1">
                 <Wind className="w-4 h-4 text-blue-500" />
                 <span>{weather.humidity.toFixed(0)}%</span>
               </div>
               <div className="flex items-center gap-1">
                 <CloudRain className="w-4 h-4 text-indigo-500" />
                 <span>{weather.rain}%</span>
               </div>
             </div>
             <div className="flex items-center gap-2">
               <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-xs font-semibold text-gray-600">AI Online</span>
             </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex md:hidden items-center gap-1.5 mr-1 bg-pink-100 px-2 py-1 rounded-full border border-pink-200">
               <Thermometer className="w-3.5 h-3.5 text-orange-500" />
               <span className="text-xs font-medium text-gray-600">{weather.temp.toFixed(0)}°</span>
            </div>

            <button 
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="p-2 text-gray-500 hover:bg-pink-100 rounded-full transition active:scale-95"
            >
              <MessageCircle className="w-6 h-6" />
            </button>
            
            <div className="flex items-center gap-2 pl-2 border-l border-pink-200 ml-1">
              <div className="hidden sm:block text-right">
                <div className="text-xs font-bold text-gray-900">{currentUser.name}</div>
                <div className="text-[10px] text-gray-500 font-medium bg-gray-100 px-1.5 rounded inline-block">{currentUser.role}</div>
              </div>
              <button 
                onClick={() => setCurrentUser(null)}
                className="w-8 h-8 rounded-full bg-[#4B0082] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm hover:bg-pink-900 transition"
                title="Logout"
              >
                {currentUser.avatar}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-pink-50 border-b border-pink-200 shadow-sm mb-4 sm:mb-6 overflow-x-auto scrollbar-hide">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex -mb-px space-x-6 sm:space-x-8 min-w-max">
            {menuItems.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative whitespace-nowrap py-3 sm:py-4 px-1 border-b-2 font-medium text-sm transition-all duration-300 ease-in-out
                  ${activeTab === tab.id
                    ? 'border-[#4B0082] text-[#4B0082]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-pink-300'}
                `}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 sm:pb-20">
        {activeTab === 'overview' && <OverviewSection />}
        {activeTab === 'cocoa' && <ProductSection product={ProductType.COCOA} />}
        {activeTab === 'cashew' && <ProductSection product={ProductType.CASHEW} />}
        {activeTab === 'tracking' && <BatchTracking currentUser={currentUser} />}
        {activeTab === 'analytics' && <AnalyticsSection />}
        {activeTab === 'alerts' && <AlertsSection />}
        {activeTab === 'reports' && <ReportsSection />}
        {activeTab === 'users' && <UserManagement />}
        {activeTab === 'upload' && <DataUploadCenter />}
      </main>

      {/* Footer */}
      <footer className="bg-pink-50 border-t border-pink-200 mt-8 sm:mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
             <p>© 2025 OFI (Olam Food Ingredients). All rights reserved.</p>
             <p className="text-xs text-gray-400 mt-1 font-medium">Developed by Kunlex</p>
          </div>
          <p className="mt-2 md:mt-0 italic text-xs sm:text-sm">"To be the most trusted supplier of sustainable cocoa & cashew."</p>
        </div>
      </footer>

      {/* Chat Widget */}
      <AIChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 bg-[#4B0082] text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-[#3a0066] transition-transform hover:scale-105 z-30 active:scale-95"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default App;
