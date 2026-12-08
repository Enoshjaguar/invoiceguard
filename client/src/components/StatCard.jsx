
function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <Icon size={20} />
      </div>

      <h2>{value}</h2>

      <small>{description}</small>
    </div>
  );
}

export default StatCard;
