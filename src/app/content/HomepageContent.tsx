import Link from "next/link";

export default function HomepageContent() {
  return (
    <div className="column is-6 is-offset-1">
      <p className="title is-2 is-spaced has-text-weight-normal">
        <span className="title-highlight has-background-dark fancy-title">
          Hello There!
        </span>
      </p>

      <p className="subtitle is-5">
        You&apos;ve likely found your way here via my resume or LinkedIn profile. If
        so, welcome to my little corner of the internet! And good timing,
        because{" "}
        <span className="title-highlight has-background-dark">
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
        If you still need a human in the loop, my{" "}
        <Link href="/resume">
          <span className="title-highlight has-background-dark">resume</span>
        </Link>{" "}
        is right here and I&apos;d love to hear from you. You can reach me at{" "}
        <a href="mailto:iam@mike-le.info">
          <span className="title-highlight has-background-dark fancy-title">
            iam@mike-le.info
          </span>
        </a>{" "}
        or{" "}
        <a href="tel:+420776690507">
          <span className="title-highlight has-background-dark fancy-title">
            +420 776 690 507
          </span>
        </a>
      </p>

      {/*
        <p className="subtitle is-5">
        Right now, I&apos;m planning my &lsquo;great escape&lsquo; from the
        all-consuming, yet rewarding world of full-time parenting.{" "}
        <span className="title-highlight has-background-dark">
          I&apos;m on the hunt for a job!
        </span>{" "}
        You&apos;ve likely found your way here via my resume or LinkedIn
        profile, and if so, welcome to my little corner of the internet!
      </p>

      <p className="subtitle is-5">
        Parenting has been my full-time gig for last {diffMonths} months and{" "}
        {remainingDays} days, and while it&apos;s been fulfilling, I&apos;m
        ready to swap diaper changes for code changes, and playdates for team
        meetings.
      </p>

      <p className="subtitle is-5">
        If you&apos;re curious to know more about my professional journey, my{" "}
        <Link href="/resume">
          <span className="title-highlight has-background-dark">resume</span>
        </Link>
        and{" "}
        <Link href="/hire-me">
          {" "}
          <span className="title-highlight has-background-dark">
            cover letter
          </span>
        </Link>{" "}
        are readily available for you to peruse. And if my profile sparks your
        interest, I&apos;d love to hear from you. Please feel free to reach out
        and contact me. I&apos;m always up for a chat, especially if it&apos;s
        about exciting new job opportunities!
      </p>

        <p className="subtitle is-5">
        For a deeper insight into my thoughts and experiences, feel free to
        check out my blog about tech insights, which is currently empty, because
        I just build this website. But worry not for I shall add content one
        day.
      </p> */}
    </div>
  );
}
