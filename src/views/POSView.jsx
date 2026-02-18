import React, { useState } from "react";
import MenuPanel from "../components/MenuPanel";
import Cart from "../components/Cart";
import PaymentModal from "../components/PaymentModal";
import ReceiptModal from "../components/ReceiptModal";
import { generateOrderId, formatRupiah } from "../utils/format";

export default function POSView({ orders, setOrders, showNotif }) {
  const [cart, setCart] = useState([]);
  const [tableNo, setTableNo] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [cashier, setCashier] = useState("Admin");
  const [showPayment, setShowPayment] = useState(false);
  const [showCart, setShowCart] = useState(false); // mobile cart drawer
  const [paymentData, setPaymentData] = useState(null);
  const [receipt, setReceipt] = useState(null);

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((c) => c.id === item.id);
      if (exists) return prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1, note: "" }];
    });
    showNotif(`${item.name} ditambahkan`);
  };

  const updateQty = (id, delta) => {
    setCart((prev) => prev.map((c) => c.id === id ? { ...c, qty: c.qty + delta } : c).filter((c) => c.qty > 0));
  };

  const updateNote = (id, note) => {
    setCart((prev) => prev.map((c) => c.id === id ? { ...c, note } : c));
  };

  const clearCart = () => {
    setCart([]); setTableNo(""); setCustomerName("");
  };

  const handleCharge = (pricing) => {
    if (!tableNo) { showNotif("Masukkan nomor meja terlebih dahulu", "error"); return; }
    setPaymentData(pricing);
    setShowPayment(true);
    setShowCart(false);
  };

  const processPayment = ({ method, cashPaid }) => {
    const orderId = generateOrderId(orders.length + 1);
    const newOrder = {
      id: orderId, items: [...cart],
      subtotal: paymentData.subtotal, tax: paymentData.tax, total: paymentData.total,
      payment: method, table: tableNo,
      customer: customerName || "Walk-in", cashier: cashier || "Admin",
      time: new Date(), status: "Completed", cashPaid,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setReceipt(newOrder);
    clearCart();
    setShowPayment(false);
    setPaymentData(null);
    showNotif(`✅ Order ${orderId} berhasil!`);
  };

  const tax = Math.round(cartTotal * 0.1);
  const total = cartTotal + tax;

  return (
    <>
      {/* DESKTOP: side-by-side */}
      <div className="desktop-only" style={{ display: "flex", flex: 1, overflow: "hidden", height: "calc(100vh - 60px)" }}>
        <MenuPanel cart={cart} onAddToCart={addToCart} />
        <Cart
          cart={cart} tableNo={tableNo} setTableNo={setTableNo}
          customerName={customerName} setCustomerName={setCustomerName}
          cashier={cashier} setCashier={setCashier}
          onUpdateQty={updateQty} onUpdateNote={updateNote}
          onClear={clearCart} onCharge={handleCharge}
        />
      </div>

      {/* MOBILE: menu + floating cart button */}
      <div className="mobile-only" style={{ flex: 1, overflow: "hidden", flexDirection: "column", position: "relative" }}>
        <div style={{ flex: 1, overflow: "auto", paddingBottom: cart.length > 0 ? "80px" : "0" }}>
          <MenuPanel cart={cart} onAddToCart={addToCart} isMobile />
        </div>

        {/* Floating Cart Bar */}
        {cart.length > 0 && (
          <div
            style={{
              position: "fixed", bottom: "64px", left: 0, right: 0,
              padding: "10px 16px", zIndex: 90,
              animation: "slideUp 0.3s ease",
            }}
          >
            <button
              className="touch-btn"
              onClick={() => setShowCart(true)}
              style={{
                width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                background: "#c9a84c", color: "#0d0d0d", border: "none", borderRadius: "14px",
                padding: "14px 20px", cursor: "pointer",
                boxShadow: "0 8px 32px rgba(201,168,76,0.5)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{
                  background: "#0d0d0d", color: "#c9a84c", borderRadius: "100px",
                  padding: "2px 9px", fontSize: "13px", fontWeight: 700,
                  fontFamily: "'DM Sans', sans-serif",
                }}>{cartCount}</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "14px" }}>
                  Lihat Keranjang
                </span>
              </div>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
                {formatRupiah(total)}
              </span>
            </button>
          </div>
        )}

        {/* Mobile Cart Drawer */}
        {showCart && (
          <div
            style={{
              position: "fixed", inset: 0, zIndex: 500,
              display: "flex", flexDirection: "column", justifyContent: "flex-end",
            }}
          >
            {/* Backdrop */}
            <div
              onClick={() => setShowCart(false)}
              style={{
                position: "absolute", inset: 0,
                background: "rgba(0,0,0,0.75)",
                animation: "fadeIn 0.2s ease",
              }}
            />
            {/* Sheet */}
            <div
              style={{
                position: "relative", zIndex: 1,
                background: "#111", borderRadius: "20px 20px 0 0",
                maxHeight: "92vh", display: "flex", flexDirection: "column",
                animation: "slideUp 0.3s ease",
              }}
            >
              {/* Drag handle */}
              <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 8px" }}>
                <div style={{ width: "40px", height: "4px", borderRadius: "2px", background: "#333" }} />
              </div>
              {/* Header */}
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "0 20px 12px", borderBottom: "1px solid #1e1e1e",
              }}>
                <div style={{ fontSize: "18px", fontWeight: 700, color: "#c9a84c" }}>
                  🛒 Keranjang
                  <span style={{
                    marginLeft: "8px", background: "#c9a84c", color: "#0d0d0d",
                    borderRadius: "100px", padding: "1px 8px", fontSize: "12px",
                  }}>{cartCount}</span>
                </div>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  {cart.length > 0 && (
                    <button onClick={clearCart} style={{
                      padding: "5px 12px", background: "transparent",
                      border: "1px solid #c0392b", color: "#c0392b",
                      borderRadius: "6px", fontFamily: "'DM Sans', sans-serif", fontSize: "12px", cursor: "pointer",
                    }}>Clear</button>
                  )}
                  <button onClick={() => setShowCart(false)} style={{
                    width: "30px", height: "30px", borderRadius: "50%",
                    background: "#1a1a1a", border: "none", color: "#888",
                    fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                  }}>×</button>
                </div>
              </div>

              {/* Table/Customer Inputs */}
              <div style={{ padding: "14px 20px 0", borderBottom: "1px solid #1e1e1e" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "12px" }}>
                  {[
                    { label: "NO. MEJA *", val: tableNo, set: setTableNo, ph: "cth: 7" },
                    { label: "CUSTOMER", val: customerName, set: setCustomerName, ph: "Nama" },
                    { label: "KASIR", val: cashier, set: setCashier, ph: "Kasir" },
                  ].map(({ label, val, set, ph }) => (
                    <div key={label}>
                      <div style={{ fontSize: "9px", color: "#555", fontFamily: "'DM Sans', sans-serif", marginBottom: "4px", letterSpacing: "1px" }}>{label}</div>
                      <input value={val} onChange={(e) => set(e.target.value)} placeholder={ph} style={{
                        width: "100%", background: "#1a1a1a", border: "1px solid #2a2a2a",
                        borderRadius: "8px", padding: "8px 10px", color: "#f5efe6",
                        fontSize: "13px", fontFamily: "'DM Sans', sans-serif",
                      }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Cart Items */}
              <div style={{ flex: 1, overflowY: "auto", padding: "12px 20px" }}>
                {cart.map((item) => (
                  <div key={item.id} style={{ marginBottom: "14px", animation: "slideIn 0.25s ease" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                      <span style={{ fontSize: "22px", flexShrink: 0 }}>{item.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: "14px", fontWeight: 600 }}>{item.name}</div>
                        <div style={{ fontSize: "12px", color: "#c9a84c", fontFamily: "'DM Sans', sans-serif" }}>
                          {formatRupiah(item.price)} × {item.qty} = {formatRupiah(item.price * item.qty)}
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                        <button className="touch-btn" onClick={() => updateQty(item.id, -1)} style={{
                          width: "32px", height: "32px", background: "#1a1a1a", border: "1px solid #333",
                          borderRadius: "8px", color: "#f5efe6", fontSize: "18px", cursor: "pointer",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>−</button>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 700, color: "#c9a84c", minWidth: "22px", textAlign: "center" }}>{item.qty}</span>
                        <button className="touch-btn" onClick={() => updateQty(item.id, 1)} style={{
                          width: "32px", height: "32px", background: "#1a1a1a", border: "1px solid #333",
                          borderRadius: "8px", color: "#f5efe6", fontSize: "18px", cursor: "pointer",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>+</button>
                      </div>
                    </div>
                    <input value={item.note} onChange={(e) => updateNote(item.id, e.target.value)}
                      placeholder="Catatan (cth: tanpa gula)..."
                      style={{
                        width: "100%", background: "#1a1a1a", border: "1px solid #222",
                        borderRadius: "6px", padding: "6px 10px", color: "#888",
                        fontSize: "12px", fontFamily: "'DM Sans', sans-serif",
                      }} />
                  </div>
                ))}
              </div>

              {/* Summary + Charge */}
              <div style={{ padding: "14px 20px 20px", borderTop: "1px solid #1e1e1e", background: "#0d0d0d" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", marginBottom: "12px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#555", marginBottom: "4px" }}>
                    <span>Subtotal</span><span style={{ color: "#888" }}>{formatRupiah(cartTotal)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#555", marginBottom: "8px" }}>
                    <span>Pajak (10%)</span><span style={{ color: "#888" }}>{formatRupiah(tax)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "20px", fontWeight: 700, color: "#c9a84c" }}>
                    <span>Total</span><span>{formatRupiah(total)}</span>
                  </div>
                </div>
                <button className="touch-btn" onClick={() => handleCharge({ subtotal: cartTotal, tax, total })} style={{
                  width: "100%", padding: "15px", background: "#c9a84c", color: "#0d0d0d",
                  border: "none", borderRadius: "12px", fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: "16px", cursor: "pointer",
                }}>
                  Bayar {formatRupiah(total)}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {showPayment && paymentData && (
        <PaymentModal
          subtotal={paymentData.subtotal} tax={paymentData.tax} total={paymentData.total}
          onConfirm={processPayment} onCancel={() => setShowPayment(false)}
        />
      )}
      {receipt && <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />}
    </>
  );
}
