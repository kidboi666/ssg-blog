// @ts-check
import { defineConfig } from "astro/config";

import preact from "@astrojs/preact";
import tailwindcss from "@tailwindcss/vite";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import { astroExpressiveCode } from "astro-expressive-code";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import rehypeMermaid from "@beoe/rehype-mermaid";

import sitemap from "@astrojs/sitemap";

function prioritizeOpeningImage() {
  return (/** @type {import("hast").Root} */ tree) => {
    const opening = tree.children.find(
      (node) => node.type === "element" && !/^h[1-6]$/.test(node.tagName),
    );
    if (
      opening?.type !== "element" ||
      opening.tagName !== "p" ||
      opening.children.length !== 1
    )
      return;

    const [image] = opening.children;
    if (image.type === "element" && image.tagName === "img") {
      image.properties.loading = "eager";
      image.properties.fetchpriority = "high";
    }
  };
}

function preserveHeadingIds() {
  return (/** @type {import("hast").Root} */ tree) => {
    for (const node of tree.children) {
      if (node.type === "element" && /^h[1-6]$/.test(node.tagName)) {
        const { id } = node.properties;
        // Astro 4 removed the trailing hyphen left by final punctuation.
        if (typeof id === "string" && id.endsWith("-")) {
          node.properties.id = id.slice(0, -1);
        }
      }
    }
  };
}

// https://astro.build/config
export default defineConfig({
  site: "https://kidboi666.netlify.app",
  compressHTML: true,
  vite: { plugins: [tailwindcss()] },
  redirects: { "/cv": "/resume" },
  integrations: [
    astroExpressiveCode({
      themes: ["one-dark-pro"],
      plugins: [pluginLineNumbers()],
    }),
    preact({ include: ["**/preact/*"] }),
    sitemap(),
  ],
  markdown: {
    processor: unified({
      rehypePlugins: [
        prioritizeOpeningImage,
        rehypeHeadingIds,
        preserveHeadingIds,
        [
          rehypeMermaid,
          {
            strategy: "inline",
            fsPath: "public/beoe",
            webPath: "/beoe",
            darkScheme: "class",
          },
        ],
      ],
    }),
  },
});
