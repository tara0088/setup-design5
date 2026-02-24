'use client';

import { CheckCircle, Circle } from 'lucide-react';
import { useState } from 'react';

interface ChecklistProps {
  checklist: Record<string, string[]>;
}

const roundColors: Record<string, string> = {
  'Round 1: Aptitude / Basics': 'border-blue-500 bg-blue-50/50',
  'Round 2: DSA + Core CS': 'border-purple-500 bg-purple-50/50',
  'Round 3: Tech Interview (projects + stack)': 'border-cyan-500 bg-cyan-50/50',
  'Round 4: Managerial / HR': 'border-emerald-500 bg-emerald-50/50'
};

export default function Checklist({ checklist }: ChecklistProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleItem = (round: string, item: string) => {
    const key = `${round}-${item}`;
    const newChecked = new Set(checkedItems);
    if (newChecked.has(key)) {
      newChecked.delete(key);
    } else {
      newChecked.add(key);
    }
    setCheckedItems(newChecked);
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Round-wise Preparation Checklist</h3>
      
      {Object.entries(checklist).map(([round, items]) => (
        <div 
          key={round} 
          className={`rounded-xl border-2 p-5 ${roundColors[round] || 'border-gray-300 bg-gray-50'}`}
        >
          <h4 className="font-semibold text-gray-800 mb-3">{round}</h4>
          <ul className="space-y-2">
            {items.map((item, index) => {
              const key = `${round}-${item}`;
              const isChecked = checkedItems.has(key);
              
              return (
                <li 
                  key={index}
                  onClick={() => toggleItem(round, item)}
                  className={`flex items-start gap-3 cursor-pointer group p-2 rounded-lg transition-all ${
                    isChecked ? 'opacity-60' : 'hover:bg-white/50'
                  }`}
                >
                  <span className="mt-0.5 flex-shrink-0">
                    {isChecked ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                    )}
                  </span>
                  <span className={`text-sm ${isChecked ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                    {item}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
