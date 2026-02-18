import React, { useState } from "react";
import Notification from "./components/Notification";
import POSView from "./views/POSView";
import OrdersView from "./views/OrdersView";
import DashboardView from "./views/DashboardView";
import { formatDate } from "./utils/format";

export default function App() {
  const [view, setView] = useState("pos");
  const [orders, setOrders] = useState([]);
  const [notification, setNotification] = useState(null);

  const showNotif = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 2500);
  };

  const todayCount = orders.filter(
    (o) => o.time.toDateString() === new Date().toDateString()
  ).length;

  return (
    <div
      style={{
        fontFamily: "'Playfair Display', 'Georgia', serif",
        background: "#0d0d0d",
        minHeight: "100vh",
        color: "#f5efe6",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { height: -webkit-fill-available; }
        ::-webkit-scrollbar { width: 3px; height: 3px; }
        ::-webkit-scrollbar-track { background: #1a1a1a; }
        ::-webkit-scrollbar-thumb { background: #c9a84c; border-radius: 2px; }
        input, textarea, button { outline: none; -webkit-tap-highlight-color: transparent; }
        input:focus, textarea:focus { border-color: #c9a84c !important; }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes notifIn {
          from { opacity: 0; transform: translateY(-20px) translateX(-50%); }
          to { opacity: 1; transform: translateY(0) translateX(-50%); }
        }
        .touch-btn { -webkit-tap-highlight-color: transparent; user-select: none; touch-action: manipulation; }
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
        }
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
      `}</style>

      <Notification notification={notification} />

      {/* DESKTOP HEADER */}
      <header
        className="desktop-only"
        style={{
          background: "#111", borderBottom: "1px solid #1e1e1e",
          padding: "0 28px", display: "flex", alignItems: "center",
          justifyContent: "space-between", height: "60px",
          position: "sticky", top: 0, zIndex: 100, flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ fontSize: "26px" }}>☕</div>
          <div>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#c9a84c", letterSpacing: "2px" }}>BREWHAUS</div>
            <div style={{ fontSize: "9px", color: "#555", fontFamily: "'DM Sans', sans-serif", letterSpacing: "3px" }}>POINT OF SALE</div>
          </div>
        </div>
        <nav style={{ display: "flex", gap: "4px" }}>
          {[{ key: "pos", label: "🛒 Kasir" }, { key: "orders", label: "📋 Order" }, { key: "dashboard", label: "📊 Dashboard" }].map(({ key, label }) => (
            <button key={key} onClick={() => setView(key)} style={{
              padding: "8px 18px", borderRadius: "8px", border: "none",
              background: view === key ? "#c9a84c" : "transparent",
              color: view === key ? "#0d0d0d" : "#888",
              fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "13px", cursor: "pointer", transition: "all 0.2s",
            }}>{label}</button>
          ))}
        </nav>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#555" }}>{formatDate(new Date())}</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#444" }}>{todayCount} order hari ini</div>
        </div>
      </header>

      {/* MOBILE HEADER */}
      <header
        className="mobile-only"
        style={{
          background: "#111", borderBottom: "1px solid #1e1e1e",
          padding: "0 16px", display: "flex", alignItems: "center",
          justifyContent: "space-between", height: "52px",
          position: "sticky", top: 0, zIndex: 100, flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "22px" }}>☕</span>
          <div>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#c9a84c", letterSpacing: "2px" }}>BREWHAUS</div>
            <div style={{ fontSize: "8px", color: "#555", fontFamily: "'DM Sans', sans-serif", letterSpacing: "2px" }}>POINT OF SALE</div>
          </div>
        </div>
        <div style={{ textAlign: "right", fontFamily: "'DM Sans', sans-serif" }}>
          <div style={{ fontSize: "11px", color: "#555" }}>{new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</div>
          <div style={{ fontSize: "10px", color: "#c9a84c", fontWeight: 600 }}>{todayCount} order hari ini</div>
        </div>
      </header>

      {/* MAIN */}
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {view === "pos" && <POSView orders={orders} setOrders={setOrders} showNotif={showNotif} />}
        {view === "orders" && <OrdersView orders={orders} />}
        {view === "dashboard" && <DashboardView orders={orders} />}
      </div>

      {/* MOBILE BOTTOM NAV */}
      <nav
        className="mobile-only"
        style={{
          background: "#111", borderTop: "1px solid #1e1e1e",
          display: "flex", alignItems: "center", justifyContent: "space-around",
          height: "64px", position: "sticky", bottom: 0, zIndex: 100, flexShrink: 0,
        }}
      >
        {[
          { key: "pos", icon: "🛒", label: "Kasir" },
          { key: "orders", icon: "📋", label: "Order" },
          { key: "dashboard", icon: "📊", label: "Laporan" },
        ].map(({ key, icon, label }) => (
          <button key={key} className="touch-btn" onClick={() => setView(key)} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", gap: "2px", background: "none", border: "none",
            color: view === key ? "#c9a84c" : "#555", cursor: "pointer",
            padding: "8px 0", transition: "color 0.2s", position: "relative",
          }}>
            {key === "orders" && todayCount > 0 && view !== "orders" && (
              <span style={{
                position: "absolute", top: "6px", right: "calc(50% - 20px)",
                background: "#c9a84c", color: "#0d0d0d", borderRadius: "100px",
                fontSize: "9px", fontWeight: 700, padding: "1px 5px",
                fontFamily: "'DM Sans', sans-serif",
              }}>{todayCount}</span>
            )}
            <span style={{ fontSize: "22px", lineHeight: 1 }}>{icon}</span>
            <span style={{ fontSize: "10px", fontFamily: "'DM Sans', sans-serif", fontWeight: view === key ? 600 : 400 }}>{label}</span>
            <div style={{
              width: "4px", height: "4px", borderRadius: "50%", background: "#c9a84c",
              opacity: view === key ? 1 : 0, transition: "opacity 0.2s",
            }} />
          </button>
        ))}
      </nav>
    </div>
  );
}
