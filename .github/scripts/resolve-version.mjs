// Resolves the website version without tags or releases.
// Priority: explicit override -> stored version baseline -> 1.0.
// A normal build saves the resolved version back to the private baseline ref;
// a test build uses the same calculation but never writes that ref.

import fs from "node:fs";

const overrideInput = (process.env.VERSION_OVERRIDE || "").trim();
const currentInput = (process.env.CURRENT_VERSION || "").trim();

function fail(message) {
  console.log(`::error::${message}`);
  process.exit(1);
}

function warn(message) {
  console.log(`::warning::${message}`);
}

function parseVersion(input, source) {
  const cleaned = input.trim().replace(/^v/i, "");

  if (/^[0-9]+$/.test(cleaned)) {
    return { parts: 2, major: Number(cleaned), minor: 0, patch: 0 };
  }

  const two = /^([0-9]+)\.([0-9]+)$/.exec(cleaned);
  if (two) {
    const major = Number(two[1]);
    const minor = Number(two[2]);
    if (minor > 9) {
      fail(`Invalid ${source} '${input}'. The minor digit must be 0–9.`);
    }
    return { parts: 2, major, minor, patch: 0 };
  }

  const three = /^([0-9]+)\.([0-9]+)\.([0-9]+)$/.exec(cleaned);
  if (three) {
    const major = Number(three[1]);
    const minor = Number(three[2]);
    const patch = Number(three[3]);
    if (minor > 9 || patch > 9) {
      fail(`Invalid ${source} '${input}'. The middle and last digits must be 0–9.`);
    }
    return { parts: 3, major, minor, patch };
  }

  fail(`Invalid ${source} '${input}'. Use X, X.Y, or X.Y.Z (for example 4.1).`);
}

function formatVersion(version) {
  return version.parts === 3
    ? `${version.major}.${version.minor}.${version.patch}`
    : `${version.major}.${version.minor}`;
}

function compareVersions(a, b) {
  const left = [a.major, a.minor, a.parts === 3 ? a.patch : 0];
  const right = [b.major, b.minor, b.parts === 3 ? b.patch : 0];
  for (let index = 0; index < 3; index += 1) {
    if (left[index] !== right[index]) return left[index] - right[index];
  }
  return 0;
}

function nextVersion(version) {
  if (version.parts === 3) {
    if (version.patch < 9) {
      return { ...version, patch: version.patch + 1 };
    }
    if (version.minor < 9) {
      return { parts: 3, major: version.major, minor: version.minor + 1, patch: 0 };
    }
    return { parts: 3, major: version.major + 1, minor: 0, patch: 0 };
  }

  if (version.minor < 9) {
    return { ...version, minor: version.minor + 1 };
  }
  return { parts: 2, major: version.major + 1, minor: 0, patch: 0 };
}

const current = currentInput ? parseVersion(currentInput, "stored version baseline") : null;
let resolved;
let source;

if (overrideInput) {
  resolved = parseVersion(overrideInput, "version override");
  source = "override";
} else if (current) {
  resolved = nextVersion(current);
  source = "stored baseline";
} else {
  resolved = { parts: 2, major: 1, minor: 0, patch: 0 };
  source = "initial version";
}

if (current && compareVersions(resolved, current) < 0) {
  warn(
    `Version ${formatVersion(resolved)} is lower than stored APP_VERSION ${formatVersion(current)}. Continuing with the requested version.`,
  );
}

const version = formatVersion(resolved);
const output = [
  `version=${version}`,
  `label=v${version}`,
  `previous=${current ? formatVersion(current) : "none"}`,
  `source=${source}`,
].join("\n") + "\n";

if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, output);
} else {
  process.stdout.write(output);
}

console.log(`Resolved website version: v${version} (${source})`);
