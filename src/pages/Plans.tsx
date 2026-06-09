import { useEffect, useState } from "react";
import { api, Plan } from "../api";

export default function Plans() {
  const [plans, setPlans] = useState<Plan[]>([]);

  useEffect(() => {
    api.plans().then(setPlans);
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: "1rem" }}>Тарифы</h1>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Название</th>
              <th>Цена</th>
              <th>Дней</th>
              <th>Трафик GB</th>
              <th>Активен</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.price_rub} ₽</td>
                <td>{p.duration_days}</td>
                <td>{p.traffic_limit_gb ?? "∞"}</td>
                <td>{p.is_active ? "✓" : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
