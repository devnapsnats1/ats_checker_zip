import React from 'react';

const DashboardHeader = ({ score = 0, breakdown = {} }) => {
  const scoreGradient = score >= 75 
    ? 'from-emerald-500 to-teal-600' 
    : score >= 50 
    ? 'from-amber-500 to-orange-600' 
    : 'from-rose-500 to-red-600';
  
  const scoreRing = score >= 75 
    ? 'text-emerald-600' 
    : score >= 50 
    ? 'text-amber-600' 
    : 'text-rose-600';
  
  const totalParams = Object.keys(breakdown).length;
  const matchedCount = Object.values(breakdown).filter(p => p.match > 0).length;

  return (
    <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-lg border border-slate-200/60 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between flex-wrap gap-8">
        <div className="flex-1 min-w-[200px]">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-8 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></div>
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Overall Score</h3>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed">AI-powered weighted analysis across all parameters</p>
        </div>
        
        <div className="flex items-center gap-12">
          {/* Animated Score Ring */}
          <div className="relative">
            <svg className="transform -rotate-90" width="160" height="160">
              {/* Background Circle */}
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="#e2e8f0"
                strokeWidth="12"
                fill="none"
              />
              {/* Progress Circle */}
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="url(#scoreGradient)"
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 70}`}
                strokeDashoffset={`${2 * Math.PI * 70 * (1 - score / 100)}`}
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" className={score >= 75 ? 'text-emerald-500' : score >= 50 ? 'text-amber-500' : 'text-rose-500'} stopColor="currentColor" />
                  <stop offset="100%" className={score >= 75 ? 'text-teal-600' : score >= 50 ? 'text-orange-600' : 'text-red-600'} stopColor="currentColor" />
                </linearGradient>
              </defs>
            </svg>
            {/* Score Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className={`text-5xl font-extrabold ${scoreRing} mb-1`}>
                  {Math.round(score)}
                </div>
                <div className="text-lg font-semibold text-slate-500">%</div>
              </div>
            </div>
          </div>
          
          {/* Match Stats */}
          <div className="text-right space-y-6">
            <div>
              <div className="text-4xl font-bold text-slate-900">
                {matchedCount}
                <span className="text-2xl text-slate-400 font-medium">/{totalParams}</span>
              </div>
              <p className="text-sm text-slate-600 font-semibold mt-1">Parameters Matched</p>
            </div>
            
            <div className="space-y-2 pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-4 h-4 bg-emerald-100 rounded flex items-center justify-center">
                  <svg className="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-slate-700 font-medium">Full Match</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-4 h-4 bg-amber-100 rounded flex items-center justify-center">
                  <span className="text-amber-600 font-bold">◐</span>
                </div>
                <span className="text-slate-700 font-medium">Partial Match</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-4 h-4 bg-rose-100 rounded flex items-center justify-center">
                  <svg className="w-3 h-3 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
                </div>
                <span className="text-slate-700 font-medium">No Match</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
