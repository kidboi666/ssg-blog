import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */

const pluginContainer = ({ addUtilities }) => {
  addUtilities({
    ".scrollbar-none": {
      "-ms-overflow-style": "none", // IE and Edge
      "scrollbar-width": "none", // Firefox
      "&::-webkit-scrollbar": {
        display: "none", // Chrome, Safari, Opera
      },
    },
  });
};

export default {
  theme: {
    extend: {
      colors: {
        "var-main-dark": "#13151a",
        "var-accent-dark": "#23262d",
      },
      fontFamily: {
        sans: [
          "Pretendard Variable",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          "Apple Color Emoji",
          "Segoe UI Emoji",
          "Segoe UI Symbol",
          "Noto Color Emoji",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "Liberation Mono",
          "Courier New",
          "monospace",
        ],
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", trnasform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-in-out",
      },
    },
  },
  plugins: [typography, pluginContainer],
};
