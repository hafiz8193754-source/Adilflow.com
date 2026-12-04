import { useEffect, useId, useRef, useState } from "react";
import {
  CONSENT_EVENT,
  applyConsent,
  readConsent,
  writeConsent,
  type ConsentChoice,
} from "@/lib/consent";

const denied: ConsentChoice = { analytics: false, marketing: false };

export function CookieConsent() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [managing, setManaging] = useState(false);
  const [draft, setDraft] = useState<ConsentChoice>(denied);
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = readConsent();
    setChoice(stored);
    setOpen(stored === null);
    setReady(true);
    if (stored) applyConsent(stored);
  }, []);

  useEffect(() => {
    function reopen() {
      setDraft(readConsent() ?? denied);
      setManaging(true);
      setOpen(true);
    }
    window.addEventListener(CONSENT_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    });
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && managing) {
        event.preventDefault();
        setManaging(false);
        setOpen(choice !== null);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, managing, choice]);

  function save(next: ConsentChoice) {
    writeConsent(next);
    applyConsent(next);
    setChoice(next);
    setManaging(false);
    setOpen(false);
  }

  if (!ready || !open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 md:p-5">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        className="dark-surface mx-auto max-w-3xl rounded-2xl border border-gold/40 bg-ink p-5 text-on-ink shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
      >
        <h2 id={titleId} className="font-display text-2xl">
          {managing ? "Cookie settings" : "Cookies"}
        </h2>
        {managing ? (
          <form
            className="mt-4 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              save(draft);
            }}
          >
            <fieldset className="space-y-3">
              <legend className="text-sm text-on-ink-muted">
                Necessary cookies stay on so the site can remember this choice. Everything else stays off until you allow it.
              </legend>
              <label className="flex items-start gap-3 text-base">
                <input type="checkbox" checked disabled className="mt-1 size-4" />
                <span>
                  <span className="font-medium">Necessary</span>
                  <span className="mt-1 block text-sm text-on-ink-muted">
                    Stores your cookie choice on this browser. Always on.
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 text-base">
                <input
                  type="checkbox"
                  className="mt-1 size-4"
                  checked={draft.analytics}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, analytics: event.target.checked }))
                  }
                />
                <span>
                  <span className="font-medium">Analytics</span>
                  <span className="mt-1 block text-sm text-on-ink-muted">
                    Google Analytics 4, so I can see which pages are used. Loaded only if you allow this.
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 text-base">
                <input
                  type="checkbox"
                  className="mt-1 size-4"
                  checked={draft.marketing}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, marketing: event.target.checked }))
                  }
                />
                <span>
                  <span className="font-medium">Advertising</span>
                  <span className="mt-1 block text-sm text-on-ink-muted">
                    No advertising tag is installed. This choice is saved so a future tag stays off until you allow it.
                  </span>
                </span>
              </label>
            </fieldset>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button type="submit" className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-base font-medium text-ink">
                Save settings
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/80 px-5 text-base text-gold"
                onClick={() => {
                  setManaging(false);
                  setOpen(choice === null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-on-ink-muted">
              Necessary cookies remember this choice. Analytics (Google Analytics) runs only if you accept. Advertising tags are not loaded. You can change this any time from Cookie settings in the footer.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-base font-medium text-ink"
                onClick={() => save({ analytics: true, marketing: true })}
              >
                Accept
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/80 px-5 text-base text-gold"
                onClick={() => save(denied)}
              >
                Reject
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center rounded-full px-5 text-base text-on-ink underline decoration-gold/50 underline-offset-4"
                onClick={() => {
                  setDraft(choice ?? denied);
                  setManaging(true);
                }}
              >
                Manage settings
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
