import type { Metadata } from "next";
import {
  education,
  skills,
  workHistory,
  type Job,
} from "../content/resumeContent";

export const metadata: Metadata = {
  title: "Mike Le - Resume",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="title is-5 has-text-weight-semibold resume-section-title">
      {children}
    </h3>
  );
}

function EntryTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="has-text-weight-medium mb-1">
      <span className="title-highlight has-background-dark fancy-title">
        {children}
      </span>
    </p>
  );
}

function PointList({ points }: { points: string[] }) {
  return (
    <ul className="resume-list mb-3">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

function JobEntry({ job }: { job: Job }) {
  return (
    <div className="columns resume-entry">
      <div className="column is-3">
        <p className="has-text-grey">{job.period}</p>
      </div>
      <div className="column">
        <EntryTitle>{job.role}</EntryTitle>
        <p className="has-text-grey mb-3">{job.company}</p>
        <p className="mb-2">{job.summary}</p>
        {job.points.length > 0 && <PointList points={job.points} />}
        {job.projects?.map((project) => (
          <div key={project.name} className="mb-4">
            <p className="has-text-weight-semibold">{project.name}</p>
            <p className="mb-2">{project.summary}</p>
            <PointList points={project.points} />
          </div>
        ))}
        <p className="is-size-7 has-text-grey">{job.stack.join(" · ")}</p>
      </div>
    </div>
  );
}

export default function HireMe() {
  return (
    <section className="section resume-page">
      <div className="container is-max-desktop">
        <header className="mb-6">
          <h2 className="title is-3 has-text-weight-normal">
            <span className="title-highlight has-background-dark fancy-title">
              Mike Le
            </span>
          </h2>
          <p className="subtitle is-5 mb-4">Frontend / Fullstack Developer</p>
          <p className="resume-contact">
            iam@mike-le.info | +420 776 690 507 | mike-le.info |
            linkedin.com/in/iammikele
          </p>
          <div className="buttons">
            <a
              className="button is-link"
              href="https://eatwithmikele-bucket.s3.eu-central-1.amazonaws.com/Mike_Le_Resume_2024.pdf"
              download="Mike Le Resume.pdf"
              target="_blank"
            >
              Download CV
            </a>
            <a
              className="button is-link is-outlined"
              href="https://eatwithmikele-bucket.s3.eu-central-1.amazonaws.com/Mike+Le+Reference+Letter.pdf"
              download="Mike Le Reference Letter.pdf"
              target="_blank"
            >
              Reference letter
            </a>
          </div>
        </header>

        <SectionTitle>Experience</SectionTitle>
        {workHistory.map((job) => (
          <JobEntry key={job.company} job={job} />
        ))}

        <SectionTitle>Skills</SectionTitle>
        {skills.map(({ group, items }) => (
          <div key={group} className="columns resume-entry resume-skill">
            <div className="column is-3">
              <p className="has-text-grey">{group}</p>
            </div>
            <div className="column">
              <p>{items.join(", ")}</p>
            </div>
          </div>
        ))}

        <SectionTitle>Education</SectionTitle>
        <div className="columns resume-entry">
          <div className="column is-3">
            <p className="has-text-grey">{education.period}</p>
          </div>
          <div className="column">
            <EntryTitle>{education.degree}</EntryTitle>
            <p className="has-text-grey mb-3">{education.school}</p>
            <p>{education.summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
