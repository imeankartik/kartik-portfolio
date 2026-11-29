import MediaFrame from './MediaFrame';

const pad = (n) => String(n).padStart(2, '0');

export default function ProjectCard({ project, index, hovering, onOpen, onEnter, onLeave, onMove }) {
  const { title, category, roles, year, description, size } = project;
  return (
    <article
      className={`card card--${size}`}
      onMouseEnter={(e) => onEnter(project.id, e)}
      onMouseLeave={onLeave}
      onMouseMove={onMove}
    >
      <button
        type="button"
        className="card__media"
        onClick={() => onOpen(project.id)}
        onFocus={() => onEnter(project.id)}
        onBlur={onLeave}
        aria-label={`Play ${title}`}
      >
        <MediaFrame
          src={project.src}
          poster={project.poster}
          tone={project.tone}
          label="Placeholder video"
          playing={hovering}
        />
      </button>

      <div className="card__caption">
        <h3 className="card__title caps">{pad(index + 1)} / {title}</h3>
        <div className="card__meta">
          <ul className="card__roles caps mute">
            <li>{category}</li>
            {roles.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <span className="card__year caps mute">{year}</span>
        </div>
        <p className="card__desc mute">{description}</p>
      </div>
    </article>
  );
}
