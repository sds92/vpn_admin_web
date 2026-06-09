import { useEffect, useState } from "react";
import { api, formatBytes, User } from "../api";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [email, setEmail] = useState("");

  function load() {
    api.users().then((r) => {
      setUsers(r.items);
      setTotal(r.total);
    });
  }

  useEffect(load, []);

  async function create() {
    if (!email) return;
    await api.createUser({ email });
    setEmail("");
    load();
  }

  return (
    <div>
      <h1 style={{ marginBottom: "1rem" }}>Пользователи ({total})</h1>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <input placeholder="Email нового пользователя" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button onClick={create}>Создать</button>
      </div>
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Email / TG</th>
              <th>UUID</th>
              <th>Статус</th>
              <th>Трафик</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.email || u.telegram_id || u.username || "—"}</td>
                <td style={{ fontSize: "0.75rem", fontFamily: "monospace" }}>{u.vless_uuid.slice(0, 8)}…</td>
                <td><span className="badge">{u.status}</span></td>
                <td>
                  {formatBytes(u.traffic_used_bytes)}
                  {u.traffic_limit_bytes ? ` / ${formatBytes(u.traffic_limit_bytes)}` : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
