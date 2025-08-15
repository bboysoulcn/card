// Pull in our modules
import chalk from "chalk";
import boxen from "boxen";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Define options for Boxen
const options = {
  padding: 1,
  margin: 1,
  borderStyle: "round",
};

// Text + chalk definitions
const data = {
  handle: chalk.white("bboysoul"),
  twitter: chalk.gray("https://twitter.com/") + chalk.cyan("bboysoulcn"),
  github: chalk.gray("https://github.com/") + chalk.green("bboysoulcn"),
  web: chalk.cyan("https://www.bboy.app"),
  npx: `${chalk.red("npx")} ${chalk.white("bboysoul")}`,
  labelTwitter: chalk.white.bold(" Twitter:"),
  labelGitHub: chalk.white.bold("  GitHub:"),
  labelWeb: chalk.white.bold("     Web:"),
  labelCard: chalk.white.bold("    Card:"),
};

// Actual strings we're going to output
const newline = "\n";
const heading = `${data.handle}`;
const twittering = `${data.labelTwitter}  ${data.twitter}`;
const githubing = `${data.labelGitHub}  ${data.github}`;
const webing = `${data.labelWeb}  ${data.web}`;
const carding = `${data.labelCard}  ${data.npx}`;

const output =
  heading +
  newline +
  newline +
  twittering +
  newline +
  githubing +
  newline +
  webing +
  newline +
  newline +
  carding;

writeFileSync(
  join(import.meta.dirname, "bin/output"),
  chalk.green(boxen(output, options)),
);
