'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Briefcase, 
  Building2, 
  FileText, 
  Sparkles, 
  History,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { 
  extractSkills, 
  generateQuestions, 
  generatePlan, 
  generateChecklist,
  calculateReadinessScore 
} from '@/lib/skills';
import { saveToHistory } from '@/lib/storage';

export default function Home() {
  const router = useRouter();
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [jdText, setJdText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!jdText.trim()) return;

    setIsAnalyzing(true);

    // Simulate a brief delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));

    // Extract skills and generate outputs
    const extractedSkills = extractSkills(jdText);
    const questions = generateQuestions(extractedSkills.allSkills);
    const plan = generatePlan(extractedSkills.allSkills, extractedSkills.categoriesDetected);
    const checklist = generateChecklist(extractedSkills.allSkills, extractedSkills.categoriesDetected);
    const readinessScore = calculateReadinessScore(
      extractedSkills,
      company,
      role,
      jdText.length
    );

    // Save to history
    const savedEntry = saveToHistory({
      company: company || 'Unknown Company',
      role: role || 'Unknown Role',
      jdText,
      extractedSkills,
      plan,
      checklist,
      questions,
      readinessScore
    });

    // Navigate to results with the saved entry ID
    router.push(`/results?id=${savedEntry.id}`);
  };

  const isFormValid = jdText.trim().length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Placement Readiness
            </h1>
          </div>
          <button
            onClick={() => router.push('/history')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
          >
            <History className="w-4 h-4" />
            <span className="hidden sm:inline">History</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Ace Your Next Interview
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Paste a job description and get a personalized preparation plan, skill analysis, 
            and readiness score — all powered by intelligent keyword extraction.
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-6 sm:p-8 space-y-6">
            {/* Company & Role Row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Building2 className="w-4 h-4 text-indigo-500" />
                  Company Name
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g., Google, Microsoft, StartupXYZ"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Briefcase className="w-4 h-4 text-indigo-500" />
                  Role / Position
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g., Software Engineer, Full Stack Developer"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                />
              </div>
            </div>

            {/* JD Text Area */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <FileText className="w-4 h-4 text-indigo-500" />
                Job Description
                <span className="text-red-500">*</span>
              </label>
              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste the full job description here. Include requirements, responsibilities, and preferred skills for better analysis..."
                rows={10}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>{jdText.length} characters</span>
                <span>Minimum recommended: 800 characters for best results</span>
              </div>
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={!isFormValid || isAnalyzing}
              className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all ${
                isFormValid && !isAnalyzing
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:scale-[1.02]'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Analyze & Generate Plan
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>

          {/* Features Preview */}
          <div className="bg-gray-50 px-6 sm:px-8 py-6 border-t border-gray-100">
            <div className="grid sm:grid-cols-3 gap-4 text-center">
              <div className="p-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Skill Extraction</h3>
                <p className="text-sm text-gray-600">Auto-detect skills from 6 categories</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Prep Checklist</h3>
                <p className="text-sm text-gray-600">Round-wise preparation guide</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Readiness Score</h3>
                <p className="text-sm text-gray-600">Know where you stand</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sample JD Section */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 mb-4">Try with a sample job description:</p>
          <button
            onClick={() => {
              setCompany('TechCorp');
              setRole('Full Stack Developer');
              setJdText(`We are looking for a Full Stack Developer with strong skills in React, Node.js, and SQL. 

Requirements:
- 2+ years of experience with JavaScript/TypeScript
- Strong understanding of React, Next.js, and modern frontend development
- Experience with Node.js, Express, and REST API design
- Proficiency in SQL and database design (PostgreSQL preferred)
- Knowledge of AWS services (EC2, S3, Lambda)
- Experience with Docker and CI/CD pipelines
- Understanding of DSA and problem-solving skills
- Familiarity with Git and version control

Responsibilities:
- Develop and maintain web applications
- Collaborate with cross-functional teams
- Write clean, maintainable code
- Participate in code reviews

Nice to have:
- Experience with GraphQL
- Knowledge of Python
- Testing experience with Jest/Cypress`);
            }}
            className="text-indigo-600 hover:text-indigo-700 text-sm font-medium underline underline-offset-2"
          >
            Load Sample JD
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-500">
          <p>Works offline • No external APIs • Your data stays in your browser</p>
        </div>
      </footer>
    </div>
  );
}
