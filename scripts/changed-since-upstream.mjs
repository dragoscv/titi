#!/usr/bin/env node
// Exit 0 ("skip") when none of the given paths changed between upstream and HEAD; exit 1 otherwise.
// Used by lefthook to skip the slow native lane on JS-only pushes.
import { execFileSync } from "node:child_process";

const paths = process.argv.slice(2);
const git = (args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();

// No upstream means this is not a developer push against a tracked branch: it is a detached HEAD
// (an agentq land slot, or a CI checkout) with no base to compare against and no native toolchain to
// run. There is nothing honest to gate there, so SKIP. Native gates still run on a real push (a
// branch with an upstream) and in CI -- ci.yml runs cargo fmt/clippy/nextest/deny and ./gradlew on main.
let upstream;
try { upstream = git(["rev-parse", "--abbrev-ref", "@{upstream}"]); } catch { process.exit(0); }
if (!upstream) { process.exit(0); }

try {
  const base = git(["merge-base", "HEAD", upstream]);
  const out = git(["diff", "--name-only", base, "HEAD", "--", ...paths]);
  process.exit(out ? 1 : 0);
} catch {
  process.exit(1);
}
