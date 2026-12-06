import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cover letter",
  description: "Why Mike Le enjoys building software, and what he would bring to your team.",
};

export default function MyJourney() {
  return (
    <section className="section">
      <div className="section-heading has-text-centered">
        <h1 className="title is-3 has-text-weight-normal">Why Me?</h1>
      </div>

      <div className="container">
        <div className="columns">
          <div className="column is-12 cover-letter">
            <p className="subtitle is-5">
              Thanks for taking the time to read this. I&apos;ll keep it short, since you probably
              have a stack of these to get through. Your resume pile doesn&apos;t need another list
              of my skills, so here&apos;s a bit about who I am.
            </p>

            <p className="subtitle is-5 mt-4">
              I like building software, but it&apos;s not my whole life. I have kids, which is{" "}
              delightful chaos, I play soccer with friends, and I like getting outside. I also sing,
              enthusiastically. Whether it&apos;s any good isn&apos;t covered by my warranty. And I
              enjoy a good debate about the purpose of life and why people believe what they
              believe, so consider yourself warned.
            </p>

            <p className="subtitle is-5 mt-4">
              I think that&apos;s why I like this job. Good software takes a boring task off
              someone&apos;s plate, like sorting out their finances, queuing to order food or making
              sense of a pile of data, so they can go and do something they care about.{" "}
              <span className="title-highlight has-background-dark fancy-title">
                That&apos;s the kind of software I&apos;d like to build.
              </span>
            </p>

            <p className="subtitle is-5 mt-4">
              I&apos;ve been doing this for over ten years, mostly on the frontend with some backend
              along the way. I&apos;ve seen what bad estimates and tight deadlines do to a codebase,
              I&apos;ve been laid off when a startup wound down, and I&apos;ve been through
              management changes and the COVID years. I&apos;ve also made my share of mistakes. I
              learned something from all of it, and I know I still have plenty to learn, ideally on
              your team.
            </p>

            <p className="subtitle is-5 mt-4">
              And since everyone says they &quot;use AI&quot; now: if you&apos;d like to see how I
              actually work with AI agents, my{" "}
              <a
                className="text-link"
                href="https://github.com/iamMikeLe"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>{" "}
              has a few projects built that way.
            </p>

            <p className="subtitle is-5 mt-4">
              If you made it this far, we&apos;ll probably get along. You can reach me at{" "}
              <a className="text-link" href="mailto:iam@mike-le.info">
                iam@mike-le.info
              </a>{" "}
              |{" "}
              <a className="text-link" href="tel:+420776690507">
                +420 776 690 507
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
