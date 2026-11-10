'use client';

import React, { useState } from 'react';
import {
  Scissors,
  Users,
  Sparkles,
  Plus,
  CheckCircle2,
  Clock,
  Shirt,
  Calendar,
  DollarSign,
  ChevronRight,
} from 'lucide-react';

interface ClientOrder {
  id: string;
  client: string;
  garment: string;
  stage: 'Consultation' | 'Drafting' | 'Fitting' | 'Completed';
  price: number;
  deliveryDate: string;
}

export const AtsFashionSim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'orders' | 'measurements' | 'lookbook'>('orders');
  const [orders, setOrders] = useState<ClientOrder[]>([
    {
      id: 'ORD-701',
      client: 'Lady Genevieve',
      garment: 'Emerald Silk Velvet Evening Gown',
      stage: 'Fitting',
      price: 1850,
      deliveryDate: '2026-11-20',
    },
    {
      id: 'ORD-702',
      client: 'Senator Michael Briggs',
      garment: 'Midnight Navy Bespoke Cashmere Tuxedo',
      stage: 'Drafting',
      price: 2400,
      deliveryDate: '2026-11-28',
    },
    {
      id: 'ORD-703',
      client: 'Zainab Al-Mansoor',
      garment: 'Gold Embroidered Luxury Agbada Set',
      stage: 'Consultation',
      price: 1600,
      deliveryDate: '2026-12-05',
    },
  ]);

  const [measurements, setMeasurements] = useState([
    {
      client: 'Lady Genevieve',
      phone: '+1 (555) 392-1084',
      chest: '36"',
      waist: '27"',
      hip: '39"',
      shoulder: '16"',
      inseam: '32"',
    },
    {
      client: 'Senator Michael Briggs',
      phone: '+1 (555) 882-9912',
      chest: '44"',
      waist: '36"',
      hip: '42"',
      shoulder: '19.5"',
      inseam: '33"',
    },
  ]);

  const handleAdvanceStage = (id: string) => {
    const stages: ClientOrder['stage'][] = ['Consultation', 'Drafting', 'Fitting', 'Completed'];
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== id) return ord;
        const currentIdx = stages.indexOf(ord.stage);
        const nextStage = stages[Math.min(stages.length - 1, currentIdx + 1)];
        return { ...ord, stage: nextStage };
      })
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl text-slate-100 font-sans">
      {/* Studio Header */}
      <div className="bg-[#100d07] border-b border-amber-900/30 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-yellow-500 flex items-center justify-center text-slate-950 font-serif font-black shadow-lg">
            ATS
          </div>
          <div>
            <h2 className="font-serif font-bold text-base text-amber-200 tracking-wide">
              ATS Fashion Studio
            </h2>
            <p className="text-xs text-amber-400/60 font-sans">
              Bespoke Haute Couture & Client Order Management
            </p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-amber-900/40">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Order Pipeline
          </button>
          <button
            onClick={() => setActiveTab('measurements')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'measurements'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Measurement Vault
          </button>
          <button
            onClick={() => setActiveTab('lookbook')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'lookbook'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Lookbook
          </button>
        </div>
      </div>

      {/* Main Tab Body */}
      <div className="p-6 md:p-8">
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-amber-400" />
                  <span>Bespoke Tailoring Pipeline ({orders.length} Active Commissions)</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Track fittings, cutting stages, and client delivery dates.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {ord.id}
                      </span>
                      <h4 className="font-semibold text-sm text-white">{ord.garment}</h4>
                    </div>
                    <p className="text-xs text-slate-400">
                      Client: <span className="text-slate-200 font-medium">{ord.client}</span> • Delivery: {ord.deliveryDate}
                    </p>
                    <div className="text-xs font-bold text-emerald-400 pt-1">
                      ${ord.price.toLocaleString()} USD
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                        ord.stage === 'Completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : ord.stage === 'Fitting'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      }`}
                    >
                      {ord.stage}
                    </span>

                    {ord.stage !== 'Completed' && (
                      <button
                        onClick={() => handleAdvanceStage(ord.id)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
                      >
                        <span>Advance</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'measurements' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-400" />
              <span>Digital Client Measurement Vault</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {measurements.map((client, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3"
                >
                  <div className="border-b border-slate-800 pb-2">
                    <h4 className="font-bold text-white text-sm">{client.client}</h4>
                    <span className="text-xs text-slate-400 font-mono">{client.phone}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                    <div className="bg-slate-900 p-2 rounded-lg text-center">
                      <span className="text-slate-500 block text-[10px]">CHEST</span>
                      <span className="text-white font-bold">{client.chest}</span>
                    </div>
                    <div className="bg-slate-900 p-2 rounded-lg text-center">
                      <span className="text-slate-500 block text-[10px]">WAIST</span>
                      <span className="text-white font-bold">{client.waist}</span>
                    </div>
                    <div className="bg-slate-900 p-2 rounded-lg text-center">
                      <span className="text-slate-500 block text-[10px]">HIP</span>
                      <span className="text-white font-bold">{client.hip}</span>
                    </div>
                    <div className="bg-slate-900 p-2 rounded-lg text-center">
                      <span className="text-slate-500 block text-[10px]">SHOULDER</span>
                      <span className="text-white font-bold">{client.shoulder}</span>
                    </div>
                    <div className="bg-slate-900 p-2 rounded-lg text-center">
                      <span className="text-slate-500 block text-[10px]">INSEAM</span>
                      <span className="text-white font-bold">{client.inseam}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'lookbook' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Curated Haute Couture Lookbook</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="h-32 rounded-lg bg-gradient-to-tr from-emerald-950 via-slate-900 to-amber-950/40 flex items-center justify-center text-amber-300 font-serif text-sm">
                  Emerald Velvet Gown
                </div>
                <h4 className="font-bold text-xs text-white">Autumn Haute Gala</h4>
                <p className="text-[11px] text-slate-400">Hand-stitched silk lining & swarovski corset</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="h-32 rounded-lg bg-gradient-to-tr from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center text-blue-300 font-serif text-sm">
                  Midnight Tuxedo
                </div>
                <h4 className="font-bold text-xs text-white">Imperial Double-Breasted</h4>
                <p className="text-[11px] text-slate-400">Italian super 160s wool with satin lapel</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="h-32 rounded-lg bg-gradient-to-tr from-yellow-950/60 via-slate-900 to-amber-900/40 flex items-center justify-center text-yellow-300 font-serif text-sm">
                  Gold Heritage Agbada
                </div>
                <h4 className="font-bold text-xs text-white">Regal Monarch Collection</h4>
                <p className="text-[11px] text-slate-400">Bespoke embroidery on premium Swiss damask</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
