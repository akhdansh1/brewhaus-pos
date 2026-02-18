# ☕ Brewhaus POS

Sistem Point of Sale untuk restoran & coffeeshop berbasis React.

## Fitur
- 🛒 **Kasir** - Menu interaktif, keranjang belanja, catatan per item
- 💳 **Pembayaran** - Cash (hitung kembalian otomatis), QRIS, Debit/Credit Card
- 🧾 **Struk Digital** - Ditampilkan setelah setiap transaksi
- 📋 **Riwayat Order** - Semua transaksi dengan filter & pencarian
- 📊 **Dashboard** - Statistik, top menu, breakdown pembayaran, grafik per jam

## Cara Menjalankan

### Prasyarat
- Node.js 16+ ([nodejs.org](https://nodejs.org))
- npm atau yarn

### Langkah

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm start
```

Buka browser di **http://localhost:3000**

### Build untuk Produksi

```bash
npm run build
```

## Struktur Proyek

```
brewhaus-pos/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Cart.jsx          # Panel keranjang belanja
│   │   ├── MenuPanel.jsx     # Grid menu dengan kategori
│   │   ├── Notification.jsx  # Toast notifikasi
│   │   ├── PaymentModal.jsx  # Modal pembayaran
│   │   └── ReceiptModal.jsx  # Modal struk
│   ├── data/
│   │   └── menu.js           # Data menu & konfigurasi
│   ├── utils/
│   │   └── format.js         # Helper formatting
│   ├── views/
│   │   ├── POSView.jsx       # Halaman kasir utama
│   │   ├── OrdersView.jsx    # Riwayat order
│   │   └── DashboardView.jsx # Dashboard analitik
│   ├── App.jsx               # Root component
│   └── index.js              # Entry point
└── package.json
```

## Kustomisasi Menu

Edit file `src/data/menu.js` untuk menambah/mengubah menu:

```js
export const MENU = {
  "Nama Kategori": [
    { id: 99, name: "Nama Item", price: 35000, emoji: "☕", desc: "Deskripsi singkat" },
  ],
};
```

## Kustomisasi Pajak

Di `src/data/menu.js`, ubah nilai `TAX_RATE`:
```js
export const TAX_RATE = 0.10; // 10%
```
