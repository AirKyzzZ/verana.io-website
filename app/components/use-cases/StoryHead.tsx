import "./story.css";

export function StoryHead({
  title,
  today,
  cast,
  className = "",
}: {
  title: string;
  today: string;
  cast: string;
  className?: string;
}) {
  return (
    <div className={`ucp-head ${className}`}>
      <h2 className="display ucp-title">{title}</h2>
      <div className="ucp-lead">
        <p className="ucp-today">{today}</p>
        <p className="ucp-cast">{cast}</p>
      </div>
    </div>
  );
}
