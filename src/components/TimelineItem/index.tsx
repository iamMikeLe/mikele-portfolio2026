type TimelineItemProps = {
  company: string;
  jobTitle: string;
  timeline: string;
};

export const TimelineItem: React.FC<TimelineItemProps> = ({
  company,
  jobTitle,
  timeline,
}) => (
  <div className="column is-4">
    <p className="title is-4 has-text-weight-normal mb-0">
      <span className="title-highlight has-background-dark fancy-title">
        {company}
      </span>
    </p>
    <p className="title is-4 has-text-weight-normal mb-0">
      <span className="title-highlight has-background-dark">{jobTitle}</span>
    </p>
    <p className="title is-6 has-text-weight-normal mb-6">
      <span>{timeline}</span>
    </p>
  </div>
);
