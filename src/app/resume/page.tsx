import CardWrapper from "@/components/CardWrapper";
import SkillProgressBar from "@/components/skillProgressBar/SkillProgressBar";
import ContentTemplate from "../content/ContentTemplate";
import { education, workHistory } from "../content/resumeContent";

const frontEndSkills = [
  { title: "JavaScript", value: 95 },
  { title: "ReactJS", value: 95 },
  { title: "Redux", value: 90 },
  { title: "Next.JS", value: 85 },
  { title: "GraphQL", value: 86 },
];

const backEndSkills = [
  { title: "NodeJS", value: 65 },
  { title: "ExpressJS", value: 60 },
  { title: "MongoDB", value: 58 },
  { title: "Mongoose", value: 50 },
  { title: "REST API/GraphQL", value: 70 },
];

const languages = [
  { title: "English", value: 95 },
  { title: "Czech", value: 95 },
  { title: "Vietnamese", value: 90 },
  { title: "German", value: 50 },
];

export default function HireMe() {
  return (
    <>
      <section className="section">
        <div className="section-heading has-text-centered">
          <h3 className="title is-3 has-text-weight-normal">
            <span className="title-highlight has-background-dark fancy-title">
              Mike Le
            </span>
          </h3>
          <h4 className="subtitle is-5">
            <span className="title-highlight has-background-dark">
              Frontend / Fullstack Developer
            </span>
          </h4>
          <div className="is-flex is-justify-content-center my-1">
            <a
              href="https://eatwithmikele-bucket.s3.eu-central-1.amazonaws.com/Mike_Le_Resume_2024.pdf"
              download="Mike Le Resume.pdf"
              target="_blank"
            >
              <button className="button is-link ml-1">Download CV</button>
            </a>
            <a
              href="https://eatwithmikele-bucket.s3.eu-central-1.amazonaws.com/Mike+Le+Reference+Letter.pdf"
              download="Mike Le Reference Letter.pdf"
              target="_blank"
            >
              <button className="button is-link ml-1">
                Download Ref. letter
              </button>
            </a>
          </div>
        </div>
        <div className="container">
          <div className="columns has-same-height is-gapless">
            <CardWrapper title="Front-End">
              {frontEndSkills.map((skill) => (
                <SkillProgressBar key={skill.title} {...skill} />
              ))}
            </CardWrapper>

            <CardWrapper title="Back-End">
              {backEndSkills.map((skill) => (
                <SkillProgressBar key={skill.title} {...skill} />
              ))}
            </CardWrapper>

            <CardWrapper title="Languages">
              {languages.map((skill) => (
                <SkillProgressBar key={skill.title} {...skill} />
              ))}
            </CardWrapper>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading has-text-centered">
          <h3 className="title is-3 has-text-weight-normal">
            <span className="title-highlight has-background-dark fancy-title">
              My Journey
            </span>
          </h3>
        </div>
        {workHistory.map((job) => (
          <ContentTemplate key={job.jobInfo.company} content={job} />
        ))}
      </section>
      <section className="section">
        <div className="section-heading has-text-centered">
          <h3 className="title is-3 has-text-weight-normal">
            <span className="title-highlight has-background-dark fancy-title">
              Education
            </span>
          </h3>
        </div>
        <ContentTemplate content={education} />
      </section>
    </>
  );
}
