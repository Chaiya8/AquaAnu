"use client";
import Navbar from './Navbar';
import React, { useState } from 'react';
import { Map as MapIcon, Layers, AlertTriangle, Activity, Clock, Truck, Download, Sun, Moon } from 'lucide-react';

export default function CrisisMap() {
  // --- MOCK DATA & STATE (Replace with FastAPI/NASA data later) ---
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mapLayer, setMapLayer] = useState('soil'); // 'street' or 'soil'

  const mapStats = { activePulses: 4, avgProb: 76, lastSync: '14m', crews: 2 };
  
  const incidentQueue = [
    { id: 1, location: 'Bolans', probability: 91, source: 'SMAP', time: '12 min ago', type: 'critical' },
    { id: 2, location: "St. John's North", probability: 85, source: 'SMAP + Citizen', time: '1 hr ago', type: 'critical' },
    { id: 3, location: "St. Peter's", probability: 72, source: 'SMAP', time: '3 hr ago', type: 'warning' },
    { id: 4, location: 'Willikies', probability: 58, source: 'Citizen', time: '6 hr ago', type: 'warning' }
  ];
  // ---------------------------------------------------------------

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1c23] text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* HEADER Toggles */}
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <header className="p-4 flex justify-end max-w-7xl mx-auto">
         <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full hover:bg-gray-700 transition-colors">
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      <main className="p-4 md:px-8 max-w-7xl mx-auto space-y-6">
        
        {/* TOP TITLE & LAYER CONTROLS */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Activity className="text-red-500" /> Rupture Radar
            </h1>
            <p className="text-sm text-gray-400 mt-1">Live anomaly detection over Antigua · SMAP L3</p>
          </div>
          
          {/* Map Layer Toggles */}
          <div className={`flex rounded-lg p-1 border ${isDarkMode ? 'bg-[#22252e] border-gray-800' : 'bg-white border-gray-200'}`}>
            <button 
              onClick={() => setMapLayer('street')}
              className={`px-4 py-2 text-sm rounded-md flex items-center gap-2 transition-all ${mapLayer === 'street' ? (isDarkMode ? 'bg-[#1a1c23] text-white shadow' : 'bg-gray-100 text-black shadow') : 'text-gray-400 hover:text-gray-300'}`}
            >
              <MapIcon size={16}/> Street View
            </button>
            <button 
              onClick={() => setMapLayer('soil')}
              className={`px-4 py-2 text-sm rounded-md flex items-center gap-2 transition-all ${mapLayer === 'soil' ? (isDarkMode ? 'bg-[#1a1c23] text-cyan-400 shadow' : 'bg-cyan-50 text-cyan-600 shadow') : 'text-gray-400 hover:text-gray-300'}`}
            >
              <Layers size={16}/> Soil Moisture
            </button>
          </div>
        </div>

        {/* MAIN GRID: Map and Queue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* THE MAP */}
          <div className={`lg:col-span-8 rounded-2xl border overflow-hidden relative min-h-[400px] lg:min-h-[500px] ${isDarkMode ? 'border-gray-800 bg-[#0a2e4a]' : 'border-gray-300 bg-[#e0f2fe]'}`}>
            
            {/* NOTE FOR LATER. insert Mapbox */}
            <div className="absolute inset-0 flex items-center justify-center opacity-80">
               {/* Mock Antigua Shape */}
               <div className="w-[80%] h-[60%] bg-[#d9e8d4] rounded-[40%] md:rounded-[full] blur-md relative">
                  {/* Heatmap Anomalies */}
                  {mapLayer === 'soil' && (
                    <>
                      <div className="absolute top-[30%] left-[20%] w-16 h-16 bg-red-500/60 rounded-full blur-xl animate-pulse"></div>
                      <div className="absolute top-[32%] left-[22%] w-4 h-4 bg-red-600 border-2 border-white rounded-full"></div>

                      <div className="absolute top-[60%] left-[40%] w-20 h-20 bg-orange-500/50 rounded-full blur-xl animate-pulse delay-75"></div>
                      <div className="absolute top-[65%] left-[45%] w-4 h-4 bg-orange-600 border-2 border-white rounded-full"></div>

                      <div className="absolute top-[20%] right-[25%] w-12 h-12 bg-red-500/60 rounded-full blur-xl animate-pulse delay-150"></div>
                      <div className="absolute top-[22%] right-[27%] w-4 h-4 bg-red-600 border-2 border-white rounded-full"></div>
                    </>
                  )}
               </div>
            </div>

            {/* Map UI Overlay */}
            <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full border border-white/10">
              {mapLayer === 'soil' ? 'NASA Telemetry Active' : 'Standard View'}
            </div>
          </div>

          {/* INCIDENT QUEUE */}
          <div className={`lg:col-span-4 rounded-2xl flex flex-col border ${isDarkMode ? 'bg-[#22252e] border-gray-800' : 'bg-white border-gray-200'}`}>
            <div className="p-4 border-b flex justify-between items-center bg-transparent border-inherit">
              <h3 className="font-bold">Incident Queue</h3>
              <span className="text-xs bg-red-500/20 text-red-500 px-2 py-1 rounded-md font-bold">{mapStats.activePulses} live</span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {incidentQueue.map(incident => (
                <div key={incident.id} className="group">
                  <div className="flex justify-between items-end mb-1">
                    <span className="font-bold text-sm">{incident.location}</span>
                    <span className={`text-sm font-bold ${incident.type === 'critical' ? 'text-red-500' : 'text-yellow-500'}`}>
                      {incident.probability}%
                    </span>
                  </div>
                  
                  {/* Probability Progress Bar */}
                  <div className={`h-1.5 w-full rounded-full mb-2 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                    <div 
                      className={`h-full rounded-full ${incident.type === 'critical' ? 'bg-red-500' : 'bg-yellow-500'}`} 
                      style={{ width: `${incident.probability}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{incident.source}</span>
                    <span>{incident.time}</span>
                  </div>
                  
                  {/* Divider */}
                  <div className={`h-px w-full mt-4 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}></div>
                </div>
              ))}
            </div>

            <div className="p-4 pt-0">
              <button className="w-full bg-[#042f4b] hover:bg-[#06426a] text-blue-200 font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm">
                <Download size={16} /> Export shift report
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM STATS ROW */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          <div className={`p-4 rounded-xl border flex flex-col gap-2 ${isDarkMode ? 'bg-[#22252e] border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
            <AlertTriangle className="text-red-500" size={20} />
            <span className="text-2xl font-bold">{mapStats.activePulses}</span>
            <span className="text-xs text-gray-400">Active Pulses</span>
          </div>

          <div className={`p-4 rounded-xl border flex flex-col gap-2 ${isDarkMode ? 'bg-[#22252e] border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
            <Activity className="text-yellow-500" size={20} />
            <span className="text-2xl font-bold">{mapStats.avgProb}%</span>
            <span className="text-xs text-gray-400">Avg Probability</span>
          </div>

          <div className={`p-4 rounded-xl border flex flex-col gap-2 ${isDarkMode ? 'bg-[#22252e] border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
            <Clock className="text-cyan-500" size={20} />
            <span className="text-2xl font-bold">{mapStats.lastSync}</span>
            <span className="text-xs text-gray-400">SMAP Last Sync</span>
          </div>

          <div className={`p-4 rounded-xl border flex flex-col gap-2 ${isDarkMode ? 'bg-[#22252e] border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
            <Truck className="text-green-500" size={20} />
            <span className="text-2xl font-bold">{mapStats.crews}</span>
            <span className="text-xs text-gray-400">Crews En Route</span>
          </div>

        </div>

      </main>
    </div>
  );
}