'use client';

import { ExtractedSkills } from '@/lib/skills';

interface SkillTagsProps {
  extractedSkills: ExtractedSkills;
}

const categoryColors: Record<string, string> = {
  'Core CS': 'bg-blue-100 text-blue-800 border-blue-200',
  'Languages': 'bg-purple-100 text-purple-800 border-purple-200',
  'Web': 'bg-cyan-100 text-cyan-800 border-cyan-200',
  'Data': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Cloud/DevOps': 'bg-orange-100 text-orange-800 border-orange-200',
  'Testing': 'bg-pink-100 text-pink-800 border-pink-200',
  'General Fresher Stack': 'bg-gray-100 text-gray-800 border-gray-200'
};

export default function SkillTags({ extractedSkills }: SkillTagsProps) {
  const { categories } = extractedSkills;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Key Skills Extracted</h3>
      
      {Object.entries(categories).map(([category, skills]) => (
        <div key={category} className="space-y-2">
          <h4 className="text-sm font-medium text-gray-600">{category}</h4>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className={`px-3 py-1 rounded-full text-sm font-medium border ${
                  categoryColors[category] || 'bg-gray-100 text-gray-800 border-gray-200'
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
