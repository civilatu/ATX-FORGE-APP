'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TeamMember, AuditLog } from '../types';
import {
  Users,
  UserPlus,
  Shield,
  Activity,
  Trash2,
  CheckCircle2,
  Clock,
  Sparkles,
  Lock,
  Key,
} from 'lucide-react';

export const TeamCollaborationView: React.FC = () => {
  const { activeProject, addTeamMember, removeTeamMember } = useApp();

  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<TeamMember['role']>('developer');
  const [invitedSuccess, setInvitedSuccess] = useState(false);

  if (!activeProject) return null;

  const team = activeProject.team || [];
  const logs = activeProject.auditLogs || [];

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName || !inviteEmail) return;

    addTeamMember(activeProject.id, {
      name: inviteName,
      email: inviteEmail,
      role: inviteRole,
    });

    setInviteName('');
    setInviteEmail('');
    setInvitedSuccess(true);
    setTimeout(() => setInvitedSuccess(false), 2500);
  };

  const roleColors: Record<TeamMember['role'], string> = {
    owner: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    admin: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    developer: 'bg-brand-500/10 text-brand-400 border-brand-500/20',
    designer: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    viewer: 'bg-slate-800 text-slate-400 border-slate-700',
  };

  return (
    <div className="space-y-6 pb-16 font-sans">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20 uppercase tracking-wider">
              Phase 8: Team Collaboration & RBAC
            </span>
            <span className="text-xs text-slate-400">{team.length} Active Collaborators</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
            {activeProject.name} — Team Workspace & Access Control
          </h1>
          <p className="text-xs text-slate-400">
            Manage granular member permissions, review live activity logs, and co-develop with role-based guardrails.
          </p>
        </div>
      </div>

      {invitedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-emerald-400 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Collaborator invited successfully to workspace!</span>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Team Members & Invite */}
        <div className="lg:col-span-7 space-y-5">
          {/* Members List */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-400" />
              <span>Workspace Members ({team.length})</span>
            </h3>

            <div className="space-y-3">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-sky-400 flex items-center justify-center font-bold text-white text-xs">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{member.name}</h4>
                      <p className="text-[11px] text-slate-400 font-mono">{member.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                        roleColors[member.role]
                      }`}
                    >
                      {member.role}
                    </span>

                    {member.role !== 'owner' && (
                      <button
                        onClick={() => removeTeamMember(activeProject.id, member.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-rose-400 transition-opacity"
                        title="Remove member"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Invite New Member Form */}
          <form
            onSubmit={handleInvite}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4"
          >
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-sky-400" />
              <span>Invite New Collaborator</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Full Name"
                required
                value={inviteName}
                onChange={(e) => setInviteName(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as TeamMember['role'])}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500"
              >
                <option value="developer">Developer</option>
                <option value="designer">Designer</option>
                <option value="admin">Administrator</option>
                <option value="viewer">Viewer (Read-Only)</option>
              </select>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Send Invitation</span>
              </button>
            </div>
          </form>

          {/* Granular RBAC Matrix */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Role Permissions Matrix</span>
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-slate-400 font-semibold border-b border-slate-800">
                  <tr>
                    <th className="pb-2">Capability</th>
                    <th className="pb-2 text-center">Owner</th>
                    <th className="pb-2 text-center">Admin</th>
                    <th className="pb-2 text-center">Developer</th>
                    <th className="pb-2 text-center">Designer</th>
                    <th className="pb-2 text-center">Viewer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  <tr>
                    <td className="py-2 font-medium">Edit Blueprint & Features</td>
                    <td className="text-center text-emerald-400">✓</td>
                    <td className="text-center text-emerald-400">✓</td>
                    <td className="text-center text-emerald-400">✓</td>
                    <td className="text-center text-emerald-400">✓</td>
                    <td className="text-center text-slate-600">-</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-medium">Modify Database Schemas</td>
                    <td className="text-center text-emerald-400">✓</td>
                    <td className="text-center text-emerald-400">✓</td>
                    <td className="text-center text-emerald-400">✓</td>
                    <td className="text-center text-slate-600">-</td>
                    <td className="text-center text-slate-600">-</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-medium">Deploy to Edge & Custom Domains</td>
                    <td className="text-center text-emerald-400">✓</td>
                    <td className="text-center text-emerald-400">✓</td>
                    <td className="text-center text-slate-600">-</td>
                    <td className="text-center text-slate-600">-</td>
                    <td className="text-center text-slate-600">-</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-medium">Manage AI Keys & Budgets</td>
                    <td className="text-center text-emerald-400">✓</td>
                    <td className="text-center text-slate-600">-</td>
                    <td className="text-center text-slate-600">-</td>
                    <td className="text-center text-slate-600">-</td>
                    <td className="text-center text-slate-600">-</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Live Audit Activity Stream */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <span>Live Workspace Audit Log</span>
            </h3>

            <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
              {logs.length === 0 ? (
                <p className="text-xs text-slate-500">No activity logged yet.</p>
              ) : (
                logs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-white flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                        {log.user}
                      </span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {log.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-normal">{log.action}</p>
                    <div className="pt-1">
                      <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-slate-900 text-slate-400">
                        {log.type}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
