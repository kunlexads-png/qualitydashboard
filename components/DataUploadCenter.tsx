
import React, { useState, useRef } from 'react';
import { 
  UploadCloud, FileSpreadsheet, Image as ImageIcon, Trash2, 
  CheckCircle, AlertCircle, FileText, Download, X, Loader2, Database
} from 'lucide-react';

// OFI Theme Colors
const COLORS = {
  primaryGreen: '#008738',
  primaryBrown: '#5B3A29',
  bgCream: '#F7F5F0',
  white: '#FFFFFF',
  error: '#DC2626',
  success: '#16A34A'
};

type UploadSection = 'IMAGE' | 'CSV_QUALITY' | 'BATCH_INFO';
type UploadStatus = 'IDLE' | 'UPLOADING' | 'COMPLETED' | 'ERROR';

interface CsvPreviewRow {
  [key: string]: string;
}

const DataUploadCenter: React.FC = () => {
  const [activeSection, setActiveSection] = useState<UploadSection>('IMAGE');
  
  // --- Image State ---
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [imageStatus, setImageStatus] = useState<UploadStatus>('IDLE');
  
  // --- CSV Quality State ---
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [csvPreview, setCsvPreview] = useState<CsvPreviewRow[]>([]);
  const [csvErrors, setCsvErrors] = useState<string[]>([]);
  const [csvStatus, setCsvStatus] = useState<UploadStatus>('IDLE');

  // --- Batch Info State ---
  const [batchFile, setBatchFile] = useState<File | null>(null);
  const [batchStatus, setBatchStatus] = useState<UploadStatus>('IDLE');
  const [batchErrors, setBatchErrors] = useState<string[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Image Handlers ---
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files) as File[];
      const totalFiles = images.length + newFiles.length;

      if (totalFiles > 20) {
        alert("Maximum 20 images allowed per batch.");
        return;
      }

      const newPreviews = newFiles.map(file => URL.createObjectURL(file));
      setImages(prev => [...prev, ...newFiles]);
      setImagePreviews(prev => [...prev, ...newPreviews]);
      setImageStatus('IDLE');
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...images];
    const newPreviews = [...imagePreviews];
    newImages.splice(index, 1);
    newPreviews.splice(index, 1);
    setImages(newImages);
    setImagePreviews(newPreviews);
  };

  const submitImages = () => {
    if (images.length === 0) return;
    setImageStatus('UPLOADING');
    setTimeout(() => {
      setImageStatus('COMPLETED');
    }, 2000);
  };

  // --- CSV Handlers ---
  const parseCSV = (text: string) => {
    const lines = text.split('\n').filter(line => line.trim() !== '');
    if (lines.length < 2) return [];

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    const requiredHeaders = ['batch_id', 'moisture', 'defects', 'supplier'];
    const missingHeaders = requiredHeaders.filter(h => !headers.includes(h));

    if (missingHeaders.length > 0) {
      setCsvErrors([`Missing required columns: ${missingHeaders.join(', ')}`]);
      return [];
    }

    const previewData: CsvPreviewRow[] = [];
    const errors: string[] = [];

    // Preview first 5 rows
    lines.slice(1, 6).forEach((line, idx) => {
      const values = line.split(',');
      const row: CsvPreviewRow = {};
      
      headers.forEach((header, i) => {
        row[header] = values[i]?.trim() || '';
      });

      // Basic Validation Logic
      if (!row['batch_id']) errors.push(`Row ${idx + 1}: Missing Batch ID`);
      if (isNaN(parseFloat(row['moisture']))) errors.push(`Row ${idx + 1}: Invalid Moisture value`);

      previewData.push(row);
    });

    setCsvErrors(errors);
    return previewData;
  };

  const handleCSVSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCsvFile(file);
      setCsvStatus('IDLE');
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        const data = parseCSV(text);
        setCsvPreview(data);
      };
      reader.readAsText(file);
    }
  };

  const submitCSV = () => {
    if (csvErrors.length > 0) return;
    setCsvStatus('UPLOADING');
    setTimeout(() => setCsvStatus('COMPLETED'), 1500);
  };

  const downloadQualityTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8,batch_id,moisture,defects,supplier\nCI-2024-882,7.2,Slate: 1% | Mold: 0%,Kouame Plantation Co-op\nCI-2024-885,9.1,Spotted: 12%,Yamoussoukro Aggregators";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "OFI_Quality_Records_Template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- Batch Handlers ---
  const handleBatchSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBatchFile(file);
      setBatchStatus('IDLE');
      setBatchErrors([]); // Reset errors
      // Simulate validation
      if (file.size > 5000000) {
        setBatchErrors(["File too large (Max 5MB)"]);
      }
    }
  };

  const submitBatch = () => {
    if (batchErrors.length > 0 || !batchFile) return;
    setBatchStatus('UPLOADING');
    setTimeout(() => setBatchStatus('COMPLETED'), 1500);
  };

  const downloadBatchTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8,Batch ID,Product Type,Supplier,Location,Delivery Date,Quantity (kg)\nSAMPLE-001,Cocoa,Kouame Farms,Soubre,2025-01-01,5000";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "OFI_Batch_Template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-fade-in pb-12">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold" style={{ color: COLORS.primaryBrown }}>Data Upload Center</h2>
        <p className="text-sm text-gray-500 mt-1">Centralized portal for submitting quality data, imagery, and batch logs.</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        {[
          { id: 'IMAGE', label: 'Image Upload', icon: ImageIcon, desc: 'Beans & Defect Photos' },
          { id: 'CSV_QUALITY', label: 'Quality Records', icon: FileSpreadsheet, desc: 'Lab Results CSV' },
          { id: 'BATCH_INFO', label: 'Batch Information', icon: Database, desc: 'Logistics Data' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveSection(tab.id as UploadSection); }}
            className={`flex-1 p-4 rounded-xl border-2 text-left transition-all ${
              activeSection === tab.id 
                ? 'bg-white shadow-md' 
                : 'bg-transparent border-transparent hover:bg-white/50'
            }`}
            style={{ 
              borderColor: activeSection === tab.id ? COLORS.primaryGreen : 'transparent',
              color: activeSection === tab.id ? COLORS.primaryGreen : COLORS.primaryBrown 
            }}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${activeSection === tab.id ? 'bg-green-100' : 'bg-gray-100'}`}>
                <tab.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm">{tab.label}</h3>
                <p className="text-xs opacity-70">{tab.desc}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden" style={{ backgroundColor: COLORS.bgCream }}>
        
        {/* --- SECTION 1: IMAGE UPLOAD --- */}
        {activeSection === 'IMAGE' && (
          <div className="p-6 md:p-8">
            <div 
              className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center bg-white hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="p-4 rounded-full bg-green-50 mb-4">
                <UploadCloud className="w-8 h-8" style={{ color: COLORS.primaryGreen }} />
              </div>
              <h3 className="text-lg font-bold text-gray-700">Drag & Drop or Click to Upload</h3>
              <p className="text-sm text-gray-500 mt-1">Supported: JPG, PNG, JPEG (Max 20 images)</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                multiple 
                accept="image/png, image/jpeg, image/jpg" 
                onChange={handleImageSelect}
              />
            </div>

            {/* Preview Grid */}
            {images.length > 0 && (
              <div className="mt-8">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-gray-800">Upload Queue ({images.length}/20)</h4>
                  <button onClick={() => {setImages([]); setImagePreviews([]);}} className="text-xs text-red-600 font-medium hover:underline">Clear All</button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
                  {imagePreviews.map((src, idx) => (
                    <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                      <img src={src} alt="Preview" className="w-full h-full object-cover" />
                      <button 
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 p-1 bg-white/80 rounded-full text-red-600 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-8 flex justify-end gap-3">
              {imageStatus === 'IDLE' && (
                <button 
                  onClick={submitImages}
                  disabled={images.length === 0}
                  className="px-6 py-2 text-white font-bold rounded-lg shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: COLORS.primaryGreen }}
                >
                  Process with Computer Vision
                </button>
              )}
              {imageStatus === 'UPLOADING' && (
                 <button disabled className="px-6 py-2 bg-gray-300 text-gray-600 font-bold rounded-lg flex items-center gap-2">
                   <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
                 </button>
              )}
              {imageStatus === 'COMPLETED' && (
                <div className="flex items-center gap-2 text-green-700 font-bold bg-green-100 px-4 py-2 rounded-lg">
                  <CheckCircle className="w-5 h-5" /> Upload Complete
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- SECTION 2: CSV UPLOAD --- */}
        {activeSection === 'CSV_QUALITY' && (
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-start mb-6">
               <div>
                 <h3 className="font-bold text-lg" style={{ color: COLORS.primaryBrown }}>Upload Quality Records</h3>
                 <p className="text-sm text-gray-500">Import lab results and defect analysis via CSV.</p>
               </div>
               <button 
                 onClick={downloadQualityTemplate}
                 className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-medium text-gray-600 hover:bg-white transition"
               >
                 <Download className="w-3.5 h-3.5" /> Download Template
               </button>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
              {/* File Input */}
              <div className="flex-1">
                 <p className="text-sm text-gray-600 mb-4">
                   Ensure your CSV contains the following headers: <code className="bg-gray-200 px-1 rounded">batch_id</code>, <code className="bg-gray-200 px-1 rounded">moisture</code>, <code className="bg-gray-200 px-1 rounded">defects</code>, <code className="bg-gray-200 px-1 rounded">supplier</code>.
                 </p>
                 
                 <div className="relative">
                   <input 
                     type="file" 
                     accept=".csv"
                     onChange={handleCSVSelect}
                     className="block w-full text-sm text-gray-500
                       file:mr-4 file:py-2 file:px-4
                       file:rounded-lg file:border-0
                       file:text-sm file:font-semibold
                       file:bg-[#008738] file:text-white
                       hover:file:bg-[#00682b] cursor-pointer"
                   />
                 </div>

                 {csvErrors.length > 0 && (
                   <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                     <h5 className="font-bold text-red-800 flex items-center gap-2 text-sm mb-2">
                       <AlertCircle className="w-4 h-4" /> Validation Errors
                     </h5>
                     <ul className="list-disc list-inside text-xs text-red-700 space-y-1">
                       {csvErrors.map((err, i) => <li key={i}>{err}</li>)}
                     </ul>
                   </div>
                 )}
              </div>

              {/* Preview Table */}
              <div className="flex-[2] bg-white rounded-lg border border-gray-200 p-4">
                 <h4 className="font-bold text-sm text-gray-600 mb-3 flex items-center gap-2">
                   <FileText className="w-4 h-4" /> Data Preview (First 5 Rows)
                 </h4>
                 {csvPreview.length > 0 ? (
                   <div className="overflow-x-auto">
                     <table className="w-full text-xs text-left">
                       <thead className="bg-gray-50 text-gray-500 uppercase">
                         <tr>
                           {Object.keys(csvPreview[0]).map(key => (
                             <th key={key} className="px-3 py-2 border-b">{key}</th>
                           ))}
                         </tr>
                       </thead>
                       <tbody>
                         {csvPreview.map((row, idx) => (
                           <tr key={idx} className="border-b last:border-0 hover:bg-gray-50">
                              {Object.values(row).map((val, i) => (
                                <td key={i} className="px-3 py-2 text-gray-800">{val}</td>
                              ))}
                           </tr>
                         ))}
                       </tbody>
                     </table>
                   </div>
                 ) : (
                   <div className="h-32 flex items-center justify-center text-gray-400 text-sm italic">
                     No file loaded or empty data.
                   </div>
                 )}
              </div>
            </div>

             <div className="mt-8 flex justify-end border-t border-gray-200 pt-4">
                {csvStatus === 'IDLE' && (
                  <button 
                    onClick={submitCSV}
                    disabled={!csvFile || csvErrors.length > 0}
                    className="px-6 py-2 text-white font-bold rounded-lg shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: COLORS.primaryGreen }}
                  >
                    Sync to Database
                  </button>
                )}
                {csvStatus === 'UPLOADING' && (
                  <button disabled className="px-6 py-2 bg-gray-300 text-gray-600 font-bold rounded-lg flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Validating & Syncing...
                  </button>
                )}
                 {csvStatus === 'COMPLETED' && (
                  <div className="flex items-center gap-2 text-green-700 font-bold bg-green-100 px-4 py-2 rounded-lg">
                    <CheckCircle className="w-5 h-5" /> Sync Successful
                  </div>
                )}
             </div>
          </div>
        )}

        {/* --- SECTION 3: BATCH INFO UPLOAD --- */}
        {activeSection === 'BATCH_INFO' && (
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-start mb-6">
               <div>
                 <h3 className="font-bold text-lg" style={{ color: COLORS.primaryBrown }}>Batch Information Import</h3>
                 <p className="text-sm text-gray-500">Upload logistical data for new shipments (JSON, XLSX, CSV).</p>
               </div>
               <button 
                 onClick={downloadBatchTemplate}
                 className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-medium text-gray-600 hover:bg-white transition"
               >
                 <Download className="w-3.5 h-3.5" /> Download Template
               </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center">
               <div className="p-3 bg-amber-50 rounded-full mb-3">
                 <Database className="w-6 h-6 text-amber-600" />
               </div>
               <input 
                  type="file" 
                  accept=".csv, .xlsx, .json"
                  onChange={handleBatchSelect}
                  className="block w-full max-w-xs text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-xs file:font-semibold
                    file:bg-amber-100 file:text-amber-800
                    hover:file:bg-amber-200 cursor-pointer mx-auto"
                />
                <p className="text-xs text-gray-400 mt-2">Required fields: Batch ID, Product Type, Location, Quantity</p>

                {batchFile && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded">
                    <FileText className="w-3 h-3" /> {batchFile.name} ({(batchFile.size / 1024).toFixed(1)} KB)
                  </div>
                )}
            </div>
            
            <div className="mt-8 flex justify-center">
               {batchStatus === 'IDLE' && (
                  <button 
                    onClick={submitBatch}
                    disabled={!batchFile}
                    className="w-full md:w-auto px-12 py-3 text-white font-bold rounded-lg shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90"
                    style={{ backgroundColor: COLORS.primaryBrown }}
                  >
                    Submit Batch Logs
                  </button>
                )}
                {batchStatus === 'UPLOADING' && (
                  <button disabled className="w-full md:w-auto px-12 py-3 bg-gray-200 text-gray-500 font-bold rounded-lg flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                  </button>
                )}
                {batchStatus === 'COMPLETED' && (
                  <div className="flex flex-col items-center gap-2 text-green-700 font-bold">
                    <CheckCircle className="w-8 h-8" /> 
                    <span>Batch Data Integrated Successfully</span>
                  </div>
                )}
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default DataUploadCenter;
