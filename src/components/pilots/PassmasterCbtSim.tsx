'use client';

import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Award,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  BookOpen,
  Printer,
  ShieldAlert,
} from 'lucide-react';

interface Question {
  id: number;
  subject: string;
  question: string;
  options: string[];
  correct: number;
}

const SAMPLE_QUESTIONS: Question[] = [
  {
    id: 1,
    subject: 'Mathematics',
    question: 'Solve for x: 3(x - 4) = 2x + 9',
    options: ['x = 13', 'x = 21', 'x = 7', 'x = 15'],
    correct: 1,
  },
  {
    id: 2,
    subject: 'Physics',
    question: 'What is the SI unit of electrical resistance?',
    options: ['Joule', 'Ampere', 'Ohm', 'Volt'],
    correct: 2,
  },
  {
    id: 3,
    subject: 'Computer Science',
    question: 'Which data structure follows the First-In, First-Out (FIFO) principle?',
    options: ['Stack', 'Queue', 'Binary Tree', 'Priority Heap'],
    correct: 1,
  },
  {
    id: 4,
    subject: 'General Knowledge',
    question: 'What does the acronym PRD stand for in product engineering?',
    options: [
      'Preliminary Release Dispatch',
      'Product Requirements Document',
      'Program Resource Definition',
      'Protocol Routing Diagram',
    ],
    correct: 1,
  },
];

export const PassmasterCbtSim: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(180); // 3-minute exam timer
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [candidateName, setCandidateName] = useState('John A. Doe');

  useEffect(() => {
    if (isSubmitted || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setIsSubmitted(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted, timeLeft]);

  const handleSelectOption = (optionIdx: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIdx]: optionIdx,
    }));
  };

  const handleResetExam = () => {
    setSelectedAnswers({});
    setTimeLeft(180);
    setIsSubmitted(false);
    setCurrentIdx(0);
  };

  const calculateScore = () => {
    let score = 0;
    SAMPLE_QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) {
        score++;
      }
    });
    return score;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const q = SAMPLE_QUESTIONS[currentIdx];
  const score = calculateScore();
  const percentage = Math.round((score / SAMPLE_QUESTIONS.length) * 100);
  const passed = percentage >= 50;

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl text-slate-100 font-sans">
      {/* Top CBT Header */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-md">
            P
          </div>
          <div>
            <h2 className="font-extrabold text-sm sm:text-base text-white tracking-tight">
              PASSMASTER CBT Portal
            </h2>
            <p className="text-xs text-slate-400">Candidate: {candidateName} (ID: PM-2026-904)</p>
          </div>
        </div>

        {/* Timer Bar */}
        {!isSubmitted && (
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${
              timeLeft < 60
                ? 'bg-rose-500/10 text-rose-400 border-rose-500/30 animate-pulse'
                : 'bg-slate-900 text-blue-400 border-slate-800'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Time Remaining: {formatTime(timeLeft)}</span>
          </div>
        )}
      </div>

      {!isSubmitted ? (
        <div className="p-6 md:p-8 space-y-6">
          {/* Question Meta */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {q.subject}
              </span>
              <span className="text-xs text-slate-400">
                Question {currentIdx + 1} of {SAMPLE_QUESTIONS.length}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {SAMPLE_QUESTIONS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-7 h-7 rounded-lg text-xs font-bold font-mono transition-all ${
                    idx === currentIdx
                      ? 'bg-blue-600 text-white shadow-md'
                      : selectedAnswers[idx] !== undefined
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Question Text */}
          <div className="text-base sm:text-lg font-medium text-white leading-relaxed">
            {q.question}
          </div>

          {/* Options */}
          <div className="space-y-3 pt-2">
            {q.options.map((opt, optIdx) => {
              const isSelected = selectedAnswers[currentIdx] === optIdx;
              return (
                <div
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-blue-600/15 border-blue-500/80 text-white shadow-md'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-950'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                        isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="text-sm font-medium">{opt}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controls Footer */}
          <div className="flex items-center justify-between border-t border-slate-800 pt-6">
            <button
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentIdx < SAMPLE_QUESTIONS.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((i) => Math.min(SAMPLE_QUESTIONS.length - 1, i + 1))}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-md"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setIsSubmitted(true)}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-500/20"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Submit Final Exam</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Result Slip View */
        <div className="p-8 space-y-6 text-center max-w-lg mx-auto">
          <div
            className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-3xl shadow-xl ${
              passed
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
            }`}
          >
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="text-2xl font-black text-white">
              {passed ? 'Examination Passed!' : 'Exam Completed'}
            </h3>
            <p className="text-xs text-slate-400">
              Official Assessment Result for {candidateName}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 text-left text-xs font-mono">
            <div className="flex justify-between border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Correct Answers:</span>
              <span className="text-white font-bold">{score} / {SAMPLE_QUESTIONS.length}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/80 pb-2">
              <span className="text-slate-400">Score Percentage:</span>
              <span className={`font-bold ${passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                {percentage}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Result Status:</span>
              <span className={`font-bold ${passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                {passed ? 'QUALIFIED / CERTIFIED' : 'FAILED - RETAKE AVAILABLE'}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={handleResetExam}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Test</span>
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md"
            >
              <Printer className="w-4 h-4" />
              <span>Print Slip</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
