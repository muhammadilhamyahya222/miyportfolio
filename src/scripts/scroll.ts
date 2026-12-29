import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const blok = [
   {
      x: [0.15, 0.5],
      tingkat: [
         [0.88, 1],
         [0.78, 0.96],
         [0.56, 0.91],
      ],
      akhir: [0.45, 1],
   },
   {
      x: [0, 0.16],
      tingkat: [
         [0.4, 0.48],
         [0.3, 0.48],
         [0.12, 0.48],
      ],
      akhir: [0, 1],
   },
   {
      x: [0.8, 1],
      tingkat: [
         [0.9, 1],
         [0.76, 1],
         [0.66, 1],
      ],
      akhir: [0.45, 1],
   },
   {
      x: [0.48, 0.83],
      tingkat: [
         [0.89, 1],
         [0.76, 1],
         [0.63, 1],
      ],
      akhir: [0.45, 1],
   },
   {
      x: [0.52, 0.86],
      tingkat: [
         [0.38, 0.46],
         [0.26, 0.46],
         [0.16, 0.46],
      ],
      akhir: [0, 0.55],
   },
   {
      x: [0.16, 0.5],
      tingkat: [
         [0.34, 0.42],
         [0.24, 0.42],
         [0.13, 0.42],
      ],
      akhir: [0, 0.55],
   },
   {
      x: [0.82, 1],
      tingkat: [
         [0.4, 0.5],
         [0.3, 0.52],
         [0.22, 0.54],
      ],
      akhir: [0, 0.55],
   },
];

function mulai() {
   const main = document.querySelector("main")!;
   const footer = document.querySelector("body > footer")!;
   if (!footer || !main.querySelector(":scope > .hero")) return;

   const panggung = document.createElement("div");
   panggung.className = "panggung";
   let judul: Element[] = [];
   const panel: HTMLElement[] = [];
   [...main.children, footer].forEach((el) => {
      if (el.matches("script")) return;
      if (el.matches("div.wrap")) {
         judul.push(el);
         return;
      }
      const p = document.createElement("div");
      p.className = el.matches(".quote") ? "lembar motion" : el === footer ? "lembar kaki" : "lembar";
      const isi = document.createElement("div");
      isi.className = "isi";
      isi.append(...judul, el);
      judul = [];
      p.append(isi);
      panel.push(p);
      panggung.append(p);
      p.querySelectorAll("img").forEach((g) => {
         g.loading = "eager";
      });
   });
   main.append(panggung);

   const lapisan = panel.slice(1).map((berikut, n) => {
      const lapis = document.createElement("div");
      lapis.className = "blok";
      lapis.setAttribute("aria-hidden", "true");
      const keKutipan = !!berikut.querySelector(".quote");
      const pakaiBlok = n === 0;
      const warna = pakaiBlok ? [""] : [];
      const bagian = warna.flatMap((kelas) =>
         blok.map((b, i) => {
            const el = document.createElement("i");
            el.className = kelas;
            lapis.append(el);
            return { el, i, atas: b.tingkat[0][1], bawah: b.tingkat[0][1], p: 0 };
         }),
      );
      panel[n].style.zIndex = String(2 * n + 1);
      lapis.style.zIndex = String(2 * n + 2);
      berikut.style.zIndex = String(2 * n + 3);
      panggung.append(lapis);
      return { lapis, bagian, pakaiBlok, keKutipan };
   });

   const gambar = () =>
      lapisan.forEach(({ bagian }) =>
         bagian.forEach((g) => {
            const i = g.i;
            const [kiri, kanan] = blok[i].x;
            const H = panggung.clientHeight,
               W = panggung.clientWidth;
            const m = (g.bawah - g.atas) * H * 0.08;
            const lebih = g.p * (H * 0.1 + 4);
            const x1 = kiri * W - lebih,
               x2 = kanan * W + lebih;
            const y1 = g.atas * H,
               y2 = g.bawah * H + g.p;
            const a = kiri === 0 ? 0 : m,
               b = kanan === 1 ? 0 : m;
            g.el.style.clipPath = `polygon(${x1 - a}px ${y2}px, ${x2 - b}px ${y2}px, ${x2 + b}px ${y1}px, ${x1 + a}px ${y1}px)`;
         }),
      );

   const wa = document.querySelector(".wa");
   const cekTombol = () => {
      const bawahKanan = lapisan[0].bagian.slice(2, 4);
      wa?.classList.toggle(
         "kecil",
         bawahKanan.every((g) => g.atas <= 0.91 && g.bawah >= 0.99),
      );
   };

   const lembarKutipan = panel.find((p) => p.querySelector(".quote"))!;
   const undakan = (lembar: HTMLElement) => {
      const merah = document.createElement("div");
      merah.className = "blok";
      merah.style.zIndex = String(Number(lembar.style.zIndex) + 1);
      panggung.append(merah);
      const kolom = [
         [0.88, 1.15],
         [0.54, 0.88],
         [0.2, 0.54],
         [-0.15, 0.2],
      ];
      const bilah = kolom.map(() =>
         ["", "merah", "merah", "merah", "merah"].map((kelas) => {
            const el = merah.appendChild(document.createElement("i"));
            el.className = kelas;
            return el;
         }),
      );
      const gelombang = { masuk: 0, keluar: 0 };
      const batas = gsap.utils.clamp(0, 1);
      const kunci = (n: number[]) => gsap.utils.interpolate(n) as unknown as (t: number) => number;
      const tepi = kunci([1, 0.6, 0.43, 0.18, -0.1, -0.8]);
      const celah = [kunci([1.1, 0.69, 0.66, 0.5, 0, -0.8]), kunci([1.1, 0.73, 0.66, 0.5, 0, -0.8])];
      const garis = [kunci([1.1, 0.91, 0.62, 0.84, 0.64, -0.3]), kunci([1.1, 0.94, 0.68, 0.89, 0.67, -0.3])];
      const tebal = [kunci([1.1, 0.91, 0.73, 0.37, 0.1, -0.6]), kunci([1.1, 1.1, 1.1, 0.79, 0.5, -0.15])];
      const susulan = [kunci([1.1, 1.1, 0.95, 0.62, 0.72, -0.3]), kunci([0, 0.05, 0.16, 0.07, 0.19, 0])];
      const kilat = [kunci([1.1, 0.82, 0.48, 0.7, 0.2, -0.4]), kunci([0, 0.012, 0.045, 0.008, 0.035, 0])];

      const gambarKutipan = () => {
         const W = panggung.clientWidth,
            H = panggung.clientHeight;
         const keluar = gelombang.keluar > 0;
         const u = keluar ? gelombang.keluar : gelombang.masuk;
         const titik = (x: number, y: number) => `${x * W + (0.5 - y) * H * 0.15}px ${y * H}px`;
         const bentuk = (x0: number, x1: number, y1: number, y2: number) => `polygon(${titik(x0, y1)}, ${titik(x1, y1)}, ${titik(x1, y2)}, ${titik(x0, y2)})`;
         const atas: string[] = [],
            bawah: string[] = [];
         [3, 2, 1, 0].forEach((k) => {
            const [x0, x1] = kolom[k];
            const c = batas((u - k * 0.13) / 0.61);
            const a = keluar ? -0.1 : tepi(c);
            const b = keluar ? tepi(c) : 1.1;
            const ya = Math.max(-0.1, Math.min(a, 1.1)),
               yb = Math.max(ya, Math.min(b, 1.1));
            atas.push(titik(x0, ya), titik(x1 + 0.002, ya));
            bawah.unshift(titik(x0, yb), titik(x1 + 0.002, yb));
            const jalur = [...[celah, garis, tebal].map(([p, q]) => [p(c), q(c)]), ...[susulan, kilat].map(([p, q]) => [p(c), p(c) + q(c)])];
            bilah[k][0].classList.toggle("gelap", keluar);
            jalur.forEach(([y1, y2], j) => {
               bilah[k][j].style.clipPath = bentuk(x0, x1 + 0.002, y1, y2);
            });
         });
         const balik: string[] = [];
         for (let i = 0; i < bawah.length; i += 2) balik.push(bawah[i + 1], bawah[i]);
         lembar.style.clipPath = gelombang.masuk >= 1 && !keluar ? "none" : `polygon(${[...atas, ...balik].join(",")})`;
         merah.style.visibility = u > 0 && u < 1 ? "visible" : "hidden";
      };

      return { gelombang, gambar: gambarKutipan };
   };
   const wKutip = undakan(lembarKutipan);
   const gambarKutipan = () => {
      wKutip.gambar();
   };

   panel[panel.indexOf(lembarKutipan) + 1].style.zIndex = String(Number(lembarKutipan.style.zIndex) - 1);

   const lenis = new Lenis({ lerp: 0.09 });
   lenis.on("scroll", ScrollTrigger.update);
   gsap.ticker.add((t) => lenis.raf(t * 1000));
   gsap.ticker.lagSmoothing(0);

   const tl = gsap.timeline({
      defaults: { ease: "none" },
      onUpdate: () => {
         gambar();
         gambarKutipan();
         cekTombol();
         isiGaris();
      },
   });
   function isiGaris() {
      panel.forEach((p, n) => {
         const awal = tl.labels[`p${n}`] ?? 0;
         const akhir = tl.labels[`t${n}`] ?? tl.duration();
         p.style.setProperty("--garis", gsap.utils.clamp(0, 1, (tl.time() - awal) / (akhir - awal || 1)).toFixed(3));
      });
   }
   const arah: Record<number, [number, number]> = { 1: [1, 1], 4: [1, 0], 5: [-1, 1], 6: [0, 1], 7: [1, 0], 8: [1, 1] };
   panel.slice(1).forEach((p, n) => {
      const [x, y] = arah[n] ?? [0, lapisan[n].keKutipan ? 0 : 1];
      gsap.set(p, { xPercent: x * 100, yPercent: y * 100, autoAlpha: 0 });
   });
   gsap.set(
      lapisan.map((l) => l.lapis),
      { autoAlpha: 0 },
   );

   panel.forEach((p, n) => {
      tl.addLabel(`p${n}`);
      const isi = p.firstElementChild as HTMLElement;
      const kutipan = () => p.querySelector<HTMLElement>(".quote");
      const lebih = () => Math.max(0, isi.offsetHeight - panggung.clientHeight);
      const rel = p.querySelector<HTMLElement>(".rail");
      const geser = () => (rel ? rel.scrollWidth - rel.clientWidth : 0);
      const daftar = p.querySelector<HTMLElement>(".pengalaman");
      const naik = () => (daftar ? Math.max(0, daftar.offsetHeight - daftar.parentElement!.clientHeight) : 0);
      const lama = (kutipan() ? 3 : 0.3) + (lebih() / innerHeight) * 2;
      tl.to(isi, { y: () => -lebih(), duration: lama }, `p${n}`);
      if (daftar && naik() > 0) tl.to(daftar, { y: () => -naik(), duration: (naik() / innerHeight) * 2 }, ">");
      if (rel && geser() > 0) tl.to(rel, { scrollLeft: geser, duration: (geser() / innerHeight) * 2 }, ">");

      const l = lapisan[n];
      if (!l) return;
      if (n > 0) tl.to({}, { duration: 1.2 });
      tl.addLabel(`t${n}`);

      if (l.keKutipan) {
         tl.set(panel[n + 1], { autoAlpha: 1 }, `t${n}`)
            .to(p, { yPercent: -100, duration: 1.4, ease: "sine.in" }, `t${n}`)
            .to(wKutip.gelombang, { masuk: 1, duration: 3.6 }, `t${n}+=0.4`)
            .set(p, { autoAlpha: 0 });
         return;
      }
      if (p === lembarKutipan) {
         const kutip = p.querySelector(".quote");
         tl.fromTo(kutip, { "--p": 0 }, { "--p": 1, duration: 6, immediateRender: false }, `p${n}-=1.6`)
            .to(wKutip.gelombang, { keluar: 1, duration: 3.6 }, `t${n}`)
            .set(panel[n + 1], { autoAlpha: 1 }, `t${n}+=2.7`)
            .fromTo(panel[n + 1], { yPercent: 100 }, { yPercent: 0, duration: 1.5, ease: "sine.out", immediateRender: false }, `t${n}+=2.7`)
            .set(p, { autoAlpha: 0 }, `t${n}+=3.7`);
         return;
      }

      if (!l.pakaiBlok) {
         const [x, y] = arah[n] ?? [0, 1];
         const gerak = { duration: 1.4, ease: "sine.inOut", immediateRender: false };
         tl.set(panel[n + 1], { autoAlpha: 1 }, `t${n}`)
            .fromTo(p, { xPercent: 0, yPercent: 0 }, { ...gerak, xPercent: -x * 100, yPercent: -y * 100 }, `t${n}`)
            .fromTo(panel[n + 1], { xPercent: x * 100, yPercent: y * 100 }, { ...gerak, xPercent: 0, yPercent: 0 }, `t${n}`)
            .set(p, { autoAlpha: 0 });
         return;
      }

      tl.set(l.lapis, { autoAlpha: 1 }, `t${n}`);
      const jeda = 0.3;
      l.bagian.forEach((g, urut) => {
         const i = g.i;
         const awal = i * jeda + (urut >= blok.length ? 0.9 : 0);
         blok[i].tingkat.forEach(([atas, bawah], k) => {
            tl.to(g, { atas, bawah, duration: jeda, ease: "sine.inOut" }, `t${n}+=${awal + k * jeda}`);
         });
         const [atas, bawah] = blok[i].akhir;
         tl.to(g, { atas, bawah, p: 1, duration: 0.7, ease: "sine.inOut" }, `t${n}+=${awal + 3 * jeda}`);
      });
      const tutup = (blok.length + 2) * jeda + 0.7 + (l.keKutipan ? 0.9 : 0);
      tl.set([p, l.lapis], { autoAlpha: 0 }, `t${n}+=${tutup}`);
      if (l.keKutipan) {
         tl.set(panel[n + 1], { autoAlpha: 1 }, `t${n}+=${tutup}`);
      } else {
         tl.set(panel[n + 1], { autoAlpha: 1 }, `t${n}+=${tutup - 0.8}`).to(panel[n + 1], { yPercent: 0, duration: 1.2, ease: "sine.out" }, `t${n}+=${tutup - 0.8}`);
      }
   });

   const st = ScrollTrigger.create({
      animation: tl,
      trigger: panggung,
      start: "top top",
      pin: true,
      scrub: 0.8,
      end: () => "+=" + tl.duration() * innerHeight * 0.4,
      invalidateOnRefresh: true,
   });
   isiGaris();
   gambarKutipan();
   ScrollTrigger.addEventListener("refresh", gambar);
   ScrollTrigger.addEventListener("refresh", gambarKutipan);
   if (document.readyState !== "complete") addEventListener("load", () => ScrollTrigger.refresh());
   else ScrollTrigger.refresh();

   let miring = 0,
      lalu = scrollY;
   const teks = panggung.querySelector<HTMLElement>(".quote p");
   gsap.ticker.add(() => {
      const tujuan = gsap.utils.clamp(-22, 22, -(scrollY - lalu) * 1.2);
      lalu = scrollY;
      miring += (tujuan - miring) * (Math.abs(tujuan) > Math.abs(miring) ? 0.35 : 0.12);
      teks?.style.setProperty("--miring", `${miring.toFixed(2)}deg`);
   });

   const tirai = document.body.appendChild(document.createElement("div"));
   tirai.className = "tirai";
   tirai.setAttribute("aria-hidden", "true");
   tirai.innerHTML = `<div>${document.querySelector(".logo")?.innerHTML ?? ""}<i></i></div>`;
   let sibuk = false;
   const tunggu = (ms: number) => new Promise((selesai) => setTimeout(selesai, ms));
   const lompat = async (posisi: number) => {
      if (sibuk) return;
      sibuk = true;
      tirai.classList.add("tampil");
      await tunggu(350);
      document.documentElement.style.scrollBehavior = "auto";
      lenis.scrollTo(posisi, { immediate: true, force: true });
      ScrollTrigger.update();
      st.getTween()?.progress(1);
      await tunggu(450);
      tirai.classList.remove("tampil");
      sibuk = false;
   };

   const asal = document.getElementById(location.hash.slice(1));
   const tujuanAwal = panel.findIndex((p) => asal && p.contains(asal));
   if (tujuanAwal >= 0) setTimeout(() => lompat(st.labelToScroll(`p${tujuanAwal}`)), 100);

   document.addEventListener("click", (e) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!a) return;
      const tuju = document.querySelector(a.getAttribute("href")!);
      const n = panel.findIndex((p) => tuju && p.contains(tuju));
      if (n < 0) return;
      e.preventDefault();
      lompat(st.labelToScroll(`p${n}`));
   });
}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) document.fonts.ready.then(mulai);
