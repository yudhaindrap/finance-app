
import { Link, useLocation } from "react-router-dom";
import {
  BarChart3,
  Home,
  LogIn,
  Menu,
  Moon,
  Settings,
  Sun,
  UserPlus,
  X
} from "lucide-react";
import { useState } from "react";

export default function AppShell({ children, user, guest = false }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(
    () => localStorage.getItem("finoraTheme") === "dark"
  );

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("finoraTheme", next ? "dark" : "light");
    document.body.classList.toggle("dark-mode", next);
  };

  const links = guest
    ? [
      {
        to: "/guest",
        label: "Dashboard",
        icon: Home
      }
    ]
    : [
      {
        to: "/dashboard",
        label: "Dashboard",
        icon: Home
      },
      {
        to: "/profilepage",
        label: "Profil",
        icon: Settings
      }
    ];

  return (
    <div className="app-shell">
      <aside
        className={`sidebar ${mobileOpen ? "sidebar-open" : ""
          }`}
      >
        <div className="brand">
          <div className="brand-mark">
            <BarChart3 size={20} />
          </div>
          <span>Finora</span>
        </div>

        <nav className="nav-list">
          {links.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={`nav-link ${location.pathname === to ? "active" : ""
                }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          {guest ? (
            <Link
              className="button button-primary button-full"
              to="/register"
            >
              <UserPlus size={17} />
              Buat akun
            </Link>
          ) : (
            <button
              className="button button-secondary button-full"
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/login";
              }}
            >
              <LogIn size={17} />
              Keluar
            </button>
          )}
        </div>
      </aside>

      {mobileOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Tutup menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            aria-label="Buka menu"
            onClick={() => setMobileOpen(true)}
          >
            {mobileOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>

          <div>
            <p className="eyebrow">
              {guest
                ? "Mode tamu"
                : "Ruang keuangan pribadi"}
            </p>

            <h1>
              {location.pathname === "/profilepage"
                ? "Pengaturan profil"
                : "Dashboard"}
            </h1>
          </div>

          <div className="topbar-user">
            {guest ? "Tamu" : (user?.name || "Pengguna")}

            <button
              className="icon-button"
              onClick={toggleTheme}
              aria-label="Ubah tema"
            >
              {dark ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>
          </div>
        </header>

        <div className="content-area">
          {children}
        </div>
      </main>
    </div>
  );
}
