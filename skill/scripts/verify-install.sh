#!/usr/bin/env bash
set -euo pipefail

SKILL_NAME="${SKILL_NAME:-seo-blog-pipeline}"
ROOT="${ROOT:-}"
failed=0

check_root() {
  local path="$1"
  echo "Checking $path"
  local need=(
    SKILL.md SPEC.md manifest.json
    bundle/SOURCE_REPO.txt
    bundle/skills/blogging-orchestrator/SKILL.md
    bundle/agents/content-planner.md
    bundle/agents/prompt-engineer.md
    bundle/agents/blog-writer.md
    bundle/agents/seo-reviewer.md
    bundle/agents/publisher.md
    bundle/agents/publish-runner.md
    bundle/skills/content-plan/SKILL.md
    bundle/skills/blog-prompt-craft/SKILL.md
    bundle/skills/blog-draft/SKILL.md
    bundle/skills/seo-audit/SKILL.md
    bundle/skills/blog-publish/SKILL.md
    bundle/skills/blog-go-live/SKILL.md
  )
  for n in "${need[@]}"; do
    if [[ ! -e "$path/$n" ]]; then
      echo "  MISSING $n"
      failed=$((failed + 1))
    fi
  done
  local ac sc
  ac=$(find "$path/bundle/agents" -name '*.md' 2>/dev/null | wc -l | tr -d ' ')
  sc=$(find "$path/bundle/skills" -mindepth 1 -maxdepth 1 -type d 2>/dev/null | wc -l | tr -d ' ')
  [[ "$ac" -ge 6 ]] || { echo "  agents count $ac < 6"; failed=$((failed + 1)); }
  [[ "$sc" -ge 7 ]] || { echo "  skills count $sc < 7"; failed=$((failed + 1)); }
  [[ $failed -eq 0 ]] && echo "  OK"
}

if [[ -n "$ROOT" ]]; then
  check_root "$ROOT"
else
  found=0
  for r in \
    "$HOME/.claude/skills/$SKILL_NAME" \
    "$HOME/.agents/skills/$SKILL_NAME" \
    "$HOME/.grok/skills/$SKILL_NAME"
  do
    if [[ -d "$r" ]]; then
      found=1
      check_root "$r"
    fi
  done
  if [[ $found -eq 0 ]]; then
    SRC="$(cd "$(dirname "$0")/.." && pwd)"
    echo "No installed roots; verifying source package at $SRC"
    [[ -f "$SRC/SPEC.md" ]]
    [[ -f "$SRC/../.claude/skills/blogging-orchestrator/SKILL.md" ]]
    echo "Source package OK (run install.sh to install)."
    exit 0
  fi
fi

if [[ $failed -gt 0 ]]; then
  echo "FAILED checks: $failed"
  exit 1
fi
echo "All installed skill roots OK."
exit 0
