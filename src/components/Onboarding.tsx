import { useEffect, useState } from 'react';
import { ArrowRight, Bot, Check, Clock3, Handshake, Rocket, Sparkles, Target, X } from 'lucide-react';
import type { Goal, Profile, Track } from '../data/types';
import { GOALS, TRACKS, trackLabel } from '../data/course';

const GOAL_ICONS = {
  rocket: Rocket,
  handshake: Handshake,
  bot: Bot,
  target: Target,
} as const;

interface OnboardingProps {
  initial: Profile | null;
  canClose: boolean;
  onSave: (profile: Profile) => void;
  onClose: () => void;
}

export function Onboarding({ initial, canClose, onSave, onClose }: OnboardingProps) {
  const [track, setTrack] = useState<Track>(initial?.track ?? 'early');
  const [goal, setGoal] = useState<Goal>(initial?.goal ?? 'ship');

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && canClose) onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [canClose, onClose]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    onSave({ name: 'Premanath', track, goal, minutes: 120 });
  }

  return (
    <div
      className="onboarding-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && canClose) onClose();
      }}
    >
      <div className="onboarding-modal" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
        <aside className="onboarding-side">
          <div className="brand brand-on-dark">
            <span className="brand-mark">
              <Sparkles size={17} />
            </span>
            <span className="brand-text">
              FDE <span>FIELD BOOK</span>
            </span>
          </div>
          <span className="eyebrow">Personal setup</span>
          <h2>Your path should not look like everyone else’s.</h2>
          <p>Two quick choices reorder the eight modules and change the lens on every lesson and project.</p>
          <ul className="onboarding-benefits">
            <li>
              <span>
                <Check size={13} />
              </span>
              A route that fits your experience and goal
            </li>
            <li>
              <span>
                <Check size={13} />
              </span>
              Animations, live examples, playgrounds and MCQs in every topic
            </li>
            <li>
              <span>
                <Check size={13} />
              </span>
              A Telugu story with a real-world example in every module
            </li>
          </ul>
          <div className="onboarding-stats">
            <div>
              <strong>8</strong>
              <span>modules</span>
            </div>
            <div>
              <strong>24</strong>
              <span>playgrounds</span>
            </div>
            <div>
              <strong>48</strong>
              <span>MCQs</span>
            </div>
          </div>
          <div className="onboarding-orbit" aria-hidden="true">
            <span>Build</span>
            <span>Deploy</span>
            <span>Solve</span>
          </div>
        </aside>

        <form className="onboarding-form" onSubmit={submit}>
          {canClose && (
            <button type="button" className="icon-btn modal-close" aria-label="Close personalization" onClick={onClose}>
              <X size={18} />
            </button>
          )}
          <span className="eyebrow">Step 1 of 1</span>
          <h2 id="onboarding-title">Build my learning path</h2>
          <p className="onboarding-sub">Four quick choices. You can change them later from the top bar.</p>

          <fieldset className="ob-fieldset">
            <legend>Where are you now?</legend>
            <div className="ob-track-grid">
              {TRACKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`ob-track ${track === item.id ? 'active' : ''}`}
                  aria-pressed={track === item.id}
                  onClick={() => setTrack(item.id)}
                >
                  <span className="ob-radio">{track === item.id && <span />}</span>
                  <strong>{item.label}</strong>
                  <small>{item.headline}</small>
                  <small className="ob-track-time">120 mins/day · each topic is a small module</small>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="ob-fieldset">
            <legend>What is your main goal?</legend>
            <div className="ob-goal-grid">
              {GOALS.map((item) => {
                const Icon = GOAL_ICONS[item.icon as keyof typeof GOAL_ICONS] ?? Rocket;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`ob-goal ${goal === item.id ? 'active' : ''}`}
                    aria-pressed={goal === item.id}
                    onClick={() => setGoal(item.id)}
                  >
                    <Icon size={16} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="ob-actions">
            <button type="submit" className="btn btn-primary btn-lg">
              Build my path <ArrowRight size={17} />
            </button>
            <button type="button" className="btn btn-ghost btn-lg" onClick={onClose}>
              {canClose ? 'Cancel' : 'Explore first'}
            </button>
          </div>
          <p className="ob-privacy">Saved only in this browser. No account needed.</p>
          {initial && (
            <p className="ob-current">
              Current: {trackLabel(initial.track)} · {GOALS.find((item) => item.id === initial.goal)?.label}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
