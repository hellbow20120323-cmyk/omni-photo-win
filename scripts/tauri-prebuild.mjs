import { cpSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const viteOut = join(root, "dist");
const tauriDist = join(root, "src-tauri", "dist");

if (!existsSync(viteOut)) {
  console.error("tauri-prebuild: missing ./dist — run `npm run build` first.");
  process.exit(1);
}

rmSync(tauriDist, { recursive: true, force: true });
cpSync(viteOut, tauriDist, { recursive: true });
console.log("tauri-prebuild: copied dist -> src-tauri/dist");
