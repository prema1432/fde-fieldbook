import type { CourseModule, Goal, Profile, Topic, Track } from './types';
import { module1 } from './module1';
import { terminologyTopic } from './terminologyTopic';
import { module2 } from './module2';
import { module3 } from './module3';
import { module4 } from './module4';
import { module5 } from './module5';
import { module6 } from './module6';
import { module7 } from './module7';
import { module8 } from './module8';

export const modules: CourseModule[] = [
  { ...module1, topics: [terminologyTopic, ...module1.topics] },
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
];

export const totalTopics = modules.reduce((sum, module) => sum + module.topics.length, 0);

export const TRACKS: { id: Track; label: string; short: string; headline: string; detail: string }[] = [
  {
    id: 'early',
    label: 'Before 6 years',
    short: 'Foundation',
    headline: 'Build the base, then connect the pieces',
    detail: 'Start with LLMs and backend craft. Add RAG, agents and client skills as your confidence grows.',
  },
  {
    id: 'senior',
    label: '6+ years',
    short: 'Leadership',
    headline: 'Lead the engagement from the first call',
    detail: 'Start with consulting and enterprise architecture. Fill technical gaps where the client problem demands them.',
  },
];

export const GOALS: { id: Goal; label: string; short: string; icon: string }[] = [
  { id: 'ship', label: 'Ship reliable AI features', short: 'Ship AI', icon: 'rocket' },
  { id: 'lead', label: 'Lead client engagements', short: 'Lead clients', icon: 'handshake' },
  { id: 'agents', label: 'Build useful AI agents', short: 'Build agents', icon: 'bot' },
  { id: 'interview', label: 'Crack FDE interviews', short: 'Interviews', icon: 'target' },
];

export function trackLabel(track: Track): string {
  return track === 'early' ? 'Before 6 years' : '6+ years';
}

export function goalLabel(goal: Goal): string {
  return GOALS.find((item) => item.id === goal)?.label ?? 'Ship reliable AI features';
}

export function goalShort(goal: Goal): string {
  return GOALS.find((item) => item.id === goal)?.short ?? 'Ship AI';
}

const PATH_BY_PROFILE: Record<string, number[]> = {
  'early-ship': [1, 2, 3, 4, 5, 6, 7, 8],
  'early-lead': [1, 2, 7, 3, 4, 5, 6, 8],
  'early-agents': [1, 2, 5, 3, 4, 6, 7, 8],
  'early-interview': [1, 2, 3, 4, 8, 5, 6, 7],
  'senior-ship': [7, 3, 1, 2, 4, 5, 6, 8],
  'senior-lead': [7, 3, 6, 4, 5, 1, 2, 8],
  'senior-agents': [7, 5, 3, 4, 6, 1, 2, 8],
  'senior-interview': [7, 8, 3, 4, 5, 6, 1, 2],
};

export function getPath(profile: Profile): CourseModule[] {
  const order = PATH_BY_PROFILE[`${profile.track}-${profile.goal}`] ?? PATH_BY_PROFILE['early-ship'];
  return order.map((number) => modules[number - 1]);
}

export interface Recommendation {
  module: CourseModule;
  moduleIndex: number;
  topicIndex: number;
  topicId: string;
  topic: Topic;
}

export function getRecommendation(profile: Profile, completed: string[]): Recommendation | null {
  for (const module of getPath(profile)) {
    const moduleIndex = modules.findIndex((item) => item.id === module.id);
    const topicIndex = module.topics.findIndex((topic) => !completed.includes(topic.id));
    if (topicIndex !== -1) {
      const topic = module.topics[topicIndex];
      return { module, moduleIndex, topicIndex, topicId: topic.id, topic };
    }
  }
  return null;
}

export function findTopic(topicId: string): { module: CourseModule; moduleIndex: number; topicIndex: number } | null {
  for (let moduleIndex = 0; moduleIndex < modules.length; moduleIndex++) {
    const module = modules[moduleIndex];
    const topicIndex = module.topics.findIndex((topic) => topic.id === topicId);
    if (topicIndex !== -1) return { module, moduleIndex, topicIndex };
  }
  return null;
}

export function moduleProgress(module: CourseModule, completed: string[]): { done: number; total: number; percent: number } {
  const done = module.topics.filter((topic) => completed.includes(topic.id)).length;
  const total = module.topics.length;
  return { done, total, percent: Math.round((done / total) * 100) };
}

export function initials(name: string): string {
  const clean = name.trim();
  if (!clean) return 'F';
  const parts = clean.split(/\s+/);
  return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase();
}
