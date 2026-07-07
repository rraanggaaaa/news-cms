-- ============================================
-- TABLES
-- ============================================

create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table articles (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete set null,
  title text not null,
  slug text not null unique,
  excerpt text,
  thumbnail text,
  content jsonb default '[]'::jsonb,
  status text default 'draft',
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table themes (
  id uuid primary key default gen_random_uuid(),
  primary_color text default '#0f172a',
  secondary_color text default '#0891b2',
  navbar_color text default '#ffffff',
  footer_color text default '#f8fafc',
  font_family text default 'Inter',
  logo_url text
);

create table site_settings (
  id uuid primary key default gen_random_uuid(),
  site_name text default 'News CMS',
  site_description text default 'CMS berita sederhana',
  favicon text,
  logo text
);

create table article_views (
  article_id uuid references articles(id) on delete cascade,
  visitor_id text not null,
  viewed_at timestamptz default now(),
  primary key (article_id, visitor_id)
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

alter table categories enable row level security;
alter table articles enable row level security;
alter table site_settings enable row level security;
alter table article_views enable row level security;

create policy categories_read_all
  on categories for select using (true);

create policy categories_write_all
  on categories for insert with check (true);

create policy categories_update_all
  on categories for update using (true) with check (true);

create policy categories_delete_all
  on categories for delete using (true);

create policy articles_read_all
  on articles for select using (true);

create policy articles_write_all
  on articles for insert with check (true);

create policy articles_update_all
  on articles for update using (true) with check (true);

create policy articles_delete_all
  on articles for delete using (true);

create policy site_settings_read_all
  on site_settings for select using (true);

create policy site_settings_write_all
  on site_settings for insert with check (true);

create policy site_settings_update_all
  on site_settings for update using (true) with check (true);

create policy site_settings_delete_all
  on site_settings for delete using (true);

create policy article_views_read_all
  on article_views for select using (true);

create policy article_views_insert_all
  on article_views for insert with check (true);

create policy article_views_update_all
  on article_views for update using (true) with check (true);

create policy article_views_delete_all
  on article_views for delete using (true);

-- ============================================
-- SEEDER
-- ============================================

-- Seed Categories
insert into categories (id, name, slug) values
  (gen_random_uuid(), 'Teknologi', 'teknologi'),
  (gen_random_uuid(), 'Bisnis', 'bisnis'),
  (gen_random_uuid(), 'Kesehatan', 'kesehatan'),
  (gen_random_uuid(), 'Pendidikan', 'pendidikan'),
  (gen_random_uuid(), 'Olahraga', 'olahraga'),
  (gen_random_uuid(), 'Hiburan', 'hiburan'),
  (gen_random_uuid(), 'Gaya Hidup', 'gaya-hidup'),
  (gen_random_uuid(), 'Politik', 'politik');

-- Seed Themes
insert into themes (id, primary_color, secondary_color, navbar_color, footer_color, font_family)
values (
  gen_random_uuid(),
  '#0f172a',
  '#0891b2',
  '#ffffff',
  '#f8fafc',
  'Inter'
);

-- Seed Site Settings
insert into site_settings (id, site_name, site_description)
values (
  gen_random_uuid(),
  'News CMS',
  'Platform berita modern dengan Next.js dan Supabase'
);

-- Seed Articles
insert into articles (
  id,
  category_id,
  title,
  slug,
  excerpt,
  thumbnail,
  content,
  status,
  published_at
) values
(
  gen_random_uuid(),
  (select id from categories where slug = 'teknologi'),
  'Revolusi AI di Dunia Pendidikan',
  'revolusi-ai-di-dunia-pendidikan',
  'Bagaimana kecerdasan buatan mengubah cara kita belajar dan mengajar di era digital.',
  'https://images.unsplash.com/photo-1677442136019-21780ecad995',
  '[
    {"type": "paragraph", "props": {"text": "Kecerdasan buatan (AI) telah membawa perubahan signifikan dalam berbagai sektor, termasuk pendidikan. Teknologi ini membuka peluang baru untuk personalisasi pembelajaran, analisis data siswa, dan pengembangan kurikulum yang lebih adaptif."}},
    {"type": "heading", "props": {"text": "Personalisasi Pembelajaran"}},
    {"type": "paragraph", "props": {"text": "Dengan AI, setiap siswa dapat mendapatkan pengalaman belajar yang disesuaikan dengan kecepatan dan gaya belajar mereka masing-masing. Sistem AI dapat menganalisis kekuatan dan kelemahan siswa untuk memberikan rekomendasi materi yang tepat."}},
    {"type": "image", "props": {"url": "https://images.unsplash.com/photo-1509062522246-3755977927d7"}},
    {"type": "heading", "props": {"text": "Tantangan dan Peluang"}},
    {"type": "paragraph", "props": {"text": "Meskipun menjanjikan, implementasi AI di pendidikan juga menghadapi tantangan seperti kesenjangan digital, privasi data, dan kebutuhan pelatihan guru. Namun, dengan pendekatan yang tepat, AI dapat menjadi alat yang powerful untuk meningkatkan kualitas pendidikan."}}
  ]'::jsonb,
  'published',
  '2026-01-15 08:00:00+00'
),
(
  gen_random_uuid(),
  (select id from categories where slug = 'bisnis'),
  'Startup Lokal yang Mendunia',
  'startup-lokal-yang-mendunia',
  'Kisah sukses startup Indonesia yang berhasil menembus pasar global.',
  'https://images.unsplash.com/photo-1559136555-9303baea8ebd',
  '[
    {"type": "paragraph", "props": {"text": "Ekonomi digital Indonesia terus berkembang pesat. Banyak startup lokal yang tidak hanya sukses di dalam negeri tetapi juga mampu bersaing di pasar internasional."}},
    {"type": "heading", "props": {"text": "Faktor Kesuksesan"}},
    {"type": "paragraph", "props": {"text": "Inovasi, adaptasi terhadap pasar lokal, dan pemahaman mendalam tentang kebutuhan konsumen menjadi kunci utama kesuksesan startup Indonesia di kancah global."}},
    {"type": "image", "props": {"url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71"}},
    {"type": "paragraph", "props": {"text": "Dengan dukungan ekosistem yang semakin matang, semakin banyak startup Indonesia yang siap go global dan membawa nama bangsa di kancah internasional."}}
  ]'::jsonb,
  'published',
  '2026-01-12 10:30:00+00'
),
(
  gen_random_uuid(),
  (select id from categories where slug = 'kesehatan'),
  'Makanan Sehat untuk Anak',
  'makanan-sehat-untuk-anak',
  'Panduan memilih makanan bergizi yang disukai anak-anak untuk tumbuh kembang optimal.',
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352',
  '[
    {"type": "paragraph", "props": {"text": "Nutrisi yang baik sangat penting untuk pertumbuhan dan perkembangan anak. Namun, seringkali sulit bagi orang tua untuk memastikan anak mendapatkan makanan yang sehat dan bergizi seimbang."}},
    {"type": "heading", "props": {"text": "Menu Sehat yang Disukai Anak"}},
    {"type": "paragraph", "props": {"text": "Kuncinya adalah kreativitas dalam penyajian. Dengan membuat makanan terlihat menarik dan melibatkan anak dalam proses memasak, mereka akan lebih tertarik untuk mencoba makanan sehat."}},
    {"type": "image", "props": {"url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"}},
    {"type": "paragraph", "props": {"text": "Jangan lupa untuk memperhatikan variasi makanan, porsi yang sesuai, dan jadwal makan yang teratur untuk mendukung pertumbuhan optimal anak-anak Anda."}}
  ]'::jsonb,
  'published',
  '2026-01-10 14:15:00+00'
),
(
  gen_random_uuid(),
  (select id from categories where slug = 'olahraga'),
  'Olahraga dan Kesehatan Mental',
  'olahraga-dan-kesehatan-mental',
  'Hubungan antara aktivitas fisik dengan kesejahteraan mental dan emosional.',
  'https://images.unsplash.com/photo-1518611012118-696072aa579a',
  '[
    {"type": "paragraph", "props": {"text": "Olahraga tidak hanya bermanfaat untuk kesehatan fisik, tetapi juga memiliki dampak positif yang signifikan terhadap kesehatan mental."}},
    {"type": "heading", "props": {"text": "Manfaat Olahraga untuk Mental"}},
    {"type": "paragraph", "props": {"text": "Aktivitas fisik teratur dapat mengurangi stres, kecemasan, dan depresi. Olahraga juga meningkatkan produksi endorfin yang dikenal sebagai ''hormon bahagia''."}},
    {"type": "image", "props": {"url": "https://images.unsplash.com/photo-1538805060514-97d9cc17730c"}},
    {"type": "paragraph", "props": {"text": "Mulailah dengan aktivitas sederhana seperti berjalan kaki 30 menit sehari, dan secara bertahap tingkatkan intensitas untuk mendapatkan manfaat maksimal bagi kesehatan mental Anda."}}
  ]'::jsonb,
  'published',
  '2026-01-08 09:00:00+00'
),
(
  gen_random_uuid(),
  (select id from categories where slug = 'pendidikan'),
  'Tips Belajar Efektif di Era Digital',
  'tips-belajar-efektif-di-era-digital',
  'Strategi belajar modern untuk menghadapi tantangan pendidikan di era digital.',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b',
  '[
    {"type": "paragraph", "props": {"text": "Era digital membawa perubahan besar dalam cara kita belajar. Akses informasi yang tak terbatas dan berbagai platform pembelajaran online menjadi peluang sekaligus tantangan."}},
    {"type": "heading", "props": {"text": "Strategi Belajar Digital"}},
    {"type": "paragraph", "props": {"text": "Gunakan teknologi untuk mendukung proses belajar, bukan sebagai distraksi. Manfaatkan aplikasi pembelajaran, video tutorial, dan sumber daya online lainnya dengan bijak."}},
    {"type": "image", "props": {"url": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173"}},
    {"type": "paragraph", "props": {"text": "Jangan lupa untuk tetap menjaga keseimbangan antara belajar online dan interaksi sosial langsung untuk pengalaman belajar yang holistik."}}
  ]'::jsonb,
  'published',
  '2026-01-05 11:45:00+00'
),
(
  gen_random_uuid(),
  (select id from categories where slug = 'hiburan'),
  'Film Terbaik 2026 yang Wajib Ditonton',
  'film-terbaik-2026-yang-wajib-ditonton',
  'Rekomendasi film-film terbaik tahun 2026 dari berbagai genre.',
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1',
  '[
    {"type": "paragraph", "props": {"text": "Industri film tahun 2026 menghadirkan berbagai karya menarik dari seluruh dunia. Dari film aksi spektakuler hingga drama yang menyentuh hati, berikut rekomendasi film terbaik tahun ini."}},
    {"type": "heading", "props": {"text": "Film Aksi"}},
    {"type": "paragraph", "props": {"text": "Beberapa film aksi berhasil memukau penonton dengan visual efek yang memukau dan cerita yang mendebarkan. Tidak hanya mengandalkan aksi, film-film ini juga memiliki kedalaman cerita yang patut diacungi jempol."}},
    {"type": "image", "props": {"url": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"}},
    {"type": "heading", "props": {"text": "Film Drama"}},
    {"type": "paragraph", "props": {"text": "Genre drama juga tidak kalah menarik dengan penggambaran kehidupan yang realistis dan akting yang memukau dari para pemainnya. Film-film ini berhasil menyentuh hati dan memberikan pesan moral yang mendalam."}}
  ]'::jsonb,
  'published',
  '2026-01-18 13:00:00+00'
),
(
  gen_random_uuid(),
  (select id from categories where slug = 'gaya-hidup'),
  'Tren Gaya Hidup Minimalis 2026',
  'tren-gaya-hidup-minimalis-2026',
  'Bagaimana gaya hidup minimalis menjadi pilihan banyak orang di tahun 2026.',
  'https://images.unsplash.com/photo-1484100356142-db6ab6244067',
  '[
    {"type": "paragraph", "props": {"text": "Gaya hidup minimalis semakin populer di kalangan masyarakat urban. Konsep ''less is more'' menjadi filosofi yang diterapkan dalam berbagai aspek kehidupan."}},
    {"type": "heading", "props": {"text": "Manfaat Gaya Hidup Minimalis"}},
    {"type": "paragraph", "props": {"text": "Dengan mengurangi kepemilikan barang yang tidak perlu, seseorang dapat mengurangi stres, menghemat pengeluaran, dan lebih fokus pada hal-hal yang benar-benar penting dalam hidup."}},
    {"type": "image", "props": {"url": "https://images.unsplash.com/photo-1489274495757-95c7c837b101"}},
    {"type": "paragraph", "props": {"text": "Mulailah dengan decluttering ruang hidup Anda secara bertahap. Pilih barang-barang yang benar-benar memberikan nilai dan kebahagiaan dalam hidup Anda."}}
  ]'::jsonb,
  'published',
  '2026-01-20 16:30:00+00'
),
(
  gen_random_uuid(),
  (select id from categories where slug = 'politik'),
  'Dinamika Politik Global 2026',
  'dinamika-politik-global-2026',
  'Perkembangan politik dunia dan dampaknya terhadap Indonesia.',
  'https://images.unsplash.com/photo-1541872703-74c5e44368f9',
  '[
    {"type": "paragraph", "props": {"text": "Tahun 2026 menjadi tahun yang penuh dengan dinamika politik di berbagai belahan dunia. Perubahan kepemimpinan, kebijakan baru, dan hubungan internasional menjadi sorotan utama."}},
    {"type": "heading", "props": {"text": "Dampak bagi Indonesia"}},
    {"type": "paragraph", "props": {"text": "Sebagai negara dengan posisi strategis, Indonesia turut merasakan dampak dari perubahan politik global. Kerjasama internasional, investasi asing, dan diplomasi menjadi kunci dalam menghadapi tantangan global."}},
    {"type": "image", "props": {"url": "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620"}},
    {"type": "paragraph", "props": {"text": "Masyarakat Indonesia diharapkan dapat mengikuti perkembangan politik global dengan bijak dan kritis, demi masa depan bangsa yang lebih baik."}}
  ]'::jsonb,
  'published',
  '2026-01-22 09:15:00+00'
);