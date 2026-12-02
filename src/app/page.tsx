'use client';

import React, { useState } from 'react';
import { AppProvider, useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { DashboardView } from '../components/DashboardView';
import { BlueprintView } from '../components/BlueprintView';
import { StudioView } from '../components/StudioView';
import { DatabaseView } from '../components/DatabaseView';
import { CrossPlatformView } from '../components/CrossPlatformView';
import { TeamCollaborationView } from '../components/TeamCollaborationView';
import { MarketplaceView } from '../components/MarketplaceView';
import { BenchmarkTestView } from '../components/BenchmarkTestView';
import { SelfHealingView } from '../components/SelfHealingView';
import { BetaLaunchView } from '../components/BetaLaunchView';
import { SettingsView } from '../components/SettingsView';
import { NewProjectModal } from '../components/NewProjectModal';
import { BillingModal } from '../components/BillingModal';
import { InstallAppModal } from '../components/InstallAppModal';

function MainAppShell() {
  const { currentView } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBillingOpen, setIsBillingOpen] = useState(false);
  const [isInstallOpen, setIsInstallOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans selection:bg-brand-500 selection:text-white">
      {/* Top Application Header */}
      <Header
        onOpenNewProjectModal={() => setIsModalOpen(true)}
        onOpenBillingModal={() => setIsBillingOpen(true)}
        onOpenInstallModal={() => setIsInstallOpen(true)}
      />

      {/* Main Workspace Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {currentView === 'dashboard' && (
          <DashboardView onOpenNewProjectModal={() => setIsModalOpen(true)} />
        )}
        {currentView === 'blueprint' && <BlueprintView />}
        {currentView === 'studio' && <StudioView />}
        {currentView === 'database' && <DatabaseView />}
        {currentView === 'crossplatform' && <CrossPlatformView />}
        {currentView === 'team' && <TeamCollaborationView />}
        {currentView === 'marketplace' && <MarketplaceView />}
        {currentView === 'benchmark' && <BenchmarkTestView />}
        {currentView === 'selfhealing' && <SelfHealingView />}
        {currentView === 'launch' && <BetaLaunchView />}
        {currentView === 'settings' && <SettingsView />}
      </main>

      {/* New Project Modal */}
      <NewProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Commercial Plans & Billing Modal */}
      <BillingModal isOpen={isBillingOpen} onClose={() => setIsBillingOpen(false)} />

      {/* Mobile Install QR Modal */}
      <InstallAppModal
        isOpen={isInstallOpen}
        onClose={() => setIsInstallOpen(false)}
        networkIp="10.151.247.144"
        httpsUrl="https://painted-nextel-courier-exterior.trycloudflare.com"
      />
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <MainAppShell />
    </AppProvider>
  );
}
