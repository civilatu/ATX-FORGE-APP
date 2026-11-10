import { Project, AIProviderConfig } from '../types';
import { PILOT_TEMPLATES } from './templates';

const PROJECTS_STORAGE_KEY = 'atx_appforge_projects_v1';
const SETTINGS_STORAGE_KEY = 'atx_appforge_settings_v1';
const ACTIVE_PROJECT_KEY = 'atx_appforge_active_project_id';

export const DEFAULT_AI_CONFIG: AIProviderConfig = {
  openaiKey: '',
  geminiKey: '',
  claudeKey: '',
  defaultProvider: 'gemini',
  defaultModel: 'gemini-1.5-pro',
  tokenBudget: 500000,
  tokensUsed: 42350,
  spendLimitUSD: 50.0,
  totalSpentUSD: 2.45,
};

export function getInitialProjects(): Project[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed to load projects from storage:', e);
  }

  // Seed with the 4 pilot templates as starter projects!
  const seeded: Project[] = PILOT_TEMPLATES.map((tpl, idx) => ({
    id: `proj-${tpl.id}`,
    name: tpl.name,
    description: tpl.description,
    category: tpl.category,
    status: idx === 0 ? 'ready' : idx === 1 ? 'blueprint_ready' : 'draft',
    createdAt: new Date(Date.now() - (idx + 1) * 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - idx * 3600000).toISOString(),
    blueprint: tpl.blueprint,
    starred: idx < 2,
    files: [
      {
        path: 'src/app/page.tsx',
        type: 'page',
        content: `// ${tpl.name} - Root View\nexport default function Page() {\n  return (\n    <main className="min-h-screen p-8 bg-slate-950 text-white">\n      <h1 className="text-3xl font-bold">${tpl.name}</h1>\n      <p className="text-slate-400 mt-2">${tpl.tagline}</p>\n    </main>\n  );\n}`,
        lastModified: new Date().toISOString(),
      },
    ],
    deployment: {
      status: idx === 0 ? 'live' : 'not_deployed',
      url: idx === 0 ? 'https://passmaster.atxforge.app' : undefined,
      lastDeployedAt: idx === 0 ? new Date().toISOString() : undefined,
      environment: 'development',
    },
  }));

  saveProjects(seeded);
  return seeded;
}

export function saveProjects(projects: Project[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
  } catch (e) {
    console.error('Failed to persist projects:', e);
  }
}

export function getStoredSettings(): AIProviderConfig {
  if (typeof window === 'undefined') return DEFAULT_AI_CONFIG;
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_AI_CONFIG, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.error('Failed to load settings:', e);
  }
  return DEFAULT_AI_CONFIG;
}

export function saveStoredSettings(config: AIProviderConfig): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(config));
  } catch (e) {
    console.error('Failed to persist settings:', e);
  }
}

export function getStoredActiveProjectId(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(ACTIVE_PROJECT_KEY);
}

export function saveStoredActiveProjectId(id: string | null): void {
  if (typeof window === 'undefined') return;
  if (id) {
    localStorage.setItem(ACTIVE_PROJECT_KEY, id);
  } else {
    localStorage.removeItem(ACTIVE_PROJECT_KEY);
  }
}
