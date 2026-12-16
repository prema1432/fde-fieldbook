export type Track = 'early' | 'senior';
export type Goal = 'ship' | 'lead' | 'agents' | 'interview';

export interface Profile {
  name: string;
  track: Track;
  goal: Goal;
  minutes: number;
}

export interface Progress {
  completed: string[];
  playgrounds: string[];
  quiz: Record<string, { correct: number; total: number }>;
  lastTopic?: string;
}

export interface AnimationStep {
  label: string;
  detail: string;
}

export interface AnimationSpec {
  kind: 'flow' | 'loop' | 'attention' | 'bars';
  title: string;
  caption: string;
  steps: AnimationStep[];
  center?: string;
  tokens?: string[];
  candidates?: { label: string; value: number }[];
  items?: { label: string; value: number; note?: string }[];
}

export interface ExampleSpec {
  kind: string;
  title: string;
  caption: string;
  [key: string]: any;
}

export interface PlaygroundTest {
  args: any[];
  expected?: any;
  throws?: string;
  label: string;
}

export interface PlaygroundSpec {
  title: string;
  brief: string;
  entry: string;
  starter: string;
  solution: string;
  tests: PlaygroundTest[];
  hint: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Topic {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  bullets: string[];
  terms: { term: string; def: string }[];
  lens: Record<Track, string>;
  animation: AnimationSpec;
  example: ExampleSpec;
  playground: PlaygroundSpec;
  quiz: QuizQuestion[];
}

export interface Story {
  title: string;
  titleEn: string;
  minutes: number;
  paragraphs: string[];
  example: string;
  gloss: string;
}

export interface ProjectSpec {
  name: string;
  brief: string;
  deliverables: string[];
  doneWhen: string[];
  angle: Record<Track, string>;
}

export interface CourseModule {
  id: string;
  number: number;
  title: string;
  short: string;
  weeks: string;
  description: string;
  projectName: string;
  lens: Record<Track, string>;
  story: Story;
  project: ProjectSpec;
  topics: Topic[];
}
