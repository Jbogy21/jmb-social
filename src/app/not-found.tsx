import Link from "next/link";

export default function NotFound() {
  return (
    <section className="lk-glow">
      <div className="lk-wrap pb-28 pt-20 md:pb-40 md:pt-32">
        <p className="lk-label flex items-center gap-2.5">
          <span className="lk-dot" aria-hidden="true" />
          Error 404
        </p>
        <h1 className="lk-h1 mt-6 max-w-4xl text-[12vw] md:text-[6.6vw] xl:text-[6rem]">This page has wandered off.</h1>
        <p className="lk-body mt-8 max-w-md text-lg">The link may be old or mistyped. These are the places most people are after.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="lk-btn">Back to home</Link>
          <Link href="/work" className="lk-btn-ghost">See the work</Link>
          <Link href="/contact" className="lk-btn-ghost">Get in touch</Link>
        </div>
      </div>
    </section>
  );
}
