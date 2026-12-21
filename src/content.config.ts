import { glob } from "astro/loaders";
import { defineCollection, z, type SchemaContext } from "astro:content";
import { authorIds } from "./data/authors";

// blog-en réintroduit en août 2026 pour la version anglaise du site (voir
// src/data/i18n-routes.ts). Contrairement à l'ancienne collection retirée le
// 2026-08-13, celle-ci a un vrai contenu : un fichier par article FR, même
// nom, pour garantir le mapping de slug.
const blogSchema = ({ image }: SchemaContext) => z.object({
  title: z.string(),
  // Titre court pour <title>, og:title et le headline JSON-LD (≤ 60 car.,
  // Google tronque au-delà). Le H1 de la page garde `title`.
  seoTitle: z.string().optional(),
  description: z.string(),
  pubDate: z.date(),
  // Clé du registre src/data/authors.ts. Optionnel : les articles antérieurs à
  // septembre 2026 n'en ont pas, et le build refuse une clé inconnue.
  author: z.enum(authorIds).optional(),
  // Illustration de l'article (src/assets/blog/), affichée en tête d'article, sur
  // la carte de la page blog et en aperçu de partage. Optionnelle : un article
  // sans illustration garde l'affichage d'avant. imageAlt la décrit.
  image: image().optional(),
  imageAlt: z.string().optional(),
});

// Gabarit des pages écrites par Izy (épopée IzyLLM #2676, P1). Izy écrit un fichier
// Markdown par page dans src/content/pages-fr/ ; ce gabarit le met en page à
// l'adresse /<nom-du-fichier>/. Izy n'écrit jamais de code : ce que le site sait
// recevoir est annoncé dans izy.json, à la racine du dépôt.
const pageSchema = () => z.object({
  // Grand titre (H1) de la page.
  title: z.string(),
  // Titre pour Google (<title>), 60 caractères au plus.
  seoTitle: z.string().max(60),
  // Description pour Google, 155 caractères au plus.
  description: z.string().max(155),
  // Recherches visées par la page, gardées pour mémoire ; jamais affichées.
  recherches: z.array(z.object({ requete: z.string(), volume: z.number().optional(), pays: z.string().optional() })).default([]),
  // Date de la validation dans Izy.
  validee: z.date(),
});

export const collections = {
  "pages-fr": defineCollection({
    loader: glob({ base: "./src/content/pages-fr", pattern: "**/*.md" }),
    schema: pageSchema,
  }),
  "blog-fr": defineCollection({
    loader: glob({ base: "./src/content/blog-fr", pattern: "**/*.md" }),
    schema: blogSchema,
  }),
  "blog-en": defineCollection({
    loader: glob({ base: "./src/content/blog-en", pattern: "**/*.md" }),
    schema: blogSchema,
  }),
};
