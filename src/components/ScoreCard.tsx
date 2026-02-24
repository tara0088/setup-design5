'use client';

import { TrendingUp, Award } from 'lucide-react';
import { getScoreColor, getScoreBgColor } from '@/lib/storage';

interface ScoreCardProps {
  score: number;
}

export default function ScoreCard({ score }: ScoreCardProps) {
  const circumference = 2 * Math.PI * 45; // radius = 45
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreLabel = (s: number): string => {
    if (s >= 80) return 'Excellent';
    if (s >= 60) return 'Good';
    if (s >= 40) return 'Fair';
    return 'Needs Work';
  };

  const getScoreMessage = (s: number): string => {
    if (s >= 80) return 'You are well-prepared for this role!';
    if (s >= 60) return 'You have a solid foundation. Focus on weak areas.';
    if (s >= 40) return 'More preparation needed. Follow the study plan.';
    return 'Significant preparation required. Start with basics.';
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-2xl p-6 border border-indigo-100">
      <div className="flex items-center gap-2 mb-4">
        <Award className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg font-semibold text-gray-900">Readiness Score</h3>
      </div>

      <div className="flex items-center gap-6">
        {/* Circular Progress */}
        <div className="relative w-32 h-32 flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="64"
              cy="64"
              r="45"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="10"
            />
            {/* Progress circle */}
            <circle
              cx="64"
              cy="64"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className={`${getScoreColor(score)} transition-all duration-1000 ease-out`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-bold ${getScoreColor(score)}`}>
              {score}
            </span>
            <span className="text-xs text-gray-500">/ 100</span>
          </div>
        </div>

        {/* Score Details */}
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-gray-500" />
            <span className={`font-semibold ${getScoreColor(score)}`}>
              {getScoreLabel(score)}
            </span>
          </div>
          <p className="text-sm text-gray-600">
            {getScoreMessage(score)}
          </p>
          
          {/* Score breakdown */}
          <div className="mt-3 space-y-1">
            <div className="flex items-center gap-2 text-xs">
              <div className={`w-2 h-2 rounded-full ${score >= 35 ? 'bg-green-400' : 'bg-gray-300'}`} />
              <span className="text-gray-600">Base: 35</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className={`w-2 h-2 rounded-full ${score > 35 ? 'bg-blue-400' : 'bg-gray-300'}`} />
              <span className="text-gray-600">Skills detected: +{Math.min((score - 35) > 0 ? score - 35 : 0, 30)}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className={`w-2 h-2 rounded-full ${score > 65 ? 'bg-purple-400' : 'bg-gray-300'}`} />
              <span className="text-gray-600">JD completeness: +{score > 65 ? Math.min(score - 65, 35) : 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
