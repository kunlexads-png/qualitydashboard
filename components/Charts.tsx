import React from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, ReferenceLine, ComposedChart
} from 'recharts';

// --- Existing Charts ---

export const MoistureTrendChart = () => {
  const data = [
    { day: 'Mon', value: 7.8, limit: 8.0 },
    { day: 'Tue', value: 7.5, limit: 8.0 },
    { day: 'Wed', value: 7.2, limit: 8.0 },
    { day: 'Thu', value: 6.9, limit: 8.0 },
    { day: 'Fri', value: 7.0, limit: 8.0 },
    { day: 'Sat', value: 7.1, limit: 8.0 },
    { day: 'Sun', value: 7.0, limit: 8.0 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} domain={[6, 9]} />
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <ReferenceLine y={8.0} stroke="#EF4444" strokeDasharray="3 3" label={{ position: 'right', value: 'Max', fill: '#EF4444', fontSize: 10 }} />
        <Area type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorMoisture)" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export const DefectTypeChart = () => {
  const data = [
    { name: 'Moldy', value: 3 },
    { name: 'Slaty', value: 2 },
    { name: 'Insect', value: 1.5 },
    { name: 'Flat', value: 2.5 },
    { name: 'Germinated', value: 1 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
        <XAxis type="number" hide />
        <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} tick={{fill: '#374151', fontSize: 12}} />
        <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none' }} />
        <Bar dataKey="value" fill="#F4A300" radius={[0, 4, 4, 0]} barSize={20} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export const KernelSizeDistribution = () => {
  const data = [
    { name: 'W180', value: 15 },
    { name: 'W210', value: 25 },
    { name: 'W240', value: 30 },
    { name: 'W320', value: 20 },
    { name: 'W450', value: 10 },
  ];
  const COLORS = ['#4B0082', '#6366F1', '#00A36C', '#F4A300', '#EF4444'];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export const DefectForecastChart = () => {
  const data = [
    { day: '-7d', actual: 3.2, predicted: null },
    { day: '-5d', actual: 3.0, predicted: null },
    { day: '-3d', actual: 2.8, predicted: null },
    { day: 'Today', actual: 2.8, predicted: 2.8 },
    { day: '+7d', actual: null, predicted: 2.4 },
    { day: '+14d', actual: null, predicted: 2.1 },
    { day: '+30d', actual: null, predicted: 1.8 },
  ];

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} domain={[0, 5]} unit="%" />
        <Tooltip 
          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
          formatter={(value: number) => [`${value}%`, 'Defect Rate']}
        />
        <Legend wrapperStyle={{ paddingTop: '10px' }}/>
        <ReferenceLine x="Today" stroke="#9CA3AF" strokeDasharray="3 3" label={{ position: 'top', value: 'Today', fill: '#9CA3AF', fontSize: 10 }} />
        <Line 
          name="Historical Data"
          type="monotone" 
          dataKey="actual" 
          stroke="#00A36C" 
          strokeWidth={3} 
          dot={{ r: 4, strokeWidth: 2 }} 
          connectNulls 
        />
        <Line 
          name="AI Prediction"
          type="monotone" 
          dataKey="predicted" 
          stroke="#4B0082" 
          strokeWidth={3} 
          strokeDasharray="5 5" 
          dot={{ r: 4, strokeWidth: 2 }} 
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

// --- Trend Analytics Charts ---

export const DefectRateTrendChart = () => {
  const data = [
    { batch: 'B-001', cocoa: 4.2, cashew: 3.5 },
    { batch: 'B-002', cocoa: 3.8, cashew: 3.2 },
    { batch: 'B-003', cocoa: 3.5, cashew: 3.4 },
    { batch: 'B-004', cocoa: 2.9, cashew: 3.1 },
    { batch: 'B-005', cocoa: 2.5, cashew: 2.8 },
    { batch: 'B-006', cocoa: 2.8, cashew: 2.5 },
    { batch: 'B-007', cocoa: 2.4, cashew: 2.1 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
        <XAxis dataKey="batch" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 10}} />
        <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} unit="%" />
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <Legend />
        <Line type="monotone" dataKey="cocoa" name="Cocoa Defect %" stroke="#4B0082" strokeWidth={2} dot={{r: 3}} />
        <Line type="monotone" dataKey="cashew" name="Cashew Defect %" stroke="#F4A300" strokeWidth={2} dot={{r: 3}} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export const QualityScoreTrendChart = () => {
  const data = [
    { date: 'Mon', score: 88, target: 92 },
    { date: 'Tue', score: 89, target: 92 },
    { date: 'Wed', score: 93, target: 92 },
    { date: 'Thu', score: 94, target: 92 },
    { date: 'Fri', score: 91, target: 92 },
    { date: 'Sat', score: 95, target: 92 },
    { date: 'Sun', score: 96, target: 92 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00A36C" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="#00A36C" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <Legend />
        <Area type="monotone" dataKey="score" name="Quality Score" stroke="#00A36C" fill="url(#colorScore)" strokeWidth={3} />
        <Line type="monotone" dataKey="target" name="Target" stroke="#9CA3AF" strokeDasharray="5 5" strokeWidth={2} dot={false} />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export const RiskTrendChart = () => {
  const data = [
    { week: 'Wk 1', mold: 15, aflatoxin: 2 },
    { week: 'Wk 2', mold: 18, aflatoxin: 3 },
    { week: 'Wk 3', mold: 12, aflatoxin: 1 },
    { week: 'Wk 4', mold: 8, aflatoxin: 0.5 },
    { week: 'Wk 5', mold: 5, aflatoxin: 0 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
        <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} unit="%" />
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <Legend />
        <Area type="monotone" dataKey="mold" name="Mold Risk" stackId="1" stroke="#EF4444" fill="#FECACA" />
        <Area type="monotone" dataKey="aflatoxin" name="Aflatoxin Risk" stackId="1" stroke="#F59E0B" fill="#FDE68A" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export const RegionalQualityTrendChart = () => {
  const data = [
    { month: 'Jan', ZoneA: 92, ZoneB: 88, ZoneC: 85 },
    { month: 'Feb', ZoneA: 93, ZoneB: 89, ZoneC: 87 },
    { month: 'Mar', ZoneA: 94, ZoneB: 88, ZoneC: 88 },
    { month: 'Apr', ZoneA: 91, ZoneB: 90, ZoneC: 86 },
    { month: 'May', ZoneA: 95, ZoneB: 92, ZoneC: 89 },
    { month: 'Jun', ZoneA: 96, ZoneB: 91, ZoneC: 90 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <Legend />
        <Line type="monotone" dataKey="ZoneA" name="Zone A (North)" stroke="#4B0082" strokeWidth={2} dot={{r: 4}} />
        <Line type="monotone" dataKey="ZoneB" name="Zone B (East)" stroke="#0EA5E9" strokeWidth={2} dot={{r: 4}} />
        <Line type="monotone" dataKey="ZoneC" name="Zone C (South)" stroke="#F4A300" strokeWidth={2} dot={{r: 4}} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export const ProcessEfficiencyChart = () => {
  const data = [
    { time: '08:00', efficiency: 85 },
    { time: '10:00', efficiency: 92 },
    { time: '12:00', efficiency: 96 },
    { time: '14:00', efficiency: 94 },
    { time: '16:00', efficiency: 89 },
    { time: '18:00', efficiency: 91 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} unit="%" />
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <Line type="monotone" dataKey="efficiency" name="Efficiency" stroke="#10B981" strokeWidth={3} dot={{r: 4, fill: '#10B981'}} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export const SupplierQualityTrendChart = () => {
  const data = [
    { month: 'Jan', SupA: 96, SupB: 92, SupC: 88 },
    { month: 'Feb', SupA: 95, SupB: 93, SupC: 86 },
    { month: 'Mar', SupA: 97, SupB: 91, SupC: 89 },
    { month: 'Apr', SupA: 94, SupB: 94, SupC: 87 },
    { month: 'May', SupA: 96, SupB: 92, SupC: 90 },
    { month: 'Jun', SupA: 98, SupB: 90, SupC: 91 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <Legend />
        <Line type="monotone" dataKey="SupA" name="Global Sourcing Ltd" stroke="#059669" strokeWidth={2} dot={{r: 4}} />
        <Line type="monotone" dataKey="SupB" name="West African Co-op" stroke="#D97706" strokeWidth={2} dot={{r: 4}} />
        <Line type="monotone" dataKey="SupC" name="Local Aggregators" stroke="#7C3AED" strokeWidth={2} dot={{r: 4}} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export const RiskByRegionChart = () => {
  const data = [
    { name: 'Soubre', risk: 12, quality: 96 },
    { name: 'San Pedro', risk: 18, quality: 92 },
    { name: 'Kumasi', risk: 45, quality: 85 },
    { name: 'Yamoussoukro', risk: 68, quality: 78 },
    { name: 'Dong Nai', risk: 8, quality: 97 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 10}} />
        <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <Legend />
        <Bar dataKey="quality" name="Quality Score" fill="#059669" radius={[4, 4, 0, 0]} />
        <Bar dataKey="risk" name="Risk Score" fill="#EF4444" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};