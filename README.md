# Quantum Desktop

Quantum workstation web interaktif dengan simulator qubit, kalkulator crypto, pusat edukasi keamanan pascakuantum, Chrome-style browser preview, File Explorer berbasis file picker, terminal virtual, 12 game offline, simulasi paper trading, spesifikasi simulator, dan Catatan. Layar login awal memakai kode tantangan demo yang berubah setiap 30 detik; kode terlihat ini bukan autentikasi atau keamanan kriptografi. Menu Start menyediakan restart dan shutdown simulasi; tidak ada kontrol yang mematikan perangkat nyata. Antarmuka tersedia dalam Bahasa Indonesia, Inggris, Mandarin Sederhana, Korea, dan Jepang; tata letak dapat mengikuti layar otomatis atau dipilih manual dalam mode Desktop/Mobile. Jendela bisa dipindah dengan mouse/sentuh atau fokuskan title bar lalu gunakan tombol panah; keyboard menyediakan `Alt+F4`, `Ctrl+L`, dan `Ctrl+Alt+1–9` untuk pintasan aplikasi.

## Aplikasi

- **Quantum Lab** — simulator edukasi satu qubit dengan gerbang Hadamard, pengukuran, dan reset.
- **Solana Token Launch** — menyusun ringkasan metadata token lalu membuka Pump.fun agar pengguna melanjutkan dengan wallet sendiri. Aplikasi ini tidak membuat token atau mengirim transaksi; program launch digunakan bersama dan token yang berhasil dibuat memperoleh alamat mint unik. Peluncuran mainnet memakai SOL sungguhan.
- **BNB Token Creator** — membuat source Solidity BEP-20 yang menanam nama token, simbol, dan supply tetap langsung di kode; nama identifier kontrak dan nama file `.sol` bisa diatur. Alamat kontrak ditentukan blockchain saat deployment, bukan dipilih manual. Source dapat dikompilasi dan di-deploy sendiri melalui Remix dengan wallet; aplikasi tidak menyimpan private key atau mengirim transaksi.
- **Kalkulator Crypto** — konversi BTC, ETH, SOL, BNB, XRP, DOGE, ADA, USDT, USD, dan IDR menggunakan harga CoinGecko. Harga terakhir disimpan di browser untuk kondisi offline.
- **Quantum Security Center** — checklist kesiapan pascakuantum untuk crypto/aset digital, layanan keuangan, dan data; wallet QCOIN fiktif dengan transfer simulasi lokal; serta demo tanda tangan klasik ECDSA dan enkripsi AES-GCM. Checklist hanya menghitung item yang ditandai secara lokal—tidak memindai atau mengamankan sistem nyata. Demo tidak terhubung ke jaringan; wallet tidak memiliki kunci/alamat blockchain dan saldonya tidak memiliki nilai.
- **Chrome** — pratinjau web bergaya browser di dalam simulasi, dengan pintasan Wikipedia dan peta OpenStreetMap untuk iframe. Mesin pencari seperti Google dan DuckDuckGo biasanya menolak tampilan tertanam; buka situs tersebut di tab browser perangkat. Ini bukan Google Chrome atau mesin browser mandiri.
- **File Explorer** — mencantumkan hanya file yang dipilih manual lewat file picker browser. File tidak diunggah; pratinjau teks aman dibatasi 1 MB.
- **Terminal** — shell virtual terbatas (`help`, `about`, `status`, `date`, `pwd`, `ls`, `clear`, `echo`). Tidak menjalankan perintah OS atau mengakses file perangkat.
- **Games** — 12 game offline, termasuk **Omenfire**, game shooter arcade 2D dengan 100 gelombang, kontrol keyboard dan tombol sentuh. Buka langsung di [Omenfire](https://quantumdeskrip.github.io/quantum-desktop/#omenfire).
- **Paper Trading** — latihan beli/jual dengan saldo virtual USD 10.000 dan harga pasar publik bila tersedia. Tidak terhubung ke exchange/wallet dan tidak mengirim order.
- **Daftar Tugas** — tambah, tandai selesai, filter, dan hapus tugas; tersimpan lokal di browser.
- **Timer Fokus** — timer Pomodoro dengan sesi fokus 25 menit, istirahat 5 menit, dan jumlah sesi selesai.
- **Konverter Satuan** — konversi panjang, berat, suhu, dan ukuran data tanpa koneksi API.
- **Server Lokal** — jalankan situs dari PC dengan XAMPP (Apache + PHP) atau Node.js dan akses dari perangkat lain pada Wi-Fi yang sama. Node.js menampilkan RAM dan uptime host; PHP hanya menampilkan status aktif. Ini bukan penggabungan RAM antarperangkat atau VPS publik.
- **Spesifikasi QPU** — menampilkan konfigurasi simulator perangkat lunak; aplikasi ini tidak tersambung ke perangkat keras quantum.
- **Catatan** — catatan otomatis disimpan di penyimpanan lokal browser dan dapat diunduh sebagai Word (.docx) atau PDF.
- **Android Simulator** — mockup layar ponsel virtual dengan home screen dan navigasi demo; tidak menjalankan Android atau mengakses ponsel nyata.

Pusat keamanan adalah alat edukasi, bukan layanan perlindungan atau sertifikasi. Standar pascakuantum yang disebutkan hanyalah referensi; transisi nyata memerlukan penilaian profesional, standar terkini, dan pengujian. Demo ECDSA adalah kriptografi klasik, bukan tanda tangan tahan-kuantum. Wallet QCOIN sepenuhnya fiktif dan transfer hanya mengubah angka di halaman. Jangan masukkan seed phrase, private key, kredensial, atau data sensitif.

## Menjalankan secara lokal

Buka `index.html` di browser, atau jalankan server statis:

```sh
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Akses dari ponsel/PC di jaringan lokal

### Menggunakan XAMPP

1. Salin atau ekstrak seluruh folder repository ke `C:\xampp\htdocs\quantum-desktop`.
2. Buka XAMPP Control Panel dan mulai **Apache**.
3. Di PC host, buka `http://localhost/quantum-desktop/`. Pastikan folder `api/status.php` ikut disalin agar panel Server Lokal menampilkan status XAMPP.
4. Di perangkat lain pada Wi-Fi yang sama, buka `http://ALAMAT-IP-PC/quantum-desktop/` (contoh `http://192.168.1.10/quantum-desktop/`). Izinkan Apache melalui firewall Windows hanya pada jaringan privat jika diminta.

XAMPP menjalankan aplikasi web di PC host; simulator qubit tetap merupakan simulasi perangkat lunak, bukan komputer kuantum fisik. Endpoint PHP hanya melaporkan status aktif dan tidak membuka akses ke file atau shell PC. PHP di XAMPP tidak menyediakan statistik RAM dan uptime sistem host untuk panel.

XAMPP lokal tidak otomatis membuat situs publik di internet. Jangan mengekspos XAMPP ke internet atau mengaktifkan port forwarding. Untuk akses publik, gunakan VPS/hosting terkelola dengan HTTPS, pembaruan keamanan, dan konfigurasi server yang sesuai.

### Menggunakan server Node.js

Pasang Node.js 18 atau lebih baru, lalu dari folder proyek jalankan:

```sh
node server.js --lan
```

Server akan mencetak alamat LAN PC host. Buka alamat tersebut di ponsel/PC lain yang terhubung ke Wi-Fi yang sama. Tanpa `--lan`, server hanya menerima koneksi dari perangkat host itu sendiri. Server ini hanya menyajikan file web yang diizinkan dan endpoint status RAM/uptime; tidak menjalankan aplikasi pengguna atau membuat VPS publik. Jangan mengeksposnya lewat port forwarding. GitHub Pages tetap merupakan hosting file statis dan tidak dapat memakai RAM perangkat pengunjung.

## GitHub Pages

Workflow pada `.github/workflows/pages.yml` menerbitkan situs secara otomatis setiap ada push ke branch `main`. **Settings → Pages → Build and deployment → Source** diatur ke **GitHub Actions**. Situs repository ini tersedia di `https://quantumdeskrip.github.io/quantum-desktop/`. URL langsung Omenfire: `https://quantumdeskrip.github.io/quantum-desktop/#omenfire`.
