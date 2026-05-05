import type { MatchedSkill } from '../types/analysis';

const categoryClass: Record<MatchedSkill['category'], string> = {
  frontend: 'border-sky-200 bg-sky-50 text-sky-800',
  engineering: 'border-teal-200 bg-teal-50 text-teal-800',
  ai: 'border-violet-200 bg-violet-50 text-violet-800',
  backend: 'border-amber-200 bg-amber-50 text-amber-800',
  product: 'border-rose-200 bg-rose-50 text-rose-800',
};

export function SkillPill({ skill }: { skill: MatchedSkill }) {
  return (
    <span className={`rounded-md border px-2.5 py-1 text-xs font-bold ${categoryClass[skill.category]}`}>
      {skill.label}
    </span>
  );
}
