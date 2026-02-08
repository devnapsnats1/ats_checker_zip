
import React, { useState } from 'react';
import { uploadResume, scoreCandidateV2, scoreBatchZip } from './services/api';
import DashboardHeader from './client/src/components/DashboardHeader';
import ParameterTable from './client/src/components/ParameterTable';
import { ScoreV2Response } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<'single' | 'batch'>('single');
  
  // Single resume mode
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState<string>('');
  
  // Batch mode
  const [zipFile, setZipFile] = useState<File | null>(null);
  const [batchJobDescription, setBatchJobDescription] = useState<string>('');
  const [batchResults, setBatchResults] = useState<any>(null);
  
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScoreV2Response | null>(null);

  const handleAnalyze = async () => {
    if (!file || !jobDescription.trim()) {
      setError('Both a resume file and a job description are required.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const resumeResponse = await uploadResume(file);
      const resumeText = resumeResponse.parsed?.fullText || '';

      const scoreResponse = await scoreCandidateV2(resumeText, jobDescription);
      setResult(scoreResponse);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'Processing failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleBatchAnalyze = async () => {
    if (!zipFile || !batchJobDescription.trim()) {
      setError('Both a ZIP file with resumes and a job description are required.');
      return;
    }

    setLoading(true);
    setError(null);
    setBatchResults(null);

    try {
      const batchResponse = await scoreBatchZip(zipFile, batchJobDescription);
      setBatchResults(batchResponse);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'Batch processing failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 text-slate-900 font-sans antialiased">
      {/* Enhanced Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 py-4 mb-8 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">ATS Scorer</span>
              <p className="text-xs text-slate-500">Professional Edition</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400 font-medium px-3 py-1 bg-slate-100 rounded-full">v2.0</span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 pb-20">
        {/* Enhanced Header */}
        <header className="mb-12 text-center">
          <div className="inline-block mb-4">
            <span className="px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold tracking-wide">AI-POWERED ANALYSIS</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Resume ATS <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Score Analyzer</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Upload your resume and job description to receive detailed matching analysis across 30 professional parameters with AI-powered insights.
          </p>
        </header>

        {/* Enhanced Mode Toggle */}
        <div className="flex gap-3 mb-10 bg-white rounded-2xl p-2 shadow-sm border border-slate-200 max-w-md mx-auto">
          <button
            onClick={() => { setMode('single'); setError(null); }}
            className={`flex-1 px-6 py-3 font-semibold rounded-xl transition-all duration-200 ${
              mode === 'single' 
                ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-200' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              <span>Single Resume</span>
            </div>
          </button>
          <button
            onClick={() => { setMode('batch'); setError(null); }}
            className={`flex-1 px-6 py-3 font-semibold rounded-xl transition-all duration-200 ${
              mode === 'batch' 
                ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-200' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              <span>Batch Upload</span>
            </div>
          </button>
        </div>

        {mode === 'single' ? (
          <>
            {/* Enhanced Single Resume Input Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
              {/* File Upload Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/60 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  </div>
                  <label className="text-sm font-bold text-slate-800">Upload Resume</label>
                </div>
                <p className="text-xs text-slate-500 mb-4">PDF or DOCX format supported</p>
                <div className="relative group">
                  <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={(e) => { setFile(e.target.files?.[0] || null); setError(null); }}
                    accept=".pdf,.docx"
                  />
                  <div className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all duration-200 ${
                    file 
                      ? 'border-indigo-400 bg-indigo-50/50' 
                      : 'border-slate-300 group-hover:border-indigo-400 bg-slate-50 group-hover:bg-indigo-50/30'
                  }`}>
                    <div className={`p-4 rounded-full mb-4 transition-all ${
                      file ? 'bg-indigo-100 text-indigo-600 scale-110' : 'bg-slate-200 text-slate-400'
                    }`}>
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                    </div>
                    {file ? (
                      <div className="text-center">
                        <span className="text-sm font-semibold text-indigo-700 block">{file.name}</span>
                        <span className="text-xs text-slate-500 mt-1">Click to change</span>
                      </div>
                    ) : (
                      <div className="text-center">
                        <span className="text-sm font-medium text-slate-700 block">Choose file or drag & drop</span>
                        <span className="text-xs text-slate-500 mt-1">Maximum file size: 10MB</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Job Description Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/60 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <label className="text-sm font-bold text-slate-800">Job Description</label>
                </div>
                <p className="text-xs text-slate-500 mb-4">Paste the complete job posting or description</p>
                <textarea
                  rows={7}
                  className="w-full rounded-xl border-2 border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all p-4 placeholder-slate-400 resize-none"
                  placeholder="E.g., We are seeking a Senior Full Stack Developer with 5+ years of experience in React, Node.js, and AWS..."
                  value={jobDescription}
                  onChange={(e) => { setJobDescription(e.target.value); setError(null); }}
                />
                <button
                  onClick={handleAnalyze}
                  disabled={loading || !file || !jobDescription.trim()}
                  className={`w-full mt-4 py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 ${
                    loading || !file || !jobDescription.trim() 
                      ? 'bg-slate-300 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0'
                  }`}
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      <span>Analyzing Resume...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                      <span>Analyze Compatibility</span>
                    </>
                 )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-start gap-3">
                <svg className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <div>
                  <h4 className="text-sm font-semibold text-rose-800">Processing Error</h4>
                  <p className="text-sm text-rose-600 mt-1">{error}</p>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!result && !loading && (
              <div className="border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center p-20 text-center bg-white/50">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">Ready to Analyze</h3>
                <p className="text-slate-500 max-w-md">Upload your resume and paste a job description above to receive a comprehensive ATS compatibility score with detailed insights.</p>
              </div>
            )}

            {/* Enhanced Loading State */}
            {loading && (
              <div className="bg-white rounded-2xl p-12 shadow-lg border border-slate-200 text-center">
                <div className="relative w-24 h-24 mx-auto mb-8">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full animate-ping opacity-20"></div>
                  <div className="relative w-24 h-24 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Analyzing Your Resume</h3>
                <p className="text-slate-600 mb-6">Our AI is processing your resume across 30 parameters...</p>
                <div className="max-w-md mx-auto space-y-3">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></div>
                    <span>Extracting skills and experience</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <span>Matching against job requirements</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                    <span>Generating detailed insights</span>
                  </div>
                </div>
              </div>
            )}

            {/* Enhanced Results Display */}
            {result && (
              <div className="space-y-8">
                {/* Success Banner */}
                <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-900">Analysis Complete!</h4>
                    <p className="text-sm text-emerald-700">Your resume has been scored across 30 professional parameters</p>
                  </div>
                </div>

                {/* Enhanced Dashboard Header */}
                <DashboardHeader score={result.score} breakdown={result.breakdown} />

                {/* Enhanced Parameter Table Section */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200/60">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">Parameter Analysis</h2>
                      <p className="text-sm text-slate-600">Detailed breakdown of all 30 scoring parameters</p>
                    </div>
                  </div>
                  <ParameterTable 
                    breakdown={result.breakdown} 
                    resume={result.resumeFeatures} 
                    job={result.jobFeatures} 
                  />
                </div>

                {/* Enhanced AI Insights Section */}
                <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-lg border border-slate-200/60">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">AI-Powered Insights</h2>
                      <p className="text-sm text-slate-600">Professional recommendations based on your analysis</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Strengths */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">Your Strengths</h3>
                      </div>
                      <ul className="space-y-3">
                        {(result.reasons || []).length > 0 ? (
                          (result.reasons || []).map((r, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-slate-700 bg-indigo-50/50 rounded-lg p-3">
                              <div className="w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                              </div>
                              <span>{r}</span>
                            </li>
                          ))
                        ) : (
                          <p className="text-sm text-slate-500 italic">No specific strengths identified</p>
                        )}
                      </ul>
                    </div>

                    {/* Improvements */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">Improvement Areas</h3>
                      </div>
                      <ul className="space-y-3">
                        {(result.improvements || []).length > 0 ? (
                          (result.improvements || []).map((imp, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-slate-700 bg-emerald-50/50 rounded-lg p-3">
                              <div className="w-5 h-5 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                              </div>
                              <span>{imp}</span>
                            </li>
                          ))
                        ) : (
                          <p className="text-sm text-slate-500 italic">No improvements suggested</p>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Enhanced Batch Upload Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
              {/* ZIP Upload Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/60 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                  </div>
                  <label className="text-sm font-bold text-slate-800">Upload ZIP File</label>
                </div>
                <p className="text-xs text-slate-500 mb-4">Multiple PDF/DOCX resumes in one ZIP file</p>
                <div className="relative group">
                  <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={(e) => { setZipFile(e.target.files?.[0] || null); setError(null); }}
                    accept=".zip"
                  />
                  <div className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all duration-200 ${
                    zipFile 
                      ? 'border-purple-400 bg-purple-50/50' 
                      : 'border-slate-300 group-hover:border-purple-400 bg-slate-50 group-hover:bg-purple-50/30'
                  }`}>
                    <div className={`p-4 rounded-full mb-4 transition-all ${
                      zipFile ? 'bg-purple-100 text-purple-600 scale-110' : 'bg-slate-200 text-slate-400'
                    }`}>
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    </div>
                    {zipFile ? (
                      <div className="text-center">
                        <span className="text-sm font-semibold text-purple-700 block">{zipFile.name}</span>
                        <span className="text-xs text-slate-500 mt-1">Click to change</span>
                      </div>
                    ) : (
                      <div className="text-center">
                        <span className="text-sm font-medium text-slate-700 block">Choose ZIP file or drag & drop</span>
                        <span className="text-xs text-slate-500 mt-1">Maximum file size: 50MB</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Job Description Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/60 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <label className="text-sm font-bold text-slate-800">Job Description</label>
                </div>
                <p className="text-xs text-slate-500 mb-4">Same JD will be used for all resumes</p>
                <textarea
                  rows={7}
                  className="w-full rounded-xl border-2 border-slate-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm transition-all p-4 placeholder-slate-400 resize-none"
                  placeholder="Paste the job description that will be used to score all resumes..."
                  value={batchJobDescription}
                  onChange={(e) => { setBatchJobDescription(e.target.value); setError(null); }}
                />
                <button
                  onClick={handleBatchAnalyze}
                  disabled={loading || !zipFile || !batchJobDescription.trim()}
                  className={`w-full mt-4 py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 ${
                    loading || !zipFile || !batchJobDescription.trim() 
                      ? 'bg-slate-300 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0'
                  }`}
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      <span>Processing Batch...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                      <span>Analyze All Resumes</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-start gap-3">
                <svg className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <div>
                  <h4 className="text-sm font-semibold text-rose-800">Processing Error</h4>
                  <p className="text-sm text-rose-600 mt-1">{error}</p>
                </div>
              </div>
            )}

            {/* Empty State for Batch */}
            {!batchResults && !loading && (
              <div className="border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center p-20 text-center bg-white/50">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">Ready for Batch Analysis</h3>
                <p className="text-slate-500 max-w-md">Upload a ZIP file containing multiple resumes and provide a job description to score all candidates simultaneously.</p>
              </div>
            )}

            {/* Enhanced Batch Loading State */}
            {loading && (
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-12 border-2 border-purple-200 shadow-xl text-center">
                <div className="relative inline-flex items-center justify-center mb-8">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
                  <div className="relative w-28 h-28 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center shadow-2xl">
                    <div className="w-24 h-24 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-purple-900 mb-3">Processing Batch</h3>
                <p className="text-purple-700 text-sm mb-2">Analyzing multiple resumes against job description...</p>
                <div className="flex items-center justify-center gap-2 text-xs text-purple-600">
                  <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
                  <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                </div>
              </div>
            )}

            {/* Enhanced Batch Results */}
            {batchResults && (
              <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-700">
                {/* Success Banner */}
                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-xl flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">Batch Analysis Complete!</h3>
                    <p className="text-emerald-50 text-sm mt-1">All resumes have been processed successfully</p>
                  </div>
                </div>

                {/* Summary Cards */}
                <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-lg border border-slate-200/60">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">Processing Summary</h2>
                      <p className="text-sm text-slate-600">Overview of batch analysis results</p>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 text-center border-2 border-indigo-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                      </div>
                      <p className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">{batchResults.totalResumes}</p>
                      <p className="text-sm font-semibold text-slate-700">Total Resumes</p>
                    </div>
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 text-center border-2 border-emerald-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <p className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">{batchResults.processedResumes}</p>
                      <p className="text-sm font-semibold text-slate-700">Processed</p>
                    </div>
                    <div className="bg-gradient-to-br from-rose-50 to-red-50 rounded-xl p-6 text-center border-2 border-rose-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                      </div>
                      <p className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-red-600 bg-clip-text text-transparent mb-2">{batchResults.failedResumes}</p>
                      <p className="text-sm font-semibold text-slate-700">Failed</p>
                    </div>
                  </div>

                  {/* Top Match & Average Score */}
                  {batchResults.summary && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 pb-8 border-b border-slate-200">
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                          </div>
                          <h3 className="text-sm font-bold text-slate-800">Top Match</h3>
                        </div>
                        <p className="text-3xl font-bold text-indigo-600 mb-2">{batchResults.summary.topMatch?.score}%</p>
                        <p className="text-sm text-slate-700 font-medium truncate">{batchResults.summary.topMatch?.filename}</p>
                      </div>
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                          </div>
                          <h3 className="text-sm font-bold text-slate-800">Average Score</h3>
                        </div>
                        <p className="text-3xl font-bold text-indigo-600 mb-2">{batchResults.summary.avgScore?.toFixed(1)}%</p>
                        <p className="text-xs text-slate-600">Range: <span className="font-semibold text-slate-700">{batchResults.summary.scoreRange?.min?.toFixed(1)}% - {batchResults.summary.scoreRange?.max?.toFixed(1)}%</span></p>
                      </div>
                    </div>
                  )}

                  {/* Individual Results */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">Individual Results</h3>
                  </div>
                  <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {batchResults.results?.map((result: any, idx: number) => (
                      <div key={idx} className="group bg-white rounded-xl p-5 border-2 border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all flex items-center justify-between">
                        <div className="flex-1 flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            result.status === 'success' 
                              ? 'bg-emerald-100 text-emerald-600' 
                              : 'bg-rose-100 text-rose-600'
                          }`}>
                            {result.status === 'success' ? (
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            ) : (
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">{result.filename}</p>
                            <p className={`text-xs mt-1 ${result.status === 'success' ? 'text-emerald-600 font-medium' : 'text-rose-600'}`}>
                              {result.status === 'success' ? '✓ Processed successfully' : `✗ ${result.status}`}
                            </p>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          <div className={`inline-flex items-center justify-center px-5 py-3 rounded-xl ${
                            result.score >= 70 
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-600' 
                              : result.score >= 50 
                              ? 'bg-gradient-to-r from-amber-500 to-orange-600' 
                              : 'bg-gradient-to-r from-rose-500 to-red-600'
                          } text-white shadow-lg`}>
                            <p className="text-2xl font-bold">{result.score?.toFixed(1)}%</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;
