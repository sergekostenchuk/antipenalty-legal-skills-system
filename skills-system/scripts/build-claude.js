#!/usr/bin/env node

import path from "node:path";
import { buildSkillFolderTarget, distRoot } from "./lib/build-utils.js";

buildSkillFolderTarget(path.join(distRoot, "claude", "skills"), "claude");
console.log("Built Claude skill projection.");
