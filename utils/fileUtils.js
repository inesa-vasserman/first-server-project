import { readFile, writeFile } from "fs/promises";
const DB_PATH = "./data/database.json";

export async function readDatabase() {
  const data = await readFile(DB_PATH, "utf-8");
  return JSON.parse(data);
}

export async function writeDatabase(newData) {
  await writeFile(DB_PATH, JSON.stringify(newData, null, 2));
}


