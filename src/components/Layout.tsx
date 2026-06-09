import { NavLink, Outlet } from "react-router-dom";
import { clearToken } from "../api";
import { useNavigate } from "react-router-dom";

export default function Layout() {
  const navigate = useNavigate();

  function logout() {
    clearToken();
    navigate("/login");
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2 style={{ marginBottom: "1.5rem", fontSize: "1.1rem" }}>ShieldVPN</h2>
        <nav>
          <NavLink to="/" end>
            Дашборд
          </NavLink>
          <NavLink to="/users">Пользователи</NavLink>
          <NavLink to="/nodes">Ноды</NavLink>
          <NavLink to="/plans">Тарифы</NavLink>
        </nav>
        <button style={{ marginTop: "2rem", width: "100%" }} onClick={logout}>
          Выйти
        </button>
      </aside>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
