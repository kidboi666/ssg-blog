import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const postSchema = z.object({
  title: z.string(),
  tags: z.array(z.string()),
  pubDate: z.coerce.date(),
  category: z.string(),
});

function postCollection(category: string) {
  return defineCollection({
    loader: glob({ base: `./src/content/${category}`, pattern: "*.md" }),
    schema: postSchema,
  });
}

export const collections = {
  HTML: postCollection("HTML"),
  CSS: postCollection("CSS"),
  JavaScript: postCollection("JavaScript"),
  TypeScript: postCollection("TypeScript"),
  React: postCollection("React"),
  ReactNative: postCollection("ReactNative"),
  Expo: postCollection("Expo"),
  NextJS: postCollection("NextJS"),
  Astro: postCollection("Astro"),
  Redux: postCollection("Redux"),
  Axios: postCollection("Axios"),
  Web: postCollection("Web"),
  Java: postCollection("Java"),
  Spring: postCollection("Spring"),
};

export const categories = Object.keys(collections) as (keyof typeof collections)[];
