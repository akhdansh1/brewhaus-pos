import React, { useMemo } from "react";
import { formatRupiah } from "../utils/format";

export default function DashboardView({ orders }) {
  const today = new Date();

  const stats = useMemo(() => {
    const todayOrders = orders.filter((o) => o.time.toDateString() === today.toDateString());
    const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0);
    const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
    const avgOrder = orders.length ? Math.round(totalRevenue / orders.length) : 0;

    const itemMap = {};
    orders.forEach((o) => o.items.forEach((i) => {
      if (!itemMap[i.name]) itemMap[i.name] = { qty: 0, rev: 0, emoji: i.emoji };
      itemMap[i.name].qty += i.qty;
      itemMap[i.name].rev += i.price * i.qty;
    }));
    const topItems = Object.entries(itemMap).sort((a, b) => b[1].qty - a[1].qty).slice(0, 6);

    const paymentMap = {};
    orders.forEach((o) => {
      if (!paymentMap[o.payment]) paymentMap[o.payment] = { count: 0, rev: 0 };
      paymentMap[o.payment].count++;
      paymentMap[o.payment].rev += o.total;
    });

    const hourly = Array(24).fill(0);
    todayOrders.forEach((o) => { hourly[o.time.getHours()] += o.total; });

    return { todayOrders, todayRevenue, totalRevenue, avgOrder, topItems, paymentMap, hourly };
  }, [orders]);

  const paymentColors = ["#c9a84c", "#3498db", "#9b59b6", "#27ae60"];
  const maxHourly = Math.max(...stats.hourly, 1);
  const maxQty = stats.topItems[0]?.[1]?.qty || 1;

  return (
    <div style={{ flex: 1, overflow: "auto", padding: "16px" }}>
      <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "16px" }}>📊 Dashboard</h2>

      {/* Stats — 2x2 grid on mobile */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "20px" }}>
        {[
          { label: "Hari Ini", value: formatRupiah(stats.todayRevenue), icon: "💰", color: "#c9a84c", sub: `${stats.todayOrders.length} order` },
          { label: "Total Revenue", value: formatRupiah(stats.totalRevenue), icon: "📈", color: "#27ae60", sub: "Semua waktu" },
          { label: "Total Order", value: orders.length, icon: "📦", color: "#3498db", sub: `${stats.todayOrders.length} hari ini` },
          { label: "Rata-rata", value: formatRupiah(stats.avgOrder), icon: "📊", color: "#9b59b6", sub: "Per transaksi" },
        ].map((s) => (
          <div key={s.label} style={{ background: "#1a1a1a", borderRadius: "14px", padding: "16px", border: "1px solid #222" }}>
            <div style={{ fontSize: "26px", marginBottom: "8px" }}>{s.icon}</div>
            <div style={{ fontSize: "16px", fontWeight: 700, color: s.color, marginBottom: "2px" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "#888", fontFamily: "'DM Sans', sans-serif" }}>{s.label}</div>
            <div style={{ fontSize: "10px", color: "#444", fontFamily: "'DM Sans', sans-serif" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Hourly Chart */}
      <div style={{ background: "#1a1a1a", borderRadius: "14px", padding: "18px", border: "1px solid #222", marginBottom: "16px" }}>
        <h3 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "14px", color: "#c9a84c" }}>⏱️ Penjualan Per Jam</h3>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "3px", height: "60px" }}>
          {stats.hourly.map((val, hour) => (
            <div key={hour} title={`${hour}:00`} style={{
              flex: 1, background: val > 0 ? `rgba(201,168,76,${0.3 + (val / maxHourly) * 0.7})` : "#1e1e1e",
              borderRadius: "2px 2px 0 0",
              height: val > 0 ? `${(val / maxHourly) * 100}%` : "4px",
              minHeight: "4px", transition: "height 0.5s ease",
            }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "6px", fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#444" }}>
          {[0, 6, 12, 18, 23].map((h) => <span key={h}>{h}:00</span>)}
        </div>
      </div>

      {/* Top Items */}
      <div style={{ background: "#1a1a1a", borderRadius: "14px", padding: "18px", border: "1px solid #222", marginBottom: "16px" }}>
        <h3 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "14px", color: "#c9a84c" }}>🏆 Top Menu</h3>
        {stats.topItems.length === 0 ? (
          <div style={{ color: "#333", fontFamily: "'DM Sans', sans-serif", textAlign: "center", padding: "16px", fontSize: "14px" }}>Belum ada data</div>
        ) : stats.topItems.map(([name, data], i) => (
          <div key={name} style={{ marginBottom: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px", fontFamily: "'DM Sans', sans-serif" }}>
              <span style={{ fontSize: "13px", color: "#ccc" }}>{data.emoji} {name}</span>
              <span style={{ fontSize: "12px", color: "#c9a84c" }}>{data.qty} terjual</span>
            </div>
            <div style={{ background: "#111", borderRadius: "100px", height: "5px", overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: "100px",
                background: i === 0 ? "#c9a84c" : i === 1 ? "#e8d285" : "#5a4a1a",
                width: `${(data.qty / maxQty) * 100}%`, transition: "width 0.8s ease",
              }} />
            </div>
          </div>
        ))}
      </div>

      {/* Payment Methods */}
      <div style={{ background: "#1a1a1a", borderRadius: "14px", padding: "18px", border: "1px solid #222" }}>
        <h3 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "14px", color: "#c9a84c" }}>💳 Metode Pembayaran</h3>
        {Object.keys(stats.paymentMap).length === 0 ? (
          <div style={{ color: "#333", fontFamily: "'DM Sans', sans-serif", textAlign: "center", padding: "16px", fontSize: "14px" }}>Belum ada data</div>
        ) : Object.entries(stats.paymentMap).map(([method, data], i) => (
          <div key={method} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", fontFamily: "'DM Sans', sans-serif" }}>
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: paymentColors[i % 4], flexShrink: 0 }} />
            <span style={{ flex: 1, fontSize: "14px", color: "#ccc" }}>{method}</span>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "13px", color: paymentColors[i % 4], fontWeight: 600 }}>{data.count} order</div>
              <div style={{ fontSize: "11px", color: "#555" }}>{formatRupiah(data.rev)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
