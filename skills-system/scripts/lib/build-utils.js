import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const root = path.resolve(__dirname, "..", "..");
export const skillsRoot = path.join(root, "src", "skills");
export const distRoot = path.join(root, "dist");

export function listSkills() {
  return fs
    .readdirSync(skillsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

export function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

export function cleanDir(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
  ensureDir(dirPath);
}

export function copyDir(source, target) {
  ensureDir(target);
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);
    if (entry.isDirectory()) {
      copyDir(sourcePath, targetPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

export function walkFiles(dirPath) {
  const files = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files.sort();
}

export function hashDir(dirPath) {
  const hash = crypto.createHash("sha256");
  for (const filePath of walkFiles(dirPath)) {
    const relativePath = path.relative(dirPath, filePath);
    hash.update(relativePath);
    hash.update("\0");
    hash.update(fs.readFileSync(filePath));
    hash.update("\0");
  }
  return hash.digest("hex");
}

export function readSkillMetadata(skillName) {
  const skillDir = path.join(skillsRoot, skillName);
  const skillPath = path.join(skillDir, "SKILL.md");
  const text = fs.readFileSync(skillPath, "utf8");
  const frontmatterMatch = text.match(/^---\n([\s\S]*?)\n---/);
  const frontmatter = frontmatterMatch?.[1] || "";
  const metadata = {
    name: skillName,
    description: "",
    source_hash: hashDir(skillDir)
  };

  for (const line of frontmatter.split("\n")) {
    const [key, ...valueParts] = line.split(":");
    if (!key || !valueParts.length) continue;
    metadata[key.trim()] = valueParts.join(":").trim();
  }

  return metadata;
}

export function writeJson(filePath, value) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

export function buildSkillFolderTarget(targetDir, runtime) {
  cleanDir(targetDir);
  const skills = listSkills();
  const manifest = {
    runtime,
    generated_from: "skills-system/src/skills",
    generated_at_policy: "deterministic-build-no-wall-clock",
    skills: []
  };

  for (const skillName of skills) {
    const sourceDir = path.join(skillsRoot, skillName);
    const targetSkillDir = path.join(targetDir, skillName);
    copyDir(sourceDir, targetSkillDir);
    manifest.skills.push(readSkillMetadata(skillName));
  }

  writeJson(path.join(targetDir, "manifest.json"), manifest);
  return manifest;
}

export function buildAgentsMarkdown(targetDir, runtime, fileName = "AGENTS.md") {
  cleanDir(targetDir);
  const skills = listSkills().map(readSkillMetadata);
  const body = [
    `# ANTIPENALTY Legal Skills Projection (${runtime})`,
    "",
    "Generated from `skills-system/src/skills`. Do not edit this projection manually.",
    "",
    "## Governance",
    "",
    "- Follow fail-closed behavior on missing legal facts.",
    "- Do not merge owner, applicant, driver, postal_recipient and account_holder without explicit confirmation.",
    "- Do not invent court routing, camera verification, deadlines, legal citations or procedural defects.",
    "- Block final complaint generation when critical facts or confirmations are missing.",
    "",
    "## Skills",
    "",
    ...skills.flatMap((skill) => [
      `### ${skill.name}`,
      "",
      skill.description || "No description provided.",
      "",
      `Source hash: \`${skill.source_hash}\``,
      ""
    ])
  ].join("\n");

  fs.writeFileSync(path.join(targetDir, fileName), `${body}\n`);
  writeJson(path.join(targetDir, "manifest.json"), {
    runtime,
    generated_from: "skills-system/src/skills",
    generated_at_policy: "deterministic-build-no-wall-clock",
    skills
  });
}
