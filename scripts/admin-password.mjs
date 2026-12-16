import { randomBytes, scryptSync } from "node:crypto";
import { stdin, stdout } from "node:process";

if (!stdin.isTTY) {
  const parts = [];
  for await (const part of stdin) parts.push(part);
  const password = Buffer.concat(parts).toString("utf8").replace(/\r?\n$/, "");
  if (!password) throw new Error("A non-empty password is required.");
  const salt = randomBytes(16).toString("hex");
  stdout.write(`scrypt$${salt}$${scryptSync(password, salt, 64).toString("hex")}\n`);
} else {
  stdout.write("Admin password (hidden input): ");
  stdin.setRawMode(true);
  stdin.resume();
  let password = "";
  stdin.setEncoding("utf8");
  stdin.on("data", (characters) => {
    for (const character of characters) {
      if (character === "\u0003") { stdin.setRawMode(false); process.exit(130); }
      if (character === "\r" || character === "\n") {
        stdin.setRawMode(false);
        if (!password) { stdout.write("\nA non-empty password is required.\n"); process.exit(1); }
        const salt = randomBytes(16).toString("hex");
        const hash = `scrypt$${salt}$${scryptSync(password, salt, 64).toString("hex")}`;
        stdout.write(`\nADMIN_PASSWORD_HASH='${hash.replaceAll("$", "\\$")}'\n`);
        process.exit(0);
      }
      if (character === "\u007f" || character === "\b") password = password.slice(0, -1);
      else if (character.charCodeAt(0) >= 32) password += character;
    }
  });
}
