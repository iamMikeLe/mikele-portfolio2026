import type { Metadata } from "next";
import { education, skills, workHistory, type Job } from "../content/resumeContent";
import PrintButton from "./PrintButton";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Mike Le's resume: fullstack developer in Prague with over ten years of experience, mostly frontend.",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="title is-5 has-text-weight-semibold resume-section-title">{children}</h3>;
}

function EntryTitle({ children }: { children: React.ReactNode }) {
  return <p className="has-text-weight-semibold mb-1">{children}</p>;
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
        <p className="has-text-grey mb-3">
          {job.company}
          {job.referenceLetter && (
            <a
              className="resume-reference"
              href={job.referenceLetter}
              download="Mike Le Reference Letter.pdf"
              target="_blank"
            >
              Read my reference letter ↗
            </a>
          )}
        </p>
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
            <span className="title-highlight has-background-dark fancy-title">Mike Le</span>
          </h2>
          <p className="subtitle is-5 mb-4">Fullstack Developer · Prague, Czech Republic</p>
          <p className="resume-contact">
            iam@mike-le.info | +420 776 690 507 | mike-le.info |{" "}
            <a href="https://www.linkedin.com/in/iammikele/">linkedin.com/in/iammikele</a> |{" "}
            <a href="https://github.com/iamMikeLe">github.com/iamMikeLe</a>
          </p>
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
      <div className="buttons resume-actions">
        <PrintButton />
      </div>
    </section>
  );
}
