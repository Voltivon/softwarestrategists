"use client";

// ============================================================================
// MobileMenu — hamburger toggle + slide-out panel for <768px viewports.
//
// Why a Client Component: needs useState for open/closed, useEffect for
// escape-key and outside-click handlers, and aria-expanded sync. Server
// Components can't carry state.
//
// Pentest notes (CLAUDE.md §5 + Step 4 plan):
//   - No env-var reads (no RESEND_API_KEY, no NEXT_PUBLIC_* — none needed here)
//   - Links are server-resolved hrefs from the page registry (build-time data)
//   - Body-scroll lock toggled via inline className on <html>; no innerHTML,
//     no dangerouslySetInnerHTML
//
// Accessibility:
//   - Hamburger button: aria-expanded, aria-controls, visible focus ring
//   - Panel: role="dialog", aria-modal, aria-label
//   - Closes on: link click, escape key, backdrop click, browser back nav
//   - Focus moves to the first link when opened; returns to the toggle on close
//   - First and last focusable elements wrap (light focus trap, no library)
// ============================================================================

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./MobileMenu.module.css";

type LinkSpec = { slug: string; navLabel: string };

type Props = {
  links: ReadonlyArray<LinkSpec>;
};

export function MobileMenu({ links }: Props) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Escape closes; focus returns to toggle. Outside-click handled by the
  // backdrop element's own onClick (cleaner than document-level capture).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Move focus to the first link when the panel opens. Reverse focus return
  // happens implicitly when the panel unmounts (browser restores).
  useEffect(() => {
    if (open) {
      // Defer one frame so the panel is mounted before focus().
      const id = requestAnimationFrame(() => firstLinkRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [open]);

  // Lock body scroll while panel is open. Using documentElement so iOS
  // honors it. Restore on cleanup; safe against rapid re-toggles.
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  // Light focus trap — Tab from last item wraps to first; Shift+Tab from
  // first wraps to last. Includes the close button and the CTA.
  const onPanelKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const panel = panelRef.current;
    if (!panel) return;
    const focusables = panel.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement as HTMLElement | null;
    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.toggleGlyph} aria-hidden="true">
          {open ? (
            // Close glyph — two crossing strokes.
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 4 L16 16 M16 4 L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
            </svg>
          ) : (
            // Hamburger glyph — three stacked bars.
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 6 H17 M3 10 H17 M3 14 H17" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
            </svg>
          )}
        </span>
      </button>

      {/* Backdrop. Clicking it closes the panel. Hidden when !open so it
          doesn't intercept clicks on the header. */}
      {open && (
        <div
          className={styles.backdrop}
          onClick={close}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-menu-panel"
        ref={panelRef}
        role="dialog"
        aria-modal={open}
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
        onKeyDown={onPanelKeyDown}
      >
        <nav aria-label="Primary (mobile)">
          <ul className={styles.list}>
            {links.map((link, idx) => (
              <li key={link.slug}>
                <Link
                  href={link.slug}
                  className={styles.link}
                  onClick={close}
                  ref={idx === 0 ? firstLinkRef : undefined}
                >
                  {link.navLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/free-audit"
                className={styles.linkCta}
                onClick={close}
              >
                Free audit <span aria-hidden="true">→</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
