import React, { useState } from "react";
import { formatRupiah } from "../utils/format";
import { PAYMENT_METHODS } from "../data/menu";

export default function PaymentModal({ subtotal, tax, total, onConfirm, onCancel }) {
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [cashInput, setCashInput] = useState("");

  const handleConfirm = () => {
    onConfirm({
      method: paymentMethod,
      cashPaid: paymentMethod === "Cash" ? parseInt(cashInput) || total : total,
    });
  };

  const change = parseInt(cashInput) - total;

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)",
      display: "flex", alignItems: "flex-end",
      zIndex: 8000,
    }}>
      {/* Backdrop */}
      <div onClick={onCancel} style={{ position: "absolute", inset: 0 }} />

      {/* Sheet — slides up from bottom on mobile, centered on desktop */}
      <div style={{
        position: "relative", zIndex: 1,
        background: "#1a1a1a", border: "1px solid #2a2a2a",
        borderRadius: "20px 20px 0 0",
        width: "100%", maxWidth: "480px",
        margin: "0 auto",
        padding: "0 0 20px",
        animation: "slideUp 0.3s ease",
        maxHeight: "95vh", overflowY: "auto",
      }}>
        {/* Handle */}
        <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 8px" }}>
          <div style={{ width: "40px", height: "4px", borderRadius: "2px", background: "#333" }} />
        </div>

        <div style={{ padding: "0 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#c9a84c" }}>💳 Pembayaran</div>
            <button onClick={onCancel} style={{
              width: "30px", height: "30px", borderRadius: "50%", background: "#111",
              border: "none", color: "#888", fontSize: "18px", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>×</button>
          </div>

          {/* Summary */}
          <div style={{ background: "#111", borderRadius: "12px", padding: "16px", marginBottom: "20px", fontFamily: "'DM Sans', sans-serif" }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#888", marginBottom: "4px" }}>
              <span>Subtotal</span><span>{formatRupiah(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#888", marginBottom: "10px" }}>
              <span>Pajak (10%)</span><span>{formatRupiah(tax)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "22px", fontWeight: 700, color: "#c9a84c" }}>
              <span>Total</span><span>{formatRupiah(total)}</span>
            </div>
          </div>

          {/* Methods */}
          <div style={{ marginBottom: "16px" }}>
            <div style={{ fontSize: "11px", color: "#555", fontFamily: "'DM Sans', sans-serif", marginBottom: "10px", letterSpacing: "1px" }}>METODE PEMBAYARAN</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {PAYMENT_METHODS.map((m) => (
                <button key={m} onClick={() => setPaymentMethod(m)} style={{
                  padding: "13px", borderRadius: "10px",
                  border: `2px solid ${paymentMethod === m ? "#c9a84c" : "#2a2a2a"}`,
                  background: paymentMethod === m ? "rgba(201,168,76,0.15)" : "#0d0d0d",
                  color: paymentMethod === m ? "#c9a84c" : "#888",
                  cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500, fontSize: "14px", transition: "all 0.2s",
                }}>
                  {m === "Cash" && "💵 "}{m === "QRIS" && "📱 "}{m === "Debit Card" && "💳 "}{m === "Credit Card" && "🏦 "}{m}
                </button>
              ))}
            </div>
          </div>

          {/* Cash Input */}
          {paymentMethod === "Cash" && (
            <div style={{ marginBottom: "16px" }}>
              <div style={{ fontSize: "11px", color: "#555", fontFamily: "'DM Sans', sans-serif", marginBottom: "8px", letterSpacing: "1px" }}>JUMLAH UANG</div>
              <input
                value={cashInput} onChange={(e) => setCashInput(e.target.value)}
                type="number" placeholder="Masukkan jumlah uang..."
                inputMode="numeric"
                style={{
                  width: "100%", background: "#0d0d0d", border: "1px solid #333",
                  borderRadius: "10px", padding: "14px", color: "#f5efe6",
                  fontSize: "18px", fontFamily: "'DM Sans', sans-serif",
                }}
              />
              {/* Quick amounts */}
              <div style={{ display: "flex", gap: "6px", marginTop: "8px" }}>
                {[50000, 100000, 150000, 200000].map((amt) => (
                  <button key={amt} onClick={() => setCashInput(String(amt))} style={{
                    flex: 1, padding: "8px 4px", background: "#1a1a1a",
                    border: "1px solid #2a2a2a", borderRadius: "8px",
                    color: "#aaa", fontSize: "11px", cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                  }}>{formatRupiah(amt)}</button>
                ))}
              </div>
              {cashInput && change >= 0 && (
                <div style={{
                  marginTop: "10px", background: "rgba(39,174,96,0.1)",
                  border: "1px solid rgba(39,174,96,0.3)", borderRadius: "8px",
                  padding: "12px 14px", display: "flex", justifyContent: "space-between",
                  fontFamily: "'DM Sans', sans-serif", color: "#27ae60", fontWeight: 600, fontSize: "15px",
                }}>
                  <span>Kembalian</span><span>{formatRupiah(change)}</span>
                </div>
              )}
              {cashInput && change < 0 && (
                <div style={{
                  marginTop: "10px", background: "rgba(192,57,43,0.1)",
                  border: "1px solid rgba(192,57,43,0.3)", borderRadius: "8px",
                  padding: "10px 14px", fontFamily: "'DM Sans', sans-serif",
                  color: "#e74c3c", fontSize: "13px",
                }}>⚠️ Uang kurang {formatRupiah(Math.abs(change))}</div>
              )}
            </div>
          )}

          {/* Buttons */}
          <button
            onClick={handleConfirm}
            disabled={paymentMethod === "Cash" && (!cashInput || change < 0)}
            style={{
              width: "100%", padding: "15px",
              background: "#c9a84c", color: "#0d0d0d",
              border: "none", borderRadius: "12px",
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "16px",
              cursor: "pointer",
              opacity: paymentMethod === "Cash" && (!cashInput || change < 0) ? 0.5 : 1,
              transition: "opacity 0.2s",
            }}
          >
            Konfirmasi Bayar
          </button>
        </div>
      </div>
    </div>
  );
}
