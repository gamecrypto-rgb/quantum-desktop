const appDetails = {
  quantum: { title: "Quantum Lab", icon: "✦", iconClass: "quantum-icon" },
  crypto: { title: "Kalkulator Crypto", icon: "₿", iconClass: "crypto-icon" },
  security: { title: "Crypto Security Lab", icon: "⌑", iconClass: "security-icon" },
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
  document.querySelector("#qubit-label").textContent = "Superposisi |+⟩";
  document.querySelector("#qubit-description").textContent = "Qubit berada dalam kombinasi |0⟩ dan |1⟩.";
});
document.querySelector("#measure-button").addEventListener("click", () => {
  qubit = Math.random() < 0.5 ? "zero" : "one";
  qubitState.textContent = qubit === "zero" ? "0⟩" : "1⟩";
  document.querySelector("#qubit-label").textContent = `Hasil pengukuran |${qubit === "zero" ? "0" : "1"}⟩`;
  document.querySelector("#qubit-description").textContent = qubit === "zero" ? "Qubit terukur pada keadaan |0⟩." : "Qubit terukur pada keadaan |1⟩.";
});
document.querySelector("#reset-qubit").addEventListener("click", () => {
  qubit = "zero";
  qubitState.textContent = "0⟩";
  document.querySelector("#qubit-label").textContent = "Keadaan |0⟩";
  document.querySelector("#qubit-description").textContent = "Qubit berada pada keadaan dasar.";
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
    option.textContent = `${currency.symbol} · ${currency.name}`;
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
    document.querySelector("#market-rate").textContent = rates ? "Kurs tidak tersedia" : "Menunggu harga pasar...";
    return;
  }
  const converted = amount * sourceRate / targetRate;
  conversionResult.textContent = formatAmount(converted, to);
  const oneSource = sourceRate / targetRate;
  document.querySelector("#market-rate").textContent = `1 ${from} = ${formatAmount(oneSource, to)} ${to}`;
}

async function loadPrices() {
  priceStatus.className = "price-status loading";
  priceStatus.lastElementChild.textContent = "Memuat harga pasar...";
  const ids = assets.map((asset) => asset.id).join(",");
  try {
    const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd,idr`);
    if (!response.ok) throw new Error(`CoinGecko merespons ${response.status}`);
    const data = await response.json();
    if (!data.bitcoin?.usd || !data.bitcoin?.idr) throw new Error("Data harga tidak lengkap");
    rates = data;
    localStorage.setItem("quantum-crypto-rates", JSON.stringify({ data, updatedAt: Date.now() }));
    priceStatus.className = "price-status";
    priceStatus.lastElementChild.textContent = "Harga pasar terkini · CoinGecko";
    document.querySelector("#market-updated").textContent = `Diperbarui ${new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" }).format(new Date())}`;
    updateConversion();
  } catch (error) {
    const cached = localStorage.getItem("quantum-crypto-rates");
    if (cached) {
      try {
        const saved = JSON.parse(cached);
        rates = saved.data;
        priceStatus.lastElementChild.textContent = "Koneksi gagal · memakai harga tersimpan";
        document.querySelector("#market-updated").textContent = `Harga tersimpan ${new Intl.DateTimeFormat("id-ID", { dateStyle: "short", timeStyle: "short" }).format(saved.updatedAt)}`;
      } catch {
        priceStatus.lastElementChild.textContent = "Harga tidak tersedia · coba lagi nanti";
      }
    } else {
      priceStatus.lastElementChild.textContent = "Harga tidak tersedia · periksa koneksi lalu coba lagi";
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
  document.querySelector("#save-status").textContent = "Menyimpan...";
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    localStorage.setItem("quantum-desktop-notes", notesArea.value);
    document.querySelector("#save-status").textContent = "Tersimpan di perangkat ini";
  }, 350);
});

function updateClock() {
  document.querySelector("#tray-time").textContent = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" }).format(new Date());
}
updateClock();
setInterval(updateClock, 30_000);

const browserForm = document.querySelector("#browser-form");
const browserAddress = document.querySelector("#browser-address-input");
const browserMessage = document.querySelector("#browser-message");

function openExternalSite(rawAddress) {
  const value = rawAddress.trim();
  if (!value) {
    browserMessage.textContent = "Masukkan alamat situs atau kata pencarian terlebih dahulu.";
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
    browserMessage.textContent = "Alamat tidak valid. Gunakan alamat web atau kata pencarian.";
    return;
  }
  if (!["http:", "https:"].includes(destination.protocol)) {
    browserMessage.textContent = "Demi keamanan, hanya alamat web HTTP dan HTTPS yang dapat dibuka.";
    return;
  }
  window.open(destination.href, "_blank", "noopener,noreferrer");
  browserMessage.textContent = `Membuka ${destination.hostname} di tab baru. Navigasi halaman dilakukan di browser utama.`;
}

browserForm.addEventListener("submit", (event) => {
  event.preventDefault();
  openExternalSite(browserAddress.value);
});
document.querySelectorAll(".browser-shortcuts [data-url]").forEach((button) => {
  button.addEventListener("click", () => {
    browserAddress.value = button.dataset.url;
    openExternalSite(button.dataset.url);
  });
});
document.querySelector("#browser-home").addEventListener("click", () => {
  browserAddress.value = "https://www.google.com";
  browserMessage.textContent = "Masukkan alamat situs atau kata pencarian. Halaman akan dibuka di tab baru.";
});
["#browser-back", "#browser-forward"].forEach((selector) => {
  document.querySelector(selector).disabled = true;
});

const encoder = new TextEncoder();
const signatureResult = document.querySelector("#signature-result");
let signingKeyPair = null;
let demoSignature = null;
let signedPayload = null;

function setResult(element, message, state = "") {
  element.textContent = message;
  element.className = `verification-result ${state}`.trim();
}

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
    setResult(signatureResult, `Ditandatangani dengan kunci demo sementara · ${signatureHex}… · ubah pesan untuk menguji deteksi.`, "success");
  } catch (error) {
    setResult(signatureResult, `Web Crypto API tidak tersedia: ${error.message}`, "error");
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
    setResult(signatureResult, `Verifikasi gagal: ${error.message}`, "error");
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
      `AES-GCM berhasil · ciphertext ${cipherPreview}… · uji buka kembali: "${new TextDecoder().decode(plaintext)}". Kunci sementara tidak disimpan.`,
      "success",
    );
  } catch (error) {
    setResult(output, `Enkripsi lokal gagal: ${error.message}`, "error");
  }
});
