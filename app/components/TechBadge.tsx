export default function TechBadge({
  item,
}: {
  item: { name: string; icon: string };
}) {
  return (
    <span className="tech-badge">
      <img
        className={item.name === "Scrapling" ? "scrapling" : undefined}
        src={"/icons/skills/" + item.icon}
        alt=""
        width="17"
        height="17"
      />
      {item.name}
    </span>
  );
}
