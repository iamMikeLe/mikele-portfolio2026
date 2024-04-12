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
        You&apos;ve likely found your way here via my resume or LinkedIn
        profile, and if so, welcome to my little corner of the internet!
        Unfortunatelly for you, I already found a new job and I am not looking
        for new possition Right now. But hey, let's keep in touch as we never
        know what the future holds.
      </p>

      <p className="subtitle is-5">
        Until then, you can check my{" "}
        <Link href="https://eatwith.mike-le.info/" target="_blank">
          <span className="title-highlight has-background-dark">
            hobby project
          </span>
        </Link>{" "}
        that I am building in a very slow pace. It's build using PWA so you can
        install it on your phone device. It's a simple tool to keep track of
        what you can cook so that when you go home from work and have no idea
        what to cook, you can check your list of meals that you added to your
        list as food you know how to cook. You can also check what others know
        how to cook and add them to your list of favorites.{" "}
        <span className="title-highlight has-background-dark">
          Keep in mind that it is work in progress!
        </span>{" "}
      </p>

      <p className="subtitle is-5">
        I plan to expand the app with the options to contact the owner to
        request recipe, macro tracking, cook week planner, shopping list base on
        selected meals. Favorite places you eat at and more.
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
