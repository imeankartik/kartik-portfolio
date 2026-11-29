export default function Toast({ show, children }) {
  return (
    <div className={`toast${show ? ' is-on' : ''}`} role="status" aria-live="polite">
      {show ? children : ''}
    </div>
  );
}
