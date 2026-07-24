#Requires -Version 7
param(
    [string]$SkillName = 'seo-blog-pipeline',
    [string]$Root = ''
)

$ErrorActionPreference = 'Stop'
$failed = 0

function Test-SkillRoot([string]$path) {
    Write-Host "Checking $path"
    $need = @(
        'SKILL.md',
        'SPEC.md',
        'manifest.json',
        'bundle\SOURCE_REPO.txt',
        'bundle\skills\blogging-orchestrator\SKILL.md',
        'bundle\agents\content-planner.md',
        'bundle\agents\prompt-engineer.md',
        'bundle\agents\blog-writer.md',
        'bundle\agents\seo-reviewer.md',
        'bundle\agents\publisher.md',
        'bundle\agents\publish-runner.md',
        'bundle\skills\content-plan\SKILL.md',
        'bundle\skills\blog-prompt-craft\SKILL.md',
        'bundle\skills\blog-draft\SKILL.md',
        'bundle\skills\seo-audit\SKILL.md',
        'bundle\skills\blog-publish\SKILL.md',
        'bundle\skills\blog-go-live\SKILL.md'
    )
    foreach ($n in $need) {
        $p = Join-Path $path $n
        if (-not (Test-Path $p)) {
            Write-Host "  MISSING $n" -ForegroundColor Red
            $script:failed++
        }
    }
    $agents = @(Get-ChildItem (Join-Path $path 'bundle\agents\*.md') -ErrorAction SilentlyContinue)
    $skills = @(Get-ChildItem (Join-Path $path 'bundle\skills') -Directory -ErrorAction SilentlyContinue)
    if ($agents.Count -lt 6) { Write-Host "  agents count $($agents.Count) < 6" -ForegroundColor Red; $script:failed++ }
    if ($skills.Count -lt 7) { Write-Host "  skills count $($skills.Count) < 7" -ForegroundColor Red; $script:failed++ }
    if ($failed -eq 0) { Write-Host "  OK" -ForegroundColor Green }
}

$roots = if ($Root) {
    @($Root)
} else {
    @(
        (Join-Path $HOME ".claude\skills\$SkillName"),
        (Join-Path $HOME ".agents\skills\$SkillName"),
        (Join-Path $HOME ".grok\skills\$SkillName")
    ) | Where-Object { Test-Path $_ }
}

if (-not $roots -or $roots.Count -eq 0) {
    # allow verifying source tree package without install
    $src = Resolve-Path (Join-Path $PSScriptRoot '..')
    Write-Host "No installed roots; verifying source package layout at $src"
    if (-not (Test-Path (Join-Path $src 'SPEC.md'))) { throw 'SPEC.md missing in skill/' }
    if (-not (Test-Path (Join-Path $src '..\.claude\skills\blogging-orchestrator\SKILL.md'))) {
        throw 'Source harness missing'
    }
    Write-Host "Source package OK (run install.ps1 to install)." -ForegroundColor Green
    exit 0
}

foreach ($r in $roots) { Test-SkillRoot $r }

if ($failed -gt 0) {
    Write-Host "FAILED checks: $failed" -ForegroundColor Red
    exit 1
}
Write-Host "All installed skill roots OK." -ForegroundColor Green
exit 0
