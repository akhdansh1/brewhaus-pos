import React from "react";
import { formatRupiah } from "../utils/format";

export default function Cart({
  cart,
  tableNo,
  setTableNo,
  customerName,
  setCustomerName,
  cashier,
  setCashier,
  onUpdateQty,
  onUpdateNote,
  onClear,
  onCharge,
}) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  return (
    <div
      style={{
        width: "340px",
        background: "#111",
        borderLeft: "1px solid #1e1e1e",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* Cart Header */}
      <div style={{ padding: "20px 20px 14px", borderBottom: "1px solid #1e1e1e" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
          }}
        >
          <div style={{ fontSize: "17px", fontWeight: 700, color: "#c9a84c" }}>
            🛒 Order
            {cart.length > 0 && (
              <span
                style={{
                  marginLeft: "8px",
                  background: "#c9a84c",
                  color: "#0d0d0d",
                  borderRadius: "100px",
                  padding: "1px 8px",
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                {cart.reduce((s, i) => s + i.qty, 0)}
              </span>
            )}
          </div>
          {cart.length > 0 && (
            <button
              onClick={onClear}
              style={{
                padding: "4px 12px",
                background: "transparent",
                border: "1px solid #c0392b",
                color: "#c0392b",
                borderRadius: "6px",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              Clear
            </button>
          )}
        </div>

        {/* Table & Customer inputs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "8px" }}>
          <div>
            <div
              style={{
                fontSize: "10px",
                color: "#555",
                fontFamily: "'DM Sans', sans-serif",
                marginBottom: "4px",
                letterSpacing: "1px",
              }}
            >
              NO. MEJA *
            </div>
            <input
              value={tableNo}
              onChange={(e) => setTableNo(e.target.value)}
              placeholder="cth: 7"
              style={{
                width: "100%",
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                borderRadius: "8px",
                padding: "8px 10px",
                color: "#f5efe6",
                fontSize: "14px",
                fontFamily: "'DM Sans', sans-serif",
              }}
            />
          </div>
          <div>
            <div
              style={{
                fontSize: "10px",
                color: "#555",
                fontFamily: "'DM Sans', sans-serif",
                marginBottom: "4px",
                letterSpacing: "1px",
              }}
            >
              CUSTOMER
            </div>
            <input
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Nama (opsional)"
              style={{
                width: "100%",
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                borderRadius: "8px",
                padding: "8px 10px",
                color: "#f5efe6",
                fontSize: "14px",
                fontFamily: "'DM Sans', sans-serif",
              }}
            />
          </div>
        </div>
        <div>
          <div
            style={{
              fontSize: "10px",
              color: "#555",
              fontFamily: "'DM Sans', sans-serif",
              marginBottom: "4px",
              letterSpacing: "1px",
            }}
          >
            KASIR
          </div>
          <input
            value={cashier}
            onChange={(e) => setCashier(e.target.value)}
            placeholder="Nama kasir"
            style={{
              width: "100%",
              background: "#1a1a1a",
              border: "1px solid #2a2a2a",
              borderRadius: "8px",
              padding: "8px 10px",
              color: "#f5efe6",
              fontSize: "14px",
              fontFamily: "'DM Sans', sans-serif",
            }}
          />
        </div>
      </div>

      {/* Cart Items */}
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 20px" }}>
        {cart.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              marginTop: "50px",
              color: "#333",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            <div style={{ fontSize: "48px", marginBottom: "12px", opacity: 0.5 }}>🛒</div>
            <div style={{ fontSize: "14px", color: "#444" }}>Keranjang kosong</div>
            <div style={{ fontSize: "12px", color: "#333", marginTop: "4px" }}>
              Tap item untuk menambahkan
            </div>
          </div>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              style={{
                marginBottom: "14px",
                animation: "slideIn 0.25s ease",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                  marginBottom: "6px",
                }}
              >
                <span style={{ fontSize: "20px", flexShrink: 0, marginTop: "2px" }}>
                  {item.emoji}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>{item.name}</div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#c9a84c",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {formatRupiah(item.price)} × {item.qty} ={" "}
                    <strong>{formatRupiah(item.price * item.qty)}</strong>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                  <button
                    onClick={() => onUpdateQty(item.id, -1)}
                    style={{
                      width: "28px",
                      height: "28px",
                      background: "#1a1a1a",
                      border: "1px solid #333",
                      borderRadius: "6px",
                      color: "#f5efe6",
                      fontSize: "16px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background 0.2s",
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14px",
                      fontWeight: 700,
                      minWidth: "22px",
                      textAlign: "center",
                      color: "#c9a84c",
                    }}
                  >
                    {item.qty}
                  </span>
                  <button
                    onClick={() => onUpdateQty(item.id, 1)}
                    style={{
                      width: "28px",
                      height: "28px",
                      background: "#1a1a1a",
                      border: "1px solid #333",
                      borderRadius: "6px",
                      color: "#f5efe6",
                      fontSize: "16px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background 0.2s",
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
              <input
                value={item.note}
                onChange={(e) => onUpdateNote(item.id, e.target.value)}
                placeholder="Catatan (cth: tanpa gula)..."
                style={{
                  width: "100%",
                  background: "#1a1a1a",
                  border: "1px solid #222",
                  borderRadius: "6px",
                  padding: "5px 10px",
                  color: "#888",
                  fontSize: "11px",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              />
            </div>
          ))
        )}
      </div>

      {/* Summary & Charge */}
      <div
        style={{
          padding: "16px 20px",
          borderTop: "1px solid #1e1e1e",
          background: "#0d0d0d",
        }}
      >
        <div style={{ fontFamily: "'DM Sans', sans-serif", marginBottom: "14px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "13px",
              color: "#555",
              marginBottom: "4px",
            }}
          >
            <span>Subtotal</span>
            <span style={{ color: "#888" }}>{formatRupiah(subtotal)}</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "13px",
              color: "#555",
              marginBottom: "8px",
            }}
          >
            <span>Pajak (10%)</span>
            <span style={{ color: "#888" }}>{formatRupiah(tax)}</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "20px",
              fontWeight: 700,
              color: "#c9a84c",
            }}
          >
            <span>Total</span>
            <span>{formatRupiah(total)}</span>
          </div>
        </div>
        <button
          onClick={() => onCharge({ subtotal, tax, total })}
          disabled={cart.length === 0}
          style={{
            width: "100%",
            padding: "14px",
            background: cart.length === 0 ? "#1a1a1a" : "#c9a84c",
            color: cart.length === 0 ? "#444" : "#0d0d0d",
            border: "none",
            borderRadius: "10px",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: "15px",
            cursor: cart.length === 0 ? "not-allowed" : "pointer",
            transition: "all 0.2s",
          }}
        >
          {cart.length === 0 ? "Keranjang Kosong" : `Bayar ${formatRupiah(total)}`}
        </button>
      </div>
    </div>
  );
}
