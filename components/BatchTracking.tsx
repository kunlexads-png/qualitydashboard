
import React, { useState } from 'react';
import { 
  Search, CheckCircle, XCircle, AlertTriangle, 
  ChevronDown, ChevronUp, MapPin, Calendar, Brain,
  FileText, Download, Microscope, Wrench, PlusCircle, Save
} from 'lucide-react';
import { Batch, BatchStatus, ProductType, User } from '../types';
import TraceabilityTimeline from './TraceabilityTimeline';

const MOCK_BATCHES: Batch[] = [
  {
    id: 'CI-2024-882',
    supplier: 'Kouame Plantation Co-op',
    region: 'Soubre, Ivory Coast',
    date: '2025-05-14',
    product: ProductType.COCOA,
    qualityScore: 94.5,
    moisture: 7.2,
    defects: ['Slate: 1%', 'Mold: 0%'],
    aiComments: 'Excellent fermentation levels. Moisture content ideal for immediate processing. Low defect rate.',
    status: 'PASS'
  },
  {
    id: 'CI-2024-885',
    supplier: 'Yamoussoukro Aggregators',
    region: 'Yamoussoukro, Ivory Coast',
    date: '2025-05-14',
    product: ProductType.CASHEW,
    qualityScore: 78.2,
    moisture: 9.1,
    defects: ['Spotted: 12%', 'Insect: 3%'],
    aiComments: 'High moisture detected. Risk of mold development if not dried immediately. High percentage of spotted kernels.',
    rootCause: 'Moisture is high because drying time was too short at the aggregation center.',
    correctiveAction: 'Increase drying time immediately to prevent mold growth. Segregate this batch for additional testing.',
    status: 'FLAGGED'
  },
  {
    id: 'GH-2024-104',
    supplier: 'Ashanti Gold Farms',
    region: 'Kumasi, Ghana',
    date: '2025-05-13',
    product: ProductType.COCOA,
    qualityScore: 65.0,
    moisture: 14.5,
    defects: ['Mold: 15%', 'Germinated: 5%'],
    aiComments: 'Critical quality failure. High mold count exceeds safety thresholds. Recommended for rejection.',
    rootCause: 'Defect spike likely due to rain impact during transport without proper covering.',
    correctiveAction: 'Reject batch to prevent cross-contamination. Change supplier mix for next procurement cycle if repeated.',
    status: 'FAIL'
  },
  {
    id: 'VN-2024-442',
    supplier: 'Dong Nai Cashew Processors',
    region: 'Dong Nai, Vietnam',
    date: '2025-05-13',
    product: ProductType.CASHEW,
    qualityScore: 96.0,
    moisture: 4.5,
    defects: ['None significant'],
    aiComments: 'Premium grade W320 kernels. Uniform color and size. Excellent export quality.',
    status: 'PASS'
  },
  {
    id: 'CI-2024-880',
    supplier: 'San Pedro Alliance',
    region: 'San Pedro, Ivory Coast',
    date: '2025-05-12',
    product: ProductType.COCOA,
    qualityScore: 88.5,
    moisture: 7.6,
    defects: ['Flat beans: 4%'],
    aiComments: 'Good quality batch. Slightly higher count of flat beans but within acceptable Grade B limits.',
    correctiveAction: 'Process as Grade B. Monitor roasting parameters closely.',
    status: 'PASS'
  }
];

interface BatchTrackingProps {
  currentUser?: User;
}

const BatchTracking: React.FC<BatchTrackingProps> = ({ currentUser }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | BatchStatus>('ALL');
  const [expandedBatch, setExpandedBatch] = useState<string | null>(null);
  const [showEntryForm, setShowEntryForm] = useState(false);

  const filteredBatches = MOCK_BATCHES.filter(batch => {
    const matchesSearch = 
      batch.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      batch.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      batch.region.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = statusFilter === 'ALL' || batch.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: BatchStatus) => {
    switch (status) {
      case 'PASS': return 'bg-green-100 text-green-700 border-green-200';
      case 'FAIL': return 'bg-red-100 text-red-700 border-red-200';
      case 'FLAGGED': return 'bg-orange-100 text-orange-700 border-orange-200';
    }
  };

  const getStatusIcon = (status: BatchStatus) => {
    switch (status) {
      case 'PASS': return <CheckCircle className="w-4 h-4" />;
      case 'FAIL': return <XCircle className="w-4 h-4" />;
      case 'FLAGGED': return <AlertTriangle className="w-4 h-4" />;
    }
  };

  // Permission Checks
  const canEnterData = currentUser?.role === 'QUALITY_OFFICER' || currentUser?.role === 'ADMIN';
  const canApprove = currentUser?.role === 'MANAGER' || currentUser?.role === 'ADMIN';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#1A1A1A]">Batch-Level Quality Tracking</h2>
          <p className="text-sm text-gray-500 mt-1">Detailed ledger of incoming deliveries and AI quality assessments.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto items-center">
          {canEnterData && (
            <button 
              onClick={() => setShowEntryForm(!showEntryForm)}
              className="w-full sm:w-auto px-4 py-2 bg-[#4B0082] text-white rounded-lg shadow-sm hover:bg-[#3a0066] transition text-sm font-medium flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" /> Enter Lab Data
            </button>
          )}

          <div className="relative flex-1 sm:min-w-[250px] w-full">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search Batch ID, Supplier..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4B0082] focus:border-transparent"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto w-full sm:w-auto">
             {(['ALL', 'PASS', 'FLAGGED', 'FAIL'] as const).map(status => (
               <button
                 key={status}
                 onClick={() => setStatusFilter(status)}
                 className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                   statusFilter === status 
                     ? 'bg-[#4B0082] text-white border-[#4B0082]' 
                     : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                 }`}
               >
                 {status}
               </button>
             ))}
          </div>
        </div>
      </div>

      {/* Mock Data Entry Form for Quality Officers */}
      {showEntryForm && (
        <div className="bg-pink-50 p-6 rounded-xl border border-pink-200 animate-fade-in shadow-inner">
           <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
             <Microscope className="w-5 h-5 text-[#4B0082]" /> New Batch Data Entry
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             <input type="text" placeholder="Batch ID" className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm" />
             <input type="number" placeholder="Moisture %" className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm" />
             <select className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm">
               <option>Cocoa</option>
               <option>Cashew</option>
             </select>
             <button 
                onClick={() => { setShowEntryForm(false); alert("Data simulated saved."); }}
                className="bg-green-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-green-700 flex items-center justify-center gap-2"
             >
               <Save className="w-4 h-4" /> Save Record
             </button>
           </div>
           <p className="text-xs text-gray-500 mt-2 italic">* Authorized Quality Officer Entry Mode Active</p>
        </div>
      )}

      {/* Batch List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Desktop Table Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <div className="col-span-2">Batch ID</div>
          <div className="col-span-3">Supplier / Location</div>
          <div className="col-span-2">Date</div>
          <div className="col-span-2">Quality Score</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-1 text-center">Action</div>
        </div>

        <div className="divide-y divide-gray-100">
          {filteredBatches.map((batch) => (
            <div key={batch.id} className="transition-colors hover:bg-gray-50">
              {/* Row Main Content */}
              <div 
                className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center cursor-pointer"
                onClick={() => setExpandedBatch(expandedBatch === batch.id ? null : batch.id)}
              >
                {/* Mobile: Top Row with ID and Status */}
                <div className="md:hidden flex justify-between items-center mb-2 md:mb-0">
                  <span className="font-bold text-[#4B0082]">{batch.id}</span>
                  <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold border ${getStatusColor(batch.status)}`}>
                    {getStatusIcon(batch.status)} {batch.status}
                  </span>
                </div>

                {/* Desktop ID */}
                <div className="hidden md:block col-span-2 font-bold text-[#4B0082]">{batch.id}</div>

                {/* Supplier & Region */}
                <div className="col-span-3">
                  <div className="font-medium text-gray-900">{batch.supplier}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {batch.region}
                  </div>
                </div>

                {/* Date */}
                <div className="col-span-2 text-sm text-gray-600 flex items-center gap-2">
                   <Calendar className="w-4 h-4 text-gray-400 md:hidden" />
                   {batch.date}
                </div>

                {/* Quality Score */}
                <div className="col-span-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden max-w-[80px]">
                      <div 
                        className={`h-full ${
                          batch.qualityScore >= 90 ? 'bg-green-500' : 
                          batch.qualityScore >= 75 ? 'bg-orange-500' : 'bg-red-500'
                        }`} 
                        style={{ width: `${batch.qualityScore}%` }} 
                      />
                    </div>
                    <span className="text-sm font-bold">{batch.qualityScore}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Moisture: {batch.moisture}%</div>
                </div>

                {/* Desktop Status */}
                <div className="hidden md:block col-span-2">
                   <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusColor(batch.status)}`}>
                    {getStatusIcon(batch.status)} {batch.status}
                  </span>
                </div>

                {/* Expand Toggle */}
                <div className="col-span-1 flex justify-center">
                  <button className="p-1 hover:bg-gray-200 rounded-full transition">
                    {expandedBatch === batch.id ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
                  </button>
                </div>
              </div>

              {/* Expanded Details */}
              {expandedBatch === batch.id && (
                <div className="bg-pink-50/50 p-4 md:p-6 border-t border-gray-100 animate-fade-in cursor-default">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left: Quality Breakdown */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#4B0082]" /> Quality Results
                      </h4>
                      <div className="bg-white p-4 rounded-lg border border-pink-100 shadow-sm">
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-xs text-gray-500">Moisture Content</p>
                            <p className="font-semibold text-gray-900">{batch.moisture}%</p>
                          </div>
                           <div>
                            <p className="text-xs text-gray-500">Defect Rate</p>
                            <p className="font-semibold text-gray-900">
                              {batch.defects.length > 0 && !batch.defects[0].includes('None') ? 'Detected' : 'Low'}
                            </p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-2">Detailed Defects:</p>
                          <div className="flex flex-wrap gap-2">
                            {batch.defects.map((defect, i) => (
                              <span key={i} className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded border border-red-100">
                                {defect}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: AI Analysis */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                        <Brain className="w-4 h-4 text-[#4B0082]" /> AI Analysis & Manager Decision
                      </h4>
                      <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100 text-sm text-indigo-900 leading-relaxed shadow-sm">
                        <p className="mb-2">"{batch.aiComments}"</p>
                        
                        {batch.rootCause && (
                          <div className="mt-3 p-3 bg-white/70 rounded border border-indigo-100">
                            <p className="text-xs font-bold text-[#4B0082] uppercase flex items-center gap-1 mb-1">
                              <Microscope className="w-3 h-3" /> Root Cause Analysis
                            </p>
                            <p className="font-medium text-gray-800">{batch.rootCause}</p>
                          </div>
                        )}

                        {batch.correctiveAction && (
                          <div className="mt-2 p-3 bg-blue-50 rounded border border-blue-100">
                            <p className="text-xs font-bold text-blue-800 uppercase flex items-center gap-1 mb-1">
                              <Wrench className="w-3 h-3" /> Recommended Action
                            </p>
                            <p className="font-medium text-gray-800">{batch.correctiveAction}</p>
                          </div>
                        )}
                        
                        {/* Manager Approval Buttons */}
                        {canApprove && (
                          <div className="mt-4 flex gap-2 pt-2 border-t border-indigo-200">
                            <button className="flex-1 bg-green-600 text-white py-1.5 rounded-md text-xs font-bold hover:bg-green-700 transition">
                              Approve for Processing
                            </button>
                            <button className="flex-1 bg-red-600 text-white py-1.5 rounded-md text-xs font-bold hover:bg-red-700 transition">
                              Reject Batch
                            </button>
                          </div>
                        )}
                        {!canApprove && (
                          <p className="text-xs text-gray-500 mt-3 italic">
                            * Only Managers can approve/reject based on AI analysis.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <TraceabilityTimeline />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BatchTracking;
