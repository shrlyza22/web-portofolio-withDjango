// Interaksi halaman. Tanpa JavaScript, semua isi tetap terbaca.
(() => {
    const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => [...el.querySelectorAll(s)];

    // Teks "Tentang" menyala kata demi kata
    const cerita = $('[data-nyala]');
    let kata = [];
    if (cerita && !tenang) {
        cerita.innerHTML = cerita.textContent.trim().split(/\s+/).map(k => `<span>${k}</span>`).join(' ');
        cerita.classList.add('siap');
        kata = $$('span', cerita);
    }

    // Semua efek yang mengikuti scroll, dihitung sekali per frame
    const pita = $('.pita-isi');
    const panel = $$('.panel');
    const bertumpuk = matchMedia('(min-width: 900px) and (min-height: 640px)');
    function saatScroll() {
        if (pita) pita.style.transform = `translateX(${-scrollY * 0.45 % (pita.scrollWidth / 4)}px)`;
        if (kata.length) {
            const r = cerita.getBoundingClientRect();
            const maju = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3);
            kata.forEach((k, i) => k.classList.toggle('nyala', i / kata.length < maju));
        }
        panel.forEach((p, i) => {
            const berikut = panel[i + 1];
            if (!berikut || !bertumpuk.matches) { p.style.scale = ''; return; }
            const jarak = berikut.offsetTop - p.offsetTop;
            const tertutup = Math.min(1, Math.max(0, 1 - jarak / p.offsetHeight));
            p.style.scale = 1 - tertutup * 0.05;
        });
    }
    if (!tenang) {
        let antre = false;
        const minta = () => {
            if (antre) return;
            antre = true;
            requestAnimationFrame(() => { antre = false; saatScroll(); });
        };
        addEventListener('scroll', minta, { passive: true });
        addEventListener('resize', minta);
        saatScroll();
    }

    // Jaringan di hero: logo bisa ditarik, kabel bisa diputus, paket mencari jalan lain
    const panggung = $('.hero-panggung');
    if (panggung) {
        const svg = $('.kabel'), info = $('.info-jaringan'), foto = $('.hero-foto');
        const NS = 'http://www.w3.org/2000/svg';
        const buat = (n, induk, kelas) => { const e = document.createElementNS(NS, n); if (kelas) e.setAttribute('class', kelas); induk.append(e); return e; };
        const lebar = matchMedia('(min-width: 1024px)');
        const simpul = { foto: { nama: 'foto', x: 0, y: 0, vx: 0, vy: 0 } };
        $$('.simpul').forEach((el, i) => { simpul[el.dataset.simpul] = { el, nama: el.dataset.nama, x: 0, y: 0, vx: 0, vy: 0, dorong: i % 2 ? -22 : 30, miring: [-10, 8, 12, -7, 9, -9][i] }; });
        const daftarKabel = [['foto', 'docker'], ['docker', 'git'], ['git', 'esp32'], ['docker', 'esp32'], ['foto', 'esp32'], ['foto', 'laravel'], ['laravel', 'linux'], ['foto', 'python'], ['laravel', 'python']];
        const gKabel = buat('g', svg), gPaket = buat('g', svg);
        const kabel = daftarKabel.map(([a, b]) => {
            const g = buat('g', gKabel), sentuh = buat('path', g, 'sentuh'), garis = buat('path', g, 'garis');
            const k = { a, b, g, sentuh, garis, putus: false };
            sentuh.setAttribute('tabindex', '0');
            sentuh.setAttribute('role', 'button');
            sentuh.addEventListener('click', () => ubah(k));
            sentuh.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ubah(k); } });
            return k;
        });
        const kursor = { x: 0, y: 0 };
        let W = 0, H = 0, paket = [], nyala = false, tampak = false, waktu = 0, tunggu = 0;

        const ada = id => id === 'foto' || lebar.matches || simpul[id].el.dataset.kecil;
        const hidup = k => !k.putus && ada(k.a) && ada(k.b);
        function ukur(langsung) {
            W = panggung.clientWidth; H = panggung.clientHeight;
            for (const id in simpul) {
                const s = simpul[id];
                if (id === 'foto') { s.x = s.rx = W / 2; s.y = s.ry = H - foto.offsetHeight * 0.5; continue; }
                if (!ada(id)) continue;
                const [px, py] = (lebar.matches ? s.el.dataset.besar : s.el.dataset.kecil).split(',').map(Number);
                s.rx = W * px / 100; s.ry = H * py / 100; s.r = s.el.offsetWidth / 2;
                if (langsung) { s.x = s.rx; s.y = s.ry; }
            }
            kabel.forEach(k => { k.g.style.display = ada(k.a) && ada(k.b) ? '' : 'none'; });
            paket.forEach(p => p.el.remove());
            paket = [];
        }
        // Jalur terpendek lewat kabel yang masih tersambung
        function jalur(dari, ke) {
            const asal = { [dari]: null }, antre = [dari];
            while (antre.length) {
                const n = antre.shift();
                if (n === ke) { const j = [n]; while (asal[j[0]]) j.unshift(asal[j[0]]); return j; }
                kabel.forEach(k => {
                    if (!hidup(k)) return;
                    const t = k.a === n ? k.b : k.b === n ? k.a : null;
                    if (t && !(t in asal)) { asal[t] = n; antre.push(t); }
                });
            }
            return null;
        }
        const cari = (a, b) => kabel.find(k => (k.a === a && k.b === b) || (k.a === b && k.b === a));
        const tengah = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + 14 + Math.hypot(a.x - b.x, a.y - b.y) * 0.07 });
        function ubah(k) {
            k.putus = !k.putus;
            k.g.classList.toggle('putus', k.putus);
            for (const id in simpul) if (simpul[id].el && ada(id)) simpul[id].el.classList.toggle('lepas', !jalur('foto', id));
            const terlepas = Object.keys(simpul).filter(id => simpul[id].el && ada(id) && !jalur('foto', id)).map(id => simpul[id].nama);
            info.textContent = terlepas.length ? `${terlepas.join(' dan ')} terputus. Klik kabelnya untuk menyambung lagi.`
                : kabel.some(x => x.putus) ? 'Kabel putus, tapi paketnya menemukan jalan lain.' : 'Semua tersambung lagi.';
            // Paket di kabel yang putus kembali ke simpul terakhir lalu dialihkan
            paket.forEach(p => {
                const sisa = jalur(p.j[p.i], p.j.at(-1));
                const terkena = p.j.slice(p.i).some((n, i, r) => r[i + 1] && !hidup(cari(n, r[i + 1])));
                if (!terkena) return;
                if (!sisa || sisa.length < 2) { p.mati = true; return; }
                p.j = sisa; p.i = 0; p.t = 0;
            });
            gambar();
        }
        function gambar() {
            for (const id in simpul) {
                const s = simpul[id];
                if (s.el && ada(id)) s.el.style.transform = `translate(${s.x - s.r}px, ${s.y - s.r}px) rotate(${s.miring + s.vx * 0.6}deg)`;
            }
            kabel.forEach(k => {
                const a = simpul[k.a], b = simpul[k.b], m = tengah(a, b);
                const utuh = `M${a.x} ${a.y}Q${m.x} ${m.y} ${b.x} ${b.y}`;
                k.sentuh.setAttribute('d', utuh);
                const ujung = (p, q) => `M${p.x} ${p.y}Q${p.x + (q.x - p.x) * 0.3} ${p.y + (q.y - p.y) * 0.3} ${p.x + (q.x - p.x) * 0.36} ${p.y + (q.y - p.y) * 0.36 + 34}`;
                k.garis.setAttribute('d', k.putus ? ujung(a, b) + ujung(b, a) : utuh);
                k.sentuh.setAttribute('aria-label', `${k.putus ? 'Sambungkan' : 'Putuskan'} kabel ${a.nama} ke ${b.nama}`);
            });
            paket.forEach(p => {
                const a = simpul[p.j[p.i]], b = simpul[p.j[p.i + 1]], m = tengah(a, b), t = p.t, u = 1 - t;
                p.el.setAttribute('cx', u * u * a.x + 2 * u * t * m.x + t * t * b.x);
                p.el.setAttribute('cy', u * u * a.y + 2 * u * t * m.y + t * t * b.y);
            });
        }
        function langkah(kini) {
            if (!tampak) { nyala = false; return; }
            const dt = Math.min(0.033, (kini - waktu) / 1000 || 0.016);
            waktu = kini;
            const f = dt * 60;
            for (const id in simpul) {
                const s = simpul[id];
                if (!s.el || !ada(id) || s.pegang) continue;
                s.vx = (s.vx + (s.rx + kursor.x * s.dorong - s.x) * 0.055 * f) * Math.pow(0.86, f);
                s.vy = (s.vy + (s.ry + kursor.y * s.dorong - s.y) * 0.055 * f) * Math.pow(0.86, f);
                s.x += s.vx * f; s.y += s.vy * f;
            }
            tunggu -= dt;
            if (tunggu <= 0 && paket.length < 9) {
                tunggu = 0.45;
                const id = Object.keys(simpul).filter(ada);
                const dari = id[Math.random() * id.length | 0], ke = id[Math.random() * id.length | 0];
                const j = dari !== ke && jalur(dari, ke);
                if (j) { const el = buat('circle', gPaket); el.setAttribute('r', 6); paket.push({ j, i: 0, t: 0, el }); }
            }
            paket = paket.filter(p => {
                const a = simpul[p.j[p.i]], b = simpul[p.j[p.i + 1]];
                p.t += dt * 210 / Math.max(60, Math.hypot(a.x - b.x, a.y - b.y));
                if (p.t >= 1) { p.t = 0; p.i++; }
                if (p.mati || p.i >= p.j.length - 1) { p.el.remove(); return false; }
                return true;
            });
            gambar();
            requestAnimationFrame(langkah);
        }

        for (const id in simpul) {
            const s = simpul[id];
            if (!s.el) continue;
            s.el.addEventListener('pointerdown', e => { s.pegang = { x: e.clientX - s.x, y: e.clientY - s.y }; s.el.setPointerCapture(e.pointerId); });
            s.el.addEventListener('pointermove', e => {
                if (!s.pegang) return;
                const x = e.clientX - s.pegang.x, y = e.clientY - s.pegang.y;
                s.vx = Math.max(-25, Math.min(25, x - s.x)); s.vy = Math.max(-25, Math.min(25, y - s.y));
                s.x = x; s.y = y;
                if (tenang) gambar();
            });
            const lepas = () => { s.pegang = null; if (tenang) { s.x = s.rx; s.y = s.ry; s.vx = 0; gambar(); } };
            s.el.addEventListener('pointerup', lepas);
            s.el.addEventListener('pointercancel', lepas);
        }
        info.hidden = false;
        ukur(true);
        gambar();
        new ResizeObserver(() => { ukur(true); gambar(); }).observe(panggung);
        foto.addEventListener('load', () => { ukur(true); gambar(); });
        if (!tenang) {
            $('.hero').addEventListener('pointermove', e => {
                if (e.pointerType !== 'mouse') return;
                kursor.x = e.clientX / innerWidth - 0.5; kursor.y = e.clientY / innerHeight - 0.5;
            });
            new IntersectionObserver(([e]) => {
                tampak = e.isIntersecting;
                if (tampak && !nyala) { nyala = true; requestAnimationFrame(t => { waktu = t; langkah(t); }); }
            }).observe(panggung);
        }
    }

    // Huruf "Mari terhubung" terangkat di dekat kursor
    const ajakan = $('.ajakan');
    if (ajakan && !tenang) {
        const huruf = $$('.gelombang', ajakan);
        ajakan.addEventListener('pointermove', e => huruf.forEach(h => {
            const r = h.getBoundingClientRect();
            const d = Math.hypot(e.clientX - (r.left + r.width / 2), (e.clientY - (r.top + r.height / 2)) * 0.6);
            h.style.setProperty('--naik', -Math.max(0, 1 - d / 220) * 0.16 + 'em');
        }));
        ajakan.addEventListener('pointerleave', () => huruf.forEach(h => h.style.removeProperty('--naik')));
    }

    // Siram tanaman sampai berbunga
    const tanaman = $('.tanaman');
    if (tanaman) {
        const tombol = $('.siram'), air = $('.air');
        const label = ['Siram tanaman', 'Siram lagi', 'Sedikit lagi', 'Tanam ulang'];
        tombol.addEventListener('click', () => {
            const tahap = (Number(tanaman.dataset.tahap) + 1) % 4;
            tombol.textContent = label[tahap];
            if (tahap === 0 || tenang) { tanaman.dataset.tahap = tahap; return; }
            air.classList.remove('tumpah');
            void tanaman.offsetWidth;
            air.classList.add('tumpah');
            tombol.disabled = true;
            setTimeout(() => { tanaman.dataset.tahap = tahap; tombol.disabled = false; }, 750);
        });
    }

    // Sorot kategori keahlian
    const kategori = $$('.kategori'), keping = $$('.keping');
    kategori.forEach(b => b.addEventListener('click', () => {
        const nyala = b.getAttribute('aria-pressed') !== 'true';
        kategori.forEach(k => k.setAttribute('aria-pressed', k === b && nyala));
        keping.forEach(k => k.classList.toggle('redup', nyala && k.dataset.kategori !== b.dataset.kategori));
    }));

    // Kolam keahlian: keping jatuh dan bisa diseret
    const kolam = $('#kolam');
    if (kolam && window.Matter && !tenang) {
        const { Engine, Bodies, Body, Composite, Constraint } = Matter;
        const mesin = Engine.create({ enableSleeping: true });
        mesin.gravity.y = 1.1;
        let dinding = [], jalan = false, terlihat = false, lalu = 0, L = 0, T = 0;
        const benda = new Map();

        function ukurKolam() {
            L = kolam.clientWidth; T = kolam.clientHeight;
            Composite.remove(mesin.world, dinding);
            const o = { isStatic: true, friction: 0.5 };
            dinding = [
                Bodies.rectangle(L / 2, T + 100, L + 800, 200, o),
                Bodies.rectangle(-100, T / 2 - 1000, 200, T + 3000, o),
                Bodies.rectangle(L + 100, T / 2 - 1000, 200, T + 3000, o),
            ];
            Composite.add(mesin.world, dinding);
        }
        function gambar() {
            benda.forEach((b, el) => {
                el.style.transform = `translate(${b.position.x - b.lebar / 2}px, ${b.position.y - b.tinggi / 2}px) rotate(${b.angle}rad)`;
            });
        }
        function putar(t) {
            if (!terlihat) { jalan = false; return; }
            Engine.update(mesin, Math.min(16.7, t - lalu || 16.7));
            lalu = t;
            gambar();
            requestAnimationFrame(putar);
        }
        const hidupkan = () => { if (!jalan) { jalan = true; requestAnimationFrame(t => { lalu = t; putar(t); }); } };

        function mulai() {
            kolam.classList.add('main');
            $('#petunjuk-keahlian').hidden = false;
            ukurKolam();
            keping.forEach((el, i) => {
                const lebar = el.offsetWidth, tinggi = el.offsetHeight;
                const x = lebar / 2 + 10 + Math.random() * Math.max(0, L - lebar - 20);
                const b = Bodies.rectangle(x, -80 - i * 95, lebar, tinggi, {
                    chamfer: { radius: tinggi / 2 - 1 }, restitution: 0.35, friction: 0.3, frictionAir: 0.012,
                    angle: (Math.random() - 0.5) * 0.9,
                });
                b.lebar = lebar; b.tinggi = tinggi;
                benda.set(el, b);
                Composite.add(mesin.world, b);
                pasangSeret(el, b);
            });
            gambar();
        }
        function pasangSeret(el, b) {
            let tali = null;
            const titik = e => { const r = kolam.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
            el.addEventListener('pointerdown', e => {
                const p = titik(e);
                el.setPointerCapture(e.pointerId);
                el.classList.add('dipegang');
                benda.forEach(x => Matter.Sleeping.set(x, false));
                b.sleepThreshold = Infinity;
                tali = Constraint.create({
                    pointA: p, bodyB: b, length: 0.01, stiffness: 0.12, damping: 0.1,
                    pointB: { x: p.x - b.position.x, y: p.y - b.position.y },
                });
                Composite.add(mesin.world, tali);
            });
            el.addEventListener('pointermove', e => {
                if (!tali) return;
                const p = titik(e);
                tali.pointA.x = Math.min(L, Math.max(0, p.x));
                tali.pointA.y = Math.min(T, p.y);
            });
            const lepas = () => {
                if (!tali) return;
                Composite.remove(mesin.world, tali);
                tali = null;
                b.sleepThreshold = 60;
                el.classList.remove('dipegang');
            };
            el.addEventListener('pointerup', lepas);
            el.addEventListener('pointercancel', lepas);
        }

        new IntersectionObserver(([e]) => {
            terlihat = e.isIntersecting;
            if (!terlihat) return;
            if (!benda.size) mulai();
            hidupkan();
        }, { threshold: 0.15 }).observe(kolam);

        addEventListener('resize', () => {
            if (!benda.size || kolam.clientWidth === L) return;
            ukurKolam();
            benda.forEach(b => {
                Matter.Sleeping.set(b, false);
                Body.setPosition(b, { x: Math.min(Math.max(b.position.x, b.lebar / 2), L - b.lebar / 2), y: Math.min(b.position.y, T - b.tinggi / 2) });
            });
        });
    }
})();
