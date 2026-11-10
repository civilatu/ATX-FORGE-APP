'use client';

import React, { useState } from 'react';
import { Project } from '../types';
import {
  Rocket,
  X,
  Globe,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Server,
  ArrowRight,
} from 'lucide-react';

interface DeployModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
  onDeploySuccess: (url: string) => void;
}

export const DeployModal: React.FC<DeployModalProps> = ({
  project,
  isOpen,
  onClose,
  onDeploySuccess,
}) => {
  const [subdomain, setSubdomain] = useState(
    project.name.toLowerCase().replace(/[^a-z0-9]/g, '')
  );
  const [customDomain, setCustomDomain] = useState('');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStep, setDeployStep] = useState(0);
  const [liveUrl, setLiveUrl] = useState<string | null>(project.deployment?.url || null);

  if (!isOpen) return null;

  const handleStartDeploy = async () => {
    setIsDeploying(true);
    setDeployStep(1);

    await new Promise((r) => setTimeout(r, 700));
    setDeployStep(2);

    await new Promise((r) => setTimeout(r, 800));
    setDeployStep(3);

    await new Promise((r) => setTimeout(r, 600));
    setDeployStep(4);

    const generatedUrl = `https://${subdomain || 'app'}.atxforge.app`;
    setLiveUrl(generatedUrl);
    setIsDeploying(false);
    onDeploySuccess(generatedUrl);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Rocket className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">One-Click Cloud Publishing</h3>
              <p className="text-xs text-slate-400">
                Deploy {project.name} to high-speed global edge infrastructure.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5">
          {/* Subdomain Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Public Forge Subdomain
            </label>
            <div className="flex items-center rounded-xl border border-slate-800 bg-slate-950 overflow-hidden text-xs">
              <span className="px-3 text-slate-500 font-mono">https://</span>
              <input
                type="text"
                value={subdomain}
                onChange={(e) => setSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                className="flex-1 bg-transparent py-2.5 text-white font-mono focus:outline-none"
                placeholder="my-cool-app"
              />
              <span className="px-3 text-brand-400 font-mono font-medium">.atxforge.app</span>
            </div>
          </div>

          {/* Custom Domain Option */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Custom Domain (Optional)
            </label>
            <input
              type="text"
              value={customDomain}
              onChange={(e) => setCustomDomain(e.target.value)}
              placeholder="e.g. app.mycompany.com"
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-500 font-mono"
            />
          </div>

          {/* Deployment Progress Steps */}
          {isDeploying && (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${deployStep >= 1 ? 'bg-emerald-400' : 'bg-slate-700'}`} />
                <span className={deployStep >= 1 ? 'text-white' : 'text-slate-500'}>
                  1. Validating React & TypeScript bundles...
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${deployStep >= 2 ? 'bg-emerald-400' : 'bg-slate-700'}`} />
                <span className={deployStep >= 2 ? 'text-white' : 'text-slate-500'}>
                  2. Provisioning cloud schema & database indices...
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${deployStep >= 3 ? 'bg-emerald-400' : 'bg-slate-700'}`} />
                <span className={deployStep >= 3 ? 'text-white' : 'text-slate-500'}>
                  3. Issuing automated SSL/TLS certificates...
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${deployStep >= 4 ? 'bg-emerald-400' : 'bg-slate-700'}`} />
                <span className={deployStep >= 4 ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                  4. Propagation complete!
                </span>
              </div>
            </div>
          )}

          {/* Live URL Output */}
          {liveUrl && !isDeploying && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Application Live & Globally Distributed!
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs font-bold text-white hover:underline flex items-center gap-1"
                >
                  <span>{liveUrl}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="p-6 border-t border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Automatic HTTPS & PWA Enabled</span>
          </div>

          <button
            onClick={handleStartDeploy}
            disabled={isDeploying}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-50"
          >
            {isDeploying ? (
              <span>Deploying to Edge...</span>
            ) : (
              <>
                <Rocket className="w-4 h-4" />
                <span>Publish Now</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
