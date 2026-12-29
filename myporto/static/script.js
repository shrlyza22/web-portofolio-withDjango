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
    const panel = $$('.panel');
    const bertumpuk = matchMedia('(min-width: 900px) and (min-height: 640px)');
    function saatScroll() {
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

    // Stiker di hero ikut bergeser dengan kursor
    const hero = $('.hero');
    if (hero && !tenang) {
        hero.addEventListener('pointermove', e => {
            const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
            $$('.stiker').forEach(s => {
                s.style.setProperty('--x', x * s.dataset.gerak + 'px');
                s.style.setProperty('--y', y * s.dataset.gerak + 'px');
            });
        });
    }

    // Klik foto untuk mengirim hati
    const tombolHati = $('.hero-hati');
    if (tombolHati && !tenang) {
        const warna = ['#b02a47', '#ff8fa3', '#fff', '#dfe8d9'];
        tombolHati.addEventListener('click', e => {
            const r = tombolHati.parentElement.getBoundingClientRect(), t = tombolHati.getBoundingClientRect();
            const x = (e.detail ? e.clientX : t.left + t.width / 2) - r.left, y = (e.detail ? e.clientY : t.top + t.height / 2) - r.top;
            for (let i = 0; i < 9; i++) {
                const h = document.createElement('span');
                h.className = 'hati';
                h.style.cssText = `left:${x}px;top:${y}px;--dx:${(Math.random() - 0.5) * 260}px;--dy:${-120 - Math.random() * 170}px;--dr:${(Math.random() - 0.5) * 80}deg;animation-delay:${i * 35}ms`;
                h.innerHTML = `<svg viewBox="0 0 24 24" fill="${warna[i % 4]}"><path d="M12 21S2.5 14.6 2.5 8.4A5.2 5.2 0 0 1 12 5.6a5.2 5.2 0 0 1 9.5 2.8C21.5 14.6 12 21 12 21z"/></svg>`;
                h.addEventListener('animationend', () => h.remove());
                tombolHati.parentElement.append(h);
            }
        });
    }

    // Ubu memberi info sesuai bagian yang sedang dibaca
    const ubu = $('.ubu');
    if (ubu) {
        const pesan = {
            home: 'Halo, aku Ubu! Klik aku untuk lanjut ke bagian berikutnya.',
            tentang: 'Singkatnya, Sheren suka jaringan, SDN, dan cloud.',
            pendidikan: 'Sheren kuliah di Telkom University sejak 2024.',
            pengalaman: 'Tahun 2025 belajar di NetSchool, tahun 2026 jadi pengajarnya!',
            keahlian: `Ada ${$$('.keping').length} keahlian. Pilih kategori, atau lempar-lempar saja.`,
            proyek: `Ada ${$$('.panel').length} proyek. Dompetku bisa langsung dicoba, dan tanamannya bisa disiram.`,
            kontak: 'Mau kolaborasi? Kirim email ke Sheren, ya.',
        };
        const bicara = $('.ubu-bicara'), teks = $('.ubu-teks'), tombol = $('.ubu-tombol');
        const bagian = Object.keys(pesan).map(id => document.getElementById(id)).filter(Boolean);
        let kini = null, diam = false, jeda;
        const kecil = matchMedia('(max-width: 767px)');
        const ucap = () => {
            if (kecil.matches && kini.id === 'home') { bicara.classList.add('sembunyi'); return; } // jangan menutupi tombol di HP
            clearTimeout(jeda);
            teks.textContent = pesan[kini.id];
            bicara.classList.remove('sembunyi');
            jeda = setTimeout(() => bicara.classList.add('sembunyi'), kecil.matches ? 3500 : 6000);
        };
        const pantau = () => {
            const diBawah = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
            const b = diBawah ? bagian.at(-1) : bagian.findLast(s => s.getBoundingClientRect().top < innerHeight * 0.45) || bagian[0];
            if (b === kini) return;
            kini = b;
            tombol.setAttribute('aria-label', b === bagian.at(-1) ? 'Kembali ke atas' : 'Ke bagian berikutnya');
            if (!diam) ucap();
        };
        tombol.addEventListener('click', () => {
            diam = false;
            tombol.classList.remove('loncat');
            void tombol.offsetWidth;
            tombol.classList.add('loncat');
            const lanjut = bagian[(bagian.indexOf(kini) + 1) % bagian.length];
            lanjut.scrollIntoView();
        });
        $('.ubu-tutup').addEventListener('click', () => { diam = true; clearTimeout(jeda); bicara.classList.add('sembunyi'); });
        addEventListener('scroll', pantau, { passive: true });
        ubu.hidden = false;
        setTimeout(pantau, tenang ? 0 : 1400);

        const mata = $('.mata', ubu);
        if (!tenang) addEventListener('pointermove', e => {
            const r = tombol.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1;
            mata.setAttribute('transform', `translate(${dx / d * 3} ${dy / d * 3})`);
        }, { passive: true });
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

    // Simulasi tingkat akses Zero Trust, angka dari hasil uji di makalah
    const zta = $('.zta');
    if (zta) {
        const skor = [90, 69, 38], tombol = $$('button', zta), angka = $('.zta-skor span', zta);
        tombol.forEach((b, i) => b.addEventListener('click', () => {
            zta.dataset.tingkat = i;
            angka.textContent = skor[i];
            tombol.forEach(t => t.setAttribute('aria-pressed', t === b));
        }));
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
            L = kolam.clientWidth; T = kolam.clientHeight - 24; // di atas tepi renda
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
