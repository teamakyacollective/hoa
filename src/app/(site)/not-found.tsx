import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="nf wrap">
      <div>
        <h1>
          This page has <em>wandered off.</em>
        </h1>
        <p>The link may be old, or the page may have moved.</p>
        <Link className="btn" href="/">
          Back to the homepage
        </Link>
      </div>
    </section>
  )
}
