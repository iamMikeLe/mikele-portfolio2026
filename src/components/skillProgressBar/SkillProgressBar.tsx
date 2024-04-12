type ProgressBarProps = { title: string; value: number };

export default function SkillProgressBar({ title, value }: ProgressBarProps) {
  return (
    <article className="media">
      <div className="media-content">
        <div className="content">
          <p>
            <strong>{title}</strong>
            <br />
            <progress
              className="progress is-info"
              value={value}
              max="100"
            ></progress>
          </p>
        </div>
      </div>
    </article>
  );
}
