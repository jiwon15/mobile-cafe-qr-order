import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        manager: "manager.html",
        qr: "qr.html"
      }
    }
  }
});
