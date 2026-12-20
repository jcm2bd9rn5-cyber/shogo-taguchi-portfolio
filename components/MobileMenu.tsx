// Lucian UX/UI Prompt #412 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#412
"use client";

import Link from "next/link";
import { useId, useRef, useState, type CSSProperties } from "react";
import "./MobileMenu.css";

export function MobileMenu({ links, active, githubUrl }: {
  links: readonly { href: string; label: string }[];
  active?: string;
  githubUrl: string;
}) {
  const menuId = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
    toggle.current?.focus({ preventScroll: true });
  }

  return (
    <div
      className={`ux u412${open ? " is-open" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          closeMenu();
        }
      }}
    >
      <button
        className="u412-bg"
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        onClick={() => setOpen(!open)}
      >
        <i aria-hidden="true" /><i aria-hidden="true" />
      </button>
      <nav className="u412-sh" id={menuId} aria-label="メインナビゲーション" inert={!open}>
        <div className="u412-cd">
          <ul className="u412-ln">
            {links.map(({ href, label }, index) => (
              <li key={href} style={{ "--i": index } as CSSProperties}>
                <Link href={href} lang="en" aria-current={href === active ? "page" : undefined} onClick={closeMenu}>
                  {label}<span aria-hidden="true">›</span>
                </Link>
              </li>
            ))}
          </ul>
          <a className="u412-go" href={githubUrl} target="_blank" rel="noreferrer" onClick={closeMenu} style={{ "--i": links.length } as CSSProperties}>
            GitHub ↗
          </a>
        </div>
      </nav>
    </div>
  );
}
