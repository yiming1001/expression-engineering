#!/usr/bin/env node

const fs = require("fs");
const os = require("os");
const path = require("path");

const skillName = "expression-engineering";
const repoRoot = path.resolve(__dirname, "..");
const sourceDir = path.join(repoRoot, "skills", skillName);
const codexHome = process.env.CODEX_HOME || path.join(os.homedir(), ".codex");
const destDir = path.join(codexHome, "skills", skillName);

if (!fs.existsSync(path.join(sourceDir, "SKILL.md"))) {
  console.error(`Cannot find ${path.join(sourceDir, "SKILL.md")}`);
  process.exit(1);
}

fs.rmSync(destDir, { recursive: true, force: true });
fs.cpSync(sourceDir, destDir, { recursive: true });

console.log(`Installed ${skillName} to ${destDir}`);
console.log("Restart Codex to pick up the new skill.");
