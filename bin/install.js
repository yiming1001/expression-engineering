#!/usr/bin/env node

const fs = require("fs");
const os = require("os");
const path = require("path");

const skillName = "expression-engineering";
const repoRoot = path.resolve(__dirname, "..");
const source = path.join(repoRoot, "SKILL.md");
const codexHome = process.env.CODEX_HOME || path.join(os.homedir(), ".codex");
const destDir = path.join(codexHome, "skills", skillName);
const dest = path.join(destDir, "SKILL.md");

if (!fs.existsSync(source)) {
  console.error(`Cannot find ${source}`);
  process.exit(1);
}

fs.mkdirSync(destDir, { recursive: true });
fs.copyFileSync(source, dest);

console.log(`Installed ${skillName} to ${destDir}`);
console.log("Restart Codex to pick up the new skill.");
