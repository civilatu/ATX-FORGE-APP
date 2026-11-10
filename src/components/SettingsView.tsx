'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AIProvider } from '../types';
import {
  Sliders,
  Key,
  Shield,
  Cpu,
  Coins,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { settings, updateSettings } = useApp();

  const [savedBanner, setSavedBanner] = useState(false);
  const [formData, setFormData] = useState({
    openaiKey: settings.openaiKey || '',
    geminiKey: settings.geminiKey || '',
    claudeKey: settings.claudeKey || '',
    defaultProvider: settings.defaultProvider || 'gemini',
    defaultModel: settings.defaultModel || 'gemini-1.5-pro',
    tokenBudget: settings.tokenBudget || 500000,
    spendLimitUSD: settings.spendLimitUSD || 50,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      openaiKey: formData.openaiKey,
      geminiKey: formData.geminiKey,
      claudeKey: formData.claudeKey,
      defaultProvider: formData.defaultProvider as AIProvider,
      defaultModel: formData.defaultModel,
      tokenBudget: Number(formData.tokenBudget),
      spendLimitUSD: Number(formData.spendLimitUSD),
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Top Header */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20 uppercase tracking-wider">
            Phase 1: Multi-Provider Intelligence
          </span>
        </div>
        <h1 className="text-2xl font-bold text-white mt-1">AI Intelligence & Security Vault</h1>
        <p className="text-xs text-slate-400 mt-1">
          Configure your personal AI provider credentials, model routing, and token spend thresholds.
        </p>
      </div>

      {savedBanner && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Settings successfully saved and synchronized locally.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Provider Keys */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Key className="w-4 h-4 text-brand-400" />
            <span>AI Provider API Keys</span>
          </h2>
          <p className="text-xs text-slate-400">
            Keys are kept strictly in your local secure storage and used only to power planning, code synthesis, and error correction.
          </p>

          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Google Gemini API Key
              </label>
              <input
                type="password"
                value={formData.geminiKey}
                onChange={(e) => setFormData({ ...formData, geminiKey: e.target.value })}
                placeholder="AIzaSy..."
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                OpenAI API Key
              </label>
              <input
                type="password"
                value={formData.openaiKey}
                onChange={(e) => setFormData({ ...formData, openaiKey: e.target.value })}
                placeholder="sk-proj-..."
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Anthropic Claude API Key
              </label>
              <input
                type="password"
                value={formData.claudeKey}
                onChange={(e) => setFormData({ ...formData, claudeKey: e.target.value })}
                placeholder="sk-ant-..."
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-500 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Model Routing & Strategy */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-sky-400" />
            <span>Default Engine & Autonomous Model Routing</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Primary Intelligence Provider
              </label>
              <select
                value={formData.defaultProvider}
                onChange={(e) => setFormData({ ...formData, defaultProvider: e.target.value as AIProvider })}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-500"
              >
                <option value="gemini">Google Gemini (Recommended for Blueprints & Vision)</option>
                <option value="openai">OpenAI GPT-4o (High-Precision Code Synthesis)</option>
                <option value="claude">Anthropic Claude 3.5 Sonnet (Refined Architecture)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Target Model
              </label>
              <select
                value={formData.defaultModel}
                onChange={(e) => setFormData({ ...formData, defaultModel: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-500"
              >
                <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                <option value="gemini-1.5-flash">Gemini 1.5 Flash (Ultra-Fast)</option>
                <option value="gpt-4o">GPT-4o</option>
                <option value="claude-3-5-sonnet">Claude 3.5 Sonnet</option>
              </select>
            </div>
          </div>
        </div>

        {/* Spend Limits & Guardrails */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Coins className="w-4 h-4 text-amber-400" />
            <span>Token Budget & Safety Caps</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Monthly Token Budget: {Number(formData.tokenBudget).toLocaleString()} tokens
              </label>
              <input
                type="range"
                min="50000"
                max="2000000"
                step="50000"
                value={formData.tokenBudget}
                onChange={(e) => setFormData({ ...formData, tokenBudget: Number(e.target.value) })}
                className="w-full accent-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Monthly Spend Limit: ${formData.spendLimitUSD}.00 USD
              </label>
              <input
                type="range"
                min="5"
                max="250"
                step="5"
                value={formData.spendLimitUSD}
                onChange={(e) => setFormData({ ...formData, spendLimitUSD: Number(e.target.value) })}
                className="w-full accent-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-lg shadow-brand-500/20 transition-all"
          >
            Save Preferences
          </button>
        </div>
      </form>
    </div>
  );
};
