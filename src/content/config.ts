import { defineCollection, z } from "astro:content";
export const categories = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "NextJS",
  "Astro",
  "Redux",
  "Axios",
  "Web",
  "Java",
  "Spring",
] as const;

const postSchema = z.object({
  title: z.string(),
  tags: z.array(z.string()),
  pubDate: z.date(),
  category: z.string(),
});

const HTML = defineCollection({
  type: "content",
  schema: postSchema,
});
const CSS = defineCollection({
  type: "content",
  schema: postSchema,
});
const React = defineCollection({
  type: "content",
  schema: postSchema,
});
const JavaScript = defineCollection({
  type: "content",
  schema: postSchema,
});
const Axios = defineCollection({
  type: "content",
  schema: postSchema,
});
const TypeScript = defineCollection({
  type: "content",
  schema: postSchema,
});
const NextJS = defineCollection({
  type: "content",
  schema: postSchema,
});
const Web = defineCollection({
  type: "content",
  schema: postSchema,
});
const Redux = defineCollection({
  type: "content",
  schema: postSchema,
});
const Astro = defineCollection({
  type: "content",
  schema: postSchema,
});
const Java = defineCollection({
  type: "content",
  schema: postSchema,
});
const Spring = defineCollection({
  type: "content",
  schema: postSchema,
});

export const collections = {
  HTML,
  CSS,
  NextJS,
  React,
  JavaScript,
  TypeScript,
  Axios,
  Web,
  Astro,
  Redux,
  Java,
  Spring,
};
