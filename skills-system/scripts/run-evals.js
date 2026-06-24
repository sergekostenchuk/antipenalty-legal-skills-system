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
  console.error(`Eval validation failed: ${message}`);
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

for (const skillName of skillNames) {
  const evalsPath = path.join(skillsRoot, skillName, "evals", "evals.json");
  if (!fs.existsSync(evalsPath)) {
    fail(`${skillName}: missing evals/evals.json`);
    continue;
  }

  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(evalsPath, "utf8"));
  } catch (error) {
    fail(`${skillName}: invalid evals JSON: ${error.message}`);
    continue;
  }

  if (parsed.skill_name !== skillName) {
    fail(`${skillName}: skill_name mismatch`);
  }

  for (const item of parsed.evals || []) {
    if (!item.id || !item.prompt || !item.expected_output) {
      fail(`${skillName}: eval item missing id, prompt, or expected_output`);
    }
    if (!Array.isArray(item.assertions) || item.assertions.length === 0) {
      fail(`${skillName}: eval ${item.id} has no assertions`);
    }
  }
}

if (!process.exitCode) {
  console.log(`Eval validation passed for ${skillNames.length} skill(s).`);
}
