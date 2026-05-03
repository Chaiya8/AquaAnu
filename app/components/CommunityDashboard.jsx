"use client";
import Navbar from './Navbar';
import React, { useState } from 'react';
import Link from 'next/link'; // <-- I added this!
import { Moon, Sun, Map, Users, Plus, Droplet, AlertTriangle, Bell } from 'lucide-react';

export default function CommunityDashboard() {
  // --- MOCK DATA (Replace with Backend API later) ---
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  const waterData = { level: 78, status: 'Water Flowing', pressure: 'Normal', nextFlow: "St. Peter's — 6:00 PM" };
  const sentryStats = { sensors: '1,284', alerts: '23', accuracy: '94%' };
  
  const mockAlerts = [
    { id: 1, location: 'Bolans', risk: '91% probability of underground rupture', type: 'critical' },
    { id: 2, location: "St. John's North", risk: 'Unusual soil saturation detected by SMAP', type: 'warning' }
  ];

  const mockSchedule = [
    { id: 1, parish: "St. John's", status: "Now flowing", time: "Now", color: "bg-cyan-500" },
    { id: 2, parish: "St. Peter's", status: "6:00 PM today", time: "Soon", color: "bg-yellow-500" },
    { id: 3, parish: "St. Mary's", status: "Tomorrow, 8:00 AM", time: "Later", color: "bg-gray-500" }
  ];
  // --------------------------------------------------

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1c23] text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      
      
        
        {/* Navbar */}
        <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

      {/* MAIN CONTENT GRID */}
      <main className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
        
        {/* TOP ROW: Gauges & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Water Gauge Card */}
          <div className={`lg:col-span-5 rounded-2xl p-6 flex flex-col items-center justify-center border ${isDarkMode ? 'bg-[#22252e] border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
            <div className="w-full flex justify-between text-sm text-gray-400 mb-4">
              <span>📍 St. John&apos;s, Antigua</span>
              <span>📶 Low-bandwidth</span>
            </div>
            
            <div className="w-48 h-48 rounded-full border-8 border-cyan-500 flex flex-col items-center justify-center mb-6">
              <Droplet size={32} className="text-cyan-500 mb-2"/>
              <h2 className="text-4xl font-bold">{waterData.level}%</h2>
              <p className="text-cyan-400 text-sm font-medium">{waterData.status}</p>
              <p className="text-xs text-gray-400">Pressure: {waterData.pressure}</p>
            </div>
            
            <div className={`w-full py-3 px-4 rounded-xl text-center text-sm ${isDarkMode ? 'bg-[#1a1c23]' : 'bg-gray-100'}`}>
              🕒 Next flow: <span className="font-bold">{waterData.nextFlow}</span>
            </div>
          </div>

          {/* Sentry Stats Card */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#0a2e4a] to-[#041a2f] rounded-2xl p-8 border border-blue-900 text-white flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold tracking-widest text-blue-300 uppercase mb-2">Satellite Sentry</p>
              <h2 className="text-3xl font-bold mb-3">Predictive Grid Live</h2>
              <p className="text-blue-200 text-sm max-w-md">NASA SMAP scans Antigua&apos;s soil every 1-3 days. Anomalies are flagged before pipes burst above ground.</p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mt-8 mb-6">
              <div className="bg-white/10 p-4 rounded-xl">
                <p className="text-2xl font-bold">{sentryStats.sensors}</p>
                <p className="text-xs text-blue-200 uppercase">Sensors</p>
              </div>
              <div className="bg-white/10 p-4 rounded-xl">
                <p className="text-2xl font-bold">{sentryStats.alerts}</p>
                <p className="text-xs text-blue-200 uppercase">Active Alerts</p>
              </div>
              <div className="bg-white/10 p-4 rounded-xl">
                <p className="text-2xl font-bold">{sentryStats.accuracy}</p>
                <p className="text-xs text-blue-200 uppercase">Model Accuracy</p>
              </div>
            </div>
            
            {/* I also changed this button into a Link for you! */}
            <Link href="/CrisisMap" className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-xl w-max transition-colors">
              Open Crisis Map →
            </Link>
          </div>
        </div>

        {/* BOTTOM ROW: Alerts & Schedule */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Active Alerts */}
          <div className={`rounded-2xl p-6 border ${isDarkMode ? 'bg-[#22252e] border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold flex items-center gap-2"><AlertTriangle size={20} className="text-red-500"/> Active Alerts</h3>
              <span className="text-sm text-gray-400">{mockAlerts.length} flagged</span>
            </div>
            <div className="space-y-4">
              {mockAlerts.map(alert => (
                <div key={alert.id} className={`p-4 rounded-xl border flex gap-4 ${isDarkMode ? 'border-gray-700 bg-[#1a1c23]' : 'border-gray-200 bg-gray-50'}`}>
                  <div className={`p-3 rounded-lg h-min ${alert.type === 'critical' ? 'bg-red-500/20 text-red-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                    <AlertTriangle size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">{alert.location}</h4>
                    <p className="text-sm text-gray-400">{alert.risk}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rationing Schedule */}
          <div className={`rounded-2xl p-6 border ${isDarkMode ? 'bg-[#22252e] border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold flex items-center gap-2"><Bell size={20} className="text-cyan-500"/> Rationing Schedule</h3>
              <span className="text-sm text-gray-400">Next 72 hrs</span>
            </div>
            <div className="space-y-6">
              {mockSchedule.map(item => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="font-medium">{item.parish}</span>
                  </div>
                  <span className="text-sm text-gray-400">{item.status}</span>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}