create table if not exists game (
  nama text primary key,
  penerbit text not null default '',
  unit text not null,
  kategori text not null default 'game' check (kategori in ('game','joki','voucher')),
  field jsonb not null default '["User ID"]'::jsonb,
  rekomendasi boolean not null default false,
  populer boolean not null default false,
  aktif boolean not null default true,
  urutan int not null default 0,
  gambar_url text,
  dibuat timestamptz not null default now()
);

create table if not exists paket (
  id bigint generated always as identity primary key,
  game_nama text not null references game(nama) on update cascade on delete cascade,
  jumlah int not null check (jumlah > 0),
  bonus int not null default 0 check (bonus >= 0),
  harga int not null check (harga > 0),
  aktif boolean not null default true,
  urutan int not null default 0
);
create index if not exists paket_game_idx on paket(game_nama);

create table if not exists promo (
  kode text primary key,
  persen int check (persen between 1 and 100),
  potong int check (potong > 0),
  maks int,
  min_belanja int not null default 0,
  aktif boolean not null default true,
  check (persen is not null or potong is not null)
);

create table if not exists pengaturan (
  kunci text primary key,
  nilai jsonb not null
);

create table if not exists pelanggan (
  id bigint generated always as identity primary key,
  email text unique,
  hp text,
  nama text,
  dibuat timestamptz not null default now(),
  terakhir_order timestamptz
);

create table if not exists pesanan (
  id text primary key,
  game text not null,
  paket_id bigint references paket(id) on delete set null,
  unit text,
  jumlah int,
  bonus int,
  harga int not null,
  diskon int not null default 0,
  total int not null,
  metode text not null,
  kode_promo text,
  akun_id text,
  nama_akun text,
  email text,
  hp text,
  status text not null default 'menunggu' check (status in ('menunggu','lunas','gagal')),
  diulas boolean not null default false,
  dibuat timestamptz not null default now(),
  dibayar timestamptz
);
create index if not exists pesanan_status_idx on pesanan(status, dibuat desc);

create table if not exists ulasan (
  id bigint generated always as identity primary key,
  game text not null,
  nama_samar text not null,
  bintang int not null check (bintang between 1 and 5),
  teks text not null check (char_length(teks) between 3 and 300),
  pesanan_id text unique,
  dibuat timestamptz not null default now()
);
create index if not exists ulasan_game_idx on ulasan(game, dibuat desc);

create table if not exists akun_dijual (
  id bigint generated always as identity primary key,
  judul text not null,
  game text,
  deskripsi text,
  harga int not null check (harga >= 0),
  gambar_url text,
  status text not null default 'tersedia' check (status in ('tersedia','terjual')),
  dibuat timestamptz not null default now()
);

alter table game enable row level security;
alter table paket enable row level security;
alter table promo enable row level security;
alter table pengaturan enable row level security;
alter table pelanggan enable row level security;
alter table pesanan enable row level security;
alter table ulasan enable row level security;
alter table akun_dijual enable row level security;

revoke all on pelanggan, pesanan from anon, authenticated;
revoke insert, update, delete on game, paket, promo, pengaturan, ulasan, akun_dijual from anon, authenticated;

drop policy if exists baca_game on game;
create policy baca_game on game for select to anon, authenticated using (aktif);
drop policy if exists baca_paket on paket;
create policy baca_paket on paket for select to anon, authenticated using (aktif);
drop policy if exists baca_promo on promo;
create policy baca_promo on promo for select to anon, authenticated using (aktif);
drop policy if exists baca_pengaturan on pengaturan;
create policy baca_pengaturan on pengaturan for select to anon, authenticated using (kunci in ('wa_admin','nama_toko'));
drop policy if exists baca_ulasan on ulasan;
create policy baca_ulasan on ulasan for select to anon, authenticated using (true);
drop policy if exists baca_akun_dijual on akun_dijual;
create policy baca_akun_dijual on akun_dijual for select to anon, authenticated using (true);

drop function if exists buat_pesanan(text,bigint,text,text,text,text,text,text);
create or replace function buat_pesanan(
  p_game text, p_paket_id bigint, p_promo text, p_metode text,
  p_nama_akun text, p_akun_id text, p_email text, p_hp text, p_qty int default 1
) returns json
language plpgsql security definer set search_path = public as $$
declare
  v_paket paket%rowtype;
  v_promo promo%rowtype;
  v_harga int;
  v_diskon int := 0;
  v_id text;
begin
  if p_qty is null or p_qty not between 1 and 99 then raise exception 'Jumlah pembelian harus 1 sampai 99'; end if;
  select * into v_paket from paket where id = p_paket_id and game_nama = p_game and aktif;
  if not found then raise exception 'Paket tidak ditemukan'; end if;
  if not exists (select 1 from game where nama = p_game and aktif) then raise exception 'Produk tidak tersedia'; end if;
  if p_metode is null or char_length(p_metode) > 40 then raise exception 'Metode pembayaran tidak valid'; end if;
  if p_email is null or p_email !~* '^[^\s@]+@gmail\.com$' then raise exception 'Gmail tidak valid'; end if;
  if p_hp is null or p_hp !~ '^08[0-9]{8,11}$' then raise exception 'Nomor telepon tidak valid'; end if;
  if coalesce(char_length(p_akun_id),0) > 120 or coalesce(char_length(p_nama_akun),0) > 80 then raise exception 'Data akun terlalu panjang'; end if;

  v_harga := v_paket.harga * p_qty;
  if coalesce(p_promo,'') <> '' then
    select * into v_promo from promo where kode = upper(trim(p_promo)) and aktif;
    if found and v_harga >= v_promo.min_belanja then
      v_diskon := coalesce(v_promo.potong, least(round(v_harga * v_promo.persen / 100.0)::int, coalesce(v_promo.maks, 2147483647)));
      if v_diskon > v_harga then v_diskon := v_harga; end if;
    end if;
  end if;

  v_id := 'TM' || to_char(now() at time zone 'Asia/Jakarta','YYMMDD') || upper(substr(md5(random()::text || clock_timestamp()::text),1,6));
  insert into pesanan(id, game, paket_id, unit, jumlah, bonus, harga, diskon, total, metode, kode_promo, akun_id, nama_akun, email, hp)
  values (v_id, p_game, v_paket.id, (select unit from game where nama = p_game), v_paket.jumlah * p_qty, v_paket.bonus * p_qty,
          v_harga, v_diskon, v_harga - v_diskon, p_metode, nullif(upper(trim(p_promo)),''), p_akun_id, p_nama_akun, lower(p_email), p_hp);

  insert into pelanggan(email, hp, nama, terakhir_order) values (lower(p_email), p_hp, p_nama_akun, now())
  on conflict (email) do update set hp = excluded.hp, nama = excluded.nama, terakhir_order = now();

  return json_build_object('id', v_id, 'harga', v_harga, 'diskon', v_diskon, 'total', v_harga - v_diskon, 'dibuat', now());
end $$;

create or replace function kirim_ulasan(p_order_id text, p_bintang int, p_teks text)
returns json
language plpgsql security definer set search_path = public as $$
declare v pesanan%rowtype;
begin
  select * into v from pesanan where id = p_order_id;
  if not found then raise exception 'Pesanan tidak ditemukan'; end if;
  if v.status <> 'lunas' then raise exception 'Ulasan hanya untuk pesanan yang sudah dibayar'; end if;
  if v.diulas then raise exception 'Pesanan ini sudah diulas'; end if;
  if p_bintang is null or p_bintang not between 1 and 5 then raise exception 'Bintang harus 1 sampai 5'; end if;
  if p_teks is null or char_length(trim(p_teks)) not between 3 and 300 then raise exception 'Ulasan 3 sampai 300 huruf'; end if;
  insert into ulasan(game, nama_samar, bintang, teks, pesanan_id)
  values (v.game, left(coalesce(nullif(v.nama_akun,''),'?'), case when char_length(coalesce(v.nama_akun,'')) > 3 then 3 else 1 end) || '***', p_bintang, trim(p_teks), p_order_id);
  update pesanan set diulas = true where id = p_order_id;
  return json_build_object('ok', true);
end $$;

create or replace function status_pesanan(p_ids text[])
returns table(id text, status text)
language sql security definer set search_path = public as $$
  select p.id, p.status from pesanan p where p.id = any(p_ids[1:50]);
$$;

revoke all on function buat_pesanan(text,bigint,text,text,text,text,text,text,int) from public;
revoke all on function kirim_ulasan(text,int,text) from public;
revoke all on function status_pesanan(text[]) from public;
grant execute on function buat_pesanan(text,bigint,text,text,text,text,text,text,int) to anon, authenticated;
grant execute on function kirim_ulasan(text,int,text) to anon, authenticated;
grant execute on function status_pesanan(text[]) to anon, authenticated;

insert into game(nama, penerbit, unit, kategori, field, rekomendasi, populer, urutan) values
  ('Mobile Legends','Moonton','Diamond','game','["User ID","Zone ID (Server)"]'::jsonb,true,true,1),
  ('Free Fire','Garena','Diamond','game','["Player ID"]'::jsonb,true,true,2),
  ('Roblox','Roblox Corp.','Robux','game','["Username"]'::jsonb,false,true,3),
  ('Honor of Kings','Tencent Games','Token','game','["User ID"]'::jsonb,true,true,4),
  ('Genshin Impact','HoYoverse','Genesis Crystal','game','["UID","Server"]'::jsonb,true,true,5),
  ('Joki Mobile Legends','TM SHOP','Bintang','joki','["User ID","Zone ID (Server)"]'::jsonb,false,false,6)
on conflict (nama) do nothing;

insert into paket(game_nama, jumlah, bonus, harga, urutan)
select * from (values
  ('Mobile Legends',86,0,23000,1),
  ('Mobile Legends',172,0,45000,2),
  ('Mobile Legends',257,0,66000,3),
  ('Mobile Legends',344,0,88000,4),
  ('Mobile Legends',429,0,110000,5),
  ('Mobile Legends',514,0,131000,6),
  ('Mobile Legends',706,46,175000,7),
  ('Mobile Legends',878,46,219000,8),
  ('Mobile Legends',1029,86,260000,9),
  ('Mobile Legends',1716,172,430000,10),
  ('Free Fire',70,0,10000,1),
  ('Free Fire',140,0,19000,2),
  ('Free Fire',355,0,47000,3),
  ('Free Fire',720,0,93000,4),
  ('Free Fire',1450,0,186000,5),
  ('Free Fire',2180,0,279000,6),
  ('Roblox',80,0,16000,1),
  ('Roblox',400,0,79000,2),
  ('Roblox',800,0,159000,3),
  ('Roblox',1700,0,319000,4),
  ('Roblox',4500,0,799000,5),
  ('Honor of Kings',16,0,4000,1),
  ('Honor of Kings',80,0,19000,2),
  ('Honor of Kings',240,0,57000,3),
  ('Honor of Kings',400,0,94000,4),
  ('Honor of Kings',800,0,188000,5),
  ('Honor of Kings',1200,0,280000,6),
  ('Genshin Impact',60,0,16000,1),
  ('Genshin Impact',300,30,79000,2),
  ('Genshin Impact',980,110,249000,3),
  ('Genshin Impact',1980,260,479000,4),
  ('Genshin Impact',3280,600,799000,5),
  ('Joki Mobile Legends',5,0,18000,1),
  ('Joki Mobile Legends',10,0,35000,2),
  ('Joki Mobile Legends',20,0,68000,3),
  ('Joki Mobile Legends',30,0,99000,4),
  ('Joki Mobile Legends',50,0,160000,5),
  ('Joki Mobile Legends',100,0,310000,6)
) as v(game_nama, jumlah, bonus, harga, urutan)
where not exists (select 1 from paket);

insert into promo(kode, persen, potong, maks, min_belanja) values
  ('HEMAT10', 10, null, 20000, 20000),
  ('BARU5000', null, 5000, null, 30000),
  ('GAMEON', 5, null, 50000, 100000)
on conflict (kode) do nothing;

insert into pengaturan(kunci, nilai) values
  ('wa_admin', '"6283121270469"'::jsonb),
  ('nama_toko', '"TM SHOP"'::jsonb)
on conflict (kunci) do nothing;

create or replace function transaksi_terbaru()
returns table(nama_samar text, game text, jumlah int, bonus int, unit text, dibayar timestamptz)
language sql security definer set search_path = public as $$
  select left(coalesce(nullif(nama_akun,''),'?'), case when char_length(coalesce(nama_akun,'')) > 3 then 3 else 1 end) || '***',
         game, jumlah, bonus, unit, coalesce(dibayar, dibuat)
  from pesanan where status = 'lunas' order by coalesce(dibayar, dibuat) desc limit 12;
$$;
revoke all on function transaksi_terbaru() from public;
grant execute on function transaksi_terbaru() to anon, authenticated;
