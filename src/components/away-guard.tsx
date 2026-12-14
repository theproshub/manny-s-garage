"use client";

import { useEffect } from "react";
import { AWAY_BLOCKED_LINKS, OPEN_VACATION_NOTICE } from "@/lib/away";

/**
 * Stops booking and call links from doing anything while Manny is away.
 *
 * CSS (`html[data-away]` in globals.css) greys them out, and until this
 * script runs it also turns off pointer events, so the block holds before
 * hydration. Once running, this catches every click and keyboard activation
 * and marks the links aria-disabled for screen readers. A blocked
 * click reopens the vacation notice, so the visitor learns why.
 *
 * Links are matched when clicked rather than collected once, so links added
 * later by client-side navigation are covered too.
 */
export function AwayGuard() {
  useEffect(() => {
    const mark = () => {
      document.querySelectorAll(AWAY_BLOCKED_LINKS).forEach((el) => {
        if (el.getAttribute("aria-disabled") !== "true") {
          el.setAttribute("aria-disabled", "true");
        }
      });
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target?.closest(AWAY_BLOCKED_LINKS)) return;
      e.preventDefault();
      e.stopPropagation();
      window.dispatchEvent(new Event(OPEN_VACATION_NOTICE));
    };

    mark();
    document.documentElement.setAttribute("data-away-ready", "");
    const observer = new MutationObserver(mark);
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("click", onClick, true);
    return () => {
      observer.disconnect();
      document.documentElement.removeAttribute("data-away-ready");
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
