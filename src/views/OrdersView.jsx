import React, { useState } from "react";
import { formatRupiah, formatTime } from "../utils/format";

export default function OrdersView({ orders }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = orders.filter((o) => {
    const matchFilter = filter === "All" || o.status === filter;
    const matchSearch = !search ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.table.includes(search) ||
      o.customer.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div style={{ flex: 1, overflow: "auto", padding: "16px" }}>
      {/* Header */}
      <div style={{ marginBottom: "16px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px" }}>
          📋 Riwayat Order
          <span style={{ marginLeft: "8px", fontSize: "13px", color: "#666", fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>
            {orders.length} total
          </span>
        </h2>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: "10px" }}>
          <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}>🔍</span>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari order, meja, customer..."
            style={{
              width: "100%", background: "#1a1a1a", border: "1px solid #2a2a2a",
              borderRadius: "10px", padding: "11px 14px 11px 38px",
              color: "#f5efe6", fontSize: "14px", fontFamily: "'DM Sans', sans-serif",
            }} />
        </div>

        {/* Filter */}
        <div style={{ display: "flex", gap: "8px" }}>
          {["All", "Completed", "Pending"].map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "7px 16px", borderRadius: "100px", border: "1px solid",
              borderColor: filter === f ? "#c9a84c" : "#2a2a2a",
              background: filter === f ? "#c9a84c" : "transparent",
              color: filter === f ? "#0d0d0d" : "#888",
              fontFamily: "'DM Sans', sans-serif", fontSize: "13px", cursor: "pointer",
            }}>{f}</button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", color: "#333", marginTop: "60px", fontFamily: "'DM Sans', sans-serif" }}>
          <div style={{ fontSize: "48px", marginBottom: "14px" }}>📋</div>
          <div style={{ fontSize: "15px", color: "#444" }}>Belum ada order</div>
          <div style={{ fontSize: "12px", color: "#333", marginTop: "6px" }}>Order akan muncul di sini setelah transaksi</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {filtered.map((order) => (
            <div key={order.id} style={{ background: "#1a1a1a", borderRadius: "14px", padding: "16px", border: "1px solid #222" }}>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#c9a84c" }}>{order.id}</div>
                  <div style={{ fontSize: "11px", color: "#555", fontFamily: "'DM Sans', sans-serif", marginTop: "2px" }}>
                    {formatTime(order.time)} &bull; Meja {order.table} &bull; {order.customer}
                  </div>
                </div>
                <span style={{
                  background: "rgba(39,174,96,0.15)", color: "#27ae60",
                  padding: "3px 10px", borderRadius: "100px",
                  fontSize: "11px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
                  border: "1px solid rgba(39,174,96,0.3)", flexShrink: 0,
                }}>✓ {order.status}</span>
              </div>

              {/* Items */}
              <div style={{ borderTop: "1px solid #222", paddingTop: "10px", marginBottom: "10px" }}>
                {order.items.map((item) => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontFamily: "'DM Sans', sans-serif", color: "#999", marginBottom: "3px" }}>
                    <span>{item.emoji} {item.qty}× {item.name}{item.note ? ` (${item.note})` : ""}</span>
                    <span style={{ color: "#ccc", flexShrink: 0, marginLeft: "8px" }}>{formatRupiah(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div style={{ borderTop: "1px solid #222", paddingTop: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  <div style={{ fontSize: "11px", color: "#555" }}>{order.payment}</div>
                  <div style={{ fontSize: "11px", color: "#444" }}>Kasir: {order.cashier}</div>
                </div>
                <div style={{ fontSize: "17px", fontWeight: 700, color: "#c9a84c" }}>{formatRupiah(order.total)}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
