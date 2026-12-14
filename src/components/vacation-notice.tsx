"use client";

import { useEffect, useRef } from "react";
import { OPEN_VACATION_NOTICE } from "@/lib/away";

/**
 * The note taped to the shop door while Manny is away.
 *
 * A native <dialog> opened with showModal(): the browser supplies the focus
 * trap, Esc-to-close, the inert page behind it and the screen-reader role.
 *
 * Shown once per browser tab (sessionStorage), so a visitor who has read it
 * is not stopped again on every refresh. A new tab or visit shows it again.
 *
 * Also reopened by AwayGuard when someone clicks a disabled booking or call
 * link. Shown only while SHOP_AWAY (src/lib/away.ts) is true.
 */

const SEEN_KEY = "vacation-notice-seen";

export function VacationNotice() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const open = () => {
      if (!dialog.open) dialog.showModal();
    };
    // A blocked booking or call link asks for the notice again.
    window.addEventListener(OPEN_VACATION_NOTICE, open);

    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem(SEEN_KEY));
    } catch {
      /* Storage blocked: show the notice anyway. */
    }
    if (!seen) open();

    return () => window.removeEventListener(OPEN_VACATION_NOTICE, open);
  }, []);

  // Runs on the dialog's close event, however it was closed (button, Esc,
  // backdrop). It only records the visit: calling close() from here would
  // re-close a notice that a blocked link has reopened in the meantime.
  const remember = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* Storage blocked: nothing to remember. */
    }
  };
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="vacation-notice-title"
      onClose={remember}
      onClick={(e) => {
        // A click on the backdrop lands on the <dialog> itself.
        if (e.target === e.currentTarget) close();
      }}
      className="vacation-notice"
    >
      <div className="vacation-notice__body">
        <p className="vacation-notice__stamp figure" aria-hidden="true">
          Closed
        </p>
        <h2 id="vacation-notice-title" className="form-header text-xl sm:text-2xl">
          Sorry — Manny is on vacation in Africa.
        </h2>
        <p className="mt-3 text-[var(--ink-muted)]">
          The shop is closed while he&rsquo;s away, and there&rsquo;s no set date for his
          return yet. Booking and calls are switched off until then. Thanks for your
          patience. He&rsquo;ll be back.
        </p>
        <button type="button" onClick={close} className="btn-primary mt-6" autoFocus>
          Got it
        </button>
      </div>
    </dialog>
  );
}
