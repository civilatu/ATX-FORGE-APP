'use client';

import React, { useState } from 'react';
import {
  Layers,
  ArrowRight,
  Shield,
  Zap,
  CheckCircle2,
  Send,
  Calculator,
  Mail,
} from 'lucide-react';

export const AtxTechCorpSim: React.FC = () => {
  const [teamSize, setTeamSize] = useState(15);
  const [appsCount, setAppsCount] = useState(4);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');

  // Calculate estimated savings
  const traditionalCost = appsCount * 35000;
  const appForgeCost = appsCount * 3000 + teamSize * 250;
  const estimatedSavings = Math.max(0, traditionalCost - appForgeCost);
  const timeSavedWeeks = appsCount * 12;

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      setInquiryName('');
      setInquiryEmail('');
    }, 4000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl text-slate-100 font-sans">
      {/* Corporate Header */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-600 flex items-center justify-center text-white font-bold shadow-md">
            ATX
          </div>
          <div>
            <h2 className="font-bold text-base text-white tracking-tight">ATX Technologies</h2>
            <p className="text-xs text-slate-400">Enterprise AI Software & Autonomous Infrastructure</p>
          </div>
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
          Corporate Portal
        </span>
      </div>

      {/* Hero & ROI Calculator */}
      <div className="p-6 md:p-8 space-y-8">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-sky-950/60 to-slate-900 border border-sky-800/40">
          <h3 className="text-xl sm:text-2xl font-black text-white">
            Pioneering Autonomous Enterprise Development
          </h3>
          <p className="text-xs text-slate-300 mt-2 max-w-xl leading-relaxed">
            ATX Technologies builds mission-critical digital systems, automated workflow pipelines, and AI platforms for high-growth enterprises worldwide.
          </p>
        </div>

        {/* ROI Calculator Section */}
        <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-5">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-sky-400" />
            <h4 className="font-bold text-sm text-white">
              Enterprise Software Value & ROI Estimator
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Development Team Size: <span className="text-white font-bold">{teamSize} Engineers</span>
              </label>
              <input
                type="range"
                min="2"
                max="100"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full accent-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Applications Planned This Year: <span className="text-white font-bold">{appsCount} Apps</span>
              </label>
              <input
                type="range"
                min="1"
                max="25"
                value={appsCount}
                onChange={(e) => setAppsCount(Number(e.target.value))}
                className="w-full accent-sky-500"
              />
            </div>
          </div>

          {/* Results Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-800">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-slate-400 text-xs block">Estimated Capital Saved</span>
              <span className="text-2xl font-black text-emerald-400 mt-1 block">
                ${estimatedSavings.toLocaleString()} USD
              </span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-slate-400 text-xs block">Engineering Time Accelerated</span>
              <span className="text-2xl font-black text-sky-400 mt-1 block">
                {timeSavedWeeks} Weeks
              </span>
            </div>
          </div>
        </div>

        {/* Contact & Consultation Form */}
        <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-sky-400" />
            <h4 className="font-bold text-sm text-white">Schedule Enterprise Consultation</h4>
          </div>

          {inquirySent ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-emerald-400 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Inquiry received! An ATX Technologies partner will contact you shortly.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmitInquiry} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={inquiryName}
                onChange={(e) => setInquiryName(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
              />
              <input
                type="email"
                placeholder="Enterprise Work Email"
                required
                value={inquiryEmail}
                onChange={(e) => setInquiryEmail(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Request Briefing</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
