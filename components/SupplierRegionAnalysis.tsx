import React from 'react';
import { 
  Trophy, Map, TrendingUp, AlertTriangle, Activity, 
  ArrowUpRight, ArrowDownRight, ShieldCheck, Globe, Factory
} from 'lucide-react';
import { SupplierQualityTrendChart, RegionalQualityTrendChart, RiskByRegionChart } from './Charts';
import { SupplierProfile } from '../types';

const MOCK_SUPPLIERS: SupplierProfile[] = [
  { id: '1', name: 'Dong Nai Processors', region: 'Vietnam', gradeScore: 97.0, consistencyIndex: 99, riskScore: 8, status: 'Preferred' },
  { id: '2', name: 'Kouame Plantation Co-op', region: 'Ivory Coast', gradeScore: 96.5, consistencyIndex: 98, riskScore: 12, status: 'Preferred' },
  { id: '3', name: 'San Pedro Alliance', region: 'Ivory Coast', gradeScore: 92.0, consistencyIndex: 94, riskScore: 18, status: 'Active' },
  { id: '4', name: 'Ashanti Gold Farms', region: 'Ghana', gradeScore: 85.5, consistencyIndex: 82, riskScore: 45, status: 'Under Review' },
  { id: '5', name: 'Yamoussoukro Aggregators', region: 'Ivory Coast', gradeScore: 78.2, consistencyIndex: 75, riskScore: 68, status: 'Under Review' },
];

const SupplierRegionAnalysis: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Top Level Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Performer Card */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-5 rounded-xl border border-emerald-100 shadow-sm flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-white p-2 rounded-full shadow-sm text-emerald-600">
                <Trophy className="w-5 h-5" />
              </div>
              <span className="text-sm font-bold text-emerald-800 uppercase tracking-wide">Top Performer</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Dong Nai Processors</h3>
            <p className="text-sm text-emerald-700 font-medium mt-1">Consistency Index: 99/100</p>
          </div>
          <div className="text-right">
             <span className="text-3xl font-bold text-emerald-600">97.0</span>
             <p className="text-xs text-emerald-600/70 uppercase font-bold">Grade Score</p>
          </div>
        </div>

        {/* High Risk Area Card */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 p-5 rounded-xl border border-red-100 shadow-sm flex items-center justify-between">
          <div>
             <div className="flex items-center gap-2 mb-2">
              <div className="bg-white p-2 rounded-full shadow-sm text-red-600">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <span className="text-sm font-bold text-red-800 uppercase tracking-wide">High Risk Detected</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Yamoussoukro Region</h3>
            <p className="text-sm text-red-700 font-medium mt-1">Risk Score: 68 (High)</p>
          </div>
           <div className="text-right">
             <span className="text-3xl font-bold text-red-600">78.2</span>
             <p className="text-xs text-red-600/70 uppercase font-bold">Avg Quality</p>
          </div>
        </div>
      </div>

      {/* Row 2: Supplier Table & Risk Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Supplier Leaderboard */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-5">
            <Factory className="w-5 h-5 text-[#4B0082]" /> Supplier Performance Leaderboard
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>
                  <th className="px-4 py-3 rounded-l-lg">Supplier</th>
                  <th className="px-4 py-3">Region</th>
                  <th className="px-4 py-3 text-center">Grade Score</th>
                  <th className="px-4 py-3 text-center">Consistency</th>
                  <th className="px-4 py-3 text-center">Risk Score</th>
                  <th className="px-4 py-3 rounded-r-lg text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {MOCK_SUPPLIERS.map((supplier, idx) => (
                  <tr key={supplier.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 font-medium text-gray-900 flex items-center gap-2">
                      <span className={`text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full ${idx < 3 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-500'}`}>
                        {idx + 1}
                      </span>
                      {supplier.name}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{supplier.region}</td>
                    <td className="px-4 py-3 text-center font-bold text-[#4B0082]">{supplier.gradeScore}</td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${supplier.consistencyIndex > 90 ? 'bg-green-500' : 'bg-orange-500'}`} 
                            style={{ width: `${supplier.consistencyIndex}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{supplier.consistencyIndex}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${
                        supplier.riskScore < 20 ? 'bg-green-100 text-green-700' : 
                        supplier.riskScore < 50 ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {supplier.riskScore}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                       <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                         supplier.status === 'Preferred' ? 'bg-purple-100 text-purple-700' :
                         supplier.status === 'Active' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                       }`}>
                         {supplier.status}
                       </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Regional Risk Analysis */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
           <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-indigo-500" /> Regional Risk Map
          </h3>
          <p className="text-xs text-gray-500 mb-4">Risk Score vs Quality by major sourcing region.</p>
          <RiskByRegionChart />
        </div>
      </div>

      {/* Row 3: Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
           <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Map className="w-5 h-5 text-indigo-500" /> Regional Quality Trends
              </h3>
           </div>
           <RegionalQualityTrendChart />
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
           <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" /> Supplier Trend Comparison
              </h3>
           </div>
           <SupplierQualityTrendChart />
        </div>
      </div>
    </div>
  );
};

export default SupplierRegionAnalysis;