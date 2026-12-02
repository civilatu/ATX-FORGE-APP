'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DatabaseTable, DatabaseField } from '../types';
import {
  Database,
  Table as TableIcon,
  Plus,
  Trash2,
  Search,
  Key,
  Link,
  Download,
  CheckCircle2,
  Layers,
} from 'lucide-react';

export const DatabaseView: React.FC = () => {
  const { activeProject, updateProject } = useApp();

  const tables: DatabaseTable[] = activeProject?.blueprint?.databaseSchema || [];
  const [selectedTableId, setSelectedTableId] = useState<string>(
    tables.length > 0 ? tables[0].id : ''
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [mockRows, setMockRows] = useState<Record<string, Record<string, any>[]>>({
    'tbl-exams': [
      { id: 'ex-101', title: 'Mathematics Grade 12 Mock', durationMinutes: 60, passPercentage: 50, isActive: true },
      { id: 'ex-102', title: 'Physics CBT Diagnostic', durationMinutes: 45, passPercentage: 60, isActive: true },
    ],
    'tbl-questions': [
      { id: 'q-1', examId: 'ex-101', questionText: 'Solve for x: 2x + 10 = 24', correctAnswer: '7' },
      { id: 'q-2', examId: 'ex-101', questionText: 'What is the derivative of x^2?', correctAnswer: '2x' },
    ],
    'tbl-results': [
      { id: 'res-1', studentName: 'Alex Morgan', examId: 'ex-101', score: 85, passed: true },
      { id: 'res-2', studentName: 'Jordan Lee', examId: 'ex-101', score: 45, passed: false },
    ],
    'tbl-clients': [
      { id: 'cl-1', fullName: 'Victoria Sterling', phone: '+1-555-0192', measurements: 'Chest: 36, Waist: 28, Hip: 38' },
      { id: 'cl-2', fullName: 'Marcus Vance', phone: '+1-555-0841', measurements: 'Chest: 42, Waist: 34, Inseam: 32' },
    ],
    'tbl-orders': [
      { id: 'ord-101', clientId: 'cl-1', designTitle: 'Silk Velvet Evening Gown', stage: 'Fitting', priceUSD: 1450 },
      { id: 'ord-102', clientId: 'cl-2', designTitle: 'Bespoke Double-Breasted Suit', stage: 'Pattern Cutting', priceUSD: 2200 },
    ],
    'tbl-products': [
      { id: 'prod-1', title: 'Wireless Noise-Cancelling Headphones', price: 189.99, stockCount: 42, category: 'Audio' },
      { id: 'prod-2', title: 'Mechanical RGB Keyboard', price: 129.5, stockCount: 18, category: 'Accessories' },
    ],
    'tbl-orders-mkt': [
      { id: 'm-ord-1', customerEmail: 'sarah@example.com', totalAmount: 319.49, status: 'Shipped' },
    ],
    'tbl-inquiries': [
      { id: 'inq-1', name: 'TechVentures Capital', email: 'invest@techventures.io', serviceInterest: 'Enterprise AI', message: 'Inquiry regarding custom platform licensing' },
    ],
  });

  const activeTable = tables.find((t) => t.id === selectedTableId) || tables[0];

  const handleAddSampleRow = () => {
    if (!activeTable) return;
    const newRow: Record<string, any> = {
      id: `id-${Date.now().toString().slice(-4)}`,
    };
    activeTable.fields.forEach((f) => {
      if (f.name !== 'id') {
        newRow[f.name] =
          f.type === 'number'
            ? 100
            : f.type === 'boolean'
            ? true
            : f.type === 'date'
            ? new Date().toISOString().split('T')[0]
            : `Sample ${f.name}`;
      }
    });

    setMockRows((prev) => ({
      ...prev,
      [activeTable.id]: [newRow, ...(prev[activeTable.id] || [])],
    }));
  };

  const handleDeleteRow = (rowId: string) => {
    if (!activeTable) return;
    setMockRows((prev) => ({
      ...prev,
      [activeTable.id]: (prev[activeTable.id] || []).filter((r) => r.id !== rowId),
    }));
  };

  if (!activeProject || tables.length === 0) {
    return (
      <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <Database className="w-12 h-12 text-slate-600 mx-auto mb-3" />
        <h3 className="text-base font-bold text-white">No Database Tables Defined</h3>
        <p className="text-xs text-slate-400 mt-1">
          Open the Plan & Blueprint engine to generate schema tables automatically.
        </p>
      </div>
    );
  }

  const currentRows = (mockRows[activeTable?.id] || []).filter((row) =>
    JSON.stringify(row).toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-16">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
              Phase 4: Database & Backend Engine
            </span>
            <span className="text-xs text-slate-400">
              {tables.length} Auto-Generated Entity Tables
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
            {activeProject.name} — Data Vault
          </h1>
          <p className="text-xs text-slate-400">
            Inspect generated schemas, inspect live records, and verify entity relationships.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleAddSampleRow}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Insert Record</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Table Selector Sidebar */}
        <div className="lg:col-span-3 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">
            Database Tables
          </span>
          <div className="space-y-1">
            {tables.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTableId(t.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs transition-all ${
                  t.id === (activeTable?.id || '')
                    ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <TableIcon className="w-4 h-4 shrink-0" />
                  <span className="font-mono">{t.name}</span>
                </div>
                <span className="text-[10px] text-slate-500">{t.fields.length} cols</span>
              </button>
            ))}
          </div>
        </div>

        {/* Records & Schema Viewer */}
        <div className="lg:col-span-9 space-y-5">
          {/* Table Header Details */}
          {activeTable && (
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-mono text-base font-bold text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-emerald-400" />
                    <span>Table: {activeTable.name}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{activeTable.description}</p>
                </div>

                {/* Search in table */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter records..."
                    className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-lg pl-8 pr-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Fields schema pills */}
              <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-800/80 pt-3">
                <span className="text-[11px] text-slate-500 font-semibold mr-1">Columns:</span>
                {activeTable.fields.map((f) => (
                  <span
                    key={f.id}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300"
                  >
                    {f.isPrimary && <Key className="w-2.5 h-2.5 text-amber-400" />}
                    {f.relationTo && <Link className="w-2.5 h-2.5 text-sky-400" />}
                    <span>{f.name}</span>
                    <span className="text-slate-500">({f.type})</span>
                  </span>
                ))}
              </div>

              {/* Data Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900/90 text-slate-400 font-semibold border-b border-slate-800">
                    <tr>
                      {activeTable.fields.map((f) => (
                        <th key={f.id} className="p-3 font-mono">
                          {f.name}
                        </th>
                      ))}
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
                    {currentRows.length === 0 ? (
                      <tr>
                        <td
                          colSpan={activeTable.fields.length + 1}
                          className="p-6 text-center text-slate-500 text-xs font-sans"
                        >
                          No records in this table. Click &quot;Insert Record&quot; above to add data.
                        </td>
                      </tr>
                    ) : (
                      currentRows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                          {activeTable.fields.map((f) => (
                            <td key={f.id} className="p-3 truncate max-w-[200px]">
                              {typeof row[f.name] === 'boolean'
                                ? row[f.name]
                                  ? 'true'
                                  : 'false'
                                : row[f.name] ?? '-'}
                            </td>
                          ))}
                          <td className="p-3 text-right">
                            <button
                              onClick={() => handleDeleteRow(row.id)}
                              className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                              title="Delete record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
