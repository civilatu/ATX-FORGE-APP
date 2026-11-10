'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MarketplaceItem, AppCategory } from '../types';
import { PILOT_TEMPLATES } from '../lib/templates';
import {
  Sparkles,
  Search,
  Star,
  Download,
  CheckCircle2,
  Share2,
  Layers,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  Plus,
} from 'lucide-react';

export const MarketplaceView: React.FC = () => {
  const { createProject, setCurrentView, activeProject, addAuditLog } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [publishedAlert, setPublishedAlert] = useState(false);

  // Initial rich marketplace items
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>([
    ...PILOT_TEMPLATES.map((t, idx) => ({
      id: `mkt-${t.id}`,
      name: t.name,
      category: t.category,
      tagline: t.tagline,
      description: t.description,
      author: 'ATX Technologies Official',
      isVerified: true,
      rating: 4.9 + (idx % 2) * 0.05,
      clonesCount: 1420 + idx * 340,
      blueprint: t.blueprint,
    })),
    {
      id: 'mkt-healthcare-crm',
      name: 'MediCare Clinical CRM',
      category: 'healthcare',
      tagline: 'Patient Appointment Booking & Clinical Records Vault',
      description: 'HIPAA-aligned patient registry, doctor appointment calendars, lab report uploads, and automatic prescription reminders.',
      author: 'HealthStack Labs',
      isVerified: true,
      rating: 4.85,
      clonesCount: 890,
      blueprint: {
        appName: 'MediCare Clinical CRM',
        tagline: 'Streamlined Clinical Consultations & Patient Records',
        targetAudience: ['Doctors', 'Clinics', 'Patients'],
        category: 'healthcare',
        summary: 'Clinical consultation and patient appointment management portal.',
        features: [
          { id: 'h-1', title: 'Patient File Vault', description: 'Medical history, allergies, and visits', priority: 'must_have', complexity: 'medium', status: 'planned' },
          { id: 'h-2', title: 'Doctor Scheduling & Bookings', description: 'Automated time slots and SMS alerts', priority: 'must_have', complexity: 'low', status: 'planned' },
        ],
        databaseSchema: [
          { id: 't-patients', name: 'patients', description: 'Patient records', fields: [{ id: 'f-1', name: 'id', type: 'string', required: true, isPrimary: true }, { id: 'f-2', name: 'fullName', type: 'string', required: true }] },
        ],
        designTheme: { primaryColor: '#059669', secondaryColor: '#0f172a', styleDirection: 'Clinical Clean Teal', fontFamily: 'Inter' },
        navigation: [{ label: 'Patients', path: '/patients', icon: 'Users' }],
        isApproved: true,
      },
    },
    {
      id: 'mkt-fintech-ledger',
      name: 'Apex Microfinance & Invoice Suite',
      category: 'fintech',
      tagline: 'Multi-Currency Invoicing, Accounts & Loan Disbursal Tracker',
      description: 'Invoice generator, accounts receivable ledger, automated payment reminders, and revenue accounting.',
      author: 'FinForge Global',
      isVerified: true,
      rating: 4.92,
      clonesCount: 2150,
      blueprint: {
        appName: 'Apex Microfinance',
        tagline: 'Intelligent Enterprise Ledger & Invoicing',
        targetAudience: ['Accountants', 'SMEs', 'Loan Officers'],
        category: 'fintech',
        summary: 'Accounting suite for invoices, credit lines, and customer ledgers.',
        features: [
          { id: 'fin-1', title: 'Automated PDF Invoicing', description: 'Generate tax-compliant invoices', priority: 'must_have', complexity: 'low', status: 'planned' },
          { id: 'fin-2', title: 'Credit Risk Analysis', description: 'Credit scoring models for applicants', priority: 'must_have', complexity: 'high', status: 'planned' },
        ],
        databaseSchema: [
          { id: 't-invoices', name: 'invoices', description: 'Invoices log', fields: [{ id: 'fi-1', name: 'id', type: 'string', required: true, isPrimary: true }, { id: 'fi-2', name: 'amount', type: 'number', required: true }] },
        ],
        designTheme: { primaryColor: '#6366f1', secondaryColor: '#0f172a', styleDirection: 'Modern Indigo FinTech', fontFamily: 'Inter' },
        navigation: [{ label: 'Invoices', path: '/invoices', icon: 'FileText' }],
        isApproved: true,
      },
    },
  ]);

  const categories = [
    { id: 'all', label: 'All Templates' },
    { id: 'school_cbt', label: 'CBT & Education' },
    { id: 'fashion_ecommerce', label: 'Bespoke Fashion' },
    { id: 'marketplace', label: 'Marketplaces' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'fintech', label: 'FinTech' },
    { id: 'business', label: 'Corporate' },
  ];

  const handleCloneTemplate = (item: MarketplaceItem) => {
    const created = createProject(
      `${item.name} (Cloned)`,
      item.category,
      item.description
    );
    // Overwrite with marketplace blueprint
    created.blueprint = JSON.parse(JSON.stringify(item.blueprint));
    created.status = 'blueprint_ready';
    setCurrentView('blueprint');
  };

  const handlePublishCurrentProject = () => {
    if (!activeProject || !activeProject.blueprint) return;
    const newItem: MarketplaceItem = {
      id: `pub-${Date.now()}`,
      name: activeProject.name,
      category: activeProject.category,
      tagline: activeProject.blueprint.tagline,
      description: activeProject.description,
      author: 'Tayo (Community Contributor)',
      isVerified: false,
      rating: 5.0,
      clonesCount: 1,
      blueprint: activeProject.blueprint,
    };
    setMarketplaceItems((prev) => [newItem, ...prev]);
    setPublishedAlert(true);
    addAuditLog(activeProject.id, `Published project "${activeProject.name}" to Template Marketplace`, 'blueprint');
    setTimeout(() => setPublishedAlert(false), 3000);
  };

  const filtered = marketplaceItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCat === 'all' || item.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 pb-16 font-sans">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20 uppercase tracking-wider">
              Phase 9: Template Marketplace
            </span>
            <span className="text-xs text-slate-400">Verified Full-Stack Starter Kits</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Global Template Marketplace & Starter Ecosystem
          </h1>
          <p className="text-xs text-slate-400">
            Fork battle-tested blueprints for CBT, e-commerce, CRM, bespoke fashion, and fintech with 1-click.
          </p>
        </div>

        <button
          onClick={handlePublishCurrentProject}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-sky-500 hover:from-brand-500 hover:to-sky-400 text-white font-bold text-xs shadow-md shadow-brand-500/20 transition-all shrink-0"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Publish Current Project</span>
        </button>
      </div>

      {publishedAlert && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-emerald-400 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Project published successfully to Community Marketplace!</span>
        </div>
      )}

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCat(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                selectedCat === c.id
                  ? 'bg-slate-800 text-white font-semibold shadow-sm border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search templates..."
            className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl pl-9 pr-3 py-2 w-48 sm:w-64 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-brand-500/40 hover:bg-slate-900 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                  {item.category.replace('_', ' ')}
                </span>
                <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{item.rating.toFixed(1)}</span>
                </div>
              </div>

              <h3 className="font-bold text-white text-base group-hover:text-brand-300 transition-colors">
                {item.name}
              </h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                {item.tagline}
              </p>

              {/* Author and stats */}
              <div className="mt-4 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-800/80 pt-2.5">
                <span className="flex items-center gap-1">
                  {item.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />}
                  <span className="truncate max-w-[140px]">{item.author}</span>
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Download className="w-3 h-3 text-slate-400" />
                  <span>{item.clonesCount.toLocaleString()} clones</span>
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-mono">
                {item.blueprint.features.length} features
              </span>
              <button
                onClick={() => handleCloneTemplate(item)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-sm transition-all"
              >
                <span>Clone & Edit</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
