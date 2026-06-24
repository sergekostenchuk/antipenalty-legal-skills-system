#!/usr/bin/env node

import path from "node:path";
import { buildAgentsMarkdown, buildSkillFolderTarget, distRoot } from "./lib/build-utils.js";

buildAgentsMarkdown(path.join(distRoot, "glm-zai"), "glm-zai");
buildAgentsMarkdown(path.join(distRoot, "kimi"), "kimi");
buildAgentsMarkdown(path.join(distRoot, "generic-agent"), "generic-agent", "skills.md");
buildSkillFolderTarget(path.join(distRoot, "generic-agent", "skills"), "generic-agent-skills");
console.log("Built generic agent projections.");
