import Link from "next/link";

export default function HomepageContent() {
  return (
    <div className="column is-6 is-offset-1">
      <h1 className="title is-2 is-spaced has-text-weight-normal">Hello There!</h1>

      <p className="subtitle is-5">
        You&apos;ve likely found your way here via my resume or LinkedIn profile. If
        so, welcome to my little corner of the internet! And good timing,
        because{" "}
        <span className="title-highlight has-background-dark fancy-title">
          I&apos;m looking for a new job!
        </span>
      </p>

      <p className="subtitle is-5">
        The last two years have been a bit crazy, haven&apos;t they? AI went from
        writing me funny poems to writing my pull requests, and every Monday
        there&apos;s a new tool that makes last Friday&apos;s tool obsolete. I now spend a
        good part of my day reviewing code from something that&apos;s extremely
        confident and occasionally invents a library. I&apos;m doing my best to stay
        updated and sane. The updated part is not so bad. The sane part...
        mostly I guess.
      </p>

      <p className="subtitle is-5">
        If you still need a human in the loop, I&apos;d love to hear from you. You can
        also reach me on <a className="text-link" href="tel:+420776690507">+420 776 690 507</a>.
      </p>

      <div className="buttons">
        <Link href="/resume" className="button is-dark">
          Resume
        </Link>
        <a href="mailto:iam@mike-le.info" className="button is-dark is-outlined">
          Email me
        </a>
        <a
          href="https://www.linkedin.com/in/iammikele/"
          className="button is-dark is-outlined"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}
