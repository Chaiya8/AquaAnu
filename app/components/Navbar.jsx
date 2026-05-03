"use client";
import React from 'react';
import Link from 'next/link';
import { Moon, Sun, Map, Users, Plus, Droplet } from 'lucide-react';

export default function Navbar({ isDarkMode, setIsDarkMode }) {
  return (
    <header className={`flex justify-between items-center p-4 border-b ${isDarkMode ? 'border-gray-800 bg-[#1a1c23] text-gray-100' : 'border-gray-200 bg-white text-gray-900'}`}>
      <div className="flex items-center gap-3">
        <Link href="/" className="bg-cyan-500 p-2 rounded-lg hover:bg-cyan-600 transition-colors">
          <Droplet size={24} className="text-white" />
        </Link>
        <div>
          <Link href="/">
            <h1 className="text-xl font-bold tracking-tight hover:text-cyan-400 transition-colors">AquaAnu</h1>
          </Link>
          <p className="text-xs text-gray-400">Antigua Water Grid · NASA SMAP</p>
        </div>
      </div>
      
      <nav className="hidden md:flex gap-6">
        <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors font-medium">
          <Users size={18}/> Community
        </Link>
        <Link href="/CrisisMap" className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors font-medium">
          <Map size={18}/> Crisis Map
        </Link>
        <Link href="/ReportLeak" className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors font-medium">
          <Plus size={18}/> Report Leak
        </Link>
      </nav>

      <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full hover:bg-gray-700 transition-colors">
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  );
}