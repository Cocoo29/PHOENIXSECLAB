import "./StatCard.css";

interface StatCardProps {
  icon: string;
  value: string;
  title: string;
  subtitle: string;
}

function StatCard({
  icon,
  value,
  title,
  subtitle,
}: StatCardProps) {
  return (
    <article className="statCard">
      <div className="statCard__icon">{icon}</div>

      <h2>{value}</h2>

      <h3>{title}</h3>

      <p>{subtitle}</p>
    </article>
  );
}

export default StatCard;