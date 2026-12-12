// @ts-nocheck

const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

const DB = {
  aktif: !!(SUPABASE_URL && SUPABASE_ANON_KEY),

  async _kirim(jalur, {metode = "GET", isi = null} = {}) {
    const kontrol = new AbortController();
    const waktu = setTimeout(() => kontrol.abort(), 10000);
    try {
      const r = await fetch(SUPABASE_URL.replace(/\/+$/, "") + "/rest/v1/" + jalur, {
        method: metode,
        headers: {
          "apikey": SUPABASE_ANON_KEY,
          "Authorization": "Bearer " + SUPABASE_ANON_KEY,
          "Content-Type": "application/json"
        },
        body: isi ? JSON.stringify(isi) : undefined,
        signal: kontrol.signal
      });
      const teks = await r.text();
      let j = null;
      try { j = teks ? JSON.parse(teks) : null } catch (e) { j = null }
      if (!r.ok) {
        const e = new Error((j && (j.message || j.hint)) || ("HTTP " + r.status));
        e.status = r.status;
        throw e;
      }
      return j;
    } finally { clearTimeout(waktu) }
  },

  async produk() {
    try {
      const [games, paket] = await Promise.all([
        this._kirim("game?select=*&aktif=eq.true&order=urutan.asc,nama.asc"),
        this._kirim("paket?select=*&aktif=eq.true&order=urutan.asc,jumlah.asc")
      ]);
      return {games: games || [], paket: paket || []};
    } catch (e) { console.warn("[DB] produk gagal dimuat:", e.message); return null }
  },
  async promo() {
    try { return await this._kirim("promo?select=*&aktif=eq.true") }
    catch (e) { console.warn("[DB] promo gagal dimuat:", e.message); return null }
  },
  async pengaturan() {
    try {
      const baris = await this._kirim("pengaturan?select=kunci,nilai");
      const o = {}; (baris || []).forEach(x => { o[x.kunci] = x.nilai });
      return o;
    } catch (e) { console.warn("[DB] pengaturan gagal dimuat:", e.message); return null }
  },
  async akunDijual() {
    try { return await this._kirim("akun_dijual?select=*&order=dibuat.desc&limit=100") }
    catch (e) { console.warn("[DB] akun dijual gagal dimuat:", e.message); return null }
  },
  async ulasan() {
    try { return await this._kirim("ulasan?select=game,nama_samar,bintang,teks,dibuat&order=dibuat.desc&limit=500") }
    catch (e) { console.warn("[DB] ulasan gagal dimuat:", e.message); return null }
  },

  async buatPesanan(d) {
    try {
      return await this._kirim("rpc/buat_pesanan", {metode: "POST", isi: {
        p_game: d.game, p_paket_id: d.paketId, p_promo: d.kode || "", p_metode: d.pay,
        p_nama_akun: d.nama, p_akun_id: d.akunId || "", p_email: d.email, p_hp: d.hp, p_qty: d.qty || 1
      }});
    } catch (e) { return e.status ? {galat: e.message} : null }
  },
  async kirimUlasan(d) {
    try {
      return await this._kirim("rpc/kirim_ulasan", {metode: "POST", isi: {
        p_order_id: d.orderId, p_bintang: d.bintang, p_teks: d.teks
      }});
    } catch (e) { return e.status ? {galat: e.message} : null }
  },
  async terbaru() {
    try { return await this._kirim("rpc/transaksi_terbaru", {metode: "POST", isi: {}}) }
    catch (e) { return null }
  },
  async statusPesanan(ids) {
    try { return await this._kirim("rpc/status_pesanan", {metode: "POST", isi: {p_ids: ids}}) }
    catch (e) { console.warn("[DB] status pesanan gagal:", e.message); return null }
  }
};
