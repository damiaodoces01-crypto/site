/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { NEIGHBORHOODS } from '../data';
import { Map, Pin, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Neighborhood } from '../types';

interface CoverageAreaProps {
  onSelectDestination: (id: string) => void;
}

export const CoverageArea: React.FC<CoverageAreaProps> = ({ onSelectDestination }) => {
  const [selectedId, setSelectedId] = useState<string>(NEIGHBORHOODS[0].id);

  const activeNeighborhood = NEIGHBORHOODS.find(n => n.id === selectedId) || NEIGHBORHOODS[0];

  const handleApplyToSimulator = (id: string) => {
    onSelectDestination(id);
    const container = document.getElementById('simulator-container');
    if (container) {
      container.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 lg:p-8 text-slate-800 shadow-md text-left">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Interactive neighborhood matrix */}
        <div className="lg:w-1/2 space-y-6">
          <div>
            <span className="text-xs font-bold text-orange-600 bg-orange-100 px-3 py-1 rounded-full uppercase tracking-wider">
              Área de Coleta Rápida
            </span>
            <h3 className="text-2xl font-black mt-2 text-slate-900 flex items-center gap-2">
              📍 Central São Paulo
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Atendimento recorde com motoboys residentes de zonas estratégicas da região central.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {NEIGHBORHOODS.map((n) => {
              const isSelected = n.id === selectedId;
              return (
                <button
                  key={n.id}
                  onClick={() => setSelectedId(n.id)}
                  type="button"
                  className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                    isSelected 
                    ? 'bg-orange-500 border-orange-500 text-slate-950 shadow-md' 
                    : 'bg-slate-50 border-slate-200 hover:border-orange-200 hover:bg-orange-50/10 text-slate-700'
                  }`}
                >
                  <div className="truncate">
                    <p className={`font-bold text-sm ${isSelected ? 'text-slate-950' : 'text-slate-900'}`}>
                      {n.name}
                    </p>
                    <p className={`text-[10px] ${isSelected ? 'text-slate-900 opacity-80' : 'text-slate-500'}`}>
                      Média: {n.averageTimeMinutes}m
                    </p>
                  </div>
                  <Pin className={`w-3.5 h-3.5 flex-shrink-0 ${
                    isSelected ? 'text-slate-950 opacity-100' : 'text-slate-400 group-hover:text-orange-500 opacity-80'
                  }`} />
                </button>
              );
            })}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Detalhes de Logística Local</h4>
            <div className="flex items-start gap-2 text-sm text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0"></span>
              <p className="text-xs text-slate-600">
                <strong className="text-slate-900">{activeNeighborhood.name}: </strong> 
                {activeNeighborhood.description}
              </p>
            </div>
            
            <div className="flex items-center justify-between border-t border-slate-200 pt-3">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-orange-600" />
                <span className="text-[11px] text-slate-500">Entrega Expressa Segura</span>
              </div>
              <button 
                onClick={() => handleApplyToSimulator(activeNeighborhood.id)}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Usar como Destino</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* CSS Mock Visual Radar / Map representation */}
        <div className="lg:w-1/2 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
          
          {/* Dynamic grid grid layout of central SP */}
          <div className="relative w-full h-[220px] bg-white rounded-xl border border-slate-200 flex items-center justify-center overflow-hidden shadow-inner">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            {/* Radar scanner sweep effect */}
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-orange-500/55 to-transparent shadow-[0_0_20px_rgba(249,115,22,0.3)] animate-[bounce_5s_infinite]"></div>

            {/* Simulated Radar Circular Waves */}
            <div className="absolute w-44 h-44 rounded-full border border-orange-500/10 animate-ping opacity-30"></div>
            <div className="absolute w-28 h-28 rounded-full border border-orange-500/10"></div>
            <div className="absolute w-12 h-12 rounded-full border border-orange-500/15"></div>

            {/* Central Pin base of DM Flash (Rua Barão de Limeira, 13) */}
            <div className="absolute flex flex-col items-center group">
              <div className="relative">
                <div className="absolute -inset-1.5 bg-orange-500 rounded-full blur-sm opacity-55 animate-pulse"></div>
                <div className="relative w-3.5 h-3.5 bg-orange-500 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="w-1 bg-white rounded-full"></span>
                </div>
              </div>
              <span className="text-[10px] font-bold text-orange-600 bg-white px-1.5 py-0.5 rounded-md border border-orange-200/80 mt-1 shadow-md backdrop-blur-sm z-10 whitespace-nowrap cursor-help">
                Base DM FLASH
              </span>
              {/* Elegant address tooltip on hover */}
              <div className="absolute top-12 scale-0 group-hover:scale-100 transition-all duration-200 bg-slate-900 text-white text-[10px] py-1.5 px-2.5 rounded-lg shadow-xl border border-slate-700 whitespace-nowrap z-30 pointer-events-none">
                📍 Rua Barão de Limeira, 13 - Conj. 312
              </div>
            </div>

            {/* Dynamic neighborhood plot nodes */}
            {NEIGHBORHOODS.map((n, i) => {
              // Plot coordinates pseudo-randomly relative to Sé
              const angles = [0, 60, 125, 190, 240, 310];
              const radius = [48, 62, 54, 58, 66, 68];
              const angle = angles[i] * (Math.PI / 180);
              const r = radius[i];
              const x = Math.round(Math.cos(angle) * r);
              const y = Math.round(Math.sin(angle) * r);

              const isActive = n.id === selectedId;

              return (
                <div 
                  key={n.id} 
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  className="absolute flex items-center gap-1 transition-all duration-300"
                >
                  <div className={`relative ${isActive ? 'scale-125' : ''}`}>
                    {isActive && (
                      <div className="absolute -inset-1 bg-amber-500 rounded-full blur-xs opacity-60 animate-ping"></div>
                    )}
                    <div className={`w-2.5 h-2.5 rounded-full border transition-all ${
                      isActive ? 'bg-amber-400 border-white' : 'bg-slate-350 border-slate-200'
                    }`}></div>
                  </div>
                  {isActive && (
                    <span className="text-[9px] font-bold text-slate-800 bg-white px-1 rounded border border-slate-200 pointer-events-none whitespace-nowrap">
                      {n.name}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-3 mt-4">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
              🚀 Coleta Expressa em Minutos
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase">Tempo Médio de Coleta</span>
                <p className="text-sm font-extrabold text-orange-600">15 a 20 min</p>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase">Protocolo Assinado</span>
                <p className="text-sm font-extrabold text-slate-800">Incluso no PIX</p>
              </div>
            </div>
            
            <p className="text-[10px] text-slate-500 leading-relaxed text-center italic">
              "Para entregas na Grande SP, consulte nossa equipe de despacho via WhatsApp para obter as taxas e prazos atualizados em tempo real."
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
