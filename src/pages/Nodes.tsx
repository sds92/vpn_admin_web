import { useEffect, useState } from "react";
import { api, Node } from "../api";

export default function Nodes() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [form, setForm] = useState({
    name: "",
    host: "",
    country: "NL",
    reality_public_key: "",
    reality_short_id: "",
  });

  function load() {
    api.nodes().then(setNodes);
  }

  useEffect(load, []);

  async function create() {
    await api.createNode({
      ...form,
      port: 443,
      protocol: "vless_reality",
      reality_dest: "www.microsoft.com:443",
      reality_server_names: "www.microsoft.com,microsoft.com",
    });
    setForm({ name: "", host: "", country: "NL", reality_public_key: "", reality_short_id: "" });
    load();
  }

  return (
    <div>
      <h1 style={{ marginBottom: "1rem" }}>VPN-ноды</h1>
      <div className="card" style={{ marginBottom: "1rem", display: "grid", gap: "0.5rem" }}>
        <h3>Добавить ноду</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "0.5rem" }}>
          <input placeholder="Название" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Host / IP" value={form.host} onChange={(e) => setForm({ ...form, host: e.target.value })} />
          <input placeholder="Страна" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
          <input placeholder="Reality Public Key" value={form.reality_public_key} onChange={(e) => setForm({ ...form, reality_public_key: e.target.value })} />
          <input placeholder="Short ID" value={form.reality_short_id} onChange={(e) => setForm({ ...form, reality_short_id: e.target.value })} />
        </div>
        <button onClick={create} style={{ width: "fit-content" }}>Добавить</button>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Название</th>
              <th>Host</th>
              <th>Статус</th>
              <th>Health</th>
              <th>Юзеры</th>
              <th>Reality dest</th>
            </tr>
          </thead>
          <tbody>
            {nodes.map((n) => (
              <tr key={n.id}>
                <td>{n.name} ({n.country})</td>
                <td>{n.host}:{n.port}</td>
                <td><span className="badge">{n.status}</span></td>
                <td>{n.health_score.toFixed(0)}%</td>
                <td>{n.current_users}/{n.max_users}</td>
                <td style={{ fontSize: "0.8rem" }}>{n.reality_dest}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
