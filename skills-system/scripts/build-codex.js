#!/usr/bin/env node

import path from "node:path";
import { buildSkillFolderTarget, distRoot } from "./lib/build-utils.js";

buildSkillFolderTarget(path.join(distRoot, "codex", "skills"), "codex");
console.log("Built Codex skill projection.");
