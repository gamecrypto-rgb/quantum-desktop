# Quantum Desktop

Desktop web interaktif bertema komputer kuantum dengan nuansa Windows 7 modern. Tersedia Quantum Lab, kalkulator konversi crypto, Catatan lokal, menu Start, taskbar, dan jendela aplikasi yang dapat dipindah, diperbesar, diminimalkan, atau ditutup.

## Aplikasi

- **Quantum Lab** — simulator qubit edukasi dengan gerbang Hadamard, pengukuran, dan reset.
- **Kalkulator Crypto** — konversi BTC, ETH, SOL, BNB, XRP, DOGE, ADA, USDT, USD, dan IDR menggunakan harga CoinGecko. Harga terakhir disimpan di browser untuk kondisi offline.
- **Catatan** — catatan otomatis disimpan di penyimpanan lokal browser.

## Menjalankan secara lokal

Buka `index.html` di browser, atau jalankan server statis:

```sh
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## GitHub Pages

Workflow pada `.github/workflows/pages.yml` menerbitkan situs secara otomatis setiap ada push ke branch `main`. Pastikan **Settings → Pages → Build and deployment → Source** diatur ke **GitHub Actions**. Situs tersedia di `https://bitcoinquantum-arch.github.io/quantum-desktop/` setelah workflow deployment pertama berhasil.
