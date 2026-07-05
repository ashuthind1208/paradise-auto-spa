import { cpSync, existsSync, readdirSync, rmSync, renameSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = resolve(__filename, "..");
const projectRoot = resolve(__dirname, "..");
const distRoot = join(projectRoot, "dist");
const clientDir = join(distRoot, "client");
const shellPath = join(clientDir, "_shell.html");
const indexPath = join(distRoot, "index.html");

if (!existsSync(clientDir)) {
  console.error("Static build output directory not found:", clientDir);
  process.exit(1);
}

for (const entry of readdirSync(clientDir, { withFileTypes: true })) {
  const from = join(clientDir, entry.name);
  const to = join(distRoot, entry.name);

  if (entry.isDirectory()) {
    rmSync(to, { recursive: true, force: true });
    cpSync(from, to, { recursive: true, force: true });
  } else {
    rmSync(to, { force: true });
    cpSync(from, to, { force: true });
  }
}

if (existsSync(shellPath)) {
  rmSync(indexPath, { force: true });
  renameSync(shellPath, indexPath);
}

rmSync(join(distRoot, "server"), { recursive: true, force: true });
rmSync(join(distRoot, "nitro.json"), { force: true });

console.log("Prepared static dist output at", distRoot);
