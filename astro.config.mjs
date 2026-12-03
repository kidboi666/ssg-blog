// @ts-check
import { defineConfig } from "astro/config";

import preact from "@astrojs/preact";
import tailwind from "@astrojs/tailwind";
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

// https://astro.build/config
export default defineConfig({
  site: 'https://kidboi666.netlify.app',
  redirects: { "/cv": "/resume" },
  integrations: [tailwind({ applyBaseStyles: false }), astroExpressiveCode({
    themes: ["one-dark-pro"],
    plugins: [pluginLineNumbers()],
  }), preact({ include: ["**/preact/*"] }), sitemap()],
  markdown: {
    rehypePlugins: [
        prioritizeOpeningImage,
        [rehypeMermaid,
          {
            strategy: "inline",
            fsPath: "public/beoe",
            webPath: "/beoe",
            darkScheme: "class",
          }]
    ]
  },
});
