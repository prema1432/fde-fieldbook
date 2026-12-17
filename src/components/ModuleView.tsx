import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock3,
  FolderKanban,
  Languages,
  Layers,
  ListChecks,
  Pause,
  Sparkles,
  Target,
  Volume2,
} from 'lucide-react';
import type { CourseModule, Progress, Topic, Track } from '../data/types';
import { moduleProgress } from '../data/course';
import { AnimationPanel } from './Animations';
import { LiveExample } from './Examples';
import { Playground } from './Playground';
import { Quiz } from './Quiz';

interface ModuleViewProps {
  module: CourseModule;
  moduleIndex: number;
  activeTopicId: string;
  progress: Progress;
  onSelectTopic: (topicId: string) => void;
  onBack: () => void;
  onOpenModule: (moduleIndex: number, topicId?: string) => void;
  onTopicComplete: (topicId: string) => void;
  onQuizAttempt: (topicId: string, correct: number, total: number) => void;
  onPlaygroundPass: (topicId: string) => void;
}

const TRACK_ORDER: Track[] = ['early', 'senior'];

const TRACK_META: Record<Track, { label: string; short: string; headline: string }> = {
  early: {
    label: 'Before 6 years',
    short: 'Foundation',
    headline: 'Build the base, then connect the pieces',
  },
  senior: {
    label: '6+ years',
    short: 'Leadership',
    headline: 'Lead the engagement from the first call',
  },
};

function topicDepth(topic: Topic, module: CourseModule, track: Track): { title: string; detail: string }[] {
  const checks = topic.playground.tests.length;
  const points = topic.bullets.map((bullet, index) => `Point ${index + 1}: ${bullet}`).join(' ');

  if (track === 'early') {
    return [
      {
        title: 'Start with the core idea',
        detail: `${topic.lens.early} ${topic.summary}`,
      },
      {
        title: 'Understand every point',
        detail: points,
      },
      {
        title: 'Practice step by step',
        detail: `Open "${topic.example.title}" and change one input at a time. Then complete the playground "${topic.playground.title}" until all ${checks} checks pass.`,
      },
      {
        title: 'Prove you can explain it',
        detail: `Watch "${topic.animation.title}" and explain it in your own words. Then answer both MCQs. If an answer is wrong, read the explanation before trying again.`,
      },
      {
        title: 'Use it in the project',
        detail: `${module.project.name}: ${module.project.angle.early}`,
      },
    ];
  }

  return [
    {
      title: 'Set the decision frame',
      detail: `${topic.lens.senior} ${topic.summary}`,
    },
    {
      title: 'Pressure-test each point',
      detail: `Review these points as a design review. ${points} For each point, ask what changes at 10x load, where cost grows, and what risk a client CTO will ask about.`,
    },
    {
      title: 'Test the assumptions',
      detail: `Open "${topic.example.title}" and change the inputs until the failure mode is visible. In the playground "${topic.playground.title}", pass all ${checks} checks and note which edge case matters most in production.`,
    },
    {
      title: 'Check the delivery contract',
      detail: `Explain "${topic.animation.title}" in one minute and answer both MCQs. Write one sentence on how you would verify this with logs, traces or an eval gate.`,
    },
    {
      title: 'Lead the project angle',
      detail: `${module.project.name}: ${module.project.angle.senior}`,
    },
  ];
}

function TrackIcon({ track }: { track: Track }) {
  return track === 'early' ? <Target size={18} /> : <Layers size={18} />;
}

export function ModuleView({
  module,
  moduleIndex,
  activeTopicId,
  progress,
  onSelectTopic,
  onBack,
  onOpenModule,
  onTopicComplete,
  onQuizAttempt,
  onPlaygroundPass,
}: ModuleViewProps) {
  const activeTopicIndex = Math.max(
    0,
    module.topics.findIndex((topic) => topic.id === activeTopicId),
  );
  const topic = module.topics[activeTopicIndex];
  const stats = moduleProgress(module, progress.completed);
  const completionSet = new Set(progress.completed);
  const workspaceRef = useRef<HTMLDivElement>(null);
  const nextModule = moduleIndex < 7 ? moduleIndex + 1 : null;
  const prevModule = moduleIndex > 0 ? moduleIndex - 1 : null;

  function selectTopic(topicId: string) {
    onSelectTopic(topicId);
    window.setTimeout(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }

  return (
    <div className="module-view">
      <button type="button" className="back-link" onClick={onBack}>
        <ArrowLeft size={15} /> All modules
      </button>

      <header className="module-hero">
        <div className="module-hero-main">
          <div className="module-hero-top">
            <span className="module-kicker">
              <span>Module {String(module.number).padStart(2, '0')}</span>
              <span className="dot-sep" />
              <span>{module.weeks}</span>
              <span className="dot-sep" />
              <span>{module.topics.length} topics</span>
            </span>
            {stats.done === stats.total && (
              <span className="done-chip">
                <CheckCircle2 size={14} /> Module complete
              </span>
            )}
          </div>
          <h1>{module.title}</h1>
          <p>{module.description}</p>
          <div className="module-hero-meta">
            <span>
              <FolderKanban size={15} /> Project: <strong>{module.projectName}</strong>
            </span>
            <span>
              <Clock3 size={15} /> {module.topics.length} lessons · {module.topics.reduce((sum, item) => sum + item.minutes, 0)} min core
            </span>
          </div>
        </div>
        <div className="module-hero-number" aria-hidden="true">
          {String(module.number).padStart(2, '0')}
        </div>
      </header>

      <section className="track-banner-grid" aria-label="Module guidance for both tracks">
        <div className="track-banner-heading">
          <span className="eyebrow">
            <Sparkles size={13} /> Both tracks are open
          </span>
          <h2>Section-wise depth for Before 6 years and 6+ years.</h2>
        </div>
        {TRACK_ORDER.map((track) => (
          <article key={track} className={`track-banner track-${track}`}>
            <div className="track-banner-top">
              <span className="lens-icon">
                <TrackIcon track={track} />
              </span>
              <div>
                <span className="eyebrow">
                  {TRACK_META[track].short} · {track === 'early' ? 'Section 1' : 'Section 2'}
                </span>
                <strong>{TRACK_META[track].label}</strong>
              </div>
              <span className="lens-track-pill">{TRACK_META[track].headline}</span>
            </div>
            <p>{module.lens[track]}</p>
          </article>
        ))}
      </section>

      <StoryPanel module={module} />

      <div className="workspace-anchor" ref={workspaceRef} id="workspace" />

      <section className="workspace">
        <div className="workspace-head">
          <div>
            <span className="eyebrow">
              <Sparkles size={13} /> Lesson workspace
            </span>
            <h2>Learn it, try it, prove it.</h2>
          </div>
          <span className="workspace-progress">
            {stats.done} / {stats.total} topics complete
          </span>
        </div>

        <div className="topic-tabs" role="tablist" aria-label="Topics in this module">
          {module.topics.map((item, index) => {
            const done = completionSet.has(item.id);
            const active = item.id === topic.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`topic-tab ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                onClick={() => selectTopic(item.id)}
              >
                <span className="topic-tab-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="topic-tab-text">
                  <strong>{item.title}</strong>
                  <small>{item.minutes} min</small>
                </span>
                {done ? <CheckCircle2 size={17} className="topic-tab-status done" /> : <Circle size={15} className="topic-tab-status" />}
              </button>
            );
          })}
        </div>

        <article className="lesson" key={topic.id}>
          <div className="lesson-head">
            <div>
              <span className="eyebrow">
                Topic {String(activeTopicIndex + 1).padStart(2, '0')} · {topic.minutes} min
              </span>
              <h2>{topic.title}</h2>
              <p>{topic.summary}</p>
            </div>
            {completionSet.has(topic.id) && (
              <span className="done-chip">
                <CheckCircle2 size={14} /> Completed
              </span>
            )}
          </div>

          <div className="lesson-explain-grid">
            <div className="explain-card">
              <span className="eyebrow">
                <BookOpen size={13} /> The mental model
              </span>
              <h3>What you need to understand</h3>
              <ul className="explain-list">
                {topic.bullets.map((bullet, index) => (
                  <li key={bullet}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <p>{bullet}</p>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="lesson-side">
              <div className="terms-card">
                <span className="eyebrow">Words to keep</span>
                <dl>
                  {topic.terms.map((term) => (
                    <div key={term.term}>
                      <dt>{term.term}</dt>
                      <dd>{term.def}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>

          <TrackDepthSections module={module} topic={topic} />

          <AnimationPanel spec={topic.animation} />
          <LiveExample spec={topic.example} />
          <Playground
            spec={topic.playground}
            passed={progress.playgrounds.includes(topic.id)}
            onPass={() => onPlaygroundPass(topic.id)}
          />
          <Quiz
            topic={topic}
            passed={completionSet.has(topic.id)}
            onPass={() => onTopicComplete(topic.id)}
            onAttempt={(correct, total) => onQuizAttempt(topic.id, correct, total)}
          />

          <div className="lesson-nav">
            {activeTopicIndex > 0 ? (
              <button type="button" className="lesson-nav-btn prev" onClick={() => selectTopic(module.topics[activeTopicIndex - 1].id)}>
                <ChevronLeft size={18} />
                <span>
                  <small>Previous topic</small>
                  <strong>{module.topics[activeTopicIndex - 1].title}</strong>
                </span>
              </button>
            ) : (
              <span />
            )}
            {activeTopicIndex < module.topics.length - 1 ? (
              <button type="button" className="lesson-nav-btn next" onClick={() => selectTopic(module.topics[activeTopicIndex + 1].id)}>
                <span>
                  <small>Next topic</small>
                  <strong>{module.topics[activeTopicIndex + 1].title}</strong>
                </span>
                <ChevronRight size={18} />
              </button>
            ) : (
              <button
                type="button"
                className="lesson-nav-btn next"
                onClick={() => document.getElementById('project')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              >
                <span>
                  <small>Almost there</small>
                  <strong>See the module project</strong>
                </span>
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        </article>
      </section>

      <ProjectPanel module={module} complete={stats.done === stats.total} />

      <div className="module-pager">
        {prevModule !== null ? (
          <button type="button" className="pager-btn prev" onClick={() => onOpenModule(prevModule)}>
            <ArrowLeft size={16} />
            <span>
              <small>Previous module</small>
              <strong>{String(prevModule + 1).padStart(2, '0')} · {moduleShort(prevModule)}</strong>
            </span>
          </button>
        ) : (
          <span />
        )}
        {nextModule !== null ? (
          <button type="button" className="pager-btn next" onClick={() => onOpenModule(nextModule)}>
            <span>
              <small>Next module</small>
              <strong>{String(nextModule + 1).padStart(2, '0')} · {moduleShort(nextModule)}</strong>
            </span>
            <ArrowRight size={16} />
          </button>
        ) : (
          <button type="button" className="pager-btn next" onClick={onBack}>
            <span>
              <small>Finish the fieldbook</small>
              <strong>Back to overview</strong>
            </span>
            <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

function TrackDepthSections({ module, topic }: { module: CourseModule; topic: Topic }) {
  return (
    <section className="depth-section" aria-label="Section-wise depth for both tracks">
      <div className="depth-head">
        <div>
          <span className="eyebrow">
            <BookOpen size={13} /> Detail depth for each track
          </span>
          <h3>Read both sections, then practice.</h3>
        </div>
        <p>Every topic has a Before 6 years section and a 6+ years section. Both stay open.</p>
      </div>
      <div className="depth-grid">
        {TRACK_ORDER.map((track) => (
          <article key={track} className={`depth-card depth-${track}`}>
            <div className="depth-card-head">
              <span className="depth-number">{track === 'early' ? '01' : '02'}</span>
              <div>
                <span className="eyebrow">{TRACK_META[track].short}</span>
                <h4>{TRACK_META[track].label}</h4>
              </div>
            </div>
            <p className="depth-lens">{topic.lens[track]}</p>
            <ol className="depth-list">
              {topicDepth(topic, module, track).map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}

const MODULE_SHORTS = [
  'LLM Engineering',
  'Backend & APIs',
  'RAG Systems',
  'Advanced Retrieval',
  'Agentic Systems',
  'Cloud & DevOps',
  'FDE & Consulting',
  'Interview Electives',
];

function moduleShort(index: number): string {
  return MODULE_SHORTS[index] ?? 'Module';
}

function StoryPanel({ module }: { module: CourseModule }) {
  const [open, setOpen] = useState(true);
  const [showGloss, setShowGloss] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const story = module.story;

  useEffect(() => {
    setOpen(true);
    setShowGloss(false);
    setSpeaking(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [module.id]);

  function readAloud() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(` module ${module.number}. ${story.title}. ${story.paragraphs.join(' ')} ${story.example}`);
    utterance.lang = 'te-IN';
    utterance.rate = 0.92;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  return (
    <section className={`story-card ${open ? 'open' : ''}`}>
      <div className="story-top">
        <div className="story-title-wrap">
          <span className="story-icon">
            <Languages size={20} />
          </span>
          <div>
            <span className="eyebrow">తెలుగు కథ · Module story</span>
            <h2>{story.title}</h2>
            <p>
              {story.titleEn} · {story.minutes} min read
            </p>
          </div>
        </div>
        <div className="story-actions">
          {open && (
            <button type="button" className="text-btn light" onClick={readAloud}>
              {speaking ? <Pause size={14} /> : <Volume2 size={14} />} {speaking ? 'Stop' : 'Read aloud'}
            </button>
          )}
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
            {open ? 'Hide story' : 'Read the story'} <ChevronRight size={15} className={open ? 'rot-down' : ''} />
          </button>
        </div>
      </div>
      {open && (
        <div className="story-body">
          <div className="story-text">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph} lang="te">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="story-aside">
            <div className="story-example">
              <span>నిజ జీవిత ఉదాహరణ · Real-world example</span>
              <p lang="te">{story.example}</p>
            </div>
            <button type="button" className="btn btn-ghost btn-sm story-gloss-btn" onClick={() => setShowGloss((value) => !value)} aria-expanded={showGloss}>
              {showGloss ? 'Hide English gist' : 'English gist'} <ChevronRight size={14} className={showGloss ? 'rot-down' : ''} />
            </button>
            {showGloss && <p className="story-gloss">{story.gloss}</p>}
          </div>
        </div>
      )}
    </section>
  );
}

function ProjectPanel({ module, complete }: { module: CourseModule; complete: boolean }) {
  const project = module.project;
  return (
    <section className="project-card" id="project">
      <div className="project-main">
        <div className="card-head-row">
          <span className="eyebrow">
            <FolderKanban size={13} /> Module project
          </span>
          {complete ? (
            <span className="done-chip">
              <CheckCircle2 size={14} /> All topics complete
            </span>
          ) : (
            <span className="project-open-chip">Build after the lessons</span>
          )}
        </div>
        <h2>{project.name}</h2>
        <p>{project.brief}</p>
        <div className="project-lens-grid">
          {TRACK_ORDER.map((track) => (
            <div key={track} className={`lens-callout project-lens project-lens-${track}`}>
              <span className="eyebrow">
                <TrackIcon track={track} /> {TRACK_META[track].label}
              </span>
              <p>{project.angle[track]}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="project-lists">
        <div>
          <h3>
            <ListChecks size={16} /> Deliverables
          </h3>
          <ul>
            {project.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>
            <CheckCircle2 size={16} /> Done when
          </h3>
          <ul className="done-list">
            {project.doneWhen.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
