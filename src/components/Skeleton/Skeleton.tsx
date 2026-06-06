import './Skeleton.scss';

export const Skeleton = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-img" />
      <div className="skeleton-line" />
      <div className="skeleton-line short" />
    </div>
  );
};
export default Skeleton;