const localeRows = [
  ["Quantum Desktop", "Quantum Desktop", "量子桌面", "양자 데스크톱", "量子デスクトップ"],
  ["POST-QUANTUM SECURITY READINESS", "POST-QUANTUM SECURITY READINESS", "后量子安全准备", "양자내성 보안 준비", "ポスト量子セキュリティへの備え"],
  ["Prepare for", "Prepare for", "提前准备", "미리 준비하세요", "備えよう"],
  ["what's next.", "what's next.", "未来。", "다가올 미래.", "次の時代へ。"],
  ["Pelajari langkah defensif untuk membantu menyiapkan crypto, layanan keuangan, dan data menghadapi era pascakuantum.", "Learn defensive steps to help prepare crypto, financial services, and data for the post-quantum era.", "学习防御措施，帮助加密资产、金融服务和数据为后量子时代做好准备。", "암호화폐, 금융 서비스 및 데이터가 양자내성 시대를 준비하도록 돕는 방어 조치를 알아보세요.", "暗号資産、金融サービス、データをポスト量子時代に備えるための防御策を学びます。"],
  ["Buka Security Center", "Open Security Center", "打开安全中心", "보안 센터 열기", "セキュリティセンターを開く"],
  ["Quantum Lab", "Quantum Lab", "量子实验室", "양자 실험실", "量子ラボ"],
  ["Kalkulator Crypto", "Crypto Calculator", "加密货币计算器", "암호화폐 계산기", "暗号資産計算機"],
  ["Quantum Security Center", "Quantum Security Center", "量子安全中心", "양자 보안 센터", "量子セキュリティセンター"],
  ["Quantum Browser", "Quantum Browser", "量子浏览器", "양자 브라우저", "量子ブラウザー"],
  ["Catatan", "Notes", "笔记", "메모", "ノート"],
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
  ["Google", "Google", "Google", "Google", "Google"],
  ["Wikipedia", "Wikipedia", "维基百科", "위키백과", "ウィキペディア"],
  ["GitHub", "GitHub", "GitHub", "GitHub", "GitHub"],
  ["Beberapa situs melarang tampilan tertanam; gunakan “Buka di tab baru” jika halaman tidak muncul.", "Some sites block embedding; use “Open in new tab” if the page does not appear.", "部分网站禁止嵌入；如果页面未显示，请使用“在新标签页中打开”。", "일부 사이트는 삽입을 차단합니다. 페이지가 표시되지 않으면 '새 탭에서 열기'를 사용하세요.", "埋め込みを禁止しているサイトもあります。表示されない場合は「新しいタブで開く」を使用してください。"],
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
  ["PC", "PC", "电脑", "PC", "PC"],
  ["Mobile", "Mobile", "手机", "모바일", "モバイル"],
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
  ["Halaman dimuat. Jika area ini kosong, situs menolak tampilan tertanam; coba buka di tab baru.", "Page loaded. If this area is blank, the site blocks embedding; try opening it in a new tab.", "页面已加载。如果此区域为空白，网站可能拒绝嵌入，请尝试在新标签页中打开。", "페이지가 로드되었습니다. 이 영역이 비어 있으면 사이트가 삽입을 차단한 것입니다. 새 탭에서 열어 보세요.", "ページを読み込みました。この領域が空白の場合、サイトが埋め込みを拒否しています。新しいタブで開いてください。"],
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
    button.textContent = translate(mode === "mobile" ? "Mobile" : mode === "pc" ? "PC" : "Auto");
    button.setAttribute("aria-label", translate(mode === "mobile" ? "Mobile" : mode === "pc" ? "PC" : "Auto"));
  });
  updateClock();
}

function updateLayoutMode() {
  if (!["auto", "pc", "mobile"].includes(preferredLayout)) preferredLayout = "auto";
  const activeLayout = preferredLayout === "auto"
    ? (window.matchMedia("(max-width: 760px)").matches ? "mobile" : "pc")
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

const appDetails = {
  quantum: { title: "Quantum Lab", icon: "✦", iconClass: "quantum-icon" },
  crypto: { title: "Kalkulator Crypto", icon: "₿", iconClass: "crypto-icon" },
  security: { title: "Quantum Security Center", icon: "⌑", iconClass: "security-icon" },
  browser: { title: "Quantum Browser", icon: "◎", iconClass: "browser-icon" },
  notes: { title: "Catatan", icon: "▤", iconClass: "notes-icon" },
  specs: { title: "Spesifikasi QPU", icon: "▧", iconClass: "specs-icon" },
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
      }
    });
    taskbarApps.append(button);
  }
}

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
    localStorage.setItem("quantum-desktop-notes", notesArea.value);
    setLocalizedText(document.querySelector("#save-status"), "Tersimpan di perangkat ini");
  }, 350);
});

function updateClock() {
  document.querySelector("#tray-time").textContent = new Intl.DateTimeFormat(activeLocale, { hour: "2-digit", minute: "2-digit" }).format(new Date());
}
updateClock();
setInterval(updateClock, 30_000);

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
    setLocalizedText(browserMessage, "Halaman dimuat. Jika area ini kosong, situs menolak tampilan tertanam; coba buka di tab baru.");
  }
});
updateBrowserHistoryControls();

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
