import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

export default defineConfig({
  // Endereço público (usado na prévia de links); trocar quando houver domínio próprio
  site: "https://logos-filosofia.vercel.app",
  devToolbar: { enabled: false },
  // As páginas continuam estáticas; só a rota que guarda os resultados (src/pages/api) roda no servidor
  output: "static",
  adapter: vercel(),
});
