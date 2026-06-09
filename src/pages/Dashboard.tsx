import { useEffect, useState } from "react";
import { api, DashboardStats } from "../api";

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    api.dashboard().then(setStats).catch(console.error);
  }, []);

  if (!stats) return <p>Загрузка...</p>;

  const cards = [
    { label: "Пользователей", value: stats.total_users },
    { label: "Активных подписок", value: stats.active_subscriptions },
    { label: "Нод (активных)", value: `${stats.active_nodes} / ${stats.total_nodes}` },
    { label: "Трафик (TB)", value: stats.total_traffic_tb },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: "1.5rem" }}>Дашборд</h1>
      <div className="stats">
        {cards.map((c) => (
          <div key={c.label} className="card">
            <div className="stat-value">{c.value}</div>
            <div className="stat-label">{c.label}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3 style={{ marginBottom: "0.75rem" }}>Антиблокировка (РФ)</h3>
        <p style={{ color: "#9fb0c5", lineHeight: 1.6 }}>
          Используется VLESS + Reality (XTLS-Vision) — трафик маскируется под обычный HTTPS к
          разрешённым сайтам (Microsoft, Apple, Yandex). При блокировке IP система автоматически
          переключает на резервные ноды с высоким health score.
        </p>
      </div>
    </div>
  );
}
