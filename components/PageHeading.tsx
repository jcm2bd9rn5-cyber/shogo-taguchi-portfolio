import Link from "next/link";

export function PageHeading({ name, title, description }: { name: string; title: string; description: string }) {
  return (
    <header className="page-heading">
      <nav aria-label="パンくずリスト" className="breadcrumbs">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" lang="en">{name}</span>
      </nav>
      <div className="page-heading-row">
        <div>
          <p className="landing-eyebrow" lang="en">{name}</p>
          <h1>{title}<span>.</span></h1>
        </div>
        <p className="page-intro">{description}</p>
      </div>
    </header>
  );
}
