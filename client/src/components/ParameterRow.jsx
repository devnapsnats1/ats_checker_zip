import React from 'react';

const Icon = ({ score }) => {
  if (score === 1) {
    return (
      <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
        <svg className="w-5 h-5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
        </svg>
      </div>
    );
  }
  if (score === 0.5) {
    return (
      <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
        <svg className="w-5 h-5 text-amber-600" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 3a1 1 0 011 1v6a1 1 0 11-2 0V4a1 1 0 011-1z" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-8 h-8 bg-rose-100 rounded-lg flex items-center justify-center">
      <svg className="w-5 h-5 text-rose-600" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
      </svg>
    </div>
  );
};

const renderValue = (v) => {
  if (v === undefined || v === null || v === '' || v === 'Not detected') {
    return <span className="text-slate-400 text-sm italic">Not detected</span>;
  }
  
  if (Array.isArray(v)) {
    if (v.length === 0) return <span className="text-slate-400 text-sm italic">Not detected</span>;
    return (
      <div className="flex flex-wrap gap-2 max-w-full">
        {v.map((x, i) => (
          <span key={i} className="px-3 py-1.5 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 rounded-lg text-xs font-medium border border-indigo-200 break-words whitespace-normal shadow-sm">
            {x}
          </span>
        ))}
      </div>
    );
  }
  
  return <div className="text-sm text-slate-700 font-medium break-words whitespace-normal max-w-full">{String(v)}</div>;
};

const ParameterRow = ({ label, resumeValue, jobValue, matchScore, reason }) => {
  const bgColor = matchScore === 1 
    ? 'hover:bg-emerald-50/50' 
    : matchScore === 0.5 
    ? 'hover:bg-amber-50/50' 
    : 'hover:bg-rose-50/50';
  
  const borderColor = matchScore === 1 
    ? 'border-emerald-100' 
    : matchScore === 0.5 
    ? 'border-amber-100' 
    : 'border-rose-100';

  return (
    <div className={`group grid grid-cols-5 gap-6 px-6 py-5 items-start ${bgColor} transition-all duration-200 border-b ${borderColor} last:border-b-0`}>
      <div className="font-semibold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full group-hover:bg-indigo-500 transition-colors"></div>
        {label}
      </div>
      <div className="text-sm text-slate-700">{renderValue(resumeValue)}</div>
      <div className="text-sm text-slate-700">{renderValue(jobValue)}</div>
      <div className="flex justify-center items-start pt-1">
        <Icon score={matchScore} />
      </div>
      <div className="text-sm text-slate-600 leading-relaxed break-words whitespace-normal max-w-full">
        {reason || <span className="italic text-slate-400">Not evaluated</span>}
      </div>
    </div>
  );
};

export default ParameterRow;
