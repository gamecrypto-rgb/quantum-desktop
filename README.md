# Quantum Desktop

Quantum workstation web interaktif dengan simulator qubit, kalkulator crypto, lab keamanan kriptografi lokal, browser, spesifikasi simulator, dan Catatan. Jendela aplikasi dapat dipindah, diperbesar, diminimalkan, atau ditutup.

## Aplikasi

- **Quantum Lab** — simulator edukasi satu qubit dengan gerbang Hadamard, pengukuran, dan reset.
- **Kalkulator Crypto** — konversi BTC, ETH, SOL, BNB, XRP, DOGE, ADA, USDT, USD, dan IDR menggunakan harga CoinGecko. Harga terakhir disimpan di browser untuk kondisi offline.
- **Crypto Security Lab** — demo tanda tangan digital ECDSA P-256 dan enkripsi AES-GCM di browser. Kunci demo bersifat sementara dan tidak pernah dikirim ke server.
- **Quantum Browser** — membuka alamat web dan pencarian di tab baru. Hanya URL HTTP/HTTPS yang dibuka.
- **Spesifikasi QPU** — menampilkan konfigurasi simulator perangkat lunak; aplikasi ini tidak tersambung ke perangkat keras quantum.
- **Catatan** — catatan otomatis disimpan di penyimpanan lokal browser.

Lab keamanan adalah sandbox edukasi dan tidak terhubung ke wallet atau jaringan Bitcoin. Jangan masukkan seed phrase/private key. Simulasi tanda tangan tidak memverifikasi identitas Satoshi Nakamoto atau melindungi siapa pun maupun aset nyata.

## Menjalankan secara lokal

Buka `index.html` di browser, atau jalankan server statis:

```sh
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## GitHub Pages

Workflow pada `.github/workflows/pages.yml` menerbitkan situs secara otomatis setiap ada push ke branch `main`. Pastikan **Settings → Pages → Build and deployment → Source** diatur ke **GitHub Actions**. Situs tersedia di `https://bitcoinquantum-arch.github.io/quantum-desktop/` setelah workflow deployment pertama berhasil.
