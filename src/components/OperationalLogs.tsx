/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { DeliveryOrder } from '../types';
import { Navigation, ShieldAlert, CheckCircle, Clock } from 'lucide-react';

interface OperationalLogsProps {
  orders: DeliveryOrder[];
}

export const OperationalLogs: React.FC<OperationalLogsProps> = ({ orders }) => {
  const [liveOrders, setLiveOrders] = useState<DeliveryOrder[]>([]);

  // Pre-seed some realistic operational dispatches in São Paulo Central area
  useEffect(() => {
    const defaultOrders: DeliveryOrder[] = [
      {
        id: 'DM-3841',
        clientName: 'Confecções L.A. (Brás)',
        phone: '(11) 91599-4348',
        pickupAddress: 'Brás',
        deliveryAddress: 'Bela Vista',
        serviceType: 'Coletas Urgentes',
        estimatedPrice: 22.0,
        estimatedTime: 22,
        status: 'Entregue',
        timestamp: '15:20'
      },
      {
        id: 'DM-3950',
        clientName: 'Advocacia Pinheiro',
        phone: '(11) 91599-4348',
        pickupAddress: 'República',
        deliveryAddress: 'Sé',
        serviceType: 'Serviços de Cartório',
        estimatedPrice: 23.0,
        estimatedTime: 18,
        status: 'Em Rota',
        timestamp: '15:35'
      },
      {
        id: 'DM-3958',
        clientName: 'M&A Calçados',
        phone: '(11) 91599-4348',
        pickupAddress: '25 de Março',
        deliveryAddress: 'Bom Retiro',
        serviceType: 'E-commerce e Lojas',
        estimatedPrice: 21.0,
        estimatedTime: 25,
        status: 'Coletando',
        timestamp: '15:42'
      }
    ];

    setLiveOrders([...orders, ...defaultOrders]);
  }, [orders]);

  // Periodic random status simulator (e.g., transition "Coletando" to "Em Rota" then "Entregue")
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveOrders(prev => {
        return prev.map(order => {
          if (order.status === 'Pendente') {
            return { ...order, status: 'Coletando' };
          } else if (order.status === 'Coletando' && Math.random() > 0.6) {
            return { ...order, status: 'Em Rota' };
          } else if (order.status === 'Em Rota' && Math.random() > 0.7) {
            return { ...order, status: 'Entregue' };
          }
          return order;
        });
      });
    }, 11000);

    return () => clearInterval(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Entregue':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
      case 'Em Rota':
        return 'bg-amber-50 text-amber-700 border border-amber-200 animate-pulse';
      case 'Coletando':
        return 'bg-blue-50 text-blue-700 border border-blue-200';
      case 'Pendente':
      default:
        return 'bg-slate-100 text-slate-600 border border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Entregue':
        return <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />;
      case 'Em Rota':
        return <Navigation className="w-3.5 h-3.5 text-amber-600 rotate-45" />;
      case 'Coletando':
        return <Clock className="w-3.5 h-3.5 text-blue-600" />;
      case 'Pendente':
      default:
        return <ShieldAlert className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-slate-800 overflow-hidden relative shadow-md text-left">
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-slate-900">🎯 Painel de Monitoramento DM Flash</h3>
          <p className="text-xs text-slate-500">Atividades operacionais e simulações recentes nas últimas 2 horas.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span className="text-xs font-mono text-emerald-600 font-bold">LIVE-OPS</span>
        </div>
      </div>

      <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
        {liveOrders.map((order, idx) => (
          <div 
            key={`${order.id}-${idx}`}
            className="p-4 bg-slate-50 border border-slate-200 hover:border-orange-300 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 transition-all"
          >
            <div className="flex items-start gap-3 w-full md:w-auto">
              <span className="text-xs font-mono bg-white border border-slate-200 text-orange-600 px-2 py-1 rounded-md font-semibold mt-0.5 shrink-0 shadow-sm">
                {order.id}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-800">{order.clientName}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{order.timestamp}</span>
                </div>
                
                <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-1">
                  <span className="font-semibold text-slate-700">{order.pickupAddress}</span>
                  <span className="text-orange-500">➔</span>
                  <span className="font-semibold text-slate-700">{order.deliveryAddress}</span>
                </div>
                
                <p className="text-[11px] text-slate-400 mt-0.5 font-sans">
                  Modalidade: {order.serviceType}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between w-full md:w-auto md:justify-end gap-3 border-t md:border-t-0 border-slate-200 pt-2.5 md:pt-0">
              <div className="text-left md:text-right">
                <p className="text-xs text-slate-450">Estimativa</p>
                <p className="text-sm font-extrabold text-slate-800">
                  R$ {order.estimatedPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              
              <div className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-bold select-none ${getStatusColor(order.status)}`}>
                {getStatusIcon(order.status)}
                <span>{order.status}</span>
              </div>
            </div>
          </div>
        ))}

        {liveOrders.length === 0 && (
          <div className="py-8 text-center text-slate-400 text-sm">
            Nenhuma simulação ou envio ativo no momento. Use o painel acima para calcular!
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap gap-x-6 gap-y-2 items-center text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
          Preparo / Retirada
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
          Em Trânsito / Entrega
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          Concluído com Protocolo
        </span>
      </div>
    </div>
  );
};
