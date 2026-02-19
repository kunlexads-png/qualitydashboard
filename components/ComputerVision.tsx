
import React, { useState } from 'react';
import { Camera, Upload, X, ScanEye, CheckCircle2, AlertTriangle, Loader2, RefreshCw, Microscope } from 'lucide-react';
import { ProductType, VisionAnalysisResult } from '../types';
import { analyzeQualityImage } from '../services/geminiService';

interface ComputerVisionProps {
  product: ProductType;
}

const ComputerVision: React.FC<ComputerVisionProps> = ({ product }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<VisionAnalysisResult | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        // Remove header for API if needed, but display needs it
        setImage(base64);
        setResult(null); // Reset previous result
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    
    // Pass strictly the base64 data without the data:image/... prefix to the service
    const base64Data = image.split(',')[1];
    const analysis = await analyzeQualityImage(base64Data, product);
    
    setResult(analysis);
    setIsAnalyzing(false);
  };

  const reset = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-bold text-[#4B0082] flex items-center gap-2">
            <ScanEye className="w-5 h-5" /> Computer Vision Analysis
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            AI-powered defect detection for <span className="font-semibold">{product}</span>.
          </p>
        </div>
        {product === ProductType.COCOA ? (
          <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-md font-medium">Cocoa Mode</span>
        ) : (
          <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-md font-medium">Cashew Mode</span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Upload & Preview */}
        <div className="flex flex-col gap-4">
          {!image ? (
            <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <div className="p-4 bg-pink-100 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <Camera className="w-8 h-8 text-[#4B0082]" />
                </div>
                <p className="mb-2 text-sm text-gray-500 font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-400">JPG, PNG (Max 5MB)</p>
              </div>
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
          ) : (
            <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-black group h-64 flex items-center justify-center">
              <img src={image} alt="Analysis Target" className="max-h-full max-w-full object-contain" />
              
              {!isAnalyzing && !result && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                   <button onClick={reset} className="p-2 bg-white rounded-full hover:bg-gray-100 text-gray-800">
                     <X className="w-5 h-5" />
                   </button>
                </div>
              )}
              
              {isAnalyzing && (
                 <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white backdrop-blur-sm">
                   <Loader2 className="w-10 h-10 animate-spin mb-3 text-pink-400" />
                   <p className="text-sm font-medium animate-pulse">Scanning surface textures...</p>
                 </div>
              )}
            </div>
          )}

          {image && !result && !isAnalyzing && (
            <button 
              onClick={handleAnalyze}
              className="w-full py-3 bg-[#4B0082] hover:bg-[#3a0066] text-white rounded-xl font-semibold shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <ScanEye className="w-5 h-5" /> Run Analysis
            </button>
          )}
          
          {result && (
             <button 
              onClick={reset}
              className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Analyze Another
            </button>
          )}
        </div>

        {/* Right Column: Results */}
        <div className="relative">
          {!result ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 border border-gray-100 rounded-xl bg-gray-50/50">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4 text-gray-400">
                <ScanEye className="w-8 h-8" />
              </div>
              <h4 className="text-gray-900 font-medium mb-2">Ready to Inspect</h4>
              <p className="text-sm text-gray-500 max-w-xs">
                Upload a photo of your {product.toLowerCase()} sample. Our AI will detect defects, color grading, and size distribution.
              </p>
            </div>
          ) : (
            <div className="space-y-6 animate-fade-in">
              {/* Score & Grade Header */}
              <div className="flex items-center gap-4 bg-gradient-to-r from-[#4B0082] to-[#6a1b9a] p-5 rounded-xl text-white shadow-md">
                <div className="relative w-16 h-16 flex items-center justify-center">
                   <svg className="w-full h-full transform -rotate-90">
                     <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/20" />
                     <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white" 
                       strokeDasharray={175.84} 
                       strokeDashoffset={175.84 - (175.84 * result.qualityScore) / 100} 
                     />
                   </svg>
                   <span className="absolute text-lg font-bold">{result.qualityScore}</span>
                </div>
                <div>
                  <p className="text-white/80 text-sm font-medium uppercase tracking-wider">Quality Score</p>
                  <h2 className="text-2xl font-bold">{result.grade}</h2>
                </div>
                <div className="ml-auto bg-white/10 p-2 rounded-lg backdrop-blur-sm">
                  {result.qualityScore > 80 ? <CheckCircle2 className="w-6 h-6 text-green-300" /> : <AlertTriangle className="w-6 h-6 text-orange-300" />}
                </div>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-pink-50 rounded-lg border border-pink-100">
                  <p className="text-xs text-gray-500 mb-1">{product === ProductType.COCOA ? 'Bean Color' : 'Surface'}</p>
                  <p className="font-semibold text-gray-800 text-sm">{product === ProductType.COCOA ? result.attributes.color : result.attributes.surfaceCondition}</p>
                </div>
                
                {product === ProductType.COCOA ? (
                  <>
                     <div className="p-3 bg-pink-50 rounded-lg border border-pink-100">
                      <p className="text-xs text-gray-500 mb-1">Fermentation</p>
                      <p className="font-semibold text-gray-800 text-sm truncate" title={result.attributes.fermentationLevel}>{result.attributes.fermentationLevel}</p>
                    </div>
                    <div className="p-3 bg-pink-50 rounded-lg border border-pink-100 col-span-2">
                      <p className="text-xs text-gray-500 mb-1">Cut Test Estimate</p>
                      <p className="font-semibold text-gray-800 text-sm">{result.attributes.cutTestResult}</p>
                    </div>
                  </>
                ) : (
                   <>
                     <div className="p-3 bg-pink-50 rounded-lg border border-pink-100">
                      <p className="text-xs text-gray-500 mb-1">Size Grade</p>
                      <p className="font-semibold text-gray-800 text-sm">{result.attributes.kernelSize}</p>
                    </div>
                    <div className="p-3 bg-pink-50 rounded-lg border border-pink-100 col-span-2">
                      <p className="text-xs text-gray-500 mb-1">Broken Percentage Estimate</p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-orange-500" style={{ width: `${result.attributes.brokenPercentage}%` }}></div>
                        </div>
                        <span className="text-sm font-bold text-gray-700">{result.attributes.brokenPercentage}%</span>
                      </div>
                    </div>
                   </>
                )}
              </div>

              {/* Defects */}
              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm font-semibold text-gray-700 mb-3">Detected Defects</p>
                <div className="flex flex-wrap gap-2">
                  {result.defects.length > 0 ? (
                    result.defects.map((defect, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-700 border border-red-100 rounded-full text-xs font-medium">
                        <AlertTriangle className="w-3 h-3" /> {defect}
                      </span>
                    ))
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 border border-green-100 rounded-full text-xs font-medium">
                      <CheckCircle2 className="w-3 h-3" /> No significant defects
                    </span>
                  )}
                </div>
              </div>

              {/* Recommendation */}
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 text-sm">
                <p className="font-semibold text-blue-900 mb-1">AI Recommendation</p>
                <p className="text-blue-800 leading-relaxed">{result.recommendation}</p>
              </div>

              {/* Root Cause - New Section */}
              {result.rootCause && (
                <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100 text-sm mt-3 animate-fade-in">
                  <p className="font-semibold text-indigo-900 mb-1 flex items-center gap-1">
                    <Microscope className="w-3 h-3" /> Root Cause Analysis
                  </p>
                  <p className="text-indigo-800 leading-relaxed">{result.rootCause}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComputerVision;
