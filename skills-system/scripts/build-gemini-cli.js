#!/usr/bin/env node

import path from "node:path";
import { buildSkillFolderTarget, distRoot } from "./lib/build-utils.js";

buildSkillFolderTarget(
  path.join(distRoot, "gemini-cli", "ui-ux-agent-skill-system"),
  "gemini-cli"
);
console.log("Built Gemini CLI skill projection.");
