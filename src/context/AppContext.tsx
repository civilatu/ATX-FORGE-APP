'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Project,
  ProjectBlueprint,
  AIProviderConfig,
  AppCategory,
  GeneratedAppFile,
  ChatMessage,
} from '../types';
import {
  getInitialProjects,
  saveProjects,
  getStoredSettings,
  saveStoredSettings,
  getStoredActiveProjectId,
  saveStoredActiveProjectId,
  DEFAULT_AI_CONFIG,
} from '../lib/storage';
import { PILOT_TEMPLATES } from '../lib/templates';

export type ActiveView = 'dashboard' | 'blueprint' | 'studio' | 'database' | 'settings';

interface AppContextType {
  projects: Project[];
  activeProject: Project | null;
  activeProjectId: string | null;
  settings: AIProviderConfig;
  currentView: ActiveView;
  setCurrentView: (view: ActiveView) => void;
  setActiveProjectId: (id: string | null) => void;
  createProject: (name: string, category: AppCategory, description: string, templateId?: string) => Project;
  updateProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  duplicateProject: (id: string) => void;
  toggleStar: (id: string) => void;
  saveBlueprint: (projectId: string, blueprint: ProjectBlueprint) => void;
  approveBlueprint: (projectId: string) => void;
  generateAppCode: (projectId: string) => Promise<void>;
  updateSettings: (newSettings: Partial<AIProviderConfig>) => void;
  isGenerating: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectIdState] = useState<string | null>(null);
  const [settings, setSettings] = useState<AIProviderConfig>(DEFAULT_AI_CONFIG);
  const [currentView, setCurrentView] = useState<ActiveView>('dashboard');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize from client storage
  useEffect(() => {
    const loadedProjects = getInitialProjects();
    const loadedSettings = getStoredSettings();
    const storedActiveId = getStoredActiveProjectId();

    setProjects(loadedProjects);
    setSettings(loadedSettings);

    if (storedActiveId && loadedProjects.some((p) => p.id === storedActiveId)) {
      setActiveProjectIdState(storedActiveId);
    } else if (loadedProjects.length > 0) {
      setActiveProjectIdState(loadedProjects[0].id);
    }

    setIsInitialized(true);
  }, []);

  const setActiveProjectId = (id: string | null) => {
    setActiveProjectIdState(id);
    saveStoredActiveProjectId(id);
  };

  const activeProject = projects.find((p) => p.id === activeProjectId) || null;

  const updateProject = (updated: Project) => {
    setProjects((prev) => {
      const next = prev.map((p) => (p.id === updated.id ? updated : p));
      saveProjects(next);
      return next;
    });
  };

  const createProject = (
    name: string,
    category: AppCategory,
    description: string,
    templateId?: string
  ): Project => {
    const template = templateId ? PILOT_TEMPLATES.find((t) => t.id === templateId) : null;

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: name || (template ? template.name : 'Untitled Application'),
      description: description || (template ? template.description : 'New AI-assisted application'),
      category: category || (template ? template.category : 'custom'),
      status: template ? 'blueprint_ready' : 'planning',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      blueprint: template
        ? JSON.parse(JSON.stringify(template.blueprint))
        : {
            appName: name || 'Untitled Application',
            tagline: 'Built with ATX AppForge',
            targetAudience: ['General Users'],
            category: category || 'custom',
            summary: description || 'Application blueprint generated from user specifications.',
            features: [
              {
                id: 'feat-1',
                title: 'User Interface & Core Dashboard',
                description: 'Responsive desktop & mobile view showcasing key application data.',
                priority: 'must_have',
                complexity: 'medium',
                status: 'planned',
              },
            ],
            databaseSchema: [
              {
                id: 'tbl-items',
                name: 'items',
                description: 'Core application entities',
                fields: [
                  { id: 'f-1', name: 'id', type: 'string', required: true, isPrimary: true },
                  { id: 'f-2', name: 'name', type: 'string', required: true },
                  { id: 'f-3', name: 'status', type: 'string', required: true, defaultValue: 'active' },
                ],
              },
            ],
            designTheme: {
              primaryColor: '#0e8ce9',
              secondaryColor: '#0f172a',
              styleDirection: 'Modern Clean Slate & Electric Blue',
              fontFamily: 'Inter',
            },
            navigation: [{ label: 'Home', path: '/', icon: 'Home' }],
            isApproved: false,
          },
      files: [
        {
          path: 'src/app/page.tsx',
          type: 'page',
          content: `// ${name || 'Application'} - Main Entrypoint\nexport default function App() {\n  return (\n    <main className="min-h-screen p-8 bg-slate-900 text-white">\n      <h1 className="text-3xl font-bold">${name || 'New App'}</h1>\n      <p className="text-slate-400 mt-2">${description || 'Generated by ATX AppForge'}</p>\n    </main>\n  );\n}`,
          lastModified: new Date().toISOString(),
        },
      ],
      deployment: {
        status: 'not_deployed',
        environment: 'development',
      },
      starred: false,
    };

    setProjects((prev) => {
      const next = [newProject, ...prev];
      saveProjects(next);
      return next;
    });

    setActiveProjectId(newProject.id);
    return newProject;
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => {
      const next = prev.filter((p) => p.id !== id);
      saveProjects(next);
      return next;
    });
    if (activeProjectId === id) {
      const remaining = projects.filter((p) => p.id !== id);
      const newActive = remaining.length > 0 ? remaining[0].id : null;
      setActiveProjectId(newActive);
    }
  };

  const duplicateProject = (id: string) => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    const duplicated: Project = {
      ...JSON.parse(JSON.stringify(target)),
      id: `proj-${Date.now()}`,
      name: `${target.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      starred: false,
    };
    setProjects((prev) => {
      const next = [duplicated, ...prev];
      saveProjects(next);
      return next;
    });
    setActiveProjectId(duplicated.id);
  };

  const toggleStar = (id: string) => {
    setProjects((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, starred: !p.starred } : p));
      saveProjects(next);
      return next;
    });
  };

  const saveBlueprint = (projectId: string, blueprint: ProjectBlueprint) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    const updated: Project = {
      ...target,
      blueprint,
      updatedAt: new Date().toISOString(),
    };
    updateProject(updated);
  };

  const approveBlueprint = (projectId: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target || !target.blueprint) return;
    const updated: Project = {
      ...target,
      status: 'ready',
      blueprint: {
        ...target.blueprint,
        isApproved: true,
        approvedAt: new Date().toISOString(),
      },
      updatedAt: new Date().toISOString(),
    };
    updateProject(updated);
  };

  const generateAppCode = async (projectId: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target || !target.blueprint) return;

    setIsGenerating(true);
    // Simulate multi-file full-stack generation with realistic code
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const bp = target.blueprint;
    const generatedFiles: GeneratedAppFile[] = [
      {
        path: 'src/app/page.tsx',
        type: 'page',
        lastModified: new Date().toISOString(),
        content: `// ATX AppForge Generated Application
// App: ${bp.appName}
// Style Direction: ${bp.designTheme.styleDirection}

import React, { useState } from 'react';

export default function AppRoot() {
  const [activeTab, setActiveTab] = useState('${bp.navigation[0]?.label || 'Home'}');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-20 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-sky-400 flex items-center justify-center font-bold text-white shadow-lg">
            ${bp.appName.charAt(0)}
          </div>
          <div>
            <h1 className="font-bold text-lg text-white leading-tight">${bp.appName}</h1>
            <p className="text-xs text-slate-400">${bp.tagline}</p>
          </div>
        </div>
        <nav className="flex items-center gap-2">
          ${JSON.stringify(bp.navigation.map((n) => n.label))}.map((nav) => (
            <button
              key={nav}
              onClick={() => setActiveTab(nav)}
              className={\`px-3 py-1.5 text-xs font-medium rounded-lg transition-all \${
                activeTab === nav
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }\`}
            >
              {nav}
            </button>
          ))
        </nav>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-8 space-y-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
          <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-3">
            ${bp.category.toUpperCase().replace('_', ' ')}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
            Welcome to \${activeTab}
          </h2>
          <p className="text-slate-300 max-w-2xl text-sm leading-relaxed">
            ${bp.summary}
          </p>
        </div>

        {/* Feature Grid */}
        <section>
          <h3 className="text-sm font-semibold tracking-wider text-slate-400 uppercase mb-4">
            Core Modules & Capabilities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${JSON.stringify(bp.features)}.map((feat) => (
              <div key={feat.id} className="p-5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-white text-base">{feat.title}</h4>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-brand-300">
                      {feat.priority}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-normal">{feat.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                  <span>Complexity: {feat.complexity}</span>
                  <span className="text-emerald-400 flex items-center gap-1 font-medium">● Ready</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
`,
      },
      {
        path: 'src/lib/schema.ts',
        type: 'api',
        lastModified: new Date().toISOString(),
        content: `// Database Schema Definition for ${bp.appName}
export const TABLES = ${JSON.stringify(bp.databaseSchema, null, 2)};
`,
      },
      {
        path: 'src/styles/theme.css',
        type: 'style',
        lastModified: new Date().toISOString(),
        content: `:root {
  --primary-color: ${bp.designTheme.primaryColor};
  --secondary-color: ${bp.designTheme.secondaryColor};
  --font-family: "${bp.designTheme.fontFamily}", sans-serif;
}`,
      },
    ];

    const updated: Project = {
      ...target,
      status: 'ready',
      files: generatedFiles,
      updatedAt: new Date().toISOString(),
    };

    updateProject(updated);
    setIsGenerating(false);
  };

  const updateSettings = (newSettings: Partial<AIProviderConfig>) => {
    setSettings((prev) => {
      const next = { ...prev, ...newSettings };
      saveStoredSettings(next);
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{
        projects,
        activeProject,
        activeProjectId,
        settings,
        currentView,
        setCurrentView,
        setActiveProjectId,
        createProject,
        updateProject,
        deleteProject,
        duplicateProject,
        toggleStar,
        saveBlueprint,
        approveBlueprint,
        generateAppCode,
        updateSettings,
        isGenerating,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
