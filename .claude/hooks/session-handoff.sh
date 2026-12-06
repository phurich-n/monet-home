#!/usr/bin/env bash
# SessionStart (startup|clear|compact): re-inject the lead's handoff note and repo state,
# so a fresh or compacted context picks up where the last one stopped.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0

echo "# Session handoff (injected by .claude/hooks/session-handoff.sh)"
echo "Read CLAUDE.md, PLAN.md and docs/handoff.md before acting. Keep docs/handoff.md current (see CLAUDE.md > Context handoff)."
echo
if [ -f docs/handoff.md ]; then
  cat docs/handoff.md
else
  echo "(docs/handoff.md does not exist yet: create it at the next milestone.)"
fi

if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo
  echo "## Repo state"
  echo "Branch: $(git branch --show-current 2>/dev/null)"
  echo "Recent commits:"
  git log --oneline -5 2>/dev/null || echo "(no commits yet)"
  echo "Uncommitted changes:"
  git status --short 2>/dev/null | head -20
fi
exit 0
