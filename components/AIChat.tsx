
import React, { useState, useRef, useEffect } from 'react';
import { Send, Upload, X, MessageSquare, Loader2, Sparkles, Image as ImageIcon, Minimize2, Zap } from 'lucide-react';
import { sendChatMessage } from '../services/geminiService';
import { ChatMessage } from '../types';

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_ACTIONS = [
  "Why is quality low?",
  "Which supplier is risky?",
  "Predict next week",
  "Analyze Image"
];

const AIChat: React.FC<AIChatProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: 'Hi! I am your Quality Assistant. I have access to the latest live dashboard data. How can I help?',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if ((!textToSend.trim() && !selectedImage) || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date(),
      image: selectedImage || undefined
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setSelectedImage(null);
    setIsLoading(true);

    const responseText = await sendChatMessage(messages, textToSend, userMsg.image);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  const handleQuickAction = (action: string) => {
    if (action === "Analyze Image") {
      fileInputRef.current?.click();
      return;
    }
    handleSend(action);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = reader.result as string;
        const base64 = res.split(',')[1];
        setSelectedImage(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-0 sm:bottom-4 right-0 sm:right-4 w-full sm:w-[300px] h-[50vh] sm:h-[450px] bg-white sm:rounded-2xl shadow-2xl border-t sm:border border-gray-100 flex flex-col overflow-hidden z-50 animate-fade-in transition-all font-sans">
      {/* Compact Header */}
      <div className="bg-gradient-to-r from-[#4B0082] to-[#6a1b9a] p-3 flex justify-between items-center text-white shadow-sm shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-white/20 p-1 rounded-full">
             <Sparkles className="w-3 h-3 text-pink-200" />
          </div>
          <div>
            <h3 className="font-bold text-xs">OFI Assistant</h3>
            <p className="text-[9px] text-pink-100 opacity-90">AI Quality Expert (Live)</p>
          </div>
        </div>
        <button 
          onClick={onClose} 
          className="hover:bg-white/20 p-1 rounded-full transition-colors"
        >
          <Minimize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50 scrollbar-hide">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] rounded-xl px-3 py-2 text-xs shadow-sm ${
              msg.role === 'user' 
                ? 'bg-[#4B0082] text-white rounded-br-none' 
                : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
            }`}>
              {msg.image && (
                <div className="mb-2 rounded-lg overflow-hidden border border-white/20">
                  <img src={`data:image/jpeg;base64,${msg.image}`} alt="Uploaded content" className="w-full h-auto max-h-24 object-cover" />
                </div>
              )}
              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
              <span className={`text-[8px] block text-right mt-1 opacity-70`}>
                {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white px-3 py-2 rounded-xl rounded-bl-none border border-gray-100 shadow-sm flex items-center gap-2">
              <Loader2 className="w-3 h-3 animate-spin text-[#4B0082]" />
              <span className="text-[10px] text-gray-500">Analyzing data...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions & Input Area */}
      <div className="bg-white border-t border-gray-100 shrink-0">
        {/* Quick Question Chips */}
        <div className="flex gap-2 p-2 overflow-x-auto scrollbar-hide bg-gray-50/50 border-b border-gray-100">
           {QUICK_ACTIONS.map(action => (
             <button
               key={action}
               onClick={() => handleQuickAction(action)}
               className="flex items-center gap-1 px-2 py-1 bg-white border border-gray-200 hover:border-[#4B0082] text-[#4B0082] rounded-full text-[10px] font-medium whitespace-nowrap transition-colors shadow-sm"
             >
               {action === 'Analyze Image' ? <Upload className="w-2.5 h-2.5" /> : <Zap className="w-2.5 h-2.5 text-amber-500" />}
               {action}
             </button>
           ))}
        </div>

        {/* Input Field */}
        <div className="p-2">
          {selectedImage && (
            <div className="flex items-center gap-2 mb-2 bg-pink-50 px-2 py-1 rounded text-[10px] text-pink-800 border border-pink-100">
              <ImageIcon className="w-3 h-3" />
              <span className="truncate flex-1">Image attached</span>
              <button onClick={() => setSelectedImage(null)} className="p-0.5 hover:bg-pink-200 rounded">
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="p-1.5 text-gray-400 hover:bg-pink-50 hover:text-[#4B0082] rounded-full transition-colors"
              title="Upload Image"
            >
              <Upload className="w-4 h-4" />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageSelect}
            />
            <div className="flex-1 relative">
               <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask..."
                className="w-full bg-gray-100 border-none rounded-full pl-3 pr-8 py-1.5 text-xs focus:ring-1 focus:ring-[#4B0082] focus:bg-white transition-all outline-none placeholder:text-gray-400"
              />
              <button 
                onClick={() => handleSend()}
                disabled={(!input.trim() && !selectedImage) || isLoading}
                className="absolute right-1 top-1 p-1 bg-[#4B0082] text-white rounded-full hover:bg-[#3a0066] transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
