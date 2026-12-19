import "./StatCard.scss";

function StatCard({ title, value, percentage, icon: Icon, color, bgColor }) {
  return (
    <div className="stat-card">
      <div className="stat-card__top">
        <div>
          <p className="stat-card__title">{title}</p>

          <h2 className="stat-card__value">{value}</h2>
        </div>

        <div
          className="stat-card__icon"
          style={{
            color: color,
            backgroundColor: bgColor,
          }}
        >
          <Icon size={22} />
        </div>
      </div>

      <div className="stat-card__footer">
        <span className="stat-card__growth">↑ {percentage}</span>

        <span className="stat-card__period">vs last month</span>
      </div>
    </div>
  );
}

export default StatCard;
