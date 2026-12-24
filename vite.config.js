import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repositoryName =
  process.env.GITHUB_REPOSITORY?.split("/").at(-1) || "itec-react-website";

export default defineConfig({
  base: isGitHubPages ? `/${repositoryName}/` : "/",
  plugins: [react()],
});
