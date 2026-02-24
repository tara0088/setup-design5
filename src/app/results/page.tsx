'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Building2, 
  Briefcase, 
  Sparkles,
  Loader2,
  FileText
} from 'lucide-react';
import { HistoryEntry, getHistoryEntry, formatDate } from '@/lib/storage';
import SkillTags from '@/components/SkillTags';
import Checklist from '@/components/Checklist';
import StudyPlan from '@/components/StudyPlan';
import Questions from '@/components/Questions';
import ScoreCard from '@/components/ScoreCard';

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  
  const [entry, setEntry] = useState<HistoryEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'checklist' | 'plan' | 'questions'>('overview');

  useEffect(() => {
    if (id) {
      const data = getHistoryEntry(id);
      if (data) {
        setEntry(data);
      }
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 flex items-center justify-center">
        <div className="flex items-center gap-3 text-indigo-600">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span className="font-medium">Loading results...</span>
        </div>
      </div>
    );
  }

  if (!entry) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Analysis Not Found</h1>
          <p className="text-gray-600 mb-4">The requested analysis could not be found.</p>
          <button
            onClick={() => router.push('/')}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Sparkles },
    { id: 'checklist', label: 'Checklist', icon: FileText },
    { id: 'plan', label: '7-Day Plan', icon: FileText },
    { id: 'questions', label: 'Questions', icon: FileText },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/')}
              className="p-2 rounded-lg text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Analysis Results
              </h1>
            </div>
          </div>
          <button
            onClick={() => router.push('/history')}
            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors"
          >
            View History
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Job Info Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <Building2 className="w-4 h-4" />
                <span className="font-medium">{entry.company}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Briefcase className="w-4 h-4" />
                <span>{entry.role}</span>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Analyzed on {formatDate(entry.createdAt)}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'overview' && (
            <>
              {/* Score Card */}
              <ScoreCard score={entry.readinessScore} />

              {/* Skills */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <SkillTags extractedSkills={entry.extractedSkills} />
              </div>

              {/* Quick Preview of Other Sections */}
              <div className="grid md:grid-cols-2 gap-6">
                <div 
                  onClick={() => setActiveTab('plan')}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 cursor-pointer hover:shadow-xl transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">7-Day Plan</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    A personalized study schedule based on detected skills.
                  </p>
                  <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium">
                    <span>View Plan</span>
                    <ArrowLeft className="w-4 h-4 rotate-180" />
                  </div>
                </div>
                <div 
                  onClick={() => setActiveTab('questions')}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 cursor-pointer hover:shadow-xl transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">Interview Questions</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    10 likely questions based on your target role.
                  </p>
                  <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium">
                    <span>View Questions</span>
                    <ArrowLeft className="w-4 h-4 rotate-180" />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'checklist' && (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <Checklist checklist={entry.checklist} />
            </div>
          )}

          {activeTab === 'plan' && (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <StudyPlan plan={entry.plan} />
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <Questions questions={entry.questions} />
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Analyze Another JD
          </button>
          <button
            onClick={() => router.push('/history')}
            className="px-6 py-3 bg-white text-gray-700 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            View All History
          </button>
        </div>
      </main>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 flex items-center justify-center">
        <div className="flex items-center gap-3 text-indigo-600">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span className="font-medium">Loading...</span>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
