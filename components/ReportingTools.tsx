
import React, { useState } from 'react';
import { 
  FileText, Download, FileSpreadsheet, Calendar, 
  Brain, CheckCircle2, Share2, Printer, Loader2
} from 'lucide-react';
import { generateExecutiveSummary } from '../services/geminiService';

type Timeframe = 'Daily' | 'Weekly' | 'Monthly';

const ReportingTools: React.FC = () => {
  const [timeframe, setTimeframe] = useState<Timeframe>('Weekly');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    const summary = await generateExecutiveSummary(timeframe);
    setAiSummary(summary);
    setIsGenerating(false);
  };

  const handleDownloadCSV = (reportType: string) => {
    // Comprehensive Mock Data for Export
    const headers = ['Batch ID', 'Date', 'Supplier', 'Product', 'Region', 'Quality Score', 'Moisture (%)', 'Status', 'Defects'];
    const rows = [
      ['CI-2024-882', '2025-05-14', 'Kouame Plantation Co-op', 'Cocoa', 'Soubre', '94.5', '7.2', 'PASS', 'Slate: 1%'],
      ['CI-2024-885', '2025-05-14', 'Yamoussoukro Aggregators', 'Cashew', 'Yamoussoukro', '78.2', '9.1', 'FLAGGED', 'Spotted: 12%'],
      ['GH-2024-104', '2025-05-13', 'Ashanti Gold Farms', 'Cocoa', 'Kumasi', '65.0', '14.5', 'FAIL', 'Mold: 15%'],
      ['VN-2024-442', '2025-05-13', 'Dong Nai Processors', 'Cashew', 'Dong Nai', '96.0', '4.5', 'PASS', 'None'],
      ['CI-2024-880', '2025-05-12', 'San Pedro Alliance', 'Cocoa', 'San Pedro', '88.5', '7.6', 'PASS', 'Flat beans: 4%'],
      ['GH-2024-101', '2025-05-11', 'Kumasi Collective', 'Cocoa', 'Kumasi', '91.2', '7.4', 'PASS', 'None'],
      ['VN-2024-440', '2025-05-10', 'Vietnam Cashew Co.', 'Cashew', 'Binh Phuoc', '93.5', '4.8', 'PASS', 'Broken: 3%'],
      ['CI-2024-878', '2025-05-09', 'Abidjan Traders', 'Cocoa', 'Abidjan', '82.0', '8.1', 'FLAGGED', 'Germinated: 2%'],
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `OFI_${reportType.replace(/\s+/g, '_')}_${timeframe}_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPDF = (reportType: string) => {
    // Triggers the browser print dialog, which allows saving as PDF.
    // In a real production app, this might fetch a generated PDF blob from the backend.
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in print:space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 print:hidden">
        <div>
          <h2 className="text-xl font-bold text-[#1A1A1A]">Reporting & Export Tools</h2>
          <p className="text-sm text-gray-500 mt-1">Generate executive summaries and export data for external analysis.</p>
        </div>
        
        <div className="bg-white p-1 rounded-lg border border-gray-200 flex shadow-sm">
           {(['Daily', 'Weekly', 'Monthly'] as const).map((t) => (
             <button
               key={t}
               onClick={() => { setTimeframe(t); setAiSummary(null); }}
               className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                 timeframe === t 
                   ? 'bg-[#4B0082] text-white shadow' 
                   : 'text-gray-600 hover:bg-gray-50'
               }`}
             >
               {t}
             </button>
           ))}
        </div>
      </div>

      {/* AI Executive Summary */}
      <div className="bg-gradient-to-br from-indigo-50 to-pink-50 rounded-xl border border-indigo-100 p-6 shadow-sm print:border-none print:p-0 print:shadow-none">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-[#4B0082] flex items-center gap-2">
            <Brain className="w-5 h-5" /> AI Executive Summary ({timeframe})
          </h3>
          {!aiSummary && !isGenerating && (
             <button 
               onClick={handleGenerateSummary}
               className="px-4 py-2 bg-[#4B0082] text-white text-xs font-bold rounded-lg hover:bg-[#3a0066] transition shadow-sm flex items-center gap-2 print:hidden"
             >
               <Brain className="w-3 h-3" /> Generate Insight
             </button>
          )}
        </div>

        {isGenerating ? (
          <div className="py-8 flex flex-col items-center justify-center text-gray-500">
             <Loader2 className="w-8 h-8 animate-spin text-[#4B0082] mb-3" />
             <p className="text-sm">Analyzing {timeframe.toLowerCase()} data trends...</p>
          </div>
        ) : aiSummary ? (
          <div className="prose prose-sm max-w-none">
            <div className="bg-white/60 p-4 rounded-lg border border-white/50 text-gray-800 leading-relaxed whitespace-pre-line shadow-sm print:border-none print:p-0 print:bg-transparent">
              {aiSummary}
            </div>
            <div className="flex justify-end gap-2 mt-3 print:hidden">
               <button className="text-xs flex items-center gap-1 text-gray-500 hover:text-[#4B0082]">
                 <Share2 className="w-3 h-3" /> Share
               </button>
               <button onClick={() => window.print()} className="text-xs flex items-center gap-1 text-gray-500 hover:text-[#4B0082]">
                 <Printer className="w-3 h-3" /> Print
               </button>
            </div>
          </div>
        ) : (
          <div className="py-6 text-center text-gray-500 bg-white/40 rounded-lg border border-dashed border-gray-300 print:hidden">
            <p className="text-sm">Click "Generate Insight" to create an AI-powered summary for this timeframe.</p>
          </div>
        )}
      </div>

      {/* Available Reports Grid */}
      <h3 className="font-bold text-gray-800 flex items-center gap-2 mt-8 print:hidden">
        <FileText className="w-5 h-5 text-gray-600" /> Available Reports
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:hidden">
        {[
          { 
            title: 'Quality Compliance Report', 
            desc: 'Detailed breakdown of pass/fail rates, defects, and grade distribution.',
            type: 'Quality Compliance'
          },
          { 
            title: 'Defect Analysis Log', 
            desc: 'Granular list of all identified defects by batch and image evidence.',
            type: 'Defect Analysis'
          },
          { 
            title: 'Supplier Performance', 
            desc: 'Ranking of suppliers based on quality scores, consistency, and risk.',
            type: 'Supplier Performance'
          },
          { 
            title: 'Environmental Audit', 
            desc: 'Logs of warehouse temperature, humidity, and transport conditions.',
            type: 'Environmental Audit'
          },
          { 
            title: 'Batch Traceability Ledger', 
            desc: 'Full history of all batches from farm origin to current status.',
            type: 'Traceability Ledger'
          },
          { 
            title: 'Machine Health Status', 
            desc: 'Maintenance logs, vibration analysis, and efficiency metrics.',
            type: 'Machine Health'
          }
        ].map((report, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-48">
            <div>
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-pink-50 text-[#4B0082] rounded-lg">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{timeframe}</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-1">{report.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{report.desc}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-4">
              <button 
                onClick={() => handleDownloadPDF(report.type)}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-gray-200 text-gray-600 text-xs font-medium hover:bg-gray-50 transition"
              >
                <Download className="w-3.5 h-3.5" /> PDF
              </button>
              <button 
                onClick={() => handleDownloadCSV(report.type)}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#4B0082] text-white border border-[#4B0082] text-xs font-medium hover:bg-[#3a0066] transition"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" /> CSV
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportingTools;
