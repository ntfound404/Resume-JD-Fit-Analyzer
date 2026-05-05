export type SkillCategory = 'frontend' | 'engineering' | 'ai' | 'backend' | 'product';

export interface SkillKeyword {
  label: string;
  aliases: string[];
  category: SkillCategory;
  weight: number;
}

export interface MatchedSkill {
  label: string;
  category: SkillCategory;
  weight: number;
}

export interface AnalysisResult {
  score: number;
  level: string;
  summary: string;
  matchedSkills: MatchedSkill[];
  missingSkills: MatchedSkill[];
  resumeSuggestions: string[];
  projectRewriteSuggestions: string[];
  interviewQuestions: string[];
  jdSkills: MatchedSkill[];
}
