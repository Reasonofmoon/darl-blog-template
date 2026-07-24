#!/usr/bin/env bash
# Install seo-blog-pipeline skill for use on this machine / another project.
# Usage:
#   ./skill/install.sh
#   TARGET=claude|agents|grok|all PROJECT_PATH=/path/to/project ./skill/install.sh

set -euo pipefail

TARGET="${TARGET:-all}"
PROJECT_PATH="${PROJECT_PATH:-}"
SKILL_NAME="${SKILL_NAME:-seo-blog-pipeline}"

SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SKILL_DIR/.." && pwd)"
CLAUDE_SRC="$REPO_ROOT/.claude"

if [[ ! -f "$CLAUDE_SRC/skills/blogging-orchestrator/SKILL.md" ]]; then
  echo "Harness not found at $CLAUDE_SRC — run from a full clone." >&2
  exit 1
fi

install_to_skill_root() {
  local root="$1"
  local dest="$root/$SKILL_NAME"
  echo "→ $dest"
  mkdir -p "$dest"
  cp "$SKILL_DIR/SKILL.md" "$SKILL_DIR/SPEC.md" "$SKILL_DIR/manifest.json" "$dest/"
  if [[ -d "$SKILL_DIR/references" ]]; then
    rm -rf "$dest/references"
    cp -R "$SKILL_DIR/references" "$dest/references"
  fi
  local bundle="$dest/bundle"
  mkdir -p "$bundle"
  rm -rf "$bundle/agents" "$bundle/skills"
  cp -R "$CLAUDE_SRC/agents" "$bundle/agents"
  cp -R "$CLAUDE_SRC/skills" "$bundle/skills"
  printf '%s\n' "$REPO_ROOT" > "$bundle/SOURCE_REPO.txt"
  echo "  bundle agents: $(find "$bundle/agents" -name '*.md' | wc -l | tr -d ' ')"
  echo "  bundle skills: $(find "$bundle/skills" -mindepth 1 -maxdepth 1 -type d | wc -l | tr -d ' ')"
}

case "$TARGET" in
  claude) roots=("$HOME/.claude/skills") ;;
  agents) roots=("$HOME/.agents/skills") ;;
  grok)   roots=("$HOME/.grok/skills") ;;
  all)    roots=("$HOME/.claude/skills" "$HOME/.agents/skills" "$HOME/.grok/skills") ;;
  *) echo "Unknown TARGET=$TARGET" >&2; exit 1 ;;
esac

for r in "${roots[@]}"; do
  mkdir -p "$r"
  install_to_skill_root "$r"
done

if [[ -n "$PROJECT_PATH" ]]; then
  proj="$(cd "$PROJECT_PATH" && pwd)"
  proj_claude="$proj/.claude"
  echo "→ Project harness $proj_claude"
  mkdir -p "$proj_claude"
  rm -rf "$proj_claude/agents" "$proj_claude/skills"
  cp -R "$CLAUDE_SRC/agents" "$proj_claude/agents"
  cp -R "$CLAUDE_SRC/skills" "$proj_claude/skills"
  echo "  Append CLAUDE.md pointer from skill/references/claude-md-snippet.md if needed."
fi

echo ""
echo "Done. Restart agent host if skills were already cached."
echo "Verify: bash $SKILL_DIR/scripts/verify-install.sh"
echo "Spec:   installed seo-blog-pipeline/SPEC.md"
