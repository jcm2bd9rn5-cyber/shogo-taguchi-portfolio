import Link from "next/link";
import { profile } from "@/lib/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-meta landing-frame">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <div className="footer-links">
          <Link className="u373-link" href="/about">About</Link>
          <a className="u373-link" href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
        <a className="u373-link" href="#top">トップへ <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
