'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Project, AppCategory } from '../types';
import { PILOT_TEMPLATES } from '../lib/templates';
import {
  Sparkles,
  FolderPlus,
  Search,
  Star,
  Copy,
  Trash2,
  ExternalLink,
  Layers,
  ArrowRight,
  Database,
  Code2,
  CheckCircle2,
  Clock,
  Rocket,
  Plus,
} from 'lucide-react';

interface DashboardViewProps {
  onOpenNewProjectModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onOpenNewProjectModal }) => {
  const {
    projects,
    activeProjectId,
    setActiveProjectId,
    setCurrentView,
    deleteProject,
    duplicateProject,
    toggleStar,
    createProject,
    settings,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'school_cbt', label: 'School & CBT' },
    { id: 'fashion_ecommerce', label: 'Fashion & Bespoke' },
    { id: 'marketplace', label: 'Marketplaces' },
    { id: 'business', label: 'Corporate & Business' },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const readyCount = projects.filter((p) => p.status === 'ready' || p.status === 'published').length;
  const blueprintCount = projects.filter((p) => p.status === 'blueprint_ready').length;

  const handleLaunchProject = (project: Project, targetView: 'blueprint' | 'studio') => {
    setActiveProjectId(project.id);
    setCurrentView(targetView);
  };

  const handleCreateFromTemplate = (templateId: string) => {
    const created = createProject('', 'custom', '', templateId);
    setActiveProjectId(created.id);
    setCurrentView('blueprint');
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/90 to-brand-950/40 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Generation AI Software Forge</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              Turn Any Idea Into Full-Stack Software.
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Plan, generate, visually customize, and deploy robust web applications with autonomous AI intelligence.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenNewProjectModal}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-sky-500 hover:from-brand-500 hover:to-sky-400 text-white font-semibold text-sm shadow-lg shadow-brand-500/20 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start New App</span>
            </button>
          </div>
        </div>

        {/* Quick Metrics */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80 pt-6">
          <div>
            <div className="text-slate-400 text-xs font-medium">Total Workspaces</div>
            <div className="text-2xl font-bold text-white mt-1">{projects.length}</div>
          </div>
          <div>
            <div className="text-slate-400 text-xs font-medium">Full-Stack Ready</div>
            <div className="text-2xl font-bold text-emerald-400 mt-1">{readyCount}</div>
          </div>
          <div>
            <div className="text-slate-400 text-xs font-medium">Approved Blueprints</div>
            <div className="text-2xl font-bold text-sky-400 mt-1">{blueprintCount}</div>
          </div>
          <div>
            <div className="text-slate-400 text-xs font-medium">AI Tokens Utilized</div>
            <div className="text-2xl font-bold text-brand-300 mt-1">
              {(settings.tokensUsed / 1000).toFixed(1)}k
            </div>
          </div>
        </div>
      </section>

      {/* Pilot Project Validation Showcase */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Rocket className="w-4 h-4 text-brand-400" />
              <span>PRD Pilot Applications</span>
            </h2>
            <p className="text-xs text-slate-400">
              Pre-configured reference implementations designed to test CBT, bespoke fashion, e-commerce, and corporate portals.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILOT_TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              className="group relative rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-brand-500/40 hover:bg-slate-900/90 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2 py-0.5 text-[10px] uppercase font-bold rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                    {tpl.badge}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {tpl.blueprint.features.length} Features
                  </span>
                </div>
                <h3 className="font-bold text-white text-base group-hover:text-brand-300 transition-colors">
                  {tpl.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {tpl.tagline}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-mono">
                  {tpl.blueprint.databaseSchema.length} DB Tables
                </span>
                <button
                  onClick={() => handleCreateFromTemplate(tpl.id)}
                  className="flex items-center gap-1 text-xs font-semibold text-brand-400 hover:text-brand-300 group-hover:translate-x-1 transition-all"
                >
                  <span>Forge App</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Directory */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">Your Development Projects</h2>
            <p className="text-xs text-slate-400">
              Manage blueprints, live code, databases, and deployment records.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..."
                className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-lg pl-9 pr-3 py-2 w-48 sm:w-64 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-slate-800 text-white font-semibold shadow-sm border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-800 p-12 text-center">
            <Layers className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-white">No projects found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4">
              Get started by launching a new AI Plan-First project or selecting one of the pre-configured templates.
            </p>
            <button
              onClick={onOpenNewProjectModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create Project</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => {
              const isSelected = project.id === activeProjectId;
              const hasBlueprint = !!project.blueprint;
              const hasCode = project.files.length > 0;

              return (
                <div
                  key={project.id}
                  className={`group rounded-xl border transition-all flex flex-col justify-between bg-slate-900/70 p-5 ${
                    isSelected
                      ? 'border-brand-500/60 ring-1 ring-brand-500/40 shadow-lg shadow-brand-500/10'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {/* Top Bar */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                          project.status === 'ready' || project.status === 'published'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : project.status === 'blueprint_ready'
                            ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}
                      >
                        {project.status.replace('_', ' ')}
                      </span>

                      <div className="flex items-center gap-1 text-slate-400">
                        <button
                          onClick={() => toggleStar(project.id)}
                          title="Star project"
                          className="p-1 hover:text-amber-400 transition-colors"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              project.starred ? 'text-amber-400 fill-amber-400' : ''
                            }`}
                          />
                        </button>
                        <button
                          onClick={() => duplicateProject(project.id)}
                          title="Duplicate project"
                          className="p-1 hover:text-slate-200 transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteProject(project.id)}
                          title="Delete project"
                          className="p-1 hover:text-rose-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-brand-300 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Metadata tags */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                      {hasBlueprint && (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700/60">
                          <Sparkles className="w-3 h-3 text-brand-400" />
                          <span>{project.blueprint?.features.length} Features</span>
                        </span>
                      )}
                      {hasBlueprint && (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700/60">
                          <Database className="w-3 h-3 text-sky-400" />
                          <span>{project.blueprint?.databaseSchema.length} Tables</span>
                        </span>
                      )}
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700/60">
                        <Code2 className="w-3 h-3 text-emerald-400" />
                        <span>{project.files.length} Files</span>
                      </span>
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleLaunchProject(project, 'blueprint')}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                    >
                      Blueprint
                    </button>
                    <button
                      onClick={() => handleLaunchProject(project, 'studio')}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white transition-colors"
                    >
                      <span>Open Studio</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
