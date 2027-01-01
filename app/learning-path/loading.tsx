export default function LearningPathLoading() {
  return (
    <div
      className="skeleton-wrap"
      aria-busy="true"
      aria-label="Loading learning path"
    >
      <div className="skeleton-line skeleton-title" />
      <div className="skeleton-line skeleton-sub" />
      <div className="skeleton-card" />
      <div className="skeleton-card" />
    </div>
  );
}
