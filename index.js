#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import {
  indexFile,
  dbConfigFile,
  packageFile,
  tsConfigFile,
  gitIgnoreFile,
  envFile,
} from "./fileData.js";

import { input } from "@inquirer/prompts";

//  Terminal Styling & Colors
const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  magenta: "\x1b[35m",
  dim: "\x1b[2m",
};

function printBanner() {
  console.clear();
  console.log(`${colors.cyan}${colors.bright}====================================================${colors.reset}`);
  console.log(`${colors.magenta}${colors.bright}         ⚡ Welcome to ET-CLI  ⚡         ${colors.reset}`);
  console.log(`${colors.dim}       One-Click Express & TypeScript Setup Tool      ${colors.reset}`);
  console.log(`${colors.cyan}${colors.bright}====================================================${colors.reset}`);
  console.log(`${colors.yellow} Creator :${colors.reset} Satyam Sharma`);
  console.log(`${colors.yellow} GitHub  :${colors.reset} https://github.com/sharmasatyam121104-devloper`);
  console.log(`${colors.cyan}${colors.bright}----------------------------------------------------${colors.reset}\n`);
}

function validateName(name) {
  if (/[^a-zA-Z0-9_-]/.test(name)) {
    console.log(`${colors.red}❌ Error: Only letters, numbers, hyphen (-), and underscore (_) are allowed.${colors.reset}`);
    process.exit(1);
  }
}

async function main() {
  printBanner();

  const projectInputName = await input({
    message: "📦 Enter your project name:",
    default: "my-app",
  });

  validateName(projectInputName);

  const projectName = projectInputName.trim().toLowerCase();
  const rootDir = process.cwd();
  const projectDir = path.join(rootDir, projectName);

  if (fs.existsSync(projectDir)) {
    console.log(`${colors.red}❌ Error: A directory named '${projectName}' already exists!${colors.reset}`);
    process.exit(1);
  }

  console.log(`\n${colors.cyan}📁 Creating project structure...${colors.reset}`);
  fs.mkdirSync(projectDir);

  const folders = [
    "src",
    "src/controllers",
    "src/models",
    "src/routes",
    "src/utils",
    "src/config",
  ];

  folders.forEach((folder) => {
    fs.mkdirSync(path.join(projectDir, folder), {
      recursive: true,
    });
  });

  console.log(`${colors.cyan}📝 Generating configuration and source files...${colors.reset}`);

  fs.writeFileSync(
    path.join(projectDir, "src/index.ts"),
    indexFile(projectName)
  );

  fs.writeFileSync(
    path.join(projectDir, "src/config/db.config.ts"),
    dbConfigFile()
  );

  fs.writeFileSync(
    path.join(projectDir, "package.json"),
    packageFile(projectName)
  );

  fs.writeFileSync(
    path.join(projectDir, "tsconfig.json"),
    tsConfigFile()
  );

  fs.writeFileSync(
    path.join(projectDir, ".gitignore"),
    gitIgnoreFile()
  );

  fs.writeFileSync(
    path.join(projectDir, ".env"),
    envFile(projectName)
  );

  console.log(`${colors.yellow}📦 Installing dependencies via npm... (This may take a moment)${colors.reset}\n`);

  execSync("npm install", {
    cwd: projectDir,
    stdio: "inherit",
  });

  console.log(`\n${colors.green}${colors.bright}✨ Success! Project '${projectName}' created successfully by ET-CLI.${colors.reset}`);
  console.log(`${colors.cyan}👉 Get started by running the following commands:${colors.reset}\n`);
  console.log(`   ${colors.bright}cd ${projectName}${colors.reset}`);
  console.log(`   ${colors.bright}npm run dev${colors.reset}\n`);
  console.log(`${colors.magenta}Happy Coding! 🚀 - Satyam Sharma${colors.reset}\n`);
}

main();