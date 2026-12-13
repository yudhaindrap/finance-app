# Finora Finance Tracker

Aplikasi keuangan pribadi modern, profesional, responsif, dan dapat dicoba publik tanpa login.

## Fitur utama

- Landing page publik dengan satu sistem desain.
- Mode tamu di `/guest` tanpa autentikasi.
- Data tamu disimpan lokal di browser.
- Dashboard saldo, pemasukan, pengeluaran, dan jumlah transaksi.
- Grafik analisis keuangan dengan Recharts.
- Pencarian transaksi dan export CSV.
- Login, registrasi, protected dashboard, dan profil pengguna.
- Layout responsive untuk desktop, tablet, dan mobile.
- Ikon UI menggunakan `lucide-react`; tidak menggunakan emoji atau simbol dekoratif.

## Menjalankan aplikasi

Frontend:

```bash
cd client
npm install
npm start
```

Backend:

```bash
cd server
npm install
npm run dev
```

Frontend tersedia di `http://localhost:3000` dan API menggunakan `http://localhost:5000/api` secara default.

## Environment backend

Buat `server/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/finance-tracker
JWT_SECRET=ganti-dengan-secret-yang-aman
PORT=5000
```

Untuk deployment frontend, gunakan `client/.env`:

```env
REACT_APP_API_URL=https://domain-api-anda/api
```

## Rute frontend

- `/` landing page.
- `/guest` mode tamu.
- `/login` login.
- `/register` registrasi.
- `/dashboard` dashboard pengguna.
- `/profilepage` pengaturan profil.

Data mode tamu tidak dikirim ke server. Pengguna perlu membuat akun untuk memakai sinkronisasi berbasis backend.

## Validasi

```bash
cd client
npm run build
npm test -- --watchAll=false
```

## Fitur lanjutan

Mode tamu juga mendukung filter berdasarkan jenis dan kategori, pengurutan transaksi, budget pengeluaran, target tabungan, insight otomatis, dan tema gelap. Seluruh pengaturan mode tamu tersimpan lokal di browser.

Pengguna dapat mengaktifkan tema gelap melalui tombol tema pada topbar. Preferensi tema disimpan pada `localStorage`.
