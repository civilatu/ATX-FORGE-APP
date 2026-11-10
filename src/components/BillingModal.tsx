'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Check,
  Sparkles,
  Zap,
  Shield,
  Coins,
  CreditCard,
  CheckCircle2,
} from 'lucide-react';

interface BillingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BillingModal: React.FC<BillingModalProps> = ({ isOpen, onClose }) => {
  const { settings, updateSettings } = useApp();
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [purchasedBanner, setPurchasedBanner] = useState(false);

  if (!isOpen) return null;

  const handleBuyTokens = (amount: number, costUSD: number) => {
    updateSettings({
      tokenBudget: settings.tokenBudget + amount,
      totalSpentUSD: settings.totalSpentUSD + costUSD,
    });
    setPurchasedBanner(true);
    setTimeout(() => setPurchasedBanner(false), 2500);
  };

  const plans = [
    {
      id: 'free',
      name: 'Starter / Personal',
      price: '$0',
      period: 'forever',
      description: 'Ideal for prototyping ideas and initial personal use.',
      features: ['50k Monthly AI Tokens', '2 Active Projects', 'Basic Code Generation', 'Community Forum'],
    },
    {
      id: 'pro',
      name: 'Pro Creator',
      price: '$29',
      period: '/ month',
      popular: true,
      description: 'Full-stack generation, visual studio editing, and custom domains.',
      features: [
        '500k Monthly AI Tokens',
        'Unlimited Active Projects',
        'Full Source Code ZIP Export',
        'One-Click Cloud Edge Publishing',
        'Personal API Key Support',
      ],
    },
    {
      id: 'business',
      name: 'Business & Team',
      price: '$89',
      period: '/ month',
      description: 'For growing businesses building custom client software solutions.',
      features: [
        '2.5M Monthly AI Tokens',
        'Autonomous AI Debugger',
        'Direct GitHub Synchronization',
        'Team Member Permissions',
        'Priority Multi-Model Routing',
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Commercial Plans & AI Credits</h3>
              <p className="text-xs text-slate-400">
                Scale your application development bandwidth as your projects grow.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {purchasedBanner && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-emerald-400 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Token credits successfully credited to your workspace!</span>
            </div>
          )}

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`p-5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-950 border-brand-500/80 ring-1 ring-brand-500/40 shadow-xl'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div>
                    {plan.popular && (
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-brand-500/20 text-brand-300 border border-brand-500/30 mb-2">
                        Most Popular
                      </span>
                    )}
                    <h4 className="font-bold text-white text-sm">{plan.name}</h4>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-2xl font-black text-white">{plan.price}</span>
                      <span className="text-xs text-slate-400">{plan.period}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">{plan.description}</p>

                    <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-2">
                      {plan.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                        isSelected
                          ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-md'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      {isSelected ? 'Active Selection' : 'Select Plan'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pay-as-you-go Credit Top-Ups */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Coins className="w-4 h-4 text-amber-400" />
                  <span>Instant Pay-As-You-Go Token Packs</span>
                </h4>
                <p className="text-xs text-slate-400">
                  Top up tokens directly without changing your monthly subscription plan.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <button
                onClick={() => handleBuyTokens(250000, 5)}
                className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-left transition-all group"
              >
                <div className="text-xs font-bold text-white group-hover:text-amber-400">
                  +250,000 Tokens
                </div>
                <div className="text-sm font-black text-amber-400 mt-1">$5.00 USD</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Approx ~6 full app blueprints</div>
              </button>

              <button
                onClick={() => handleBuyTokens(1000000, 18)}
                className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-left transition-all group"
              >
                <div className="text-xs font-bold text-white group-hover:text-amber-400">
                  +1,000,000 Tokens
                </div>
                <div className="text-sm font-black text-amber-400 mt-1">$18.00 USD</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Approx ~25 complex applications</div>
              </button>

              <button
                onClick={() => handleBuyTokens(5000000, 75)}
                className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-left transition-all group"
              >
                <div className="text-xs font-bold text-white group-hover:text-amber-400">
                  +5,000,000 Tokens
                </div>
                <div className="text-sm font-black text-amber-400 mt-1">$75.00 USD</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Enterprise bulk development</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
