/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MapPin, ArrowRight, Zap, Clock, ShieldCheck, Check } from 'lucide-react';
import { NEIGHBORHOODS, SERVICES } from '../data';
import { DeliveryOrder } from '../types';

interface SimulatorProps {
  onNewOrder: (order: DeliveryOrder) => void;
}

export const DeliverySimulator: React.FC<SimulatorProps> = ({ onNewOrder }) => {
  const [pickupId, setPickupId] = useState<string>(NEIGHBORHOODS[0].id);
  const [customPickup, setCustomPickup] = useState<string>('');
  
  const [deliveryId, setDeliveryId] = useState<string>(NEIGHBORHOODS[1].id);
  const [customDelivery, setCustomDelivery] = useState<string>('');

  const [serviceId, setServiceId] = useState<string>(SERVICES[0].id);
  const [isUrgent, setIsUrgent] = useState<boolean>(false);
  const [clientName, setClientName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [remarks, setRemarks] = useState<string>('');

  // Calculations
  const [price, setPrice] = useState<number>(0);
  const [time, setTime] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  useEffect(() => {
    // Generate simulated price
    const pNeighborhood = NEIGHBORHOODS.find(n => n.id === pickupId);
    const dNeighborhood = NEIGHBORHOODS.find(n => n.id === deliveryId);

    let base = 12.0;
    let avgTime = 25;

    if (pNeighborhood) {
      base = pNeighborhood.basePrice;
      avgTime = pNeighborhood.averageTimeMinutes;
    } else {
      base = 16.0; // custom pickup price
      avgTime = 35;
    }

    if (dNeighborhood) {
      base += dNeighborhood.basePrice * 0.6; // weight delivery target
      avgTime = Math.max(avgTime, dNeighborhood.averageTimeMinutes) + 5;
    } else {
      base += 10.0; // custom delivery price suffix
      avgTime += 15;
    }

    // Add service tax
    const currentService = SERVICES.find(s => s.id === serviceId);
    if (currentService) {
      if (currentService.id === 'cartorio') base += 10; // extra notary desk service
      if (currentService.id === 'banco') base += 12; // extra security bank service
      if (currentService.id === 'malotes') base += 8; // heavy volume
    }

    // Urgent booster
    if (isUrgent) {
      base += 6.50;
      avgTime = Math.max(15, Math.round(avgTime * 0.7)); // speeds up delivery time
    }

    setPrice(Number(base.toFixed(2)));
    setTime(avgTime);

    // Speed-up subtle UI flash to represent "calculation in progress"
    setIsAnimating(true);
    const t = setTimeout(() => setIsAnimating(false), 350);
    return () => clearTimeout(t);
  }, [pickupId, customPickup, deliveryId, customDelivery, serviceId, isUrgent]);

  const handleCreateWhatsAppLink = (e: React.FormEvent) => {
    e.preventDefault();

    const pName = pickupId === 'outro' ? customPickup : NEIGHBORHOODS.find(n => n.id === pickupId)?.name;
    const dName = deliveryId === 'outro' ? customDelivery : NEIGHBORHOODS.find(n => n.id === deliveryId)?.name;
    const sName = SERVICES.find(s => s.id === serviceId)?.title;

    if (!pName || !dName) {
      alert('Por favor, defina um local de coleta e entrega válido.');
      return;
    }

    // Format message
    const msg = `Olá *DM Flash Logística*! 👋 Gostaria de solicitar um serviço express:
----------------------------------------
👤 *Cliente:* ${clientName || 'Não Informado'}
📞 *Contato:* ${phone || 'Não Informado'}
🚚 *Serviço:* ${sName} (${isUrgent ? '🚀 PRIORIDADE MÁXIMA' : '⚡ Padrão Express'})

📍 *Retirada em:* ${pName}
🏁 *Entrega em:* ${dName}
${remarks ? `📝 *Observação:* ${remarks}\n` : ''}
💰 *Valor Estimado:* R$ ${price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
⏱️ *Tempo Estimado:* ~${time} minutos
----------------------------------------
Sua entrega no destino certo, no menor tempo possível!`;

    const encodedMsg = encodeURIComponent(msg);
    const waUrl = `https://api.whatsapp.com/send?phone=5511915994348&text=${encodedMsg}`;

    // Add order to our client logs so it lists beautifully in the local history pane
    const newOrder: DeliveryOrder = {
      id: `DM-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: clientName || 'Visitante',
      phone: phone || '(11) 91599-4348',
      pickupAddress: pName,
      deliveryAddress: dName,
      serviceType: sName || 'Coleta Rápida',
      estimatedPrice: price,
      estimatedTime: time,
      observations: remarks,
      status: 'Pendente',
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    onNewOrder(newOrder);

    // Redirect user to WhatsApp
    window.open(waUrl, '_blank');
  };

  return (
    <div id="simulator-container" className="bg-white border border-slate-200 rounded-3xl shadow-xl p-6 lg:p-8 text-slate-850 relative overflow-hidden">
      {/* Visual lighting background decorator representing flash */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="relative z-10 text-slate-800">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <span className="p-2 bg-orange-100 text-orange-600 rounded-xl animate-pulse">
              <Zap className="h-5 w-5 fill-current" />
            </span>
            <h3 id="simulator-heading" className="text-xl font-bold tracking-tight text-slate-905">Simulador de Custos & Rota</h3>
          </div>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full border border-emerald-200/80 flex items-center gap-1.5 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            Motoboys Prontos
          </span>
        </div>

        <form onSubmit={handleCreateWhatsAppLink} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Pickup Neighborhood */}
            <div className="space-y-2 text-left">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                1. Local de Retirada (Coleta)
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-orange-500" />
                <select
                  value={pickupId}
                  onChange={(e) => setPickupId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-orange-500 transition-colors cursor-pointer"
                >
                  {NEIGHBORHOODS.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.name} (Central)
                    </option>
                  ))}
                  <option value="outro">Outro Bairro / Endereço</option>
                </select>
              </div>
              {pickupId === 'outro' && (
                <input
                  type="text"
                  required
                  placeholder="Digite o bairro ou rua completa"
                  value={customPickup}
                  onChange={(e) => setCustomPickup(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-orange-500 transition-colors focus:ring-1 focus:ring-orange-500 mt-2"
                />
              )}
            </div>

            {/* Delivery Neighborhood */}
            <div className="space-y-2 text-left">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                2. Local de Entrega (Destino)
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-emerald-600" />
                <select
                  value={deliveryId}
                  onChange={(e) => setDeliveryId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-orange-500 transition-colors cursor-pointer"
                >
                  {NEIGHBORHOODS.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.name} (Central)
                    </option>
                  ))}
                  <option value="outro">Outro Bairro / Endereço</option>
                </select>
              </div>
              {deliveryId === 'outro' && (
                <input
                  type="text"
                  required
                  placeholder="Digite o bairro ou rua de destino"
                  value={customDelivery}
                  onChange={(e) => setCustomDelivery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-orange-500 transition-colors focus:ring-1 focus:ring-orange-500 mt-2"
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Service Type Selection */}
            <div className="space-y-2 text-left">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                3. Categoria de Serviço
              </label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-orange-500 transition-colors cursor-pointer"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Service Mode Checklist (Urgent toggle) */}
            <div className="flex items-center justify-between bg-slate-50 border border-slate-200 p-3 rounded-xl text-left">
              <div className="flex flex-col">
                <span className="text-sm font-semibold flex items-center gap-1 text-slate-800">
                  🚀 Atendimento Urgente <span className="text-orange-600 text-xs font-normal">(Prioridade)</span>
                </span>
                <span className="text-xs text-slate-500">Coleta prioritária, tempo reduzido</span>
              </div>
              <button
                type="button"
                onClick={() => setIsUrgent(!isUrgent)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  isUrgent ? 'bg-orange-500' : 'bg-slate-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isUrgent ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Quick Pricing Preview Node */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-orange-100 rounded-xl text-orange-600 mt-0.5">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Tempo Previsto</p>
                <p className={`text-lg font-bold text-slate-800 transition-all duration-300 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100'}`}>
                  ~ {time} min
                </p>
                <p className="text-[10px] text-slate-400">Com base no trânsito de SP</p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t md:border-t-0 md:border-l border-slate-200 pt-3 md:pt-0 md:pl-4">
              <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 mt-0.5">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Valor Estimado</p>
                <p className={`text-2xl font-black text-emerald-600 transition-all duration-300 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100'}`}>
                  R$ {price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-[10px] text-slate-400">Sem taxas de espera</p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t md:border-t-0 md:border-l border-slate-200 pt-3 md:pt-0 md:pl-4">
              <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600 mt-0.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Segurança Flash</p>
                <p className="text-sm font-bold text-slate-800 mt-0.5 font-sans">Garantia DM</p>
                <p className="text-[10px] text-slate-400">Rastreio e protocolo inclusos</p>
              </div>
            </div>
          </div>

          {/* User contact details */}
          <div className="border-t border-slate-100 pt-5 space-y-4 text-left">
            <h4 className="text-xs font-bold text-orange-600 uppercase tracking-wide">
              📋 Dados Para Solicitação Direta
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-500">Seu Nome / Empresa</label>
                <input
                  type="text"
                  placeholder="Ex: Carlos - Loja Central"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500">Seu WhatsApp</label>
                <input
                  type="tel"
                  placeholder="Ex: (11) 99999-9999"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-500">Detalhes ou Objetos da Entrega (Opcional)</label>
              <textarea
                rows={2}
                placeholder="Ex: Coleta na portaria, procurar por Joana. Objeto: envelope de tamanho A4 contendo contrato assinado."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
          </div>

          {/* Action Call for WhatsApp Submission */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-extrabold text-base rounded-2xl py-4 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 active:scale-98"
          >
            <span>Confirmar e Chamar no WhatsApp</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-center text-[11px] text-slate-400">
            *O valor estimado baseia-se em condições normais de tráfego. Sujeito a reajustes para tempo extra de espera.
          </p>
        </form>
      </div>
    </div>
  );
};
