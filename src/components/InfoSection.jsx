import React from 'react';
import { Zap, BookOpen, Atom } from 'lucide-react';

const InfoSection = () => {
  return (
    <div className="w-full max-w-5xl mx-auto mt-16 mb-12 px-4">
      {/* Main Card Container */}
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl overflow-hidden backdrop-blur-md shadow-xl">
        
        {/* Header Section */}
        <div className="bg-slate-800/40 p-6 border-b border-slate-700/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Zap className="text-purple-400 w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white tracking-wide">
              The Physics of XRF
            </h3>
          </div>
          <p className="text-slate-400 text-sm ml-12">
            Understanding Characteristic X-Ray Fluorescence and Electronic Transitions.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-slate-700/50">
          
          {/* Column 1: Emission Mechanism */}
          <div className="p-8 hover:bg-slate-800/20 transition-colors duration-300">
            <h4 className="flex items-center gap-2 text-lg font-semibold text-purple-300 mb-4">
              <Atom className="w-4 h-4" /> Emission Mechanism
            </h4>
            
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              This tool simulates emission spectra observed in <strong>X-Ray Fluorescence (XRF)</strong>. 
              When a high-energy photon ejects an inner-shell electron (via the Photoelectric Effect), 
              it creates a vacancy. An outer-shell electron falls to fill it, releasing a photon 
              specific to that element's atomic number (<i>Z</i>).
            </p>

            {/* The Math Formula - Using Unicode characters */}
            <div className="bg-black/40 border border-slate-700 rounded-lg p-4 flex justify-center items-center">
              <code className="font-mono text-emerald-400 text-sm md:text-base">
                ΔE = E<sub className="text-xs">initial</sub> - E<sub className="text-xs">final</sub> = hν
              </code>
            </div>
            <p className="text-center text-xs text-slate-500 mt-2">
              (Energy difference equals Planck's constant × frequency)
            </p>
          </div>

          {/* Column 2: Siegbahn Notation */}
          <div className="p-8 hover:bg-slate-800/20 transition-colors duration-300">
            <h4 className="flex items-center gap-2 text-lg font-semibold text-purple-300 mb-4">
              <BookOpen className="w-4 h-4" /> Siegbahn Notation
            </h4>
            
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Naming depends on the destination shell of the falling electron:
            </p>

            <ul className="space-y-4">
              {/* K-Series Item */}
              <li className="group">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2 py-1 rounded text-xs font-bold font-mono group-hover:bg-purple-500/20 transition-colors">
                    K-Series
                  </span>
                  <div className="text-sm text-slate-300">
                    <p className="font-medium text-slate-200 mb-1">Destination: K-shell (n=1)</p>
                    <p className="text-slate-400 text-xs">
                      Highest energy lines.<br/>
                      <span className="text-emerald-400/80">Kα</span> (L→K) &nbsp;|&nbsp; <span className="text-emerald-400/80">Kβ</span> (M→K)
                    </p>
                  </div>
                </div>
              </li>

              {/* L-Series Item */}
              <li className="group">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 bg-blue-500/10 text-blue-300 border border-blue-500/20 px-2 py-1 rounded text-xs font-bold font-mono group-hover:bg-blue-500/20 transition-colors">
                    L-Series
                  </span>
                  <div className="text-sm text-slate-300">
                    <p className="font-medium text-slate-200 mb-1">Destination: L-shell (n=2)</p>
                    <p className="text-slate-400 text-xs">
                      Lower energy, critical for high-Z elements.
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer of the Card - Using Unicode for Moseley's Law */}
        <div className="bg-slate-950/30 p-4 border-t border-slate-700/50 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-2">
          <span>
            Theory: Based on <strong>Moseley's Law</strong> (√ν ∝ Z)
          </span>
          <span>
            <p>Data Source: NIST X-ray Transition Energies</p>
          </span>
        </div>

      </div>
    </div>
  );
};

export default InfoSection;