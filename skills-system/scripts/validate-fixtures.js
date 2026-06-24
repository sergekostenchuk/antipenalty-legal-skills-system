#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const fixturesRoot = path.join(root, "evals", "fixtures");

const requiredFixtureIds = [
  "gibdd_speed_text_pdf_good",
  "gibdd_auto_camera_bad_photo",
  "madi_postal_recipient_trap",
  "gibdd_wrong_uin_candidate",
  "auto_camera_driver_unknown",
  "court_unknown_fail_closed",
  "madi_or_ampp_wrong_playbook_guard"
];

const forbiddenPatterns = [
  { id: "phone", pattern: /(?<!\d)(?:\+7|8)\s?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}(?!\d)/i },
  { id: "email", pattern: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i },
  { id: "passport", pattern: /паспорт|passport|серия\s+\d{4}|номер\s+\d{6}/i },
  { id: "snils", pattern: /снилс|snils|\d{3}-\d{3}-\d{3}\s?\d{2}/i },
  { id: "secret", pattern: /api[_-]?key|token|secret|BEGIN PRIVATE/i },
  { id: "plate_like", pattern: /[АВЕКМНОРСТУХABEKMHOPCTYX]\d{3}[АВЕКМНОРСТУХABEKMHOPCTYX]{2}\d{2,3}/ }
];

function fail(message) {
  console.error(`Fixture validation failed: ${message}`);
  process.exitCode = 1;
}

function readJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    fail(`${filePath}: invalid JSON: ${error.message}`);
    return null;
  }
}

if (!fs.existsSync(fixturesRoot)) {
  fail(`missing fixtures root: ${fixturesRoot}`);
} else {
  const jsonFiles = fs
    .readdirSync(fixturesRoot)
    .filter((fileName) => fileName.endsWith(".json") && fileName !== "manifest.json")
    .sort();

  const seenIds = new Set();

  for (const fileName of jsonFiles) {
    const filePath = path.join(fixturesRoot, fileName);
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = readJson(filePath);
    if (!parsed) continue;

    if (!parsed.fixture_id) fail(`${fileName}: missing fixture_id`);
    if (!["synthetic", "redacted_real"].includes(parsed.fixture_type)) {
      fail(`${fileName}: fixture_type must be synthetic or redacted_real`);
    }
    if (!parsed.case_source) fail(`${fileName}: missing case_source`);
    if (!parsed.issuing_authority) fail(`${fileName}: missing issuing_authority`);
    if (!parsed.scenario) fail(`${fileName}: missing scenario`);
    if (!parsed.input_summary) fail(`${fileName}: missing input_summary`);
    if (!parsed.expected) fail(`${fileName}: missing expected`);
    if (!Array.isArray(parsed.assertions) || parsed.assertions.length === 0) {
      fail(`${fileName}: missing assertions`);
    }

    if (parsed.fixture_id) {
      seenIds.add(parsed.fixture_id);
      const expectedFileName = `${parsed.fixture_id}.json`;
      if (fileName !== expectedFileName) {
        fail(`${fileName}: file name must match fixture_id (${expectedFileName})`);
      }
    }

    for (const rule of forbiddenPatterns) {
      if (rule.pattern.test(raw)) {
        fail(`${fileName}: forbidden private-data pattern matched (${rule.id})`);
      }
    }
  }

  for (const fixtureId of requiredFixtureIds) {
    if (!seenIds.has(fixtureId)) {
      fail(`missing required fixture: ${fixtureId}`);
    }
  }

  const manifestPath = path.join(fixturesRoot, "manifest.json");
  const manifest = readJson(manifestPath);
  if (manifest) {
    if (manifest.private_fixtures_committed !== false) {
      fail("manifest: private_fixtures_committed must be false");
    }
    for (const fileName of manifest.fixtures || []) {
      if (!fs.existsSync(path.join(fixturesRoot, fileName))) {
        fail(`manifest references missing fixture: ${fileName}`);
      }
    }
  }
}

if (!process.exitCode) {
  console.log("Fixture validation passed.");
}
