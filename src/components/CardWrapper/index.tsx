type CardWrapperProps = {
  title: string;
  children: React.ReactNode;
};

export default function CardWrapper({
  title,
  children,
}: CardWrapperProps): JSX.Element {
  return (
    <div className="column mx-4">
      <div className="card">
        <div className="card-content skills-content">
          <h3 className="title is-4">{title}</h3>
          <div className="content">{children}</div>
        </div>
      </div>
    </div>
  );
}
