export type AIProvider = 'openai' | 'gemini' | 'claude' | 'custom';

export interface AIProviderConfig {
  openaiKey: string;
  geminiKey: string;
  claudeKey: string;
  defaultProvider: AIProvider;
  defaultModel: string;
  tokenBudget: number;
  tokensUsed: number;
  spendLimitUSD: number;
  totalSpentUSD: number;
}

export type ProjectStatus = 'draft' | 'planning' | 'blueprint_ready' | 'generating' | 'ready' | 'published';

export type AppCategory =
  | 'business'
  | 'school_cbt'
  | 'fashion_ecommerce'
  | 'marketplace'
  | 'crm_erp'
  | 'fintech'
  | 'healthcare'
  | 'custom';

export interface DatabaseField {
  id: string;
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'json' | 'relation';
  required: boolean;
  isPrimary?: boolean;
  relationTo?: string;
  defaultValue?: string;
}

export interface DatabaseTable {
  id: string;
  name: string;
  description: string;
  fields: DatabaseField[];
  sampleData?: Record<string, any>[];
}

export interface BlueprintFeature {
  id: string;
  title: string;
  description: string;
  priority: 'must_have' | 'should_have' | 'nice_to_have';
  complexity: 'low' | 'medium' | 'high';
  status: 'planned' | 'in_progress' | 'completed';
}

export interface ProjectBlueprint {
  appName: string;
  tagline: string;
  targetAudience: string[];
  category: AppCategory;
  summary: string;
  features: BlueprintFeature[];
  databaseSchema: DatabaseTable[];
  designTheme: {
    primaryColor: string;
    secondaryColor: string;
    styleDirection: string;
    fontFamily: string;
  };
  navigation: { label: string; path: string; icon: string }[];
  isApproved: boolean;
  approvedAt?: string;
}

export interface GeneratedAppFile {
  path: string;
  content: string;
  type: 'page' | 'component' | 'api' | 'style' | 'config';
  lastModified: string;
}

export interface DeploymentDetails {
  status: 'not_deployed' | 'deploying' | 'live' | 'failed';
  url?: string;
  lastDeployedAt?: string;
  subdomain?: string;
  customDomain?: string;
  environment: 'development' | 'production';
}

export interface CrossPlatformConfig {
  bundleId: string;
  version: string;
  buildNumber: number;
  androidEnabled: boolean;
  iosEnabled: boolean;
  windowsEnabled: boolean;
  macEnabled: boolean;
  linuxEnabled: boolean;
  pwaEnabled: boolean;
  splashColor: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'developer' | 'designer' | 'viewer';
  joinedAt: string;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  type: 'schema' | 'code' | 'deploy' | 'blueprint' | 'member';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  category: AppCategory;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
  blueprint?: ProjectBlueprint;
  files: GeneratedAppFile[];
  deployment?: DeploymentDetails;
  crossPlatform?: CrossPlatformConfig;
  team?: TeamMember[];
  auditLogs?: AuditLog[];
  starred?: boolean;
  folder?: string;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  category: AppCategory;
  tagline: string;
  description: string;
  author: string;
  isVerified: boolean;
  rating: number;
  clonesCount: number;
  blueprint: ProjectBlueprint;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  type?: 'general' | 'clarification' | 'blueprint_ready' | 'code_update' | 'diagnostic';
  actionData?: any;
}
