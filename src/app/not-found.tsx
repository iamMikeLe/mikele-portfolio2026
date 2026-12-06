import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container has-text-centered">
        <div className="columns is-centered">
          <div className="column is-half">
            <p className="title is-1 has-text-weight-normal">404</p>
            <h1 className="title is-3 has-text-weight-normal">This page doesn&apos;t exist</h1>

            <p className="subtitle is-5">
              I checked everywhere, even the places I&apos;m not proud of. Either the link is old,
              or I made it up with the same confidence as my AI inventing a library. Either way,
              here&apos;s where the pages that do exist live:
            </p>

            <div className="buttons is-centered">
              <Link href="/" className="button is-dark">
                Home
              </Link>
              <Link href="/resume" className="button is-dark is-outlined">
                Resume
              </Link>
              <Link href="/hire-me" className="button is-dark is-outlined">
                Cover letter
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
