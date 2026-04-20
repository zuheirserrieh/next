import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const seedPath = path.join(projectRoot, "data", "seed.json");
const dbPath = path.join(projectRoot, "data", "db.json");

async function main() {
  const rawSeed = await fs.readFile(seedPath, "utf-8");
  const seed = JSON.parse(rawSeed);

  await fs.mkdir(path.dirname(dbPath), { recursive: true });
  await fs.writeFile(dbPath, `${JSON.stringify(seed, null, 2)}\n`, "utf-8");

  console.log(`Seeded demo data to ${path.relative(projectRoot, dbPath)}`);
}

main().catch((error) => {
  console.error("Failed to seed demo data.");
  console.error(error);
  process.exit(1);
});
