#!/usr/bin/env bash
# Type-checks the library and runs its tests.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

# A type error is only a warning to `validate`, so look for one.
report="$(claude plugin validate . 2>&1)" || { echo "$report"; exit 1; }
if grep "error TS" <<<"$report"; then exit 1; fi

# An atom may import Claude Code's components and helpers/, never another piece.
if grep -rnE "from '\.{1,2}/" atoms | grep -vE "from '\.\./\.\./(builtins|helpers/[a-z-]+)'" | grep -v "import type"; then
  echo "These atoms are built from other pieces, so they belong in composites/."
  exit 1
fi

claude plugin test .
