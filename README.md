# Quantum Desktop

Quantum workstation web interaktif dengan simulator qubit, kalkulator crypto, lab keamanan kriptografi lokal, browser, spesifikasi simulator, dan Catatan. Jendela aplikasi dapat dipindah, diperbesar, diminimalkan, atau ditutup.

## Aplikasi

- **Quantum Lab** — simulator edukasi satu qubit dengan gerbang Hadamard, pengukuran, dan reset.
- **Kalkulator Crypto** — konversi BTC, ETH, SOL, BNB, XRP, DOGE, ADA, USDT, USD, dan IDR menggunakan harga CoinGecko. Harga terakhir disimpan di browser untuk kondisi offline.
- **Crypto Security Lab** — demo pemfaktoran modulus kecil, wallet QCOIN fiktif dengan transfer simulasi lokal, tanda tangan digital ECDSA P-256, dan enkripsi AES-GCM di browser. Simulasi pemfaktoran mencari periode secara klasik pada contoh kecil; bukan implementasi komputer kuantum atau serangan terhadap kripto nyata. Wallet demo tidak memiliki kunci/alamat blockchain, tidak terhubung ke jaringan, dan saldonya tidak memiliki nilai.
- **Quantum Browser** — membuka alamat web dan pencarian langsung di jendela aplikasi. Beberapa situs melarang tampilan tertanam; tersedia pilihan untuk membuka situs tersebut di tab baru. Hanya URL HTTP/HTTPS yang dibuka, dan konten eksternal berjalan dalam iframe terisolasi.
- **Spesifikasi QPU** — menampilkan konfigurasi simulator perangkat lunak; aplikasi ini tidak tersambung ke perangkat keras quantum.
- **Catatan** — catatan otomatis disimpan di penyimpanan lokal browser.

Lab keamanan adalah sandbox edukasi dan tidak terhubung ke wallet atau jaringan Bitcoin. Demo pemfaktoran hanya menerima contoh N=15, 21, 35, dan 77; wallet QCOIN sepenuhnya fiktif dan transfernya hanya mengubah angka di halaman. Jangan masukkan seed phrase/private key. Simulasi tanda tangan tidak memverifikasi identitas Satoshi Nakamoto atau melindungi siapa pun maupun aset nyata.

## Menjalankan secara lokal

Buka `index.html` di browser, atau jalankan server statis:

```sh
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## GitHub Pages

Workflow pada `.github/workflows/pages.yml` menerbitkan situs secara otomatis setiap ada push ke branch `main`. Pastikan **Settings → Pages → Build and deployment → Source** diatur ke **GitHub Actions**. Situs tersedia di `https://bitcoinquantum-arch.github.io/quantum-desktop/` setelah workflow deployment pertama berhasil.
