'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PILOT_TEMPLATES } from '../lib/templates';
import {
  Rocket,
  Users,
  MessageSquare,
  Key,
  CheckCircle2,
  Copy,
  Check,
  Star,
  Activity,
  Send,
  Sparkles,
} from 'lucide-react';

export const BetaLaunchView: React.FC = () => {
  const { projects, addAuditLog } = useApp();

  const [betaKeys, setBetaKeys] = useState([
    { key: 'ATX-BETA-7801-VIP', email: 'director@passmaster.edu', status: 'Redeemed', project: 'PASSMASTER CBT' },
    { key: 'ATX-BETA-9244-VIP', email: 'couture@atsfashion.com', status: 'Active', project: 'ATS Fashion Studio' },
    { key: 'ATX-BETA-3108-VIP', email: 'operations@atxmarket.store', status: 'Active', project: 'ATX Market' },
  ]);

  const [newInviteEmail, setNewInviteEmail] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      user: 'Dr. Evelyn Carter (CBT Evaluator)',
      rating: 5,
      comment: 'The timed exam countdown and auto-grading result slip simulation matches our testing center standards perfectly.',
      date: '2 hours ago',
    },
    {
      id: 2,
      user: 'Adeola Balogun (Fashion House Director)',
      rating: 5,
      comment: 'Measurement vault for chest/waist/inseam and the order pipeline stages have completely replaced our manual spreadsheets.',
      date: '5 hours ago',
    },
  ]);

  const [userComment, setUserComment] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [feedbackSent, setFeedbackSent] = useState(false);

  const handleGenerateBetaKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInviteEmail) return;
    const newKey = {
      key: `ATX-BETA-${Math.floor(1000 + Math.random() * 9000)}-VIP`,
      email: newInviteEmail,
      status: 'Active',
      project: 'Custom Project',
    };
    setBetaKeys((prev) => [newKey, ...prev]);
    setNewInviteEmail('');
  };

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userComment.trim()) return;
    const newF = {
      id: Date.now(),
      user: 'Beta Tester (Current Session)',
      rating: userRating,
      comment: userComment,
      date: 'Just now',
    };
    setFeedbacks((prev) => [newF, ...prev]);
    setUserComment('');
    setFeedbackSent(true);
    setTimeout(() => setFeedbackSent(false), 3000);
  };

  return (
    <div className="space-y-6 pb-16 font-sans">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20 uppercase tracking-wider">
              Phase 12: Launch Strategy & Telemetry
            </span>
            <span className="text-xs text-slate-400">PRD Section 12 Phased Rollout Engine</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Private Beta & Pilot Validation Command Center
          </h1>
          <p className="text-xs text-slate-400">
            Monitor real-world validation across the 4 pilot workloads, manage tester invites, and capture telemetry feedback.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Rollout Stage: Private Beta</span>
          </span>
        </div>
      </div>

      {/* Pilot Validation Status Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PILOT_TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20 uppercase">
                {tpl.badge}
              </span>
              <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Validated
              </span>
            </div>
            <h4 className="font-bold text-white text-sm">{tpl.name}</h4>
            <div className="text-xs text-slate-400 font-mono">
              Status: <span className="text-slate-200">Production Ready</span>
            </div>
            <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-400 rounded-full w-full" />
            </div>
          </div>
        ))}
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Private Beta Keys & Access */}
        <div className="lg:col-span-6 space-y-5">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-brand-400" />
              <span>Private Beta Invitation Keys ({betaKeys.length})</span>
            </h3>

            <div className="space-y-2.5">
              {betaKeys.map((bk, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs font-mono"
                >
                  <div>
                    <span className="text-brand-300 font-bold block">{bk.key}</span>
                    <span className="text-slate-500 text-[11px] font-sans">{bk.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${
                        bk.status === 'Active'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {bk.status}
                    </span>
                    <button
                      onClick={() => handleCopyKey(bk.key)}
                      className="p-1 text-slate-400 hover:text-white"
                      title="Copy Key"
                    >
                      {copiedKey === bk.key ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Invite Form */}
            <form onSubmit={handleGenerateBetaKey} className="pt-2 flex items-center gap-2">
              <input
                type="email"
                required
                value={newInviteEmail}
                onChange={(e) => setNewInviteEmail(e.target.value)}
                placeholder="Enter tester email address..."
                className="flex-1 bg-slate-950 border border-slate-800 text-xs text-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md shrink-0"
              >
                Issue VIP Key
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Feedback & Telemetry Loop */}
        <div className="lg:col-span-6 space-y-5">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Tester Feedback & Sentiment Telemetry</span>
            </h3>

            {feedbackSent && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Thank you! Your feedback has been logged to the engineering telemetry stream.</span>
              </div>
            )}

            {/* In-App Feedback Form */}
            <form onSubmit={handleSubmitFeedback} className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-semibold">Satisfaction:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setUserRating(star)}
                      className="p-0.5 focus:outline-none"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= userRating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={2}
                value={userComment}
                onChange={(e) => setUserComment(e.target.value)}
                placeholder="Share your experience or report an issue during beta testing..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500 resize-none"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Telemetry</span>
                </button>
              </div>
            </form>

            {/* Testimonials Stream */}
            <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
              {feedbacks.map((fb) => (
                <div
                  key={fb.id}
                  className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{fb.user}</span>
                    <div className="flex items-center gap-1 text-amber-400">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span className="font-bold">{fb.rating}.0</span>
                    </div>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{fb.comment}</p>
                  <span className="text-[10px] text-slate-500 block">{fb.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
