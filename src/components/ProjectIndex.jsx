const pad = (n) => String(n).padStart(2, '0');

export default function ProjectIndex({ projects, onOpen }) {
  return (
    <div className="index" role="table" aria-label="Project index">
      <div className="index__row index__row--head caps mute" role="row">
        <span role="columnheader">No.</span>
        <span role="columnheader">Project</span>
        <span role="columnheader">Client</span>
        <span role="columnheader">Role</span>
        <span role="columnheader">Year</span>
      </div>
      {projects.map((p, i) => (
        <button
          key={p.id}
          type="button"
          role="row"
          className="index__row index__row--item"
          onClick={() => onOpen(p.id)}
        >
          <span className="caps mute" role="cell">{pad(i + 1)}</span>
          <span className="index__title" role="cell">{p.title}</span>
          <span className="caps" role="cell">{p.client}</span>
          <span className="caps mute" role="cell">{[p.category, ...p.roles].join(', ')}</span>
          <span className="caps mute" role="cell">{p.year}</span>
        </button>
      ))}
    </div>
  );
}
