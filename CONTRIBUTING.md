# Contributing to the PostQueen CLI

Thanks for helping. This repository holds the `postqueen` CLI, the agent skill that teaches an agent to run it, and the plugin manifests that install the skill into Claude Code, Cursor, Grok Build, Gemini CLI, Qwen Code and DeepSeek Harness.

## Set up

You need Node.js 20.19 or newer (22.12 or newer on Node 22).

```bash
git clone https://github.com/GkhanKINAY/postqueen-agent.git
cd postqueen-agent
npm install        # or pnpm install; lockfiles are not committed
npm test           # builds dist/index.js with tsup, then runs test/*.test.mjs
```

To try a command against PostQueen Cloud, run `node dist/index.js auth:login`, or set `POSTQUEEN_API_KEY` to the key from Connections > API key. Set `POSTQUEEN_API_URL` only to point at your own self-hosted server.

## Where things live

| Path | What it is |
| --- | --- |
| `src/index.ts` | Every command, its flags, its `--help` text and examples, and the shared argument checks |
| `src/commands/` | One file per area (`posts`, `integrations`, `analytics`, `media`, `upload`, `auth`): what each command does and prints |
| `src/api.ts` | The calls to PostQueen's public API (`/public/v1/...`) |
| `test/cli.test.mjs` | Runs the built CLI against a local stand-in for the API and checks what it prints, how it exits and what it sends |
| `SKILL.md` | The agent skill. `skills/postqueen/SKILL.md` is a copy: run `npm run sync-skill` after you edit it |
| `.claude-plugin/`, `.cursor-plugin/`, `.grok-plugin/`, `gemini-extension.json` | Plugin and marketplace manifests |
| `plugins/dsh-postqueen/` | The DeepSeek Harness plugin, which connects over MCP. It has its own tests: `npm --prefix plugins/dsh-postqueen test` |
| `README.md`, `NPM_README.md` | The GitHub page and the npm page. Change both when a command or flag changes |

## Adding or changing a command

1. Check the route in the public API first: the command must call what the API already serves, with the same method and body.
2. Add the call to `src/api.ts` and the command to `src/commands/`, following the pattern there: one status line, then the JSON result, and errors on stderr with exit code 1.
3. Register it in `src/index.ts` with a description, flags and at least one example.
4. Add tests to `test/cli.test.mjs`: what is sent, what is printed, and the usage errors that must stop before any API call.
5. List it in the command tables of `README.md` and `NPM_README.md`, and where an agent needs it in `SKILL.md` (then `npm run sync-skill`).
6. Describe the change under `## [Unreleased]` in `CHANGELOG.md`.

## Writing

- User-facing text is plain sentences. Avoid em dashes; split the thought or use a comma.
- Call products and menus by their current names, such as Connections > API key, Google Business Profile, DEV and Listmonk.
- In descriptions, the agent writes the posts and PostQueen schedules and publishes them.

## Pull requests

- Branch from `main` and keep one change per pull request.
- Fill in the pull request template, and run `npm test` before you push.
- Releases (the version bump in `package.json` and every manifest, the changelog section, the npm publish) are made by the maintainer. See [PUBLISHING.md](PUBLISHING.md).

## Reporting a vulnerability

Do not open a public issue. Follow the [security policy](https://github.com/GkhanKINAY/postqueen-app/blob/main/SECURITY.md) of the PostQueen app, which covers this CLI and its npm package.

## License

By contributing, you agree that your contribution is licensed under the [AGPL-3.0 license](LICENSE), like the rest of this repository.
