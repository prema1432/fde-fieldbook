import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, KeyRound, Lock, ShieldCheck, Sparkles } from 'lucide-react';

const ACCESS_PIN = '1126';

export function PinGate({ onUnlock }: { onUnlock: () => void }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  function tryUnlock() {
    if (pin.trim() === ACCESS_PIN) {
      setError('');
      onUnlock();
      return;
    }
    setError('Wrong PIN. Try again.');
    setPin('');
    inputRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') tryUnlock();
  }

  return (
    <div className="pin-gate">
      <div className="pin-gate-glow" aria-hidden="true" />
      <div className="pin-card" role="dialog" aria-modal="true" aria-labelledby="pin-title">
        <div className="brand pin-brand">
          <span className="brand-mark">
            <Sparkles size={17} />
          </span>
          <span className="brand-text">
            FDE <span>FIELD BOOK</span>
          </span>
        </div>

        <span className="pin-icon" aria-hidden="true">
          <Lock size={22} />
        </span>
        <span className="eyebrow">
          <KeyRound size={13} /> PIN access
        </span>
        <h1 id="pin-title">Enter the PIN to open the fieldbook.</h1>
        <p className="pin-copy">
          No profile form. No setup questions. Enter the PIN and start practicing all modules, both tracks, every
          playground and every quiz.
        </p>

        <div className="pin-entry-row">
          <label className="sr-only" htmlFor="access-pin">
            Access PIN
          </label>
          <input
            ref={inputRef}
            id="access-pin"
            className="pin-input"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            placeholder="••••"
            value={pin}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'pin-error' : undefined}
            autoFocus
            onChange={(event) => {
              setPin(event.target.value.replace(/\D/g, '').slice(0, 4));
              if (error) setError('');
            }}
            onKeyDown={handleKeyDown}
          />
          <button type="button" className="btn btn-primary btn-lg pin-submit" onClick={tryUnlock}>
            Unlock <ArrowRight size={17} />
          </button>
        </div>

        {error && (
          <p id="pin-error" className="pin-error" role="alert">
            {error}
          </p>
        )}

        <div className="pin-benefits">
          <span>
            <ShieldCheck size={14} /> Both tracks open: Before 6 years and 6+ years
          </span>
          <span>
            <ShieldCheck size={14} /> Progress stays in this browser
          </span>
        </div>
      </div>
    </div>
  );
}
