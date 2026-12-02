// Conventional Commits for this repository. Kept in sync with the commit-msg hook
// (scripts/check-commit-msg.mjs, wired into lefthook.yml): type(scope)?: subject,
// lower-case type, scope optional, header up to 100 characters.
// https://www.conventionalcommits.org
export default {
  rules: {
    "type-enum": [
      2,
      "always",
      ["feat", "fix", "perf", "refactor", "docs", "test", "build", "ci", "chore", "revert", "style", "security"],
    ],
    "type-case": [2, "always", "lower-case"],
    "type-empty": [2, "never"],
    "scope-case": [2, "always", "lower-case"],
    "subject-empty": [2, "never"],
    "header-max-length": [2, "always", 100],
    "body-leading-blank": [2, "always"],
    "footer-leading-blank": [2, "always"],
  },
};
