# Publishing the PostQueen CLI to npm

## Quick Publish (package name: "postqueen")

```bash
# From the root of an up-to-date clone of this repository
git pull --ff-only
npm ci            # package-lock.json is git-ignored: in a fresh clone, run npm install once instead
npm test
npm run publish:npm -- --auth-type=web   # or -- --otp=123456
```

`npm run publish:npm` builds the CLI, swaps in the npm README (see below) and publishes. If npm
answers `E404 Not Found - PUT https://registry.npmjs.org/postqueen`, the npm login has expired: run
`npm login --auth-type=web` and publish again. npm refuses a version that is already on the
registry ("You cannot publish over the previously published versions"), which usually means the
clone was not pulled.

Users then install it with:

```bash
npm install -g postqueen
postqueen --help
```

## Before a release

A release is its own pull request. It changes:

- `version` in `package.json`;
- the `version` in `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`,
  `.cursor-plugin/plugin.json`, `.cursor-plugin/marketplace.json`, `.grok-plugin/plugin.json` and
  `gemini-extension.json`, so the plugins name the version npm has;
- `CHANGELOG.md`: the Unreleased entries move under the new version and its date;
- `skills/postqueen/SKILL.md`, if `SKILL.md` changed: `npm run sync-skill` copies it.

Merge it, then publish from a clone that has pulled it.

## The README npm shows

npm publishes whatever `README.md` is in the tarball, and it cannot be pointed at another file. The
npm-facing README therefore lives in **`NPM_README.md`**, and publishing goes through:

```bash
npm run publish:npm -- --otp=123456
```

That script swaps `NPM_README.md` in as `README.md` (backing the original up to
`.readme-github.bak`), runs `npm publish --access public`, and restores the GitHub README afterwards,
even if the publish fails.

**Do not publish with a bare `npm publish`.** A `prepack` hook is not enough: the readme npm stores
in the registry metadata (the text npmjs.com renders on the package page) is read from the working
directory, not from the tarball. Swapping during pack ships a correct tarball behind a stale package
page. `prepublishOnly` runs `node scripts/npm-readme.js check` and aborts if `README.md` is not the
npm copy.

Edit `NPM_README.md` for what npm users read, and `README.md` for what GitHub visitors read. After a
publish, `git status` must be clean. If `README.md` still holds the npm copy (an interrupted run),
restore it with `git checkout -- README.md`.

npm never updates the README of an already-published version, so **bump the version and republish**
after any README change.

## After publishing

npm can take a few minutes to show the new version. Check the registry itself rather than a cached
copy:

```bash
npm view postqueen version --prefer-online
npm install -g postqueen@latest --prefer-online
postqueen --version
```

Then:

- create the GitHub release `vX.Y.Z` with the changelog section as its notes;
- update the CLI version in the docs (`facts/facts.json` in postqueen-docs) and the CLI reference
  if commands or flags changed.

## Testing before publishing

```bash
npm test                     # builds dist/ and runs the CLI against a local stand-in for the API
node dist/index.js --help
npm pack --dry-run           # lists what the tarball holds: dist/, README.md, SKILL.md, CHANGELOG.md, LICENSE
```

To try the exact tarball:

```bash
npm pack                     # writes postqueen-X.Y.Z.tgz
npm install -g ./postqueen-X.Y.Z.tgz
postqueen --help
npm uninstall -g postqueen
```

## Package name vs command name

| Field | Purpose | Value |
|-------|---------|-------|
| `"name"` | npm package name (what you install) | `"postqueen"` |
| `"bin"` | Command name (what you type) | `"postqueen": "./dist/index.js"` |

## Common issues

### "You do not have permission to publish" or E404 on PUT

- The npm login has expired: `npm login --auth-type=web`, then publish again.
- `npm whoami` must name an account with publish rights on `postqueen`.

### "You cannot publish over the previously published versions"

- The clone was not pulled, or the release PR has not merged: `git pull --ff-only`, then check
  `version` in `package.json`.

### "Missing required files"

- Check the `"files"` field in `package.json`.
- Run `npm pack --dry-run` to see what would be included.
- Make sure `dist/` exists and is built (`npm test` or `npm run build`).

### Command not found after install

- Check the `"bin"` field.
- Ensure `dist/index.js` starts with the shebang `#!/usr/bin/env node`.
- Reinstall: `npm uninstall -g postqueen && npm install -g postqueen`.
