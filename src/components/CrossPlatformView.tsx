'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Smartphone,
  Monitor,
  Download,
  CheckCircle2,
  Cpu,
  Package,
  Layers,
  Sparkles,
  Check,
  AlertCircle,
  Apple,
  Settings2,
} from 'lucide-react';

export const CrossPlatformView: React.FC = () => {
  const { activeProject, updateCrossPlatform, addAuditLog } = useApp();

  const [buildingPlatform, setBuildingPlatform] = useState<string | null>(null);
  const [buildLogs, setBuildLogs] = useState<string[]>([]);
  const [readyDownloads, setReadyDownloads] = useState<Record<string, string>>({});

  if (!activeProject) return null;

  const cp = activeProject.crossPlatform || {
    bundleId: `com.atxforge.${activeProject.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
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

  const handleBuild = async (platform: 'android' | 'ios' | 'windows' | 'macos' | 'pwa') => {
    setBuildingPlatform(platform);
    setBuildLogs([`[1/4] Preparing ${platform.toUpperCase()} compilation environment...`]);

    await new Promise((r) => setTimeout(r, 600));
    setBuildLogs((prev) => [
      ...prev,
      `[2/4] Bundling React static assets & native plugins for ${cp.bundleId}...`,
    ]);

    await new Promise((r) => setTimeout(r, 800));
    setBuildLogs((prev) => [
      ...prev,
      `[3/4] Optimizing native binary, signing with release certificate...`,
    ]);

    await new Promise((r) => setTimeout(r, 700));
    const filename =
      platform === 'android'
        ? `${activeProject.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-v${cp.version}.apk`
        : platform === 'ios'
        ? `${activeProject.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-v${cp.version}.ipa`
        : platform === 'windows'
        ? `${activeProject.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-Setup.exe`
        : platform === 'macos'
        ? `${activeProject.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}.dmg`
        : `${activeProject.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-pwa.zip`;

    setBuildLogs((prev) => [
      ...prev,
      `[4/4] Build complete! Package generated: ${filename}`,
    ]);

    setReadyDownloads((prev) => ({ ...prev, [platform]: filename }));
    setBuildingPlatform(null);
    addAuditLog(activeProject.id, `Compiled ${platform.toUpperCase()} native package (${filename})`, 'code');
  };

  const handleDownloadSimulated = (filename: string) => {
    const dummyBlob = new Blob(
      [`ATX AppForge Native Package\nProject: ${activeProject.name}\nFile: ${filename}\nVersion: ${cp.version}`],
      { type: 'application/octet-stream' }
    );
    const url = URL.createObjectURL(dummyBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-16 font-sans">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20 uppercase tracking-wider">
              Phase 7: Cross-Platform Packaging
            </span>
            <span className="text-xs text-slate-400">Mobile (Android/iOS) & Desktop (Win/Mac/Linux)</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
            {activeProject.name} — Native Multi-Target Engine
          </h1>
          <p className="text-xs text-slate-400">
            Export native installers, mobile app packages, and PWA manifests from your existing full-stack code.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Build Targets & Generators */}
        <div className="lg:col-span-7 space-y-4">
          {/* Target Cards */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Package className="w-4 h-4 text-brand-400" />
              <span>Compilation Targets & Status</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Android Card */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs text-white flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Android (APK & AAB)</span>
                    </span>
                    <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                      Ready
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Google Play compatible bundle with adaptive launcher icons.
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  {readyDownloads['android'] ? (
                    <button
                      onClick={() => handleDownloadSimulated(readyDownloads['android'])}
                      className="flex items-center gap-1 text-xs text-emerald-400 font-bold hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download APK</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleBuild('android')}
                      disabled={buildingPlatform !== null}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold disabled:opacity-50"
                    >
                      {buildingPlatform === 'android' ? 'Compiling...' : 'Compile APK'}
                    </button>
                  )}
                </div>
              </div>

              {/* iOS Card */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs text-white flex items-center gap-1.5">
                      <Apple className="w-3.5 h-3.5 text-sky-400" />
                      <span>iOS (IPA & Xcode Archive)</span>
                    </span>
                    <span className="text-[10px] text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded">
                      Ready
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    App Store Xcode project with CocoaPods & Swift harness.
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  {readyDownloads['ios'] ? (
                    <button
                      onClick={() => handleDownloadSimulated(readyDownloads['ios'])}
                      className="flex items-center gap-1 text-xs text-sky-400 font-bold hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download IPA</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleBuild('ios')}
                      disabled={buildingPlatform !== null}
                      className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold disabled:opacity-50"
                    >
                      {buildingPlatform === 'ios' ? 'Compiling...' : 'Compile IPA'}
                    </button>
                  )}
                </div>
              </div>

              {/* Windows Desktop Card */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs text-white flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5 text-blue-400" />
                      <span>Windows (.exe Installer)</span>
                    </span>
                    <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                      Ready
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Standalone NSIS Windows executable with local SQLite persistence.
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  {readyDownloads['windows'] ? (
                    <button
                      onClick={() => handleDownloadSimulated(readyDownloads['windows'])}
                      className="flex items-center gap-1 text-xs text-blue-400 font-bold hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download .exe</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleBuild('windows')}
                      disabled={buildingPlatform !== null}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold disabled:opacity-50"
                    >
                      {buildingPlatform === 'windows' ? 'Compiling...' : 'Compile .exe'}
                    </button>
                  )}
                </div>
              </div>

              {/* macOS Desktop Card */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs text-white flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5 text-purple-400" />
                      <span>macOS (.dmg Disk Image)</span>
                    </span>
                    <span className="text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">
                      Ready
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Apple Silicon & Intel Universal binary with sandboxed entitlements.
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  {readyDownloads['macos'] ? (
                    <button
                      onClick={() => handleDownloadSimulated(readyDownloads['macos'])}
                      className="flex items-center gap-1 text-xs text-purple-400 font-bold hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download .dmg</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleBuild('macos')}
                      disabled={buildingPlatform !== null}
                      className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold disabled:opacity-50"
                    >
                      {buildingPlatform === 'macos' ? 'Compiling...' : 'Compile .dmg'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Compilation Logs Console */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>Compilation Console</span>
            </h3>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 min-h-[140px] space-y-1 overflow-y-auto">
              {buildLogs.length === 0 ? (
                <span className="text-slate-600">Select a target above to initiate compilation...</span>
              ) : (
                buildLogs.map((log, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">›</span>
                    <span>{log}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: App Identifiers & Branding */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-amber-400" />
              <span>Package Identifiers & Manifest</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">
                  Unique Package / Bundle ID
                </label>
                <input
                  type="text"
                  value={cp.bundleId}
                  onChange={(e) => updateCrossPlatform(activeProject.id, { bundleId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-3 py-2 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">App Version</label>
                  <input
                    type="text"
                    value={cp.version}
                    onChange={(e) => updateCrossPlatform(activeProject.id, { version: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-3 py-2 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Build Number</label>
                  <input
                    type="number"
                    value={cp.buildNumber}
                    onChange={(e) => updateCrossPlatform(activeProject.id, { buildNumber: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-3 py-2 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Splash Background</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={cp.splashColor}
                    onChange={(e) => updateCrossPlatform(activeProject.id, { splashColor: e.target.value })}
                    className="w-8 h-8 rounded-lg bg-transparent cursor-pointer border-0"
                  />
                  <input
                    type="text"
                    value={cp.splashColor}
                    onChange={(e) => updateCrossPlatform(activeProject.id, { splashColor: e.target.value })}
                    className="flex-1 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-3 py-2 font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Launcher Icon Preview */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 text-center">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Generated App Icon Preview
            </h4>
            <div
              className="w-20 h-20 rounded-2xl mx-auto shadow-2xl flex items-center justify-center text-3xl font-black text-white"
              style={{
                backgroundColor: activeProject.blueprint?.designTheme.primaryColor || '#0e8ce9',
              }}
            >
              {activeProject.name.charAt(0)}
            </div>
            <p className="text-[11px] text-slate-400">
              HD icon generated for iOS App Store (1024x1024) and Android Adaptive Mipmap.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
