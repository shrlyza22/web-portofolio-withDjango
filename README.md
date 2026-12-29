# Portofolio Sheren Aulia

Web portofolio pribadi yang berisi proyek, riset, dan keahlianku di bidang Software-Defined Networking (SDN), DevOps, dan pengembangan web.

**Buka webnya: [shrlyza-portfolio.vercel.app](https://shrlyza-portfolio.vercel.app/)**

[![Tampilan halaman depan](myporto/static/img/pratinjau.jpg)](https://shrlyza-portfolio.vercel.app/)

## Yang bisa dicoba

- Keahlian yang bisa diseret dan dilempar.
- Tanaman yang tumbuh kalau disiram.
- Ubu, ubur-ubur yang memandu dari satu bagian ke bagian berikutnya.

## Teknologi

- Django 4.2 untuk template halaman
- django-distill untuk mengubahnya menjadi situs statis
- Tailwind CSS dan Alpine.js untuk tampilan
- Matter.js untuk efek fisika di bagian keahlian
- Vercel untuk hosting

## Menjalankan di komputer sendiri

Butuh Python 3.10 atau lebih baru.

```bash
git clone https://github.com/shrlyza22/web-portofolio-withDjango.git
cd web-portofolio-withDjango
python -m venv venv
venv\Scripts\activate        # Linux atau macOS: source venv/bin/activate
pip install -r requirements.txt
python manage.py runserver
```

Lalu buka http://127.0.0.1:8000. Kalau memakai Docker, cukup jalankan `docker compose up`.

## Susunan folder

| Folder | Isi |
| --- | --- |
| `myporto/templates/` | Isi halaman, satu file untuk tiap bagian |
| `myporto/static/` | CSS, JavaScript, gambar, CV, dan portofolio PDF |
| `docs/` | Hasil build yang ditayangkan di Vercel |

## Memperbarui web

1. Ubah isi di `myporto/`.
2. Kalau menambah class Tailwind baru, bangun ulang CSS-nya (butuh Node.js):
   `npx tailwindcss@3 -c tailwind/tailwind.config.js -i tailwind/input.css -o myporto/static/tailwind.css --minify`
3. Di Windows, jalankan `deploy.bat` untuk membangun ulang folder `docs/`.
4. Commit, lalu push ke `main`. Vercel memperbarui web secara otomatis.

## Kontak

[LinkedIn](https://www.linkedin.com/in/shrlyza/) | [GitHub](https://github.com/shrlyza22)
