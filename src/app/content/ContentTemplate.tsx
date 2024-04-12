import { TimelineItem } from "@/components/TimelineItem";

type ListItem = {
  title: string;
  description: string;
};

type JobInfo = {
  company: string;
  jobTitle: string;
  timeline: string;
};

type jobData = {
  jobInfo: JobInfo;
  description: string;
  listItems: ListItem[];
  conclusion: string;
  skillTags: string[];
};

type ContentTemplateProps = {
  content: jobData;
};

const ContentTemplate: React.FC<ContentTemplateProps> = ({ content }) => {
  const { jobInfo, listItems, skillTags, description, conclusion } = content;
  return (
    <div className="container mt-7">
      <div className="columns left-border-timeline">
        <TimelineItem {...jobInfo} />
        <div
          className="column is-8
            "
        >
          <p className="subtitle is-5">{description}</p>

          <ul className="resume-list">
            {listItems.map((item, index) => (
              <li key={index}>
                <p className="subtitle is-5">
                  <span className="title-highlight has-background-dark">
                    {item.title}
                  </span>
                  {item.description}
                </p>
              </li>
            ))}
          </ul>

          <p className="subtitle is-5 mt-4">{conclusion}</p>
          <div className="container">
            {skillTags.map((tag) => (
              <span key={tag} className="tag is-info mr-2 mt-2">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentTemplate;
