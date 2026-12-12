// @ts-nocheck
(function(){
  const L=document.getElementById("loader"); if(!L) return;
  const bar=document.getElementById("ldBar"), pct=document.getElementById("ldPct"), teks=document.getElementById("ldTeks");
  const PESAN=[[0,"Menyiapkan toko..."],[28,"Memuat daftar game..."],[55,"Mengamankan transaksi..."],[82,"Hampir siap..."],[100,"Siap top up!"]];
  const MIN=1900, mulai=performance.now(); let p=0, siap=true, selesai=false;
  function tampil(v){ bar.style.width=v+"%"; pct.textContent=Math.round(v)+"%"; let t=PESAN[0][1]; PESAN.forEach(x=>{ if(v>=x[0]) t=x[1] }); if(teks.textContent!==t) teks.textContent=t }
  function langkah(now){
    const t = Math.min(1, (now-mulai)/MIN);
    p = 100*(t<.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2);
    tampil(p);
    if (t>=1 && !selesai) { selesai = true; tampil(100); setTimeout(tutupLoader,450); return }
    requestAnimationFrame(langkah);
  }
  function tutupLoader(){ window.tmLoaderSelesai = true; dispatchEvent(new Event("tmsiap")); L.classList.add("ld-selesai"); document.body.classList.remove("ld-kunci"); setTimeout(()=>L.remove(),800) }
  setTimeout(()=>{ if(!selesai){ selesai=true; tutupLoader() } },9000);
  requestAnimationFrame(langkah);
})();
try {
  const h = location.hostname;
  if (/^https?:$/.test(location.protocol) && /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(h) && !/^\d+(\.\d+){3}$/.test(h)) {
    const b = location.pathname.replace(/\/index\.html$/,"/");
    if (b !== location.pathname) history.replaceState(null,"",b+location.search+location.hash);
  }
} catch(e){}

const GOOGLE_CLIENT_ID = "889386683559-56ldoj7ef8313u7shdq56pb59ogn8obv.apps.googleusercontent.com";
const URL_HARGA = "";
let WA_ADMIN = "6283121270469";
const GAMBAR_QRIS = "";

const G = (unit, field, data) => ({unit, field, data});
const IC = {"search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M21 21l-4.5-4.5\"/>", "bell": "<path d=\"M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8\"/><path d=\"M10.3 21a1.94 1.94 0 003.4 0\"/>", "menu": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>", "close": "<path d=\"M6 6l12 12M18 6L6 18\"/>", "diamond": "<path d=\"M6 3h12l4 6-10 12L2 9z\"/><path d=\"M2 9h20M12 21L8 9l4-6 4 6z\"/>", "coin": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/>", "star": "<path d=\"M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z\"/>", "flame": "<path d=\"M12 2c1 4 5 5.5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z\"/>", "bolt": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>", "shield": "<path d=\"M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>", "lock": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 018 0v4\"/>", "check": "<path d=\"M5 12.5l4.5 4.5L19 7\"/>", "cross": "<path d=\"M6 6l12 12M18 6L6 18\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "phone": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"3\"/><path d=\"M11 18h2\"/>", "call": "<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z\"/>", "mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/>", "gamepad": "<path d=\"M6 8h12a4 4 0 014 4v2a3 3 0 01-5.2 2L15 14H9l-1.8 2A3 3 0 012 14v-2a4 4 0 014-4z\"/><path d=\"M8 10.5v3M6.5 12h3\"/><circle cx=\"15.5\" cy=\"11\" r=\".6\"/><circle cx=\"18\" cy=\"13\" r=\".6\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.5\"/>", "briefcase": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18\"/>", "ticket": "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M9 6v12\" stroke-dasharray=\"2 2\"/>", "gift": "<path d=\"M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H8.5a2.5 2.5 0 110-5C11 2 12 7 12 7zm0 0h3.5a2.5 2.5 0 100-5C13 2 12 7 12 7z\"/>", "receipt": "<path d=\"M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4\"/>", "headset": "<path d=\"M4 14v-2a8 8 0 0116 0v2M4 14h3v5H5a1 1 0 01-1-1zM20 14h-3v5h2a1 1 0 001-1zM17 19c0 1.5-2 2.5-5 2.5\"/>", "user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\"/>", "userplus": "<path d=\"M15 19v-1a4 4 0 00-4-4H6a4 4 0 00-4 4v1\"/><circle cx=\"8.5\" cy=\"7\" r=\"4\"/><path d=\"M19 8v6M16 11h6\"/>", "eye": "<path d=\"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "eyeoff": "<path d=\"M3 3l18 18M10.6 5.1A10 10 0 0112 5c6.4 0 10 7 10 7a17 17 0 01-3.2 4M6.5 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a10 10 0 004.1-.9M9.9 9.9a3 3 0 004.2 4.2\"/>", "wallet": "<path d=\"M3 7a2 2 0 012-2h13v4M3 7v11a2 2 0 002 2h15V9H5a2 2 0 01-2-2z\"/><path d=\"M16 14h2\"/>", "store": "<path d=\"M3 9l1.5-5h15L21 9M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0M5 12v8h14v-8M10 20v-5h4v5\"/>", "bank": "<path d=\"M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18M3 10h18\"/>", "cart": "<path d=\"M3 4h2l2.5 11h10L20 8H6\"/><circle cx=\"9\" cy=\"20\" r=\"1\"/><circle cx=\"17\" cy=\"20\" r=\"1\"/>", "repeat": "<path d=\"M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3\"/>", "inbox": "<path d=\"M22 12h-6l-2 3h-4l-2-3H2M5.5 5h13l3.5 7v6a2 2 0 01-2 2H4a2 2 0 01-2-2v-6z\"/>", "box": "<path d=\"M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8\"/>", "card": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M2 10h20\"/>", "sparkles": "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"/>", "down": "<path d=\"M12 4v14M6 13l6 6 6-6\"/>", "file": "<path d=\"M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zM14 3v6h6M8 13h8M8 17h5\"/>", "updown": "<path d=\"M8 9l4-4 4 4M8 15l4 4 4-4\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "minus": "<path d=\"M5 12h14\"/>"};
Object.assign(IC, {chevrons:'<path d="M6 11l6-6 6 6M6 18l6-6 6 6"/>', swap:'<path d="M4 8h15m0 0l-4-4m4 4l-4 4M20 16H5m0 0l4-4m-4 4l4 4"/>', percent:'<circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/><path d="M19 5L5 19"/>'});
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || IC.coin}</svg>`;
const IKON = {}; ["Diamond","Genesis Crystal","Oneiric Shard","Crystal","Gems","Monochrome","Tanium","Jewel","Clear Drop"].forEach(k => IKON[k] = ic("diamond")); IKON.Bintang = ic("star");
const server = ["Asia","America","Europe","TW/HK/MO"];
const GAME = {
 "Mobile Legends": G("Diamond",["User ID","Zone ID (Server)"],[[86,0,23000],[172,0,45000],[257,0,66000],[344,0,88000],[429,0,110000],[514,0,131000],[706,46,175000],[878,46,219000],[1029,86,260000],[1716,172,430000]]),
 "Free Fire": G("Diamond",["Player ID"],[[70,0,10000],[140,0,19000],[355,0,47000],[720,0,93000],[1450,0,186000],[2180,0,279000]]),
 "Roblox": G("Robux",["Username"],[[80,0,16000],[400,0,79000],[800,0,159000],[1700,0,319000],[4500,0,799000]]),
 "Honor of Kings": G("Token",["User ID"],[[16,0,4000],[80,0,19000],[240,0,57000],[400,0,94000],[800,0,188000],[1200,0,280000]]),
 "Genshin Impact": G("Genesis Crystal",["UID","Server"],[[60,0,16000],[300,30,79000],[980,110,249000],[1980,260,479000],[3280,600,799000]]),
 "Joki Mobile Legends": G("Bintang",["User ID","Zone ID (Server)"],[[5,0,18000],[10,0,35000],[20,0,68000],[30,0,99000],[50,0,160000],[100,0,310000]])
};

const PROMO = {HEMAT10:{persen:10,maks:20000,min:20000},BARU5000:{potong:5000,min:30000},GAMEON:{persen:5,maks:50000,min:100000}};
const PAYS = ["QRIS","DANA","OVO","GoPay","ShopeePay","LinkAja","Indomaret","Alfamart","BRI Virtual Account","Transfer Bank"];
const DURASI = 2*60*60*1000;

const $ = id => document.getElementById(id);
const rp = n => "Rp" + n.toLocaleString("id-ID");
const num = n => n.toLocaleString("id-ID");
const esc = t => String(t).replace(/[&<>"']/g, c => "&#"+c.charCodeAt(0)+";");
const baca = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const simpan = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
const row = (a,b) => `<div class="row"><span>${a}</span><b>${esc(b)}</b></div>`;
const modal = h => { $("isiModal").innerHTML = h; $("modal").style.display = "flex"; EFEK.kunci(true) };
const tutup = () => { $("modal").style.display = "none"; EFEK.kunci(false) };
const info = t => modal(`${esc(t)}<button class="full biru" onclick="tutup()">OK</button>`);

function titik(){ $("bell").classList.toggle("baru", baca("notif",[]).some(n => !n.dibaca)) }
function kabari(teks){
  if (setelan().notif === false) return;
  const l = baca("notif",[]); l.unshift({teks, waktu:Date.now(), dibaca:false});
  simpan("notif", l.slice(0,50)); titik();
}
function gambarNotif(){
  const l = baca("notif",[]);
  $("notif").innerHTML = `<div class="jdl"><span class="jdl-ik">${ic("bell")}</span><div><h2>Notifikasi</h2><small>Kabar terbaru pesananmu</small></div></div>` + (l.map(n => `<div class="card">${n.dibaca?"":'<b class="kuning">BARU • </b>'}${esc(n.teks)}<br><span class="abu">${new Date(n.waktu).toLocaleString("id-ID")}</span></div>`).join("") || `<div class="card">Belum ada notifikasi.</div>`);
  simpan("notif", l.map(n => ({...n, dibaca:true}))); titik();
}
function cekGagal(){
  const l = baca("trx",[]);
  l.filter(t => status(t)[0]==="Gagal" && !t.dikabari).forEach(t => { t.dikabari = true; simpan("trx",l); kabari(`Transaksi ${t.game} gagal: waktu pembayaran habis.`) });
}

let game = "Mobile Legends", iNom = 0, pay = "QRIS";

const LIST = `Mobile Legends|Moonton|Diamond
Free Fire|Garena|Diamond
Roblox|Roblox Corp.|Robux
Honor of Kings|Tencent Games|Token
Genshin Impact|HoYoverse|Genesis Crystal
Joki Mobile Legends|TM SHOP|Bintang|J`;
const PENERBIT = {}, ORDER = [], VOUCHER = new Set(), JOKI = new Set();
const GAMBAR_URL = {};
let AKUN_JUAL = [], ULASAN_DB = {};
function DBA(){ return typeof DB !== "undefined" && !!DB.aktif }
IKON.Token = ic("coin");
LIST.split("\n").forEach(l => {
  const [n,p,u,v] = l.split("|");
  PENERBIT[n] = p; ORDER.push(n); if (v==="V") VOUCHER.add(n); if (v==="J") JOKI.add(n);
});
const REKOM = ["Mobile Legends","Free Fire","Honor of Kings","Genshin Impact"];
const POPULER = ["Mobile Legends","Free Fire","Honor of Kings","Roblox","Genshin Impact"];
const STEP = 12;
let jenis = "game";
const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const gambar = n => `<span class="gambar">${esc(n)}<img src="${esc(GAMBAR_URL[n] || ("img/" + slug(n) + ".jpg"))}" alt="" onerror="this.remove()"></span>`;
function hargaJual(g,i){ return GAME[g].data[i][2] }
const norm = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
let tampil = STEP, pending = false, lastY = 0, asal = null;
const kartu = n => { const rt = ratingGame(n); return `<button data-v="${esc(n)}">${gambar(n)}<span class="isi"><b>${esc(n)}</b><small>${esc(PENERBIT[n])}</small>${rt ? `<small class="rt">${ic("star")} ${rt.avg.toFixed(1)} (${rt.n})</small>` : ""}</span></button>` };
function daftarGame(){
  const q = norm($("kotakCari").value);
  if (q) return ORDER.filter(n => norm(n+" "+PENERBIT[n]+" "+GAME[n].unit).includes(q));
  return ORDER.filter(n => jenis==="game" ? !VOUCHER.has(n) && !JOKI.has(n) : jenis==="joki" ? JOKI.has(n) : jenis==="voucher" ? VOUCHER.has(n) : false);
}
const waLink = t => `https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(t)}`;
const WAIKON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15l-1.4 5 5.1-1.3A10 10 0 1012 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>';
function listAkunJual(){
  if (!AKUN_JUAL.length) return "";
  return `<div class="aj-judul"><b>${ic("cart")} Akun Tersedia</b><small>${AKUN_JUAL.length} akun</small></div><div class="aj-list">` + AKUN_JUAL.map(a => {
    const terjual = a.status === "terjual", gb = a.gambar_url && /^https:\/\//.test(a.gambar_url);
    return `<div class="aj-kartu ${terjual ? "habis" : ""}"><span class="aj-img">${gb ? `<img src="${esc(a.gambar_url)}" alt="" loading="lazy" onerror="this.remove()">` : ic("gamepad")}</span>
      <div class="aj-isi"><em>${esc(a.game || "")}</em><b>${esc(a.judul)}</b><p>${esc(a.deskripsi || "")}</p><strong>${rp(a.harga)}</strong></div>
      ${terjual ? `<span class="aj-btn off">Terjual</span>` : `<a class="aj-btn" target="_blank" rel="noopener" href="${waLink("Halo admin TM SHOP, saya tertarik beli akun: " + a.judul + " (" + rp(a.harga) + ")")}">${WAIKON} Beli</a>`}</div>`;
  }).join("") + `</div>`;
}
function panelAkun(){
  return `<div class="akun-panel"><div class="ap-banner"><span class="ap-kecil">${ic("briefcase")} JUAL / BELI AKUN</span>
    <h3>JUAL AKUN DLL<br>HUB ADMIN DI BAWAH <span class="tunjuk">${ic("down")}</span></h3>
    <p>Mau jual akun game, cari akun, atau butuh layanan lain? Chat admin langsung lewat WhatsApp.</p></div>
    <div class="ap-aksi">
      <a href="${waLink("Halo admin TM SHOP, saya mau JUAL akun game. Detail: (game, level/rank, harga)")}" target="_blank" rel="noopener">${WAIKON}<span><b>Jual Akun</b><small>Titip jual akun game kamu</small></span></a>
      <a href="${waLink("Halo admin TM SHOP, saya mau BELI akun game. Game yang dicari: ")}" target="_blank" rel="noopener">${WAIKON}<span><b>Beli Akun</b><small>Cari akun game sesuai budget</small></span></a>
      <a href="${waLink("Halo admin TM SHOP, saya mau tanya layanan lainnya: ")}" target="_blank" rel="noopener">${WAIKON}<span><b>Layanan Lainnya</b><small>Joki, jasa, dan lain-lain</small></span></a>
    </div>
    <ul class="ap-info"><li>Transaksi lewat admin supaya aman untuk penjual dan pembeli.</li><li>Siapkan info akun: nama game, level atau rank, dan harga.</li><li>Jangan kirim sandi lewat website ini.</li></ul>${listAkunJual()}</div>`;
}
function gambarGame(){
  const q = norm($("kotakCari").value), list = daftarGame(), tamp = q ? list : list.slice(0,tampil);
  if (jenis==="akun" && !q) { $("games").innerHTML = panelAkun(); $("paging").innerHTML = ""; $("blokRekom").style.display = "block"; return }
  $("games").innerHTML = tamp.map(kartu).join("") || `<div class="card">${q ? "Game tidak ditemukan." : "Belum tersedia untuk kategori ini."}</div>`;
  $("paging").innerHTML = q ? "" :
    (tampil > STEP ? `<button onclick="kurangi()">Tampilkan lebih sedikit...</button>` : "") +
    (tampil < list.length ? `<button onclick="lebihi()">Tampilkan lainnya...</button>` : "");
  $("blokRekom").style.display = q ? "none" : "block";
  EFEK.kartu($("games"), "games:" + jenis);
  EFEK.segarkan();
}
function lebihi(){ tampil += STEP; gambarGame() }
function kurangi(){ tampil = Math.max(STEP, tampil-STEP); gambarGame() }
function cariInput(){ tampil = STEP; gambarGame() }
function tutupCari(){ $("kotakCari").value = ""; $("cariBox").hidden = true; tampil = STEP; gambarGame() }
function gambarMini(){
  $("rekom").innerHTML = REKOM.filter(n => GAME[n]).map(kartu).join("");
  $("populer").innerHTML = POPULER.filter(n => GAME[n]).map((n,i) => kartu(n).replace("<span class=\"gambar\">", `<span class="rank">#${i+1}</span><span class="gambar">`)).join("");
  EFEK.kartu($("rekom"), "rekom"); EFEK.kartu($("populer"), "populer");
}
function pilihGame(n,i=0,dari=null){ lastY = scrollY; asal = dari; pending = true; game=n; iNom=i; qty=1; gambarForm(); gambarNom(); bintangPilih = 0; gambarUlasan(); buka("order") }
function pulihkan(){
  if (asal) {
    const q = norm($("kotakCari").value), idx = daftarGame().indexOf(asal);
    if (!q && idx >= tampil) { tampil = Math.ceil((idx+1)/STEP)*STEP; gambarGame() }
    const b = [...$("games").children].find(x => x.dataset.v === asal);
    if (b) { EFEK.gulir(b, {tengah:true, langsung:true}); return }
  }
  EFEK.ke(lastY);
}
function cari(){ pending = false; buka("beranda"); $("cariBox").hidden = false; EFEK.ke(0); $("kotakCari").focus() }
function gambarNom(){
  const u = GAME[game].unit, ik = IKON[u] || ic("coin");
  $("judulNom").innerHTML = JOKI.has(game) ? `${ik} Pilih Paket Joki` : `${ik} Pilih Nominal ${u}`;
  $("noms").innerHTML = GAME[game].data.map((d,i) => `<button class="nom ${i===iNom?"sel":""}" data-i="${i}">${i===iNom?'<span class="cek">'+ic("check")+'</span>':""}<span class="ik">${ik}</span><span class="jml">${num(d[0])}</span><span class="sat">${esc(u)}</span>${d[1] ? `<span class="bon">+${num(d[1])} Bonus</span>` : ""}<span class="hrg">${rp(hargaJual(game,i))}</span></button>`).join("");
  ringkas();
}
const PAYGRUP = [
  {k:"ew", n:"E-Wallet & QRIS", ik:"wallet", l:["QRIS","DANA","OVO","GoPay","ShopeePay","LinkAja"]},
  {k:"mm", n:"Minimarket", ik:"store", l:["Indomaret","Alfamart"]},
  {k:"bk", n:"Transfer Bank", ik:"bank", l:["BRI Virtual Account","Transfer Bank"]}
];
const PAYINFO = {
  "QRIS":{c:"#e4002b",w:"QRIS",m:"QR",s:"Scan dari semua e-wallet & m-banking",t:"INSTAN"},
  "DANA":{c:"#118eea",w:"DANA",m:"DA",s:"Bayar pakai saldo DANA",t:"INSTAN"},
  "OVO":{c:"#6a3cc0",w:"OVO",m:"OVO",s:"Bayar pakai saldo OVO",t:"INSTAN"},
  "GoPay":{c:"#00aed6",w:"GoPay",m:"GP",s:"Bayar pakai saldo GoPay",t:"INSTAN"},
  "ShopeePay":{c:"#ee4d2d",w:"ShopeePay",m:"SP",s:"Bayar pakai ShopeePay",t:"INSTAN"},
  "LinkAja":{c:"#e82529",w:"LinkAja",m:"LA",s:"Bayar pakai saldo LinkAja",t:"INSTAN"},
  "Indomaret":{c:"#1e5fc0",w:"Indomaret",m:"IDM",s:"Bayar tunai di kasir terdekat",t:"KODE BAYAR"},
  "Alfamart":{c:"#d4151c",w:"Alfamart",m:"ALF",s:"Bayar tunai di kasir terdekat",t:"KODE BAYAR"},
  "BRI Virtual Account":{c:"#0a5cb8",w:"BRI VA",m:"BRI",s:"Nomor Virtual Account otomatis",t:"OTOMATIS"},
  "Transfer Bank":{c:"#4f6fa8",w:"Transfer",m:"TF",s:"Transfer manual ke rekening toko",t:"MANUAL"}
};
const CARA = {
  ew:["Tekan Bayar lalu buat pesanan.","Buka aplikasi e-wallet atau scan QR yang muncul.","Selesaikan pembayaran, pesanan diproses otomatis."],
  mm:["Tekan Bayar lalu buat pesanan.","Tunjukkan kode bayar ke kasir dan bayar tunai.","Pesanan diproses setelah pembayaran diterima."],
  bk:["Tekan Bayar lalu buat pesanan.","Transfer sesuai nominal lewat m-banking atau ATM.","Pesanan diproses setelah pembayaran terkonfirmasi."]
};
let payFilter = "all", pxPusat = true;
function gambarPay(){
  const gp = PAYGRUP.find(x => x.l.includes(pay)) || PAYGRUP[0], inf = PAYINFO[pay] || {}, ada = p => PAYS.includes(p);
  const lama = $("pxRail") ? $("pxRail").scrollLeft : 0;
  const daftar = PAYGRUP.filter(g => payFilter==="all" || g.k===payFilter).flatMap(g => g.l.filter(ada));
  const chip = [["all","Semua","sparkles"], ...PAYGRUP.map(g => [g.k, g.n, g.ik])];
  $("pays").innerHTML =
    `<div class="px-chips">${chip.map(([k,n,i]) => `<button class="${payFilter===k?"on":""}" data-f="${k}"><span>${ic(i)}</span>${esc(n)}</button>`).join("")}</div>` +
    `<div class="px-rail" id="pxRail">${daftar.map(p => { const i = PAYINFO[p] || {}; return `<button class="px-kartu ${p===pay?"sel":""}" data-v="${esc(p)}" style="--c:${i.c||"#1e7fe0"}">
      <span class="px-top"><em>${esc(i.t||"")}</em><i class="px-cek">${ic("check")}</i></span>
      <span class="px-logo">${esc(i.m||p.slice(0,2))}</span><b class="px-nama">${esc(i.w||p)}</b><small>${esc(i.s||"")}</small>
      <span class="px-aksi">${p===pay?`${ic("check")} Dipilih`:"Pilih"}</span></button>` }).join("")}</div>` +
    `<div class="px-info" style="--c:${inf.c||"#1e7fe0"}">
      <div class="px-ib"><span class="px-lg">${esc(inf.m||pay.slice(0,2))}</span><div class="px-bt"><small>Metode pembayaran</small><b>${esc(pay)}</b></div><div class="px-tt"><small>Total bayar</small><b id="pmTotal">${rp(hitung().total)}</b></div></div>
      <div class="px-alur">${CARA[gp.k].map((t,i) => `<div class="px-al"><span>${ic(["receipt","phone","check"][i])}</span><small>${esc(t)}</small></div>`).join('<i class="px-pan">›</i>')}</div>
      <div class="px-aman"><span>${ic("lock")} Terenkripsi</span><span>${ic("bolt")} Otomatis</span><span>${ic("shield")} Aman</span></div></div>`;
  const rail = $("pxRail");
  if (rail) {
    rail.scrollLeft = lama;
    const s = rail.querySelector(".sel");
    if (pxPusat && s && rail.scrollWidth > rail.clientWidth + 4) rail.scrollTo({left: s.offsetLeft - (rail.clientWidth - s.offsetWidth)/2, behavior: lama ? "smooth" : "auto"});
    pxPusat = false;
  }
  ringkas();
}
function gambarHero(){
  const rt = ratingGame(game);
  $("heroOrder").innerHTML = `<div class="hero-bg">${gambar(game)}</div><div class="hero-isi"><div class="hero-cover">${gambar(game)}</div><div class="hero-info"><h2>${esc(game)}</h2><small>${esc(PENERBIT[game])}</small><div class="chips">${JOKI.has(game) ? `<span>${ic("target")} Joki Rank</span><span>${ic("shield")} Aman</span>` : `<span>${ic("bolt")} Proses Instan</span><span>${ic("shield")} Aman</span>`}${rt ? `<span class="emas">${ic("star")} ${rt.avg.toFixed(1)} (${rt.n})</span>` : ""}</div></div></div>`;
}
function gambarForm(){
  gambarHero();
  $("judulId").textContent = `${game} • ${GAME[game].unit}`;
  $("fieldId").innerHTML = GAME[game].field.map(f => f==="Server"
    ? `<select class="idin"><option value="">Pilih Server</option>${server.map(x=>`<option>${x}</option>`).join("")}</select>`
    : `<input class="idin" placeholder="${f}">`).join("");
  $("catatanId").textContent = "Pastikan ID dan server sudah benar sebelum membayar." + (JOKI.has(game) ? " Detail login dikirim lewat WhatsApp admin setelah pembayaran. Jangan tulis sandi di website." : "");
  $("kilat").textContent = JOKI.has(game) ? "Pengerjaan dimulai setelah pembayaran dikonfirmasi • admin menghubungi lewat WhatsApp" : "Proses instan 1-3 detik • top up langsung masuk ke akun kamu";
}
const SOSIAL = {YouTube: "", Instagram: "", TikTok: ""};
const TEKS_LEGAL = {
  syarat: "Pesanan yang sudah dibayar tidak dapat dibatalkan. Pastikan ID game dan server sudah benar sebelum membayar. Pesanan yang tidak dibayar dalam 2 jam otomatis gagal.",
  privasi: "Data yang kamu isi (ID game, email, dan nomor telepon) hanya dipakai untuk memproses pesanan dan menghubungimu bila ada kendala."
};
function legal(k){ info(TEKS_LEGAL[k]) }
function sosial(n){ if (SOSIAL[n]) window.open(SOSIAL[n], "_blank", "noopener") }
document.querySelectorAll('.sosial a[onclick^="sosial"]').forEach(a => { const n = (a.getAttribute("onclick").match(/'(\w+)'/) || [])[1]; if (!SOSIAL[n]) a.style.display = "none" });
const keForm = () => EFEK.gulir($("games"), {});

function hitung(){
  const harga = hargaJual(game,iNom)*qty, kode = $("promo").value.trim().toUpperCase(), p = PROMO[kode];
  let diskon = 0, pesan = "";
  if (kode && !p) pesan = "Kode promo tidak ditemukan";
  else if (p && harga < p.min) pesan = "Minimal belanja " + rp(p.min);
  else if (p) { diskon = p.potong || Math.min(Math.round(harga*p.persen/100), p.maks); pesan = "Hemat " + rp(diskon) }
  return {harga, diskon, total: harga-diskon, pesan, qty};
}
let qty = 1;
const QTY_MAX = 99;
function gambarQty(){
  const d = GAME[game].data[iNom], u = GAME[game].unit;
  if ($("qtyIn") && document.activeElement !== $("qtyIn")) $("qtyIn").value = qty;
  $("qtyInfo").textContent = `${qty} x ${num(d[0])} ${u}` + (d[1] ? ` + bonus ${num(d[1]*qty)}` : "") + ` = ${num((d[0]+d[1])*qty)} ${u}`;
  $("qtyMin").disabled = qty <= 1; $("qtyPlus").disabled = qty >= QTY_MAX;
}
function setQty(v){ qty = Math.min(QTY_MAX, Math.max(1, Math.floor(+v) || 1)); ringkas() }
function ubahQty(n){ setQty(qty+n); $("qtyIn").value = qty }
function inputQty(){ const el = $("qtyIn"); el.value = el.value.replace(/\D/g,"").slice(0,2); if (el.value !== "") setQty(el.value) }
function selesaiQty(){ $("qtyIn").value = qty }
function ringkas(){
  const h = hitung(); gambarQty();
  $("infoPromo").textContent = h.pesan;
  $("infoPromo").className = "msg " + (h.diskon ? "hijau" : "merah");
  $("total").textContent = rp(h.total);
  if ($("pmTotal")) $("pmTotal").textContent = rp(h.total);
  const d = GAME[game].data[iNom], u = GAME[game].unit;
  $("ringkasan").innerHTML = `<b>${ic("receipt")} Ringkasan Pesanan</b>` + row("Game",game) + row("Item",`${num(d[0])} ${u}`) + (qty>1 ? row("Jumlah beli",`${qty}x`) : "") + (d[1] ? row("Bonus",`+${num(d[1]*qty)} ${u}`) : "") + row("Metode",pay) + row("Harga",rp(h.harga)) + (h.diskon ? row("Potongan promo","-"+rp(h.diskon)) : "") + `<div class="row tebal"><span>Total</span><b>${rp(h.total)}</b></div>`;
}

$("games").onclick = e => { const b=e.target.closest("button"); if(b) pilihGame(b.dataset.v,0,b.dataset.v) };
["rekom","populer"].forEach(id => $(id).onclick = e => { const b=e.target.closest("button"); if(b) pilihGame(b.dataset.v) });
$("noms").onclick = e => { const b=e.target.closest("button"); if(!b) return; iNom=+b.dataset.i; gambarNom() };
$("pays").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.f) {
    payFilter = b.dataset.f;
    const a = PAYGRUP.filter(g => payFilter==="all" || g.k===payFilter).flatMap(g => g.l.filter(p => PAYS.includes(p)));
    if (a.length && !a.includes(pay)) pay = a[0];
  } else if (b.dataset.v) pay = b.dataset.v; else return;
  pxPusat = true; gambarPay();
};
document.querySelector(".jenis").onclick = e => { const b=e.target.closest("button"); if(!b) return; document.querySelector(".jenis .on").classList.remove("on"); b.classList.add("on"); jenis=b.dataset.j; $("kotakCari").value=""; tampil=STEP; gambarGame() };

let draf;
function bayar(){
  const email = $("email").value.trim(), hp = $("hp").value.trim();
  const idin = [...document.querySelectorAll(".idin")].map(e => e.value.trim());
  if (!idin.length || idin.some(v => !v)) return info("Lengkapi data akun game dulu.");
  if (!/^[^\s@]+@gmail\.com$/i.test(email)) return info("Isi alamat Gmail yang benar.");
  if (!/^08\d{8,11}$/.test(hp)) return info("Isi nomor telepon yang benar (08...).");
  const d = GAME[game].data[iNom], h = hitung();
  draf = {game, unit:GAME[game].unit, nama:idin.join(" / "), jumlah:d[0]*qty, bonus:d[1]*qty, ...h, pay, email, hp, kode:$("promo").value.trim(), paketId:d[3]||null, akunId:idin.join("|")};
  modal(`<b>Konfirmasi Pesanan</b>${detail(draf)}<button class="full biru" onclick="buat()">Buat Pesanan</button><button class="full" onclick="tutup()">Batal</button>`);
}
const detail = t => row("ID akun",t.nama) + row("Game",t.game) + (t.qty>1 ? row("Jumlah beli",t.qty+"x") : "") + row(JOKI.has(t.game)?"Jumlah joki":"Jumlah top up",`${num(t.jumlah)} ${t.unit}`) + row(JOKI.has(t.game)?"Bonus":"Bonus top up",`${num(t.bonus)} ${t.unit}`) + row(JOKI.has(t.game)?"Total":"Total top up",`${num(t.jumlah+t.bonus)} ${t.unit}`) + (t.diskon?row("Potongan promo","-"+rp(t.diskon)):"") + row("Metode",t.pay) + row("Jumlah pembayaran",rp(t.total));

let slPos0 = 0, slN = 0, slTimer = null, slFix = null, slSiap = false, slGeser = null, slBaru = false;
const SL_DETIK = 7;
function keTab(j){
  buka("beranda");
  const b = document.querySelector('.jenis [data-j="'+j+'"]'); if (b) b.click();
  EFEK.gulir(document.querySelector(".jenis"), {tengah:true});
}
function slPosisi(p, anim){
  const t = $("slTrack"); if (!t) return;
  slPos0 = p;
  t.style.transition = anim ? "transform .65s cubic-bezier(.65,.05,.25,1)" : "none";
  t.style.transform = `translate3d(${-p*100}%,0,0)`;
}
function slTandai(){
  const aktif = slN ? slPos0 % slN : 0;
  document.querySelectorAll("#slDots button").forEach((b,i) => {
    b.classList.remove("on");
    if (i === aktif) { void b.offsetWidth; b.classList.add("on") }
  });
}
function slJadwal(){
  clearTimeout(slTimer);
  slTimer = setTimeout(() => {
    if (!document.hidden && $("beranda").classList.contains("aktif") && !slGeser) slLanjut();
    else slJadwal();
  }, SL_DETIK*1000);
}
function slRapikan(){ if (slPos0 === slN) { slPosisi(0,false); void $("slTrack").offsetWidth } }
function slGo(p){
  if (!slN) return;
  clearTimeout(slFix);
  if (p < 0) { slPosisi(slN,false); void $("slTrack").offsetWidth; p = slN-1 }
  slPosisi(p,true);
  slFix = setTimeout(() => { if (slPos0 === slN) slPosisi(0,false) }, 720);
  slTandai(); slJadwal();
}
function slLanjut(){ slRapikan(); slGo(slPos0+1) }
function slKe(i){
  if (i === slPos0 % slN) { slJadwal(); slTandai(); return }
  slRapikan(); slGo(i);
}
function slPas(){
  document.querySelectorAll("#slider .sl-fit").forEach(el => {
    el.style.fontSize = "";
    let s = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth + 1 && s > 8) { s -= .5; el.style.fontSize = s + "px" }
  });
}
function gambarSlider(){
  const [k,p] = Object.entries(PROMO)[0] || [];
  const I = {
    naik:  '<svg class="sl-ico ico-naik" viewBox="0 0 24 24" aria-hidden="true"><path class="n2" d="M6 11l6-6 6 6"/><path class="n1" d="M6 18l6-6 6 6"/></svg>',
    petir: '<svg class="sl-ico ico-petir" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    tukar: '<svg class="sl-ico ico-tukar" viewBox="0 0 24 24" aria-hidden="true"><path class="s1" d="M4 8h15m0 0l-4-4m4 4l-4 4"/><path class="s2" d="M20 16H5m0 0l4-4m-4 4l4 4"/></svg>',
    persen:'<svg class="sl-ico ico-persen" viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/><path d="M19 5L5 19"/></svg>'
  };
  const s = [
    `<article class="sl-slide t1"><span class="sl-circle">${I.naik}</span><div class="sl-isi"><span class="sl-label">JOKI &amp; VOUCHER</span><h2 class="sl-fit">Naik Rank <em>Cepat</em></h2><p>Joki rank, voucher game &amp; aplikasi lengkap.</p><button type="button" class="sl-btn" onclick="keTab('joki')">Lihat Joki ›</button></div></article>`,
    `<article class="sl-slide t2 dua"><span class="sl-circle">${I.petir}</span><div class="sl-isi"><span class="sl-label">TM SHOP</span><h2 class="sl-fit">Yuk Top Up di <em>TM Shop</em></h2><p class="up sl-fit">Murah, aman, dan terpercaya,</p><strong class="besar sl-fit">Proses Cepet</strong><button type="button" class="sl-btn" onclick="keForm()">Mulai Top Up ›</button></div></article>`,
    `<article class="sl-slide t3"><span class="sl-circle">${I.tukar}</span><div class="sl-isi"><span class="sl-label">AKUN GAME</span><h2 class="sl-fit">Jual &amp; Beli <em>Akun</em></h2><p>Akun sultan, aman &amp; terpercaya. Chat admin lewat WhatsApp.</p><button type="button" class="sl-btn" onclick="keTab('akun')">Lihat Akun ›</button></div></article>`,
    k ? `<article class="sl-slide t4"><span class="sl-circle">${I.persen}</span><div class="sl-isi"><span class="sl-label">PROMO</span><h2 class="sl-fit">Pakai Kode <em>${esc(k)}</em></h2><p>${p.potong ? "Potongan " + rp(p.potong) : "Diskon " + p.persen + "%" + (p.maks ? " maksimal " + rp(p.maks) : "")}${p.min ? ", minimal belanja " + rp(p.min) : ""}.</p><button type="button" class="sl-btn" onclick="buka('promoHal')">Lihat Promo ›</button></div></article>` : ""
  ].filter(Boolean);
  slN = s.length;
  const lama = slN ? Math.min(slPos0 % slN, slN-1) : 0;
  $("slider").innerHTML = `<div class="sl-track" id="slTrack">${s.join("")}${s[0].replace("<article ", '<article aria-hidden="true" ')}</div><div class="sl-dots" id="slDots">${s.map((_,i) => `<button type="button" aria-label="Slide ${i+1}" data-i="${i}"></button>`).join("")}</div>`;
  slPosisi(lama,false); slTandai(); slJadwal(); slPas();
  if (slSiap) return;
  slSiap = true;
  const sl = $("slider");
  if (window.ResizeObserver) new ResizeObserver(() => slPas()).observe(sl);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(slPas);
  sl.addEventListener("click", e => {
    if (slBaru) { e.preventDefault(); e.stopPropagation(); return }
    const b = e.target.closest("#slDots button"); if (b) slKe(+b.dataset.i);
  }, true);
  sl.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button !== 0) return; slGeser = {x:e.clientX, y:e.clientY, moved:false, base:0, id:e.pointerId} });
  addEventListener("pointermove", e => {
    const g = slGeser; if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.moved) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) { slGeser = null; return }
      g.moved = true; clearTimeout(slTimer); clearTimeout(slFix);
      if (slPos0 === 0 && dx > 0) slPosisi(slN,false);
      g.base = slPos0;
      try { sl.setPointerCapture(e.pointerId) } catch (x) {}
    }
    const t = $("slTrack"); t.style.transition = "none"; t.style.transform = `translate3d(calc(${-g.base*100}% + ${dx}px),0,0)`;
  });
  const lepas = e => {
    const g = slGeser; if (!g || (e && e.pointerId !== g.id)) return;
    slGeser = null;
    if (!g.moved) return;
    slBaru = true; setTimeout(() => { slBaru = false }, 80);
    const w = $("slTrack").clientWidth || 1, dx = (e ? e.clientX : g.x) - g.x;
    let tujuan = g.base;
    if (dx < -w*0.18) tujuan = g.base + 1; else if (dx > w*0.18) tujuan = g.base - 1;
    slGo(Math.max(-1, Math.min(slN, tujuan)));
  };
  addEventListener("pointerup", lepas); addEventListener("pointercancel", lepas);
}

let membuat = false;
async function buat(){
  if (membuat) return; membuat = true;
  try {
    const t = {...draf, id:"TM"+Date.now(), waktu:Date.now(), lunas:false};
    if (DBA()) {
      const r = await DB.buatPesanan(draf);
      if (!r || r.galat) { info(r && r.galat ? "Pesanan gagal: " + r.galat : "Gagal terhubung ke server. Periksa internet lalu coba lagi."); return }
      t.id = r.id; t.harga = r.harga; t.diskon = r.diskon; t.total = r.total; t.waktu = Date.parse(r.dibuat) || t.waktu;
    }
    const list = baca("trx",[]);
    list.unshift(t); simpan("trx",list);
    kabari(`Pesanan ${num(t.jumlah+t.bonus)} ${t.unit} ${t.game} dibuat. Bayar ${rp(t.total)} dalam 2 jam.`); tutup(); buka("riwayat", t.id);
  } finally { membuat = false }
}

let dilihat = null, filterRw = "semua";
const status = t => t.lunas ? ["Berhasil","hijau"] : (t.batal || Date.now()-t.waktu >= DURASI) ? ["Gagal","merah"] : ["Dalam proses","kuning"];
const IKSTAT = {Berhasil: ic("check"), Gagal: ic("cross"), "Dalam proses": ic("clock")};
const tgl = w => new Date(w).toLocaleString("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
function gambarRiwayat(){
  const list = baca("trx",[]), t = list.find(x => x.id===dilihat);
  if (!t) {
    const hit = {semua:list.length, proses:0, berhasil:0, gagal:0};
    list.forEach(x => { const s = status(x)[0]; if (s==="Berhasil") hit.berhasil++; else if (s==="Gagal") hit.gagal++; else hit.proses++ });
    const tampilkan = list.filter(x => { const s = status(x)[0]; return filterRw==="semua" || (filterRw==="proses" && s==="Dalam proses") || (filterRw==="berhasil" && s==="Berhasil") || (filterRw==="gagal" && s==="Gagal") });
    $("riwayat").innerHTML = `<div class="jdl"><span class="jdl-ik">${ic("receipt")}</span><div><h2>Riwayat Transaksi</h2><small>Semua pesanan kamu ada di sini</small></div></div>
      <div class="rw-stat"><div><b>${hit.semua}</b><small>Total</small></div><div><b>${hit.proses}</b><small>Proses</small></div><div><b>${hit.berhasil}</b><small>Berhasil</small></div><div><b>${hit.gagal}</b><small>Gagal</small></div></div>
      <div class="rw-filter">${[["semua","Semua"],["proses","Proses"],["berhasil","Berhasil"],["gagal","Gagal"]].map(([k,l]) => `<button class="${filterRw===k?"on":""}" onclick="filterRw='${k}';gambarRiwayat()">${l}</button>`).join("")}</div>` +
      (tampilkan.map(x => { const [s,c] = status(x); return `<button class="rw-kartu ${c}" onclick="buka('riwayat','${esc(x.id)}')">
        <span class="rw-img">${gambar(x.game)}</span>
        <span class="rw-isi"><b>${esc(x.game)}</b><small>${num(x.jumlah+x.bonus)} ${esc(x.unit)} • ${esc(x.pay)}</small><small>${tgl(x.waktu)}</small></span>
        <span class="rw-kn"><b>${rp(x.total)}</b><em class="pil ${c}">${IKSTAT[s]} ${s}</em></span></button>` }).join("") || `<div class="kosong"><span>${ic("inbox")}</span><b>${list.length ? "Tidak ada transaksi di filter ini" : "Belum ada transaksi"}</b><small>${list.length ? "Coba pilih filter lain." : "Yuk top up game favoritmu sekarang!"}</small>${list.length ? "" : `<button class="cta" onclick="buka('beranda')">Mulai Top Up ›</button>`}</div>`);
    return;
  }
  const [s,c] = status(t), sisa = Math.max(0, t.waktu+DURASI-Date.now());
  const jam = [sisa/3600000, sisa/60000%60, sisa/1000%60].map(v => String(Math.floor(v)).padStart(2,"0"));
  const kelas = t.lunas ? ["done","done","done"] : c==="merah" ? ["done","gagal","gagal"] : ["done","now",""];
  const adaQr = t.pay === "QRIS" && GAMBAR_QRIS;
  const kotak = adaQr ? `<img src="${GAMBAR_QRIS}" alt="QRIS">` : `<div class="qr-ikon">${ic("wallet")}<span>Info bayar dari admin</span></div>`;
  const msg = `Halo admin TM SHOP, saya mau tanya pesanan ${t.id} (${t.game}).`;
  const msgBayar = `Halo admin TM SHOP, saya sudah membuat pesanan ${t.id} (${t.game} ${num(t.jumlah+t.bonus)} ${t.unit}) senilai ${rp(t.total)} via ${t.pay}. Mohon info pembayarannya.`;
  $("riwayat").innerHTML = `<div class="dt-hero ${c}"><span class="dt-ik">${IKSTAT[s]}</span><div class="dt-st"><small>Status pesanan</small><b>${s}</b></div>
      <div class="dt-id"><small>ID Pesanan</small><button onclick="salin('${esc(t.id)}')">${esc(t.id)} <i>⧉</i></button></div>
      ${!t.lunas && c==="kuning" ? `<div class="dt-cd"><small>Sisa waktu bayar</small><div><span>${jam[0]}</span>:<span>${jam[1]}</span>:<span>${jam[2]}</span></div></div>` : `<div class="dt-cd"><small>${t.lunas?"Sudah dibayar":"Waktu pembayaran habis"}</small></div>`}</div>
    <div class="dt-tl">
      <div class="dt-s ${kelas[0]}"><i>1</i><div><b>Pesanan dibuat</b><small>${tgl(t.waktu)}</small></div></div>
      <div class="dt-s ${kelas[1]}"><i>2</i><div><b>Pembayaran</b><small>${t.lunas?"Pembayaran diterima":c==="merah"?"Tidak dibayar":"Menunggu pembayaran"}</small></div></div>
      <div class="dt-s ${kelas[2]}"><i>3</i><div><b>${c==="merah"?"Transaksi gagal":"Selesai"}</b><small>${t.lunas?"Top up masuk ke akun":c==="merah"?"Waktu pembayaran habis":"Belum selesai"}</small></div></div>
    </div>
    <div class="dt-bayar"><div class="qr${adaQr ? "" : " qr-teks"}">${kotak}</div><div class="dt-bi"><small>Bayar lewat</small><b>${esc(t.pay)}</b><small>Jumlah pembayaran</small><strong>${rp(t.total)}</strong></div></div>
    <div class="dt-struk"><div class="dt-sh"><b>Rincian Pesanan</b><span>${esc(t.game)}</span></div>${detail(t)}
      <div class="dt-tot"><span>Total</span><b>${rp(t.total)}</b></div></div>
    ${!t.lunas && c==="kuning" ? `<a class="dt-konfirm" href="${waLink(msgBayar)}" target="_blank" rel="noopener"><button class="full biru">${WAIKON} Konfirmasi Pembayaran</button></a>` : ""}
    <div class="dt-aksi"><button class="full biru" onclick="pilihGame('${esc(t.game)}')">${ic("repeat")} Beli Lagi</button><a href="${waLink(msg)}" target="_blank" rel="noopener"><button class="full">${WAIKON} Hubungi Admin</button></a></div>
    <button class="full" onclick="mundur()">‹ Kembali ke Riwayat</button>`;
}
async function sinkronStatus(){
  if (!DBA()) return;
  const list = baca("trx",[]), ids = list.filter(t => !t.lunas && !t.batal).map(t => t.id).slice(0,50);
  if (!ids.length) return;
  const rs = await DB.statusPesanan(ids); if (!rs) return;
  let ubah = false;
  rs.forEach(x => {
    const t = list.find(y => y.id === x.id); if (!t) return;
    if (x.status === "lunas" && !t.lunas) { t.lunas = true; ubah = true; kabari(`Pembayaran ${t.game} ${rp(t.total)} berhasil.`) }
    else if (x.status === "gagal" && !t.batal) { t.batal = true; ubah = true }
  });
  if (ubah) { simpan("trx",list); if ($("riwayat").classList.contains("aktif")) gambarRiwayat() }
}

function gambarPromo(){ $("promoHal").innerHTML = `<div class="jdl"><span class="jdl-ik">${ic("gift")}</span><div><h2>Kode Promo</h2><small>Pakai kode untuk dapat potongan harga</small></div></div>` +
  Object.entries(PROMO).map(([k,p]) => `<div class="kupon"><div class="kp-kiri"><b>${p.potong ? rp(p.potong) : p.persen+"%"}</b><small>${p.potong ? "POTONGAN" : "DISKON"}</small></div>
    <div class="kp-kanan"><button class="kp-kode" onclick="salin('${k}')">${k} <i>⧉</i></button>
      <span>${p.potong ? "Potongan "+rp(p.potong) : "Diskon "+p.persen+"% (maks "+rp(p.maks)+")"}</span><small>Minimal belanja ${rp(p.min)}</small>
      <button class="cta" onclick="pakai('${k}')">Pakai Sekarang</button></div></div>`).join("") }
gambarPromo();
function pakai(k){ $("promo").value = k; ringkas(); buka("order") }

function gambarBantuan(){ $("bantuan").innerHTML = `<div class="jdl"><span class="jdl-ik">${ic("headset")}</span><div><h2>Bantuan</h2><small>Admin siap membantu kamu</small></div></div>
  <div class="bt-hero"><span class="bt-pulse"></span><b>Chat Admin TM SHOP</b><strong>0${WA_ADMIN.slice(2)}</strong><small>Fast respon • Buka 24 jam</small>
    <a href="${waLink("Halo admin TM SHOP, saya butuh bantuan.")}" target="_blank" rel="noopener"><button class="cta">${WAIKON} Chat via WhatsApp</button></a></div>
  <div class="bt-grid">
    <a href="${waLink("Halo admin TM SHOP, pesanan saya belum masuk. ID pesanan: ")}" target="_blank" rel="noopener"><span>${ic("box")}</span><b>Pesanan belum masuk</b><small>Cek status top up</small></a>
    <a href="${waLink("Halo admin TM SHOP, saya mau tanya soal pembayaran: ")}" target="_blank" rel="noopener"><span>${ic("card")}</span><b>Masalah pembayaran</b><small>Bantuan transaksi</small></a>
    <a href="${waLink("Halo admin TM SHOP, saya mau jual/beli akun game.")}" target="_blank" rel="noopener"><span>${ic("briefcase")}</span><b>Jual / Beli Akun</b><small>Hubungi admin</small></a>
    <a href="${waLink("Halo admin TM SHOP, saya mau pesan joki game.")}" target="_blank" rel="noopener"><span>${ic("target")}</span><b>Joki Game</b><small>Tanya paket joki</small></a>
  </div>
  <div class="bt-faq"><b>Pertanyaan umum</b>
    <details><summary>Berapa lama proses top up?</summary><p>Setelah pembayaran diterima, top up diproses otomatis dalam hitungan detik sampai beberapa menit.</p></details>
    <details><summary>Apakah perlu memberi sandi akun?</summary><p>Top up biasa hanya memakai ID game. Jangan pernah mengirim sandi lewat website ini.</p></details>
    <details><summary>Batas waktu pembayaran?</summary><p>Pesanan harus dibayar dalam 2 jam. Lewat dari itu pesanan otomatis gagal.</p></details></div>`; }
gambarBantuan();

async function acak(sandi, garam){
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(garam+sandi));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2,"0")).join("");
}
const NEGARA = [["ID","Indonesia","+62"],["MY","Malaysia","+60"],["SG","Singapura","+65"],["TH","Thailand","+66"],["PH","Filipina","+63"],["VN","Vietnam","+84"],["BN","Brunei","+673"],["KH","Kamboja","+855"],["LA","Laos","+856"],["MM","Myanmar","+95"],["TL","Timor Leste","+670"],["IN","India","+91"],["PK","Pakistan","+92"],["BD","Bangladesh","+880"],["LK","Sri Lanka","+94"],["NP","Nepal","+977"],["CN","Tiongkok","+86"],["HK","Hong Kong","+852"],["TW","Taiwan","+886"],["JP","Jepang","+81"],["KR","Korea Selatan","+82"],["AU","Australia","+61"],["NZ","Selandia Baru","+64"],["US","Amerika Serikat","+1"],["CA","Kanada","+1"],["GB","Inggris","+44"],["IE","Irlandia","+353"],["DE","Jerman","+49"],["FR","Prancis","+33"],["NL","Belanda","+31"],["BE","Belgia","+32"],["ES","Spanyol","+34"],["PT","Portugal","+351"],["IT","Italia","+39"],["CH","Swiss","+41"],["AT","Austria","+43"],["SE","Swedia","+46"],["NO","Norwegia","+47"],["DK","Denmark","+45"],["FI","Finlandia","+358"],["PL","Polandia","+48"],["RU","Rusia","+7"],["UA","Ukraina","+380"],["TR","Turki","+90"],["SA","Arab Saudi","+966"],["AE","Uni Emirat Arab","+971"],["QA","Qatar","+974"],["KW","Kuwait","+965"],["OM","Oman","+968"],["BH","Bahrain","+973"],["JO","Yordania","+962"],["EG","Mesir","+20"],["MA","Maroko","+212"],["ZA","Afrika Selatan","+27"],["NG","Nigeria","+234"],["KE","Kenya","+254"],["BR","Brasil","+55"],["AR","Argentina","+54"],["MX","Meksiko","+52"],["CL","Chile","+56"],["CO","Kolombia","+57"]];
let negara = "ID", akunMode = "login";
const bendera = k => String.fromCodePoint(...[...k].map(c => 0x1F1E6 + c.charCodeAt(0) - 65));
const dialNegara = () => (NEGARA.find(n => n[0]===negara) || NEGARA[0])[2];
const rapikanHp = v => String(v).replace(/\D/g,"").replace(/^0+/,"");
const GLOGO = '<svg class="glogo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.9 2.4 30.4 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.5 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
function lihatSandi(id, b){ const el = $(id); if (!el) return; const buka2 = el.type === "password"; el.type = buka2 ? "text" : "password"; b.innerHTML = ic(buka2 ? "eyeoff" : "eye") }
function bukaNegara(){
  modal(`<b>Pilih kode negara</b><input id="cariNegara" placeholder="Cari negara atau kode..." oninput="saringNegara()" autocomplete="off"><div class="neg-list" id="negList"></div><button class="full" onclick="tutup()">Tutup</button>`);
  saringNegara();
}
function saringNegara(){
  const q = norm($("cariNegara").value);
  $("negList").innerHTML = NEGARA.filter(n => !q || norm(n[0]+" "+n[1]+" "+n[2]).includes(q)).map(n =>
    `<button class="neg-item ${n[0]===negara?"on":""}" onclick="pilihNegara('${n[0]}')"><span class="neg-flag">${bendera(n[0])}</span><b>${esc(n[1])}</b><em>${n[2]}</em></button>`).join("") || `<p class="abu">Negara tidak ditemukan.</p>`;
}
function pilihNegara(k){ negara = k; tutup(); if ($("negBadge")) $("negBadge").textContent = bendera(k); if ($("telKode")) $("telKode").textContent = dialNegara() }
const sandiBox = (id, ph) => `<div class="pw"><input id="${id}" type="password" placeholder="${ph}" autocomplete="off"><button type="button" class="mata" onclick="lihatSandi('${id}',this)" aria-label="Tampilkan sandi">${ic("eye")}</button></div>`;
function akunHal(mode="login", pesan=""){
  akunMode = mode;
  const el = $("akun"), sesi = baca("sesi",null), msg = `<div class="msg kuning" id="msgAkun">${esc(pesan)}</div>`;
  if (sesi) {
    const ur = baca("users",{})[sesi] || {}, nm = ur.nama || String(sesi);
    el.innerHTML = `<div class="jdl"><span class="jdl-ik">${ic("user")}</span><div><h2>Akun Saya</h2><small>Kelola akun TM SHOP</small></div></div>
    <div class="profil"><span class="pf-av">${esc(nm[0].toUpperCase())}</span><div><small>Masuk sebagai</small><b>${esc(nm)}</b>${ur.username ? `<small>@${esc(ur.username)}</small>` : ""}${String(sesi).includes("@") ? `<small>${esc(sesi)}</small>` : ""}${ur.hp ? `<small>${esc(ur.dial||"+62")} ${esc(ur.hp)}</small>` : ""}</div></div>
    <div class="pf-menu"><button onclick="buka('riwayat')"><span>${ic("receipt")}</span>Riwayat Transaksi<i>›</i></button><button onclick="buka('promoHal')"><span>${ic("gift")}</span>Kode Promo<i>›</i></button><button onclick="buka('bantuan')"><span>${ic("headset")}</span>Bantuan<i>›</i></button></div>
    <button class="full" onclick="keluar()">Keluar</button>`; return }
  if (mode==="login") {
    el.innerHTML = `<div class="reg"><h1>Masuk</h1><p class="reg-sub">Masuk dengan email, username, atau nomor WhatsApp.</p>
    <label for="uid">Email, username, atau nomor WhatsApp</label><input id="uid" placeholder="Email, username, atau nomor" autocomplete="off">
    <label for="pw">Kata sandi</label>${sandiBox("pw","Kata sandi")}
    <button class="reg-btn" onclick="login()">${ic("user")}<span>Masuk</span></button>${msg}
    <p class="reg-alt">Belum memiliki akun? <a onclick="akunHal('daftar')">Daftar</a></p>
    <div class="reg-sekat"><i></i><span>Atau lanjutkan dengan</span><i></i></div><div id="gbtn"></div></div>`;
    tombolGoogle();
  } else if (mode==="daftar") {
    el.innerHTML = `<div class="reg"><h1>Daftar</h1><p class="reg-sub">Masukkan informasi pendaftaran yang valid.</p>
    <div class="reg-2"><div><label for="rNama">Nama lengkap</label><input id="rNama" placeholder="Nama lengkap" autocomplete="off"></div><div><label for="rUser">Username</label><input id="rUser" placeholder="Username" autocapitalize="none" autocomplete="off"></div></div>
    <label for="rEmail">Alamat email</label><input id="rEmail" type="email" placeholder="Alamat email" autocomplete="off">
    <label for="rHp">Nomor whatsapp</label>
    <div class="tel"><button type="button" class="neg" onclick="bukaNegara()" aria-label="Pilih kode negara"><span class="neg-flag" id="negBadge">${bendera(negara)}</span>${ic("updown")}</button><span class="tel-kode" id="telKode">${dialNegara()}</span><input id="rHp" inputmode="tel" placeholder="812xxxxxxxx" autocomplete="off"></div>
    <div class="reg-2"><div><label for="rPw">Kata sandi</label>${sandiBox("rPw","Kata sandi")}</div><div><label for="rPw2">Konfirmasi kata sandi</label>${sandiBox("rPw2","Konfirmasi kata sandi")}</div></div>
    <label class="setuju"><input type="checkbox" id="rSetuju"><i>${ic("check")}</i><span>Saya setuju dengan <a onclick="event.preventDefault();legal('syarat')">Syarat dan Ketentuan</a> dan <a onclick="event.preventDefault();legal('privasi')">Kebijakan Pribadi</a>.</span></label>
    <button class="reg-btn" onclick="mulaiDaftar()">${ic("userplus")}<span>Daftar</span></button>${msg}
    <p class="reg-alt">Sudah memiliki akun? <a onclick="akunHal('login')">Masuk</a></p>
    <div class="reg-sekat"><i></i><span>Atau lanjutkan dengan</span><i></i></div><div id="gbtn"></div></div>`;
    tombolGoogle();
  }
}
const pesanAkun = t => { const m = $("msgAkun"); if (m) m.textContent = t };
async function mulaiDaftar(){
  const nama = $("rNama").value.trim(), user = $("rUser").value.trim().toLowerCase(), email = $("rEmail").value.trim().toLowerCase(), hp = rapikanHp($("rHp").value), pw = $("rPw").value;
  if (nama.length < 3) return pesanAkun("Isi nama lengkap (minimal 3 huruf).");
  if (!/^[a-z0-9_.]{3,20}$/.test(user)) return pesanAkun("Username 3-20 karakter: huruf kecil, angka, titik, atau garis bawah.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return pesanAkun("Isi alamat email yang benar.");
  if (hp.length < 6 || hp.length > 14) return pesanAkun("Isi nomor WhatsApp yang benar.");
  if (pw.length < 6) return pesanAkun("Sandi minimal 6 karakter.");
  if (pw !== $("rPw2").value) return pesanAkun("Konfirmasi sandi tidak sama.");
  if (!$("rSetuju").checked) return pesanAkun("Centang persetujuan Syarat dan Ketentuan dulu.");
  const u = baca("users",{}), dial = dialNegara(), penuh = dial.slice(1) + hp;
  if (u[email]) return pesanAkun("Email sudah terdaftar.");
  for (const k in u) {
    if (u[k].username === user) return pesanAkun("Username sudah dipakai.");
    if (u[k].hp && (u[k].dial || "+62").slice(1) + u[k].hp === penuh) return pesanAkun("Nomor WhatsApp sudah terdaftar.");
  }
  if (!window.crypto?.subtle) return pesanAkun("Buka lewat https atau file lokal.");
  const garam = String(Math.random());
  const hash = await acak(pw, garam), baru = baca("users",{});
  baru[email] = {nama, username: user, dial, hp, negara, garam, hash}; simpan("users", baru);
  kabari("Akun berhasil dibuat. Silakan masuk."); akunHal("login","Akun berhasil dibuat. Silakan masuk.");
}
function cariUser(id){
  const u = baca("users",{}); if (u[id]) return [id, u[id]];
  const dg = id.replace(/\D/g,"").replace(/^0+/,"");
  for (const k in u) {
    const x = u[k];
    if (x.username && x.username === id) return [k, x];
    if (x.hp && dg && ((x.dial || "+62").slice(1) + x.hp === dg || (!id.startsWith("+") && x.hp === dg))) return [k, x];
  }
  return null;
}
async function login(){
  const id = $("uid").value.trim().toLowerCase(), f = cariUser(id);
  if (!f || !window.crypto?.subtle || await acak($("pw").value, f[1].garam) !== f[1].hash) return pesanAkun("Data akun atau sandi salah.");
  simpan("sesi", f[0]); kabari(`Berhasil login sebagai ${f[1].nama || f[0]}.`); isiPembeli(); akunHal(); dispatchEvent(new Event("tmakun"));
}
function keluar(){ simpan("sesi",null); akunHal(); dispatchEvent(new Event("tmakun")) }
function isiPembeli(){
  const s = baca("sesi",null); if (!s || !setelan().otomatis) return;
  const ur = baca("users",{})[s] || {};
  if (/@gmail\.com$/i.test(s)) $("email").value = s;
  if ((ur.dial || "") === "+62" && ur.hp) $("hp").value = "0" + ur.hp; else if (/^08\d+$/.test(s)) $("hp").value = s;
}

function tombolGoogle(){
  const el = $("gbtn"); if (!el) return;
  if (!GOOGLE_CLIENT_ID || !window.google) {
    el.innerHTML = `<button type="button" class="reg-google" onclick="pesanAkun('Masuk dengan Google belum tersedia saat ini.')">${GLOGO}<span>Google</span></button>`; return;
  }
  google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID, callback:r => {
    const p = JSON.parse(atob(r.credential.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")));
    simpan("sesi",p.email); isiPembeli(); akunHal(); dispatchEvent(new Event("tmakun"));
  }});
  google.accounts.id.renderButton(el,{theme:"filled_blue",size:"large",width:Math.min(400, el.clientWidth || 280)});
}

function buka(h, id=null, dariBack=false){
  if (!dariBack) {
    const st = {h, id};
    if (history.state && history.state.h===h && history.state.id===id) history.replaceState(st,"");
    else history.pushState(st,"");
  }
  document.querySelectorAll(".hal").forEach(e => e.classList.toggle("aktif", e.id===h));
  { const nm = h==="order" ? "beranda" : h; NAV.set(nm); SB.aktif(nm); SB.badge() }
  $("kembali").style.display = h==="beranda" ? "none" : "block";
  if (h==="notif") gambarNotif();
  if (h==="setelan") gambarSetelan();
  if (h==="riwayat") { dilihat = id; gambarRiwayat(); sinkronStatus() }
  if (h==="akun") akunHal(akunMode === "daftar" && !baca("sesi",null) ? "daftar" : "login");
  if (h==="beranda" && pending) { pending = false; pulihkan() } else EFEK.ke(0);
  EFEK.segarkan();
}
function mundur(){
  const h = document.querySelector(".hal.aktif").id;
  if (h==="riwayat" && dilihat) return buka("riwayat");
  if (h==="akun" && akunMode!=="login" && !baca("sesi",null)) return akunHal()
  buka("beranda");
}
document.querySelector("nav").onclick = e => { const a=e.target.closest("a"); if(a && a.dataset.h) buka(a.dataset.h) };

async function muatHarga(){
  if (!URL_HARGA) { $("infoHarga").textContent = ""; return }
  try {
    const r = await fetch(URL_HARGA,{cache:"no-store"}); if (!r.ok) throw 0;
    const j = await r.json();
    for (const n in GAME) GAME[n].data.forEach((d,i) => { if (Number.isInteger(j[n]?.[i]) && j[n][i]>0) d[2] = j[n][i] });
    $("infoHarga").textContent = "Diperbarui " + new Date().toLocaleTimeString("id-ID");
    gambarNom();
  } catch { $("infoHarga").textContent = "Gagal memperbarui harga" }
}

let bintangPilih = 0;
const samar = n => { n = String(n||"").trim(); return (n.slice(0, n.length>3 ? 3 : 1) || "?") + "***" };
const ambilUlasan = g => DBA() ? (ULASAN_DB[g] || []) : (baca("ulasan",{})[g] || []);
function ratingGame(g){ const l = ambilUlasan(g); return l.length ? {avg: l.reduce((a,x) => a+x.bintang,0)/l.length, n: l.length} : null }
const teksBintang = n => [1,2,3,4,5].map(i => `<svg class="ic bs ${i<=n?"on":""}" viewBox="0 0 24 24" aria-hidden="true">${IC.star}</svg>`).join("");
const bisaUlas = () => baca("trx",[]).find(t => t.game===game && t.lunas && !t.diulas);
function gambarUlasan(){
  const l = ambilUlasan(game), rt = ratingGame(game), ok = bisaUlas();
  const form = ok ? `<div class="card"><b>Tulis ulasanmu</b>
      <div class="abu">Ditampilkan sebagai <b>${esc(samar(ok.nama))}</b></div>
      <div class="bintang-pilih" id="pilihBintang">${[1,2,3,4,5].map(n => `<button data-b="${n}" class="${n<=bintangPilih?"on":""}" aria-label="${n} bintang">${ic("star")}</button>`).join("")}</div>
      <textarea id="teksUlas" maxlength="300" placeholder="Tulis ulasan untuk ${esc(game)}..."></textarea>
      <div class="msg" id="msgUlas"></div>
      <button class="full biru" onclick="kirimUlasan()">Kirim Ulasan</button></div>`
    : `<div class="card abu">Ulasan hanya untuk pembeli ${esc(game)} yang pesanannya sudah dibayar.</div>`;
  $("ulasan").innerHTML = `<div class="head"><h2>${ic("star")} Ulasan &amp; Rating</h2><em class="kuning">${rt ? rt.avg.toFixed(1)+" / 5 • "+rt.n+" ulasan" : "Belum ada ulasan"}</em></div>` + form +
    l.map(u => `<div class="ulas"><div class="ulas-atas"><span class="avatar">${esc(u.nama[0])}</span><b class="ulas-nama">${esc(u.nama)}</b><span class="bintang">${teksBintang(u.bintang)}</span></div><p>${esc(u.teks)}</p><span class="abu">${new Date(u.waktu).toLocaleDateString("id-ID")}</span></div>`).join("");
}
$("ulasan").addEventListener("click", e => {
  const b = e.target.closest("[data-b]"); if (!b) return;
  bintangPilih = +b.dataset.b;
  document.querySelectorAll("#pilihBintang button").forEach(x => x.classList.toggle("on", +x.dataset.b <= bintangPilih));
});
let mengirim = false;
async function kirimUlasan(){
  if (mengirim) return;
  const ok = bisaUlas(), teks = $("teksUlas").value.trim(), m = $("msgUlas");
  m.className = "msg merah";
  if (!ok) { m.textContent = "Kamu belum punya pesanan yang bisa diulas."; return }
  if (!bintangPilih) { m.textContent = "Pilih jumlah bintang dulu."; return }
  if (teks.length < 3) { m.textContent = "Tulis ulasan minimal 3 huruf."; return }
  mengirim = true;
  try {
    const baru = {nama: samar(ok.nama), bintang: bintangPilih, teks: teks.slice(0,300), waktu: Date.now()};
    if (DBA()) {
      const r = await DB.kirimUlasan({orderId: ok.id, bintang: bintangPilih, teks: baru.teks});
      if (!r) { m.textContent = "Gagal terhubung ke server. Coba lagi."; return }
      if (r.galat) { m.textContent = r.galat; return }
      (ULASAN_DB[game] = ULASAN_DB[game] || []).unshift(baru);
    } else {
      const semua = baca("ulasan",{});
      (semua[game] = semua[game] || []).unshift(baru); simpan("ulasan",semua);
    }
    const trx = baca("trx",[]), tt = trx.find(t => t.id===ok.id); if (tt) { tt.diulas = true; simpan("trx",trx) }
    kabari(`Terima kasih! Ulasan ${game} terkirim.`);
    bintangPilih = 0; gambarUlasan(); gambarGame(); gambarMini();
  } finally { mengirim = false }
}

async function muatDB(){
  if (!DBA()) return;
  const [p, pr, st, ak, ul] = await Promise.all([DB.produk(), DB.promo(), DB.pengaturan(), DB.akunDijual(), DB.ulasan()]);
  const lama = game;
  if (p && p.games.length) {
    const g2 = {}, pen = {}, ord = [], vc = new Set(), jk = new Set(), rk = [], pp = [], gb = {};
    p.games.forEach(g => {
      const paket = p.paket.filter(x => x.game_nama === g.nama).map(x => [x.jumlah, x.bonus || 0, x.harga, x.id]);
      if (!paket.length) return;
      g2[g.nama] = G(g.unit, Array.isArray(g.field) && g.field.length ? g.field : ["User ID"], paket);
      pen[g.nama] = g.penerbit || ""; ord.push(g.nama);
      if (g.kategori === "voucher") vc.add(g.nama);
      if (g.kategori === "joki") jk.add(g.nama);
      if (g.rekomendasi) rk.push(g.nama);
      if (g.populer) pp.push(g.nama);
      if (g.gambar_url && /^https:\/\//.test(g.gambar_url)) gb[g.nama] = g.gambar_url;
    });
    if (ord.length) {
      Object.keys(GAME).forEach(k => delete GAME[k]); Object.assign(GAME, g2);
      Object.keys(PENERBIT).forEach(k => delete PENERBIT[k]); Object.assign(PENERBIT, pen);
      Object.keys(GAMBAR_URL).forEach(k => delete GAMBAR_URL[k]); Object.assign(GAMBAR_URL, gb);
      ORDER.length = 0; ORDER.push(...ord); VOUCHER.clear(); vc.forEach(x => VOUCHER.add(x)); JOKI.clear(); jk.forEach(x => JOKI.add(x));
      REKOM.length = 0; REKOM.push(...rk); POPULER.length = 0; POPULER.push(...pp);
      if (!GAME[game]) { game = ORDER[0]; iNom = 0 }
      if (iNom >= GAME[game].data.length) iNom = 0;
    }
  }
  if (pr) { Object.keys(PROMO).forEach(k => delete PROMO[k]); pr.forEach(x => { PROMO[x.kode] = {persen: x.persen || undefined, potong: x.potong || undefined, maks: x.maks || undefined, min: x.min_belanja || 0} }) }
  if (st && st.wa_admin) { const w = String(st.wa_admin).replace(/\D/g,""); if (w) WA_ADMIN = w }
  if (ak) AKUN_JUAL = ak;
  if (ul) { ULASAN_DB = {}; ul.forEach(x => (ULASAN_DB[x.game] = ULASAN_DB[x.game] || []).push({nama: x.nama_samar, bintang: x.bintang, teks: x.teks, waktu: Date.parse(x.dibuat) || Date.now()})) }
  if (game !== lama) gambarForm(); else gambarHero();
  gambarGame(); gambarMini(); gambarNom(); gambarPay(); gambarUlasan(); gambarPromo(); gambarBantuan(); gambarSlider(); sinkronStatus();
}

const LOTTIE_FITUR = {"v":"5.7.4","fr":60,"ip":0,"op":360,"w":200,"h":200,"nm":"fitur","ddd":0,"assets":[],"layers":[{"ddd":0,"ind":1,"ty":4,"nm":"petir","sr":1,"ks":{"o":{"a":1,"k":[{"t":0,"s":[100],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":200,"s":[100],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":206,"s":[45],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":212,"s":[100],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":222,"s":[60],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":230,"s":[100],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":360,"s":[100]}]},"r":{"a":0,"k":0},"p":{"a":1,"k":[{"t":0,"s":[100,103,0],"i":{"x":[0.45,0.45,0.45],"y":[1,1,1]},"o":{"x":[0.55,0.55,0.55],"y":[0,0,0]}},{"t":90,"s":[100,95,0],"i":{"x":[0.45,0.45,0.45],"y":[1,1,1]},"o":{"x":[0.55,0.55,0.55],"y":[0,0,0]}},{"t":180,"s":[100,103,0],"i":{"x":[0.45,0.45,0.45],"y":[1,1,1]},"o":{"x":[0.55,0.55,0.55],"y":[0,0,0]}},{"t":270,"s":[100,95,0],"i":{"x":[0.45,0.45,0.45],"y":[1,1,1]},"o":{"x":[0.55,0.55,0.55],"y":[0,0,0]}},{"t":360,"s":[100,103,0]}]},"a":{"a":0,"k":[0,0,0]},"s":{"a":0,"k":[100,100,100]}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"sh","ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"v":[[3,-30],[-24,6],[-3,6],[-6,30],[21,-6],[0,-6]],"c":true}}},{"ty":"fl","c":{"a":0,"k":[0.133,0.827,1,1]},"o":{"a":0,"k":100},"r":1},{"ty":"st","c":{"a":0,"k":[0.133,0.827,1,1]},"o":{"a":0,"k":100},"w":{"a":0,"k":2},"lc":2,"lj":2},{"ty":"tr","p":{"a":0,"k":[0,0]},"a":{"a":0,"k":[0,0]},"s":{"a":0,"k":[100,100]},"r":{"a":0,"k":0},"o":{"a":0,"k":100},"sk":{"a":0,"k":0},"sa":{"a":0,"k":0}}],"nm":"g"}],"ip":0,"op":360,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"orbit","sr":1,"ks":{"o":{"a":0,"k":100},"r":{"a":1,"k":[{"t":0,"s":[0],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":360,"s":[-360]}]},"p":{"a":0,"k":[100,100,0]},"a":{"a":0,"k":[0,0,0]},"s":{"a":0,"k":[100,100,100]}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"el","d":1,"s":{"a":0,"k":[9,9]},"p":{"a":0,"k":[78,0]}},{"ty":"fl","c":{"a":0,"k":[0.133,0.827,1,1]},"o":{"a":0,"k":100},"r":1},{"ty":"tr","p":{"a":0,"k":[0,0]},"a":{"a":0,"k":[0,0]},"s":{"a":0,"k":[100,100]},"r":{"a":0,"k":0},"o":{"a":0,"k":100},"sk":{"a":0,"k":0},"sa":{"a":0,"k":0}}],"nm":"g"},{"ty":"gr","it":[{"ty":"el","d":1,"s":{"a":0,"k":[6,6]},"p":{"a":0,"k":[-39,67.5]}},{"ty":"fl","c":{"a":0,"k":[0.039,0.373,0.878,1]},"o":{"a":0,"k":100},"r":1},{"ty":"tr","p":{"a":0,"k":[0,0]},"a":{"a":0,"k":[0,0]},"s":{"a":0,"k":[100,100]},"r":{"a":0,"k":0},"o":{"a":0,"k":100},"sk":{"a":0,"k":0},"sa":{"a":0,"k":0}}],"nm":"g"},{"ty":"gr","it":[{"ty":"el","d":1,"s":{"a":0,"k":[7,7]},"p":{"a":0,"k":[-39,-67.5]}},{"ty":"fl","c":{"a":0,"k":[0.133,0.827,1,1]},"o":{"a":0,"k":80},"r":1},{"ty":"tr","p":{"a":0,"k":[0,0]},"a":{"a":0,"k":[0,0]},"s":{"a":0,"k":[100,100]},"r":{"a":0,"k":0},"o":{"a":0,"k":100},"sk":{"a":0,"k":0},"sa":{"a":0,"k":0}}],"nm":"g"}],"ip":0,"op":360,"st":0,"bm":0},{"ddd":0,"ind":3,"ty":4,"nm":"cincin putus","sr":1,"ks":{"o":{"a":0,"k":100},"r":{"a":1,"k":[{"t":0,"s":[0],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":360,"s":[360]}]},"p":{"a":0,"k":[100,100,0]},"a":{"a":0,"k":[0,0,0]},"s":{"a":0,"k":[100,100,100]}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"el","d":1,"s":{"a":0,"k":[140,140]},"p":{"a":0,"k":[0,0]}},{"ty":"st","c":{"a":0,"k":[0.133,0.827,1,1]},"o":{"a":0,"k":100},"w":{"a":0,"k":2.5},"lc":2,"lj":2,"d":[{"n":"d","nm":"dash","v":{"a":0,"k":9}},{"n":"g","nm":"gap","v":{"a":0,"k":13}},{"n":"o","nm":"offset","v":{"a":0,"k":0}}]},{"ty":"tr","p":{"a":0,"k":[0,0]},"a":{"a":0,"k":[0,0]},"s":{"a":0,"k":[100,100]},"r":{"a":0,"k":0},"o":{"a":0,"k":100},"sk":{"a":0,"k":0},"sa":{"a":0,"k":0}}],"nm":"g"}],"ip":0,"op":360,"st":0,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"cincin tipis","sr":1,"ks":{"o":{"a":1,"k":[{"t":0,"s":[70],"i":{"x":[0.45],"y":[1]},"o":{"x":[0.55],"y":[0]}},{"t":180,"s":[100],"i":{"x":[0.45],"y":[1]},"o":{"x":[0.55],"y":[0]}},{"t":360,"s":[70]}]},"r":{"a":0,"k":0},"p":{"a":0,"k":[100,100,0]},"a":{"a":0,"k":[0,0,0]},"s":{"a":1,"k":[{"t":0,"s":[100,100,100],"i":{"x":[0.45,0.45,0.45],"y":[1,1,1]},"o":{"x":[0.55,0.55,0.55],"y":[0,0,0]}},{"t":180,"s":[105,105,100],"i":{"x":[0.45,0.45,0.45],"y":[1,1,1]},"o":{"x":[0.55,0.55,0.55],"y":[0,0,0]}},{"t":360,"s":[100,100,100]}]}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"el","d":1,"s":{"a":0,"k":[112,112]},"p":{"a":0,"k":[0,0]}},{"ty":"st","c":{"a":0,"k":[0.039,0.373,0.878,1]},"o":{"a":0,"k":100},"w":{"a":0,"k":2},"lc":2,"lj":2},{"ty":"tr","p":{"a":0,"k":[0,0]},"a":{"a":0,"k":[0,0]},"s":{"a":0,"k":[100,100]},"r":{"a":0,"k":0},"o":{"a":0,"k":100},"sk":{"a":0,"k":0},"sa":{"a":0,"k":0}}],"nm":"g"}],"ip":0,"op":360,"st":0,"bm":0},{"ddd":0,"ind":5,"ty":4,"nm":"denyut 1","sr":1,"ks":{"o":{"a":1,"k":[{"t":0,"s":[60],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":180,"s":[0],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":360,"s":[0]}]},"r":{"a":0,"k":0},"p":{"a":0,"k":[100,100,0]},"a":{"a":0,"k":[0,0,0]},"s":{"a":1,"k":[{"t":0,"s":[70,70,100],"i":{"x":[1,1,1],"y":[1,1,1]},"o":{"x":[0,0,0],"y":[0,0,0]}},{"t":180,"s":[150,150,100]}]}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"el","d":1,"s":{"a":0,"k":[80,80]},"p":{"a":0,"k":[0,0]}},{"ty":"fl","c":{"a":0,"k":[0.133,0.827,1,1]},"o":{"a":0,"k":35},"r":1},{"ty":"tr","p":{"a":0,"k":[0,0]},"a":{"a":0,"k":[0,0]},"s":{"a":0,"k":[100,100]},"r":{"a":0,"k":0},"o":{"a":0,"k":100},"sk":{"a":0,"k":0},"sa":{"a":0,"k":0}}],"nm":"g"}],"ip":0,"op":360,"st":0,"bm":0},{"ddd":0,"ind":6,"ty":4,"nm":"denyut 2","sr":1,"ks":{"o":{"a":1,"k":[{"t":0,"s":[0],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":180,"s":[60],"i":{"x":[1],"y":[1]},"o":{"x":[0],"y":[0]}},{"t":360,"s":[0]}]},"r":{"a":0,"k":0},"p":{"a":0,"k":[100,100,0]},"a":{"a":0,"k":[0,0,0]},"s":{"a":1,"k":[{"t":0,"s":[70,70,100],"i":{"x":[1,1,1],"y":[1,1,1]},"o":{"x":[0,0,0],"y":[0,0,0]}},{"t":180,"s":[70,70,100],"i":{"x":[1,1,1],"y":[1,1,1]},"o":{"x":[0,0,0],"y":[0,0,0]}},{"t":360,"s":[150,150,100]}]}},"ao":0,"shapes":[{"ty":"gr","it":[{"ty":"el","d":1,"s":{"a":0,"k":[80,80]},"p":{"a":0,"k":[0,0]}},{"ty":"fl","c":{"a":0,"k":[0.133,0.827,1,1]},"o":{"a":0,"k":35},"r":1},{"ty":"tr","p":{"a":0,"k":[0,0]},"a":{"a":0,"k":[0,0]},"s":{"a":0,"k":[100,100]},"r":{"a":0,"k":0},"o":{"a":0,"k":100},"sk":{"a":0,"k":0},"sa":{"a":0,"k":0}}],"nm":"g"}],"ip":0,"op":360,"st":0,"bm":0}]};

const EFEK = (() => {
  const ada = n => typeof window[n] !== "undefined";
  const hemat = matchMedia("(prefers-reduced-motion: reduce)").matches || setelan().anim === false;
  const sudah = new Set();
  let lenis = null, vanta = null, jalan = false, motionOk = false, tunda = 0, muat = document.readyState === "complete";
  const EASE = [.22, 1, .36, 1];

  function pecah(el){
    if (el.dataset.pecah) return null;
    el.dataset.pecah = "1";
    const garap = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(b => {
            if (!b) return;
            if (/^\s+$/.test(b)) { frag.appendChild(document.createTextNode(" ")); return }
            const k = document.createElement("span"), i = document.createElement("span");
            k.className = "kata"; i.className = "kata-isi"; i.textContent = b; k.appendChild(i); frag.appendChild(k);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName.toLowerCase() !== "svg") garap(n);
      });
    };
    garap(el);
    return el.querySelectorAll(".kata-isi");
  }

  function sorot(el){
    if (!ada("RoughNotation") || hemat) return;
    el.querySelectorAll("[data-rn]").forEach((m, i) => {
      if (m._rn) return;
      const tipe = m.dataset.rn || "underline";
      m._rn = RoughNotation.annotate(m, {
        type: tipe, color: tipe === "highlight" ? "rgba(34,211,255,.32)" : "#22d3ff",
        strokeWidth: 2.4, padding: tipe === "highlight" ? [2, 6] : 3, iterations: 2, animationDuration: 700, multiline: true
      });
      setTimeout(() => m._rn.show(), 200 + i * 250);
    });
  }

  function judul(){
    document.querySelectorAll(".judul-kata").forEach(h => {
      const kata = pecah(h);
      if (!kata) return;
      if (ada("gsap") && ada("ScrollTrigger") && !hemat) {
        gsap.set(kata, {yPercent: 115, opacity: 0});
        ScrollTrigger.create({
          trigger: h, start: "top 90%", once: true,
          onEnter: () => gsap.to(kata, {yPercent: 0, opacity: 1, duration: .75, ease: "power3.out", stagger: .08, onComplete: () => sorot(h)})
        });
      } else {
        new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting) { sorot(h); ob.disconnect() } }), {threshold: .4}).observe(h);
      }
    });
  }

  function kartu(wadah, kunci){
    if (!wadah || !motionOk || hemat) return;
    [...wadah.children].forEach((el, i) => {
      if (!el.matches("button, .fitur-kartu")) return;
      const id = kunci + "|" + (el.dataset.v || i);
      if (sudah.has(id)) return;
      el.style.opacity = "0";
      let henti = null;
      henti = Motion.inView(el, () => {
        if (sudah.has(id)) return;
        sudah.add(id);
        Motion.animate(el, {opacity: [0, 1], y: [22, 0], scale: [.95, 1]}, {duration: .55, delay: (i % 6) * .06, ease: EASE});
        if (henti) henti();
      }, {amount: .15});
    });
  }

  function hover(){
    ["games", "rekom", "populer", "fiturGrid"].forEach(id => {
      const w = document.getElementById(id);
      if (!w) return;
      const cari = e => { const k = e.target.closest("button, .fitur-kartu"); return k && k.parentElement === w ? k : (k && k.closest(".mini") === w ? k : null) };
      const ke = (k, v) => Motion.animate(k, v, {duration: .28, ease: EASE});
      w.addEventListener("pointerover", e => { const k = cari(e); if (!k || e.pointerType === "touch" || k.contains(e.relatedTarget)) return; ke(k, {scale: 1.045, y: -5}) });
      w.addEventListener("pointerout", e => { const k = cari(e); if (!k || e.pointerType === "touch" || k.contains(e.relatedTarget)) return; ke(k, {scale: 1, y: 0}) });
      w.addEventListener("pointerdown", e => { const k = cari(e); if (k) ke(k, {scale: .96}) });
      ["pointerup", "pointercancel"].forEach(ev => w.addEventListener(ev, e => { const k = cari(e); if (k) ke(k, {scale: e.pointerType === "mouse" ? 1.045 : 1, y: e.pointerType === "mouse" ? -5 : 0}) }));
    });
  }

  function mulus(){
    if (!ada("Lenis") || hemat) return;
    lenis = new Lenis({duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true});
    if (ada("gsap") && ada("ScrollTrigger")) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const putar = t => { lenis.raf(t); requestAnimationFrame(putar) };
      requestAnimationFrame(putar);
    }
  }

  function jaring(){
    const box = document.getElementById("vantaHero");
    if (!box || !ada("VANTA") || !ada("THREE") || hemat) return;
    const kecil = innerWidth < 700;
    const buat = () => {
      if (vanta) return;
      vanta = VANTA.NET({
        el: box, mouseControls: false, touchControls: false, gyroControls: false, minHeight: 100, minWidth: 100, scale: 1, scaleMobile: 1,
        color: 0x22d3ff, backgroundColor: 0x04102a, backgroundAlpha: 0, points: kecil ? 7 : 11, maxDistance: kecil ? 18 : 22, spacing: kecil ? 18 : 16, showDots: true
      });
    };
    const hapus = () => { if (vanta) { vanta.destroy(); vanta = null } };
    new IntersectionObserver(es => es.forEach(e => (e.isIntersecting && document.getElementById("beranda").classList.contains("aktif")) ? buat() : hapus()), {threshold: .05}).observe(box);
  }

  function animasiFitur(){
    const w = document.getElementById("lottieFitur");
    if (!w) return;
    if (!ada("lottie")) { w.style.display = "none"; return }
    let a;
    try { a = lottie.loadAnimation({container: w, renderer: "svg", loop: true, autoplay: false, animationData: LOTTIE_FITUR, rendererSettings: {preserveAspectRatio: "xMidYMid meet"}}) }
    catch (e) { w.style.display = "none"; return }
    a.setSpeed(.7);
    if (hemat) { a.goToAndStop(0, true); return }
    new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? a.play() : a.pause()), {threshold: .1}).observe(w);
  }

  function mulai(){
    if (jalan) return;
    jalan = true;
    if (ada("gsap") && ada("ScrollTrigger")) gsap.registerPlugin(ScrollTrigger);
    if (ada("Motion")) { motionOk = true; document.documentElement.classList.add("motion-on"); hover() }
    mulus(); jaring(); judul(); animasiFitur();
    kartu(document.getElementById("games"), "games:" + jenis);
    kartu(document.getElementById("rekom"), "rekom");
    kartu(document.getElementById("populer"), "populer");
    kartu(document.getElementById("fiturGrid"), "fitur");
    segarkan();
  }
  function cek(){ if (muat && window.tmLoaderSelesai) mulai() }
  function segarkan(){
    clearTimeout(tunda);
    tunda = setTimeout(() => { if (ada("ScrollTrigger") && jalan) ScrollTrigger.refresh() }, 250);
  }
  if (!muat) addEventListener("load", () => { muat = true; cek() });
  addEventListener("tmsiap", cek);
  cek();

  return {
    kartu, segarkan,
    kunci: b => { if (lenis) b ? lenis.stop() : lenis.start() },
    ke: y => { if (lenis) lenis.scrollTo(y, {immediate: true}); else scrollTo(0, y) },
    gulir: (el, o) => {
      if (!el) return;
      if (lenis) lenis.scrollTo(el, {offset: o.tengah ? -(innerHeight - el.offsetHeight) / 2 : -10, immediate: !!o.langsung, duration: 1.1});
      else el.scrollIntoView({behavior: o.langsung ? "auto" : "smooth", block: o.tengah ? "center" : "start"});
    }
  };
})();


function setelan(){ return Object.assign({anim: true, notif: true, otomatis: true}, baca("setelan", {})) }
function simpanSet(k, v){ const s = setelan(); s[k] = v; simpan("setelan", s); terapkanSet() }
function terapkanSet(){ document.documentElement.classList.toggle("tanpa-anim", setelan().anim === false) }
terapkanSet();
Object.assign(IC, {
  home: '<path d="M3 11l9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  logout: '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  next: '<path d="M9 6l6 6-6 6"/>'
});

const NAV = (() => {
  const wadah = $("nvWadah"), kaca = $("nvKaca"), tepi = $("nvTepi"), bay = $("nvBayangD"), gel = $("nvGel");
  const items = [...wadah.querySelectorAll(".nv-item")];
  const H = 62, TOP = 38, R = 31, WN = 46, DM = 20, BR = 26, GAP = 3;
  const hemat = matchMedia("(prefers-reduced-motion: reduce)").matches || setelan().anim === false;
  let W = 0, pusat = [], cx = 0, dalam = 1, target = 0, tdalam = 1, v = 0, vd = 0, aktif = -1, raf = 0, terakhir = 0;

  function ukur(){
    W = wadah.clientWidth;
    const lo = R + WN * .62, hi = W - R - WN * .62;
    pusat = items.map((_, i) => lo + (hi - lo) * i / (items.length - 1));
    items.forEach((el, i) => { el.style.left = (pusat[i] - 28) + "px" });
    ["nvBayang", "nvGaris"].forEach(id => { const s = $(id); s.setAttribute("width", W); s.setAttribute("height", H + TOP + 2); s.setAttribute("viewBox", `0 0 ${W} ${H + TOP + 2}`) });
  }
  function busur(x){
    if (x < R) return R - Math.sqrt(Math.max(0, R * R - (R - x) * (R - x)));
    if (x > W - R) return R - Math.sqrt(Math.max(0, R * R - (x - (W - R)) * (x - (W - R))));
    return 0;
  }
  function bentuk(c, k){
    const atas = [], bawah = [], s = 3;
    for (let x = 0; x <= W + .01; x += s) {
      const xx = Math.min(W, x), t = (xx - c) / WN;
      let y = busur(xx); if (Math.abs(t) < 1) y += DM * k * (.5 + .5 * Math.cos(Math.PI * t));
      atas.push(xx.toFixed(1) + " " + (TOP + y).toFixed(1));
      bawah.push(xx.toFixed(1) + " " + (TOP + H - busur(xx)).toFixed(1));
    }
    return "M" + atas.join("L") + "L" + bawah.reverse().join("L") + "Z";
  }
  function gambar(){
    const k = Math.max(0, Math.min(1.12, dalam)), d = bentuk(cx, k);
    kaca.style.clipPath = 'path("' + d + '")';
    tepi.setAttribute("d", d); bay.setAttribute("d", d);
    const yc = TOP + DM * k - BR - GAP, sx = 1 + Math.min(.18, Math.abs(v) / 2600), sy = 1 - Math.min(.1, Math.abs(v) / 4200);
    gel.style.transform = `translate3d(${cx - BR}px,${yc - BR}px,0) scale(${sx},${sy})`;
    gel.style.opacity = Math.min(1, k * 1.5);
  }
  function putar(t){
    const dt = Math.min(.034, (t - terakhir) / 1000 || .016); terakhir = t;
    const kk = 190, c = 2 * Math.sqrt(kk) * .78;
    v += (kk * (target - cx) - c * v) * dt; cx += v * dt;
    vd += (kk * (tdalam - dalam) - c * vd) * dt; dalam += vd * dt;
    gambar();
    if (Math.abs(v) < .06 && Math.abs(target - cx) < .06 && Math.abs(vd) < .002 && Math.abs(tdalam - dalam) < .002) { cx = target; v = 0; dalam = tdalam; vd = 0; gambar(); raf = 0; return }
    raf = requestAnimationFrame(putar);
  }
  function set(h){
    const i = items.findIndex(a => a.dataset.h === h);
    items.forEach((el, n) => el.classList.toggle("on", n === i));
    if (!W) ukur();
    const awal = aktif === -1;
    if (i >= 0) {
      target = pusat[i]; tdalam = 1;
      if (i !== aktif) { gel.innerHTML = items[i].querySelector("svg").outerHTML; gel.classList.remove("pop"); void gel.offsetWidth; gel.classList.add("pop") }
    } else tdalam = 0;
    aktif = i;
    if (awal || hemat) { cx = target; dalam = tdalam; v = vd = 0; gambar(); return }
    if (!raf) { terakhir = performance.now(); raf = requestAnimationFrame(putar) }
  }
  if (window.ResizeObserver) new ResizeObserver(() => { const lama = W; ukur(); if (W !== lama) { cx = target = pusat[Math.max(0, aktif)] ; gambar() } }).observe(wadah);
  ukur();
  return {set};
})();

const SB = (() => {
  const el = $("sb"), tirai = $("sbTirai"), pembuka = $("sbBuka"), isian = $("sbCari"), sorot = $("sbSorot"), menu = el.querySelector(".sb-menu");
  const items = [...el.querySelectorAll(".sb-item")];
  const desk = () => matchMedia("(min-width:1024px)").matches;
  let lebar = false, tampil = false, aktifH = "beranda";
  const tip = document.createElement("div");
  tip.className = "sb-tip"; document.body.appendChild(tip);
  const itemAktif = () => items.find(a => a.dataset.sb === aktifH) || null;
  function taruhSorot(item){
    if (!item) { sorot.style.opacity = "0"; return }
    sorot.style.height = item.offsetHeight + "px";
    sorot.style.transform = "translateY(" + item.offsetTop + "px)";
    sorot.style.opacity = "1";
  }
  function nyala(item){ items.forEach(a => a.classList.toggle("hot", a === item)); taruhSorot(item) }
  function profil(){
    const s = baca("sesi", null), ur = baca("users", {})[s] || {}, nama = ur.nama || (s ? String(s) : "");
    $("sbAv").innerHTML = s ? esc(nama[0].toUpperCase()) : ic("user");
    $("sbNama").textContent = s ? nama : "Tamu";
    $("sbKet").textContent = s ? (ur.username ? "@" + ur.username : String(s).includes("@") ? String(s) : "Akun TM SHOP") : "Masuk atau daftar";
  }
  function terapkan(){
    const mobil = !desk();
    el.classList.toggle("lebar", lebar);
    el.classList.toggle("tampil", tampil && mobil);
    tirai.classList.toggle("tampil", tampil && mobil);
    pembuka.setAttribute("aria-expanded", String(mobil ? tampil : lebar));
    el.setAttribute("aria-hidden", String(mobil && !tampil));
    document.body.classList.toggle("sb-kunci", tampil && mobil);
    EFEK.kunci(tampil && mobil);
    tip.classList.remove("tampil");
    profil();
    requestAnimationFrame(() => nyala(itemAktif()));
  }
  function buka_(){ lebar = true; tampil = true; terapkan() }
  function tutup_(){ if (!lebar && !tampil) return; lebar = false; tampil = false; terapkan() }
  function aktif(h){
    aktifH = h;
    items.forEach(a => a.classList.toggle("on", a.dataset.sb === h));
    nyala(itemAktif());
  }
  function badge(){
    const n = baca("trx", []).filter(t => status(t)[1] === "kuning").length, p = Object.keys(PROMO).length;
    const pasang = (id, v) => { const b = $(id); b.hidden = !v; b.textContent = v || "" };
    pasang("sbBdRiwayat", n); pasang("sbBdPromo", p);
  }
  function tampilTip(a){
    if (lebar || !desk()) return;
    const r = a.getBoundingClientRect();
    tip.textContent = a.querySelector(".sb-tx").textContent;
    tip.style.left = (r.right + 14) + "px"; tip.style.top = (r.top + r.height / 2) + "px";
    tip.classList.add("tampil");
  }
  items.forEach(a => {
    a.tabIndex = 0; a.setAttribute("role", "link");
    a.addEventListener("pointerenter", e => { if (e.pointerType === "touch") return; nyala(a); tampilTip(a) });
    a.addEventListener("pointerleave", () => tip.classList.remove("tampil"));
    a.addEventListener("pointerdown", () => nyala(a));
    a.addEventListener("focus", () => nyala(a));
    a.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); a.click() } });
  });
  menu.addEventListener("pointerleave", () => nyala(itemAktif()));
  menu.addEventListener("focusout", e => { if (!menu.contains(e.relatedTarget)) nyala(itemAktif()) });
  $("sbToggle").onclick = () => { if (desk()) { lebar = !lebar; terapkan() } else tutup_() };
  $("sbKembali").onclick = tutup_;
  $("sbSetelan").onclick = () => buka("setelan");
  $("sbProfil").onclick = () => buka("akun");
  $("sbLogo").onclick = () => { if (desk() && !lebar) buka_() };
  $("sbCariBox").addEventListener("click", () => { if (!lebar) { buka_(); setTimeout(() => isian.focus(), 320) } });
  menu.addEventListener("click", e => { const a = e.target.closest("a[data-sb]"); if (a) buka(a.dataset.sb) });
  isian.addEventListener("input", () => { buka("beranda"); $("cariBox").hidden = false; $("kotakCari").value = isian.value; cariInput() });
  isian.addEventListener("keydown", e => { if (e.key === "Enter") { tutup_(); isian.blur(); EFEK.gulir($("games"), {}) } });
  tirai.onclick = tutup_;
  addEventListener("keydown", e => { if (e.key === "Escape") tutup_() });
  addEventListener("pointerdown", e => { if (lebar && desk() && !el.contains(e.target) && !pembuka.contains(e.target)) tutup_() });
  addEventListener("resize", () => { if (desk()) tampil = false; terapkan() });
  addEventListener("tmakun", profil);
  terapkan(); badge(); setInterval(badge, 20000);
  return {buka: buka_, tutup: tutup_, aktif, badge, profil};
})();
NAV.set("beranda");

function gambarSetelan(){
  const s = setelan(), sesi = baca("sesi", null), ur = baca("users", {})[sesi] || {}, nm = ur.nama || (sesi ? String(sesi) : "");
  const sakelar = (k, judul, ket) => `<label class="st-baris"><span><b>${judul}</b><small>${ket}</small></span><input type="checkbox" ${s[k] ? "checked" : ""} onchange="simpanSet('${k}', this.checked)"><i class="sakelar"></i></label>`;
  const baris = (ik, judul, ket, aksi, kanan = "") => `<button type="button" class="st-baris" onclick="${aksi}">${ic(ik)}<span><b>${judul}</b>${ket ? `<small>${ket}</small>` : ""}</span>${kanan || ic("next")}</button>`;
  $("setelan").innerHTML = `<div class="jdl"><span class="jdl-ik">${ic("gear")}</span><div><h2>Pengaturan</h2><small>Atur akun dan tampilan website</small></div></div>
  <section class="st-grup"><h3>Akun</h3><div class="st-kotak">${sesi
    ? `<div class="st-akun"><span class="pf-av">${esc(nm[0].toUpperCase())}</span><div><b>${esc(nm)}</b>${ur.username ? `<small>@${esc(ur.username)}</small>` : ""}${String(sesi).includes("@") ? `<small>${esc(sesi)}</small>` : ""}${ur.hp ? `<small>${esc(ur.dial || "+62")} ${esc(ur.hp)}</small>` : ""}</div></div>`
    : `<div class="st-masuk"><span>Kamu belum masuk.</span><button type="button" class="st-tombol" onclick="buka('akun')">Masuk</button></div>`}</div></section>
  <section class="st-grup"><h3>Tampilan</h3><div class="st-kotak">${sakelar("anim", "Animasi dan efek", "Matikan untuk menghemat baterai. Efek latar dan scroll halus berlaku setelah halaman dimuat ulang.")}</div></section>
  <section class="st-grup"><h3>Notifikasi</h3><div class="st-kotak">${sakelar("notif", "Notifikasi pesanan", "Kabar status pembayaran dan pesananmu.")}</div></section>
  <section class="st-grup"><h3>Umum</h3><div class="st-kotak">
    ${sakelar("otomatis", "Isi data pembeli otomatis", "Email dan nomor dari akunmu terisi saat membeli.")}
    <div class="st-baris">${ic("globe")}<span><b>Bahasa dan mata uang</b><small>Indonesia, Rupiah (IDR)</small></span></div>
    ${baris("trash", "Hapus riwayat transaksi", "Hanya menghapus data di perangkat ini.", "konfirmasiHapus()")}
    <a class="st-baris" href="${waLink("Halo admin TM SHOP, saya butuh bantuan.")}" target="_blank" rel="noopener">${ic("headset")}<span><b>Hubungi admin</b><small>Lewat WhatsApp</small></span>${ic("next")}</a>
    ${baris("receipt", "Syarat dan Ketentuan", "", "legal('syarat')")}
    ${baris("shield", "Kebijakan Pribadi", "", "legal('privasi')")}
  </div></section>
  ${sesi ? `<button type="button" class="st-keluar" onclick="keluarSetelan()">${ic("logout")}<span>Keluar</span></button>` : ""}
  <p class="st-versi">TM SHOP versi 1.0</p>`;
}
function konfirmasiHapus(){
  modal(`<b>Hapus riwayat transaksi?</b><p class="abu" style="margin:8px 0 14px">Riwayat di perangkat ini akan dihapus dan tidak bisa dikembalikan.</p><button class="full biru" onclick="hapusRiwayat()">Hapus</button><button class="full" onclick="tutup()">Batal</button>`);
}
function hapusRiwayat(){ simpan("trx", []); tutup(); SB.badge(); kabari("Riwayat transaksi dihapus."); info("Riwayat transaksi sudah dihapus.") }
function keluarSetelan(){ keluar(); gambarSetelan(); info("Kamu sudah keluar dari akun.") }

gambarGame(); gambarMini(); gambarForm(); gambarNom(); gambarPay(); isiPembeli();
muatHarga(); setInterval(muatHarga, 5*60*1000);
if (!baca("notif",[]).length) kabari("Selamat datang! Coba kode promo HEMAT10.");
titik(); cekGagal(); gambarSlider(); muatDB(); setInterval(sinkronStatus, 20000);
setInterval(() => { cekGagal(); if ($("riwayat").classList.contains("aktif") && dilihat) gambarRiwayat() }, 1000);

(function(){
  const baris = (ik, isi) => `<span class="tk"><span class="tk-ik">${ic(ik)}</span>${isi}</span>`;
  const info = [
    baris("bolt", "<b>Proses cepat</b> pesanan diproses otomatis"),
    baris("wallet", "<b>Pembayaran lengkap</b> QRIS, e-wallet, minimarket, bank"),
    baris("receipt", "<b>Harga jelas</b> bonus dan total terlihat sebelum bayar"),
    baris("headset", "<b>Admin siap membantu</b> lewat WhatsApp"),
    baris("shield", "<b>Data aman</b> kami tidak meminta sandi akunmu")
  ];
  const lalu = d => {
    const m = Math.max(0, Math.round((Date.now() - new Date(d).getTime()) / 60000));
    return m < 1 ? "baru saja" : m < 60 ? m + " menit lalu" : m < 1440 ? Math.floor(m / 60) + " jam lalu" : Math.floor(m / 1440) + " hari lalu";
  };
  const pasang = arr => { const h = arr.join(""); $("ticker").innerHTML = h + h };
  pasang(info);
  async function segarkan(){
    if (!DBA() || !DB.terbaru) return;
    const r = await DB.terbaru();
    if (!r || !r.length) return;
    const trx = r.map(x => baris("gamepad", `<b>${esc(x.nama_samar)}</b> top up ${num((x.jumlah || 0) + (x.bonus || 0))} ${esc(x.unit || "")} <b>${esc(x.game)}</b><em>${lalu(x.dibayar)}</em>`));
    pasang(trx.length < 4 ? trx.concat(info) : trx);
  }
  segarkan(); setInterval(segarkan, 60000);
})();

history.replaceState({h:"beranda", id:null}, "");
addEventListener("popstate", e => {
  SB.tutup();
  if ($("modal").style.display === "flex") { tutup(); history.pushState(history.state || {h:"beranda", id:null}, ""); return }
  const st = e.state || {h:"beranda", id:null};
  buka(st.h, st.id, true);
});

function toast(t){ const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.classList.add("ok"), 20); setTimeout(() => { d.classList.remove("ok"); setTimeout(() => d.remove(), 300) }, 1900) }
function salin(t){
  const ok = () => toast("Tersalin: " + t);
  try { navigator.clipboard.writeText(t).then(ok, () => toast("Gagal menyalin")) }
  catch (e) { try { const x = document.createElement("textarea"); x.value = t; document.body.appendChild(x); x.select(); document.execCommand("copy"); x.remove(); ok() } catch (e2) { toast("Gagal menyalin") } }
}
