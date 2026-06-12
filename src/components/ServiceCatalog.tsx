/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SERVICES } from '../data';
import { 
  FileText, 
  Building, 
  CreditCard, 
  Zap, 
  Briefcase, 
  ShoppingBag, 
  Home,
  CheckCircle,
  HelpCircle,
  Clock,
  ChevronRight
} from 'lucide-react';
import { Service } from '../types';

interface ServiceCatalogProps {
  activeServiceId: string;
  onSelectService: (serviceId: string) => void;
}

export const ServiceCatalog: React.FC<ServiceCatalogProps> = ({ activeServiceId, onSelectService }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Dynamic Lucide selection helper
  const renderIcon = (iconName: string) => {
    const props = { className: 'w-6 h-6' };
    switch (iconName) {
      case 'FileText': return <FileText {...props} />;
      case 'Building': return <Building {...props} />;
      case 'CreditCard': return <CreditCard {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Briefcase': return <Briefcase {...props} />;
      case 'ShoppingBag': return <ShoppingBag {...props} />;
      case 'Home': return <Home {...props} />;
      default: return <HelpCircle {...props} />;
    }
  };

  const handleSelect = (id: string) => {
    onSelectService(id);
    // Smooth scroll client to simulator
    const el = document.getElementById('simulator-container');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 id="services-heading" className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            🚨 Serviços Especializados
          </h2>
          <p className="text-slate-500 text-sm mt-1">Conheça o portfólio completo de transporte expresso na capital paulista.</p>
        </div>
        <span className="text-xs font-mono text-orange-600 bg-orange-50 px-3 py-1.5 rounded-full border border-orange-200 max-w-max font-bold">
          100% de Protocolos Registrados
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SERVICES.map((s) => {
          const isSelected = activeServiceId === s.id;
          return (
            <div
              key={s.id}
              onClick={() => handleSelect(s.id)}
              onMouseEnter={() => setHoveredId(s.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                isSelected 
                ? 'bg-orange-50/40 border-orange-500 shadow-md shadow-orange-500/5' 
                : 'bg-white border-slate-200 hover:border-orange-300 hover:bg-slate-50/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl transition-colors duration-300 ${
                    isSelected ? 'bg-orange-500 text-white' : 'bg-orange-50 text-orange-600 group-hover:bg-orange-100'
                  }`}>
                    {renderIcon(s.iconName)}
                  </div>
                  {isSelected && (
                    <span className="text-[10px] bg-orange-550 text-orange-600 font-extrabold bg-orange-100 uppercase tracking-wider px-2 py-0.5 rounded-full border border-orange-200">
                      Ativo no Simulador
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-slate-800 mb-2 truncate group-hover:text-orange-600 transition-colors">
                  {s.title}
                </h3>
                
                <p className="text-slate-500 text-xs leading-relaxed mb-4">
                  {s.description}
                </p>
              </div>

              <div className="space-y-1.5 border-t border-slate-100 pt-3 mt-2">
                {s.benefits.slice(0, 2).map((benefit, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                    <CheckCircle className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
                    <span className="truncate">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Glowing speed decorator at footer of each card on hover */}
              <div className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300 ${
                hoveredId === s.id || isSelected ? 'w-full' : 'w-0'
              }`} />
            </div>
          );
        })}
      </div>

      {/* Corporate custom budget teaser */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex gap-3">
          <span className="p-3 bg-indigo-50 text-indigo-600 rounded-xl hidden sm:block">
            <Clock className="w-6 h-6 animate-pulse" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-slate-800">Contratos Corporativos para Empresas</h4>
            <p className="text-xs text-slate-500 mt-0.5">Precisa de rotas diárias, malotes frequentes ou faturamento mensal de frotas?</p>
          </div>
        </div>
        <a 
          href="https://api.whatsapp.com/send?phone=5511915994348&text=Ol%C3%A1%20DM%20Flash%20Log%C3%ADstica!%20Gostaria%20de%20solicitar%20uma%20proposta%20de%20contrato%20mensal%20corporativo%20para%20minha%20empresa."
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          Solicitar Proposta
          <ChevronRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
