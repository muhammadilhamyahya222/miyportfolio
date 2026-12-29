import { getCollection, render, type CollectionEntry } from "astro:content";
import { z } from "astro/zod";
import { existsSync } from "node:fs";
import { join } from "node:path";

const gambar = <T extends { image: string }>(d: T): T => (existsSync(join(process.cwd(), "public", d.image)) ? d : { ...d, image: "/img/photo.svg" });

export const locales = { en: "/", id: "/id/" } as const;
export type Lang = keyof typeof locales;

const str = z.string();
const head = z.object({ subtitle: str, title: str, text: str });
const link = z.object({ label: str, href: str });

const bentuk = {
   site: z.object({ title: str, description: str, brand: str, menu: str, cta: str, nav: z.array(link) }),
   hero: z.object({ title: str, hint: str, image: str }),
   about: head.extend({ image: str }),
   stats: head.extend({ columns: z.array(z.object({ heading: str, items: z.array(z.object({ label: str, value: str })) })) }),
   quote: z.object({ text: str, image: str }),
   education: head,
   experience: head,
   certificates: head,
   detail: z.object({ more: str, back: str, visit: str, projects: str, experience: str, education: str }),
   notfound: z.object({ title: str, text: str, button: str }),
   work: head.extend({ button: str, other: head }),
   contact: head.extend({ links: z.array(link) }),
};

const folder = {
   en: { sections: "sections", projects: "projects", education: "education", experience: "experience", certificates: "certificates" },
   id: { sections: "bagian", projects: "proyek", education: "pendidikan", experience: "pengalaman", certificates: "sertifikasi" },
} as const;

type Jenis = keyof (typeof folder)["en"];
type Detail = "projects" | "education" | "experience";

export const tautan = (lang: Lang, jenis: Detail, slug: string) => `${locales[lang]}${folder[lang][jenis]}/${slug}/`;

const bahasa = (id: string) => id.split("/")[0] as Lang;
const keSlug = (id: string) => id.split("/")[2].replace(/^\d+-/, "");

async function periksaPasangan() {
   for (const jenis of Object.keys(folder.en) as Jenis[]) {
      const semua = await getCollection(jenis);
      const kunci = (lang: Lang) => semua.filter((e) => bahasa(e.id) === lang).map((e) => String(e.data.key));
      const en = kunci("en");
      const id = kunci("id");
      const salah = [...en.filter((k) => !id.includes(k)), ...id.filter((k) => !en.includes(k))];
      const ganda = [en, id].flatMap((l) => l.filter((k, i) => l.indexOf(k) !== i));
      if (salah.length || ganda.length) throw new Error(`Konten "${jenis}": tanpa pasangan [${salah}], key ganda [${ganda}]`);
   }
}

export async function jalur(nama: Detail) {
   await periksaPasangan();
   const semua = await getCollection(nama);
   return (lang: Lang) => semua.filter((e) => bahasa(e.id) === lang).map((e) => ({ params: { slug: keSlug(e.id) } }));
}

export async function pasangan(nama: Detail, key: string) {
   const semua = await getCollection(nama, ({ data }) => data.key === key);
   return Object.fromEntries(semua.map((e) => [bahasa(e.id), tautan(bahasa(e.id), nama, keSlug(e.id))])) as Record<Lang, string>;
}

export async function getPage(lang: Lang) {
   await periksaPasangan();
   async function baca<K extends keyof typeof bentuk>(nama: K) {
      const [entry] = await getCollection("sections", (e) => bahasa(e.id) === lang && e.data.key === nama);
      if (!entry) throw new Error(`Konten bagian "${nama}" (${lang}) tidak ditemukan`);
      return { entry, data: bentuk[nama].parse(entry.data) as z.infer<(typeof bentuk)[K]> };
   }
   type Item<C extends "education" | "experience" | "projects" | "certificates"> = CollectionEntry<C>["data"] & {
      slug: string;
      Content: Awaited<ReturnType<typeof render>>["Content"];
   };

   async function daftar<C extends "education" | "experience" | "projects" | "certificates">(nama: C): Promise<Item<C>[]> {
      const semua = await getCollection(nama, ({ id }) => id.startsWith(`${lang}/`));
      const isi = await Promise.all(
         semua.map(async (e) => ({
            ...gambar(e.data),
            slug: keSlug(e.id),
            Content: (await render(e)).Content,
         })),
      );
      return isi.sort((a, b) => a.order - b.order) as Item<C>[];
   }

   const site = (await baca("site")).data;
   const about = await baca("about");
   const stats = (await baca("stats")).data;
   const contact = (await baca("contact")).data;

   const d = {
      ...site,
      hero: gambar((await baca("hero")).data),
      about: gambar(about.data),
      stats: stats.columns,
      quote: gambar((await baca("quote")).data),
      education: { ...(await baca("education")).data, cards: await daftar("education") },
      experience: { ...(await baca("experience")).data, cards: await daftar("experience") },
      projects: await daftar("projects"),
      sections: { stats, work: (await baca("work")).data, contact },
      contact: contact.links,
      detail: (await baca("detail")).data,
      notfound: (await baca("notfound")).data,
      certificates: { ...(await baca("certificates")).data, cards: await daftar("certificates") },
   };
   return { d, about: about.entry };
}
