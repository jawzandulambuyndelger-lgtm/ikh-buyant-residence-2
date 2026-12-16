import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import { open, readFile, rename, unlink } from "node:fs/promises";
import path from "node:path";

const argument = process.argv.indexOf("--password-file");
if (argument < 0 || !process.argv[argument + 1]) throw new Error("Supply the private password file with --password-file.");
const password = (await readFile(process.argv[argument + 1], "utf8")).replace(/\r?\n$/, "");
if (!password || password.length > 512) throw new Error("The password must contain between 1 and 512 characters.");
const filename = path.resolve(".env.local");
const temporary = `${filename}.${randomUUID()}.tmp`;
let existing = "";
try { existing = await readFile(filename, "utf8"); }
catch (error) { if (error.code !== "ENOENT") throw error; }
const retained = existing.split(/\r?\n/).filter((line) => !/^\s*(?:export\s+)?ADMIN_(?:USERNAME|PASSWORD|PASSWORD_HASH)\s*=/.test(line)).join("\n").trim();
const salt = randomBytes(16).toString("hex");
const hash = `scrypt$${salt}$${scryptSync(password, salt, 64).toString("hex")}`;
const contents = `${retained ? `${retained}\n\n` : ""}ADMIN_USERNAME=admin\nADMIN_PASSWORD_HASH='${hash.replaceAll("$", "\\$")}'\n`;
try {
  const file = await open(temporary, "wx", 0o600);
  try { await file.writeFile(contents, "utf8"); await file.sync(); } finally { await file.close(); }
  await rename(temporary, filename);
} catch (error) { await unlink(temporary).catch(() => undefined); throw error; }
console.log("Admin account admin configured in .env.local. The password itself was not stored.");
