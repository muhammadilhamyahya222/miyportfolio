import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const item = { key: z.string(), order: z.number(), image: z.string() };

const riwayat = z.object({ ...item, name: z.string(), period: z.string(), text: z.string() });

export const collections = {
   sections: defineCollection({
      loader: glob({ pattern: "{en/sections,id/bagian}/*.md", base: "./src/content" }),
      schema: z.looseObject({}),
   }),
   education: defineCollection({
      loader: glob({ pattern: "{en/education,id/pendidikan}/*.md", base: "./src/content" }),
      schema: riwayat,
   }),
   experience: defineCollection({
      loader: glob({ pattern: "{en/experience,id/pengalaman}/*.md", base: "./src/content" }),
      schema: riwayat,
   }),
   certificates: defineCollection({
      loader: glob({ pattern: "{en/certificates,id/sertifikasi}/*.md", base: "./src/content" }),
      schema: z.object({ ...item, title: z.string(), issuer: z.string(), credential: z.string(), period: z.string() }),
   }),
   projects: defineCollection({
      loader: glob({ pattern: "{en/projects,id/proyek}/*.md", base: "./src/content" }),
      schema: z.object({ ...item, featured: z.boolean().default(false), caption: z.string(), image2: z.string().optional(), tags: z.string(), text: z.string(), url: z.string().optional() }),
   }),
};
