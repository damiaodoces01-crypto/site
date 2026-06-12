/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  iconName: string;
  description: string;
  benefits: string[];
}

export interface Neighborhood {
  id: string;
  name: string;
  basePrice: number;
  averageTimeMinutes: number;
  description: string;
}

export interface DeliveryOrder {
  id: string;
  clientName: string;
  phone: string;
  pickupAddress: string;
  deliveryAddress: string;
  serviceType: string;
  estimatedPrice: number;
  estimatedTime: number;
  observations?: string;
  status: 'Pendente' | 'Coletando' | 'Em Rota' | 'Entregue';
  timestamp: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
