"use client";

import { siGithub } from "simple-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/profile";
import { MobileMenu } from "./MobileMenu";
import { MotionSystem } from "./MotionSystem";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/news", label: "News" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const active = navigation.find(({ href }) => pathname === href || (href !== "/" && pathname.startsWith(href + "/")))?.href;

  return (
    <div className="u212" id="top">
      <MotionSystem />
      <header className="site-header u212-hd">
        <div className="header-inner landing-frame">
          <Link className="landing-wordmark" href="/" aria-label="SHOGO TAGUCHI（ホーム）">
            <svg className="wordmark-mark" viewBox="0 0 40 24" fill="currentColor" aria-hidden="true">
              <path d="M4 0h15v5H6v4h10v2h3v10h-3v3H0v-5h13v-5H3v-2H0V3h4zM21 0h19v5h-7v19h-6V5h-6z" />
            </svg>
            <span lang="en">Shogo Taguchi</span>
          </Link>
          <nav className="desktop-nav" aria-label="メインナビゲーション">
            {navigation.map(({ href, label }) => (
              <Link className="u373-link site-nav-link" key={href} href={href} lang="en" aria-current={href === active ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <a className="header-github" href={profile.githubUrl} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d={siGithub.path} /></svg>
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <MobileMenu key={pathname} links={navigation} active={active} githubUrl={profile.githubUrl} />
        </div>
        <div className="u212-pg" aria-hidden="true" />
      </header>
    </div>
  );
}
