import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import QRCode from "react-qr-code";

import "./App.css";
import MenuSection from "./components/MenuSection";
import { useEffect, useState } from "react";

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="menu-icon">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function MenuPage() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);

  const showLogo = params.get("logo") !== "0";
  const showQR = params.get("qr") !== "0";
  const showFooter = params.get("footer") !== "0";

  /* =========================
     DATOS - Se carga desde public/datos.json
  ========================= */
  const [menuData, setMenuData] = useState(null);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("todos");

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch("/datos.json");
        if (!response.ok) throw new Error("Error cargando datos");
        const data = await response.json();
        setMenuData(data);
      } catch (err) {
        console.error("Error:", err);
        setError("No se pudieron cargar los datos del menú");
      }
    };

    loadData();
  }, []);

  /* =========================
     RESPONSIVE
  ========================= */
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const handleChange = (e) => {
      setIsMobile(e.matches);
    };

    // valor inicial
    setIsMobile(mediaQuery.matches);

    // escuchar cambios
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Mientras se cargan los datos
  if (!menuData) {
    return (
      <div className="loading-screen" role="main" aria-label="Menú principal">
        <div className="menu-encabezado">
          {error ? (
            <p style={{ color: "#ff6b6b", fontSize: "18px" }}>⚠️ {error}</p>
          ) : (
            <p style={{ color: "#ffc107", fontSize: "18px" }}>
              ⏳ Cargando menú...
            </p>
          )}
        </div>
      </div>
    );
  }

  const { menu, qr, footer } = menuData;
  const categories = [...menu.left, ...menu.right];
  const normalizedQuery = query.toLowerCase().trim();
  const filteredCategories = categories
    .filter((section) => activeCategory === "todos" || section.id === activeCategory)
    .map((section) => ({
      ...section,
      items: normalizedQuery
        ? section.items.filter((item) =>
            `${item.name || ""} ${item.label || ""} ${(item.subtitle || []).join(" ")}`
              .toLowerCase()
              .includes(normalizedQuery),
          )
        : section.items,
    }))
    .filter((section) => !normalizedQuery || section.items.length > 0);

  const renderColumn = (column) =>
    filteredCategories
      .filter((section) => column.some((item) => item.id === section.id))
      .map((section) => <MenuSection section={section} key={section.id} />);

  return (
    <div
      id="menu-pdf"
      role="main"
      aria-label="Menú principal"
    >
      <div className="nuevo-page-surface">
        {/* LOGO */}
        {showLogo && (
          <div className="menu-encabezado" role="banner">
            <img
              src="/BG.svg"
              alt="Logo de Brother's Grill - Grill Boy"
              className="menu-logo"
            />
            <div className="linea" aria-hidden="true"></div>
          </div>
        )}

        <section className="nuevo-menu-shell" id="menu" aria-labelledby="nuestro-menu-titulo">
        <div className="nuevo-menu-intro">
          <div>
            <p className="nuevo-eyebrow">NUESTRO MENÚ</p>
            <h2 id="nuestro-menu-titulo">Elige tu antojo</h2>
          </div>
          <p>Todo se prepara al momento<br />con ingredientes que se notan.</p>
        </div>

        <div className="nuevo-controls">
          <label className="nuevo-search-box">
            <SearchIcon />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar en el menú"
              aria-label="Buscar en el menú"
            />
          </label>
          <div className="nuevo-category-tabs" role="tablist" aria-label="Categorías del menú">
            <button className={activeCategory === "todos" ? "active" : ""} onClick={() => setActiveCategory("todos")} role="tab" aria-selected={activeCategory === "todos"}>TODO</button>
            {categories.map((category) => (
              <button key={category.id} className={activeCategory === category.id ? "active" : ""} onClick={() => setActiveCategory(category.id)} role="tab" aria-selected={activeCategory === category.id}>{category.title}</button>
            ))}
          </div>
        </div>

        <div className="nuevo-menu-grid" role="navigation" aria-label="Secciones del menú">
          {isMobile ? (
            <div className="nuevo-menu-column">{renderColumn(categories)}</div>
          ) : (
            [menu.left, menu.right].map((column, colIndex) => (
              <div className="nuevo-menu-column" key={colIndex}>{renderColumn(column)}</div>
            ))
          )}
        </div>
        {filteredCategories.length === 0 && <p className="nuevo-empty-state">No encontramos platillos con esa búsqueda.</p>}
        </section>

        {/* QR */}
        {showQR && (
          <div
            className="menu-qrs"
            role="region"
            aria-label="Códigos QR para acceso rápido"
          >
            {[qr.menu, qr.order].map((item, i) => (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="qr-box qr-button"
                aria-label={item.label}
              >
                <QRCode
                  value={item.url}
                  size={120}
                  bgColor="transparent"
                  fgColor="#171717"
                  title={`Código QR para ${item.label}`}
                />

                <div className="qr-label">{item.label}</div>
                <div className="qr-desc">{item.description}</div>
                <div className="qr-desc qr-cta">👆 Toca aquí para abrir</div>
              </a>
            ))}
          </div>
        )}

        {/* FOOTER */}
        {showFooter && (
          <footer className="menu-footer" role="contentinfo">
            <div
              className="footer-payments"
              aria-label="Métodos de pago aceptados"
            >
              {footer.payments.map((p, i) => (
                <span key={i}>{p}</span>
              ))}
            </div>

            <div className="footer-notes" aria-label="Notas adicionales">
              {footer.notes.map((n, i) => (
                <span key={i}>
                  {n}
                  {footer.notes.length > 0 ? "*" : ""}
                </span>
              ))}
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}

/* =========================
   APP
========================= */
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/menu" />} />
      <Route path="/menu" element={<MenuPage />} />
    </Routes>
  );
}

export default App;
