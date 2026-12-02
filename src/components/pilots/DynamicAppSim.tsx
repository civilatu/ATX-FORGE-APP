'use client';

import React, { useState } from 'react';
import { Project } from '../../types';
import {
  Sparkles,
  Search,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  Layers,
  ShieldCheck,
  Filter,
} from 'lucide-react';

export const DynamicAppSim: React.FC<{ project: Project }> = ({ project }) => {
  const bp = project.blueprint;
  const primary = bp?.designTheme?.primaryColor || '#0e8ce9';
  const secondary = bp?.designTheme?.secondaryColor || '#0f172a';
  const features = bp?.features || [];
  const primaryTable = bp?.databaseSchema?.[0];

  const [activeTab, setActiveTab] = useState(features[0]?.title || 'Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [records, setRecords] = useState<any[]>(
    primaryTable?.sampleData && primaryTable.sampleData.length > 0
      ? primaryTable.sampleData
      : [
          { id: 'rec-1', name: 'Primary Entity Record 1', status: 'Active', category: 'Core' },
          { id: 'rec-2', name: 'Primary Entity Record 2', status: 'Pending', category: 'Core' },
        ]
  );
  const [newItemName, setNewItemName] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const newEntry = {
      id: 'rec-' + Date.now().toString().slice(-4),
      name: newItemName.trim(),
      title: newItemName.trim(),
      status: 'Active',
      category: 'User Added',
    };
    setRecords([newEntry, ...records]);
    setNewItemName('');
  };

  const handleDelete = (id: string) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  const filtered = records.filter((r) => {
    const val = (r.name || r.title || r.fullName || r.id || '').toLowerCase();
    return val.includes(searchQuery.toLowerCase());
  });

  return (
    <div className="w-full bg-slate-950 rounded-xl border border-slate-800 shadow-2xl overflow-hidden min-h-[580px] flex flex-col font-sans text-slate-100">
      {/* App Header */}
      <header
        className="border-b border-slate-800 px-5 py-3.5 flex items-center justify-between"
        style={{ backgroundColor: secondary }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-xs shadow-md"
            style={{ backgroundColor: primary }}
          >
            {bp?.appName?.charAt(0) || 'A'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-white">{bp?.appName || project.name}</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                Live Interactive
              </span>
            </div>
            <p className="text-[11px] text-slate-400">{bp?.tagline}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400 hidden sm:inline">
            Domain: <strong className="text-slate-200 uppercase">{bp?.category?.replace('_', ' ')}</strong>
          </span>
        </div>
      </header>

      {/* App Body */}
      <div className="p-5 space-y-5 flex-1 bg-slate-950">
        {/* Metric Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Total Items</p>
              <h3 className="text-xl font-bold text-white mt-0.5">{records.length}</h3>
            </div>
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Active Features</p>
              <h3 className="text-xl font-bold text-white mt-0.5">{features.length}</h3>
            </div>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Tables Synchronized</p>
              <h3 className="text-xl font-bold text-white mt-0.5">{bp?.databaseSchema?.length || 1}</h3>
            </div>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Code Status</p>
              <h3 className="text-xl font-bold text-emerald-400 mt-0.5">Verified</h3>
            </div>
            <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Feature Tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 border-b border-slate-800">
          {features.map((feat) => (
            <button
              key={feat.id}
              onClick={() => setActiveTab(feat.title)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === feat.title
                  ? 'bg-slate-800 text-white border border-slate-700 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              {feat.title}
            </button>
          ))}
        </div>

        {/* Interactive Data Table Section */}
        <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-4 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-400" />
                <span>Live Entity Records ({primaryTable?.name || 'items'})</span>
              </h4>
              <p className="text-[11px] text-slate-400">
                Type an item name below to test real-time state manipulation.
              </p>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search items..."
                className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
          </div>

          {/* Quick Add Form */}
          <form onSubmit={handleAdd} className="flex gap-2">
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              placeholder={`Add new record to ${primaryTable?.name || 'database'}...`}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-lg text-white font-bold text-xs flex items-center gap-1.5 shadow"
              style={{ backgroundColor: primary }}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </form>

          {/* Records List Table */}
          <div className="rounded-lg border border-slate-800 overflow-hidden bg-slate-950">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/70 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="p-2.5 font-semibold">ID</th>
                  <th className="p-2.5 font-semibold">Name / Title</th>
                  <th className="p-2.5 font-semibold">Status</th>
                  <th className="p-2.5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {filtered.length > 0 ? (
                  filtered.map((r, i) => (
                    <tr key={r.id || i} className="hover:bg-slate-900/40 transition-colors">
                      <td className="p-2.5 font-mono text-[11px] text-slate-400">{r.id}</td>
                      <td className="p-2.5 font-medium text-white">
                        {r.name || r.title || r.fullName || 'Item ' + (i + 1)}
                      </td>
                      <td className="p-2.5">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {r.status || 'Active'}
                        </span>
                      </td>
                      <td className="p-2.5 text-right">
                        <button
                          onClick={() => handleDelete(r.id)}
                          className="p-1 rounded hover:bg-rose-500/20 text-rose-400 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-5 text-center text-slate-500">
                      No records found matching &quot;{searchQuery}&quot;
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Module Detail */}
        <div className="p-4 rounded-xl border border-slate-800/80 bg-slate-900/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Active Capability: {activeTab}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
              Must-Have Specification
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {features.find((f) => f.title === activeTab)?.description ||
              'This module encapsulates business logic, responsive UI views, and transactional data flows.'}
          </p>
        </div>
      </div>
    </div>
  );
};
