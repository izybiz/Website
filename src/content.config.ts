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

export const collections = {
  "blog-fr": defineCollection({
    loader: glob({ base: "./src/content/blog-fr", pattern: "**/*.md" }),
    schema: blogSchema,
  }),
  "blog-en": defineCollection({
    loader: glob({ base: "./src/content/blog-en", pattern: "**/*.md" }),
    schema: blogSchema,
  }),
};
