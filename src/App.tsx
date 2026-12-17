import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, ChevronRight, House, Menu, Sparkles, X } from 'lucide-react';
import type { CourseModule, Profile, Progress } from './data/types';
import {
  getRecommendation,
  initials,
  moduleProgress,
  modules,
  type Recommendation,
} from './data/course';
import { Dashboard } from './components/Dashboard';
import { ModuleView } from './components/ModuleView';
import { PinGate } from './components/PinGate';

const ACCESS_KEY = 'fde-fieldbook-access-v1';
const PROGRESS_KEY = 'fde-fieldbook-progress-v1';

const PROFILE: Profile = { name: 'Premanath', track: 'early', goal: 'ship', minutes: 120 };
const EMPTY_PROGRESS: Progress = { completed: [], playgrounds: [], quiz: {} };

type Route = { view: 'home' } | { view: 'module'; moduleIndex: number; topicId: string };

function loadUnlocked(): boolean {
  try {
    return localStorage.getItem(ACCESS_KEY) === 'granted';
  } catch {
    return false;
  }
}

function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return EMPTY_PROGRESS;
    const quiz: Progress['quiz'] = {};
    if (data.quiz && typeof data.quiz === 'object') {
      for (const [key, value] of Object.entries(data.quiz)) {
        const entry = value as { correct?: unknown; total?: unknown };
        if (typeof entry?.correct === 'number' && typeof entry?.total === 'number') {
          quiz[key] = { correct: entry.correct, total: entry.total };
        }
      }
    }
    return {
      completed: Array.isArray(data.completed) ? data.completed.filter((id: unknown) => typeof id === 'string') : [],
      playgrounds: Array.isArray(data.playgrounds) ? data.playgrounds.filter((id: unknown) => typeof id === 'string') : [],
      quiz,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function parseHashString(hash: string): Route {
  const raw = hash.replace(/^#\/?/, '');
  if (raw.startsWith('module/')) {
    const [, indexPart, topicPart] = raw.split('/');
    const moduleIndex = Number(indexPart) - 1;
    if (Number.isInteger(moduleIndex) && moduleIndex >= 0 && moduleIndex < modules.length) {
      const module = modules[moduleIndex];
      const topicId = module.topics.some((topic) => topic.id === topicPart) ? topicPart : module.topics[0].id;
      return { view: 'module', moduleIndex, topicId };
    }
  }
  return { view: 'home' };
}

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(loadUnlocked);
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [route, setRoute] = useState<Route>(() => parseHashString(window.location.hash));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const recommendation = useMemo(
    () => getRecommendation(PROFILE, progress.completed),
    [progress.completed],
  );

  const activeModule = route.view === 'module' ? modules[route.moduleIndex] : null;
  const routeTopicId = route.view === 'module' ? route.topicId : '';
  const activeTopic = activeModule
    ? activeModule.topics.find((topic) => topic.id === routeTopicId) ?? activeModule.topics[0]
    : null;

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      /* Ignore storage errors. */
    }
  }, [progress]);

  useEffect(() => {
    function handleHashChange() {
      setRoute(parseHashString(window.location.hash));
      setSidebarOpen(false);
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  function unlock() {
    try {
      localStorage.setItem(ACCESS_KEY, 'granted');
    } catch {
      /* Storage can be blocked. The app still unlocks for this session. */
    }
    setUnlocked(true);
  }

  if (!unlocked) {
    return <PinGate onUnlock={unlock} />;
  }

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }

  function navigate(hash: string) {
    const target = parseHashString(hash);
    const sameModule = route.view === 'module' && target.view === 'module' && route.moduleIndex === target.moduleIndex;
    if (window.location.hash === hash) {
      setRoute(target);
    } else {
      window.location.hash = hash;
    }
    setRoute(target);
    setSidebarOpen(false);
    if (!sameModule) window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function goHome() {
    navigate('#/');
  }

  function openModule(moduleIndex: number, topicId?: string) {
    const module = modules[moduleIndex];
    if (!module) return;
    navigate(`#/module/${moduleIndex + 1}/${topicId ?? module.topics[0].id}`);
  }

  function startRecommendation(rec: Recommendation) {
    openModule(rec.moduleIndex, rec.topicId);
  }

  function selectTopic(topicId: string) {
    if (route.view !== 'module') return;
    navigate(`#/module/${route.moduleIndex + 1}/${topicId}`);
  }

  function handlePlaygroundPass(topicId: string) {
    if (progress.playgrounds.includes(topicId)) return;
    setProgress((previous) =>
      previous.playgrounds.includes(topicId)
        ? previous
        : { ...previous, playgrounds: [...previous.playgrounds, topicId] },
    );
    showToast('Playground passed. +25 XP');
  }

  function handleQuizAttempt(topicId: string, correct: number, total: number) {
    setProgress((previous) => {
      const best = previous.quiz[topicId];
      if (best && best.total > 0 && best.correct / best.total >= correct / total && correct < total) return previous;
      if (best && best.correct === correct && best.total === total) return previous;
      return { ...previous, quiz: { ...previous.quiz, [topicId]: { correct, total } } };
    });
  }

  function handleTopicComplete(topicId: string) {
    if (progress.completed.includes(topicId)) return;
    setProgress((previous) =>
      previous.completed.includes(topicId)
        ? previous
        : { ...previous, completed: [...previous.completed, topicId] },
    );
    showToast('Topic complete. +100 XP');
  }

  return (
    <div className="app-shell" data-route={route.view === 'module' ? `module-${route.moduleIndex + 1}` : 'home'}>
      <Sidebar
        profile={PROFILE}
        completed={progress.completed}
        activeModuleIndex={route.view === 'module' ? route.moduleIndex : null}
        recommendation={recommendation}
        open={sidebarOpen}
        onHome={goHome}
        onOpenModule={openModule}
        onClose={() => setSidebarOpen(false)}
      />
      {sidebarOpen && <button type="button" className="sidebar-scrim" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}

      <div className="main-col">
        <header className="topbar">
          <div className="topbar-left">
            <button type="button" className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <button type="button" onClick={goHome}>
                Overview
              </button>
              {activeModule && activeTopic ? (
                <>
                  <ChevronRight size={14} />
                  <button type="button" onClick={() => openModule(route.view === 'module' ? route.moduleIndex : 0)}>
                    Module {String(activeModule.number).padStart(2, '0')}
                  </button>
                  <ChevronRight size={14} />
                  <span>{activeTopic.title}</span>
                </>
              ) : (
                <>
                  <ChevronRight size={14} />
                  <span>Mission control</span>
                </>
              )}
            </nav>
          </div>
          <div className="topbar-right">
            <div className="topbar-note">
              <span className="status-dot good">Full access</span>
              <span>120 min/day</span>
            </div>
          </div>
        </header>

        <main className="page-content">
          {route.view === 'home' || !activeModule || !activeTopic ? (
            <Dashboard
              profile={PROFILE}
              progress={progress}
              recommendation={recommendation}
              onStartTopic={startRecommendation}
              onOpenModule={openModule}
            />
          ) : (
            <ModuleView
              key={activeModule.id}
              module={activeModule}
              moduleIndex={route.moduleIndex}
              activeTopicId={activeTopic.id}
              progress={progress}
              onSelectTopic={selectTopic}
              onBack={goHome}
              onOpenModule={openModule}
              onTopicComplete={handleTopicComplete}
              onQuizAttempt={handleQuizAttempt}
              onPlaygroundPass={handlePlaygroundPass}
            />
          )}
        </main>

        <footer className="site-foot">
          <span>FDE Fieldbook · Build, deploy, solve.</span>
          <span>
            Independent learning workspace. Curriculum outline is based on the public FDE program page and is not
            affiliated with Bosscoder Academy.
          </span>
        </footer>
      </div>

      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={17} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

function Sidebar({
  profile,
  completed,
  activeModuleIndex,
  recommendation,
  open,
  onHome,
  onOpenModule,
  onClose,
}: {
  profile: Profile;
  completed: string[];
  activeModuleIndex: number | null;
  recommendation: Recommendation | null;
  open: boolean;
  onHome: () => void;
  onOpenModule: (moduleIndex: number, topicId?: string) => void;
  onClose: () => void;
}) {
  return (
    <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Learning navigation">
      <div className="brand-row">
        <button type="button" className="brand" onClick={onHome}>
          <span className="brand-mark">
            <Sparkles size={17} />
          </span>
          <span className="brand-text">
            FDE <span>FIELD BOOK</span>
          </span>
        </button>
        <button type="button" className="icon-btn sidebar-close" aria-label="Close menu" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <nav className="side-nav">
        <span className="side-label">Workspace</span>
        <button type="button" className={`side-home ${activeModuleIndex === null ? 'active' : ''}`} onClick={onHome}>
          <House size={17} />
          <span>Mission control</span>
          {recommendation && activeModuleIndex === null && <span className="side-live-dot" />}
        </button>

        <div className="side-label-row">
          <span className="side-label">Learning path</span>
          <span className="side-count">{modules.length}</span>
        </div>
        <div className="side-modules">
          {modules.map((module: CourseModule, index: number) => {
            const stats = moduleProgress(module, completed);
            const active = activeModuleIndex === index;
            return (
              <button
                key={module.id}
                type="button"
                className={`side-module ${active ? 'active' : ''} ${stats.percent === 100 ? 'complete' : ''}`}
                onClick={() => onOpenModule(index, module.topics[0].id)}
              >
                <span className="side-num">{String(module.number).padStart(2, '0')}</span>
                <span className="side-module-info">
                  <strong>{module.short}</strong>
                  <span className="side-mini-track">
                    <span style={{ width: `${stats.percent}%` }} />
                  </span>
                </span>
                {stats.percent === 100 ? <CheckCircle2 size={15} className="side-check" /> : <span className="side-pct">{stats.done}/{stats.total}</span>}
              </button>
            );
          })}
        </div>
      </nav>

      <div className="side-foot">
        <div className="side-profile side-profile-static">
          <span className="avatar">{initials(profile.name)}</span>
          <span className="side-profile-text">
            <strong>{profile.name}</strong>
            <small>120 min/day · Both tracks</small>
          </span>
        </div>
        <p className="side-note">Progress is saved in this browser.</p>
      </div>
    </aside>
  );
}
