'use client';

import React from 'react';
import { useApp, ActiveView } from '../context/AppContext';
import {
  Layers,
  FileCode2,
  Database,
  Sliders,
  FolderGit2,
  Sparkles,
  Plus,
  Coins,
  ChevronDown,
  Cpu,
  Zap,
  Smartphone,
  Users,
  Store,
} from 'lucide-react';

interface HeaderProps {
  onOpenNewProjectModal: () => void;
  onOpenBillingModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenNewProjectModal,
  onOpenBillingModal,
}) => {
  const {
    projects,
    activeProjectId,
    setActiveProjectId,
    currentView,
    setCurrentView,
    settings,
  } = useApp();

  const navItems: { id: ActiveView; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <FolderGit2 className="w-4 h-4" /> },
    { id: 'blueprint', label: 'Blueprint', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'studio', label: 'Studio', icon: <FileCode2 className="w-4 h-4" /> },
    { id: 'database', label: 'Database', icon: <Database className="w-4 h-4" /> },
    { id: 'crossplatform', label: 'Cross-Platform', icon: <Smartphone className="w-4 h-4" /> },
    { id: 'team', label: 'Team & RBAC', icon: <Users className="w-4 h-4" /> },
    { id: 'marketplace', label: 'Marketplace', icon: <Store className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Sliders className="w-4 h-4" /> },
  ];

  const percentUsed = Math.min(100, Math.round((settings.tokensUsed / settings.tokenBudget) * 100));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand & Project Selector */}
        <div className="flex items-center gap-5">
          <button
            onClick={() => setCurrentView('dashboard')}
            className="flex items-center gap-2.5 focus:outline-none group text-left shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-sky-400 p-0.5 shadow-lg group-hover:scale-105 transition-all">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Layers className="w-5 h-5 text-brand-400 group-hover:text-brand-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-white group-hover:text-brand-300 transition-colors">
                  ATX AppForge
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                  v1.0
                </span>
              </div>
            </div>
          </button>

          {/* Active Project Dropdown Switcher */}
          <div className="hidden xl:flex items-center pl-4 border-l border-slate-800">
            <div className="relative group">
              <select
                value={activeProjectId || ''}
                onChange={(e) => setActiveProjectId(e.target.value)}
                className="appearance-none bg-slate-900 border border-slate-800 text-slate-200 text-xs font-medium rounded-lg pl-3 pr-8 py-1.5 hover:border-slate-700 focus:outline-none focus:ring-1 focus:ring-brand-500 cursor-pointer max-w-[180px] truncate"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1 max-w-[650px]">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-brand-600/20 text-brand-400 border border-brand-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Section: Token Usage & New Project Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* AI Usage & Upgrade Trigger */}
          <button
            onClick={onOpenBillingModal}
            title="Manage Plan & AI Credits"
            className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs transition-all group"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-start leading-none gap-0.5">
              <span className="text-[10px] text-slate-400 font-medium">
                {(settings.tokensUsed / 1000).toFixed(1)}k
              </span>
              <div className="w-12 h-1 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-500 rounded-full transition-all"
                  style={{ width: `${percentUsed}%` }}
                />
              </div>
            </div>
          </button>

          {/* New Project Button */}
          <button
            onClick={onOpenNewProjectModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-brand-600 to-sky-500 hover:from-brand-500 hover:to-sky-400 text-white text-xs font-bold shadow-md hover:shadow-brand-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Project</span>
          </button>
        </div>
      </div>
    </header>
  );
};
