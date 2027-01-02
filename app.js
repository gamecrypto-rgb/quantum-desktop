const localeRows = [
  ["Quantum Desktop", "Quantum Desktop", "量子桌面", "양자 데스크톱", "量子デスクトップ"],
  ["Server Lokal", "Local Server", "本地服务器", "로컬 서버", "ローカルサーバー"],
  ["Aktif", "Online", "运行中", "온라인", "稼働中"],
  ["Tidak aktif", "Offline", "未运行", "오프라인", "停止中"],
  ["Tidak dapat dijangkau", "Unreachable", "无法连接", "연결할 수 없음", "接続できません"],
  ["Kode tantangan berubah setiap 30 detik · perbarui dalam {seconds} dtk.", "Challenge code changes every 30 seconds · refreshes in {seconds}s.", "挑战码每 30 秒更换 · {seconds} 秒后刷新。", "인증 코드는 30초마다 변경됩니다 · {seconds}초 후 갱신.", "チャレンジコードは30秒ごとに更新 · あと{seconds}秒。"],
  ["Kode tersalin. Tempel di kolom login.", "Code copied. Paste it into the login field.", "代码已复制，请粘贴到登录栏。", "코드를 복사했습니다. 로그인 칸에 붙여넣으세요.", "コードをコピーしました。ログイン欄に貼り付けてください。"],
  ["Penyalinan otomatis gagal; kode dipilih agar bisa disalin manual.", "Automatic copy failed; the code is selected for manual copying.", "自动复制失败；已选中代码，可手动复制。", "자동 복사에 실패했습니다. 수동 복사를 위해 코드를 선택했습니다.", "自動コピーに失敗しました。手動コピーできるようコードを選択しました。"],
  ["Kode salah atau kedaluwarsa. Salin kode terbaru dan coba lagi.", "The code is incorrect or expired. Copy the latest code and try again.", "代码错误或已过期。请复制最新代码并重试。", "코드가 틀렸거나 만료되었습니다. 최신 코드를 복사해 다시 시도하세요.", "コードが間違っているか期限切れです。最新のコードをコピーして再試行してください。"],
  ["Kode tantangan tidak tersedia karena generator acak aman browser tidak didukung.", "Challenge code unavailable because this browser does not support secure randomness.", "此浏览器不支持安全随机数，无法生成挑战码。", "브라우저가 안전한 난수를 지원하지 않아 인증 코드를 만들 수 없습니다.", "ブラウザーが安全な乱数に対応していないため、チャレンジコードを生成できません。"],
  ["Tampilan", "Display", "显示", "화면", "表示"],
  ["Masuk ke Quantum Desktop", "Sign in to Quantum Desktop", "登录 Quantum Desktop", "Quantum Desktop 로그인", "Quantum Desktopにログイン"],
  ["Masukkan nama dan kode tantangan yang ditampilkan. Kode baru dibuat setiap 30 detik.", "Enter your name and the displayed challenge code. A new code is generated every 30 seconds.", "输入姓名和显示的挑战码。每 30 秒生成一个新代码。", "이름과 표시된 인증 코드를 입력하세요. 코드는 30초마다 새로 생성됩니다.", "名前と表示されたチャレンジコードを入力してください。コードは30秒ごとに更新されます。"],
  ["Nama pengguna", "User name", "用户名", "사용자 이름", "ユーザー名"],
  ["Kode tantangan aktif", "Active challenge code", "当前挑战码", "현재 인증 코드", "現在のチャレンジコード"],
  ["Salin kode", "Copy code", "复制代码", "코드 복사", "コードをコピー"],
  ["Tempel kode di sini", "Paste code here", "在此粘贴代码", "여기에 코드를 붙여넣으세요", "ここにコードを貼り付け"],
  ["Masuk", "Sign in", "登录", "로그인", "ログイン"],
  ["Demo edukasi: kode terlihat ini bukan password, autentikasi, atau bukti keamanan tahan-kuantum.", "Educational demo: this visible code is not a password, authentication, or proof of quantum-resistant security.", "教育演示：此可见代码不是密码、身份验证或抗量子安全证明。", "교육용 데모: 표시된 코드는 비밀번호나 인증 수단, 양자내성 보안 증명이 아닙니다.", "教育用デモです。この表示コードはパスワード、認証、耐量子セキュリティの証明ではありません。"],
  ["Komputer simulasi dimatikan", "Simulation is shut down", "模拟器已关闭", "시뮬레이션이 종료되었습니다", "シミュレーションを終了しました"],
  ["Perangkat fisik tidak dimatikan. Nyalakan kembali simulasi untuk kembali ke layar login.", "Your physical device is unaffected. Turn the simulation back on to return to the login screen.", "实体设备不会关机。重新开启模拟器即可返回登录页面。", "실제 기기는 꺼지지 않습니다. 시뮬레이션을 다시 켜면 로그인 화면으로 돌아갑니다.", "実際の端末はシャットダウンされません。シミュレーションを再開するとログイン画面に戻ります。"],
  ["Nyalakan simulasi", "Power on simulation", "启动模拟器", "시뮬레이션 켜기", "シミュレーションを起動"],
  ["Mulai ulang simulasi", "Restart simulation", "重启模拟器", "시뮬레이션 다시 시작", "シミュレーションを再起動"],
  ["Matikan simulasi", "Shut down simulation", "关闭模拟器", "시뮬레이션 종료", "シミュレーションをシャットダウン"],
  ["Sistem simulasi dimulai ulang. Masuk kembali dengan kode terbaru.", "Simulation restarted. Sign in again with the latest code.", "模拟器已重启。请使用最新代码重新登录。", "시뮬레이션이 다시 시작되었습니다. 최신 코드로 다시 로그인하세요.", "シミュレーションを再起動しました。最新のコードで再度ログインしてください。"],
  ["Restart", "Restart", "重新启动", "다시 시작", "再起動"],
  ["Shut down", "Shut down", "关机", "종료", "シャットダウン"],
  ["HOST WEB DI PERANGKATMU", "HOST THE WEB APP ON YOUR DEVICE", "在你的设备上托管网页", "기기에서 웹 앱 호스팅", "デバイスでウェブアプリをホスト"],
  ["Jalankan sebagai server lokal", "Run as a local server", "作为本地服务器运行", "로컬 서버로 실행", "ローカルサーバーとして実行"],
  ["Jalankan Quantum Desktop dengan XAMPP (Apache + PHP) atau Node.js. Perangkat lain dapat mengaksesnya melalui jaringan Wi-Fi yang sama.", "Run Quantum Desktop with XAMPP (Apache + PHP) or Node.js. Other devices can access it over the same Wi-Fi network.", "使用 XAMPP（Apache + PHP）或 Node.js 运行量子桌面。同一 Wi-Fi 网络中的其他设备可以访问。", "XAMPP(Apache + PHP) 또는 Node.js로 Quantum Desktop을 실행하세요. 같은 Wi-Fi 네트워크의 다른 기기에서 접속할 수 있습니다.", "XAMPP（Apache + PHP）またはNode.jsでQuantum Desktopを実行します。同じWi-Fiネットワーク上の他の端末からアクセスできます。"],
  ["Status server", "Server status", "服务器状态", "서버 상태", "サーバー状態"],
  ["Memeriksa server lokal…", "Checking local server…", "正在检查本地服务器…", "로컬 서버 확인 중…", "ローカルサーバーを確認中…"],
  ["Perbarui status", "Refresh status", "刷新状态", "상태 새로고침", "状態を更新"],
  ["Status server tersedia saat dijalankan melalui XAMPP atau server Node.js.", "Server status is available when run through XAMPP or the Node.js server.", "通过 XAMPP 或 Node.js 服务器运行时可查看服务器状态。", "XAMPP 또는 Node.js 서버로 실행하면 서버 상태를 확인할 수 있습니다.", "XAMPPまたはNode.jsサーバー経由で実行するとサーバー状態を確認できます。"],
  ["Status server lokal berhasil dimuat.", "Local server status loaded.", "本地服务器状态已加载。", "로컬 서버 상태를 불러왔습니다.", "ローカルサーバー 상태를 불러왔습니다."],
  ["API status tidak ditemukan. Aktifkan Apache di XAMPP atau jalankan `node server.js --lan`; GitHub Pages tidak menjalankan server host.", "Status API not found. Start Apache in XAMPP or run `node server.js --lan`; GitHub Pages does not run a host server.", "未找到状态 API。请在 XAMPP 中启动 Apache，或运行 `node server.js --lan`；GitHub Pages 不会运行主机服务器。", "상태 API를 찾을 수 없습니다. XAMPP에서 Apache를 시작하거나 `node server.js --lan`을 실행하세요. GitHub Pages는 호스트 서버를 실행하지 않습니다.", "状態APIが見つかりません。XAMPPでApacheを起動するか `node server.js --lan` を実行してください。GitHub Pagesはホストサーバーを実行しません。"],
  ["Server lokal tidak dapat dijangkau. Pastikan Apache di XAMPP atau `node server.js --lan` berjalan.", "Local server is unreachable. Make sure XAMPP Apache or `node server.js --lan` is running.", "无法连接本地服务器。请确认 XAMPP Apache 或 `node server.js --lan` 正在运行。", "로컬 서버에 연결할 수 없습니다. XAMPP Apache 또는 `node server.js --lan`이 실행 중인지 확인하세요.", "ローカルサーバーに接続できません。XAMPP Apacheまたは `node server.js --lan` が実行中か確認してください。"],
  ["Solana Token Launch", "Solana Token Launch", "Solana 代币发行", "Solana 토큰 출시", "Solanaトークン発行"],
  ["SIAPKAN PELUNCURAN TOKEN", "PREPARE A TOKEN LAUNCH", "准备发行代币", "토큰 출시 준비", "トークン発行の準備"],
  ["Siapkan token Solana", "Prepare a Solana token", "准备 Solana 代币", "Solana 토큰 준비", "Solanaトークンを準備"],
  ["Isi detail token, salin ringkasannya, lalu lanjutkan di Pump.fun dengan wallet-mu.", "Enter token details, copy the summary, then continue on Pump.fun with your wallet.", "填写代币信息、复制摘要，然后使用你的钱包前往 Pump.fun 继续。", "토큰 정보를 입력하고 요약을 복사한 다음 지갑으로 Pump.fun에서 계속하세요.", "トークン情報を入力して概要をコピーし、ウォレットを使ってPump.funで続行します。"],
  ["Masukkan nama token", "Enter a token name", "输入代币名称", "토큰 이름 입력", "トークン名を入力"],
  ["Contoh: QCOIN", "Example: QCOIN", "例如：QCOIN", "예: QCOIN", "例：QCOIN"],
  ["Simbol (ticker)", "Symbol (ticker)", "符号（Ticker）", "심볼 (티커)", "シンボル（ティッカー）"],
  ["Deskripsi", "Description", "描述", "설명", "説明"],
  ["Situs resmi (opsional)", "Website (optional)", "网站（可选）", "웹사이트 (선택)", "公式サイト（任意）"],
  ["Nama token", "Token name", "代币名称", "토큰 이름", "トークン名"],
  ["Ringkas proyek dan kegunaan token...", "Briefly describe the project and token utility...", "简要描述项目和代币用途...", "프로젝트와 토큰 용도를 간단히 설명하세요...", "プロジェクトとトークンの用途を簡潔に説明..."],
  ["Buat ringkasan", "Create summary", "生成摘要", "요약 만들기", "概要を作成"],
  ["Salin ringkasan", "Copy summary", "复制摘要", "요약 복사", "概要をコピー"],
  ["Buka Pump.fun untuk melanjutkan", "Continue on Pump.fun", "前往 Pump.fun 继续", "Pump.fun에서 계속하기", "Pump.funで続行"],
  ["Ringkasan token", "Token summary", "代币摘要", "토큰 요약", "トークン概要"],
  ["Isi nama, simbol, dan deskripsi token untuk membuat ringkasan.", "Enter a token name, symbol, and description to create a summary.", "输入代币名称、符号和描述以生成摘要。", "토큰 요약을 만들려면 이름, 심볼, 설명을 입력하세요.", "概要を作成するにはトークン名、シンボル、説明を入力してください。"],
  ["Ringkasan token dibuat di perangkat ini; token belum diterbitkan.", "Token summary created on this device; the token has not been launched.", "代币摘要已在此设备生成；代币尚未发行。", "이 기기에서 토큰 요약을 만들었습니다. 토큰은 아직 출시되지 않았습니다.", "このデバイスでトークン概要を作成しました。トークンはまだ発行されていません。"],
  ["Ringkasan tersalin. Periksa detail dan transaksi di Pump.fun sebelum menyetujui wallet.", "Summary copied. Verify details and the transaction on Pump.fun before approving in your wallet.", "摘要已复制。请在钱包批准前于 Pump.fun 核对信息和交易。", "요약을 복사했습니다. 지갑에서 승인하기 전에 Pump.fun에서 정보와 거래를 확인하세요.", "概要をコピーしました。ウォレットで承認する前にPump.funで情報と取引を確認してください。"],
  ["Penyalinan otomatis gagal. Ringkasan dipilih agar bisa disalin manual.", "Automatic copy failed. The summary is selected for manual copying.", "自动复制失败。已选中摘要，可手动复制。", "자동 복사에 실패했습니다. 수동 복사를 위해 요약을 선택했습니다.", "自動コピーに失敗しました。手動コピーできるよう概要を選択しました。"],
  ["Di Pump.fun, program peluncuran digunakan bersama; setiap token yang berhasil dibuat mendapat alamat mint Solana unik. Aplikasi ini hanya menyiapkan ringkasan dan tidak mengirim transaksi.", "Pump.fun uses a shared launch program; each successfully created token receives a unique Solana mint address. This app only prepares a summary and does not send transactions.", "Pump.fun 使用共享的发行程序；每个成功创建的代币都会获得唯一的 Solana Mint 地址。本应用仅准备摘要，不发送交易。", "Pump.fun은 공유 출시 프로그램을 사용하며, 성공적으로 생성된 각 토큰에는 고유한 Solana 민트 주소가 부여됩니다. 이 앱은 요약만 준비하며 거래를 보내지 않습니다.", "Pump.funでは共有のローンチプログラムを使用し、作成に成功した各トークンに固有のSolana Mintアドレスが付与されます。このアプリは概要を準備するだけで、取引を送信しません。"],
  ["Batasan & alamat", "Limits & addresses", "限制与地址", "제한 및 주소", "制限とアドレス"],
  ["Risiko transaksi", "Transaction risks", "交易风险", "거래 위험", "取引リスク"],
  ["Pump.fun adalah layanan pihak ketiga. Peluncuran mainnet memakai SOL sungguhan; tinjau biaya, otoritas token, risiko, dan transaksi wallet. Jangan pernah memasukkan seed phrase atau private key di sini.", "Pump.fun is a third-party service. Mainnet launches use real SOL; review fees, token authorities, risks, and wallet transactions. Never enter a seed phrase or private key here.", "Pump.fun 是第三方服务。主网发行会使用真实 SOL；请检查费用、代币权限、风险和钱包交易。请勿在此输入助记词或私钥。", "Pump.fun은 타사 서비스입니다. 메인넷 출시에는 실제 SOL이 사용됩니다. 수수료, 토큰 권한, 위험 및 지갑 거래를 확인하세요. 시드 구문이나 개인 키를 여기에 입력하지 마세요.", "Pump.funはサードパーティサービスです。メインネットでの発行には実際のSOLを使用します。手数料、トークン権限、リスク、ウォレット取引を確認してください。シードフレーズや秘密鍵をここに入力しないでください。"],
  ["BEP-20 Token Creator", "BEP-20 Token Creator", "BEP-20 代币创建器", "BEP-20 토큰 생성기", "BEP-20トークン作成"],
  ["KONTRAK SOLIDITY UNTUK BNB SMART CHAIN", "SOLIDITY CONTRACT FOR BNB SMART CHAIN", "BNB Smart Chain 的 Solidity 合约", "BNB 스마트 체인용 Solidity 컨트랙트", "BNB Smart Chain用Solidityコントラクト"],
  ["Buat kontrak BEP-20", "Create a BEP-20 contract", "创建 BEP-20 合约", "BEP-20 컨트랙트 만들기", "BEP-20コントラクトを作成"],
  ["Masukkan nama kontrak, nama token, simbol, dan supply awal. Source Solidity memuat metadata token; deployment dilakukan sendiri melalui Remix dan wallet.", "Enter a contract name, token name, symbol, and initial supply. The Solidity source includes the token metadata; deploy it yourself with Remix and your wallet.", "输入合约名称、代币名称、符号和初始供应量。Solidity 源码会包含代币元数据；请通过 Remix 和钱包自行部署。", "컨트랙트 이름, 토큰 이름, 심볼, 초기 공급량을 입력하세요. Solidity 소스에 토큰 메타데이터가 포함되며 Remix와 지갑으로 직접 배포합니다.", "コントラクト名、トークン名、シンボル、初期供給量を入力します。Solidityソースにトークン情報が含まれ、Remixとウォレットで自分でデプロイします。"],
  ["Nama kontrak Solidity", "Solidity contract name", "Solidity 合约名称", "Solidity 컨트랙트 이름", "Solidityコントラクト名"],
  ["Identifier kontrak bisa diubah; ini bukan alamat blockchain.", "The contract identifier is customizable; this is not a blockchain address.", "合约标识符可自定义；这不是区块链地址。", "컨트랙트 식별자는 변경할 수 있지만 블록체인 주소는 아닙니다.", "コントラクト識別子は変更できますが、ブロックチェーンアドレスではありません。"],
  ["Nama kontrak harus menjadi identifier Solidity yang valid dan bukan keyword khusus.", "The contract name must be a valid Solidity identifier, not a reserved keyword.", "合约名称必须是有效的 Solidity 标识符，且不能是保留字。", "컨트랙트 이름은 유효한 Solidity 식별자여야 하며 예약어는 사용할 수 없습니다.", "コントラクト名は有効なSolidity識別子で、予約語以外にしてください。"],
  ["Nama token tidak boleh berisi karakter kontrol.", "Token name cannot contain control characters.", "代币名称不能包含控制字符。", "토큰 이름에는 제어 문자를 포함할 수 없습니다.", "トークン名に制御文字は使用できません。"],
  ["Nama token...", "Token name...", "代币名称...", "토큰 이름...", "トークン名..."],
  ["Simbol", "Symbol", "代币符号", "심볼", "シンボル"],
  ["Supply awal (token)", "Initial supply (tokens)", "初始供应量（代币）", "초기 공급량 (토큰)", "初期供給量（トークン）"],
  ["Supply harus bilangan bulat antara 1 dan 1.000.000.000.000.000.000 token.", "Supply must be a whole number from 1 to 1,000,000,000,000,000,000 tokens.", "供应量必须是 1 到 1,000,000,000,000,000,000 之间的整数。", "공급량은 1부터 1,000,000,000,000,000,000 사이의 정수여야 합니다.", "供給量は1から1,000,000,000,000,000,000までの整数にしてください。"],
  ["Nama token tidak boleh kosong.", "Token name cannot be blank.", "代币名称不能为空。", "토큰 이름은 비워 둘 수 없습니다.", "トークン名は空欄にできません。"],
  ["Buat kontrak Solidity", "Generate Solidity contract", "生成 Solidity 合约", "Solidity 컨트랙트 생성", "Solidityコントラクトを生成"],
  ["Salin kode Solidity", "Copy Solidity code", "复制 Solidity 代码", "Solidity 코드 복사", "Solidityコードをコピー"],
  ["Unduh file .sol", "Download .sol file", "下载 .sol 文件", ".sol 파일 다운로드", ".solファイルをダウンロード"],
  ["Buka Remix", "Open Remix", "打开 Remix", "Remix 열기", "Remixを開く"],
  ["Source Solidity", "Solidity source", "Solidity 源码", "Solidity 소스", "Solidityソース"],
  ["Klik Buat kontrak Solidity untuk menghasilkan source dengan semua metadata token tertanam.", "Click Generate Solidity contract to create source with all token metadata embedded.", "点击“生成 Solidity 合约”以创建包含所有代币元数据的源码。", "Solidity 컨트랙트 만들기를 눌러 토큰 메타데이터가 포함된 소스를 생성하세요.", "Solidityコントラクトを作成をクリックして、すべてのトークン情報を含むソースを生成します。"],
  ["Nama token, simbol, dan supply sudah tertanam di source; constructor tidak membutuhkan input.", "The token name, symbol, and supply are embedded in the source; the constructor needs no inputs.", "代币名称、符号和供应量已写入源码；构造函数无需输入。", "토큰 이름, 심볼, 공급량이 소스에 포함되어 컨스트럭터 입력이 필요하지 않습니다.", "トークン名、シンボル、供給量はソースに含まれているため、コンストラクター入力は不要です。"],
  ["Buat dan unduh file Solidity dengan nama kontrak yang dipilih.", "Generate and download the Solidity file using the chosen contract name.", "使用所选合约名称生成并下载 Solidity 文件。", "선택한 컨트랙트 이름으로 Solidity 파일을 만들고 다운로드하세요.", "選択したコントラクト名でSolidityファイルを作成してダウンロードします。"],
  ["Buka Remix, impor file .sol, pilih compiler Solidity 0.8.24, lalu compile.", "Open Remix, import the .sol file, select Solidity compiler 0.8.24, then compile.", "打开 Remix，导入 .sol 文件，选择 Solidity 0.8.24 编译器并编译。", "Remix를 열고 .sol 파일을 가져와 Solidity 컴파일러 0.8.24를 선택한 뒤 컴파일하세요.", "Remixを開き、.solファイルを読み込み、Solidityコンパイラー0.8.24を選択してコンパイルします。"],
  ["Di Remix pilih Injected Provider wallet dan jaringan BNB Chain, compile, lalu setujui deployment di wallet. Constructor tidak memerlukan input.", "In Remix, choose an injected wallet provider and BNB Chain, compile, then approve deployment in your wallet. The constructor has no inputs.", "在 Remix 中选择注入的钱包提供程序和 BNB Chain，编译后在钱包中批准部署。构造函数无需输入。", "Remix에서 Injected Provider 지갑과 BNB Chain을 선택하고 컴파일한 다음 지갑에서 배포를 승인하세요. 생성자 입력은 필요하지 않습니다.", "RemixでInjected ProviderウォレットとBNB Chainを選び、コンパイルしてからウォレットでデプロイを承認します。コンストラクター入力は不要です。"],
  ["Belum ada kontrak. Isi semua kolom lalu buat kode Solidity.", "No contract yet. Complete all fields and generate the Solidity code.", "尚无合约。填写所有字段并生成 Solidity 代码。", "컨트랙트가 없습니다. 모든 항목을 입력하고 Solidity 코드를 생성하세요.", "コントラクトはまだありません。すべての項目を入力してSolidityコードを生成してください。"],
  ["Source BEP-20 dibuat di browser dengan nama, simbol, dan supply tertanam. Belum di-deploy ke blockchain.", "BEP-20 source generated in the browser with the name, symbol, and supply embedded. It has not been deployed to a blockchain.", "已在浏览器中生成包含名称、符号和供应量的 BEP-20 源码，尚未部署到区块链。", "이름, 심볼, 공급량이 포함된 BEP-20 소스를 브라우저에서 만들었습니다. 블록체인에는 아직 배포되지 않았습니다.", "名前、シンボル、供給量を含むBEP-20ソースをブラウザーで作成しました。ブロックチェーンにはまだデプロイされていません。"],
  ["Kode tersalin. Buka Remix untuk kompilasi dan deployment setelah memeriksa kode.", "Code copied. Open Remix to compile and deploy after reviewing the code.", "代码已复制。检查代码后打开 Remix 进行编译和部署。", "코드를 복사했습니다. 코드를 검토한 후 Remix에서 컴파일하고 배포하세요.", "コードをコピーしました。コードを確認してからRemixでコンパイル・デプロイしてください。"],
  ["Penyalinan otomatis gagal; kode dipilih agar bisa disalin manual.", "Automatic copy failed; the code is selected for manual copying.", "自动复制失败；已选中代码，可手动复制。", "자동 복사 실패. 수동 복사를 위해 코드를 선택했습니다.", "自動コピーに失敗しました。手動コピーできるようコードを選択しました。"],
  ["File Solidity berhasil diunduh.", "Solidity file downloaded.", "Solidity 文件已下载。", "Solidity 파일을 다운로드했습니다.", "Solidityファイルをダウンロードしました。"],
  ["Nama token, simbol, dan supply awal tertanam di source. Alamat smart contract dibuat oleh blockchain saat deployment dan tidak bisa dipilih bebas. Supply ini tetap dan tidak memiliki fungsi mint/admin. Deployment sungguhan memerlukan wallet dan BNB untuk gas.", "The token name, symbol, and initial supply are embedded in the source. The blockchain generates the smart contract address at deployment; it cannot be freely chosen. The supply is fixed with no mint/admin function. Real deployment requires a wallet and BNB for gas.", "代币名称、符号和初始供应量已写入源码。智能合约地址由区块链在部署时生成，不能自由指定。供应量固定且没有增发/管理员功能。实际部署需要钱包和 BNB 支付 gas。", "토큰 이름, 심볼, 초기 공급량이 소스에 포함됩니다. 스마트 컨트랙트 주소는 배포 시 블록체인이 생성하므로 임의로 선택할 수 없습니다. 공급량은 고정이고 민트/관리자 기능이 없습니다. 실제 배포에는 지갑과 가스용 BNB가 필요합니다.", "トークン名、シンボル、初期供給量はソースに含まれます。スマートコントラクトアドレスはデプロイ時にブロックチェーンが生成するため、自由には選べません。供給量は固定で、追加発行/管理者機能はありません。実際のデプロイにはウォレットとガス用BNBが必要です。"],
  ["Remix adalah layanan pihak ketiga. Periksa source, network (BNB Chain mainnet atau testnet), supply, alamat wallet, dan estimasi gas sebelum menyetujui transaksi. Kode ini contoh sederhana, bukan audit keamanan.", "Remix is a third-party service. Verify the source, network (BNB Chain mainnet or testnet), supply, wallet address, and gas estimate before approving. This code is a simple example, not a security audit.", "Remix 是第三方服务。批准前请核对源码、网络（BNB Chain 主网或测试网）、供应量、钱包地址和 gas 估算。此代码仅为简单示例，未经安全审计。", "Remix는 타사 서비스입니다. 승인 전에 소스, 네트워크(BNB Chain 메인넷 또는 테스트넷), 공급량, 지갑 주소 및 가스 추정치를 확인하세요. 이 코드는 보안 감사가 아닌 간단한 예시입니다.", "Remixはサードパーティサービスです。承認前にソース、ネットワーク（BNB Chainメインネットまたはテストネット）、供給量、ウォレットアドレス、ガス見積もりを確認してください。このコードは監査済みではない簡単な例です。"],
  ["Pilih permainan", "Choose a game", "选择游戏", "게임 선택", "ゲームを選択"],
  ["Reaction Test", "Reaction Test", "反应测试", "반응 테스트", "反応テスト"],
  ["Tebak Angka", "Number Guess", "猜数字", "숫자 맞히기", "数字当て"],
  ["Math Sprint", "Math Sprint", "数学冲刺", "수학 스프린트", "計算スプリント"],
  ["Batu Gunting Kertas", "Rock Paper Scissors", "石头剪刀布", "가위바위보", "じゃんけん"],
  ["Tic-Tac-Toe", "Tic-Tac-Toe", "井字棋", "틱택토", "三目並べ"],
  ["Memori Angka", "Number Memory", "数字记忆", "숫자 기억", "数字記憶"],
  ["Tantangan Biner", "Binary Challenge", "二进制挑战", "2진수 챌린지", "2進数チャレンジ"],
  ["Acak Kata", "Word Scramble", "单词重排", "단어 맞추기", "単語並べ替え"],
  ["Urutan Warna", "Color Sequence", "颜色序列", "색상 순서", "色の順番"],
  ["Kuis Quantum", "Quantum Quiz", "量子测验", "양자 퀴즈", "量子クイズ"],
  ["Omenfire · 2D", "Omenfire · 2D", "Omenfire · 2D", "Omenfire · 2D", "Omenfire · 2D"],
  ["Omenfire", "Omenfire", "Omenfire", "Omenfire", "Omenfire"],
  ["Tembak drone, bertahan, dan taklukkan 100 gelombang. Gerak: WASD/panah · Tembak: spasi.", "Shoot drones, survive, and conquer 100 waves. Move: WASD/arrows · Fire: Space.", "击落无人机、坚持生存并征服 100 波。移动：WASD/方向键 · 射击：空格。", "드론을 쏘고 살아남아 100개 웨이브를 정복하세요. 이동: WASD/방향키 · 발사: 스페이스.", "ドローンを撃ち、100ウェーブを生き抜こう。移動: WASD/矢印キー · 発射: Space。"],
  ["Tunggu sinyal lalu klik secepat mungkin.", "Wait for the signal, then click as quickly as you can.", "等待信号，然后尽快点击。", "신호를 기다렸다가 최대한 빨리 클릭하세요.", "合図を待って、できるだけ早くクリックします。"],
  ["Tebak angka rahasia dari 1 sampai 100.", "Guess the secret number from 1 to 100.", "猜出 1 到 100 之间的秘密数字。", "1부터 100 사이의 비밀 숫자를 맞히세요.", "1から100までの秘密の数字を当てます。"],
  ["Jawab sepuluh soal hitung secepat mungkin.", "Answer ten arithmetic questions as quickly as you can.", "尽快回答十道算术题。", "열 개의 계산 문제를 최대한 빨리 푸세요.", "10問の計算問題にできるだけ早く答えます。"],
  ["Pilih batu, gunting, atau kertas untuk melawan komputer.", "Choose rock, paper, or scissors to play against the computer.", "选择石头、剪刀或布与电脑对战。", "컴퓨터를 상대로 바위, 가위, 보를 선택하세요.", "コンピューターとじゃんけんをします。"],
  ["Bergiliran pasang X dan O untuk mendapat tiga simbol sejajar.", "Take turns placing X and O to get three in a row.", "轮流放置 X 和 O，先连成一线者获胜。", "X와 O를 번갈아 놓아 세 개를 한 줄로 만드세요.", "XとOを交互に置き、3つ並べた方が勝ちです。"],
  ["Ingat urutan angka yang makin panjang.", "Remember an increasingly longer sequence of digits.", "记住越来越长的数字序列。", "점점 길어지는 숫자 순서를 기억하세요.", "少しずつ長くなる数字の順番を覚えます。"],
  ["Ubah angka desimal menjadi bilangan biner.", "Convert decimal numbers to binary.", "将十进制数字转换为二进制。", "10진수를 2진수로 변환하세요.", "10進数を2進数に変換します。"],
  ["Susun kembali huruf untuk menemukan kata.", "Rearrange the letters to find the word.", "重新排列字母以找出单词。", "글자를 재배열해 단어를 찾으세요.", "文字を並べ替えて単語を見つけます。"],
  ["Ulangi urutan warna yang ditampilkan.", "Repeat the displayed color sequence.", "重复显示的颜色序列。", "표시된 색상 순서를 반복하세요.", "表示された色の順番を繰り返します。"],
  ["Jawab pertanyaan singkat seputar sains kuantum.", "Answer short questions about quantum science.", "回答量子科学简答题。", "양자 과학에 관한 짧은 질문에 답하세요.", "量子科学に関する短い質問に答えます。"],
  ["RAM host", "Host RAM", "主机内存", "호스트 RAM", "ホストRAM"],
  ["Uptime host", "Host uptime", "主机运行时间", "호스트 가동 시간", "ホスト稼働時間"],
  ["Tidak tersedia oleh PHP", "Not exposed by PHP", "PHP 未提供", "PHP에서 제공하지 않음", "PHPでは取得できません"],
  ["XAMPP aktif. PHP tidak menyediakan RAM dan uptime sistem host; aplikasi tetap dapat digunakan.", "XAMPP is active. PHP does not expose host system RAM or uptime; the app is still available.", "XAMPP 已运行。PHP 不提供主机系统内存和运行时间；应用仍可使用。", "XAMPP가 실행 중입니다. PHP는 호스트 시스템 RAM과 가동 시간을 제공하지 않지만 앱은 계속 사용할 수 있습니다.", "XAMPPは稼働中です。PHPからホストのシステムRAMと稼働時間は取得できませんが、アプリは利用できます。"],
  ["Batasan & keamanan", "Limits & security", "限制与安全", "제한 및 보안", "制限とセキュリティ"],
  ["XAMPP: salin folder proyek ke C:\\xampp\\htdocs\\quantum-desktop, nyalakan Apache, lalu buka http://localhost/quantum-desktop/.", "XAMPP: copy the project folder to C:\\xampp\\htdocs\\quantum-desktop, start Apache, then open http://localhost/quantum-desktop/.", "XAMPP：将项目文件夹复制到 C:\\xampp\\htdocs\\quantum-desktop，启动 Apache，然后打开 http://localhost/quantum-desktop/。", "XAMPP: 프로젝트 폴더를 C:\\xampp\\htdocs\\quantum-desktop에 복사하고 Apache를 시작한 뒤 http://localhost/quantum-desktop/을 여세요.", "XAMPP：プロジェクトフォルダーを C:\\xampp\\htdocs\\quantum-desktop にコピーし、Apacheを起動して http://localhost/quantum-desktop/ を開きます。"],
  ["Di perangkat lain pada Wi-Fi yang sama, buka URL LAN PC host. Untuk XAMPP gunakan `/quantum-desktop/`; untuk Node.js gunakan port `8000`.", "On another device on the same Wi-Fi, open the host PC's LAN URL. For XAMPP use `/quantum-desktop/`; for Node.js use port `8000`.", "在同一 Wi-Fi 的其他设备上打开主机电脑的局域网 URL。XAMPP 使用 `/quantum-desktop/`；Node.js 使用端口 `8000`。", "같은 Wi-Fi의 다른 기기에서 호스트 PC의 LAN URL을 여세요. XAMPP는 `/quantum-desktop/`, Node.js는 포트 `8000`을 사용합니다.", "同じWi-Fi上の別の端末でホストPCのLAN URLを開きます。XAMPPは `/quantum-desktop/`、Node.jsはポート `8000` を使用します。"],
  ["Atau, untuk Node.js 18+, di folder proyek jalankan", "Or, for Node.js 18+, run this from the project folder", "或者，使用 Node.js 18+ 时，在项目目录运行", "또는 Node.js 18 이상을 사용한다면 프로젝트 폴더에서 실행하세요:", "またはNode.js 18以降の場合、プロジェクトフォルダーで実行します:"],
  ["Buka alamat LAN PC host, misalnya", "Open the host PC's LAN address, for example", "打开主机电脑的局域网地址，例如", "호스트 PC의 LAN 주소를 여세요. 예:", "ホストPCのLANアドレスを開きます。例:"],
  ["di perangkat yang terhubung ke Wi-Fi yang sama.", "on a device connected to the same Wi-Fi.", "在连接到同一 Wi-Fi 的设备上访问。", "같은 Wi-Fi에 연결된 기기에서 여세요.", "同じWi-Fiに接続した端末で開きます。"],
  ["GitHub Pages hanya menyajikan file statis dan tidak menjalankan server di PC-mu. XAMPP/Node.js lokal hanya untuk jaringan privat tepercaya; jangan aktifkan port forwarding atau mengekspos XAMPP ke internet. Hosting publik 24/7 memerlukan VPS/hosting terkelola dengan HTTPS dan konfigurasi keamanan.", "GitHub Pages only serves static files and does not run a server on your PC. Local XAMPP/Node.js is for trusted private networks only; do not enable port forwarding or expose XAMPP to the internet. Public 24/7 hosting requires a managed host/VPS with HTTPS and secure configuration.", "GitHub Pages 仅提供静态文件，不会在你的电脑上运行服务器。本地 XAMPP/Node.js 仅适用于可信的专用网络；请勿启用端口转发或将 XAMPP 暴露到互联网。全天候公开托管需要配置 HTTPS 和安全设置的 VPS/托管服务。", "GitHub Pages는 정적 파일만 제공하며 PC에서 서버를 실행하지 않습니다. 로컬 XAMPP/Node.js는 신뢰할 수 있는 사설 네트워크 전용입니다. 포트 포워딩을 켜거나 XAMPP를 인터넷에 노출하지 마세요. 24시간 공개 호스팅에는 HTTPS와 보안 설정이 적용된 VPS/관리형 호스팅이 필요합니다.", "GitHub Pagesは静的ファイルのみを配信し、PC上でサーバーを実行しません。ローカルのXAMPP/Node.jsは信頼できるプライベートネットワーク専用です。ポート転送を有効にしたり、XAMPPをインターネットに公開したりしないでください。24時間の公開ホスティングには、HTTPSと安全な設定を備えたVPS/管理型ホスティングが必要です。"],
  ["Daftar Tugas", "Task List", "任务清单", "할 일 목록", "タスクリスト"],
  ["Timer Fokus", "Focus Timer", "专注计时器", "집중 타이머", "集中タイマー"],
  ["Konverter Satuan", "Unit Converter", "单位换算器", "단위 변환기", "単位換算"],
  ["Atur pekerjaanmu", "Organize your tasks", "整理待办事项", "할 일 정리", "タスクを整理"],
  ["Pomodoro produktif", "Pomodoro timer", "番茄工作法计时器", "포모도로 타이머", "ポモドーロタイマー"],
  ["Panjang, berat, suhu, data", "Length, mass, temperature, data", "长度、重量、温度、数据", "길이, 무게, 온도, 데이터", "長さ、重さ、温度、データ"],
  ["PRODUKTIVITAS PERSONAL", "PERSONAL PRODUCTIVITY", "个人效率", "개인 생산성", "個人の生産性"],
  ["Catat hal yang perlu dikerjakan. Daftar tersimpan di perangkat ini.", "Track what you need to do. Your list is saved on this device.", "记录待办事项。列表保存在此设备上。", "할 일을 기록하세요. 목록은 이 기기에 저장됩니다.", "やることを記録。リストはこのデバイスに保存されます。"],
  ["Tulis tugas baru...", "Add a task...", "添加任务...", "새 할 일 입력...", "タスクを入力..."],
  ["Tambah tugas", "Add task", "添加任务", "할 일 추가", "タスクを追加"],
  ["Semua", "All", "全部", "전체", "すべて"],
  ["Aktif", "Active", "进行中", "진행 중", "未完了"],
  ["Selesai", "Completed", "已完成", "완료", "完了"],
  ["Belum ada tugas. Tambahkan tugas di atas.", "No tasks yet. Add one above.", "还没有任务。在上方添加一项。", "아직 할 일이 없습니다. 위에서 추가하세요.", "タスクはありません。上から追加してください。"],
  ["{completed} dari {total} tugas selesai", "{completed} of {total} tasks complete", "已完成 {completed}/{total} 项", "{total}개 중 {completed}개 완료", "{total}件中{completed}件完了"],
  ["Hapus", "Delete", "删除", "삭제", "削除"],
  ["Tandai tugas selesai", "Mark task complete", "标记任务完成", "할 일 완료로 표시", "タスクを完了にする"],
  ["WAKTU UNTUK FOKUS", "TIME TO FOCUS", "专注时间", "집중할 시간", "集中する時間"],
  ["Fokus · 25 menit", "Focus · 25 min", "专注 · 25分钟", "집중 · 25분", "集中 · 25分"],
  ["Istirahat · 5 menit", "Break · 5 min", "休息 · 5分钟", "휴식 · 5분", "休憩 · 5分"],
  ["Siap memulai sesi fokus.", "Ready to start a focus session.", "准备开始专注。", "집중 세션을 시작할 준비가 되었습니다.", "集中セッションを開始できます。"],
  ["Mulai", "Start", "开始", "시작", "開始"],
  ["Jeda", "Pause", "暂停", "일시 정지", "一時停止"],
  ["Lanjutkan", "Resume", "继续", "계속", "再開"],
  ["Sesi fokus selesai—waktunya istirahat.", "Focus session complete—time for a break.", "专注时段结束——休息一下吧。", "집중 세션이 끝났습니다. 휴식 시간입니다.", "集中セッションが終了しました。休憩しましょう。"],
  ["Istirahat selesai—siap fokus kembali?", "Break is over—ready to focus again?", "休息结束——准备好重新专注了吗？", "휴식이 끝났습니다. 다시 집중할까요?", "休憩が終わりました。集中に戻りますか？"],
  ["Sesi fokus selesai: {count}", "Focus sessions completed: {count}", "已完成专注时段：{count}", "완료한 집중 세션: {count}", "完了した集中セッション: {count}"],
  ["menit", "minutes", "分钟", "분", "分"],
  ["detik", "seconds", "秒", "초", "秒"],
  ["Timer dijeda.", "Timer paused.", "计时器已暂停。", "타이머가 일시 정지되었습니다.", "タイマーを一時停止しました。"],
  ["Timer berjalan. Kerjakan satu hal pada satu waktu.", "Timer is running. Work on one thing at a time.", "计时器正在运行。一次专注一件事。", "타이머가 실행 중입니다. 한 번에 한 가지에 집중하세요.", "タイマーが動作中です。一度に一つのことに集中しましょう。"],
  ["Timer direset.", "Timer reset.", "计时器已重置。", "타이머가 초기화되었습니다.", "タイマーをリセットしました。"],
  ["KONVERSI CEPAT · TANPA API", "QUICK CONVERSION · NO API", "快速换算 · 无需 API", "빠른 변환 · API 불필요", "クイック換算 · API不要"],
  ["Konversi panjang, berat, suhu, dan ukuran data langsung di browser.", "Convert length, mass, temperature, and data sizes right in your browser.", "直接在浏览器中换算长度、重量、温度和数据大小。", "브라우저에서 길이, 무게, 온도 및 데이터 크기를 변환하세요.", "ブラウザーで長さ、重さ、温度、データ容量を換算します。"],
  ["JENIS SATUAN", "CATEGORY", "类别", "종류", "種類"],
  ["Panjang", "Length", "长度", "길이", "長さ"],
  ["Berat", "Mass", "重量", "무게", "重さ"],
  ["Suhu", "Temperature", "温度", "온도", "温度"],
  ["Data digital", "Digital data", "数字数据", "디지털 데이터", "デジタルデータ"],
  ["Jumlah asal", "Source amount", "原始数值", "원래 값", "変換元の値"],
  ["Satuan asal", "Source unit", "原始单位", "원래 단위", "変換元の単位"],
  ["Satuan tujuan", "Target unit", "目标单位", "변환할 단위", "変換先の単位"],
  ["Konversi data memakai satuan desimal (1 KB = 1.000 byte).", "Data units use decimal convention (1 KB = 1,000 bytes).", "数据单位采用十进制（1 KB = 1,000 字节）。", "데이터 단위는 10진법입니다(1 KB = 1,000바이트).", "データ単位は10進法です（1 KB = 1,000バイト）。"],
  ["KESIAPAN KEAMANAN PASCAKUANTUM", "POST-QUANTUM SECURITY READINESS", "后量子安全准备", "양자내성 보안 준비", "ポスト量子セキュリティへの備え"],
  ["Persiapkan diri", "Prepare for", "提前准备", "미리 준비하세요", "備えよう"],
  ["untuk masa depan.", "what's next.", "未来。", "다가올 미래.", "次の時代へ。"],
  ["Pelajari langkah defensif untuk membantu melindungi mata uang kripto, layanan keuangan, dan data dalam menghadapi era pascakuantum.", "Learn defensive steps to help protect cryptocurrency, financial services, and data for the post-quantum era.", "学习防御措施，帮助加密资产、金融服务和数据为后量子时代做好准备。", "암호화폐, 금융 서비스 및 데이터가 양자내성 시대를 준비하도록 돕는 방어 조치를 알아보세요.", "暗号資産、金融サービス、データをポスト量子時代に備えるための防御策を学びます。"],
  ["Buka Security Center", "Open Security Center", "打开安全中心", "보안 센터 열기", "セキュリティセンターを開く"],
  ["Quantum Lab", "Quantum Lab", "量子实验室", "양자 실험실", "量子ラボ"],
  ["Chrome", "Chrome", "Chrome", "Chrome", "Chrome"],
  ["File Explorer", "File Explorer", "文件管理器", "파일 탐색기", "ファイルエクスプローラー"],
  ["Terminal", "Terminal", "终端", "터미널", "ターミナル"],
  ["Kalkulator Crypto", "Crypto Calculator", "加密货币计算器", "암호화폐 계산기", "暗号資産計算機"],
  ["Quantum Security Center", "Quantum Security Center", "量子安全中心", "양자 보안 센터", "量子セキュリティセンター"],
  ["Quantum Browser", "Quantum Browser", "量子浏览器", "양자 브라우저", "量子ブラウザー"],
  ["Catatan", "Notes", "笔记", "메모", "ノート"],
  ["Android Simulator", "Android Simulator", "Android 模拟器", "Android 시뮬레이터", "Androidシミュレーター"],
  ["Simulator ponsel virtual", "Virtual phone simulator", "虚拟手机模拟器", "가상 휴대폰 시뮬레이터", "仮想スマートフォンシミュレーター"],
  ["SIMULASI ANDROID · TIDAK MENJALANKAN APLIKASI PERANGKAT", "ANDROID SIMULATION · DOES NOT RUN DEVICE APPS", "Android 模拟 · 不运行设备应用", "안드로이드 시뮬레이션 · 기기 앱을 실행하지 않음", "Androidシミュレーション · 実機アプリは動作しません"],
  ["Selamat datang", "Welcome", "欢迎", "환영합니다", "ようこそ"],
  ["Telepon", "Phone", "电话", "전화", "電話"],
  ["Pesan", "Messages", "短信", "메시지", "メッセージ"],
  ["Kamera", "Camera", "相机", "카메라", "カメラ"],
  ["Foto", "Photos", "照片", "사진", "写真"],
  ["Pengaturan", "Settings", "设置", "설정", "設定"],
  ["Browser", "Browser", "浏览器", "브라우저", "ブラウザー"],
  ["Aplikasi favorit", "Favorite apps", "收藏应用", "즐겨찾는 앱", "お気に入りアプリ"],
  ["Aplikasi terbaru", "Recent apps", "最近使用的应用", "최근 앱", "最近のアプリ"],
  ["Aplikasi terakhir: {name}", "Last opened app: {name}", "上次打开的应用：{name}", "마지막으로 연 앱: {name}", "最後に開いたアプリ: {name}"],
  ["Belum ada aplikasi yang dibuka.", "No apps have been opened yet.", "尚未打开任何应用。", "아직 연 앱이 없습니다.", "まだアプリを開いていません。"],
  ["Ini hanya tampilan simulasi. Aplikasi Android sungguhan tidak dijalankan.", "This is only a UI simulation. Real Android apps are not running.", "这只是界面模拟，不会运行真实的 Android 应用。", "이 화면은 UI 시뮬레이션이며 실제 Android 앱을 실행하지 않습니다.", "これはUIのシミュレーションです。実際のAndroidアプリは実行されません。"],
  ["Antarmuka ponsel virtual untuk demonstrasi. Tidak mengakses atau mengendalikan ponsel Android.", "A virtual phone interface for demonstration. It does not access or control an Android phone.", "用于演示的虚拟手机界面，不会访问或控制 Android 手机。", "데모용 가상 휴대폰 인터페이스입니다. Android 휴대폰에 접근하거나 제어하지 않습니다.", "デモ用の仮想スマートフォン画面です。Android端末にはアクセスも制御もしません。"],
  ["Unduh Word (.docx)", "Download Word (.docx)", "下载 Word (.docx)", "Word (.docx) 다운로드", "Word (.docx)をダウンロード"],
  ["Unduh PDF", "Download PDF", "下载 PDF", "PDF 다운로드", "PDFをダウンロード"],
  ["Unduh catatan", "Download note", "下载笔记", "메모 다운로드", "メモをダウンロード"],
  ["Catatan berhasil diunduh sebagai Word.", "Note downloaded as Word.", "笔记已下载为 Word 文件。", "메모를 Word로 다운로드했습니다.", "メモをWordとしてダウンロードしました。"],
  ["Catatan berhasil diunduh sebagai PDF.", "Note downloaded as PDF.", "笔记已下载为 PDF 文件。", "메모를 PDF로 다운로드했습니다.", "メモをPDFとしてダウンロードしました。"],
  ["Penyimpanan catatan gagal: {error}", "Could not save note: {error}", "无法保存笔记：{error}", "메모를 저장하지 못했습니다: {error}", "メモを保存できませんでした: {error}"],
  ["Unduhan gagal: {error}", "Download failed: {error}", "下载失败：{error}", "다운로드 실패: {error}", "ダウンロードに失敗しました: {error}"],
  ["Spesifikasi QPU", "QPU Specifications", "量子处理器规格", "QPU 사양", "QPU仕様"],
  ["SIMULATION ONLINE", "SIMULATION ONLINE", "模拟运行中", "시뮬레이션 온라인", "シミュレーション稼働中"],
  ["QUANTUM COMPUTING INTERFACE", "QUANTUM COMPUTING INTERFACE", "量子计算界面", "양자 컴퓨팅 인터페이스", "量子コンピューティング・インターフェース"],
  ["Beyond", "Beyond", "超越", "그 너머", "その先へ"],
  ["classical.", "classical.", "经典计算。", "고전 컴퓨팅을 넘어.", "古典を超えて。"],
  ["Eksplorasi komputasi kuantum dalam ruang simulasi interaktif.", "Explore quantum computing in an interactive simulation.", "在交互式模拟中探索量子计算。", "대화형 시뮬레이션에서 양자 컴퓨팅을 탐구하세요.", "対話型シミュレーションで量子コンピューティングを体験。"],
  ["Buka Quantum Lab", "Open Quantum Lab", "打开量子实验室", "양자 실험실 열기", "量子ラボを開く"],
  ["QUBIT REGISTER", "QUBIT REGISTER", "量子比特寄存器", "큐비트 레지스터", "量子ビットレジスター"],
  ["COMPUTE MODE", "COMPUTE MODE", "计算模式", "계산 모드", "計算モード"],
  ["STATE VECTOR", "STATE VECTOR", "状态向量", "상태 벡터", "状態ベクトル"],
  ["PROCESSING", "PROCESSING", "处理方式", "처리 방식", "処理方式"],
  ["LOCAL SIM", "LOCAL SIMULATION", "本地模拟", "로컬 시뮬레이션", "ローカルシミュレーション"],
  ["QUANTUM COMPUTER", "QUANTUM COMPUTER", "量子计算机", "양자 컴퓨터", "量子コンピューター"],
  ["Simulasi Qubit", "Qubit Simulation", "量子比特模拟", "큐비트 시뮬레이션", "量子ビットシミュレーション"],
  ["Eksplorasi sederhana cara kerja komputer kuantum.", "A simple exploration of how quantum computers work.", "简单了解量子计算机的工作原理。", "양자 컴퓨터의 작동 방식을 간단히 살펴봅니다.", "量子コンピューターの仕組みを簡単に体験。"],
  ["SIMULATOR AKTIF", "SIMULATOR ACTIVE", "模拟器运行中", "시뮬레이터 활성", "シミュレーター稼働中"],
  ["STATUS QUBIT", "QUBIT STATUS", "量子比特状态", "큐비트 상태", "量子ビットの状態"],
  ["Keadaan |0⟩", "State |0⟩", "状态 |0⟩", "|0⟩ 상태", "状態 |0⟩"],
  ["Qubit berada pada keadaan dasar.", "The qubit is in its ground state.", "量子比特处于基态。", "큐비트가 바닥 상태에 있습니다.", "量子ビットは基底状態です。"],
  ["✦ Terapkan gerbang Hadamard", "✦ Apply Hadamard gate", "✦ 应用 Hadamard 门", "✦ 하다마드 게이트 적용", "✦ アダマールゲートを適用"],
  ["Ukur qubit", "Measure qubit", "测量量子比特", "큐비트 측정", "量子ビットを測定"],
  ["Reset", "Reset", "重置", "초기화", "リセット"],
  ["Simulasi edukasi — bukan komputasi kuantum sungguhan.", "Educational simulation—not real quantum computing.", "教育模拟，并非真实量子计算。", "교육용 시뮬레이션이며 실제 양자 컴퓨팅이 아닙니다.", "教育用シミュレーションであり、実際の量子計算ではありません。"],
  ["KONVERTER ASET DIGITAL", "DIGITAL ASSET CONVERTER", "数字资产换算器", "디지털 자산 변환기", "デジタル資産コンバーター"],
  ["Crypto Calculator", "Crypto Calculator", "加密货币计算器", "암호화폐 계산기", "暗号資産計算機"],
  ["Konversi crypto dengan kurs pasar terbaru.", "Convert crypto using the latest market rates.", "使用最新市场汇率换算加密货币。", "최신 시장 환율로 암호화폐를 변환합니다.", "最新の市場レートで暗号資産を換算します。"],
  ["Perbarui harga", "Refresh prices", "刷新价格", "가격 새로고침", "価格を更新"],
  ["Memuat harga pasar...", "Loading market prices...", "正在加载市场价格...", "시장 가격 불러오는 중...", "市場価格を読み込み中..."],
  ["DARI", "FROM", "从", "보내는 통화", "変換元"],
  ["KE", "TO", "到", "받는 통화", "変換先"],
  ["Kurs belum tersedia", "Rate unavailable", "汇率暂不可用", "환율을 사용할 수 없음", "レートを利用できません"],
  ["Harga diperbarui dari CoinGecko", "Prices provided by CoinGecko", "价格数据来自 CoinGecko", "CoinGecko 제공 가격", "価格提供元: CoinGecko"],
  ["Harga hanya untuk informasi, dapat berubah sewaktu-waktu. Bukan saran investasi.", "Prices are informational and may change. Not investment advice.", "价格仅供参考且可能变化，不构成投资建议。", "가격은 참고용이며 변동될 수 있습니다. 투자 조언이 아닙니다.", "価格は参考情報であり変動します。投資助言ではありません。"],
  ["POST-QUANTUM SECURITY · EDUCATION", "POST-QUANTUM SECURITY · EDUCATION", "后量子安全 · 教育", "양자내성 보안 · 교육", "ポスト量子セキュリティ · 教育"],
  ["Checklist kesiapan defensif untuk aset digital, layanan keuangan, dan data.", "A defensive readiness checklist for digital assets, financial services, and data.", "面向数字资产、金融服务和数据的防御准备清单。", "디지털 자산, 금융 서비스, 데이터를 위한 방어 준비 체크리스트입니다.", "デジタル資産、金融サービス、データ向けの防御準備チェックリスト。"],
  ["⌑ LOCAL DEMO", "⌑ LOCAL DEMO", "⌑ 本地演示", "⌑ 로컬 데모", "⌑ ローカルデモ"],
  ["Checklist edukatif, bukan perlindungan otomatis.", "Educational checklist, not automatic protection.", "这是教育性清单，不会自动提供保护。", "교육용 체크리스트이며 자동으로 보호하지 않습니다.", "教育用チェックリストであり、自動的に保護するものではありません。"],
  ["Tidak memindai sistem, bank, wallet, atau jaringan. Jangan masukkan seed phrase, private key, kredensial, atau data sensitif.", "Does not scan systems, banks, wallets, or networks. Never enter seed phrases, private keys, credentials, or sensitive data.", "不会扫描系统、银行、钱包或网络。请勿输入助记词、私钥、凭据或敏感数据。", "시스템, 은행, 지갑 또는 네트워크를 검사하지 않습니다. 시드 문구, 개인 키, 자격 증명 또는 민감한 정보를 입력하지 마세요.", "システム、銀行、ウォレット、ネットワークをスキャンしません。シードフレーズ、秘密鍵、認証情報、機密データを入力しないでください。"],
  ["Kesiapan pascakuantum", "Post-quantum readiness", "后量子准备情况", "양자내성 준비 상태", "ポスト量子対応状況"],
  ["Checklist mandiri · progres tersimpan selama sesi ini", "Self-assessment · progress stays in this session", "自我评估 · 进度仅在本次会话中保留", "자가 평가 · 진행 상황은 이 세션 동안 유지됩니다", "自己評価 · 進捗はこのセッション中のみ保持"],
  ["Crypto & aset digital", "Crypto & digital assets", "加密货币与数字资产", "암호화폐 및 디지털 자산", "暗号資産・デジタル資産"],
  ["Inventaris algoritma, sertifikat, dan dependensi kriptografi", "Inventory cryptographic algorithms, certificates, and dependencies", "盘点密码算法、证书和依赖项", "암호 알고리즘, 인증서 및 종속성 목록 작성", "暗号アルゴリズム、証明書、依存関係を棚卸しする"],
  ["Rencana crypto-agility untuk mengganti algoritma dengan teruji", "Plan crypto-agility to replace algorithms with tested alternatives", "制定密码敏捷性计划，以便替换算法并进行测试", "검증된 대안으로 알고리즘을 교체할 수 있는 암호 민첩성 계획 수립", "検証済みの代替方式へ移行できる暗号アジリティ計画を立てる"],
  ["Bank & layanan keuangan", "Banks & financial services", "银行与金融服务", "은행 및 금융 서비스", "銀行・金融サービス"],
  ["Tinjau tata kelola kunci, HSM, akses, dan pemulihan", "Review key governance, HSMs, access, and recovery", "审查密钥治理、HSM、访问控制和恢复流程", "키 거버넌스, HSM, 접근 제어 및 복구 검토", "鍵管理、HSM、アクセス制御、復旧を見直す"],
  ["Koordinasikan roadmap PQC dengan vendor dan tim infrastruktur", "Coordinate the PQC roadmap with vendors and infrastructure teams", "与供应商和基础设施团队协调 PQC 路线图", "공급업체 및 인프라 팀과 PQC 로드맵 조율", "ベンダーやインフラチームとPQCロードマップを調整する"],
  ["Data & aplikasi", "Data & applications", "数据与应用", "데이터 및 애플리케이션", "データ・アプリケーション"],
  ["Identifikasi data sensitif berumur panjang dan risiko “store now, decrypt later”", "Identify long-lived sensitive data and “store now, decrypt later” risks", "识别长期敏感数据及“先存储、后解密”风险", "장기 보관 민감 데이터와 '지금 저장하고 나중에 복호화' 위험 식별", "長期機密データと「今保存し後で解読する」リスクを特定する"],
  ["Uji interoperabilitas, performa, backup, dan rencana rollback", "Test interoperability, performance, backups, and rollback plans", "测试互操作性、性能、备份和回滚计划", "상호 운용성, 성능, 백업 및 롤백 계획 테스트", "相互運用性、性能、バックアップ、ロールバック計画をテストする"],
  ["Progres checklist kesiapan", "Readiness checklist progress", "准备清单进度", "준비 체크리스트 진행률", "準備チェックリストの進捗"],
  ["{completed} dari {total} langkah ditandai", "{completed} of {total} steps checked", "已勾选 {completed}/{total} 项", "{total}개 중 {completed}개 단계 완료", "{total}項目中{completed}項目をチェック"],
  ["Skor hanya menunjukkan checklist yang ditandai di browser ini—bukan pengukuran keamanan atau sertifikasi. ML-KEM, ML-DSA, dan SLH-DSA adalah contoh standar pascakuantum; adopsi nyata perlu penilaian ahli, standar terkini, dan pengujian menyeluruh.", "This score only reflects boxes checked in this browser—not a security measurement or certification. ML-KEM, ML-DSA, and SLH-DSA are examples of post-quantum standards; real adoption requires expert review, current standards, and thorough testing.", "此分数仅反映在此浏览器中勾选的项目，并非安全评估或认证。ML-KEM、ML-DSA 和 SLH-DSA 是后量子标准示例；实际采用需专家评估、遵循最新标准并进行全面测试。", "이 점수는 이 브라우저에서 체크한 항목만 나타내며 보안 측정이나 인증이 아닙니다. ML-KEM, ML-DSA, SLH-DSA는 양자내성 표준의 예이며 실제 도입에는 전문가 검토, 최신 표준 및 철저한 테스트가 필요합니다.", "このスコアはこのブラウザーでチェックした項目のみを示し、セキュリティ評価や認証ではありません。ML-KEM、ML-DSA、SLH-DSAは耐量子標準の例です。実際の導入には専門家の評価、最新標準、十分なテストが必要です。"],
  ["Wallet simulasi", "Simulated wallet", "模拟钱包", "시뮬레이션 지갑", "シミュレーションウォレット"],
  ["Saldo dan transfer fiktif · hanya di halaman ini", "Fictional balance and transfers · this page only", "虚构余额和转账 · 仅限此页面", "가상의 잔액 및 송금 · 이 페이지에서만 작동", "架空の残高と送金 · このページ内のみ"],
  ["SIMULASI SAJA", "SIMULATION ONLY", "仅供模拟", "시뮬레이션 전용", "シミュレーションのみ"],
  ["ID di bawah bukan alamat crypto. Tidak ada private key, dana, atau transaksi blockchain.", "The ID below is not a crypto address. No private keys, funds, or blockchain transactions are involved.", "以下 ID 不是加密货币地址，不涉及私钥、资金或区块链交易。", "아래 ID는 암호화폐 주소가 아닙니다. 개인 키, 자금 또는 블록체인 거래가 없습니다.", "以下のIDは暗号資産アドレスではありません。秘密鍵、資金、ブロックチェーン取引はありません。"],
  ["WALLET DEMO", "DEMO WALLET", "演示钱包", "데모 지갑", "デモウォレット"],
  ["Belum dibuat", "Not created", "尚未创建", "생성되지 않음", "未作成"],
  ["QCOIN demo", "Demo QCOIN", "演示 QCOIN", "데모 QCOIN", "デモQCOIN"],
  ["Buat wallet simulasi", "Create simulated wallet", "创建模拟钱包", "시뮬레이션 지갑 만들기", "シミュレーションウォレットを作成"],
  ["KOMPUTER QUANTUM · PENERIMA DEMO", "QUANTUM COMPUTER · DEMO RECIPIENT", "量子计算机 · 演示收款方", "양자 컴퓨터 · 데모 수신자", "量子コンピューター · デモ受取先"],
  ["JUMLAH TRANSFER DEMO", "DEMO TRANSFER AMOUNT", "演示转账金额", "데모 송금액", "デモ送金額"],
  ["Kirim demo", "Send demo", "模拟发送", "데모 전송", "デモ送金"],
  ["Buat wallet demo untuk memulai. Saldo contoh dan transfer tidak memiliki nilai.", "Create a demo wallet to begin. Sample balances and transfers have no value.", "创建演示钱包以开始。示例余额和转账没有实际价值。", "시작하려면 데모 지갑을 만드세요. 예시 잔액과 송금은 가치가 없습니다.", "デモウォレットを作成してください。残高や送金に実際の価値はありません。"],
  ["Riwayat transfer simulasi", "Simulated transfer history", "模拟转账记录", "시뮬레이션 송금 내역", "シミュレーション送金履歴"],
  ["SECURITY MODE", "SECURITY MODE", "安全模式", "보안 모드", "セキュリティモード"],
  ["PQC readiness education · local checklist", "PQC readiness education · local checklist", "PQC 准备教育 · 本地清单", "PQC 준비 교육 · 로컬 체크리스트", "PQC準備教育 · ローカルチェックリスト"],
  ["Aplikasi desktop", "Desktop applications", "桌面应用", "데스크톱 앱", "デスクトップアプリ"],
  ["Status Quantum Computer", "Quantum Computer Status", "量子计算机状态", "양자 컴퓨터 상태", "量子コンピューターの状態"],
  ["Q//OS", "Q//OS", "Q//OS", "Q//OS", "Q//OS"],
  ["QUBIT", "QUBIT", "量子比特", "큐비트", "量子ビット"],
  ["QUANTUM", "QUANTUM", "量子", "양자", "量子"],
  ["SYSTEM", "SYSTEM", "系统", "시스템", "システム"],
  ["Jumlah yang akan dikonversi", "Amount to convert", "待换算金额", "변환할 금액", "換算する金額"],
  ["Mata uang asal", "Source currency", "原币种", "기준 통화", "変換元通貨"],
  ["Tukar mata uang", "Swap currencies", "交换货币", "통화 바꾸기", "通貨を入れ替え"],
  ["Mata uang tujuan", "Target currency", "目标币种", "대상 통화", "変換先通貨"],
  ["Jumlah QCOIN demo untuk ditransfer", "Demo QCOIN transfer amount", "演示 QCOIN 转账金额", "데모 QCOIN 송금 금액", "デモQCOINの送金額"],
  ["ECDSA P-256 · Web Crypto API · non-PQC", "ECDSA P-256 · Web Crypto API · not PQC", "ECDSA P-256 · Web Crypto API · 非 PQC", "ECDSA P-256 · Web Crypto API · PQC 아님", "ECDSA P-256 · Web Crypto API · PQCではありません"],
  ["AES-GCM · kunci sementara · bukan sistem produksi", "AES-GCM · temporary key · not for production", "AES-GCM · 临时密钥 · 非生产系统", "AES-GCM · 임시 키 · 프로덕션용 아님", "AES-GCM · 一時鍵 · 本番環境向けではありません"],
  ["QUANTUM BROWSER", "QUANTUM BROWSER", "量子浏览器", "양자 브라우저", "量子ブラウザー"],
  ["Situs web eksternal", "External website", "外部网站", "외부 웹사이트", "外部ウェブサイト"],
  ["Spesifikasi komputer quantum", "Quantum computer specifications", "量子计算机规格", "양자 컴퓨터 사양", "量子コンピューター仕様"],
  ["SYSTEM PROFILE · SIMULATOR", "SYSTEM PROFILE · SIMULATOR", "系统配置 · 模拟器", "시스템 프로필 · 시뮬레이터", "システム情報 · シミュレーター"],
  ["State-vector simulator", "State-vector simulator", "状态向量模拟器", "상태 벡터 시뮬레이터", "状態ベクトルシミュレーター"],
  ["1 qubit · demonstrasi", "1 qubit · demonstration", "1 个量子比特 · 演示", "1 큐비트 · 데모", "1量子ビット · デモ"],
  ["Hadamard · pengukuran · reset", "Hadamard · measurement · reset", "Hadamard · 测量 · 重置", "하다마드 · 측정 · 초기화", "アダマール · 測定 · リセット"],
  ["JavaScript di browser", "JavaScript in the browser", "浏览器中的 JavaScript", "브라우저의 JavaScript", "ブラウザー内のJavaScript"],
  ["QUANTUM OS", "QUANTUM OS", "量子操作系统", "양자 OS", "量子OS"],
  ["Demo tanda tangan klasik", "Classical signature demo", "经典签名演示", "고전 서명 데모", "従来型署名のデモ"],
  ["PESAN TRANSAKSI CONTOH", "SAMPLE TRANSACTION MESSAGE", "示例交易消息", "예시 거래 메시지", "取引メッセージ例"],
  ["Buat tanda tangan demo", "Create demo signature", "生成演示签名", "데모 서명 만들기", "デモ署名を作成"],
  ["Simulasikan perubahan", "Simulate tampering", "模拟篡改", "변조 시뮬레이션", "改ざんをシミュレート"],
  ["Buat kunci sementara untuk mulai. Kunci hilang saat halaman ditutup.", "Create a temporary key to begin. The key is discarded when the page closes.", "生成临时密钥以开始。关闭页面后密钥将丢弃。", "시작하려면 임시 키를 만드세요. 페이지를 닫으면 키가 폐기됩니다.", "一時鍵を作成してください。ページを閉じると鍵は破棄されます。"],
  ["Demo enkripsi lokal", "Local encryption demo", "本地加密演示", "로컬 암호화 데모", "ローカル暗号化デモ"],
  ["PESAN LOKAL", "LOCAL MESSAGE", "本地消息", "로컬 메시지", "ローカルメッセージ"],
  ["Pesan demo privat untuk sandbox quantum.", "Private demo message for the quantum sandbox.", "量子沙盒中的私人演示消息。", "양자 샌드박스용 비공개 데모 메시지입니다.", "量子サンドボックス用のプライベートなデモメッセージ。"],
  ["Enkripsi & buka kembali", "Encrypt & decrypt", "加密并解密", "암호화 및 복호화", "暗号化して復号"],
  ["Pesan hanya diproses di browser ini.", "The message is processed only in this browser.", "消息仅在此浏览器中处理。", "메시지는 이 브라우저에서만 처리됩니다.", "メッセージはこのブラウザー内でのみ処理されます。"],
  ["Transisi keamanan butuh perencanaan.", "Security transitions require planning.", "安全迁移需要周密规划。", "보안 전환에는 계획이 필요합니다.", "セキュリティ移行には計画が必要です。"],
  ["Gunakan panduan standar dan tinjauan keamanan independen. Demo tanda tangan ECDSA di atas adalah contoh klasik, bukan tanda tangan tahan-kuantum dan bukan rekomendasi untuk melindungi aset nyata.", "Follow standards guidance and seek independent security review. The ECDSA signature demo above is classical, not quantum-resistant, and not a recommendation for protecting real assets.", "请遵循标准指南并进行独立安全审查。上方 ECDSA 签名演示是经典算法，不具备抗量子能力，也不用于保护真实资产。", "표준 지침을 따르고 독립적인 보안 검토를 받으세요. 위 ECDSA 서명 데모는 고전 방식이며 양자내성이 없고 실제 자산 보호용이 아닙니다.", "標準ガイダンスに従い、独立したセキュリティレビューを受けてください。上記のECDSA署名デモは従来型で耐量子ではなく、実資産の保護を推奨するものではありません。"],
  ["Buka menu Start", "Open Start menu", "打开开始菜单", "시작 메뉴 열기", "スタートメニューを開く"],
  ["Tampilkan desktop", "Show desktop", "显示桌面", "바탕 화면 표시", "デスクトップを表示"],
  ["Minimalkan", "Minimize", "最小化", "최소화", "最小化"],
  ["Perbesar", "Maximize", "最大化", "최대화", "最大化"],
  ["Tutup", "Close", "关闭", "닫기", "閉じる"],
  ["Kembali", "Back", "后退", "뒤로", "戻る"],
  ["Maju", "Forward", "前进", "앞으로", "進む"],
  ["Beranda", "Home", "主页", "홈", "ホーム"],
  ["Alamat web atau pencarian", "Web address or search", "网址或搜索", "웹 주소 또는 검색", "ウェブアドレスまたは検索"],
  ["Buka ↗", "Go ↗", "打开 ↗", "열기 ↗", "開く ↗"],
  ["Buka di tab baru ↗", "Open in new tab ↗", "在新标签页中打开 ↗", "새 탭에서 열기 ↗", "新しいタブで開く ↗"],
  ["Jelajahi internet.", "Browse the internet.", "浏览互联网。", "인터넷을 탐색하세요.", "インターネットを閲覧。"],
  ["Masukkan alamat situs atau kata pencarian untuk membukanya langsung di jendela ini.", "Enter a website address or search term to open it in this window.", "输入网址或搜索词，即可在此窗口中打开。", "웹 주소나 검색어를 입력하면 이 창에서 열립니다.", "ウェブアドレスまたは検索語を入力すると、このウィンドウで開きます。"],
  ["Wikipedia", "Wikipedia", "维基百科", "위키백과", "ウィキペディア"],
  ["OpenStreetMap", "OpenStreetMap", "OpenStreetMap", "OpenStreetMap", "OpenStreetMap"],
  ["Pintasan di bawah ini mendukung iframe. Mesin pencari seperti Google dan DuckDuckGo mungkin menolak tampilan tertanam; gunakan “Buka di tab baru”.", "The shortcuts below support iframe embedding. Search engines such as Google and DuckDuckGo may block embedded views; use “Open in new tab”.", "以下快捷方式支持 iframe 嵌入。Google 和 DuckDuckGo 等搜索引擎可能拒绝嵌入显示；请使用“在新标签页中打开”。", "아래 바로가기는 iframe 삽입을 지원합니다. Google 및 DuckDuckGo 같은 검색 엔진은 삽입 표시를 차단할 수 있으므로 '새 탭에서 열기'를 사용하세요.", "以下のショートカットはiframe埋め込みに対応しています。GoogleやDuckDuckGoなどの検索エンジンは埋め込み表示を拒否する場合があるため、「新しいタブで開く」を使用してください。"],
  ["Situs eksternal dibuka di tab baru dengan proteksi isolasi tab.", "External sites open in a new tab with tab isolation.", "外部网站将在新标签页中打开，并启用标签页隔离。", "외부 사이트는 탭 격리 보호와 함께 새 탭에서 열립니다.", "外部サイトはタブ分離保護を適用して新しいタブで開きます。"],
  ["RUANG KERJAMU", "YOUR WORKSPACE", "你的工作空间", "나의 작업 공간", "ワークスペース"],
  ["Catatan tersimpan otomatis di perangkat ini.", "Notes are saved automatically on this device.", "笔记会自动保存在此设备上。", "메모는 이 기기에 자동 저장됩니다.", "ノートはこのデバイスに自動保存されます。"],
  ["Tulis ide atau catatanmu di sini...", "Write your ideas or notes here...", "在此写下想法或笔记...", "아이디어나 메모를 여기에 작성하세요...", "アイデアやメモをここに入力..."],
  ["Isi catatan", "Note contents", "笔记内容", "메모 내용", "ノートの内容"],
  ["Siap menulis", "Ready", "可以开始书写", "작성 준비 완료", "入力できます"],
  ["Spesifikasi Quantum Computer", "Quantum Computer Specifications", "量子计算机规格", "양자 컴퓨터 사양", "量子コンピューター仕様"],
  ["Konfigurasi simulasi yang sedang berjalan.", "Configuration of the running simulation.", "当前运行模拟的配置。", "실행 중인 시뮬레이션 구성입니다.", "実行中のシミュレーション構成。"],
  ["MODEL KOMPUTASI", "COMPUTING MODEL", "计算模型", "컴퓨팅 모델", "計算モデル"],
  ["REGISTER QUBIT", "QUBIT REGISTER", "量子比特寄存器", "큐비트 레지스터", "量子ビットレジスター"],
  ["OPERASI", "OPERATIONS", "操作", "연산", "操作"],
  ["PEMROSESAN", "PROCESSING", "处理方式", "처리 방식", "処理方式"],
  ["PERANGKAT KERAS QPU", "QPU HARDWARE", "量子处理器硬件", "QPU 하드웨어", "QPUハードウェア"],
  ["Tidak terhubung", "Not connected", "未连接", "연결되지 않음", "未接続"],
  ["Ini adalah simulator edukasi berbasis perangkat lunak, bukan komputer kuantum fisik. Spesifikasi di atas menjelaskan konfigurasi demo—bukan klaim performa hardware.", "This is an educational software simulator, not a physical quantum computer. These specifications describe the demo configuration, not hardware performance.", "这是教育用途的软件模拟器，并非实体量子计算机。以上规格仅描述演示配置，不代表硬件性能。", "실제 양자 컴퓨터가 아닌 교육용 소프트웨어 시뮬레이터입니다. 위 사양은 데모 구성일 뿐 하드웨어 성능을 의미하지 않습니다.", "これは物理量子コンピューターではなく、教育用ソフトウェアシミュレーターです。上記仕様はデモ構成を示すもので、ハードウェア性能を示すものではありません。"],
  ["Quantum User", "Quantum User", "量子用户", "양자 사용자", "量子ユーザー"],
  ["Selamat datang kembali", "Welcome back", "欢迎回来", "다시 오신 것을 환영합니다", "おかえりなさい"],
  ["Simulator qubit", "Qubit simulator", "量子比特模拟器", "큐비트 시뮬레이터", "量子ビットシミュレーター"],
  ["Konversi aset digital", "Digital asset conversion", "数字资产换算", "디지털 자산 변환", "デジタル資産の換算"],
  ["Simpan idemu", "Save your ideas", "保存你的想法", "아이디어 저장", "アイデアを保存"],
  ["Konfigurasi simulator", "Simulator configuration", "模拟器配置", "시뮬레이터 구성", "シミュレーター構成"],
  ["Jelajahi situs web", "Browse websites", "浏览网站", "웹사이트 탐색", "ウェブサイトを閲覧"],
  ["Kesiapan pascakuantum edukatif", "Educational post-quantum readiness", "后量子安全教育", "양자내성 보안 교육", "ポスト量子セキュリティ教育"],
  ["Language", "Language", "语言", "언어", "言語"],
  ["Pilih bahasa", "Choose language", "选择语言", "언어 선택", "言語を選択"],
  ["Bahasa", "Language", "语言", "언어", "言語"],
  ["Tampilan", "Display", "显示模式", "화면 모드", "表示モード"],
  ["Auto", "Auto", "自动", "자동", "自動"],
  ["Desktop", "Desktop", "桌面", "데스크톱", "デスクトップ"],
  ["Mobile", "Mobile", "手机", "모바일", "モバイル"],
  ["Mouse/touch: drag windows · Ctrl+Alt+1–9: launch apps · Alt+F4: close window · focus title bar + arrow keys: move", "Mouse/touch: drag windows · Ctrl+Alt+1–9: launch apps · Alt+F4: close window · focus title bar + arrow keys: move", "鼠标/触摸：拖动窗口 · Ctrl+Alt+1–9：启动应用 · Alt+F4：关闭窗口 · 聚焦标题栏后按方向键移动", "마우스/터치: 창 드래그 · Ctrl+Alt+1–9: 앱 실행 · Alt+F4: 창 닫기 · 제목 표시줄에 초점을 둔 뒤 방향키로 이동", "マウス/タッチ: ウィンドウをドラッグ · Ctrl+Alt+1–9: アプリ起動 · Alt+F4: ウィンドウを閉じる · タイトルバーにフォーカスして矢印キーで移動"],
  ["CHROME-STYLE WEB BROWSER", "CHROME-STYLE WEB BROWSER", "Chrome 风格浏览器", "Chrome 스타일 웹 브라우저", "Chromeスタイルのウェブブラウザー"],
  ["Masukkan alamat situs atau pencarian. Situs yang memblokir tampilan tertanam bisa dibuka di browser perangkat.", "Enter a website address or search. Sites that block embedding can open in your device browser.", "输入网址或搜索内容。禁止嵌入的网站可在设备浏览器中打开。", "웹 주소나 검색어를 입력하세요. 삽입을 차단하는 사이트는 기기의 브라우저에서 열 수 있습니다.", "ウェブアドレスまたは検索語を入力してください。埋め込みを禁止しているサイトは端末のブラウザーで開けます。"],
  ["FILE EXPLORER · BROWSER-SAFE", "FILE EXPLORER · BROWSER-SAFE", "文件管理器 · 浏览器安全模式", "파일 탐색기 · 브라우저 안전 모드", "ファイルエクスプローラー · ブラウザー安全モード"],
  ["File perangkat", "Device files", "设备文件", "기기 파일", "デバイスのファイル"],
  ["Pilih file secara manual untuk melihat daftar. File tidak diunggah; pratinjau teks dibuka sebagai teks biasa.", "Select files manually to list them. Files are not uploaded; text previews are shown as plain text.", "手动选择文件以查看列表。文件不会上传；文本预览以纯文本显示。", "파일 목록을 보려면 직접 선택하세요. 파일은 업로드되지 않으며 텍스트 미리보기는 일반 텍스트로 표시됩니다.", "ファイルを手動で選択して一覧表示します。アップロードはされず、テキストはプレーンテキストでプレビューされます。"],
  ["Nama", "Name", "名称", "이름", "名前"],
  ["Ukuran", "Size", "大小", "크기", "サイズ"],
  ["Belum ada file dipilih.", "No files selected.", "未选择文件。", "선택한 파일이 없습니다.", "ファイルが選択されていません。"],
  ["Pratinjau", "Preview", "预览", "미리보기", "プレビュー"],
  ["Pilih file teks untuk melihat pratinjau aman.", "Select a text file for a safe preview.", "选择文本文件以安全预览。", "안전하게 미리 보려면 텍스트 파일을 선택하세요.", "安全にプレビューするにはテキストファイルを選択してください。"],
  ["Aplikasi web hanya dapat membuka file yang kamu pilih.", "Web apps can only access files you explicitly select.", "网页应用只能访问你明确选择的文件。", "웹 앱은 직접 선택한 파일에만 접근할 수 있습니다.", "ウェブアプリがアクセスできるのは明示的に選択したファイルのみです。"],
  ["Pilih file dari perangkat", "Choose files from device", "从设备选择文件", "기기에서 파일 선택", "デバイスからファイルを選択"],
  ["This PC", "This PC", "此电脑", "내 PC", "PC"],
  ["Local files", "Local files", "本地文件", "로컬 파일", "ローカルファイル"],
  ["Terminal simulasi", "Simulated terminal", "模拟终端", "시뮬레이션 터미널", "シミュレーション端末"],
  ["Q//OS SIMULATION SHELL", "Q//OS SIMULATION SHELL", "Q//OS 模拟终端", "Q//OS 시뮬레이션 셸", "Q//OSシミュレーションシェル"],
  ["LOCAL · SAFE MODE", "LOCAL · SAFE MODE", "本地 · 安全模式", "로컬 · 안전 모드", "ローカル · セーフモード"],
  ["Perintah terminal simulasi", "Simulated terminal command", "模拟终端命令", "시뮬레이션 터미널 명령", "シミュレーション端末コマンド"],
  ["Terminal simulasi hanya menjalankan perintah demo lokal. Tidak mengakses shell, file, atau sistem operasi perangkat.", "The simulated terminal only runs local demo commands. It cannot access your device shell, files, or operating system.", "模拟终端仅运行本地演示命令，不会访问设备 shell、文件或操作系统。", "시뮬레이션 터미널은 로컬 데모 명령만 실행합니다. 기기의 셸, 파일 또는 운영체제에는 접근하지 않습니다.", "シミュレーション端末はローカルのデモコマンドのみ実行します。端末のシェル、ファイル、OSにはアクセスしません。"],
  ["Type {command} to see available demo commands.", "Type {command} to see available demo commands.", "输入 {command} 查看可用演示命令。", "{command}를 입력해 사용 가능한 데모 명령을 확인하세요.", "{command} と入力すると使用可能なデモコマンドを表示します。"],
  ["File Explorer · Browser-safe local file picker", "File Explorer · browser-safe local file picker", "文件管理器 · 浏览器安全的本地文件选择器", "파일 탐색기 · 브라우저 안전 로컬 파일 선택기", "ファイルエクスプローラー · ブラウザー安全なローカルファイル選択"],
  ["Chrome", "Chrome", "Chrome", "Chrome", "Chrome"],
  ["File Explorer", "File Explorer", "文件管理器", "파일 탐색기", "ファイルエクスプローラー"],
  ["Terminal", "Terminal", "终端", "터미널", "ターミナル"],
  ["Games", "Games", "游戏", "게임", "ゲーム"],
  ["Paper Trading", "Paper Trading", "模拟交易", "모의 거래", "ペーパートレード"],
  ["Qubit Pairs", "Qubit Pairs", "量子比特配对", "큐비트 짝 맞추기", "量子ビットペア"],
  ["MINI GAME · LOCAL", "MINI GAME · LOCAL", "迷你游戏 · 本地", "미니 게임 · 로컬", "ミニゲーム · ローカル"],
  ["Temukan semua pasangan simbol. Mainkan dengan mouse, sentuhan, atau keyboard.", "Find all matching symbol pairs. Play with mouse, touch, or keyboard.", "找出所有相同符号。可使用鼠标、触摸或键盘游玩。", "모든 기호 쌍을 찾으세요. 마우스, 터치 또는 키보드로 플레이할 수 있습니다.", "すべてのシンボルペアを見つけましょう。マウス、タッチ、キーボードで遊べます。"],
  ["Main lagi", "Play again", "再玩一次", "다시 하기", "もう一度プレイ"],
  ["Langkah", "Moves", "步数", "이동", "手数"],
  ["Pasangan", "Pairs", "配对", "쌍", "ペア"],
  ["Pilih dua kartu untuk mencocokkan simbol.", "Choose two cards to match symbols.", "选择两张卡片来匹配符号。", "기호를 맞추려면 카드 두 장을 선택하세요.", "カードを2枚選んでシンボルを合わせましょう。"],
  ["Pasangan cocok!", "Match found!", "配对成功！", "짝을 찾았습니다!", "ペアが見つかりました！"],
  ["Belum cocok. Coba lagi.", "No match. Try again.", "不匹配，再试一次。", "일치하지 않습니다. 다시 시도하세요.", "一致しません。もう一度。"],
  ["Selesai! Semua pasangan ditemukan dalam {moves} langkah.", "Complete! All pairs found in {moves} moves.", "完成！用 {moves} 步找到了所有配对。", "완료! {moves}번 만에 모든 짝을 찾았습니다.", "クリア！{moves}手ですべてのペアを見つけました。"],
  ["MARKET PRACTICE · SIMULATION", "MARKET PRACTICE · SIMULATION", "市场练习 · 模拟", "시장 연습 · 시뮬레이션", "マーケット練習 · シミュレーション"],
  ["Latihan beli/jual memakai saldo virtual dan kurs pasar publik.", "Practice buying and selling with virtual cash and public market rates.", "使用虚拟余额和公开市场汇率练习买卖。", "가상 잔액과 공개 시장 가격으로 매수/매도를 연습하세요.", "仮想残高と公開市場レートで売買を練習します。"],
  ["Reset demo", "Reset demo", "重置模拟", "데모 초기화", "デモをリセット"],
  ["SIMULASI SAJA", "SIMULATION ONLY", "仅供模拟", "시뮬레이션 전용", "シミュレーションのみ"],
  ["Tidak ada akun exchange, wallet, order, atau dana nyata.", "No exchange account, wallet, order, or real funds are involved.", "不涉及交易所账户、钱包、订单或真实资金。", "거래소 계정, 지갑, 주문 또는 실제 자금은 사용되지 않습니다.", "取引所アカウント、ウォレット、注文、実資金は使用しません。"],
  ["Saldo virtual", "Virtual cash", "虚拟余额", "가상 잔액", "仮想残高"],
  ["Nilai portofolio", "Portfolio value", "投资组合价值", "포트폴리오 가치", "ポートフォリオ評価額"],
  ["Aset", "Asset", "资产", "자산", "資産"],
  ["Jumlah", "Quantity", "数量", "수량", "数量"],
  ["Beli demo", "Demo buy", "模拟买入", "모의 매수", "デモ購入"],
  ["Jual demo", "Demo sell", "模拟卖出", "모의 매도", "デモ売却"],
  ["Memuat harga pasar...", "Loading market prices...", "正在加载市场价格...", "시장 가격 불러오는 중...", "市場価格を読み込み中..."],
  ["Posisi", "Positions", "持仓", "보유 자산", "ポジション"],
  ["Riwayat simulasi", "Simulation history", "模拟记录", "시뮬레이션 내역", "シミュレーション履歴"],
  ["Harga dapat tertunda atau tidak tersedia. Saldo dan transaksi hanya hidup di halaman ini; ini bukan saran investasi.", "Prices may be delayed or unavailable. Balances and trades exist only on this page; this is not investment advice.", "价格可能延迟或不可用。余额和交易仅存在于此页面；不构成投资建议。", "가격은 지연되거나 제공되지 않을 수 있습니다. 잔액과 거래는 이 페이지에만 존재하며 투자 조언이 아닙니다.", "価格は遅延または取得できない場合があります。残高と取引はこのページ内のみで、投資助言ではありません。"],
  ["Harga pasar belum tersedia. Periksa koneksi sebelum membuat transaksi demo.", "Market prices unavailable. Check your connection before placing a demo trade.", "市场价格不可用。请检查网络后再进行模拟交易。", "시장 가격을 사용할 수 없습니다. 데모 거래 전에 연결을 확인하세요.", "市場価格を取得できません。デモ取引の前に接続を確認してください。"],
  ["Jumlah harus lebih besar dari nol.", "Quantity must be greater than zero.", "数量必须大于零。", "수량은 0보다 커야 합니다.", "数量は0より大きくしてください。"],
  ["Saldo virtual tidak mencukupi.", "Insufficient virtual cash.", "虚拟余额不足。", "가상 잔액이 부족합니다.", "仮想残高が不足しています。"],
  ["Posisi aset tidak mencukupi untuk dijual.", "Not enough of this asset to sell.", "该资产持仓不足，无法卖出。", "매도할 자산 수량이 부족합니다.", "売却する資産が不足しています。"],
  ["Transaksi simulasi berhasil. Tidak ada order sungguhan yang dikirim.", "Simulated trade complete. No real order was submitted.", "模拟交易完成。未提交真实订单。", "모의 거래가 완료되었습니다. 실제 주문은 제출되지 않았습니다.", "シミュレーション取引が完了しました。実際の注文は送信されていません。"],
  ["Portofolio demo direset ke saldo virtual $10.000.", "Demo portfolio reset to $10,000 virtual cash.", "模拟投资组合已重置为 10,000 美元虚拟余额。", "데모 포트폴리오가 가상 잔액 $10,000로 초기화되었습니다.", "デモポートフォリオを仮想残高$10,000にリセットしました。"],
  ["Tidak ada posisi.", "No positions.", "暂无持仓。", "보유 자산이 없습니다.", "ポジションはありません。"],
  ["Belum ada transaksi.", "No trades yet.", "暂无交易。", "거래 내역이 없습니다.", "取引履歴はありません。"],
  ["Beli", "Buy", "买入", "매수", "買い"],
  ["Jual", "Sell", "卖出", "매도", "売り"],
  ["Qubit Pairs · cocokkan 8 pasang simbol", "Qubit Pairs · match 8 symbol pairs", "量子比特配对 · 匹配 8 对符号", "큐비트 짝 맞추기 · 기호 8쌍 맞추기", "量子ビットペア · 8組のシンボルを合わせる"],
  ["Quantum Desktop virtual terminal. Type help to see available demo commands.", "Quantum Desktop virtual terminal. Type help to see available demo commands.", "Quantum Desktop 虚拟终端。输入 help 查看可用演示命令。", "Quantum Desktop 가상 터미널입니다. 사용 가능한 데모 명령은 help를 입력하세요.", "Quantum Desktop仮想端末です。利用できるデモコマンドは help と入力してください。"],
  ["Web di jendela simulasi", "Web in simulated window", "模拟窗口中的网页", "시뮬레이션 창의 웹", "シミュレーションウィンドウ内のウェブ"],
  ["Perintah tidak dikenal: {command}. Ketik help untuk daftar perintah aman.", "Unknown command: {command}. Type help for safe commands.", "未知命令：{command}。输入 help 查看安全命令。", "알 수 없는 명령: {command}. 안전한 명령 목록은 help를 입력하세요.", "不明なコマンド: {command}。安全なコマンド一覧は help と入力してください。"],
  ["Daftar perintah demo: help, about, status, date, pwd, ls, clear, echo <teks>", "Demo commands: help, about, status, date, pwd, ls, clear, echo <text>", "演示命令：help、about、status、date、pwd、ls、clear、echo <文本>", "데모 명령: help, about, status, date, pwd, ls, clear, echo <텍스트>", "デモコマンド: help, about, status, date, pwd, ls, clear, echo <テキスト>"],
  ["Quantum Desktop adalah simulasi edukasi yang berjalan di browser.", "Quantum Desktop is an educational simulation running in your browser.", "Quantum Desktop 是运行在浏览器中的教育模拟程序。", "Quantum Desktop은 브라우저에서 실행되는 교육용 시뮬레이션입니다.", "Quantum Desktopはブラウザーで動作する教育用シミュレーションです。"],
  ["Tidak ada komputer kuantum fisik yang terhubung.", "No physical quantum computer is connected.", "未连接实体量子计算机。", "실제 양자 컴퓨터가 연결되어 있지 않습니다.", "物理量子コンピューターは接続されていません。"],
  ["Tidak ada file lokal yang dapat dicantumkan tanpa pilihan pengguna.", "Local files cannot be listed without user selection.", "未选择文件时无法列出本地文件。", "사용자가 선택하지 않은 로컬 파일은 나열할 수 없습니다.", "ユーザーが選択しない限りローカルファイルは一覧表示できません。"],
  ["Terminal lokal aman. Perintah yang tersedia tidak menjalankan program perangkat.", "Safe local terminal. Available commands do not execute device programs.", "安全本地终端。可用命令不会执行设备程序。", "안전한 로컬 터미널입니다. 사용 가능한 명령은 기기의 프로그램을 실행하지 않습니다.", "安全なローカル端末です。コマンドで端末上のプログラムは実行されません。"],
  ["Waktu perangkat: {time}", "Device time: {time}", "设备时间：{time}", "기기 시간: {time}", "端末時刻: {time}"],
  ["{count} file dipilih.", "{count} file(s) selected.", "已选择 {count} 个文件。", "{count}개 파일을 선택했습니다.", "{count}個のファイルを選択しました。"],
  ["Pratinjau teks dibatasi hingga 1 MB.", "Text preview is limited to 1 MB.", "文本预览限制为 1 MB。", "텍스트 미리보기는 1MB로 제한됩니다.", "テキストプレビューは1MBまでです。"],
  ["Pratinjau hanya untuk file teks.", "Preview is available for text files only.", "仅支持预览文本文件。", "텍스트 파일만 미리 볼 수 있습니다.", "テキストファイルのみプレビューできます。"],
  ["Gagal membaca file: {error}", "Could not read file: {error}", "无法读取文件：{error}", "파일을 읽지 못했습니다: {error}", "ファイルを読み込めませんでした: {error}"],
  ["Sistem online", "System online", "系统在线", "시스템 온라인", "システムオンライン"],
  ["USD", "US Dollar", "美元", "미국 달러", "米ドル"],
  ["IDR", "Indonesian Rupiah", "印尼卢比", "인도네시아 루피아", "インドネシアルピア"],
  ["Bitcoin", "Bitcoin", "比特币", "비트코인", "ビットコイン"],
  ["Ethereum", "Ethereum", "以太坊", "이더리움", "イーサリアム"],
  ["Solana", "Solana", "索拉纳", "솔라나", "ソラナ"],
  ["BNB", "BNB", "BNB", "BNB", "BNB"],
  ["XRP", "XRP", "XRP", "XRP", "XRP"],
  ["Dogecoin", "Dogecoin", "狗狗币", "도지코인", "ドージコイン"],
  ["Cardano", "Cardano", "卡尔达诺", "카르다노", "カルダノ"],
  ["Tether", "Tether", "泰达币", "테더", "テザー"],
  ["US Dollar", "US Dollar", "美元", "미국 달러", "米ドル"],
  ["Rupiah Indonesia", "Indonesian Rupiah", "印尼卢比", "인도네시아 루피아", "インドネシアルピア"],
  ["Keadaan |+⟩", "State |+⟩", "状态 |+⟩", "|+⟩ 상태", "状態 |+⟩"],
  ["Qubit berada dalam kombinasi |0⟩ dan |1⟩.", "The qubit is in a combination of |0⟩ and |1⟩.", "量子比特处于 |0⟩ 和 |1⟩ 的叠加态。", "큐비트가 |0⟩와 |1⟩의 중첩 상태입니다.", "量子ビットは |0⟩ と |1⟩ の重ね合わせ状態です。"],
  ["Hasil pengukuran |{state}⟩", "Measurement result |{state}⟩", "测量结果 |{state}⟩", "측정 결과 |{state}⟩", "測定結果 |{state}⟩"],
  ["Qubit terukur pada keadaan |0⟩.", "The qubit was measured in state |0⟩.", "量子比特测量结果为 |0⟩。", "큐비트가 |0⟩ 상태로 측정되었습니다.", "量子ビットは |0⟩ 状態と測定されました。"],
  ["Qubit terukur pada keadaan |1⟩.", "The qubit was measured in state |1⟩.", "量子比特测量结果为 |1⟩。", "큐비트가 |1⟩ 상태로 측정되었습니다.", "量子ビットは |1⟩ 状態と測定されました。"],
  ["Harga pasar terkini · CoinGecko", "Current market prices · CoinGecko", "当前市场价格 · CoinGecko", "현재 시장 가격 · CoinGecko", "現在の市場価格 · CoinGecko"],
  ["Koneksi gagal · memakai harga tersimpan", "Connection failed · using cached prices", "连接失败 · 使用缓存价格", "연결 실패 · 저장된 가격 사용", "接続失敗 · 保存済み価格を使用"],
  ["Harga tidak tersedia · coba lagi nanti", "Prices unavailable · try again later", "价格不可用 · 请稍后重试", "가격을 사용할 수 없음 · 나중에 다시 시도", "価格を取得できません · 後でもう一度お試しください"],
  ["Harga tidak tersedia · periksa koneksi lalu coba lagi", "Prices unavailable · check your connection and try again", "价格不可用 · 请检查网络后重试", "가격을 사용할 수 없음 · 연결을 확인하고 다시 시도하세요", "価格を取得できません · 接続を確認して再試行してください"],
  ["Kurs tidak tersedia", "Rate unavailable", "汇率不可用", "환율을 사용할 수 없음", "レートを利用できません"],
  ["Menunggu harga pasar...", "Waiting for market prices...", "正在等待市场价格...", "시장 가격 대기 중...", "市場価格を待っています..."],
  ["Menyimpan...", "Saving...", "正在保存...", "저장 중...", "保存中..."],
  ["Tersimpan di perangkat ini", "Saved on this device", "已保存在此设备", "이 기기에 저장됨", "このデバイスに保存しました"],
  ["Memuat {hostname}. Jika halaman tidak muncul, situs mungkin melarang tampilan tertanam—gunakan “Buka di tab baru”.", "Loading {hostname}. If the page does not appear, the site may block embedding—use “Open in new tab”.", "正在加载 {hostname}。若页面未显示，网站可能禁止嵌入，请使用“在新标签页中打开”。", "{hostname} 로딩 중. 페이지가 표시되지 않으면 사이트가 삽입을 차단할 수 있습니다. '새 탭에서 열기'를 사용하세요.", "{hostname} を読み込み中。表示されない場合、サイトが埋め込みを禁止している可能性があります。「新しいタブで開く」を使用してください。"],
  ["Situs mungkin menolak tampilan di dalam aplikasi. Jika area kosong, pilih “Buka di tab baru”.", "This site may block viewing inside the app. If the area is blank, choose “Open in new tab”.", "此网站可能禁止在应用内显示。如果区域为空白，请选择“在新标签页中打开”。", "사이트가 앱 내 표시를 차단할 수 있습니다. 영역이 비어 있으면 '새 탭에서 열기'를 선택하세요.", "サイトがアプリ内での表示を拒否している可能性があります。空白の場合は「新しいタブで開く」を選択してください。"],
  ["Memasukkan alamat situs atau kata pencarian terlebih dahulu.", "Enter a website address or search term first.", "请先输入网址或搜索词。", "웹 주소나 검색어를 먼저 입력하세요.", "ウェブアドレスまたは検索語を入力してください。"],
  ["Alamat tidak valid. Gunakan alamat web atau kata pencarian.", "Invalid address. Enter a web address or search term.", "地址无效。请输入网址或搜索词。", "잘못된 주소입니다. 웹 주소나 검색어를 입력하세요.", "アドレスが無効です。ウェブアドレスまたは検索語を入力してください。"],
  ["Demi keamanan, hanya alamat web HTTP dan HTTPS yang dapat dibuka.", "For security, only HTTP and HTTPS web addresses can be opened.", "出于安全考虑，仅支持打开 HTTP 和 HTTPS 地址。", "보안을 위해 HTTP 및 HTTPS 웹 주소만 열 수 있습니다.", "安全のため、HTTPおよびHTTPSのウェブアドレスのみ開けます。"],
  ["Membuka {hostname} di tab baru. Navigasi halaman dilakukan di browser utama.", "Opening {hostname} in a new tab. Page navigation is handled by your main browser.", "正在新标签页中打开 {hostname}。页面导航由主浏览器处理。", "새 탭에서 {hostname}을(를) 엽니다. 페이지 탐색은 기본 브라우저에서 처리됩니다.", "{hostname} を新しいタブで開きます。ページの移動はメインブラウザーで行われます。"],
  ["Wallet fiktif dibuat dengan saldo awal 500 QCOIN demo. Ini bukan kunci atau alamat blockchain.", "A fictional wallet was created with 500 demo QCOIN. This is not a key or blockchain address.", "已创建虚构钱包，初始余额为 500 演示 QCOIN。这不是密钥或区块链地址。", "가상의 지갑이 데모 QCOIN 500으로 생성되었습니다. 키나 블록체인 주소가 아닙니다.", "架空のウォレットをデモQCOIN 500で作成しました。鍵やブロックチェーンアドレスではありません。"],
  ["Masukkan jumlah demo yang valid dan lebih besar dari nol.", "Enter a valid demo amount greater than zero.", "请输入大于零的有效演示金额。", "0보다 큰 유효한 데모 금액을 입력하세요.", "0より大きい有効なデモ金額を入力してください。"],
  ["Jumlah transfer demo maksimal memiliki dua angka desimal.", "Demo transfer amounts can have at most two decimal places.", "演示转账金额最多可有两位小数。", "데모 송금액은 소수점 이하 두 자리까지만 입력할 수 있습니다.", "デモ送金額は小数点以下2桁まで入力できます。"],
  ["Saldo QCOIN demo tidak mencukupi.", "Insufficient demo QCOIN balance.", "演示 QCOIN 余额不足。", "데모 QCOIN 잔액이 부족합니다.", "デモQCOINの残高が不足しています。"],
  ["Transfer simulasi berhasil. Saldo berubah hanya di halaman ini; tidak ada transaksi atau dana nyata.", "Simulated transfer complete. Balances changed only on this page; no real funds or transactions were involved.", "模拟转账完成。余额仅在此页面中变化，不涉及真实资金或交易。", "시뮬레이션 송금이 완료되었습니다. 잔액은 이 페이지에서만 변경되며 실제 자금이나 거래는 없습니다.", "シミュレーション送金が完了しました。残高はこのページ内でのみ変更され、実際の資金や取引はありません。"],
  ["Transfer simulasi {amount} QCOIN demo ke QSIM-QPU-0001 · tidak dikirim ke jaringan.", "Simulated transfer of {amount} demo QCOIN to QSIM-QPU-0001 · not sent to any network.", "模拟转账 {amount} 演示 QCOIN 至 QSIM-QPU-0001 · 不会发送到任何网络。", "데모 QCOIN {amount}을(를) QSIM-QPU-0001로 시뮬레이션 전송 · 네트워크로 전송되지 않습니다.", "デモQCOIN {amount} を QSIM-QPU-0001 にシミュレーション送金 · ネットワークには送信されません。"],
  ["Isi pesan demo terlebih dahulu.", "Enter a demo message first.", "请先输入演示消息。", "먼저 데모 메시지를 입력하세요.", "先にデモメッセージを入力してください。"],
  ["Buat tanda tangan demo terlebih dahulu.", "Create a demo signature first.", "请先生成演示签名。", "먼저 데모 서명을 만드세요.", "先にデモ署名を作成してください。"],
  ["Pesan hanya diproses di browser ini.", "The message is processed only in this browser.", "消息仅在此浏览器中处理。", "메시지는 이 브라우저에서만 처리됩니다.", "メッセージはこのブラウザー内でのみ処理されます。"],
  ["Buka di tab baru", "Open in new tab", "在新标签页中打开", "새 탭에서 열기", "新しいタブで開く"],
  ["{symbol} · {name}", "{symbol} · {name}", "{symbol} · {name}", "{symbol} · {name}", "{symbol} · {name}"],
  ["Superposisi |+⟩", "Superposition |+⟩", "叠加态 |+⟩", "중첩 상태 |+⟩", "重ね合わせ状態 |+⟩"],
  ["Diperbarui {time}", "Updated {time}", "更新于 {time}", "{time} 업데이트", "{time}に更新"],
  ["Harga tersimpan {time}", "Cached prices {time}", "缓存价格时间：{time}", "저장된 가격 {time}", "保存済み価格 {time}"],
  ["Isi pesan demo terlebih dahulu.", "Enter a demo message first.", "请先输入演示消息。", "먼저 데모 메시지를 입력하세요.", "先にデモメッセージを入力してください。"],
  ["Tanda tangan valid untuk pesan ini. Identitas kunci tetap hanya kunci demo lokal.", "Signature is valid for this message. The key identity remains a local demo key.", "此消息的签名有效。该密钥仅为本地演示密钥。", "이 메시지의 서명이 유효합니다. 키는 로컬 데모 키일 뿐입니다.", "このメッセージの署名は有効です。鍵はローカルデモ用です。"],
  ["TANDA TANGAN TIDAK VALID — isi pesan berbeda dari pesan yang ditandatangani.", "INVALID SIGNATURE — the message differs from the signed message.", "签名无效 — 消息与已签名内容不同。", "서명이 유효하지 않습니다 — 메시지가 서명된 내용과 다릅니다.", "署名が無効です — メッセージが署名時の内容と異なります。"],
  ["Buat tanda tangan demo terlebih dahulu.", "Create a demo signature first.", "请先生成演示签名。", "먼저 데모 서명을 만드세요.", "先にデモ署名を作成してください。"],
  ["Pesan hanya diproses di browser ini.", "The message is processed only in this browser.", "消息仅在此浏览器中处理。", "메시지는 이 브라우저에서만 처리됩니다.", "メッセージはこのブラウザー内でのみ処理されます。"],
  ["Buat wallet demo untuk memulai. Saldo contoh dan transfer tidak memiliki nilai.", "Create a demo wallet to begin. Sample balances and transfers have no value.", "创建演示钱包以开始。示例余额和转账没有实际价值。", "시작하려면 데모 지갑을 만드세요. 예시 잔액과 송금은 가치가 없습니다.", "デモウォレットを作成してください。残高や送金に実際の価値はありません。"],
  ["Qubit terukur pada keadaan |0⟩.", "The qubit was measured in state |0⟩.", "量子比特测量结果为 |0⟩。", "큐비트가 |0⟩ 상태로 측정되었습니다.", "量子ビットは |0⟩ 状態と測定されました。"],
  ["Qubit terukur pada keadaan |1⟩.", "The qubit was measured in state |1⟩.", "量子比特测量结果为 |1⟩。", "큐비트가 |1⟩ 상태로 측정되었습니다.", "量子ビットは |1⟩ 状態と測定されました。"],
  ["Ditandatangani dengan kunci demo sementara · {signature}… · ubah pesan untuk menguji deteksi.", "Signed with a temporary demo key · {signature}… · edit the message to test detection.", "已使用临时演示密钥签名 · {signature}… · 修改消息以测试检测功能。", "임시 데모 키로 서명됨 · {signature}… · 메시지를 수정해 감지 기능을 테스트하세요.", "一時デモ鍵で署名済み · {signature}… · メッセージを変更して検出をテストしてください。"],
  ["Web Crypto API tidak tersedia: {error}", "Web Crypto API unavailable: {error}", "Web Crypto API 不可用：{error}", "Web Crypto API를 사용할 수 없습니다: {error}", "Web Crypto APIを利用できません: {error}"],
  ["Verifikasi gagal: {error}", "Verification failed: {error}", "验证失败：{error}", "검증 실패: {error}", "検証に失敗しました: {error}"],
  ["AES-GCM berhasil · ciphertext {preview}… · uji buka kembali: “{plaintext}”. Kunci sementara tidak disimpan.", "AES-GCM succeeded · ciphertext {preview}… · decrypted test: “{plaintext}”. The temporary key is not stored.", "AES-GCM 成功 · 密文 {preview}… · 解密测试：“{plaintext}”。临时密钥不会保存。", "AES-GCM 성공 · 암호문 {preview}… · 복호화 테스트: “{plaintext}”. 임시 키는 저장되지 않습니다.", "AES-GCM成功 · 暗号文 {preview}… · 復号テスト: “{plaintext}”。一時鍵は保存されません。"],
  ["Enkripsi lokal gagal: {error}", "Local encryption failed: {error}", "本地加密失败：{error}", "로컬 암호화 실패: {error}", "ローカル暗号化に失敗しました: {error}"],
];

const localeIndexes = { id: 0, en: 1, zh: 2, ko: 3, ja: 4 };
const localeMap = new Map(localeRows.map((row) => [row[0], row]));
const languageSelect = document.querySelector("#language-select");
const desktop = document.querySelector("#desktop");
const layoutModeButtons = [...document.querySelectorAll(".layout-picker [data-layout-mode]")];
let preferredLayout = localStorage.getItem("quantum-desktop-layout") || "auto";
let activeLocale = localStorage.getItem("quantum-desktop-language") || "id";
const originalText = new WeakMap();
const originalAttributes = new WeakMap();

function translate(source, replacements = {}) {
  const row = localeMap.get(source);
  let result = row?.[localeIndexes[activeLocale]] ?? source;
  for (const [key, value] of Object.entries(replacements)) {
    result = result.replaceAll(`{${key}}`, String(value));
  }
  return result;
}

function setLocalizedText(element, source, replacements = {}) {
  element.dataset.localeSource = source;
  element.dataset.localeReplacements = JSON.stringify(replacements);
  element.textContent = translate(source, replacements);
}

function applyLocale() {
  if (!(activeLocale in localeIndexes)) activeLocale = "id";
  document.documentElement.lang = activeLocale === "zh" ? "zh-CN" : activeLocale;
  languageSelect.value = activeLocale;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let textNode;
  while ((textNode = walker.nextNode())) {
    if (textNode.parentElement?.closest("[data-locale-source]")) continue;
    if (!originalText.has(textNode)) originalText.set(textNode, textNode.nodeValue);
    const source = originalText.get(textNode);
    const trimmed = source.trim();
    const translated = localeMap.has(trimmed) ? translate(trimmed) : trimmed;
    if (trimmed) {
      const start = source.length - source.trimStart().length;
      const end = source.length - source.trimEnd().length;
      textNode.nodeValue = `${source.slice(0, start)}${translated}${end ? source.slice(-end) : ""}`;
    }
  }
  document.querySelectorAll("[aria-label], [title], [placeholder]").forEach((element) => {
    let sources = originalAttributes.get(element);
    if (!sources) {
      sources = {};
      for (const attribute of ["aria-label", "title", "placeholder"]) {
        if (element.hasAttribute(attribute)) sources[attribute] = element.getAttribute(attribute);
      }
      originalAttributes.set(element, sources);
    }
    for (const [attribute, source] of Object.entries(sources)) {
      element.setAttribute(attribute, translate(source));
    }
  });
  document.querySelectorAll("[data-locale-source]").forEach((element) => {
    const replacements = JSON.parse(element.dataset.localeReplacements || "{}");
    element.textContent = translate(element.dataset.localeSource, replacements);
  });
  document.querySelectorAll(".taskbar-app").forEach((button) => {
    const detail = appDetails[button.dataset.app];
    if (detail) {
      button.title = translate(detail.title);
      button.setAttribute("aria-label", translate(detail.title));
    }
  });
  layoutModeButtons.forEach((button) => {
    const mode = button.dataset.layoutMode;
    button.textContent = translate(mode === "mobile" ? "Mobile" : mode === "desktop" ? "Desktop" : "Auto");
    button.setAttribute("aria-label", translate(mode === "mobile" ? "Mobile" : mode === "desktop" ? "Desktop" : "Auto"));
  });
  updateClock();
}

function updateLayoutMode() {
  if (preferredLayout === "pc") preferredLayout = "desktop";
  if (!["auto", "desktop", "mobile"].includes(preferredLayout)) preferredLayout = "auto";
  const activeLayout = preferredLayout === "auto"
    ? (window.matchMedia("(max-width: 760px)").matches ? "mobile" : "desktop")
    : preferredLayout;
  desktop.dataset.layout = activeLayout;
  desktop.dataset.preferredLayout = preferredLayout;
  layoutModeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.layoutMode === preferredLayout));
  });
}

languageSelect.value = activeLocale in localeIndexes ? activeLocale : "id";
applyLocale();
updateLayoutMode();
layoutModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    preferredLayout = button.dataset.layoutMode;
    localStorage.setItem("quantum-desktop-layout", preferredLayout);
    updateLayoutMode();
  });
});
window.addEventListener("resize", () => {
  if (preferredLayout === "auto") updateLayoutMode();
});
languageSelect.addEventListener("change", () => {
  activeLocale = languageSelect.value;
  localStorage.setItem("quantum-desktop-language", activeLocale);
  applyLocale();
});

const loginOverlay = document.querySelector("#login-overlay");
const loginForm = document.querySelector("#login-form");
const loginNameInput = document.querySelector("#login-name");
const loginCodeInput = document.querySelector("#login-code");
const loginChallengeInput = document.querySelector("#login-challenge");
const loginCountdown = document.querySelector("#login-countdown");
const loginStatus = document.querySelector("#login-status");
const powerScreen = document.querySelector("#power-screen");
let activeLoginChallenge = "";
let previousLoginChallenge = "";
let loginChallengeExpiresAt = 0;

function rotateLoginChallenge() {
  if (!window.crypto?.getRandomValues) {
    activeLoginChallenge = "";
    loginChallengeInput.value = "";
    loginCodeInput.disabled = true;
    loginForm.querySelector('button[type="submit"]').disabled = true;
    setLocalizedText(loginStatus, "Kode tantangan tidak tersedia karena generator acak aman browser tidak didukung.");
    return;
  }
  let nextChallenge;
  do {
    const randomBytes = new Uint8Array(4);
    window.crypto.getRandomValues(randomBytes);
    nextChallenge = [...randomBytes].map((byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
  } while (nextChallenge === previousLoginChallenge);
  activeLoginChallenge = nextChallenge;
  previousLoginChallenge = nextChallenge;
  loginChallengeInput.value = activeLoginChallenge;
  loginChallengeExpiresAt = Date.now() + 30_000;
  loginCodeInput.disabled = false;
  loginForm.querySelector('button[type="submit"]').disabled = false;
  loginStatus.textContent = "";
  updateLoginCountdown();
}

function updateLoginCountdown() {
  if (loginOverlay.hidden || !activeLoginChallenge) return;
  const seconds = Math.max(0, Math.ceil((loginChallengeExpiresAt - Date.now()) / 1000));
  if (seconds === 0) {
    rotateLoginChallenge();
    return;
  }
  setLocalizedText(loginCountdown, "Kode tantangan berubah setiap 30 detik · perbarui dalam {seconds} dtk.", { seconds });
}

rotateLoginChallenge();
window.setInterval(updateLoginCountdown, 1000);
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!loginForm.reportValidity()) return;
  if (Date.now() >= loginChallengeExpiresAt || loginCodeInput.value.trim().toUpperCase() !== activeLoginChallenge) {
    if (Date.now() >= loginChallengeExpiresAt) rotateLoginChallenge();
    loginCodeInput.value = "";
    loginCodeInput.focus();
    setLocalizedText(loginStatus, "Kode salah atau kedaluwarsa. Salin kode terbaru dan coba lagi.");
    return;
  }
  document.querySelector(".start-user strong").textContent = loginNameInput.value.trim();
  activeLoginChallenge = "";
  loginOverlay.hidden = true;
  desktop.hidden = false;
  document.querySelector("#start-button").focus();
});

document.querySelector("#copy-login-code").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(activeLoginChallenge);
    loginCodeInput.focus();
    setLocalizedText(loginStatus, "Kode tersalin. Tempel di kolom login.");
  } catch (error) {
    console.error("Unable to copy login challenge:", error);
    loginChallengeInput.focus();
    loginChallengeInput.select();
    setLocalizedText(loginStatus, "Penyalinan otomatis gagal; kode dipilih agar bisa disalin manual.");
  }
});

document.querySelector("#power-on-computer").addEventListener("click", () => {
  powerScreen.hidden = true;
  desktop.hidden = true;
  loginCodeInput.value = "";
  loginOverlay.hidden = false;
  rotateLoginChallenge();
  loginNameInput.focus();
});

document.querySelector("#restart-computer").addEventListener("click", () => {
  const restartLocation = new URL(location.href);
  restartLocation.hash = "";
  location.replace(restartLocation.href);
});

document.querySelector("#shutdown-computer").addEventListener("click", () => {
  document.querySelector("#start-menu").hidden = true;
  omenfireCleanup();
  desktop.hidden = true;
  loginOverlay.hidden = true;
  powerScreen.hidden = false;
  activeLoginChallenge = "";
});

loginNameInput.focus();

const appDetails = {
  quantum: { title: "Quantum Lab", icon: "✦", iconClass: "quantum-icon" },
  crypto: { title: "Kalkulator Crypto", icon: "₿", iconClass: "crypto-icon" },
  security: { title: "Quantum Security Center", icon: "⌑", iconClass: "security-icon" },
  browser: { title: "Chrome", icon: "<i></i>", iconClass: "chrome-icon" },
  files: { title: "File Explorer", icon: "▰", iconClass: "files-icon" },
  terminal: { title: "Terminal", icon: "›_", iconClass: "terminal-icon" },
  game: { title: "Games", icon: "✣", iconClass: "game-icon" },
  trading: { title: "Paper Trading", icon: "↗", iconClass: "trading-icon" },
  tasks: { title: "Daftar Tugas", icon: "☑", iconClass: "tasks-icon" },
  focus: { title: "Timer Fokus", icon: "◷", iconClass: "focus-icon" },
  units: { title: "Konverter Satuan", icon: "⇄", iconClass: "converter-icon" },
  server: { title: "Server Lokal", icon: "▣", iconClass: "server-icon" },
  notes: { title: "Catatan", icon: "▤", iconClass: "notes-icon" },
  specs: { title: "Spesifikasi QPU", icon: "▧", iconClass: "specs-icon" },
  android: { title: "Android Simulator", icon: "◉", iconClass: "android-icon" },
  "token-launch": { title: "Solana Token Launch", icon: "◎", iconClass: "token-launch-icon" },
  bep20: { title: "BEP-20 Token Creator", icon: "◆", iconClass: "bep20-icon" },
};

const windows = [...document.querySelectorAll(".window")];
const taskbarApps = document.querySelector("#taskbar-apps");
let topZIndex = 5;
let restoreWindow = null;

function setActiveWindow(windowElement) {
  windows.forEach((item) => item.classList.remove("active-window"));
  if (!windowElement) return;
  windowElement.classList.add("active-window");
  windowElement.style.zIndex = String(++topZIndex);
  document.querySelectorAll(".taskbar-app").forEach((button) => {
    button.classList.toggle("selected", button.dataset.app === windowElement.dataset.app);
  });
}

function openApp(app) {
  const windowElement = document.querySelector(`#window-${app}`);
  if (!windowElement) return;
  document.querySelector("#start-menu").hidden = true;
  windowElement.hidden = false;
  windowElement.classList.remove("minimized");
  setActiveWindow(windowElement);
  windowElement.focus();
  if (app === "server") refreshServerStatus();
  if (!taskbarApps.querySelector(`[data-app="${app}"]`)) {
    const details = appDetails[app];
    const button = document.createElement("button");
    button.className = "taskbar-app selected";
    button.dataset.app = app;
    button.title = details.title;
    button.setAttribute("aria-label", details.title);
    button.innerHTML = `<span class="icon-art ${details.iconClass}">${details.icon}</span>`;
    button.addEventListener("click", () => {
      if (!windowElement.hidden && !windowElement.classList.contains("minimized") && windowElement.classList.contains("active-window")) {
        minimizeWindow(windowElement);
      } else {
        windowElement.hidden = false;
        windowElement.classList.remove("minimized");
        setActiveWindow(windowElement);
        windowElement.focus();
      }
    });
    taskbarApps.append(button);
  }
}

const serverMessage = document.querySelector("#server-message");
const serverState = document.querySelector("#server-state");
const serverMemory = document.querySelector("#server-memory");
const serverUptime = document.querySelector("#server-uptime");

function formatBytes(bytes) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(1)} ${units[unitIndex]}`;
}

function formatUptime(seconds) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${days}d ${hours}h ${minutes}m`;
}

async function refreshServerStatus() {
  setLocalizedText(serverState, "Memeriksa server lokal…");
  try {
    let response = await fetch(new URL("api/status", document.baseURI), { cache: "no-store" });
    if (response.status === 404) {
      response = await fetch(new URL("api/status.php", document.baseURI), { cache: "no-store" });
    }
    if (response.status === 404) {
      setLocalizedText(serverState, "Tidak aktif");
      setLocalizedText(serverMessage, "API status tidak ditemukan. Aktifkan Apache di XAMPP atau jalankan `node server.js --lan`; GitHub Pages tidak menjalankan server host.");
      serverMemory.textContent = "—";
      serverUptime.textContent = "—";
      return;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const status = await response.json();
    if (status.server === "php" && status.memory === null && status.uptime === null) {
      setLocalizedText(serverState, "Aktif");
      setLocalizedText(serverMemory, "Tidak tersedia oleh PHP");
      setLocalizedText(serverUptime, "Tidak tersedia oleh PHP");
      setLocalizedText(serverMessage, "XAMPP aktif. PHP tidak menyediakan RAM dan uptime sistem host; aplikasi tetap dapat digunakan.");
      return;
    }
    if (!Number.isFinite(status.memory?.total) || !Number.isFinite(status.memory?.free)
      || !Number.isFinite(status.uptime)) {
      throw new Error("Respons status server tidak valid.");
    }
    setLocalizedText(serverState, "Aktif");
    serverMemory.textContent = `${formatBytes(status.memory.total - status.memory.free)} / ${formatBytes(status.memory.total)} (${formatBytes(status.memory.free)} bebas)`;
    serverUptime.textContent = formatUptime(status.uptime);
    setLocalizedText(serverMessage, "Status server lokal berhasil dimuat.");
  } catch {
    setLocalizedText(serverState, "Tidak dapat dijangkau");
    setLocalizedText(serverMessage, "Server lokal tidak dapat dijangkau. Pastikan Apache di XAMPP atau `node server.js --lan` berjalan.");
    serverMemory.textContent = "—";
    serverUptime.textContent = "—";
  }
}

document.querySelector("#server-refresh").addEventListener("click", refreshServerStatus);

const tokenLaunchForm = document.querySelector("#token-launch-form");
const tokenLaunchSummary = document.querySelector("#token-launch-summary");
const tokenLaunchStatus = document.querySelector("#token-launch-status");

tokenLaunchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!tokenLaunchForm.reportValidity()) return;
  const name = document.querySelector("#token-name").value.trim();
  const symbol = document.querySelector("#token-symbol").value.trim().toUpperCase();
  const description = document.querySelector("#token-description").value.trim();
  const website = document.querySelector("#token-website").value.trim();
  tokenLaunchSummary.value = [
    `Name: ${name}`,
    `Symbol: ${symbol}`,
    `Description: ${description}`,
    ...(website ? [`Website: ${website}`] : []),
  ].join("\n");
  setLocalizedText(tokenLaunchStatus, "Ringkasan token dibuat di perangkat ini; token belum diterbitkan.");
});

document.querySelector("#token-launch-copy").addEventListener("click", async () => {
  if (!tokenLaunchSummary.value) {
    setLocalizedText(tokenLaunchStatus, "Isi nama, simbol, dan deskripsi token untuk membuat ringkasan.");
    return;
  }
  try {
    await navigator.clipboard.writeText(tokenLaunchSummary.value);
    setLocalizedText(tokenLaunchStatus, "Ringkasan tersalin. Periksa detail dan transaksi di Pump.fun sebelum menyetujui wallet.");
  } catch (error) {
    console.error("Unable to copy token launch summary:", error);
    tokenLaunchSummary.focus();
    tokenLaunchSummary.select();
    setLocalizedText(tokenLaunchStatus, "Penyalinan otomatis gagal. Ringkasan dipilih agar bisa disalin manual.");
  }
});

const bep20Form = document.querySelector("#bep20-form");
const bep20ContractNameInput = document.querySelector("#bep20-contract-name");
const bep20NameInput = document.querySelector("#bep20-name");
const bep20Code = document.querySelector("#bep20-code");
const bep20Status = document.querySelector("#bep20-status");
const bep20Arguments = document.querySelector("#bep20-arguments");
const solidityReservedWords = new Set("abstract after alias apply auto case catch constant copyof constructor contract default define delete do else enum event external false final for function if implements import in inline interface internal is let library macro mapping match memory modifier mutable new null of override partial payable promise private public pure receive reference relocatable return returns sealed sizeof static storage string struct super supports switch this throw true try typedef type typeof unchecked using view virtual while calldata immutable indexed assembly break continue pragma solidity".split(" "));
function solidityStringLiteral(value) {
  if (/[\u0000-\u001f\u007f]/.test(value)) throw new Error("Token name contains unsupported control characters.");
  return `"${value.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"`;
}

bep20Form.addEventListener("input", () => {
  if (!bep20Code.value) return;
  bep20Code.value = "";
  setLocalizedText(bep20Arguments, "Klik Buat kontrak Solidity untuk menghasilkan source dengan semua metadata token tertanam.");
  setLocalizedText(bep20Status, "Belum ada kontrak. Isi semua kolom lalu buat kode Solidity.");
});

function createBep20Source(contractName, tokenName, symbol, supply) {
  const baseUnitSupply = (supply * 10n ** 18n).toString();
  return `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract ${contractName} {
    string public constant name = ${solidityStringLiteral(tokenName)};
    string public constant symbol = ${solidityStringLiteral(symbol)};
    uint8 public constant decimals = 18;
    uint256 public totalSupply;

    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);

    constructor() {
        totalSupply = ${baseUnitSupply};
        balanceOf[msg.sender] = totalSupply;
        emit Transfer(address(0), msg.sender, totalSupply);
    }

    function transfer(address to, uint256 value) external returns (bool) {
        _transfer(msg.sender, to, value);
        return true;
    }

    function approve(address spender, uint256 value) external returns (bool) {
        allowance[msg.sender][spender] = value;
        emit Approval(msg.sender, spender, value);
        return true;
    }

    function transferFrom(address from, address to, uint256 value) external returns (bool) {
        uint256 approved = allowance[from][msg.sender];
        require(approved >= value, "allowance exceeded");
        if (approved != type(uint256).max) {
            allowance[from][msg.sender] = approved - value;
            emit Approval(from, msg.sender, allowance[from][msg.sender]);
        }
        _transfer(from, to, value);
        return true;
    }

    function _transfer(address from, address to, uint256 value) internal {
        require(to != address(0), "invalid recipient");
        uint256 balance = balanceOf[from];
        require(balance >= value, "balance exceeded");
        balanceOf[from] = balance - value;
        balanceOf[to] += value;
        emit Transfer(from, to, value);
    }
}`;
}

bep20Form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bep20NameInput.value.trim()) {
    bep20NameInput.setCustomValidity("Nama token tidak boleh kosong.");
    bep20NameInput.reportValidity();
    return;
  }
  bep20NameInput.setCustomValidity("");
  const contractName = bep20ContractNameInput.value.trim();
  bep20ContractNameInput.setCustomValidity("");
  if (!/^[A-Za-z_][A-Za-z0-9_]{0,63}$/.test(contractName) || solidityReservedWords.has(contractName)) {
    const message = "Nama kontrak harus menjadi identifier Solidity yang valid dan bukan keyword khusus.";
    bep20ContractNameInput.setCustomValidity(translate(message));
    bep20ContractNameInput.reportValidity();
    setLocalizedText(bep20Status, message);
    return;
  }
  if (!bep20Form.reportValidity()) return;
  const name = bep20NameInput.value.trim();
  if (/[\u0000-\u001f\u007f]/.test(name)) {
    setLocalizedText(bep20Status, "Nama token tidak boleh berisi karakter kontrol.");
    bep20NameInput.focus();
    return;
  }
  const symbol = document.querySelector("#bep20-symbol").value.trim().toUpperCase();
  const supply = BigInt(document.querySelector("#bep20-supply").value);
  bep20Code.value = createBep20Source(contractName, name, symbol, supply);
  setLocalizedText(bep20Arguments, "Nama token, simbol, dan supply sudah tertanam di source; constructor tidak membutuhkan input.");
  setLocalizedText(bep20Status, "Source BEP-20 dibuat di browser dengan nama, simbol, dan supply tertanam. Belum di-deploy ke blockchain.");
});

document.querySelector("#bep20-copy").addEventListener("click", async () => {
  if (!bep20Code.value) {
    setLocalizedText(bep20Status, "Belum ada kontrak. Isi semua kolom lalu buat kode Solidity.");
    return;
  }
  try {
    await navigator.clipboard.writeText(bep20Code.value);
    setLocalizedText(bep20Status, "Kode tersalin. Buka Remix untuk kompilasi dan deployment setelah memeriksa kode.");
  } catch (error) {
    console.error("Unable to copy Solidity source:", error);
    bep20Code.focus();
    bep20Code.select();
    setLocalizedText(bep20Status, "Penyalinan otomatis gagal; kode dipilih agar bisa disalin manual.");
  }
});

document.querySelector("#bep20-download").addEventListener("click", () => {
  if (!bep20Code.value) {
    setLocalizedText(bep20Status, "Belum ada kontrak. Isi semua kolom lalu buat kode Solidity.");
    return;
  }
  const blobUrl = URL.createObjectURL(new Blob([bep20Code.value], { type: "text/plain;charset=utf-8" }));
  const downloadLink = document.createElement("a");
  downloadLink.href = blobUrl;
  downloadLink.download = `${bep20ContractNameInput.value.trim()}.sol`;
  downloadLink.click();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  setLocalizedText(bep20Status, "File Solidity berhasil diunduh.");
});

function minimizeWindow(windowElement) {
  windowElement.classList.add("minimized");
  windowElement.hidden = true;
  const next = windows.find((item) => !item.hidden);
  setActiveWindow(next);
}

function closeWindow(windowElement) {
  windowElement.hidden = true;
  windowElement.classList.remove("minimized", "maximized");
  const button = taskbarApps.querySelector(`[data-app="${windowElement.dataset.app}"]`);
  button?.remove();
  setActiveWindow(windows.find((item) => !item.hidden));
}

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => openApp(button.dataset.open));
});

windows.forEach((windowElement) => {
  windowElement.addEventListener("pointerdown", () => setActiveWindow(windowElement));
  windowElement.querySelector(".close").addEventListener("click", () => closeWindow(windowElement));
  windowElement.querySelector(".minimize").addEventListener("click", () => minimizeWindow(windowElement));
  windowElement.querySelector(".maximize").addEventListener("click", () => {
    windowElement.classList.toggle("maximized");
  });
  const titlebar = windowElement.querySelector(".window-titlebar");
  titlebar.tabIndex = 0;
  titlebar.setAttribute("aria-label", `${windowElement.querySelector(".window-title").textContent}. Use arrow keys to move this window.`);
  titlebar.addEventListener("keydown", (event) => {
    const offsets = { ArrowUp: [0, -20], ArrowDown: [0, 20], ArrowLeft: [-20, 0], ArrowRight: [20, 0] };
    const offset = offsets[event.key];
    if (!offset || windowElement.classList.contains("maximized")) return;
    event.preventDefault();
    const rect = windowElement.getBoundingClientRect();
    windowElement.style.left = `${Math.max(0, Math.min(innerWidth - rect.width, rect.left + offset[0]))}px`;
    windowElement.style.top = `${Math.max(0, Math.min(innerHeight - 60, rect.top + offset[1]))}px`;
    windowElement.style.transform = "none";
  });
  titlebar.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button") || windowElement.classList.contains("maximized")) return;
    const rect = windowElement.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    titlebar.setPointerCapture(event.pointerId);
    const move = (moveEvent) => {
      windowElement.style.left = `${Math.max(0, Math.min(innerWidth - rect.width, moveEvent.clientX - offsetX))}px`;
      windowElement.style.top = `${Math.max(0, Math.min(innerHeight - 60, moveEvent.clientY - offsetY))}px`;
      windowElement.style.transform = "none";
    };
    const stop = () => {
      titlebar.removeEventListener("pointermove", move);
      titlebar.removeEventListener("pointerup", stop);
    };
    titlebar.addEventListener("pointermove", move);
    titlebar.addEventListener("pointerup", stop);
  });
});

document.addEventListener("keydown", (event) => {
  if (desktop.hidden) return;
  const activeElement = document.activeElement;
  const isEditing = activeElement instanceof HTMLElement
    && (activeElement.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(activeElement.tagName));
  if (event.altKey && event.key === "F4") {
    const activeWindow = windows.find((item) => !item.hidden && item.classList.contains("active-window"));
    if (activeWindow) {
      event.preventDefault();
      closeWindow(activeWindow);
    }
    return;
  }
  if (event.ctrlKey && event.altKey && /^[1-9]$/.test(event.key)) {
    event.preventDefault();
    const shortcuts = ["quantum", "crypto", "security", "browser", "files", "terminal", "notes", "game", "trading"];
    openApp(shortcuts[Number(event.key) - 1]);
    return;
  }
  if (event.ctrlKey && event.key.toLowerCase() === "l") {
    const browserWindow = document.querySelector("#window-browser");
    if (!browserWindow.hidden) {
      event.preventDefault();
      browserAddress.focus();
      browserAddress.select();
    }
    return;
  }
  if (event.key === "Escape" && !document.querySelector("#start-menu").hidden && !isEditing) {
    document.querySelector("#start-menu").hidden = true;
  }
});

document.querySelector("#start-button").addEventListener("click", () => {
  document.querySelector("#start-menu").hidden = !document.querySelector("#start-menu").hidden;
});
document.querySelector("#show-desktop").addEventListener("click", () => {
  const visible = windows.filter((item) => !item.hidden);
  if (visible.length) {
    visible.forEach((item) => { item.hidden = true; });
    restoreWindow = visible;
    setActiveWindow(null);
  } else if (restoreWindow) {
    restoreWindow.forEach((item) => { item.hidden = false; });
    setActiveWindow(restoreWindow.at(-1));
    restoreWindow = null;
  }
});
document.addEventListener("pointerdown", (event) => {
  const menu = document.querySelector("#start-menu");
  if (!menu.hidden && !menu.contains(event.target) && !event.target.closest("#start-button")) menu.hidden = true;
});

const qubitState = document.querySelector("#qubit-state");
let qubit = "zero";
document.querySelector("#hadamard-button").addEventListener("click", () => {
  qubit = "superposition";
  qubitState.textContent = "±";
  setLocalizedText(document.querySelector("#qubit-label"), "Superposisi |+⟩");
  setLocalizedText(document.querySelector("#qubit-description"), "Qubit berada dalam kombinasi |0⟩ dan |1⟩.");
});
document.querySelector("#measure-button").addEventListener("click", () => {
  qubit = Math.random() < 0.5 ? "zero" : "one";
  qubitState.textContent = qubit === "zero" ? "0⟩" : "1⟩";
  setLocalizedText(document.querySelector("#qubit-label"), "Hasil pengukuran |{state}⟩", { state: qubit === "zero" ? "0" : "1" });
  setLocalizedText(document.querySelector("#qubit-description"), qubit === "zero" ? "Qubit terukur pada keadaan |0⟩." : "Qubit terukur pada keadaan |1⟩.");
});
document.querySelector("#reset-qubit").addEventListener("click", () => {
  qubit = "zero";
  qubitState.textContent = "0⟩";
  setLocalizedText(document.querySelector("#qubit-label"), "Keadaan |0⟩");
  setLocalizedText(document.querySelector("#qubit-description"), "Qubit berada pada keadaan dasar.");
});

const assets = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum" },
  { id: "solana", symbol: "SOL", name: "Solana" },
  { id: "binancecoin", symbol: "BNB", name: "BNB" },
  { id: "ripple", symbol: "XRP", name: "XRP" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin" },
  { id: "cardano", symbol: "ADA", name: "Cardano" },
  { id: "tether", symbol: "USDT", name: "Tether" },
];
const fiat = [
  { id: "usd", symbol: "USD", name: "US Dollar" },
  { id: "idr", symbol: "IDR", name: "Rupiah Indonesia" },
];
const currencies = [...assets, ...fiat];
const fromSelect = document.querySelector("#from-currency");
const toSelect = document.querySelector("#to-currency");
const amountInput = document.querySelector("#amount");
const conversionResult = document.querySelector("#conversion-result");
const priceStatus = document.querySelector("#price-status");
let rates = null;

function fillCurrencies(select, selected) {
  currencies.forEach((currency) => {
    const option = document.createElement("option");
    option.value = currency.symbol;
    setLocalizedText(option, "{symbol} · {name}", { symbol: currency.symbol, name: currency.name });
    option.selected = currency.symbol === selected;
    select.append(option);
  });
}
fillCurrencies(fromSelect, "BTC");
fillCurrencies(toSelect, "IDR");

function rateFor(symbol) {
  if (symbol === "USD") return 1;
  if (!rates) return null;
  if (symbol === "IDR") return rates.usd?.idr ? 1 / rates.usd.idr : null;
  const asset = assets.find((item) => item.symbol === symbol);
  return asset ? rates[asset.id]?.usd ?? null : null;
}

function formatAmount(value, symbol) {
  const digits = symbol === "IDR" ? 0 : value < 1 ? 8 : 4;
  return new Intl.NumberFormat("id-ID", { maximumFractionDigits: digits }).format(value);
}

function updateConversion() {
  const amount = Number(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;
  const sourceRate = rateFor(from);
  const targetRate = rateFor(to);
  if (!Number.isFinite(amount) || amount < 0 || !sourceRate || !targetRate) {
    conversionResult.textContent = "—";
    setLocalizedText(document.querySelector("#market-rate"), rates ? "Kurs tidak tersedia" : "Menunggu harga pasar...");
    return;
  }
  const converted = amount * sourceRate / targetRate;
  conversionResult.textContent = formatAmount(converted, to);
  const oneSource = sourceRate / targetRate;
  document.querySelector("#market-rate").textContent = `1 ${from} = ${formatAmount(oneSource, to)} ${to}`;
}

const paperAssetSelect = document.querySelector("#paper-asset");
const paperQuantity = document.querySelector("#paper-quantity");
const paperCashElement = document.querySelector("#paper-cash");
const paperEquityElement = document.querySelector("#paper-equity");
const paperPriceElement = document.querySelector("#paper-price");
const paperPositionsElement = document.querySelector("#paper-positions");
const paperHistoryElement = document.querySelector("#paper-history");
let paperCash = 10_000;
let paperHoldings = Object.fromEntries(assets.map((asset) => [asset.symbol, 0]));
const paperHistory = [];
let paperFeedback = null;

assets.forEach((asset) => {
  const option = document.createElement("option");
  option.value = asset.symbol;
  setLocalizedText(option, "{symbol} · {name}", { symbol: asset.symbol, name: asset.name });
  paperAssetSelect.append(option);
});

function paperPriceFor(symbol) {
  const asset = assets.find((item) => item.symbol === symbol);
  return asset ? rates?.[asset.id]?.usd ?? null : null;
}

function formatPaperMoney(value) {
  return new Intl.NumberFormat(activeLocale, { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
}

function renderPaperTrading() {
  const selectedSymbol = paperAssetSelect.value || assets[0].symbol;
  const selectedPrice = paperPriceFor(selectedSymbol);
  setLocalizedText(
    paperPriceElement,
    paperFeedback?.message ?? (selectedPrice ? "{symbol} market price: {price}" : "Harga pasar belum tersedia. Periksa koneksi sebelum membuat transaksi demo."),
    paperFeedback?.replacements ?? (selectedPrice ? { symbol: selectedSymbol, price: formatPaperMoney(selectedPrice) } : {}),
  );
  paperCashElement.textContent = formatPaperMoney(paperCash);
  const portfolioValue = assets.reduce((total, asset) => total + paperHoldings[asset.symbol] * (paperPriceFor(asset.symbol) ?? 0), 0);
  paperEquityElement.textContent = formatPaperMoney(paperCash + portfolioValue);
  paperPositionsElement.replaceChildren();
  const activePositions = assets.filter((asset) => paperHoldings[asset.symbol] > 0);
  if (!activePositions.length) {
    const empty = document.createElement("li");
    empty.textContent = translate("Tidak ada posisi.");
    paperPositionsElement.append(empty);
  } else {
    activePositions.forEach((asset) => {
      const item = document.createElement("li");
      item.textContent = `${asset.symbol}: ${paperHoldings[asset.symbol].toFixed(8)} · ${formatPaperMoney(paperHoldings[asset.symbol] * (paperPriceFor(asset.symbol) ?? 0))}`;
      paperPositionsElement.append(item);
    });
  }
  paperHistoryElement.replaceChildren();
  if (!paperHistory.length) {
    const empty = document.createElement("li");
    empty.textContent = translate("Belum ada transaksi.");
    paperHistoryElement.append(empty);
  } else {
    paperHistory.slice(0, 12).forEach((entry) => {
      const item = document.createElement("li");
      item.textContent = entry;
      paperHistoryElement.append(item);
    });
  }
}

function placePaperTrade(side) {
  const symbol = paperAssetSelect.value;
  const quantity = Number(paperQuantity.value);
  const price = paperPriceFor(symbol);
  if (!Number.isFinite(quantity) || quantity <= 0) {
    setLocalizedText(paperPriceElement, "Jumlah harus lebih besar dari nol.");
    return;
  }
  if (!price) {
    setLocalizedText(paperPriceElement, "Harga pasar belum tersedia. Periksa koneksi sebelum membuat transaksi demo.");
    return;
  }
  const roundedQuantity = Number(quantity.toFixed(8));
  if (!roundedQuantity) {
    setLocalizedText(paperPriceElement, "Jumlah harus lebih besar dari nol.");
    return;
  }
  const value = roundedQuantity * price;
  if (side === "buy" && value > paperCash) {
    paperFeedback = { message: "Saldo virtual tidak mencukupi.", replacements: {} };
    setLocalizedText(paperPriceElement, "Saldo virtual tidak mencukupi.");
    return;
  }
  if (side === "sell" && roundedQuantity > paperHoldings[symbol]) {
    paperFeedback = { message: "Posisi aset tidak mencukupi untuk dijual.", replacements: {} };
    setLocalizedText(paperPriceElement, "Posisi aset tidak mencukupi untuk dijual.");
    return;
  }
  paperCash = Math.round((paperCash + (side === "sell" ? value : -value)) * 100) / 100;
  paperHoldings[symbol] = Number((paperHoldings[symbol] + (side === "buy" ? roundedQuantity : -roundedQuantity)).toFixed(8));
  paperHistory.unshift(`${translate(side === "buy" ? "Beli" : "Jual")} ${roundedQuantity} ${symbol} · ${formatPaperMoney(value)}`);
  paperFeedback = { message: "Transaksi simulasi berhasil. Tidak ada order sungguhan yang dikirim.", replacements: {} };
  renderPaperTrading();
}

document.querySelector("#paper-buy").addEventListener("click", () => placePaperTrade("buy"));
document.querySelector("#paper-sell").addEventListener("click", () => placePaperTrade("sell"));
paperAssetSelect.addEventListener("change", () => {
  paperFeedback = null;
  renderPaperTrading();
});
document.querySelector("#reset-paper-trading").addEventListener("click", () => {
  paperCash = 10_000;
  paperHoldings = Object.fromEntries(assets.map((asset) => [asset.symbol, 0]));
  paperHistory.length = 0;
  paperFeedback = { message: "Portofolio demo direset ke saldo virtual $10.000.", replacements: {} };
  renderPaperTrading();
});
renderPaperTrading();

async function loadPrices() {
  priceStatus.className = "price-status loading";
  setLocalizedText(priceStatus.lastElementChild, "Memuat harga pasar...");
  const ids = assets.map((asset) => asset.id).join(",");
  try {
    const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd,idr`);
    if (!response.ok) throw new Error(`CoinGecko merespons ${response.status}`);
    const data = await response.json();
    if (!data.bitcoin?.usd || !data.bitcoin?.idr) throw new Error("Data harga tidak lengkap");
    rates = data;
    localStorage.setItem("quantum-crypto-rates", JSON.stringify({ data, updatedAt: Date.now() }));
    priceStatus.className = "price-status";
    setLocalizedText(priceStatus.lastElementChild, "Harga pasar terkini · CoinGecko");
    setLocalizedText(document.querySelector("#market-updated"), "Diperbarui {time}", {
      time: new Intl.DateTimeFormat(activeLocale, { hour: "2-digit", minute: "2-digit" }).format(new Date()),
    });
    updateConversion();
    renderPaperTrading();
  } catch (error) {
    const cached = localStorage.getItem("quantum-crypto-rates");
    if (cached) {
      try {
        const saved = JSON.parse(cached);
        rates = saved.data;
        setLocalizedText(priceStatus.lastElementChild, "Koneksi gagal · memakai harga tersimpan");
        setLocalizedText(document.querySelector("#market-updated"), "Harga tersimpan {time}", {
          time: new Intl.DateTimeFormat(activeLocale, { dateStyle: "short", timeStyle: "short" }).format(saved.updatedAt),
        });
      } catch {
        setLocalizedText(priceStatus.lastElementChild, "Harga tidak tersedia · coba lagi nanti");
      }
    } else {
      setLocalizedText(priceStatus.lastElementChild, "Harga tidak tersedia · periksa koneksi lalu coba lagi");
    }
    priceStatus.className = "price-status error";
    updateConversion();
    renderPaperTrading();
    console.error("Gagal memuat harga crypto:", error);
  }
}

fromSelect.addEventListener("change", updateConversion);
toSelect.addEventListener("change", updateConversion);
amountInput.addEventListener("input", updateConversion);
document.querySelector("#swap-currencies").addEventListener("click", () => {
  const previousFrom = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = previousFrom;
  updateConversion();
});
document.querySelector("#refresh-prices").addEventListener("click", loadPrices);
loadPrices();

const notesArea = document.querySelector("#notes-area");
notesArea.value = localStorage.getItem("quantum-desktop-notes") ?? "";
let saveTimer;
notesArea.addEventListener("input", () => {
  setLocalizedText(document.querySelector("#save-status"), "Menyimpan...");
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveNote();
  }, 350);
});

function getNoteFilename(extension) {
  const date = new Intl.DateTimeFormat("sv-SE").format(new Date());
  return `Catatan-${date}.${extension}`;
}

function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  if (!("download" in link)) {
    link.target = "_blank";
    link.rel = "noopener";
  }
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function saveNote() {
  try {
    localStorage.setItem("quantum-desktop-notes", notesArea.value);
    setLocalizedText(document.querySelector("#save-status"), "Tersimpan di perangkat ini");
  } catch (error) {
    console.error("Unable to save note locally:", error);
    setLocalizedText(document.querySelector("#save-status"), "Penyimpanan catatan gagal: {error}", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc = (crc >>> 8) ^ crc32Table[(crc ^ byte) & 0xff];
  }
  return (crc ^ 0xffffffff) >>> 0;
}

const crc32Table = (() => {
  const table = new Uint32Array(256);
  for (let index = 0; index < 256; index++) {
    let value = index;
    for (let bit = 0; bit < 8; bit++) {
      value = (value & 1) ? (0xedb88320 ^ (value >>> 1)) : (value >>> 1);
    }
    table[index] = value >>> 0;
  }
  return table;
})();

function concatBytes(parts) {
  const length = parts.reduce((total, part) => total + part.length, 0);
  const result = new Uint8Array(length);
  let offset = 0;
  for (const part of parts) {
    result.set(part, offset);
    offset += part.length;
  }
  return result;
}

function createZip(entries) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let localOffset = 0;

  for (const entry of entries) {
    const name = encoder.encode(entry.name);
    const data = typeof entry.data === "string" ? encoder.encode(entry.data) : entry.data;
    const checksum = crc32(data);

    const localHeader = new Uint8Array(30);
    const localView = new DataView(localHeader.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(6, 0, true);
    localView.setUint16(8, 0, true);
    localView.setUint16(10, 0, true);
    localView.setUint16(12, 0, true);
    localView.setUint32(14, checksum, true);
    localView.setUint32(18, data.length, true);
    localView.setUint32(22, data.length, true);
    localView.setUint16(26, name.length, true);
    localView.setUint16(28, 0, true);

    localParts.push(concatBytes([localHeader, name, data]));

    const centralHeader = new Uint8Array(46);
    const centralView = new DataView(centralHeader.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, 0, true);
    centralView.setUint16(14, 0, true);
    centralView.setUint32(16, checksum, true);
    centralView.setUint32(20, data.length, true);
    centralView.setUint32(24, data.length, true);
    centralView.setUint16(28, name.length, true);
    centralView.setUint16(30, 0, true);
    centralView.setUint16(32, 0, true);
    centralView.setUint16(34, 0, true);
    centralView.setUint16(36, 0, true);
    centralView.setUint32(38, 0, true);
    centralView.setUint32(42, localOffset, true);
    centralParts.push(concatBytes([centralHeader, name]));

    localOffset += 30 + name.length + data.length;
  }

  const centralDirectory = concatBytes(centralParts);
  const endRecord = new Uint8Array(22);
  const endView = new DataView(endRecord.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(4, 0, true);
  endView.setUint16(6, 0, true);
  endView.setUint16(8, entries.length, true);
  endView.setUint16(10, entries.length, true);
  endView.setUint32(12, centralDirectory.length, true);
  endView.setUint32(16, localOffset, true);
  endView.setUint16(20, 0, true);

  return concatBytes([...localParts, centralDirectory, endRecord]);
}

function xmlEscape(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;");
}

function createDocx(text) {
  const paragraphs = text.split(/\r?\n/).map((line) => (
    `<w:p><w:r><w:t xml:space="preserve">${xmlEscape(line || " ")}</w:t></w:r></w:p>`
  ));
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>${paragraphs.join("")}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body>
</w:document>`;
  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;
  const relationships = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  return createZip([
    { name: "[Content_Types].xml", data: contentTypes },
    { name: "_rels/.rels", data: relationships },
    { name: "word/document.xml", data: documentXml },
  ]);
}

function pdfEscape(value) {
  return value
    .replaceAll("\\", "\\\\")
    .replaceAll("(", "\\(")
    .replaceAll(")", "\\)")
    .replace(/[^\x20-\x7e]/g, "?");
}

function wrapPdfLine(value, limit = 86) {
  if (!value) return [""];
  const asciiValue = value.replace(/[^\x20-\x7e]/g, "?");
  const lines = [];
  for (let offset = 0; offset < asciiValue.length; offset += limit) {
    lines.push(asciiValue.slice(offset, offset + limit));
  }
  return lines;
}

function createPdf(text) {
  const sourceLines = text ? text.replace(/\r/g, "").split("\n") : [""];
  const wrappedLines = [];
  for (const line of sourceLines) wrappedLines.push(...wrapPdfLine(line));

  const pageSize = 48;
  const pages = [];
  for (let offset = 0; offset < wrappedLines.length; offset += pageSize) {
    pages.push(wrappedLines.slice(offset, offset + pageSize));
  }
  if (!pages.length) pages.push([""]);

  const objects = ["", "", "", ""];
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  const pageObjectNumbers = [];
  for (let index = 0; index < pages.length; index++) pageObjectNumbers.push(5 + index * 2);
  objects[2] = `<< /Type /Pages /Kids [${pageObjectNumbers.map((number) => `${number} 0 R`).join(" ")}] /Count ${pages.length} >>`;
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";

  for (let index = 0; index < pages.length; index++) {
    const contentObjectNumber = 4 + index * 2;
    const pageObjectNumber = 5 + index * 2;
    const streamLines = ["BT", "/F1 11 Tf", "50 742 Td", "14 TL"];
    pages[index].forEach((line, lineIndex) => {
      streamLines.push(`(${pdfEscape(line)}) Tj`);
      if (lineIndex < pages[index].length - 1) streamLines.push("T*");
    });
    streamLines.push("ET");
    const stream = streamLines.join("\n");
    objects[contentObjectNumber] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
    objects[pageObjectNumber] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentObjectNumber} 0 R >>`;
  }

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let number = 1; number < objects.length; number++) {
    offsets[number] = pdf.length;
    pdf += `${number} 0 obj\n${objects[number]}\nendobj\n`;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length}\n`;
  pdf += "0000000000 65535 f \n";
  for (let number = 1; number < objects.length; number++) {
    pdf += `${String(offsets[number]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

document.querySelector("#download-note-docx").addEventListener("click", () => {
  saveNote();
  try {
    const docx = createDocx(notesArea.value);
    downloadBlob(getNoteFilename("docx"), new Blob([docx], {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    }));
    setLocalizedText(document.querySelector("#save-status"), "Catatan berhasil diunduh sebagai Word.");
  } catch (error) {
    console.error("Unable to create Word note download:", error);
    setLocalizedText(document.querySelector("#save-status"), "Unduhan gagal: {error}", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

document.querySelector("#download-note-pdf").addEventListener("click", () => {
  saveNote();
  try {
    const pdf = createPdf(notesArea.value);
    downloadBlob(getNoteFilename("pdf"), new Blob([pdf], { type: "application/pdf" }));
    setLocalizedText(document.querySelector("#save-status"), "Catatan berhasil diunduh sebagai PDF.");
  } catch (error) {
    console.error("Unable to create PDF note download:", error);
    setLocalizedText(document.querySelector("#save-status"), "Unduhan gagal: {error}", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

function updateClock() {
  document.querySelector("#tray-date").textContent = new Intl.DateTimeFormat(activeLocale, { weekday: "long", day: "2-digit", month: "short", year: "numeric" }).format(new Date());
  document.querySelector("#tray-time").textContent = new Intl.DateTimeFormat(activeLocale, { hour: "2-digit", minute: "2-digit" }).format(new Date());
}
updateClock();
setInterval(updateClock, 1_000);

const androidClock = document.querySelector("#android-clock");
const androidDate = document.querySelector("#android-date");
const androidHome = document.querySelector("#android-home");
const androidAppView = document.querySelector("#android-app-view");
const androidAppTitle = document.querySelector("#android-app-title");
const androidAppDescription = document.querySelector("#android-app-description");
const androidAppGlyph = document.querySelector("#android-large-glyph");
let lastAndroidApp = "";

function updateAndroidClock() {
  const now = new Date();
  androidClock.textContent = new Intl.DateTimeFormat(activeLocale, { hour: "2-digit", minute: "2-digit" }).format(now);
  androidDate.textContent = new Intl.DateTimeFormat(activeLocale, { weekday: "long", month: "long", day: "numeric" }).format(now);
}

function showAndroidHome() {
  androidAppView.hidden = true;
  androidHome.hidden = false;
}

document.querySelectorAll("[data-android-app]").forEach((button) => {
  button.addEventListener("click", () => {
    lastAndroidApp = button.dataset.androidApp;
    setLocalizedText(androidAppTitle, lastAndroidApp);
    setLocalizedText(androidAppDescription, "Ini hanya tampilan simulasi. Aplikasi Android sungguhan tidak dijalankan.");
    androidAppGlyph.className = `${button.querySelector(".android-app-glyph").className} android-large-glyph`;
    androidAppGlyph.textContent = button.querySelector(".android-app-glyph").textContent;
    androidHome.hidden = true;
    androidAppView.hidden = false;
  });
});

document.querySelector("#android-back").addEventListener("click", showAndroidHome);
document.querySelector("#android-home-button").addEventListener("click", showAndroidHome);
document.querySelector("#android-overview").addEventListener("click", () => {
  setLocalizedText(androidAppTitle, "Aplikasi terbaru");
  if (lastAndroidApp) {
    setLocalizedText(androidAppDescription, "Aplikasi terakhir: {name}", { name: translate(lastAndroidApp) });
  } else {
    setLocalizedText(androidAppDescription, "Belum ada aplikasi yang dibuka.");
  }
  androidAppGlyph.className = "android-app-glyph android-large-glyph";
  androidAppGlyph.textContent = "▢";
  androidHome.hidden = true;
  androidAppView.hidden = false;
});
updateAndroidClock();
setInterval(updateAndroidClock, 1_000);

const browserForm = document.querySelector("#browser-form");
const browserAddress = document.querySelector("#browser-address-input");
const browserMessage = document.querySelector("#browser-message");
const browserStartPage = document.querySelector("#browser-start-page");
const browserFrame = document.querySelector("#browser-frame");
const browserExternalLink = document.querySelector("#browser-external-link");
const browserBack = document.querySelector("#browser-back");
const browserForward = document.querySelector("#browser-forward");
const browserHistory = [];
let browserHistoryIndex = -1;

function updateBrowserHistoryControls() {
  browserBack.disabled = browserHistoryIndex <= 0;
  browserForward.disabled = browserHistoryIndex < 0 || browserHistoryIndex >= browserHistory.length - 1;
}

function showBrowserPage(address) {
  browserAddress.value = address;
  browserStartPage.hidden = true;
  browserFrame.hidden = false;
  browserMessage.hidden = false;
  browserExternalLink.href = address;
  browserExternalLink.hidden = false;
  setLocalizedText(browserMessage, "Memuat {hostname}. Jika halaman tidak muncul, situs mungkin melarang tampilan tertanam—gunakan “Buka di tab baru”.", {
    hostname: new URL(address).hostname,
  });
  browserFrame.src = address;
}

function navigateBrowser(rawAddress, recordHistory = true) {
  const value = rawAddress.trim();
  if (!value) {
    setLocalizedText(browserMessage, "Masukkan alamat situs atau kata pencarian terlebih dahulu.");
    browserMessage.hidden = false;
    return;
  }
  const looksLikeDomain = /^[\w-]+(\.[\w-]+)+([/:?#].*)?$/.test(value);
  const address = /^[a-z][a-z\d+.-]*:/i.test(value)
    ? value
    : looksLikeDomain
      ? `https://${value}`
      : `https://www.google.com/search?q=${encodeURIComponent(value)}`;
  let destination;
  try {
    destination = new URL(address);
  } catch {
    setLocalizedText(browserMessage, "Alamat tidak valid. Gunakan alamat web atau kata pencarian.");
    browserMessage.hidden = false;
    return;
  }
  if (!["http:", "https:"].includes(destination.protocol)) {
    setLocalizedText(browserMessage, "Demi keamanan, hanya alamat web HTTP dan HTTPS yang dapat dibuka.");
    browserMessage.hidden = false;
    return;
  }
  if (recordHistory) {
    browserHistory.splice(browserHistoryIndex + 1);
    browserHistory.push(destination.href);
    browserHistoryIndex = browserHistory.length - 1;
  }
  showBrowserPage(destination.href);
  updateBrowserHistoryControls();
}

browserForm.addEventListener("submit", (event) => {
  event.preventDefault();
  navigateBrowser(browserAddress.value);
});
document.querySelectorAll(".browser-shortcuts [data-url]").forEach((button) => {
  button.addEventListener("click", () => {
    browserAddress.value = button.dataset.url;
    navigateBrowser(button.dataset.url);
  });
});

browserBack.addEventListener("click", () => {
  if (browserHistoryIndex <= 0) return;
  browserHistoryIndex -= 1;
  showBrowserPage(browserHistory[browserHistoryIndex]);
  updateBrowserHistoryControls();
});
browserForward.addEventListener("click", () => {
  if (browserHistoryIndex >= browserHistory.length - 1) return;
  browserHistoryIndex += 1;
  showBrowserPage(browserHistory[browserHistoryIndex]);
  updateBrowserHistoryControls();
});
document.querySelector("#browser-home").addEventListener("click", () => {
  browserHistory.length = 0;
  browserHistoryIndex = -1;
  browserFrame.src = "about:blank";
  browserFrame.hidden = true;
  browserMessage.hidden = true;
  browserExternalLink.hidden = true;
  browserStartPage.hidden = false;
  browserAddress.value = "https://www.google.com";
  updateBrowserHistoryControls();
});

browserFrame.addEventListener("load", () => {
  if (!browserFrame.hidden) {
    setLocalizedText(browserMessage, "Situs mungkin menolak tampilan di dalam aplikasi. Jika area kosong, pilih “Buka di tab baru”.");
  }
});
updateBrowserHistoryControls();

const localFilesInput = document.querySelector("#local-files-input");
const localFileList = document.querySelector("#local-file-list");
const fileEmptyState = document.querySelector("#file-empty-state");
const filePreviewName = document.querySelector("#file-preview-name");
const filePreview = document.querySelector("#file-preview");
const fileStatus = document.querySelector("#file-status");
let selectedLocalFiles = [];

document.querySelector("#choose-local-files").addEventListener("click", () => localFilesInput.click());

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function renderLocalFiles() {
  localFileList.replaceChildren();
  fileEmptyState.hidden = selectedLocalFiles.length > 0;
  selectedLocalFiles.forEach((file, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-current", index === 0 ? "true" : "false");
    const name = document.createElement("span");
    name.textContent = file.name;
    const size = document.createElement("span");
    size.textContent = formatFileSize(file.size);
    button.append(name, size);
    button.addEventListener("click", () => previewLocalFile(file, button));
    item.append(button);
    localFileList.append(item);
  });
  if (selectedLocalFiles.length) previewLocalFile(selectedLocalFiles[0], localFileList.querySelector("button"));
}

async function previewLocalFile(file, selectedButton) {
  localFileList.querySelectorAll("button").forEach((button) => button.setAttribute("aria-current", String(button === selectedButton)));
  filePreviewName.textContent = file.name;
  const isTextFile = file.type.startsWith("text/")
    || /\.(txt|md|csv|json|html|css|js|xml|log|yml|yaml)$/i.test(file.name);
  if (!isTextFile) {
    filePreview.textContent = translate("Pratinjau hanya untuk file teks.");
    return;
  }
  if (file.size > 1024 * 1024) {
    filePreview.textContent = translate("Pratinjau teks dibatasi hingga 1 MB.");
    return;
  }
  try {
    filePreview.textContent = await file.text();
  } catch (error) {
    filePreview.textContent = translate("Gagal membaca file: {error}", { error: error.message });
  }
}

localFilesInput.addEventListener("change", () => {
  selectedLocalFiles = [...(localFilesInput.files ?? [])];
  if (!selectedLocalFiles.length) return;
  renderLocalFiles();
  setLocalizedText(fileStatus, "{count} file dipilih.", { count: selectedLocalFiles.length });
});

const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");
const terminalOutput = document.querySelector("#terminal-output");
const terminalHistory = [];
let terminalHistoryIndex = 0;

function appendTerminalLine(text, className = "") {
  const line = document.createElement("p");
  if (className) line.className = className;
  line.textContent = text;
  terminalOutput.append(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

terminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const command = terminalInput.value.trim();
  if (!command) return;
  appendTerminalLine(`guest@q-desktop:~$ ${command}`, "terminal-command");
  terminalHistory.push(command);
  terminalHistoryIndex = terminalHistory.length;
  terminalInput.value = "";
  const [name, ...args] = command.split(/\s+/);
  switch (name.toLowerCase()) {
    case "clear":
      terminalOutput.replaceChildren();
      break;
    case "help":
      appendTerminalLine(translate("Daftar perintah demo: help, about, status, date, pwd, ls, clear, echo <teks>"));
      break;
    case "about":
      appendTerminalLine(translate("Quantum Desktop adalah simulasi edukasi yang berjalan di browser."));
      break;
    case "status":
      appendTerminalLine(translate("Terminal lokal aman. Perintah yang tersedia tidak menjalankan program perangkat."));
      break;
    case "date":
      appendTerminalLine(translate("Waktu perangkat: {time}", { time: new Intl.DateTimeFormat(activeLocale, { dateStyle: "full", timeStyle: "short" }).format(new Date()) }));
      break;
    case "pwd":
      appendTerminalLine("/q-desktop");
      break;
    case "ls":
      appendTerminalLine("apps/  notes/  README.txt  security-checklist.txt");
      break;
    case "echo":
      appendTerminalLine(args.join(" "));
      break;
    default:
      appendTerminalLine(translate("Perintah tidak dikenal: {command}. Ketik help untuk daftar perintah aman.", { command }));
  }
});

terminalInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" && terminalHistoryIndex > 0) {
    event.preventDefault();
    terminalHistoryIndex -= 1;
    terminalInput.value = terminalHistory[terminalHistoryIndex];
  } else if (event.key === "ArrowDown" && terminalHistoryIndex < terminalHistory.length - 1) {
    event.preventDefault();
    terminalHistoryIndex += 1;
    terminalInput.value = terminalHistory[terminalHistoryIndex];
  } else if (event.key === "ArrowDown" && terminalHistoryIndex === terminalHistory.length - 1) {
    event.preventDefault();
    terminalHistoryIndex = terminalHistory.length;
    terminalInput.value = "";
  }
});

const gameSymbols = ["●", "◆", "▲", "✦", "☾", "▣", "⬟", "✚"];
const gameBoard = document.querySelector("#game-board");
const gameMovesElement = document.querySelector("#game-moves");
const gamePairsElement = document.querySelector("#game-pairs");
const gameStatus = document.querySelector("#game-status");
let gameDeck = [];
let gameSelection = [];
let gameMoves = 0;
let gamePairs = 0;
let gameLocked = false;
let gameMismatchTimer;

function startPairsGame() {
  clearTimeout(gameMismatchTimer);
  gameDeck = [...gameSymbols, ...gameSymbols];
  for (let index = gameDeck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [gameDeck[index], gameDeck[swapIndex]] = [gameDeck[swapIndex], gameDeck[index]];
  }
  gameSelection = [];
  gameMoves = 0;
  gamePairs = 0;
  gameLocked = false;
  gameMovesElement.textContent = "0";
  gamePairsElement.textContent = "0/8";
  setLocalizedText(gameStatus, "Pilih dua kartu untuk mencocokkan simbol.");
  gameBoard.replaceChildren();
  gameDeck.forEach((symbol, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "game-card";
    card.textContent = "◈";
    card.setAttribute("aria-label", `Card ${index + 1}, hidden`);
    card.dataset.index = String(index);
    card.addEventListener("click", () => revealGameCard(card));
    gameBoard.append(card);
  });
}

function revealGameCard(card) {
  const index = Number(card.dataset.index);
  if (gameLocked || card.disabled || gameSelection.some((selected) => selected.index === index)) return;
  card.textContent = gameDeck[index];
  card.classList.add("revealed");
  card.setAttribute("aria-label", `Card ${index + 1}: ${gameDeck[index]}`);
  gameSelection.push({ card, index, symbol: gameDeck[index] });
  if (gameSelection.length < 2) return;

  gameMoves += 1;
  gameMovesElement.textContent = String(gameMoves);
  const [first, second] = gameSelection;
  if (first.symbol === second.symbol) {
    first.card.classList.add("matched");
    second.card.classList.add("matched");
    first.card.disabled = true;
    second.card.disabled = true;
    gamePairs += 1;
    gamePairsElement.textContent = `${gamePairs}/8`;
    gameSelection = [];
    if (gamePairs === gameSymbols.length) {
      setLocalizedText(gameStatus, "Selesai! Semua pasangan ditemukan dalam {moves} langkah.", { moves: gameMoves });
    } else {
      setLocalizedText(gameStatus, "Pasangan cocok!");
    }
    return;
  }

  gameLocked = true;
  setLocalizedText(gameStatus, "Belum cocok. Coba lagi.");
  gameMismatchTimer = setTimeout(() => {
    for (const selected of gameSelection) {
      selected.card.textContent = "◈";
      selected.card.classList.remove("revealed");
      selected.card.setAttribute("aria-label", `Card ${selected.index + 1}, hidden`);
    }
    gameSelection = [];
    gameLocked = false;
  }, 700);
}

const gameModeSelect = document.querySelector("#game-mode-select");
const gameTitle = document.querySelector("#game-title");
const gameDescription = document.querySelector("#game-description");
const gameWindowTitle = document.querySelector("#window-game .window-title");
const gameTitlebar = document.querySelector("#window-game .window-titlebar");
const gameScore = document.querySelector("#game-score");
const miniGamePanel = document.querySelector("#mini-game-panel");
let currentGameMode = "pairs";
let miniGameTimeout;

const gameModes = {
  pairs: { title: "Qubit Pairs", description: "Temukan semua pasangan simbol. Mainkan dengan mouse, sentuhan, atau keyboard." },
  reaction: { title: "Reaction Test", description: "Tunggu sinyal lalu klik secepat mungkin." },
  guess: { title: "Tebak Angka", description: "Tebak angka rahasia dari 1 sampai 100." },
  math: { title: "Math Sprint", description: "Jawab sepuluh soal hitung secepat mungkin." },
  rps: { title: "Batu Gunting Kertas", description: "Pilih batu, gunting, atau kertas untuk melawan komputer." },
  tictactoe: { title: "Tic-Tac-Toe", description: "Bergiliran pasang X dan O untuk mendapat tiga simbol sejajar." },
  memory: { title: "Memori Angka", description: "Ingat urutan angka yang makin panjang." },
  binary: { title: "Tantangan Biner", description: "Ubah angka desimal menjadi bilangan biner." },
  scramble: { title: "Acak Kata", description: "Susun kembali huruf untuk menemukan kata." },
  simon: { title: "Urutan Warna", description: "Ulangi urutan warna yang ditampilkan." },
  trivia: { title: "Kuis Quantum", description: "Jawab pertanyaan singkat seputar sains kuantum." },
  omenfire: { title: "Omenfire", description: "Tembak drone, bertahan, dan taklukkan 100 gelombang. Gerak: WASD/panah · Tembak: spasi." },
};

function setMiniGameStatus(message, replacements = {}) {
  setLocalizedText(gameStatus, message, replacements);
}

function makeMiniGameButton(label, handler, className = "secondary-button") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click", handler);
  return button;
}

function makeMiniGameQuestion(question) {
  const element = document.createElement("p");
  element.className = "mini-game-question";
  element.textContent = question;
  return element;
}

function createMiniGameInput(placeholder, onSubmit, { min, max, inputMode } = {}) {
  const form = document.createElement("form");
  form.className = "mini-game-form";
  const input = document.createElement("input");
  input.type = min !== undefined || max !== undefined ? "number" : "text";
  input.placeholder = placeholder;
  input.required = true;
  if (min !== undefined) input.min = String(min);
  if (max !== undefined) input.max = String(max);
  if (inputMode) input.inputMode = inputMode;
  const submit = document.createElement("button");
  submit.type = "submit";
  submit.className = "primary-button";
  submit.textContent = "Periksa";
  form.append(input, submit);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.reportValidity()) onSubmit(input.value.trim(), input);
  });
  return form;
}

function renderReactionGame() {
  miniGamePanel.replaceChildren();
  let state = "ready";
  let startedAt = 0;
  const button = makeMiniGameButton("Mulai", () => {
    if (state === "ready") {
      state = "waiting";
      button.textContent = "Tunggu sinyal…";
      setMiniGameStatus("Siap… tunggu sampai tombol berubah.");
      miniGameTimeout = setTimeout(() => {
        state = "go";
        startedAt = performance.now();
        button.textContent = "KLIK SEKARANG!";
        button.classList.add("reaction-ready");
      }, 1500 + Math.random() * 2500);
    } else if (state === "waiting") {
      clearTimeout(miniGameTimeout);
      state = "ready";
      button.textContent = "Mulai";
      setMiniGameStatus("Terlalu cepat! Tekan mulai dan tunggu sinyal.");
    } else {
      const reactionTime = Math.round(performance.now() - startedAt);
      state = "ready";
      button.textContent = "Mulai lagi";
      button.classList.remove("reaction-ready");
      setMiniGameStatus("Waktu reaksimu: {time} ms.", { time: reactionTime });
    }
  }, "primary-button reaction-button");
  miniGamePanel.append(button);
  setMiniGameStatus("Tekan mulai, lalu jangan klik sebelum sinyal muncul.");
}

function renderGuessNumberGame() {
  miniGamePanel.replaceChildren();
  const target = 1 + Math.floor(Math.random() * 100);
  let attempts = 0;
  const form = createMiniGameInput("1–100", (rawValue, input) => {
    const guess = Number(rawValue);
    attempts += 1;
    if (guess === target) {
      setMiniGameStatus("Benar! Angka ditemukan dalam {attempts} tebakan.", { attempts });
      input.disabled = true;
      form.querySelector("button").disabled = true;
    } else {
      setMiniGameStatus(guess < target ? "Terlalu rendah. Coba lagi." : "Terlalu tinggi. Coba lagi.");
      input.value = "";
      input.focus();
    }
  }, { min: 1, max: 100 });
  miniGamePanel.append(form);
  setMiniGameStatus("Masukkan tebakan dari 1 sampai 100.");
}

function renderMathGame() {
  miniGamePanel.replaceChildren();
  let round = 0;
  let score = 0;
  const showQuestion = () => {
    if (round === 10) {
      miniGamePanel.replaceChildren(makeMiniGameQuestion(`Selesai! Skor akhir: ${score}/10.`));
      setMiniGameStatus("Tekan main lagi untuk mengulang Math Sprint.");
      return;
    }
    round += 1;
    const left = 2 + Math.floor(Math.random() * 19);
    const right = 1 + Math.floor(Math.random() * 20);
    const answer = left + right;
    const candidates = [...new Set([answer, answer + 1 + Math.floor(Math.random() * 6), answer - 1 - Math.floor(Math.random() * 5), Math.max(0, answer - 2 - Math.floor(Math.random() * 5))])];
    while (candidates.length < 4) candidates.push(answer + candidates.length + 2);
    candidates.sort(() => Math.random() - 0.5);
    miniGamePanel.replaceChildren(makeMiniGameQuestion(`${left} + ${right} = ?  (${round}/10)`));
    setMiniGameStatus("Pilih jawaban yang benar.");
    const choices = document.createElement("div");
    choices.className = "mini-game-choices";
    candidates.forEach((candidate) => choices.append(makeMiniGameButton(String(candidate), () => {
      if (candidate === answer) {
        score += 1;
        setMiniGameStatus(`Benar! Skor ${score}.`);
      } else {
        setMiniGameStatus(`Belum tepat. Jawabannya ${answer}.`);
      }
      choices.querySelectorAll("button").forEach((button) => { button.disabled = true; });
      miniGameTimeout = setTimeout(showQuestion, 650);
    })));
    miniGamePanel.append(choices);
  };
  showQuestion();
}

function renderRockPaperScissorsGame() {
  miniGamePanel.replaceChildren();
  let wins = 0;
  let losses = 0;
  const options = ["Batu", "Gunting", "Kertas"];
  options.forEach((choice) => miniGamePanel.append(makeMiniGameButton(choice, () => {
    const computer = options[Math.floor(Math.random() * options.length)];
    const outcome = choice === computer ? "Seri" : (
      (choice === "Batu" && computer === "Gunting")
      || (choice === "Gunting" && computer === "Kertas")
      || (choice === "Kertas" && computer === "Batu") ? "Menang" : "Kalah"
    );
    if (outcome === "Menang") wins += 1;
    if (outcome === "Kalah") losses += 1;
    setMiniGameStatus(`Kamu ${choice}, komputer ${computer}: ${outcome}. Skor ${wins} menang, ${losses} kalah.`);
  })));
  setMiniGameStatus("Pilih salah satu untuk bermain melawan komputer.");
}

function renderTicTacToeGame() {
  miniGamePanel.replaceChildren();
  const cells = Array(9).fill("");
  const grid = document.createElement("div");
  grid.className = "tic-tac-toe-board";
  let finished = false;
  const winningLines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const winner = () => winningLines.find((line) => cells[line[0]] && line.every((index) => cells[index] === cells[line[0]]));
  const draw = () => cells.every(Boolean);
  const finish = (message) => {
    finished = true;
    setMiniGameStatus(message);
    grid.querySelectorAll("button").forEach((cell) => { cell.disabled = true; });
  };
  cells.forEach((_, index) => {
    const cell = makeMiniGameButton("", () => {
      if (finished || cells[index]) return;
      cells[index] = "X";
      cell.textContent = "X";
      if (winner()) return finish("Kamu menang! Tekan main lagi untuk ronde baru.");
      if (draw()) return finish("Seri! Tekan main lagi untuk ronde baru.");
      const available = cells.map((value, cellIndex) => value ? -1 : cellIndex).filter((cellIndex) => cellIndex >= 0);
      const computerIndex = available[Math.floor(Math.random() * available.length)];
      cells[computerIndex] = "O";
      grid.children[computerIndex].textContent = "O";
      if (winner()) return finish("Komputer menang. Tekan main lagi untuk mencoba lagi.");
      if (draw()) return finish("Seri! Tekan main lagi untuk ronde baru.");
      setMiniGameStatus("Giliranmu: pilih kotak kosong.");
    }, "tic-tac-toe-cell");
    cell.setAttribute("aria-label", `Kotak ${index + 1}`);
    grid.append(cell);
  });
  miniGamePanel.append(grid);
  setMiniGameStatus("Kamu X, komputer O. Pilih kotak untuk memulai.");
}

function renderNumberMemoryGame() {
  miniGamePanel.replaceChildren();
  let length = 3;
  let sequence = "";
  const display = makeMiniGameQuestion("");
  const form = createMiniGameInput("Ketik urutan angka", (value, input) => {
    if (value === sequence) {
      length += 1;
      setMiniGameStatus(`Benar! Siap untuk urutan sepanjang ${length}.`);
      input.value = "";
      miniGameTimeout = setTimeout(showSequence, 700);
    } else {
      setMiniGameStatus(`Selesai di level ${length - 1}. Urutannya ${sequence}. Tekan main lagi.`);
      input.disabled = true;
      form.querySelector("button").disabled = true;
    }
  }, { inputMode: "numeric" });
  function showSequence() {
    sequence = Array.from({ length }, () => Math.floor(Math.random() * 10)).join("");
    display.textContent = sequence;
    form.hidden = true;
    setMiniGameStatus("Hafalkan urutan ini…");
    miniGameTimeout = setTimeout(() => {
      display.textContent = "••••••";
      form.hidden = false;
      form.querySelector("input").focus();
      setMiniGameStatus("Masukkan angka yang tadi ditampilkan.");
    }, 1200 + length * 180);
  }
  miniGamePanel.append(display, form);
  showSequence();
}

function renderBinaryGame() {
  miniGamePanel.replaceChildren();
  let questionNumber = 0;
  let score = 0;
  const showQuestion = () => {
    if (questionNumber === 10) {
      miniGamePanel.replaceChildren(makeMiniGameQuestion(`Selesai! Skor akhir: ${score}/10.`));
      setMiniGameStatus("Tekan main lagi untuk ronde baru.");
      return;
    }
    questionNumber += 1;
    const decimal = Math.floor(Math.random() * 32);
    const answer = decimal.toString(2);
    const candidates = new Set([answer]);
    while (candidates.size < 4) candidates.add(Math.floor(Math.random() * 32).toString(2));
    const options = [...candidates].sort(() => Math.random() - 0.5);
    miniGamePanel.replaceChildren(makeMiniGameQuestion(`Ubah desimal ${decimal} ke biner (${questionNumber}/10).`));
    setMiniGameStatus("Pilih representasi biner yang benar.");
    const choices = document.createElement("div");
    choices.className = "mini-game-choices";
    options.forEach((option) => choices.append(makeMiniGameButton(option, () => {
      if (option === answer) {
        score += 1;
        setMiniGameStatus(`Benar! Skor ${score}.`);
      } else {
        setMiniGameStatus(`Belum tepat. Jawabannya ${answer}.`);
      }
      choices.querySelectorAll("button").forEach((button) => { button.disabled = true; });
      miniGameTimeout = setTimeout(showQuestion, 650);
    })));
    miniGamePanel.append(choices);
  };
  showQuestion();
}

function renderWordScrambleGame() {
  miniGamePanel.replaceChildren();
  const words = ["QUANTUM", "QUBIT", "PHOTON", "ENTANGLE", "SUPERPOSITION", "ORBIT"];
  let currentWord = "";
  const question = makeMiniGameQuestion("");
  const form = createMiniGameInput("Ketik kata yang benar", (value, input) => {
    if (value.toUpperCase() === currentWord) {
      setMiniGameStatus("Tepat! Kata berikutnya siap.");
      input.value = "";
      miniGameTimeout = setTimeout(nextWord, 650);
    } else {
      setMiniGameStatus("Belum tepat. Coba lagi.");
      input.select();
    }
  });
  function nextWord() {
    currentWord = words[Math.floor(Math.random() * words.length)];
    let shuffled = [...currentWord].sort(() => Math.random() - 0.5).join("");
    if (shuffled === currentWord) shuffled = `${currentWord.slice(1)}${currentWord[0]}`;
    question.textContent = `Susun huruf: ${shuffled}`;
    setMiniGameStatus("Ketik kata yang benar lalu tekan Periksa.");
    form.querySelector("input").focus();
  }
  miniGamePanel.append(question, form);
  nextWord();
}

function renderSimonGame() {
  miniGamePanel.replaceChildren();
  const colors = ["Merah", "Biru", "Hijau", "Kuning"];
  let sequence = [];
  let progress = 0;
  let acceptingInput = false;
  const display = makeMiniGameQuestion("");
  const buttons = document.createElement("div");
  buttons.className = "simon-buttons";
  const showSequence = () => {
    acceptingInput = false;
    progress = 0;
    display.textContent = sequence.join(" · ");
    setMiniGameStatus("Hafalkan urutan warna…");
    miniGameTimeout = setTimeout(() => {
      display.textContent = "Ulangi urutan";
      acceptingInput = true;
      setMiniGameStatus("Pilih warna dengan urutan yang sama.");
    }, 1200 + sequence.length * 250);
  };
  colors.forEach((color, index) => {
    const button = makeMiniGameButton(color, () => {
      if (!acceptingInput) return;
      if (sequence[progress] !== color) {
        acceptingInput = false;
        setMiniGameStatus(`Salah. Kamu mencapai level ${sequence.length - 1}. Tekan main lagi.`);
        buttons.querySelectorAll("button").forEach((item) => { item.disabled = true; });
        return;
      }
      progress += 1;
      if (progress === sequence.length) {
        sequence.push(colors[Math.floor(Math.random() * colors.length)]);
        setMiniGameStatus("Benar! Urutannya bertambah.");
        miniGameTimeout = setTimeout(showSequence, 650);
      }
    });
    button.classList.add(`simon-color-${index}`);
    buttons.append(button);
  });
  miniGamePanel.append(display, buttons);
  sequence = [colors[Math.floor(Math.random() * colors.length)], colors[Math.floor(Math.random() * colors.length)], colors[Math.floor(Math.random() * colors.length)]];
  showSequence();
}

function renderQuantumTriviaGame() {
  miniGamePanel.replaceChildren();
  const questions = [
    { question: "Apa gambaran sederhana superposisi?", options: ["Kombinasi beberapa keadaan", "Qubit selalu bernilai 0", "Qubit mati", "Gerbang klasik"], answer: 0 },
    { question: "Apa yang terjadi saat qubit diukur?", options: ["Diperoleh hasil pengukuran", "Otomatis menjadi dua qubit", "Tidak ada perubahan apa pun", "Komputer dimatikan"], answer: 0 },
    { question: "Gerbang Hadamard pada |0⟩ biasanya menghasilkan…", options: ["Superposisi", "Penghapusan qubit", "Bit memori", "Koneksi internet"], answer: 0 },
    { question: "Apakah aplikasi ini tersambung ke QPU fisik?", options: ["Tidak, ini simulasi browser", "Ya, selalu", "Hanya saat offline", "Hanya di XAMPP"], answer: 0 },
    { question: "Apa itu keterikatan kuantum secara ringkas?", options: ["Korelasi keadaan antarpartikel", "Jenis kabel komputer", "Nama mata uang", "Pengukuran RAM"], answer: 0 },
  ];
  let index = 0;
  let score = 0;
  const showQuestion = () => {
    if (index === questions.length) {
      miniGamePanel.replaceChildren(makeMiniGameQuestion(`Kuis selesai! Skor: ${score}/${questions.length}.`));
      setMiniGameStatus("Tekan main lagi untuk mencoba kuis kembali.");
      return;
    }
    const item = questions[index];
    miniGamePanel.replaceChildren(makeMiniGameQuestion(`${index + 1}/${questions.length}. ${item.question}`));
    const choices = document.createElement("div");
    choices.className = "mini-game-choices";
    const correctAnswer = item.options[item.answer];
    const shuffledOptions = [...item.options].sort(() => Math.random() - 0.5);
    setMiniGameStatus("Pilih jawaban yang benar.");
    shuffledOptions.forEach((option) => choices.append(makeMiniGameButton(option, () => {
      if (option === correctAnswer) {
        score += 1;
        setMiniGameStatus("Benar!");
      } else {
        setMiniGameStatus("Belum tepat. Simak penjelasan di Quantum Lab.");
      }
      index += 1;
      choices.querySelectorAll("button").forEach((button) => { button.disabled = true; });
      miniGameTimeout = setTimeout(showQuestion, 700);
    })));
    miniGamePanel.append(choices);
  };
  showQuestion();
}

let omenfireCleanup = () => {};

function renderOmenfireGame() {
  omenfireCleanup();
  miniGamePanel.replaceChildren();

  const shell = document.createElement("div");
  shell.className = "omenfire-shell";
  const canvas = document.createElement("canvas");
  canvas.className = "omenfire-canvas";
  canvas.width = 720;
  canvas.height = 390;
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Arena Omenfire: bergerak dengan WASD atau tombol panah, tembak dengan spasi");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is not available.");

  const controls = document.createElement("div");
  controls.className = "omenfire-controls";
  const status = document.createElement("p");
  status.className = "omenfire-help";
  status.textContent = "Tekan Mulai. Gerak: WASD/panah · Tembak: spasi";
  const startButton = makeMiniGameButton("Mulai Omenfire", () => {}, "primary-button omenfire-start");
  const pad = document.createElement("div");
  pad.className = "omenfire-pad";
  const directionButtons = [
    ["up", "↑", "Atas"],
    ["left", "←", "Kiri"],
    ["down", "↓", "Bawah"],
    ["right", "→", "Kanan"],
  ];
  const held = new Set();
  let frame = 0;
  let lastTime = 0;
  let state;
  let cleaned = false;

  const makeState = () => ({
    player: { x: canvas.width / 2, y: canvas.height / 2, hp: 3, invulnerable: 0 },
    enemies: [],
    bullets: [],
    wave: 1,
    score: 0,
    spawned: 0,
    spawnClock: 0,
    nextWaveClock: 0,
    running: false,
    over: false,
    won: false,
    fireClock: 0,
  });
  state = makeState();

  function draw() {
    const { width, height } = canvas;
    context.fillStyle = "#07131d";
    context.fillRect(0, 0, width, height);
    context.strokeStyle = "rgba(63, 125, 151, .15)";
    context.lineWidth = 1;
    for (let x = 0; x < width; x += 36) {
      context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke();
    }
    for (let y = 0; y < height; y += 36) {
      context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke();
    }
    context.fillStyle = "#9be8de";
    context.font = "bold 14px ui-monospace, monospace";
    context.fillText(`WAVE ${Math.min(state.wave, 100).toString().padStart(2, "0")} / 100`, 18, 26);
    context.fillStyle = "#ffd166";
    context.fillText(`SCORE ${state.score}`, 18, 48);
    context.fillStyle = "#ff7285";
    context.fillText(`HP ${"♥".repeat(Math.max(0, state.player.hp))}`, width - 98, 26);

    for (const bullet of state.bullets) {
      context.fillStyle = "#ffda79";
      context.fillRect(bullet.x - 3, bullet.y - 3, 6, 6);
    }
    for (const enemy of state.enemies) {
      context.fillStyle = "#ff526e";
      context.fillRect(enemy.x - 9, enemy.y - 9, 18, 18);
      context.fillStyle = "#ffb3bf";
      context.fillRect(enemy.x - 3, enemy.y - 3, 6, 6);
    }
    const player = state.player;
    if (player.invulnerable <= 0 || Math.floor(player.invulnerable * 12) % 2 === 0) {
      context.fillStyle = "#6df2d5";
      context.fillRect(player.x - 10, player.y - 10, 20, 20);
      context.fillStyle = "#e9fffa";
      context.fillRect(player.x - 3, player.y - 3, 6, 6);
    }
    if (!state.running) {
      context.fillStyle = "rgba(3, 10, 18, .65)";
      context.fillRect(0, 0, width, height);
      context.fillStyle = "#f4ffff";
      context.textAlign = "center";
      context.font = "bold 25px ui-monospace, monospace";
      context.fillText(state.won ? "SEKTOR AMAN" : state.over ? "GAME OVER" : "OMENFIRE", width / 2, height / 2 - 8);
      context.font = "13px ui-monospace, monospace";
      context.fillStyle = "#a8c3ce";
      context.fillText(state.won ? "100 gelombang berhasil ditaklukkan" : "Hancurkan drone dan bertahan hidup", width / 2, height / 2 + 20);
      context.textAlign = "start";
    }
  }

  function updateStatus() {
    if (state.won) status.textContent = `Kemenangan! Kamu menaklukkan 100 gelombang dengan skor ${state.score}.`;
    else if (state.over) status.textContent = `Game over di gelombang ${state.wave}. Skor: ${state.score}. Tekan mulai untuk mencoba lagi.`;
    else status.textContent = `Gelombang ${state.wave}/100 · Skor ${state.score} · Nyawa ${state.player.hp}`;
  }

  function spawnEnemy() {
    const edge = Math.floor(Math.random() * 4);
    const x = edge < 2 ? Math.random() * canvas.width : (edge === 2 ? -12 : canvas.width + 12);
    const y = edge >= 2 ? Math.random() * canvas.height : (edge === 0 ? -12 : canvas.height + 12);
    state.enemies.push({ x, y, speed: 36 + Math.min(state.wave * 1.2, 90) });
    state.spawned += 1;
  }

  function startGame() {
    state = makeState();
    state.running = true;
    held.clear();
    lastTime = performance.now();
    startButton.textContent = "Mulai ulang";
    canvas.focus();
    updateStatus();
    draw();
    frame = requestAnimationFrame(tick);
  }

  function handleKeyDown(event) {
    const key = event.key.toLowerCase();
    const supported = ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", " "];
    if (!supported.includes(key) || !state.running) return;
    event.preventDefault();
    held.add(key);
  }

  function handleKeyUp(event) {
    held.delete(event.key.toLowerCase());
  }

  for (const [direction, label, accessibleName] of directionButtons) {
    const button = makeMiniGameButton(label, () => {}, "omenfire-direction");
    button.setAttribute("aria-label", accessibleName);
    button.dataset.direction = direction;
    const key = { up: "arrowup", down: "arrowdown", left: "arrowleft", right: "arrowright" }[direction];
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      held.add(key);
      button.setPointerCapture(event.pointerId);
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      button.addEventListener(type, () => held.delete(key));
    }
    pad.append(button);
  }
  const fireButton = makeMiniGameButton("TEMBAK", () => {}, "omenfire-fire");
  fireButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    held.add(" ");
    fireButton.setPointerCapture(event.pointerId);
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    fireButton.addEventListener(type, () => held.delete(" "));
  }
  controls.append(pad, fireButton);
  shell.append(canvas, controls, status, startButton);
  miniGamePanel.append(shell);

  function tick(now) {
    frame = 0;
    if (cleaned || !state.running) return;
    const delta = Math.min((now - lastTime) / 1000, 0.04);
    lastTime = now;
    const player = state.player;
    const up = held.has("arrowup") || held.has("w");
    const down = held.has("arrowdown") || held.has("s");
    const left = held.has("arrowleft") || held.has("a");
    const right = held.has("arrowright") || held.has("d");
    const movement = Math.hypot(Number(right) - Number(left), Number(down) - Number(up)) || 1;
    player.x = Math.max(12, Math.min(canvas.width - 12, player.x + ((Number(right) - Number(left)) / movement) * 190 * delta));
    player.y = Math.max(56, Math.min(canvas.height - 12, player.y + ((Number(down) - Number(up)) / movement) * 190 * delta));
    player.invulnerable = Math.max(0, player.invulnerable - delta);
    state.fireClock -= delta;
    state.spawnClock -= delta;
    state.nextWaveClock = Math.max(0, state.nextWaveClock - delta);

    const enemiesPerWave = Math.min(4 + Math.floor((state.wave - 1) / 8), 10);
    if (state.spawned < enemiesPerWave && state.spawnClock <= 0) {
      spawnEnemy();
      state.spawnClock = 0.6;
    }
    if (held.has(" ") && state.fireClock <= 0 && state.enemies.length > 0) {
      const target = state.enemies.reduce((nearest, enemy) => {
        const distance = Math.hypot(enemy.x - player.x, enemy.y - player.y);
        return !nearest || distance < nearest.distance ? { enemy, distance } : nearest;
      }, null).enemy;
      const angle = Math.atan2(target.y - player.y, target.x - player.x);
      state.bullets.push({ x: player.x, y: player.y, vx: Math.cos(angle) * 380, vy: Math.sin(angle) * 380 });
      state.fireClock = 0.22;
    }

    for (const enemy of state.enemies) {
      const angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
      enemy.x += Math.cos(angle) * enemy.speed * delta;
      enemy.y += Math.sin(angle) * enemy.speed * delta;
      if (player.invulnerable <= 0 && Math.hypot(enemy.x - player.x, enemy.y - player.y) < 18) {
        player.hp -= 1;
        player.invulnerable = 1.1;
        enemy.x = -100;
        if (player.hp <= 0) {
          state.running = false;
          state.over = true;
          startButton.textContent = "Coba lagi";
        }
      }
    }
    state.enemies = state.enemies.filter((enemy) => enemy.x > -40);
    for (const bullet of state.bullets) {
      bullet.x += bullet.vx * delta;
      bullet.y += bullet.vy * delta;
      const targetIndex = state.enemies.findIndex((enemy) => Math.hypot(enemy.x - bullet.x, enemy.y - bullet.y) < 13);
      if (targetIndex >= 0) {
        state.enemies.splice(targetIndex, 1);
        bullet.x = -100;
        state.score += 10;
      }
    }
    state.bullets = state.bullets.filter((bullet) => bullet.x >= 0 && bullet.x <= canvas.width && bullet.y >= 0 && bullet.y <= canvas.height);

    if (state.spawned === enemiesPerWave && state.enemies.length === 0 && state.nextWaveClock === 0 && state.running) {
      if (state.wave === 100) {
        state.running = false;
        state.won = true;
        startButton.textContent = "Main lagi";
      } else {
        state.wave += 1;
        state.spawned = 0;
        state.spawnClock = 0.5;
        state.nextWaveClock = 0.7;
      }
    }
    updateStatus();
    draw();
    if (state.running) frame = requestAnimationFrame(tick);
  }

  function handleBlur() {
    held.clear();
  }
  startButton.addEventListener("click", startGame);
  document.addEventListener("keydown", handleKeyDown);
  document.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", handleBlur);
  draw();

  omenfireCleanup = () => {
    cleaned = true;
    cancelAnimationFrame(frame);
    document.removeEventListener("keydown", handleKeyDown);
    document.removeEventListener("keyup", handleKeyUp);
    window.removeEventListener("blur", handleBlur);
    held.clear();
    omenfireCleanup = () => {};
  };
}

function startMiniGame(mode) {
  switch (mode) {
    case "reaction": renderReactionGame(); break;
    case "guess": renderGuessNumberGame(); break;
    case "math": renderMathGame(); break;
    case "rps": renderRockPaperScissorsGame(); break;
    case "tictactoe": renderTicTacToeGame(); break;
    case "memory": renderNumberMemoryGame(); break;
    case "binary": renderBinaryGame(); break;
    case "scramble": renderWordScrambleGame(); break;
    case "simon": renderSimonGame(); break;
    case "trivia": renderQuantumTriviaGame(); break;
    case "omenfire": renderOmenfireGame(); break;
    default: throw new Error(`Unknown game mode: ${mode}`);
  }
}

function activateGame(mode) {
  if (!gameModes[mode]) return;
  omenfireCleanup();
  clearTimeout(gameMismatchTimer);
  clearTimeout(miniGameTimeout);
  currentGameMode = mode;
  gameModeSelect.value = mode;
  setLocalizedText(gameTitle, gameModes[mode].title);
  setLocalizedText(gameWindowTitle, gameModes[mode].title);
  setLocalizedText(gameDescription, gameModes[mode].description);
  gameTitlebar.setAttribute("aria-label", `${translate(gameModes[mode].title)}. Use arrow keys to move this window.`);
  const isPairsGame = mode === "pairs";
  gameBoard.hidden = !isPairsGame;
  gameScore.hidden = !isPairsGame;
  miniGamePanel.hidden = isPairsGame;
  if (isPairsGame) {
    startPairsGame();
  } else {
    miniGamePanel.replaceChildren();
    startMiniGame(mode);
  }
  if (mode === "omenfire") {
    history.replaceState(null, "", `${location.pathname}${location.search}#omenfire`);
  } else if (location.hash === "#omenfire") {
    history.replaceState(null, "", `${location.pathname}${location.search}`);
  }
}

gameModeSelect.addEventListener("change", () => activateGame(gameModeSelect.value));
document.querySelector("#restart-game").addEventListener("click", () => activateGame(currentGameMode));
const directOmenfireRoute = location.hash === "#omenfire";
activateGame(directOmenfireRoute ? "omenfire" : "pairs");
if (directOmenfireRoute) {
  openApp("game");
}

const encoder = new TextEncoder();
const signatureResult = document.querySelector("#signature-result");
let signingKeyPair = null;
let demoSignature = null;
let signedPayload = null;

function setResult(element, message, state = "", replacements = {}) {
  setLocalizedText(element, message, replacements);
  element.className = `verification-result ${state}`.trim();
}

const mockWalletId = document.querySelector("#mock-wallet-id");
const mockWalletBalance = document.querySelector("#mock-wallet-balance");
const qpuReceivedBalance = document.querySelector("#qpu-received-balance");
const simTransferAmount = document.querySelector("#sim-transfer-amount");
const simulateTransferButton = document.querySelector("#simulate-transfer");
const walletSimulationStatus = document.querySelector("#wallet-simulation-status");
const walletTransactionList = document.querySelector("#wallet-transaction-list");
let demoWalletCounter = 0;
let demoWalletBalance = 0;
let qpuDemoBalance = 0;

function formatDemoBalance(value) {
  return value.toFixed(2);
}

document.querySelector("#generate-sim-wallet").addEventListener("click", () => {
  demoWalletCounter += 1;
  const suffix = Math.random().toString(16).slice(2, 8).toUpperCase().padEnd(6, "0");
  mockWalletId.textContent = `QSIM-DEMO-${String(demoWalletCounter).padStart(4, "0")}-${suffix}`;
  demoWalletBalance = 500;
  mockWalletBalance.textContent = formatDemoBalance(demoWalletBalance);
  simulateTransferButton.disabled = false;
  setResult(walletSimulationStatus, "Wallet fiktif dibuat dengan saldo awal 500 QCOIN demo. Ini bukan kunci atau alamat blockchain.", "success");
});

simulateTransferButton.addEventListener("click", () => {
  const amount = Number(simTransferAmount.value);
  if (!Number.isFinite(amount) || amount <= 0) {
    setResult(walletSimulationStatus, "Masukkan jumlah demo yang valid dan lebih besar dari nol.", "warning");
    return;
  }
  const amountCents = Math.round(amount * 100);
  if (Math.abs(amount * 100 - amountCents) > 1e-7) {
    setResult(walletSimulationStatus, "Jumlah transfer demo maksimal memiliki dua angka desimal.", "warning");
    return;
  }
  const transferAmount = amountCents / 100;
  if (transferAmount > demoWalletBalance) {
    setResult(walletSimulationStatus, "Saldo QCOIN demo tidak mencukupi.", "warning");
    return;
  }

  demoWalletBalance = Math.round((demoWalletBalance - transferAmount) * 100) / 100;
  qpuDemoBalance = Math.round((qpuDemoBalance + transferAmount) * 100) / 100;
  mockWalletBalance.textContent = formatDemoBalance(demoWalletBalance);
  qpuReceivedBalance.textContent = formatDemoBalance(qpuDemoBalance);
  const transaction = document.createElement("li");
  setLocalizedText(transaction, "Transfer simulasi {amount} QCOIN demo ke QSIM-QPU-0001 · tidak dikirim ke jaringan.", {
    amount: formatDemoBalance(transferAmount),
  });
  walletTransactionList.prepend(transaction);
  setResult(walletSimulationStatus, "Transfer simulasi berhasil. Saldo berubah hanya di halaman ini; tidak ada transaksi atau dana nyata.", "success");
});

const readinessChecks = [...document.querySelectorAll(".readiness-check")];
const readinessScore = document.querySelector("#readiness-score");
const readinessProgress = document.querySelector("#readiness-progress");
const readinessCount = document.querySelector("#readiness-count");

function updateReadinessSummary() {
  const completed = readinessChecks.filter((checkbox) => checkbox.checked).length;
  const percentage = Math.round((completed / readinessChecks.length) * 100);
  readinessScore.textContent = `${percentage}%`;
  readinessProgress.value = completed;
  setLocalizedText(readinessCount, "{completed} dari {total} langkah ditandai", { completed, total: readinessChecks.length });
}

readinessChecks.forEach((checkbox) => checkbox.addEventListener("change", updateReadinessSummary));
updateReadinessSummary();

document.querySelector("#sign-message").addEventListener("click", async () => {
  const message = document.querySelector("#signed-message").value;
  if (!message.trim()) {
    setResult(signatureResult, "Isi pesan demo terlebih dahulu.", "warning");
    return;
  }
  try {
    signingKeyPair = await globalThis.crypto.subtle.generateKey(
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["sign", "verify"],
    );
    signedPayload = encoder.encode(message);
    demoSignature = await globalThis.crypto.subtle.sign(
      { name: "ECDSA", hash: "SHA-256" },
      signingKeyPair.privateKey,
      signedPayload,
    );
    const signatureHex = [...new Uint8Array(demoSignature)]
      .slice(0, 12)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
    setResult(signatureResult, "Ditandatangani dengan kunci demo sementara · {signature}… · ubah pesan untuk menguji deteksi.", "success", { signature: signatureHex });
  } catch (error) {
    setResult(signatureResult, "Web Crypto API tidak tersedia: {error}", "error", { error: error.message });
  }
});

async function verifyDemoSignature() {
  if (!signingKeyPair || !demoSignature || !signedPayload) {
    setResult(signatureResult, "Buat tanda tangan demo terlebih dahulu.", "warning");
    return;
  }
  const currentPayload = encoder.encode(document.querySelector("#signed-message").value);
  try {
    const valid = await globalThis.crypto.subtle.verify(
      { name: "ECDSA", hash: "SHA-256" },
      signingKeyPair.publicKey,
      demoSignature,
      currentPayload,
    );
    setResult(
      signatureResult,
      valid
        ? "Tanda tangan valid untuk pesan ini. Identitas kunci tetap hanya kunci demo lokal."
        : "TANDA TANGAN TIDAK VALID — isi pesan berbeda dari pesan yang ditandatangani.",
      valid ? "success" : "error",
    );
  } catch (error) {
    setResult(signatureResult, "Verifikasi gagal: {error}", "error", { error: error.message });
  }
}

document.querySelector("#tamper-message").addEventListener("click", async () => {
  const message = document.querySelector("#signed-message");
  message.value += "\n[PERUBAHAN DEMO]";
  await verifyDemoSignature();
});
document.querySelector("#signed-message").addEventListener("input", () => {
  if (demoSignature) verifyDemoSignature();
});

document.querySelector("#encrypt-message").addEventListener("click", async () => {
  const output = document.querySelector("#encryption-result");
  const message = document.querySelector("#plain-message").value;
  if (!message.trim()) {
    setResult(output, "Isi pesan demo terlebih dahulu.", "warning");
    return;
  }
  try {
    const key = await globalThis.crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
    const nonce = globalThis.crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await globalThis.crypto.subtle.encrypt(
      { name: "AES-GCM", iv: nonce },
      key,
      encoder.encode(message),
    );
    const plaintext = await globalThis.crypto.subtle.decrypt(
      { name: "AES-GCM", iv: nonce },
      key,
      ciphertext,
    );
    const cipherPreview = [...new Uint8Array(ciphertext)]
      .slice(0, 16)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
    setResult(
      output,
      "AES-GCM berhasil · ciphertext {preview}… · uji buka kembali: “{plaintext}”. Kunci sementara tidak disimpan.",
      "success",
      { preview: cipherPreview, plaintext: new TextDecoder().decode(plaintext) },
    );
  } catch (error) {
    setResult(output, "Enkripsi lokal gagal: {error}", "error", { error: error.message });
  }
});

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const todoEmpty = document.querySelector("#todo-empty");
const todoSummary = document.querySelector("#todo-summary");
const todoFilters = [...document.querySelectorAll("[data-todo-filter]")];
let todoItems = JSON.parse(localStorage.getItem("quantum-desktop-tasks") || "[]");
let activeTodoFilter = "all";

function renderTodoList() {
  const visibleItems = todoItems.filter((item) => (
    activeTodoFilter === "all"
    || (activeTodoFilter === "active" && !item.done)
    || (activeTodoFilter === "done" && item.done)
  ));
  todoList.replaceChildren();
  todoEmpty.hidden = visibleItems.length > 0;
  setLocalizedText(
    todoEmpty,
    todoItems.length ? "Tidak ada tugas pada filter ini." : "Belum ada tugas. Tambahkan tugas di atas.",
  );
  todoFilters.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.todoFilter === activeTodoFilter));
  });
  visibleItems.forEach((item) => {
    const row = document.createElement("li");
    row.className = item.done ? "todo-item completed" : "todo-item";
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.done;
    checkbox.setAttribute("aria-label", translate("Tandai tugas selesai"));
    const text = document.createElement("span");
    text.textContent = item.text;
    label.append(checkbox, text);
    checkbox.addEventListener("change", () => {
      item.done = checkbox.checked;
      saveTodoItems();
    });
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "todo-delete";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", `${translate("Hapus")}: ${item.text}`);
    removeButton.title = translate("Hapus");
    removeButton.addEventListener("click", () => {
      todoItems = todoItems.filter((task) => task.id !== item.id);
      saveTodoItems();
    });
    row.append(label, removeButton);
    todoList.append(row);
  });
  const completed = todoItems.filter((item) => item.done).length;
  setLocalizedText(todoSummary, "{completed} dari {total} tugas selesai", {
    completed,
    total: todoItems.length,
  });
}

function saveTodoItems() {
  localStorage.setItem("quantum-desktop-tasks", JSON.stringify(todoItems));
  renderTodoList();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  todoItems.unshift({
    id: globalThis.crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    text,
    done: false,
  });
  todoInput.value = "";
  saveTodoItems();
  todoInput.focus();
});
todoFilters.forEach((button) => {
  button.addEventListener("click", () => {
    activeTodoFilter = button.dataset.todoFilter;
    renderTodoList();
  });
});
renderTodoList();

const focusClock = document.querySelector("#focus-clock");
const focusToggle = document.querySelector("#focus-toggle");
const focusStatus = document.querySelector("#focus-status");
const focusCountLabel = document.querySelector("#focus-count-label");
const focusProgress = document.querySelector("#focus-progress");
const focusModeButtons = [...document.querySelectorAll("[data-focus-mode]")];
const focusDurations = { focus: 25 * 60, break: 5 * 60 };
let currentFocusMode = "focus";
let remainingFocusSeconds = focusDurations.focus;
let completedFocusSessions = Number(localStorage.getItem("quantum-desktop-focus-count") || 0);
let focusTimerId = null;
let focusDeadline = null;

function updateFocusView() {
  const minutes = Math.floor(remainingFocusSeconds / 60).toString().padStart(2, "0");
  const seconds = (remainingFocusSeconds % 60).toString().padStart(2, "0");
  focusClock.textContent = `${minutes}:${seconds}`;
  focusClock.setAttribute("aria-label", `${minutes} ${translate("menit")} ${seconds} ${translate("detik")}`);
  const progress = 1 - remainingFocusSeconds / focusDurations[currentFocusMode];
  focusProgress.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
  focusToggle.textContent = translate(focusTimerId === null ? (remainingFocusSeconds === focusDurations[currentFocusMode] ? "Mulai" : "Lanjutkan") : "Jeda");
  focusModeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.focusMode === currentFocusMode));
  });
  setLocalizedText(focusCountLabel, "Sesi fokus selesai: {count}", { count: completedFocusSessions });
}

function finishFocusTimer() {
  clearInterval(focusTimerId);
  focusTimerId = null;
  focusDeadline = null;
  if (currentFocusMode === "focus") {
    completedFocusSessions += 1;
    localStorage.setItem("quantum-desktop-focus-count", String(completedFocusSessions));
    setLocalizedText(focusStatus, "Sesi fokus selesai—waktunya istirahat.");
  } else {
    setLocalizedText(focusStatus, "Istirahat selesai—siap fokus kembali?");
  }
  remainingFocusSeconds = 0;
  updateFocusView();
}

focusToggle.addEventListener("click", () => {
  if (focusTimerId !== null) {
    remainingFocusSeconds = Math.max(0, Math.ceil((focusDeadline - Date.now()) / 1000));
    clearInterval(focusTimerId);
    focusTimerId = null;
    focusDeadline = null;
    setLocalizedText(focusStatus, "Timer dijeda.");
    updateFocusView();
    return;
  }
  if (remainingFocusSeconds <= 0) remainingFocusSeconds = focusDurations[currentFocusMode];
  focusDeadline = Date.now() + remainingFocusSeconds * 1000;
  setLocalizedText(focusStatus, "Timer berjalan. Kerjakan satu hal pada satu waktu.");
  focusTimerId = setInterval(() => {
    remainingFocusSeconds = Math.max(0, Math.ceil((focusDeadline - Date.now()) / 1000));
    if (remainingFocusSeconds <= 0) finishFocusTimer();
    else updateFocusView();
  }, 1000);
  updateFocusView();
});

focusModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    clearInterval(focusTimerId);
    focusTimerId = null;
    focusDeadline = null;
    currentFocusMode = button.dataset.focusMode;
    remainingFocusSeconds = focusDurations[currentFocusMode];
    setLocalizedText(focusStatus, "Siap memulai sesi fokus.");
    updateFocusView();
  });
});

document.querySelector("#focus-reset").addEventListener("click", () => {
  clearInterval(focusTimerId);
  focusTimerId = null;
  focusDeadline = null;
  remainingFocusSeconds = focusDurations[currentFocusMode];
  setLocalizedText(focusStatus, "Timer direset.");
  updateFocusView();
});
updateFocusView();

const unitCategories = {
  length: {
    units: [
      { id: "m", factor: 1 },
      { id: "km", factor: 1000 },
      { id: "cm", factor: 0.01 },
      { id: "mm", factor: 0.001 },
      { id: "mi", factor: 1609.344 },
      { id: "ft", factor: 0.3048 },
    ],
  },
  mass: {
    units: [
      { id: "kg", factor: 1 },
      { id: "g", factor: 0.001 },
      { id: "mg", factor: 0.000001 },
      { id: "lb", factor: 0.45359237 },
      { id: "oz", factor: 0.028349523125 },
    ],
  },
  temperature: {
    units: [{ id: "°C" }, { id: "°F" }, { id: "K" }],
  },
  data: {
    units: [
      { id: "B", factor: 1 },
      { id: "KB", factor: 1000 },
      { id: "MB", factor: 1000 ** 2 },
      { id: "GB", factor: 1000 ** 3 },
      { id: "TB", factor: 1000 ** 4 },
    ],
  },
};
const unitCategory = document.querySelector("#unit-category");
const unitFrom = document.querySelector("#unit-from");
const unitTo = document.querySelector("#unit-to");
const unitAmount = document.querySelector("#unit-amount");
const unitResult = document.querySelector("#unit-result");

function setUnitOptions() {
  const units = unitCategories[unitCategory.value].units;
  unitFrom.replaceChildren();
  unitTo.replaceChildren();
  units.forEach((unit, index) => {
    const fromOption = document.createElement("option");
    fromOption.value = unit.id;
    fromOption.textContent = unit.id;
    unitFrom.append(fromOption);
    const toOption = fromOption.cloneNode(true);
    unitTo.append(toOption);
    if (index === 0) fromOption.selected = true;
    if (index === 1) toOption.selected = true;
  });
  updateUnitConversion();
}

function temperatureToCelsius(value, unit) {
  if (unit === "°F") return (value - 32) * 5 / 9;
  if (unit === "K") return value - 273.15;
  return value;
}

function celsiusToTemperature(value, unit) {
  if (unit === "°F") return value * 9 / 5 + 32;
  if (unit === "K") return value + 273.15;
  return value;
}

function updateUnitConversion() {
  const amount = Number(unitAmount.value);
  const category = unitCategories[unitCategory.value];
  const from = category.units.find((unit) => unit.id === unitFrom.value);
  const to = category.units.find((unit) => unit.id === unitTo.value);
  if (!Number.isFinite(amount) || !from || !to) {
    unitResult.textContent = "—";
    return;
  }
  let converted;
  if (unitCategory.value === "temperature") {
    converted = celsiusToTemperature(temperatureToCelsius(amount, from.id), to.id);
  } else {
    converted = amount * from.factor / to.factor;
  }
  unitResult.textContent = new Intl.NumberFormat(activeLocale, { maximumFractionDigits: 6 }).format(converted);
}

unitCategory.addEventListener("change", setUnitOptions);
unitFrom.addEventListener("change", updateUnitConversion);
unitTo.addEventListener("change", updateUnitConversion);
unitAmount.addEventListener("input", updateUnitConversion);
document.querySelector("#unit-swap").addEventListener("click", () => {
  const previousFrom = unitFrom.value;
  unitFrom.value = unitTo.value;
  unitTo.value = previousFrom;
  updateUnitConversion();
});
setUnitOptions();

languageSelect.addEventListener("change", () => {
  renderTodoList();
  updateFocusView();
  updateUnitConversion();
});
