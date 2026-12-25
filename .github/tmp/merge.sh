# Runs this branch against the browser tests in #159.
set -e
git config user.name tmp
git config user.email tmp@example.com
git merge -q --no-edit -X theirs origin/claude/browser-tests
sed -i 's/elementTarget(e.target!)/e.target as Element/' src/lib/commands.ts
cp .github/tmp/pr160.tsx e2e/fixtures/
cp .github/tmp/pr160.spec.ts e2e/
