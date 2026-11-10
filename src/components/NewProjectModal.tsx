'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AppCategory } from '../types';
import { PILOT_TEMPLATES } from '../lib/templates';
import {
  X,
  Sparkles,
  Layers,
  ArrowRight,
  Compass,
  FileCheck2,
} from 'lucide-react';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({ isOpen, onClose }) => {
  const { createProject, setCurrentView } = useApp();

  const [mode, setMode] = useState<'plan_first' | 'template'>('plan_first');
  const [appName, setAppName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<AppCategory>('business');

  if (!isOpen) return null;

  const handleCreate = (templateId?: string) => {
    const created = createProject(appName, category, description, templateId);
    onClose();
    // Reset inputs
    setAppName('');
    setDescription('');
    // Direct user straight to Plan & Blueprint
    setCurrentView('blueprint');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span>Forge a New Application</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Choose your development method to start planning and building.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Toggle */}
        <div className="px-6 pt-4 flex gap-2 border-b border-slate-800/80 bg-slate-950/40">
          <button
            onClick={() => setMode('plan_first')}
            className={`pb-3 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
              mode === 'plan_first'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Plan-First AI Discovery</span>
          </button>
          <button
            onClick={() => setMode('template')}
            className={`pb-3 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
              mode === 'template'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            <span>PRD Pilot Starters</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {mode === 'plan_first' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Application Name
                </label>
                <input
                  type="text"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  placeholder="e.g. HealthTrack Portal, Apex Real Estate..."
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Primary Domain / Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AppCategory)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="business">Business & Enterprise Management</option>
                  <option value="school_cbt">School Management & Computer-Based Testing</option>
                  <option value="fashion_ecommerce">Fashion Studio & Bespoke Tailoring</option>
                  <option value="marketplace">Multi-Vendor Marketplace</option>
                  <option value="crm_erp">CRM & ERP Solutions</option>
                  <option value="fintech">Fintech & Invoicing</option>
                  <option value="healthcare">Healthcare & Clinical Admin</option>
                  <option value="custom">Custom Application Idea</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Describe What You Want to Build
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your goals in plain English: 'A CBT testing application with 60-minute timers, student login, question bank, and printable score reports...'"
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-brand-500 resize-none leading-relaxed"
                />
              </div>

              <div className="pt-2">
                <button
                  onClick={() => handleCreate()}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-sky-500 hover:from-brand-500 hover:to-sky-400 text-white font-bold text-xs shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Application Blueprint</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-slate-400">
                Select one of the PRD-defined pilot benchmarks to test right away:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PILOT_TEMPLATES.map((tpl) => (
                  <div
                    key={tpl.id}
                    onClick={() => handleCreate(tpl.id)}
                    className="p-4 rounded-xl border border-slate-800 bg-slate-950/70 hover:border-brand-500/60 hover:bg-slate-950 cursor-pointer transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                          {tpl.badge}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {tpl.blueprint.databaseSchema.length} Tables
                        </span>
                      </div>
                      <h4 className="font-bold text-white text-xs group-hover:text-brand-300">
                        {tpl.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                        {tpl.tagline}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-brand-400 font-semibold">
                      <span>Launch Template</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
