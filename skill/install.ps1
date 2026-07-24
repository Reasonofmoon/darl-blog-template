#Requires -Version 7
<#
.SYNOPSIS
  Install seo-blog-pipeline skill for use on this machine / another project.

.PARAMETER Target
  claude | agents | grok | all  (default: all)

.PARAMETER ProjectPath
  Optional project root to copy harness into .claude/

.PARAMETER SkillName
  Directory name under skills/ (default: seo-blog-pipeline)
#>
param(
    [ValidateSet('claude', 'agents', 'grok', 'all')]
    [string]$Target = 'all',
    [string]$ProjectPath = '',
    [string]$SkillName = 'seo-blog-pipeline'
)

$ErrorActionPreference = 'Stop'
$SkillDir = $PSScriptRoot
$RepoRoot = Resolve-Path (Join-Path $SkillDir '..')
$ClaudeSrc = Join-Path $RepoRoot '.claude'

if (-not (Test-Path (Join-Path $ClaudeSrc 'skills\blogging-orchestrator\SKILL.md'))) {
    throw "Harness not found at $ClaudeSrc — run from a full clone of the repo."
}

function Install-ToSkillRoot {
    param([string]$Root)
    $dest = Join-Path $Root $SkillName
    Write-Host "→ $dest"
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
    Copy-Item (Join-Path $SkillDir 'SKILL.md') $dest -Force
    Copy-Item (Join-Path $SkillDir 'SPEC.md') $dest -Force
    Copy-Item (Join-Path $SkillDir 'manifest.json') $dest -Force
    if (Test-Path (Join-Path $SkillDir 'references')) {
        Copy-Item (Join-Path $SkillDir 'references') (Join-Path $dest 'references') -Recurse -Force
    }
    $bundle = Join-Path $dest 'bundle'
    New-Item -ItemType Directory -Force -Path $bundle | Out-Null
    Copy-Item (Join-Path $ClaudeSrc 'agents') (Join-Path $bundle 'agents') -Recurse -Force
    Copy-Item (Join-Path $ClaudeSrc 'skills') (Join-Path $bundle 'skills') -Recurse -Force
    Set-Content -Path (Join-Path $bundle 'SOURCE_REPO.txt') -Value $RepoRoot.Path -Encoding utf8
    Write-Host "  bundle agents: $((Get-ChildItem (Join-Path $bundle 'agents\*.md')).Count)"
    Write-Host "  bundle skills: $((Get-ChildItem (Join-Path $bundle 'skills') -Directory).Count)"
}

$targets = switch ($Target) {
    'claude' { @((Join-Path $HOME '.claude\skills')) }
    'agents' { @((Join-Path $HOME '.agents\skills')) }
    'grok'   { @((Join-Path $HOME '.grok\skills')) }
    'all'    {
        @(
            (Join-Path $HOME '.claude\skills'),
            (Join-Path $HOME '.agents\skills'),
            (Join-Path $HOME '.grok\skills')
        )
    }
}

foreach ($t in $targets) {
    New-Item -ItemType Directory -Force -Path $t | Out-Null
    Install-ToSkillRoot -Root $t
}

if ($ProjectPath) {
    $proj = Resolve-Path $ProjectPath
    $projClaude = Join-Path $proj '.claude'
    Write-Host "→ Project harness $projClaude"
    New-Item -ItemType Directory -Force -Path $projClaude | Out-Null
    Copy-Item (Join-Path $ClaudeSrc 'agents') (Join-Path $projClaude 'agents') -Recurse -Force
    Copy-Item (Join-Path $ClaudeSrc 'skills') (Join-Path $projClaude 'skills') -Recurse -Force
    $snippet = Join-Path $SkillDir 'references\claude-md-snippet.md'
    if (Test-Path $snippet) {
        Write-Host "  Append CLAUDE.md pointer from references/claude-md-snippet.md if needed."
    }
}

Write-Host ""
Write-Host "Done. Restart agent host if skills were already cached."
Write-Host "Verify: pwsh $($SkillDir)\scripts\verify-install.ps1"
Write-Host "Spec:   installed seo-blog-pipeline/SPEC.md"
