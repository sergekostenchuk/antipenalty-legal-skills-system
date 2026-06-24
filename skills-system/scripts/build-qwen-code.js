#!/usr/bin/env node

import path from "node:path";
import { buildSkillFolderTarget, distRoot } from "./lib/build-utils.js";

buildSkillFolderTarget(path.join(distRoot, "qwen-code", ".qwen", "skills"), "qwen-code");
console.log("Built Qwen Code skill projection.");
