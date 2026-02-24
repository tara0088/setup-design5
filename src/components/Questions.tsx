'use client';

import { HelpCircle, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface QuestionsProps {
  questions: string[];
}

export default function Questions({ questions }: QuestionsProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <HelpCircle className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg font-semibold text-gray-900">Likely Interview Questions</h3>
      </div>
      
      <div className="space-y-3">
        {questions.map((question, index) => (
          <div 
            key={index}
            className="group flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all"
          >
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-semibold">
              {index + 1}
            </span>
            <p className="flex-1 text-gray-700 text-sm leading-relaxed">
              {question}
            </p>
            <button
              onClick={() => copyToClipboard(question, index)}
              className="flex-shrink-0 p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all opacity-0 group-hover:opacity-100"
              title="Copy question"
            >
              {copiedIndex === index ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
