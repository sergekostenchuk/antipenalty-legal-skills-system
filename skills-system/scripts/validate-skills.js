#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const skillsRoot = path.join(root, "src", "skills");
const requested = process.argv.slice(2);

function fail(message) {
  console.error(`Skill validation failed: ${message}`);
  process.exitCode = 1;
}

function listSkillNames() {
  if (!fs.existsSync(skillsRoot)) return [];
  return fs
    .readdirSync(skillsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

const skillNames = requested.length ? requested : listSkillNames();

if (!skillNames.length) {
  fail("no skills found");
}

for (const skillName of skillNames) {
  const skillDir = path.join(skillsRoot, skillName);
  const skillPath = path.join(skillDir, "SKILL.md");
  if (!fs.existsSync(skillPath)) {
    fail(`${skillName}: missing SKILL.md`);
    continue;
  }

  const text = fs.readFileSync(skillPath, "utf8");
  if (!text.startsWith("---")) {
    fail(`${skillName}: missing YAML frontmatter`);
  }
  if (!new RegExp(`name:\\s*${skillName}`).test(text)) {
    fail(`${skillName}: frontmatter name does not match directory`);
  }
  if (!/description:\s*\S/.test(text)) {
    fail(`${skillName}: missing description`);
  }
  if (!text.includes("fail-closed") && !text.includes("Fail-closed")) {
    fail(`${skillName}: missing fail-closed instruction`);
  }

  const evalsPath = path.join(skillDir, "evals", "evals.json");
  if (fs.existsSync(evalsPath)) {
    try {
      const evals = JSON.parse(fs.readFileSync(evalsPath, "utf8"));
      if (evals.skill_name !== skillName) {
        fail(`${skillName}: evals.json skill_name mismatch`);
      }
      if (!Array.isArray(evals.evals) || evals.evals.length === 0) {
        fail(`${skillName}: evals.json has no evals`);
      }
    } catch (error) {
      fail(`${skillName}: evals.json is invalid JSON: ${error.message}`);
    }
  }
}

if (!process.exitCode) {
  console.log(`Skill validation passed for ${skillNames.length} skill(s).`);
}
