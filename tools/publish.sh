#!/bin/zsh
# Commit + push the day's release to GitHub (Pages updates itself). sell/ and pro/ stay private (.gitignore).
# Usage: tools/publish.sh "commit message"
set -e
cd ${0:A:h:h}
[[ $(gh api user -q .login) == trangro1496 ]] || { echo "gh is not logged in as trangro1496: run gh auth switch -u trangro1496"; exit 3; }
git add -A
git diff --cached --quiet && { echo "nothing to publish"; exit 0; }
git commit -qm "$1"
git push -q origin main
echo "pushed $(git rev-parse --short HEAD)"
