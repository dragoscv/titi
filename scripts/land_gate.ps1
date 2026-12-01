<#
Land gate for the titi repo -- the `landGate.titi` entry in agentq-config.json.

Why it exists: agentq runs a repo's land gate inside a freshly reset slot, and it
only installs dependencies when `git diff --name-only <base> HEAD` shows a lockfile
change. A land whose topic does NOT touch pnpm-lock.yaml therefore reaches the gate
with NO node_modules, and a bare `pnpm ...` fails there and blocks every land.

What it runs: the repo's OWN gate -- scripts/gates.ps1, the `pwsh` lane the repo
documents in its header. The `-Only js` lane is `pnpm turbo run typecheck lint test`
plus the coverage run ci.yml uses (`vitest run --coverage`, 95 % thresholds). The
native/desktop lanes are NOT run: they are cargo/gradle toolchains a JS gate slot
does not carry, and a land gate must stay runnable from a bare checkout.

Exit 0 = the branch may land. Non-zero = it may not.
#>
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'

# This script lives at <repo>\scripts\land_gate.ps1, so the repo root is its parent.
# Resolve everything from the SCRIPT's directory: the caller's cwd is not our cwd.
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

if (Test-Path (Join-Path $root 'node_modules')) {
    Write-Host 'land_gate: node_modules present - skipping install'
} else {
    Write-Host 'land_gate: node_modules absent - running pnpm install --frozen-lockfile --prefer-offline'
    & pnpm install --frozen-lockfile --prefer-offline
    if ($LASTEXITCODE -ne 0) {
        [Console]::Error.WriteLine("land_gate: pnpm install FAILED ($LASTEXITCODE) - cannot gate this slot")
        exit $LASTEXITCODE
    }
    Write-Host 'land_gate: install done'
}

Write-Host 'land_gate: scripts/gates.ps1 -Only js (the repo gate)'
& pwsh -NoProfile -File (Join-Path $root 'scripts\gates.ps1') -Only js
$code = $LASTEXITCODE
if ($code -ne 0) { Write-Host "land_gate: FAILED ($code)" } else { Write-Host 'land_gate: PASS' }
exit $code
