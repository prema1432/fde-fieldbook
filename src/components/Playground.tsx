import { useEffect, useState } from 'react';
import { CheckCircle2, CircleAlert, Code2, Eye, EyeOff, Lightbulb, Play, RotateCcw, TerminalSquare, XCircle } from 'lucide-react';
import type { PlaygroundSpec, PlaygroundTest } from '../data/types';

interface TestResult {
  label: string;
  passed: boolean;
  detail: string;
}

interface RunResult {
  status: 'pass' | 'fail' | 'error';
  message: string;
  tests: TestResult[];
}

function shortValue(value: unknown): string {
  if (value === undefined) return 'undefined';
  let text: string;
  try {
    text = JSON.stringify(value);
  } catch {
    text = String(value);
  }
  return text.length > 86 ? text.slice(0, 83) + '...' : text;
}

function runTest(fn: (...args: any[]) => any, test: PlaygroundTest): TestResult {
  let args: any[];
  try {
    args = JSON.parse(JSON.stringify(test.args));
  } catch {
    args = test.args;
  }
  try {
    const actual = fn(...args);
    if (test.throws) {
      return {
        label: test.label,
        passed: false,
        detail: `Expected an error "throws ${test.throws}", got ${shortValue(actual)}`,
      };
    }
    const passed = JSON.stringify(actual) === JSON.stringify(test.expected);
    return {
      label: test.label,
      passed,
      detail: passed ? 'Returned ' + shortValue(actual) : `Got ${shortValue(actual)} · Expected ${shortValue(test.expected)}`,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (test.throws) {
      return {
        label: test.label,
        passed: message === test.throws,
        detail: message === test.throws ? message : `Got error "${message}" · Expected "${test.throws}"`,
      };
    }
    return { label: test.label, passed: false, detail: `Threw: ${message}` };
  }
}

export function Playground({
  spec,
  passed,
  onPass,
}: {
  spec: PlaygroundSpec;
  passed: boolean;
  onPass: () => void;
}) {
  const [code, setCode] = useState(spec.starter);
  const [result, setResult] = useState<RunResult | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setCode(spec.starter);
    setResult(null);
    setShowHint(false);
    setShowSolution(false);
  }, [spec.starter]);

  function check() {
    let fn: unknown;
    try {
      const factory = new Function(`"use strict";\n${code}\nreturn typeof ${spec.entry} === 'function' ? ${spec.entry} : undefined;`);
      fn = factory();
    } catch (error) {
      setResult({
        status: 'error',
        message: `Syntax error: ${error instanceof Error ? error.message : String(error)}`,
        tests: [],
      });
      return;
    }
    if (typeof fn !== 'function') {
      setResult({
        status: 'error',
        message: `Define a function named ${spec.entry}.`,
        tests: [],
      });
      return;
    }
    const tests = spec.tests.map((test) => runTest(fn as (...args: any[]) => any, test));
    const allPassed = tests.every((test) => test.passed);
    setResult({
      status: allPassed ? 'pass' : 'fail',
      message: allPassed
        ? 'All checks passed. Playground marked as done.'
        : `${tests.filter((test) => !test.passed).length} of ${tests.length} checks need another look.`,
      tests,
    });
    if (allPassed) onPass();
  }

  function reset() {
    setCode(spec.starter);
    setResult(null);
    setShowSolution(false);
  }

  function revealSolution() {
    setCode(spec.solution);
    setShowSolution(true);
    setShowHint(false);
  }

  return (
    <section className="lab-card playground-card" aria-label={`Code playground: ${spec.title}`}>
      <div className="lab-head">
        <div>
          <span className="eyebrow">
            <Code2 size={13} /> Code playground
          </span>
          <h3>{spec.title}</h3>
          <p>{spec.brief}</p>
        </div>
        <span className={`lab-badge ${passed ? 'is-done' : ''}`}>
          {passed ? <CheckCircle2 size={14} /> : <TerminalSquare size={14} />}
          {passed ? 'Passed' : 'Runs in your browser'}
        </span>
      </div>

      <div className="playground-grid">
        <div className="editor-pane">
          <div className="editor-bar">
            <span className="editor-file">
              <span className="editor-dot" /> solution.js
            </span>
            <div className="editor-actions">
              <button type="button" className="text-btn" onClick={reset}>
                <RotateCcw size={13} /> Reset
              </button>
              <button type="button" className="text-btn" onClick={revealSolution}>
                {showSolution ? <EyeOff size={13} /> : <Eye size={13} />}
                {showSolution ? 'Solution shown' : 'Show solution'}
              </button>
            </div>
          </div>
          <textarea
            className="code-editor"
            spellCheck={false}
            aria-label={`Code editor for ${spec.title}`}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            rows={Math.max(14, code.split('\n').length + 2)}
          />
          <div className="editor-foot">
            <button type="button" className="btn btn-primary btn-sm" onClick={check}>
              <Play size={14} /> Run checks
            </button>
            <button type="button" className="text-btn" onClick={() => setShowHint((value) => !value)}>
              <Lightbulb size={14} /> {showHint ? 'Hide hint' : 'Need a hint?'}
            </button>
          </div>
          {showHint && (
            <div className="hint-box">
              <Lightbulb size={15} />
              <p>{spec.hint}</p>
            </div>
          )}
        </div>

        <div className="output-pane" aria-live="polite">
          <div className="output-head">
            <span>Test output</span>
            <span className="output-count">{spec.tests.length} checks</span>
          </div>
          {!result && (
            <div className="output-empty">
              <span className="output-icon">
                <Code2 size={20} />
              </span>
              <p>Edit the function, then run checks.</p>
              <span>Each test calls <code>{spec.entry}()</code> with real inputs.</span>
            </div>
          )}
          {result && (
            <div className="output-body">
              <div className={`result-banner ${result.status}`}>
                {result.status === 'pass' ? <CheckCircle2 size={16} /> : result.status === 'fail' ? <CircleAlert size={16} /> : <XCircle size={16} />}
                <span>{result.message}</span>
              </div>
              {result.tests.length > 0 && (
                <ul className="test-list">
                  {result.tests.map((test) => (
                    <li key={test.label} className={test.passed ? 'pass' : 'fail'}>
                      {test.passed ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                      <div>
                        <strong>{test.label}</strong>
                        <code>{test.detail}</code>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
