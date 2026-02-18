import React, { useState } from "react";
import { MENU } from "../data/menu";
import { formatRupiah } from "../utils/format";

export default function MenuPanel({ cart, onAddToCart, isMobile = false }) {
  const [activeCategory, setActiveCategory] = useState("Coffee");
  const [searchQuery, setSearchQuery] = useState("");

  const icons = { Coffee: "☕", Matcha: "🍵", "Non-Coffee": "🥤", Food: "🍽️", Dessert: "🍰" };

  const searchResults = searchQuery
    ? Object.values(MENU).flat().filter((i) =>
        i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.desc.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const displayItems = searchQuery ? searchResults : MENU[activeCategory] || [];

  return (
    <div style={{
      flex: 1, overflow: "hidden", display: "flex", flexDirection: "column",
      padding: isMobile ? "16px" : "24px",
    }}>
      {/* Search */}
      <div style={{ position: "relative", marginBottom: isMobile ? "14px" : "18px" }}>
        <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>🔍</span>
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari menu..."
          style={{
            width: "100%", background: "#1a1a1a", border: "1px solid #2a2a2a",
            borderRadius: "12px", padding: isMobile ? "11px 14px 11px 44px" : "12px 14px 12px 44px",
            color: "#f5efe6", fontSize: isMobile ? "16px" : "14px",
            fontFamily: "'DM Sans', sans-serif",
          }}
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery("")} style={{
            position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
            background: "none", border: "none", color: "#666", fontSize: "20px", cursor: "pointer",
          }}>×</button>
        )}
      </div>

      {/* Category Tabs */}
      {!searchQuery && (
        <div style={{
          display: "flex", gap: "8px", marginBottom: isMobile ? "14px" : "20px",
          overflowX: "auto", paddingBottom: "4px",
          scrollbarWidth: "none", msOverflowStyle: "none",
        }}>
          {Object.keys(MENU).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: isMobile ? "9px 16px" : "8px 18px",
                borderRadius: "100px", border: "1px solid",
                borderColor: activeCategory === cat ? "#c9a84c" : "#2a2a2a",
                background: activeCategory === cat ? "#c9a84c" : "#1a1a1a",
                color: activeCategory === cat ? "#0d0d0d" : "#888",
                fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                fontSize: isMobile ? "13px" : "13px",
                cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.2s",
                flexShrink: 0,
              }}
            >
              {icons[cat] || "🍴"} {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <div style={{ overflow: "auto", flex: 1 }}>
        {displayItems.length === 0 && searchQuery && (
          <div style={{ textAlign: "center", marginTop: "60px", color: "#444", fontFamily: "'DM Sans', sans-serif" }}>
            <div style={{ fontSize: "36px", marginBottom: "10px" }}>🔍</div>
            <div>Tidak ada hasil untuk "{searchQuery}"</div>
          </div>
        )}

        {isMobile ? (
          // MOBILE: list style cards
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {displayItems.map((item) => {
              const inCart = cart.find((c) => c.id === item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => onAddToCart(item)}
                  style={{
                    background: "#1a1a1a", borderRadius: "14px",
                    border: `1px solid ${inCart ? "#c9a84c" : "#222"}`,
                    display: "flex", alignItems: "center", gap: "14px",
                    padding: "14px 16px", cursor: "pointer",
                    boxShadow: inCart ? "0 0 16px rgba(201,168,76,0.12)" : "none",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    position: "relative",
                  }}
                >
                  <div style={{ fontSize: "36px", flexShrink: 0 }}>{item.emoji}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "15px", fontWeight: 700, marginBottom: "2px" }}>{item.name}</div>
                    <div style={{ fontSize: "11px", color: "#555", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.3 }}>{item.desc}</div>
                    <div style={{ fontSize: "14px", color: "#c9a84c", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginTop: "4px" }}>
                      {formatRupiah(item.price)}
                    </div>
                  </div>
                  {inCart ? (
                    <div style={{
                      background: "#c9a84c", color: "#0d0d0d", borderRadius: "100px",
                      padding: "5px 12px", fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 700, fontSize: "13px", flexShrink: 0,
                    }}>×{inCart.qty}</div>
                  ) : (
                    <div style={{
                      width: "32px", height: "32px", borderRadius: "50%",
                      background: "#2a2a2a", display: "flex", alignItems: "center",
                      justifyContent: "center", color: "#c9a84c", fontSize: "20px", flexShrink: 0,
                    }}>+</div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          // DESKTOP: grid
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(175px, 1fr))", gap: "14px" }}>
            {displayItems.map((item) => {
              const inCart = cart.find((c) => c.id === item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => onAddToCart(item)}
                  style={{
                    background: "#1a1a1a", borderRadius: "14px", padding: "18px",
                    border: `1px solid ${inCart ? "#c9a84c" : "#222"}`,
                    cursor: "pointer", position: "relative", overflow: "hidden",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    boxShadow: inCart ? "0 0 20px rgba(201,168,76,0.15)" : "none",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 8px 30px rgba(201,168,76,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = inCart ? "0 0 20px rgba(201,168,76,0.15)" : "none";
                  }}
                >
                  {inCart && (
                    <div style={{
                      position: "absolute", top: "10px", right: "10px",
                      background: "#c9a84c", color: "#0d0d0d", borderRadius: "100px",
                      padding: "2px 8px", fontSize: "11px", fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
                    }}>×{inCart.qty}</div>
                  )}
                  <div style={{ fontSize: "38px", marginBottom: "10px" }}>{item.emoji}</div>
                  <div style={{ fontSize: "14px", fontWeight: 700, marginBottom: "4px" }}>{item.name}</div>
                  <div style={{ fontSize: "11px", color: "#555", fontFamily: "'DM Sans', sans-serif", marginBottom: "10px", lineHeight: 1.4 }}>{item.desc}</div>
                  <div style={{ fontSize: "14px", color: "#c9a84c", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>{formatRupiah(item.price)}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
