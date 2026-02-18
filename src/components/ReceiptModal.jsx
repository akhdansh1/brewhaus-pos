import React from "react";
import { formatRupiah, formatTime } from "../utils/format";

export default function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)",
      display: "flex", alignItems: "flex-end", zIndex: 9000,
    }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0 }} />
      <div style={{
        position: "relative", zIndex: 1,
        background: "#1a1a1a", border: "1px solid #2a2a2a",
        borderRadius: "20px 20px 0 0",
        width: "100%", maxWidth: "480px",
        margin: "0 auto",
        maxHeight: "95vh", overflowY: "auto",
        animation: "slideUp 0.3s ease",
      }}>
        {/* Handle */}
        <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 8px" }}>
          <div style={{ width: "40px", height: "4px", borderRadius: "2px", background: "#333" }} />
        </div>

        <div style={{ padding: "0 24px 24px" }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <div style={{ fontSize: "44px", marginBottom: "8px" }}>✅</div>
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#c9a84c" }}>Pembayaran Berhasil!</div>
            <div style={{ fontSize: "12px", color: "#666", fontFamily: "'DM Sans', sans-serif", marginTop: "4px" }}>
              {receipt.id} &bull; {formatTime(receipt.time)}
            </div>
          </div>

          {/* Info */}
          <div style={{
            background: "#111", borderRadius: "10px", padding: "12px 16px",
            marginBottom: "16px", display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "10px", fontFamily: "'DM Sans', sans-serif", fontSize: "13px",
          }}>
            {[
              { label: "MEJA", val: receipt.table },
              { label: "CUSTOMER", val: receipt.customer },
              { label: "KASIR", val: receipt.cashier },
              { label: "PEMBAYARAN", val: receipt.payment },
            ].map(({ label, val }) => (
              <div key={label}>
                <div style={{ fontSize: "9px", color: "#444", letterSpacing: "1px", marginBottom: "2px" }}>{label}</div>
                <div style={{ color: "#f5efe6", fontWeight: 600 }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Items */}
          <div style={{ borderTop: "1px dashed #2a2a2a", borderBottom: "1px dashed #2a2a2a", padding: "12px 0", marginBottom: "12px" }}>
            {receipt.items.map((item) => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", fontFamily: "'DM Sans', sans-serif", fontSize: "13px" }}>
                <span style={{ color: "#bbb" }}>
                  {item.qty}× {item.name}
                  {item.note && <span style={{ color: "#555", fontSize: "11px", display: "block" }}>📝 {item.note}</span>}
                </span>
                <span style={{ color: "#f5efe6" }}>{formatRupiah(item.price * item.qty)}</span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#666", marginBottom: "4px" }}>
              <span>Subtotal</span><span>{formatRupiah(receipt.subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#666", marginBottom: "10px" }}>
              <span>Pajak (10%)</span><span>{formatRupiah(receipt.tax)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "18px", fontWeight: 700, color: "#c9a84c", marginBottom: receipt.payment === "Cash" ? "10px" : "0" }}>
              <span>TOTAL</span><span>{formatRupiah(receipt.total)}</span>
            </div>
            {receipt.payment === "Cash" && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", color: "#888", fontSize: "13px", marginBottom: "4px" }}>
                  <span>Bayar</span><span>{formatRupiah(receipt.cashPaid)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", color: "#27ae60", fontWeight: 700, fontSize: "15px" }}>
                  <span>Kembalian</span><span>{formatRupiah(receipt.cashPaid - receipt.total)}</span>
                </div>
              </>
            )}
          </div>

          <button onClick={onClose} style={{
            width: "100%", padding: "15px", marginTop: "20px",
            background: "#c9a84c", color: "#0d0d0d", border: "none",
            borderRadius: "12px", fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700, fontSize: "16px", cursor: "pointer",
          }}>Tutup Struk</button>
        </div>
      </div>
    </div>
  );
}
