
"use client";
import Navbar from './Navbar';
import React, { useState } from 'react';
import { Camera, Droplets, Waves, AlertTriangle, CheckCircle, ChevronLeft, Sun, Moon, MapPin, X } from 'lucide-react';

// This component simulates the flow of reporting a leak, from snapping a photo to severity selection and confirmation.
const ProgressHeader = ({ step }) => (
  <div className="flex gap-2 w-full max-w-md mx-auto mb-8 px-4">
    {[1, 2, 3].map((i) => (
      <div 
        key={i} 
        className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
          step >= i ? (i === 3 ? 'bg-cyan-500' : 'bg-emerald-500') : 'bg-gray-700'
        }`}
      />
    ))}
  </div>
);

export default function ReportLeakFlow() {
  const [step, setStep] = useState(1); 
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [severity, setSeverity] = useState(null);
  
  const [gps] = useState({ lat: '17.1274° N', lng: '61.8468° W', accuracy: '4m' });

  const handleReportSubmit = () => {
    setStep(3);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 flex flex-col ${isDarkMode ? 'bg-[#1a1c23] text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* NAVBAR */}
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      
      <main className="flex-1 flex flex-col items-center justify-center p-6">

        {step < 3 && <ProgressHeader step={step} />}

        {/* STEP 1: SNAP THE LEAK */}
        {step === 1 && (
          <div className={`w-full max-w-md p-8 rounded-3xl border flex flex-col items-center text-center space-y-6 ${isDarkMode ? 'bg-[#22252e] border-gray-800 shadow-2xl' : 'bg-white border-gray-200 shadow-xl'}`}>
            <div className="w-20 h-20 bg-cyan-500/20 rounded-2xl flex items-center justify-center text-cyan-400">
              <Camera size={40} />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Snap the leak</h2>
              <p className="text-gray-400 text-sm">We&apos;ll auto-tag GPS so crews can find it. No typing required.</p>
            </div>
            
            <button 
              onClick={() => setStep(2)}
              className="w-full bg-[#042f4b] hover:bg-[#06426a] text-blue-100 font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all transform active:scale-95"
            >
              <Camera size={20} /> Open Camera
            </button>

            <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
              <MapPin size={14} className="text-emerald-500" />
              {gps.lat}, {gps.lng} · accuracy ±{gps.accuracy}
            </div>
          </div>
        )}

        {/* STEP 2: CHOOSE SEVERITY */}
        {step === 2 && (
          <div className="w-full max-w-md flex flex-col gap-6">
            {/* Image Preview Placeholder */}
            <div className="aspect-[4/3] w-full bg-gradient-to-b from-[#0a2e4a] to-[#1a1c23] rounded-3xl border border-gray-800 relative flex items-center justify-center overflow-hidden">
               <Camera size={48} className="text-white/10" />
               <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest text-white/70 border border-white/10">
                 GPS Locked
               </div>
               <button onClick={() => setStep(1)} className="absolute top-4 right-4 p-2 bg-black/40 rounded-full text-white/70">
                 <X size={18} />
               </button>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">How bad is it?</h3>
              <p className="text-sm text-gray-400">Pick the closest match.</p>
              
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'drip', icon: Droplets, label: 'Drip', color: 'text-cyan-400', border: 'border-cyan-500/50', bg: 'bg-cyan-500/10' },
                  { id: 'stream', icon: Waves, label: 'Stream', color: 'text-yellow-400', border: 'border-yellow-500/50', bg: 'bg-yellow-500/10' },
                  { id: 'flood', icon: AlertTriangle, label: 'Flood', color: 'text-orange-500', border: 'border-orange-500/50', bg: 'bg-orange-500/10' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSeverity(item.id)}
                    className={`flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all ${
                      severity === item.id ? `${item.border} ${item.bg}` : 'border-gray-800 bg-transparent'
                    }`}
                  >
                    <item.icon size={28} className={severity === item.id ? item.color : 'text-gray-600'} />
                    <span className={`text-sm font-bold ${severity === item.id ? 'text-white' : 'text-gray-500'}`}>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button 
              disabled={!severity}
              onClick={handleReportSubmit}
              className={`w-full py-4 rounded-2xl font-bold transition-all ${
                severity 
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-900/20 active:scale-95' 
                : 'bg-gray-800 text-gray-600 cursor-not-allowed'
              }`}
            >
              Submit Report →
            </button>
          </div>
        )}

        {/* STEP 3: THANK YOU / SUCCESS */}
        {step === 3 && (
          <div className="w-full max-w-md flex flex-col items-center">
            <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 mb-8 animate-bounce">
              <CheckCircle size={56} />
            </div>
            
            <h2 className="text-3xl font-bold mb-4 text-center">Thank you, Hydro-Citizen.</h2>
            <p className="text-gray-400 text-center text-sm mb-10 max-w-[280px]">
              Your report is now in the NASA monitoring queue. The model just got a little smarter because of you.
            </p>

            {/* Info Card */}
            <div className={`w-full rounded-2xl border p-6 space-y-4 mb-10 ${isDarkMode ? 'bg-[#22252e] border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Ticket</span>
                <span className="font-mono font-bold">#AQ-8655</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Severity</span>
                <span className="font-bold text-orange-500 capitalize">{severity}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Crew ETA</span>
                <span className="font-bold">~38 min</span>
              </div>
              <div className="h-px bg-gray-800 w-full" />
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">SMAP cross-ref</span>
                <span className="text-emerald-500 font-bold flex items-center gap-1">
                  Match found <CheckCircle size={14} />
                </span>
              </div>
            </div>

            <button 
              onClick={() => setStep(1)}
              className="w-full bg-[#042f4b] hover:bg-[#06426a] text-blue-100 font-bold py-4 rounded-2xl transition-all"
            >
              Back to Dashboard
            </button>
          </div>
        )}

      </main>
    </div>
  );
}