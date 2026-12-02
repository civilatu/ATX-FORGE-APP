'use client';

import React, { useState } from 'react';
import {
  Smartphone,
  X,
  Share2,
  Check,
  Copy,
  ExternalLink,
  Wifi,
  Apple,
  Info,
  QrCode,
} from 'lucide-react';

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  networkIp: string;
  httpsUrl?: string;
  tunnelPassword?: string;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({
  isOpen,
  onClose,
  networkIp,
  httpsUrl,
  tunnelPassword,
}) => {
  const [copied, setCopied] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);
  const [activeDevice, setActiveDevice] = useState<'android' | 'iphone'>('android');

  if (!isOpen) return null;

  const targetUrl = httpsUrl || `http://${networkIp}:3000`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    targetUrl
  )}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(targetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPass = () => {
    if (tunnelPassword) {
      navigator.clipboard.writeText(tunnelPassword);
      setCopiedPass(true);
      setTimeout(() => setCopiedPass(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Install ATX AppForge on Phone</h3>
              <p className="text-xs text-slate-400">
                Install as a standalone native-style mobile app (PWA).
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

        {/* Content */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[80vh]">
          {/* QR Code & Scan Section */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-32 h-32 bg-white rounded-xl p-2 shrink-0 flex items-center justify-center shadow-md">
              {/* QR Code */}
              <img
                src={qrCodeUrl}
                alt="Scan to open on phone"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-white">
                <QrCode className="w-4 h-4 text-brand-400" />
                <span>Scan with your Phone Camera</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Point your phone camera at the QR code to open the app directly without typing.
              </p>
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-slate-400 font-medium">Link:</span>
                  <input
                    type="text"
                    readOnly
                    value={targetUrl}
                    className="bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300 rounded-lg px-2 py-1 flex-1 max-w-[170px] truncate"
                  />
                  <button
                    onClick={handleCopy}
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-colors"
                    title="Copy link"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {tunnelPassword && (
                  <div className="flex items-center gap-1.5 bg-brand-500/10 border border-brand-500/20 rounded-lg px-2 py-1 text-[11px]">
                    <span className="text-slate-300 font-medium">Password:</span>
                    <span className="font-mono font-bold text-brand-300">{tunnelPassword}</span>
                    <button
                      onClick={handleCopyPass}
                      className="ml-auto p-1 hover:bg-brand-500/20 rounded text-brand-400 hover:text-white transition-colors"
                      title="Copy password"
                    >
                      {copiedPass ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* OS Switcher Tabs */}
          <div className="space-y-3">
            <div className="flex gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveDevice('android')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  activeDevice === 'android'
                    ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Android (Chrome)</span>
              </button>
              <button
                onClick={() => setActiveDevice('iphone')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  activeDevice === 'iphone'
                    ? 'bg-sky-600/20 text-sky-400 border border-sky-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Apple className="w-3.5 h-3.5" />
                <span>iPhone / iPad (Safari)</span>
              </button>
            </div>

            {/* Step-by-Step Instructions */}
            {activeDevice === 'android' ? (
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5 text-xs text-slate-300">
                <h4 className="font-bold text-white text-xs flex items-center gap-1.5">
                  <span>How to install on Android:</span>
                </h4>
                <ol className="space-y-2 list-decimal list-inside text-slate-400 text-[11px]">
                  <li>
                    Open the link in <strong className="text-white">Google Chrome</strong>.
                  </li>
                  <li>
                    Tap the <strong className="text-white">three dots (⋮)</strong> at the top-right corner.
                  </li>
                  <li>
                    Tap <strong className="text-emerald-400">&quot;Install app&quot;</strong> or <strong className="text-emerald-400">&quot;Add to Home screen&quot;</strong>.
                  </li>
                  <li>Confirm installation. The ATX AppForge icon will appear on your phone screen!</li>
                </ol>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5 text-xs text-slate-300">
                <h4 className="font-bold text-white text-xs flex items-center gap-1.5">
                  <Apple className="w-3.5 h-3.5 text-sky-400" />
                  <span>How to install on iPhone (iOS):</span>
                </h4>
                <ol className="space-y-2 list-decimal list-inside text-slate-400 text-[11px]">
                  <li>
                    Open the link in <strong className="text-white">Safari</strong>.
                  </li>
                  <li>
                    Tap the <strong className="text-white">Share button</strong> (square with arrow pointing up <span className="text-sky-400">⎋</span>).
                  </li>
                  <li>
                    Scroll down the menu and tap <strong className="text-sky-400">&quot;Add to Home Screen&quot;</strong> (with the ➕ icon).
                  </li>
                  <li>Tap <strong className="text-white">Add</strong>. It will install as a full-screen app on your iPhone!</li>
                </ol>
              </div>
            )}
          </div>

          {/* Wi-Fi Troubleshooting Notice */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-amber-500/20 flex items-start gap-2.5 text-[11px] text-amber-300/80">
            <Wifi className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-300">Important Requirement:</span>
              <p className="text-slate-400 mt-0.5 leading-normal">
                Your phone must be connected to the <strong className="text-white">same Wi-Fi network</strong> as this laptop. If your phone is using mobile cellular data (4G/5G), turn on Wi-Fi to connect to this local server.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
