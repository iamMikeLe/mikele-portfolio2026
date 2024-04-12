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
        You've likely found your way here via my resume or LinkedIn profile. If
        so, welcome to my little corner of the internet! Unfortunately for you,
        I've already secured a new job and am not currently seeking new
        positions. But hey, let's keep in touch - we never know what the future
        holds.
      </p>

      <p className="subtitle is-5">
        In the meantime, you can check out my{" "}
        <Link href="https://eatwith.mike-le.info/" target="_blank">
          <span className="title-highlight has-background-dark">
            hobby project
          </span>
        </Link>{" "}
        which I am developing at a leisurely pace. It's built using PWA
        technology, so you can install it on your mobile device. It's a simple
        tool to keep track of meals you can prepare. So, when you come home from
        work and have no idea what to cook, you can check your list of meals
        that you've added as dishes you know how to prepare. You can also see
        what others know how to cook and add them to your list of favorites.{" "}
        <span className="title-highlight has-background-dark">
          Please keep in mind that it is a work in progress!
        </span>{" "}
      </p>

      <p className="subtitle is-5">
        I plan to expand the app with features such as the ability to contact
        the owner to request a recipe, macro tracking, a weekly meal planner, a
        shopping list based on selected meals, and a list of your favorite
        places to eat, among other things.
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
