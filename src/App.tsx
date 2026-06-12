/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  Phone, 
  MessageSquare, 
  Calendar, 
  ChevronDown, 
  MapPin, 
  Sparkles, 
  AlertCircle,
  Check,
  Building,
  Mail,
  UserCheck
} from 'lucide-react';
import { DeliverySimulator } from './components/DeliverySimulator';
import { ServiceCatalog } from './components/ServiceCatalog';
import { OperationalLogs } from './components/OperationalLogs';
import { CoverageArea } from './components/CoverageArea';
import { FAQS } from './data';
import { DeliveryOrder } from './types';

export default function App() {
  const [activeServiceId, setActiveServiceId] = useState<string>('documentos');
  const [customOrders, setCustomOrders] = useState<DeliveryOrder[]>([]);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [localTime, setLocalTime] = useState<string>('15:47:25');

  // Local clock generator representing São Paulo (UTC-3 / America/Sao_Paulo)
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      // Adjust to BRT/São Paulo time
      const formatter = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setLocalTime(formatter.format(now));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddNewOrder = (order: DeliveryOrder) => {
    setCustomOrders(prev => [order, ...prev]);
  };

  const handleSelectServiceFromCatalog = (serviceId: string) => {
    setActiveServiceId(serviceId);
  };

  const handleForceSelectDestination = (neighborhoodId: string) => {
    // Simply lets child components request focus/update parameters
    console.log("Selected Destination Changed to:", neighborhoodId);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-orange-500 selection:text-slate-950 relative overflow-x-hidden">
      
      {/* Upper Subtle Speed Grid Background Decorator */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#e05a0005,transparent_50%)] pointer-events-none"></div>

      {/* Header Sticky / Navigation Node */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/15 relative group overflow-hidden">
              <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
              <Zap className="h-6 w-6 text-slate-950 animate-pulse" />
            </div>
            <div className="text-left">
              <span className="text-xl font-black tracking-tighter text-slate-900 uppercase flex items-center gap-1.5">
                DM FLASH <span className="text-orange-600 font-extrabold text-xs bg-orange-100 px-2 py-0.5 rounded-full border border-orange-200">LOGÍSTICA</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono tracking-wider block">Agilidade & Segurança em São Paulo</span>
            </div>
          </div>

          {/* Business Hours Status Panel */}
          <div className="hidden md:flex items-center gap-6">
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block uppercase tracking-wider">Horário Local SP</span>
              <span className="text-sm font-bold text-slate-905 font-mono tracking-widest flex items-center justify-end gap-1.5 text-slate-900">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping"></span>
                {localTime}
              </span>
            </div>

            <div className="h-8 w-[1px] bg-slate-200"></div>

            <a 
              href="https://api.whatsapp.com/send?phone=5511915994348"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all cursor-pointer hover:shadow-lg hover:shadow-emerald-600/10 active:scale-98"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>(11) 91599-4348</span>
            </a>
          </div>

        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* HERO INTRO & VALUE STATEMENT SECTION */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 lg:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-md">
          {/* Subtle light speed lines decoration */}
          <div className="absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(to_right,rgba(249,115,22,0.03)_1px,transparent_1px)] bg-[size:16px] pointer-events-none"></div>
          
          <div className="md:w-3/5 space-y-6 relative z-10 text-left">
            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-3.5 py-1.5 rounded-full text-xs font-bold border border-orange-200 uppercase tracking-widest">
              <Zap className="w-3.5 h-3.5" />
              Sua entrega no destino certo, no menor tempo
            </div>

            <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none">
              Agilidade, Segurança e <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">Compromisso</span> em Cada Entrega.
            </h1>

            <p className="text-slate-600 text-sm lg:text-base leading-relaxed">
              Realizamos retirada de documentos, serviços de cartório, malotes comerciais, bancários e coletas urgentes. Conectamos sua empresa aos principais pontos econômicos do centro de São Paulo instantaneamente.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <Check className="w-4 h-4 text-orange-600 bg-orange-100 p-0.5 rounded-full" />
                Coletas em 20 min
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <Check className="w-4 h-4 text-orange-600 bg-orange-100 p-0.5 rounded-full" />
                Atendimento Humano
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <Check className="w-4 h-4 text-orange-600 bg-orange-100 p-0.5 rounded-full" />
                Segurança Integral
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a 
                href="#simulator-container"
                className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-slate-950 font-extrabold text-sm rounded-xl flex items-center gap-2 transition-all cursor-pointer hover:shadow-lg hover:shadow-orange-500/15"
              >
                Simular Entrega Agora
                <ArrowRight className="w-4 h-4" />
              </a>
              
              <a 
                href="https://api.whatsapp.com/send?phone=5511915994348&text=Olá!%20Gostaria%20de%20falar%20com%20um%20atendente%20da%20DM%20Flash%20Logística."
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-xl flex items-center gap-2 transition-all cursor-pointer border border-slate-200"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                Conversar Conosco
              </a>
            </div>
          </div>

          {/* Beautiful generated Hero Branding Illustration */}
          <div className="md:w-2/5 flex justify-center relative">
            <div className="w-full max-w-sm rounded-2xl overflow-hidden border border-slate-200 shadow-xl relative group bg-white">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl blur opacity-10"></div>
              
              <img 
                src="/src/assets/images/dm_flash_paulista_1781219015944.jpg" 
                alt="DM Flash Moto Cargo na Avenida Paulista ao Nascer do Sol"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback layout in case resource loading fails or gets throttled
                  e.currentTarget.style.display = 'none';
                }}
                className="w-full h-auto object-cover opacity-95 group-hover:scale-102 transition-transform duration-500 select-none pointer-events-none" 
              />

              {/* Overlapping Info bubble representing real SP speed */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-3 border border-slate-100 shadow-lg flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">DM Flash Confiança</p>
                  <p className="text-[10px] text-slate-500">Coletas rápidas em Brás, Bom Retiro e Sé</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* INTERACTIVE WORKSPACE GRID (SIMULATOR + WORK logs) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: SIMULATOR & CLIENT ORDER HISTORY */}
          <div className="lg:col-span-7 space-y-8">
            <DeliverySimulator onNewOrder={handleAddNewOrder} />
            <OperationalLogs orders={customOrders} />
          </div>

          {/* RIGHT: DETAILED REGIONS & MAP INTEGRATION */}
          <div className="lg:col-span-5">
            <CoverageArea onSelectDestination={handleForceSelectDestination} />
          </div>

        </div>

        {/* SERVICES EXPANDED SHOWCASE CATALOG */}
        <div className="border-t border-slate-200 pt-10">
          <ServiceCatalog activeServiceId={activeServiceId} onSelectService={handleSelectServiceFromCatalog} />
        </div>

        {/* FREQUENTLY ASKED QUESTIONS SECTION */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 lg:p-8 space-y-6 shadow-md">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-orange-100 text-orange-600 rounded-xl">
              <AlertCircle className="w-5 h-5" />
            </span>
            <div className="text-left">
              <h3 className="text-xl font-bold tracking-tight text-slate-900">Dúvidas Frequentes (FAQ)</h3>
              <p className="text-xs text-slate-500">Esclarecemos suas principais dúvidas operacionais e de cobrança.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    type="button"
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 text-slate-700 hover:text-slate-950 hover:bg-slate-100/60 duration-200 cursor-pointer"
                  >
                    <span className="font-bold text-sm tracking-tight">{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-orange-600' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-200/60">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </main>

      {/* FOOTER BAR BRANDING */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 relative z-10 text-slate-300 text-xs text-center md:text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shadow-md">
                <Zap className="h-5 w-5 text-slate-950" />
              </div>
              <span className="text-lg font-black tracking-tighter text-white">
                DM FLASH LOGÍSTICA
              </span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              Sua entrega no destino certo, no menor tempo possível. Atendimento dedicado para empresas, escritórios e pessoas físicas na Grande São Paulo.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold uppercase tracking-wider text-xs">Nossos Serviços</h4>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-350">
              <span className="hover:text-orange-400 cursor-pointer duration-100 transition-colors">Documentos</span>
              <span className="hover:text-orange-400 cursor-pointer duration-100 transition-colors">Bancários</span>
              <span className="hover:text-orange-400 cursor-pointer duration-100 transition-colors">Cartórios</span>
              <span className="hover:text-orange-400 cursor-pointer duration-100 transition-colors">Shoppings</span>
              <span className="hover:text-orange-400 cursor-pointer duration-100 transition-colors">Urgentes</span>
              <span className="hover:text-orange-400 cursor-pointer duration-100 transition-colors">Malotes</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-wider text-xs">Contato Direto</h4>
            <div className="space-y-2">
              <a 
                href="https://api.whatsapp.com/send?phone=5511915994348"
                className="flex items-center justify-center md:justify-start gap-2 text-orange-400 hover:text-orange-300 font-bold"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp: (11) 91599-4348</span>
              </a>
              <p className="text-[11px] text-slate-400">
                Atendimento de Segunda a Sexta: 08:00 às 18:00
              </p>
              <p className="text-[11px] text-slate-400">
                Rua Barão de Limeira, 13 - Conj. 312 — São Paulo - SP
              </p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-800 text-center text-[10px] text-slate-400">
          <p>© {new Date().getFullYear()} DM FLASH LOGÍSTICA. Todos os direitos reservados. CNPJ: 65.389.300/0001-50.</p>
          <p className="mt-1">Feito com foco em performance e agilidade para logística em São Paulo central.</p>
        </div>
      </footer>

    </div>
  );
}
