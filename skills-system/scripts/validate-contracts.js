#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const contractsDir = path.join(root, "src", "shared", "contracts");
const requiredContracts = [
  "case_classification.schema.json",
  "participant_roles.schema.json",
  "case_fact.schema.json",
  "evidence_gap.schema.json",
  "strategy.schema.json",
  "complaint_draft.schema.json",
  "reviewer_verdict.schema.json",
  "handoff.schema.json",
  "app-integration.schema.json"
];

const requiredRuleIds = [
  "AHR-1",
  "AHR-2",
  "AHR-3",
  "AHR-4",
  "AHR-5",
  "AHR-6",
  "FCR-01",
  "FCR-02",
  "FCR-03",
  "FCR-04"
];

function fail(message) {
  console.error(`Contract validation failed: ${message}`);
  process.exitCode = 1;
}

for (const fileName of requiredContracts) {
  const filePath = path.join(contractsDir, fileName);
  if (!fs.existsSync(filePath)) {
    fail(`missing ${fileName}`);
    continue;
  }

  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    if (!parsed.$schema || !parsed.title || parsed.type !== "object") {
      fail(`${fileName} is missing required schema metadata`);
    }
  } catch (error) {
    fail(`${fileName} is not valid JSON: ${error.message}`);
  }
}

const rulesPath = path.join(root, "src", "shared", "fail-closed-rules", "fail-closed-rules.md");
const rulesText = fs.existsSync(rulesPath) ? fs.readFileSync(rulesPath, "utf8") : "";
if (!rulesText) {
  fail("missing fail-closed-rules.md");
}

for (const ruleId of requiredRuleIds) {
  if (!rulesText.includes(ruleId)) {
    fail(`missing rule ${ruleId}`);
  }
}

const roleTerms = ["owner", "applicant", "driver", "postal_recipient", "account_holder"];
for (const term of roleTerms) {
  if (!rulesText.includes(term)) {
    fail(`fail-closed rules do not mention ${term}`);
  }
}

if (!process.exitCode) {
  console.log("Contract validation passed.");
}
