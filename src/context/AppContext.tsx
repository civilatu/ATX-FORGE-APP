'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Project,
  ProjectBlueprint,
  AIProviderConfig,
  AppCategory,
  GeneratedAppFile,
  CrossPlatformConfig,
  TeamMember,
  AuditLog,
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

export type ActiveView =
  | 'dashboard'
  | 'blueprint'
  | 'studio'
  | 'database'
  | 'crossplatform'
  | 'team'
  | 'marketplace'
  | 'settings';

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
  addTeamMember: (projectId: string, member: Omit<TeamMember, 'id' | 'joinedAt'>) => void;
  removeTeamMember: (projectId: string, memberId: string) => void;
  addAuditLog: (projectId: string, action: string, type: AuditLog['type']) => void;
  updateCrossPlatform: (projectId: string, config: Partial<CrossPlatformConfig>) => void;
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

  useEffect(() => {
    const loadedProjects = getInitialProjects();
    const loadedSettings = getStoredSettings();
    const storedActiveId = getStoredActiveProjectId();

    // Augment projects with Phase 7-8 defaults if missing
    const augmented = loadedProjects.map((p) => ({
      ...p,
      crossPlatform: p.crossPlatform || {
        bundleId: `com.atxforge.${p.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
        version: '1.0.0',
        buildNumber: 1,
        androidEnabled: true,
        iosEnabled: true,
        windowsEnabled: true,
        macEnabled: true,
        linuxEnabled: false,
        pwaEnabled: true,
        splashColor: p.blueprint?.designTheme.secondaryColor || '#0f172a',
      },
      team: p.team || [
        {
          id: 'mem-1',
          name: 'Tayo (Workspace Owner)',
          email: 'tayo@atxforge.dev',
          role: 'owner',
          joinedAt: new Date().toISOString(),
        },
        {
          id: 'mem-2',
          name: 'AI Co-Architect',
          email: 'gemini-agent@atxforge.ai',
          role: 'admin',
          joinedAt: new Date().toISOString(),
        },
      ],
      auditLogs: p.auditLogs || [
        {
          id: 'log-1',
          user: 'Tayo',
          action: 'Initialized application workspace and blueprint schema',
          timestamp: '1 hour ago',
          type: 'blueprint',
        },
        {
          id: 'log-2',
          user: 'AI Co-Architect',
          action: 'Verified responsive layout and TypeScript interface consistency',
          timestamp: '35 mins ago',
          type: 'code',
        },
      ],
    }));

    setProjects(augmented);
    setSettings(loadedSettings);

    if (storedActiveId && augmented.some((p) => p.id === storedActiveId)) {
      setActiveProjectIdState(storedActiveId);
    } else if (augmented.length > 0) {
      setActiveProjectIdState(augmented[0].id);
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

  const addAuditLog = (projectId: string, action: string, type: AuditLog['type']) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      user: 'Tayo',
      action,
      timestamp: 'Just now',
      type,
    };
    const updated: Project = {
      ...target,
      auditLogs: [newLog, ...(target.auditLogs || [])],
      updatedAt: new Date().toISOString(),
    };
    updateProject(updated);
  };

  const addTeamMember = (projectId: string, member: Omit<TeamMember, 'id' | 'joinedAt'>) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    const newMember: TeamMember = {
      ...member,
      id: `mem-${Date.now()}`,
      joinedAt: new Date().toISOString(),
    };
    const updated: Project = {
      ...target,
      team: [...(target.team || []), newMember],
      updatedAt: new Date().toISOString(),
    };
    updateProject(updated);
    addAuditLog(projectId, `Invited new team member: ${member.name} (${member.role})`, 'member');
  };

  const removeTeamMember = (projectId: string, memberId: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    const member = target.team?.find((m) => m.id === memberId);
    const updated: Project = {
      ...target,
      team: (target.team || []).filter((m) => m.id !== memberId),
      updatedAt: new Date().toISOString(),
    };
    updateProject(updated);
    if (member) {
      addAuditLog(projectId, `Removed team member: ${member.name}`, 'member');
    }
  };

  const updateCrossPlatform = (projectId: string, config: Partial<CrossPlatformConfig>) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    const current = target.crossPlatform || {
      bundleId: 'com.atxforge.app',
      version: '1.0.0',
      buildNumber: 1,
      androidEnabled: true,
      iosEnabled: true,
      windowsEnabled: true,
      macEnabled: true,
      linuxEnabled: false,
      pwaEnabled: true,
      splashColor: '#0f172a',
    };
    const updated: Project = {
      ...target,
      crossPlatform: { ...current, ...config },
      updatedAt: new Date().toISOString(),
    };
    updateProject(updated);
    addAuditLog(projectId, 'Updated cross-platform compilation parameters', 'code');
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
      crossPlatform: {
        bundleId: `com.atxforge.${(name || 'app').toLowerCase().replace(/[^a-z0-9]/g, '')}`,
        version: '1.0.0',
        buildNumber: 1,
        androidEnabled: true,
        iosEnabled: true,
        windowsEnabled: true,
        macEnabled: true,
        linuxEnabled: false,
        pwaEnabled: true,
        splashColor: '#0f172a',
      },
      team: [
        {
          id: 'mem-1',
          name: 'Tayo (Workspace Owner)',
          email: 'tayo@atxforge.dev',
          role: 'owner',
          joinedAt: new Date().toISOString(),
        },
      ],
      auditLogs: [
        {
          id: `log-${Date.now()}`,
          user: 'Tayo',
          action: 'Created project workspace',
          timestamp: 'Just now',
          type: 'blueprint',
        },
      ],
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
    addAuditLog(projectId, 'Updated blueprint feature specifications and data entities', 'blueprint');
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
    addAuditLog(projectId, 'Approved project blueprint for full-stack code generation', 'blueprint');
  };

  const generateAppCode = async (projectId: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target || !target.blueprint) return;

    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const bp = target.blueprint;
    const generatedFiles: GeneratedAppFile[] = [
      {
        path: 'src/app/page.tsx',
        type: 'page',
        lastModified: new Date().toISOString(),
        content: `// ATX AppForge Generated Application\n// App: ${bp.appName}\nexport default function AppRoot() {\n  return <div>${bp.appName}</div>;\n}`,
      },
      {
        path: 'src/lib/schema.ts',
        type: 'api',
        lastModified: new Date().toISOString(),
        content: `export const TABLES = ${JSON.stringify(bp.databaseSchema, null, 2)};`,
      },
    ];

    const updated: Project = {
      ...target,
      status: 'ready',
      files: generatedFiles,
      updatedAt: new Date().toISOString(),
    };

    updateProject(updated);
    addAuditLog(projectId, 'Generated full-stack application code and database schemas', 'code');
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
        addTeamMember,
        removeTeamMember,
        addAuditLog,
        updateCrossPlatform,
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
