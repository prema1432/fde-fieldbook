import type { CSSProperties } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Bot,
  BrainCircuit,
  CheckCircle2,
  CircleHelp,
  Clock3,
  CloudCog,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Handshake,
  PlayCircle,
  Server,
  Sparkles,
  Target,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CourseModule, Profile, Progress } from '../data/types';
import {
  getPath,
  goalLabel,
  moduleProgress,
  modules,
  totalTopics,
  TRACKS,
  type Recommendation,
} from '../data/course';

const MODULE_ICONS: Record<string, LucideIcon> = {
  'llm-engineering': BrainCircuit,
  'backend-api': Server,
  'rag-systems': Database,
  'advanced-retrieval-models': Cpu,
  'agentic-systems': Bot,
  'cloud-devops': CloudCog,
  'forward-deployed-consulting': Handshake,
  'interview-electives': GraduationCap,
};

const MODULE_TINTS = ['#3ee6a4', '#7aa7ff', '#ffb86b', '#c89bff', '#ff8aa5', '#5fd9e6', '#f5d76e', '#a4e86b'];

interface DashboardProps {
  profile: Profile;
  progress: Progress;
  recommendation: Recommendation | null;
  onStartTopic: (rec: Recommendation) => void;
  onOpenModule: (moduleIndex: number, topicId?: string) => void;
}

export function Dashboard({
  profile,
  progress,
  recommendation,
  onStartTopic,
  onOpenModule,
}: DashboardProps) {
  const earlyPath = getPath({ ...profile, track: 'early' });
  const seniorPath = getPath({ ...profile, track: 'senior' });
  const completedCount = progress.completed.length;
  const percent = Math.round((completedCount / totalTopics) * 100);
  const quizEntries = Object.values(progress.quiz);
  const quizTotal = quizEntries.reduce((sum, entry) => sum + entry.total, 0);
  const quizCorrect = quizEntries.reduce((sum, entry) => sum + entry.correct, 0);
  const accuracy = quizTotal ? Math.round((quizCorrect / quizTotal) * 100) : null;
  const playgroundCount = progress.playgrounds.length;
  const ringRadius = 62;
  const ringCircumference = 2 * Math.PI * ringRadius;

  return (
    <div className="dashboard">
      <section className="hero">
        <div className="hero-copy">
          <span className="hero-pill">
            <Sparkles size={14} /> Forward Deployed Engineer · Fieldbook
          </span>
          <h1>
            From AI demo
            <br />
            to <span className="grad-text">deployed.</span>
          </h1>
          <p className="hero-lede">
            Hi {profile.name}. No profile form and no setup questions. Every module is open with two detailed
            sections: <strong>Before 6 years</strong> to build the base, and <strong>6+ years</strong> to lead the
            engagement. Read both, then practice with the live example, playground and quiz.
          </p>
          <div className="hero-actions">
            {recommendation ? (
              <button type="button" className="btn btn-primary btn-lg" onClick={() => onStartTopic(recommendation)}>
                <PlayCircle size={19} />
                <span>
                  Continue learning
                  <small>
                    M{recommendation.module.number} · {recommendation.topic.title}
                  </small>
                </span>
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => onOpenModule(0, modules[0].topics[0].id)}
              >
                <CheckCircle2 size={19} /> You finished the path — revisit modules
              </button>
            )}
            <button
              type="button"
              className="btn btn-ghost btn-lg"
              onClick={() => document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            >
              Explore all modules <ArrowRight size={16} />
            </button>
          </div>

          <div className="track-switch">
            <div className="track-switch-head">
              <span>Both tracks included</span>
              <span className="track-open-note">No form · everything is open</span>
            </div>
            <div className="track-switch-grid">
              {TRACKS.map((track) => (
                <div key={track.id} className={`track-card track-card-static ${track.id}`}>
                  <span className="track-radio static-dot" aria-hidden="true" />
                  <span>
                    <strong>{track.label}</strong>
                    <small>{track.headline}</small>
                    <small className="track-detail">{track.detail}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="readiness-card">
          <div className="readiness-glow" aria-hidden="true" />
          <div className="readiness-head">
            <span className="eyebrow">
              <Target size={13} /> Readiness
            </span>
            <span className="readiness-tag">Both tracks</span>
          </div>
          <div className="ring-wrap">
            <svg className="ring-svg" viewBox="0 0 160 160" role="img" aria-label={`${percent}% of topics complete`}>
              <defs>
                <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3ee6a4" />
                  <stop offset="100%" stopColor="#7aa7ff" />
                </linearGradient>
              </defs>
              <circle cx="80" cy="80" r={ringRadius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="10" />
              <circle
                cx="80"
                cy="80"
                r={ringRadius}
                fill="none"
                stroke="url(#ringGradient)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringCircumference * (1 - percent / 100)}
                transform="rotate(-90 80 80)"
                className="ring-progress"
              />
            </svg>
            <div className="ring-center">
              <strong>{percent}%</strong>
              <span>of topics done</span>
            </div>
          </div>
          <div className="readiness-stats">
            <div>
              <span>Topics complete</span>
              <strong>
                {completedCount}
                <small> / {totalTopics}</small>
              </strong>
            </div>
            <div>
              <span>Playgrounds passed</span>
              <strong>
                {playgroundCount}
                <small> / {totalTopics}</small>
              </strong>
            </div>
            <div>
              <span>Quiz accuracy</span>
              <strong>{accuracy === null ? '—' : accuracy + '%'}</strong>
            </div>
          </div>
          <div className="readiness-foot">
            <GoalGlyph goal={profile.goal} />
            <span>
              Goal: <strong>{goalLabel(profile.goal)}</strong>
            </span>
          </div>
        </aside>
      </section>

      <section className="home-grid">
        <article className="sprint-card">
          <div className="card-head-row">
            <span className="eyebrow">
              <Clock3 size={13} /> Today’s sprint
            </span>
            <span className="sprint-time">{profile.minutes} min focus</span>
          </div>
          {recommendation ? (
            <>
              <div className="sprint-module-chip" onClick={() => onOpenModule(recommendation.moduleIndex, recommendation.topicId)}>
                Module {String(recommendation.module.number).padStart(2, '0')} · {recommendation.module.short}
                <ArrowRight size={13} />
              </div>
              <h2>{recommendation.topic.title}</h2>
              <p className="sprint-summary">{recommendation.topic.summary}</p>
              <div className="sprint-steps">
                <div className="sprint-step">
                  <span className="sprint-step-icon watch">
                    <PlayCircle size={17} />
                  </span>
                  <div>
                    <strong>Watch</strong>
                    <span>One animated walkthrough</span>
                  </div>
                </div>
                <div className="sprint-step">
                  <span className="sprint-step-icon build">
                    <Code2 size={17} />
                  </span>
                  <div>
                    <strong>Build</strong>
                    <span>One live example + playground</span>
                  </div>
                </div>
                <div className="sprint-step">
                  <span className="sprint-step-icon prove">
                    <CircleHelp size={17} />
                  </span>
                  <div>
                    <strong>Prove</strong>
                    <span>Two MCQs with explanations</span>
                  </div>
                </div>
              </div>
              <button type="button" className="btn btn-primary" onClick={() => onStartTopic(recommendation)}>
                Start this lesson <ArrowRight size={16} />
              </button>
            </>
          ) : (
            <>
              <h2>Every topic is complete. Nice work.</h2>
              <p className="sprint-summary">
                Your path is done. Revisit a playground, retake a quiz, or open a module to refresh the story and project brief.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => onOpenModule(0, modules[0].topics[0].id)}>
                Open Module 01 <ArrowRight size={16} />
              </button>
            </>
          )}
        </article>

        <article className="route-card">
          <div className="card-head-row">
            <span className="eyebrow">
              <BookOpenText size={13} /> Section-wise routes
            </span>
            <span className="route-open-note">Both open</span>
          </div>
          <h2>
            Before 6 years <span>and 6+ years.</span>
          </h2>
          <p className="route-copy">
            Both routes are shown below. Start with the section that fits you now, then use the other section to
            stretch your depth.
          </p>
          {[
            { id: 'early' as const, path: earlyPath, copy: 'Build depth before you lead client conversations.' },
            { id: 'senior' as const, path: seniorPath, copy: 'Lead with consulting and architecture, then fill technical gaps.' },
          ].map((lane) => {
            const meta = TRACKS.find((item) => item.id === lane.id);
            return (
              <div key={lane.id} className={`route-lane route-lane-${lane.id}`}>
                <div className="route-lane-head">
                  <strong>{meta?.label}</strong>
                  <small>{meta?.short}</small>
                </div>
                <p>{lane.copy}</p>
                <div className="route-flow" aria-label={`Module order for ${meta?.label}`}>
                  {lane.path.map((module, index) => (
                    <span key={module.id} className="route-flow-item">
                      <button
                        type="button"
                        className={`route-chip ${index === 0 ? 'first' : ''} ${progress.completed.includes(module.topics[module.topics.length - 1].id) ? 'done' : ''}`}
                        onClick={() => onOpenModule(modules.findIndex((item) => item.id === module.id), module.topics[0].id)}
                        title={module.title}
                      >
                        {String(module.number).padStart(2, '0')}
                      </button>
                      {index < lane.path.length - 1 && <ArrowRight size={12} className="route-arrow" />}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </article>
      </section>

      <section className="modules-section" id="modules">
        <div className="section-head">
          <div>
            <span className="eyebrow">Curriculum</span>
            <h2>Eight modules. One deployment mindset.</h2>
            <p>
              Every topic has both Before 6 years and 6+ years depth sections, an animated idea, a live example, a
              checked playground and two MCQs. Every module has a Telugu story and a project.
            </p>
          </div>
          <div className="section-chips">
            <span>
              <strong>{modules.length}</strong> modules
            </span>
            <span>
              <strong>{totalTopics}</strong> topics
            </span>
            <span>
              <strong>{totalTopics * 2}</strong> MCQs
            </span>
          </div>
        </div>

        <div className="module-grid">
          {modules.map((module, index) => (
            <ModuleCard
              key={module.id}
              module={module}
              index={index}
              progress={progress}
              onOpen={() => onOpenModule(index, module.topics[0].id)}
            />
          ))}
        </div>
      </section>

      <section className="os-strip">
        <div>
          <span>01 · Build</span>
          <strong>LLMs, APIs, RAG, agents</strong>
        </div>
        <ArrowRight size={16} />
        <div>
          <span>02 · Deploy</span>
          <strong>Containers, CI/CD, traces</strong>
        </div>
        <ArrowRight size={16} />
        <div>
          <span>03 · Solve</span>
          <strong>Scope, security, handover</strong>
        </div>
      </section>
    </div>
  );
}

function GoalGlyph({ goal }: { goal: Profile['goal'] }) {
  if (goal === 'lead') return <Handshake size={15} />;
  if (goal === 'agents') return <Bot size={15} />;
  if (goal === 'interview') return <GraduationCap size={15} />;
  return <Sparkles size={15} />;
}

function ModuleCard({
  module,
  index,
  progress,
  onOpen,
}: {
  module: CourseModule;
  index: number;
  progress: Progress;
  onOpen: () => void;
}) {
  const Icon = MODULE_ICONS[module.id] ?? BrainCircuit;
  const moduleStats = moduleProgress(module, progress.completed);
  const complete = moduleStats.done === moduleStats.total;
  const tint = MODULE_TINTS[index % MODULE_TINTS.length];

  return (
    <button
      type="button"
      className={`module-card ${complete ? 'complete' : ''}`}
      style={{ '--module-accent': tint } as CSSProperties}
      onClick={onOpen}
    >
      <span className="module-card-top">
        <span className="module-icon">
          <Icon size={21} strokeWidth={1.8} />
        </span>
        <span className="module-number" aria-hidden="true">{String(module.number).padStart(2, '0')}</span>
      </span>
      <span className="module-weeks">{module.weeks}</span>
      <span className="module-title">{module.title}</span>
      <span className="module-desc">{module.description}</span>
      <span className="module-project">
        <span>Project</span> {module.projectName}
      </span>
      <span className="module-foot">
        <span className="module-progress">
          <span className="progress-track">
            <span className="progress-fill" style={{ width: `${moduleStats.percent}%` }} />
          </span>
          <span className="progress-label">
            {moduleStats.done}/{moduleStats.total} topics {complete ? '· done' : ''}
          </span>
        </span>
        <span className="module-open">
          {complete ? <CheckCircle2 size={17} /> : <ArrowUpRight size={18} />}
        </span>
      </span>
    </button>
  );
}
