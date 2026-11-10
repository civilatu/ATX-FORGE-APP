'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProjectBlueprint, BlueprintFeature, DatabaseTable } from '../types';
import {
  Sparkles,
  Send,
  CheckCircle2,
  ListPlus,
  Database,
  Palette,
  Compass,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Code2,
  Plus,
  Trash2,
} from 'lucide-react';

export const BlueprintView: React.FC = () => {
  const {
    activeProject,
    saveBlueprint,
    approveBlueprint,
    generateAppCode,
    setCurrentView,
    isGenerating,
  } = useApp();

  const [promptInput, setPromptInput] = useState('');
  const [messages, setMessages] = useState<
    { role: 'user' | 'assistant'; text: string; time: string }[]
  >([
    {
      role: 'assistant',
      text: `Hello! I am your AI Architect. Review your application blueprint on the right. You can describe changes, add new modules, or ask clarifying questions to refine your plan before we build.`,
      time: 'Just now',
    },
  ]);

  if (!activeProject || !activeProject.blueprint) {
    return (
      <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <Compass className="w-12 h-12 text-slate-600 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-white">No Active Blueprint</h3>
        <p className="text-xs text-slate-400 mt-1 mb-4">
          Select or create a project from the Dashboard to design an application blueprint.
        </p>
        <button
          onClick={() => setCurrentView('dashboard')}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-xs font-semibold"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  const bp = activeProject.blueprint;

  const handleSendMessage = () => {
    if (!promptInput.trim()) return;
    const userText = promptInput.trim();
    setPromptInput('');

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: userText, time: 'Just now' },
    ]);

    // Simulate AI requirement understanding and blueprint enhancement
    setTimeout(() => {
      const lower = userText.toLowerCase();
      let reply = `Understood. I have analyzed your request regarding "${userText}". I've updated the roadmap and ensured our architecture supports this capability.`;

      // If user asks to add something like notifications or payments
      if (lower.includes('payment') || lower.includes('billing')) {
        const newFeat: BlueprintFeature = {
          id: `feat-${Date.now()}`,
          title: 'Integrated Payment Gateway & Billing',
          description: 'Secure checkout, automated invoice generation, and transaction webhook verification.',
          priority: 'must_have',
          complexity: 'medium',
          status: 'planned',
        };
        const updatedBp: ProjectBlueprint = {
          ...bp,
          features: [...bp.features, newFeat],
        };
        saveBlueprint(activeProject.id, updatedBp);
        reply = `Added "Integrated Payment Gateway & Billing" as a Must-Have feature in your application blueprint!`;
      } else if (lower.includes('notification') || lower.includes('alert')) {
        const newFeat: BlueprintFeature = {
          id: `feat-${Date.now()}`,
          title: 'Real-time Alerts & Notification Center',
          description: 'In-app notification bell, sound alerts for crucial events, and email digests.',
          priority: 'should_have',
          complexity: 'low',
          status: 'planned',
        };
        const updatedBp: ProjectBlueprint = {
          ...bp,
          features: [...bp.features, newFeat],
        };
        saveBlueprint(activeProject.id, updatedBp);
        reply = `Added "Real-time Alerts & Notification Center" to your application blueprint!`;
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: reply, time: 'Just now' },
      ]);
    }, 700);
  };

  const handleApproveAndBuild = async () => {
    approveBlueprint(activeProject.id);
    await generateAppCode(activeProject.id);
    setCurrentView('studio');
  };

  const handleRemoveFeature = (featId: string) => {
    const updatedBp: ProjectBlueprint = {
      ...bp,
      features: bp.features.filter((f) => f.id !== featId),
    };
    saveBlueprint(activeProject.id, updatedBp);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20 uppercase tracking-wider">
              Phase 2: Plan-First Discovery
            </span>
            {bp.isApproved && (
              <span className="flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Approved
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
            {bp.appName} — Architectural Blueprint
          </h1>
          <p className="text-xs text-slate-400">{bp.tagline}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleApproveAndBuild}
            disabled={isGenerating}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Generating Full-Stack Code...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Approve Blueprint & Build</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Conversational AI Requirement Elicitation */}
        <div className="lg:col-span-5 flex flex-col h-[650px] bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-bold text-white">AI Requirement Architect</span>
            </div>
            <span className="text-[11px] text-slate-400 font-mono">Plan-First Engine</span>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-brand-600 text-white rounded-tr-none'
                      : 'bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-tl-none'
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[10px] text-slate-500 mt-1 px-1">{m.time}</span>
              </div>
            ))}
          </div>

          {/* Quick Suggestions */}
          <div className="px-4 py-2 border-t border-slate-800/60 bg-slate-950/40 flex items-center gap-1.5 overflow-x-auto text-[11px]">
            <span className="text-slate-500 font-medium whitespace-nowrap">Suggested:</span>
            <button
              onClick={() => setPromptInput('Add online payment gateway and billing receipts')}
              className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 whitespace-nowrap"
            >
              + Payments
            </button>
            <button
              onClick={() => setPromptInput('Add real-time notifications and alerts')}
              className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 whitespace-nowrap"
            >
              + Alerts
            </button>
            <button
              onClick={() => setPromptInput('Refine visual theme with dark navy and gold accents')}
              className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 whitespace-nowrap"
            >
              + Gold Theme
            </button>
          </div>

          {/* Input Bar */}
          <div className="p-3 border-t border-slate-800 bg-slate-950/80">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask AI to refine features, data schema, or theme..."
                className="flex-1 bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <button
                onClick={handleSendMessage}
                className="p-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white transition-all shadow-md"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Structured Blueprint Cards */}
        <div className="lg:col-span-7 space-y-5">
          {/* Executive Overview */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-brand-400" />
                <span>Executive Summary & Target Audience</span>
              </h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{bp.summary}</p>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] text-slate-400 font-semibold mr-1">Target Users:</span>
              {bp.targetAudience.map((audience, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-full text-[11px] bg-slate-800 text-slate-300 border border-slate-700"
                >
                  {audience}
                </span>
              ))}
            </div>
          </div>

          {/* Proposed Core Features */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ListPlus className="w-4 h-4 text-sky-400" />
                <span>Proposed Core Features ({bp.features.length})</span>
              </h3>
            </div>

            <div className="space-y-3">
              {bp.features.map((feat) => (
                <div
                  key={feat.id}
                  className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start justify-between gap-3 group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-xs">{feat.title}</span>
                      <span
                        className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${
                          feat.priority === 'must_have'
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            : feat.priority === 'should_have'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {feat.priority.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">{feat.description}</p>
                  </div>
                  <button
                    onClick={() => handleRemoveFeature(feat.id)}
                    title="Remove feature"
                    className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-rose-400 transition-opacity"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Database Schema Layout */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" />
              <span>Database Architecture ({bp.databaseSchema.length} Tables)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {bp.databaseSchema.map((tbl) => (
                <div
                  key={tbl.id}
                  className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-white flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      {tbl.name}
                    </span>
                    <span className="text-[10px] text-slate-500">{tbl.fields.length} fields</span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{tbl.description}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {tbl.fields.map((f) => (
                      <span
                        key={f.id}
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300"
                      >
                        {f.name}: {f.type}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Design Theme & Styling Direction */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Palette className="w-4 h-4 text-amber-400" />
              <span>UI Theme & Design Direction</span>
            </h3>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Primary Color:</span>
                <div
                  className="w-5 h-5 rounded-md border border-slate-700 shadow-sm"
                  style={{ backgroundColor: bp.designTheme.primaryColor }}
                />
                <span className="font-mono text-[11px] text-slate-300">
                  {bp.designTheme.primaryColor}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Secondary:</span>
                <div
                  className="w-5 h-5 rounded-md border border-slate-700 shadow-sm"
                  style={{ backgroundColor: bp.designTheme.secondaryColor }}
                />
              </div>
              <div className="text-slate-300 font-medium">
                Direction:{' '}
                <span className="text-brand-300">{bp.designTheme.styleDirection}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
