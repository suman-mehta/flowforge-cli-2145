#!/usr/bin/env node
import { promises as fs } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);

async function initProject(projectName) {
  const cwd = process.cwd();
  const projectPath = path.resolve(cwd, projectName);
  await fs.mkdir(projectPath, { recursive: true });

  const pkg = {
    name: projectName,
    version: "0.1.0",
    scripts: {
      start: "node index.js"
    }
  };
  await fs.writeFile(
    path.join(projectPath, "package.json"),
    JSON.stringify(pkg, null, 2)
  );

  const entry = `console.log("🚀 ${projectName} is ready!");`;
  await fs.writeFile(path.join(projectPath, "index.js"), entry);

  console.log(`✅ Project "${projectName}" created at ${projectPath}`);
  process.exit(0);
}

function runTask(command, args = []) {
  const result = spawnSync(command, args, { stdio: "inherit" });
  if (result.error) {
    console.error(`❌ Task failed: ${result.error.message}`);
    process.exit(1);
  }
  process.exit(result.status ?? 0);
}

if (args.length === 0) {
  console.error("❗ No command provided. Use 'init <name>' or 'run <cmd> [args...]'.");
  process.exit(1);
}

const [cmd, ...rest] = args;

switch (cmd) {
  case "init":
    if (!rest[0]) {
      console.error("❗ Project name is required for init.");
      process.exit(1);
    }
    initProject(rest[0]);
    break;
  case "run":
    if (!rest[0]) {
      console.error("❗ Command to run is required for run.");
      process.exit(1);
    }
    runTask(rest[0], rest.slice(1));
    break;
  default:
    console.error(`❗ Unknown command: ${cmd}`);
    process.exit(1);
}
