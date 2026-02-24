'use client';

import { Calendar, BookOpen, Code, Lightbulb, Target, RotateCcw } from 'lucide-react';

interface StudyPlanProps {
  plan: Record<string, string[]>;
}

const dayIcons: Record<string, React.ReactNode> = {
  'Day 1-2: Basics + Core CS': <BookOpen className="w-5 h-5" />,
  'Day 3-4: DSA + Coding Practice': <Code className="w-5 h-5" />,
  'Day 5: Project + Resume Alignment': <Target className="w-5 h-5" />,
  'Day 6: Mock Interview Questions': <Lightbulb className="w-5 h-5" />,
  'Day 7: Revision + Weak Areas': <RotateCcw className="w-5 h-5" />
};

const dayColors: Record<string, string> = {
  'Day 1-2: Basics + Core CS': 'border-blue-400 bg-gradient-to-br from-blue-50 to-indigo-50',
  'Day 3-4: DSA + Coding Practice': 'border-purple-400 bg-gradient-to-br from-purple-50 to-pink-50',
  'Day 5: Project + Resume Alignment': 'border-cyan-400 bg-gradient-to-br from-cyan-50 to-teal-50',
  'Day 6: Mock Interview Questions': 'border-amber-400 bg-gradient-to-br from-amber-50 to-orange-50',
  'Day 7: Revision + Weak Areas': 'border-emerald-400 bg-gradient-to-br from-emerald-50 to-green-50'
};

export default function StudyPlan({ plan }: StudyPlanProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Calendar className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg font-semibold text-gray-900">7-Day Preparation Plan</h3>
      </div>
      
      <div className="space-y-4">
        {Object.entries(plan).map(([day, tasks]) => (
          <div 
            key={day} 
            className={`rounded-xl border-l-4 p-5 shadow-sm ${dayColors[day] || 'border-gray-400 bg-gray-50'}`}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-indigo-600">
                {dayIcons[day] || <Calendar className="w-5 h-5" />}
              </span>
              <h4 className="font-semibold text-gray-800">{day}</h4>
            </div>
            <ul className="space-y-2">
              {tasks.map((task, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-indigo-500 mt-1">•</span>
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
