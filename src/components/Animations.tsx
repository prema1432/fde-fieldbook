import { Fragment, useEffect, useState, type CSSProperties } from 'react';
import {
  Activity,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  CircleDot,
  Cloud,
  Code2,
  Database,
  FileCheck2,
  Layers3,
  MessageSquareText,
  Network,
  Pause,
  Play,
  RotateCcw,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Wrench,
} from 'lucide-react';
import type { AnimationSpec } from '../data/types';

const FLOW_ICONS = [
  MessageSquareText,
  Layers3,
  BrainCircuit,
  Database,
  Wrench,
  FileCheck2,
  ShieldCheck,
  Cloud,
  Rocket,
  UserCheck,
  Target,
  Search,
];

function usePlayback(spec: AnimationSpec) {
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(!reduceMotion);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    setActive(0);
    setPlaying(!reduceMotion);
    setCycle(0);
  }, [spec.title, reduceMotion]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % spec.steps.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [playing, spec.steps.length]);

  const select = (index: number) => {
    setActive(index);
    setPlaying(false);
  };

  const replay = () => {
    setActive(0);
    setPlaying(true);
    setCycle((value) => value + 1);
  };

  return { active, playing, setPlaying, select, replay, cycle };
}

export function AnimationPanel({ spec }: { spec: AnimationSpec }) {
  const playback = usePlayback(spec);

  return (
    <section className="anim-card" aria-label={`Animation: ${spec.title}`}>
      <div className="anim-head">
        <div>
          <span className="eyebrow">
            <Activity size={13} /> Animated explainer
          </span>
          <h3>{spec.title}</h3>
          <p>{spec.caption}</p>
        </div>
        <span className={`anim-state ${playback.playing ? 'is-playing' : ''}`}>
          <span className="anim-state-dot" />
          {playback.playing ? 'Playing' : 'Paused'}
        </span>
      </div>

      <div className={`anim-stage anim-${spec.kind}`}>
        {spec.kind === 'flow' && <FlowScene spec={spec} active={playback.active} onSelect={playback.select} />}
        {spec.kind === 'loop' && <LoopScene spec={spec} active={playback.active} onSelect={playback.select} />}
        {spec.kind === 'attention' && <AttentionScene spec={spec} active={playback.active} />}
        {spec.kind === 'bars' && (
          <BarsScene spec={spec} active={playback.active} cycle={playback.cycle} onSelect={playback.select} />
        )}
      </div>

      <div className="anim-detail" aria-live="polite">
        <span className="step-pill">{String(playback.active + 1).padStart(2, '0')}</span>
        <p>{spec.steps[playback.active]?.detail}</p>
      </div>

      <div className="anim-foot">
        <div className="anim-controls">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => playback.setPlaying(!playback.playing)}>
            {playback.playing ? <Pause size={14} /> : <Play size={14} />}
            {playback.playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={playback.replay}>
            <RotateCcw size={14} /> Replay
          </button>
        </div>
        <div className="anim-dots" role="tablist" aria-label="Animation steps">
          {spec.steps.map((step, index) => (
            <button
              key={step.label}
              type="button"
              className={`anim-dot ${index === playback.active ? 'active' : ''}`}
              aria-label={`Step ${index + 1}: ${step.label}`}
              aria-selected={index === playback.active}
              role="tab"
              onClick={() => playback.select(index)}
            >
              {String(index + 1).padStart(2, '0')}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FlowScene({
  spec,
  active,
  onSelect,
}: {
  spec: AnimationSpec;
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flow-scroll">
      <div className="flow-track">
        {spec.steps.map((step, index) => {
          const Icon = FLOW_ICONS[index % FLOW_ICONS.length];
          return (
            <Fragment key={`${index}-${step.label}`}>
              <button
                type="button"
                className={`flow-step ${index === active ? 'active' : ''} ${index < active ? 'done' : ''}`}
                onClick={() => onSelect(index)}
              >
                <span className="flow-node">
                  <span className="flow-index">{String(index + 1).padStart(2, '0')}</span>
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <span className="flow-label">{step.label}</span>
              </button>
              {index < spec.steps.length - 1 && (
                <span className={`flow-link ${index < active ? 'live' : ''}`} aria-hidden="true">
                  <span className="flow-rail" />
                  <span className="flow-packet" />
                  <ArrowRight size={12} className="flow-arrow" />
                </span>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

function LoopScene({
  spec,
  active,
  onSelect,
}: {
  spec: AnimationSpec;
  active: number;
  onSelect: (index: number) => void;
}) {
  const count = spec.steps.length;
  const radius = count > 4 ? 106 : 112;

  return (
    <div className="loop-scene">
      <div className="loop-orbit" aria-hidden="true" />
      <div className={`loop-core ${active === 0 || active === count - 1 ? 'active' : ''}`}>
        {spec.center === 'Agent' ? <CircleDot size={22} /> : <Network size={22} />}
        <span>{spec.center ?? 'Loop'}</span>
      </div>
      {spec.steps.map((step, index) => {
        const angle = (-90 + (index * 360) / count) * (Math.PI / 180);
        const style = {
          '--x': `${Math.cos(angle) * radius}px`,
          '--y': `${Math.sin(angle) * radius}px`,
          '--delay': `${index * 0.25}s`,
        } as CSSProperties;
        return (
          <button
            key={`${index}-${step.label}`}
            type="button"
            className={`loop-chip ${index === active ? 'active' : ''}`}
            style={style}
            onClick={() => onSelect(index)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            {step.label}
          </button>
        );
      })}
      <span className="loop-spark spark-a" aria-hidden="true" />
      <span className="loop-spark spark-b" aria-hidden="true" />
      <div className="loop-watermark" aria-hidden="true">
        <Network size={150} strokeWidth={0.5} />
      </div>
    </div>
  );
}

function AttentionScene({ spec, active }: { spec: AnimationSpec; active: number }) {
  const tokens = spec.tokens ?? ['Forward', 'deployed', 'engineers', 'ship', 'reliable'];
  const candidates = spec.candidates ?? [
    { label: 'AI', value: 58 },
    { label: 'software', value: 24 },
    { label: 'results', value: 11 },
  ];
  const weights = [32, 48, 62, 84, 96, 70, 88];

  return (
    <div className="attention-scene">
      <div className="attn-block">
        <div className="attn-label">
          <span>Context tokens</span>
          <span className="mono-tag">input</span>
        </div>
        <div className="attn-tokens">
          {tokens.map((token, index) => {
            const isCurrent = active >= 1 && index === tokens.length - 1;
            return (
              <div
                key={token + index}
                className={`attn-token ${active === 0 ? 'scanning' : ''} ${isCurrent ? 'current' : ''}`}
                style={{ '--delay': `${index * 0.16}s` } as CSSProperties}
              >
                <span>{token}</span>
                <span className="attn-weight">
                  <span style={{ width: `${active === 0 ? 20 + ((index * 31) % 60) : weights[index % weights.length]}%` }} />
                </span>
              </div>
            );
          })}
          <span className="attn-cursor" aria-hidden="true" />
        </div>
      </div>

      <div className="attn-arrow" aria-hidden="true">
        <span />
        <ArrowRight size={16} />
      </div>

      <div className={`attn-block predict-block ${active === 2 ? 'predicting' : ''}`}>
        <div className="attn-label">
          <span>Next-token candidates</span>
          <span className="mono-tag">temp 0.7</span>
        </div>
        <div className="attn-candidates">
          {candidates.map((candidate, index) => (
            <div key={`${index}-${candidate.label}`} className={`candidate ${index === 0 && active === 2 ? 'winner' : ''}`}>
              <span className="candidate-name">{candidate.label}</span>
              <span className="candidate-bar">
                <span style={{ width: `${candidate.value}%`, animationDelay: `${index * 0.12}s` }} />
              </span>
              <span className="candidate-value">{candidate.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BarsScene({
  spec,
  active,
  cycle,
  onSelect,
}: {
  spec: AnimationSpec;
  active: number;
  cycle: number;
  onSelect: (index: number) => void;
}) {
  const raw = spec.items ?? [];
  const costScenario = spec.title.toLowerCase().includes('trace');
  const ranked = active >= 1 ? [...raw].sort((a, b) => b.value - a.value) : raw;
  const max = Math.max(...raw.map((item) => item.value), 1);

  return (
    <div className="bars-scene">
      <div className="bars-head">
        <span>{active >= 1 ? 'After reranker / sorted by span' : costScenario ? 'Spans in arrival order' : 'Raw candidate order'}</span>
        <span className="mono-tag">{raw.length} items</span>
      </div>
      <div className="bars-list" key={`${cycle}-${active >= 1 ? 'ranked' : 'raw'}`}>
        {ranked.map((item, index) => {
          const dim = active === 2 && index >= 3;
          const winner = active >= 1 && index < 3;
          return (
            <button
              type="button"
              key={`${index}-${item.label}`}
              className={`bar-row ${dim ? 'dim' : ''} ${winner ? 'winner' : ''}`}
              onClick={() => onSelect(Math.min(index, spec.steps.length - 1))}
            >
              <span className="bar-rank">{String(index + 1).padStart(2, '0')}</span>
              <span className="bar-main">
                <span className="bar-top">
                  <span className="bar-label">{item.label}</span>
                  {item.note && <span className="bar-note">{item.note}</span>}
                </span>
                <span className="bar-track">
                  <span className="bar-fill" style={{ width: `${(item.value / max) * 100}%`, animationDelay: `${index * 0.08}s` }} />
                </span>
              </span>
              <span className="bar-value">{costScenario ? `${item.value}ms` : item.value}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AnimationLegend() {
  return (
    <span className="legend">
      <Sparkles size={13} /> Interactive
    </span>
  );
}

export const animationIcons = { CheckCircle2, Code2 };
