#!/usr/bin/env node

import path from "node:path";
import { buildSkillFolderTarget, distRoot } from "./lib/build-utils.js";

buildSkillFolderTarget(path.join(distRoot, "copilot-vscode", ".github", "skills"), "copilot-vscode");
console.log("Built Copilot/VSC skill projection.");
