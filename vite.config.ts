import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // Plugin do React com o compilador experimental
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),

    // Plugin oficial do Tailwind v4
    tailwindcss(),
  ],
});
