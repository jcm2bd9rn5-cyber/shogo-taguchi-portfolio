"use client";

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
            <span className="wordmark-mark" aria-hidden="true">&gt;_</span>
            <span lang="en">SHOGO TAGUCHI</span>
          </Link>
          <nav className="desktop-nav" aria-label="メインナビゲーション">
            {navigation.map(({ href, label }) => (
              <Link className="u373-link site-nav-link" key={href} href={href} lang="en" aria-current={href === active ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <a className="header-github" href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <MobileMenu key={pathname} links={navigation} active={active} githubUrl={profile.githubUrl} />
        </div>
        <div className="u212-pg" aria-hidden="true" />
      </header>
    </div>
  );
}
