import './Loading.css';

function Loading({ label = 'Loading…' }) {
  return (
    <div className="Loading" role="status" aria-live="polite">
      <span className="Loading__spinner" aria-hidden="true" />
      <span className="Loading__label">{label}</span>
    </div>
  );
}

export default Loading;
