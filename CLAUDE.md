# News CMS

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Supabase
- Vercel

---

## Goal

Membangun website berita sederhana.

Fitur utama:

- Login Admin
- Dashboard
- CRUD Category
- CRUD Article
- Upload Gambar
- Theme Website
- Homepage
- Detail Artikel
- View Counter (1 device = 1 view)

Target utama adalah aplikasi selesai dan dapat digunakan.

Jangan melakukan over-engineering.

---

## Database

### articles

- id
- category_id
- title
- slug
- excerpt
- thumbnail
- content (jsonb)
- status
- published_at
- created_at
- updated_at

content menggunakan JSON Block.

Contoh:

```json id="2h6m2w"
[
  {
    "type": "heading",
    "props": {
      "text": "Judul"
    }
  },
  {
    "type": "paragraph",
    "props": {
      "text": "Isi artikel"
    }
  }
]
```

---

### categories

- id
- name
- slug
- created_at
- updated_at

---

### themes

- primary_color
- secondary_color
- navbar_color
- footer_color
- font_family
- logo_url

---

### site_settings

- site_name
- site_description
- favicon
- logo

---

### article_views

- article_id
- visitor_id
- viewed_at

Satu device hanya dihitung satu kali.

---

## Storage

Bucket:

```text id="mqhmcl"
media
```

---

## Project Structure

```text id="i49n8g"
app/
components/
lib/
```

Repository:

```text id="ihul29"
repositories/
actions/
supabase/
```

---

## Architecture

Gunakan:

```text id="hh8jgx"
Page

↓

Server Action

↓

Repository

↓

Supabase
```

Jangan query Supabase langsung dari UI.

---

## Coding Rules

- Gunakan TypeScript.
- Gunakan Tailwind.
- Gunakan async/await.
- Gunakan Server Component jika memungkinkan.
- Gunakan Client Component hanya jika membutuhkan state.
- Jangan membuat API Route jika Server Action sudah cukup.
- Jangan menambahkan library yang tidak diperlukan.

---

## Priority

Urutan pengerjaan:

1. Supabase
2. Login
3. Dashboard
4. Category CRUD
5. Article CRUD
6. Upload Media
7. Homepage
8. Detail Artikel
9. Theme
10. View Counter

Fokus menyelesaikan fitur terlebih dahulu, baru lakukan perapihan jika semua fungsi utama sudah berjalan.
