# Changelog

All notable changes to the PostQueen CLI will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.35] - 2026-12-12

### Fixed

- `media:status`: the help, the skill, the README, the npm page and `SUPPORTED_FILE_TYPES.md` decide by `ready`, not by `status`. Since PostQueen v3.6.195 the API answers an MP4 whose conversion failed with `status: "failed"`, `ready: true` and a `warning`, and that file is published as uploaded, while the skill told the agent to upload another file. A file that cannot be used answers `ready: false` with an `error`.
- `posts:attachments` keeps the cover and alt text of a file that stays. The CLI sends only each file's path, and from PostQueen v3.6.200 the API keeps the cover and alt text the post already had for that path; before, they were lost. A new file has none. The `--media` help, the skill, the README and the npm page say so.
- The `posts:create --help` examples that pass no `--settings` use a Bluesky channel ID instead of an X one, because X refuses a post without `who_can_reply_post`, drafts included. The X example with reply settings stays.
- `media:list --search`: the help, the skill, the README and the npm page say that a file uploaded with `postqueen upload` before PostQueen v3.6.200 has no original name, so the search reads its stored name, the end of its path; from v3.6.200 it is found by its own file name.
- `upload` sends the local file's base name as the multipart filename, which PostQueen keeps as the original name from v3.6.200. On Windows it sent the whole path, since the CLI split it at `/` only.
- Every example that schedules a post, in the `--help`, the skill, the README, the npm page, the guides, the DeepSeek Harness skill and `examples/`, is dated 2027-06-01, and the skill's week loop runs Monday 2027-06-07 to Wednesday 2027-06-09. A post with a past date publishes at once, so a copied example went out immediately. The `posts:list` ranges shown with those examples moved with them.
- The skill says the date is required except with `-t now`.
- The README and npm page no longer say the CLI reschedules posts. It moves them between draft and scheduled, and a post's time is changed in the app.
- In `examples/`, `thread-post.json` and `multi-platform-post.json` give X its required `who_can_reply_post`, and `youtube-video.json` posts a video with the picture as its `thumbnail`, since YouTube takes one video and nothing else. The command-line guide, `EXAMPLES.md`, `QUICK_START.md`, `HOW_TO_RUN.md` and `SUMMARY.md` use a Bluesky channel ID where they pass no settings, give every `posts:create` a date, list `-t now`, give an item with no media `-m ""` instead of sending the reader to `--json`, and upload the files of the full example instead of passing links to another site.

## [2.0.34] - 2026-12-10

2.0.34 was not published on 2026-12-08 (npm's latest is 2.0.33), so this release also carries the changes made after it.

### Added

- `posts:attachments <id>` replaces the media of a post that has not been published (`PUT /public/v1/posts/:id/attachments`). `-m` takes the full new list of paths, comma-separated and repeatable, and `--clear` removes every attachment. Only the main post's media change; its content, settings and date stay. An empty `-m`, such as an unset shell variable, is refused instead of removing the media.
- `media:list` pages through the media library, newest first, 18 files to a page (`GET /public/v1/media`), with `--page` and `--search`, so a file uploaded before can go on a post again.
- `media:status <id>` says whether an uploaded video is `processing`, `ready` or `failed` (`GET /public/v1/media/:id/status`). A converted video gets a new path, and this answer carries it.
- The skill, the README and the npm page describe the three commands.
- `CONTRIBUTING.md`: setting up, where things live, and the steps for adding a command.
- `posts:create -t now` publishes right away, and needs no `-s`: the API publishes a `now` post at once, so the CLI sends the current time.
- `media:list --type image`, `image-static` (JPEG and PNG only) or `video` lists one kind of file, as the API's `type` filter does.

### Changed

- The Claude Code, Cursor and Grok Build manifests name the networks as PostQueen does: Google Business Profile, DEV and Listmonk instead of Google My Business, Dev.to and ListMonk, and they say channels instead of integrations. The Claude Code marketplace gives the plugin's real version, 2.0.34, instead of 1.0.0.
- The npm keywords say what the package is (`social-media-scheduler`, `agent-skill`, `mcp`, `claude-code`, `codex`, `cursor`, `gemini-cli`, `openclaw` and the main networks), and the homepage of the package and the plugins is https://postqueen.ai/cli.
- The README's star pill links to the repository, because `/stargazers` asks a signed-out visitor to sign in, and the README and npm page drop the NEW pills on Grok Bot and Muse.
- The skill counts PostQueen's MCP tools as 28 with OAuth sign-in and 29 with the API key. PostQueen v3.6.189 added `postAnalyticsTool`, which reads one post's numbers per day.
- The skill no longer says X connects only after the trial. Since PostQueen v3.6.189 the trial has the whole plan: X can be connected and posted to during it, paid from the workspace's credits.
- The skill and the provider guides give Instagram's `post_type` as `post` or `story` (a post with one video goes out as a Reel, and `reel` is still accepted), and name `made_with_ai`, which labels stories too since v3.6.189.
- The skill gives PostQueen's upload limits: images up to 10 MB, videos up to 1 GB.
- The DeepSeek Harness plugin's skill and README say that `integrationList` also lists channels that cannot publish (`disabled`, `refreshNeeded`, `inBetweenSteps`), whose posts are saved but fail at their time, and they name `postAnalyticsTool`.
- The skill says that `integrations:list` also returns `refreshNeeded` and `inBetweenSteps` from PostQueen v3.6.192, and that a channel with `disabled`, `refreshNeeded` or `inBetweenSteps` set cannot publish, so the agent asks the user to fix it first.

### Fixed

- `posts:create --json` records the post as made with the CLI, as the flags do. A file that names its own `creationMethod` keeps it.
- `SUPPORTED_FILE_TYPES.md` lists what PostQueen accepts: JPEG, PNG, GIF and WebP images up to 10 MB, MP4 and MOV videos up to 1 GB (a MOV is converted to MP4), and AVIF, BMP and TIFF into the library only. It listed audio, documents and video formats the API refuses.
- `auth:status` prints the reason PostQueen gives when it refuses the credentials, and the step that fits it. It said they were expired or invalid whatever the reason. "A workspace admin needs to approve this app again" (from PostQueen v3.6.192) asks for an admin, since running `auth:login` again does not help; "No subscription found" says the workspace has no active plan; "Invalid API key" and "No API Key found" ask for the key; "Invalid OAuth token" sends the user to `auth:login`.

## [2.0.33] - 2026-11-26

### Changed

- The skill counts PostQueen's MCP tools as 27 with OAuth sign-in and 28 with the API key. PostQueen v3.6.176 added `integrationConnectTool`, which returns a link where the user connects a new channel, `postAttachmentsTool`, which replaces the media of a post that has not gone out, and `integrationAnalyticsTool`, which reads one channel's numbers per day.
- The DeepSeek Harness plugin's skill tells the agent to offer a connect link when the user names a network that is not connected, to replace a post's media with `postAttachmentsTool`, and to read a channel's numbers with `integrationAnalyticsTool`. Its README lists the three new tools.

## [2.0.32] - 2026-10-27

### Removed

- The retired network is gone from the skill, the guides, the CLI's `--help` examples, the example JSON files, the npm keywords, the README and npm page, the Claude Code, Cursor, Grok Build and Gemini CLI manifests, and the DeepSeek Harness skill. They list the 30 networks PostQueen supports. Commands and flags are unchanged.

### Changed

- The worked examples now use Lemmy (search communities with the `subreddits` tool, then post to them), Pinterest (pick a board with the `boards` tool) and Whop (`experiences` takes the ID that `companies` returns). They show the same steps as before: read the channel's settings, run its helper tool, and put the result in the post's settings. `examples/lemmy-post.json` replaces the old example file.

## [2.0.31] - 2026-10-27

### Changed

- The skill counts PostQueen's MCP tools as 24 with OAuth sign-in and 25 with the API key. PostQueen v3.6.166 added `deletePostTool`, which deletes a post (its description tells the agent to show the post and ask first), and `mediaStatusTool`, which says when an uploaded video is ready.
- The DeepSeek Harness plugin's skill says that attachments can carry alt text and a video cover, and tells the agent to show the user a post and wait for an explicit yes before `deletePostTool` deletes it. Its README lists both new tools.

## [2.0.30] - 2026-10-21

### Changed

- The skill counts PostQueen's MCP tools as 22 with OAuth sign-in and 23 with the API key, now that the server has `uploadLinkTool` for agents that upload local files with `curl`.

## [2.0.29] - 2026-10-21

### Changed

- The CLI's API key hint says Connections > API key, the name of the menu entry in the app. It said API Keys, which is the Settings tab's name.
- The plugin logo (`assets/logo.svg`, shown by the Cursor and Grok plugins) and the README banners use PostQueen's new logo, the crown speech bubble.
- `auth:login` no longer tells you to open the link again after signing in to PostQueen. Since PostQueen v3.6.127 the sign-in returns to the approval page by itself. The skill says the same, and keeps "open the printed link again" as the fallback.

## [2.0.28] - 2026-10-15

### Added

- `auth:login` signs in through the browser. It opens PostQueen's consent page, you approve the CLI, and the token goes straight into `~/.postqueen/credentials.json`. The CLI registers itself with PostQueen's OAuth server the way Claude Code and Cursor do: a loopback callback on `127.0.0.1` and PKCE, with the `state` and `iss` of the reply checked. Each sign-in adds its own entry under Connections > Approved Apps. `--no-browser` prints the link instead of opening it. On a self-hosted server without these OAuth routes, it says so and points to `POSTQUEEN_API_KEY`. `--auth-server` still runs the device flow against a server you name.

### Changed

- The skill no longer tells an agent to ask for the API key and export it. A security scan (Snyk W007 on skills.sh) flagged that, because the key ended up in the conversation. The agent now runs `postqueen auth:login`, and where there is no browser it asks the user to set `POSTQUEEN_API_KEY` themselves. It never sets the key itself. `POSTQUEEN_API_URL` is described as self-hosted only, and the OpenClaw metadata no longer requires `POSTQUEEN_API_KEY`.
- The browser is opened without a shell on macOS and Linux, so nothing in the sign-in link can reach one, and detached, so the CLI never waits for the browser to close.
- `auth:logout` says that it only removes the login from this computer, and that the CLI stays under Connections > Approved Apps until it is revoked there.

## [2.0.27] - 2026-09-26

### Changed

- The skill (`SKILL.md`) lists every network PostQueen supports in one place, with the two conditions that come from the product: X connects once the workspace's 7-day trial ends, and Hashnode needs Hashnode Pro. The TikTok examples use `PUBLIC_TO_EVERYONE`, and the privacy note says to use what the account allows.
- The npm page lists the AI agents in the homepage's order. No code changes.

## [2.0.26] - 2026-09-24

### Changed

- The npm page now matches the GitHub README: the PostQueen CLI banner, colour badges, the AI agents and networks card, and the PostQueen Cloud trial. No code changes.

## [2.0.25] - 2026-09-23

### Fixed
- Unknown commands and flags are errors. `postqueen post:create` printed nothing and exited 0, and a mistyped flag such as `posts:list --startdate` was dropped, so the command ran with its default. Both now print one line, such as `❌ Unknown argument: startdate. Run "postqueen posts:list --help" for usage.`, and exit 1. The kebab-case and camelCase forms of a flag, such as `--start-date` and `--startDate`, both still work.
- Usage errors, such as a missing `--content`, print one line with the reason and the help command to run, instead of the whole help block, and exit 1.
- A single-value flag given twice fails with `❌ --integrations was given more than once, but takes one value.` and exit 1. A second `-i` crashed with a TypeError, and a second `-s` sent the API a list of dates. `-c` and `-m` still repeat, once per post and comment.
- `-c` takes text that starts with "-", such as `-c "-hello"` or `-c "- item"`. `-c "-hello"` printed the help and exited 0, and `-c "- item"` sent an empty comment.
- An empty integration ID, as in `-i "id1,"` or `-i "id1,,id2"`, is caught before the API call. The check for it never ran, so the API answered "All posts must have an integration id".
- `auth:login` without `--auth-server` or `POSTQUEEN_AUTH_SERVER` prints one line to stderr that says where to get the API key, and exits 1, also when `POSTQUEEN_API_KEY` is set (it exited 0 then). PostQueen's API has no `/device/*` routes, so the device flow still runs only against an auth server you name, such as the one in `server/`.

### Added
- `npm test` builds the CLI and runs it against a local stand-in for the API (`test/cli.test.mjs`).

### Changed
- The GitHub-only guides use real flags, which the strict parser now requires. `PROVIDER_SETTINGS.md`, `INTEGRATION_SETTINGS_DISCOVERY.md`, `QUICK_START.md`, `examples/EXAMPLES.md`, `examples/COMMAND_LINE_GUIDE.md` and the two example scripts no longer use `-p`, `--image`, `--comments` or `posts:list -l/-p/-s`, which the CLI never had. Every `posts:create` example now passes the required `-s` date and `-i` ID, and delays are in minutes. The example JSON files match.
- Removed `SYNTAX_UPGRADE.md`, `FEATURES.md` and `PROVIDER_SETTINGS_SUMMARY.md`. They described flags the CLI never had and repeated the guides above.

## [2.0.24] - 2026-09-23

### Fixed
- `engines.node` now says `^20.19.0 || >=22.12.0`. 2.0.23 stops at start on Node 18 with `ERR_REQUIRE_ESM`, so npm now warns before installing on a Node it cannot run on.
- `auth:status` exits with code 1 when no credentials are set, when the API rejects them, or when they could not be checked. It exited 0 in every case, so a script could not tell.
- The Claude, Cursor, Grok and Gemini CLI plugin manifests said 2.0.22. They now carry the package version.

## [2.0.23] - 2026-09-23

### Added
- DeepSeek Harness plugin: `plugins/dsh-postqueen` is a `dsh` bundle (`dsh plugin --profile web add "github:GkhanKINAY/postqueen-agent#path:/plugins/dsh-postqueen"`). It mounts one `@deepseek-ai/dsh-mcp-client` row pointed at the PostQueen MCP server (`https://api.postqueen.ai/mcp`, Bearer auth from `POSTQUEEN_API_KEY`) and registers a `postqueen` skill describing the integrationList → integrationSchema → integrationSchedulePostTool workflow. Self-hosted instances override `baseUrl` on the `postqueen` row. It is not published on npm.
- Gemini CLI extension: a root `gemini-extension.json`, so the repo installs with `gemini extensions install https://github.com/GkhanKINAY/postqueen-agent` and loads the `postqueen` skill. Like the other plugins it registers no MCP server.
- README: Gemini CLI and Qwen Code install steps. Qwen Code installs the Claude Code marketplace directly.

### Changed
- The Claude Code and Cursor plugin descriptions, and the skill's description row, name every supported platform instead of six.
- README and NPM_README rewritten as a short CLI page: install, the API key location (Connections > API Keys, admins only), the command table, the real output format (one status line, then JSON), the skill and plugin installs, and links. The per-network examples, which named helper tools and settings that do not exist, now point to `integrations:settings` and the command reference instead.
- The npm package description no longer says every command returns clean JSON.
- `LICENSE` now carries the full AGPL-3.0 text, with the existing copyright line above it and the existing notice below it, so GitHub detects the license.
- `auth:login` no longer has a default auth server. PostQueen runs none (the old default, `cli-auth.postqueen.ai`, answers 404 `DEPLOYMENT_NOT_FOUND`), so without `--auth-server` or `POSTQUEEN_AUTH_SERVER` it makes no network call: it explains how to get the API key (PostQueen > Connections > API Keys, admins only) and set `POSTQUEEN_API_KEY`, and exits 1 unless that key is already set. The device flow still runs against an auth server you name. `auth:status`, the missing-credentials error, `--help` and the READMEs now put the API key first.

### Fixed
- README MCP copy: the schedule tool's wire name is `integrationSchedulePostTool` (not `schedulePostTool`). The Claude README mock now shows that name.
- The skill (`SKILL.md`, `skills/postqueen/SKILL.md`), `INTEGRATION_TOOLS_WORKFLOW.md` and the CLI's `--help` examples named helper tools and settings that do not exist. They now use only the tools the API has (Pinterest `boards`, Discord and Slack `channels`, and the rest in one table) and only real settings: no YouTube playlist or LinkedIn company setting (neither exists; a LinkedIn Page is its own channel); every required TikTok field; X `who_can_reply_post` on X examples; Instagram `post_type` `post`, `reel` or `story`. The invented tool names and the nonexistent `-p` flag are gone.
- The skill's `jq` pipelines drop the status line first (`tail -n +2`), the `--json` example uses the API's request shape, and the thread delay is in minutes (`-d 2`, not `-d 2000`).
- The skill now gives the API key location (Connections > API Keys, admins only), lists the networks marked Soon on the hosted service, lists the accepted upload formats, and describes MCP as 21 tools with a key or 20 with OAuth. The DeepSeek Harness skill and README give the same key location and no longer offer a LinkedIn pages helper.

## [2.0.22] - 2026-09-11

### Added
- `posts:settings` - Update a post's provider settings via `PUT /public/v1/posts/:id/settings` (merged: only the keys you pass change; unpublished DRAFT/QUEUE posts only). Needs a PostQueen API that serves this endpoint.
- Cursor plugin: `.cursor-plugin/plugin.json` and `.cursor-plugin/marketplace.json`, so the repo installs as a [Cursor plugin](https://cursor.com/docs/reference/plugins) next to the Claude Code plugin.
- Grok Build plugin: `.grok-plugin/plugin.json` and `.grok-plugin/marketplace.json`. Like the Claude Code and Cursor plugins it is skill/CLI-only and registers no MCP server.
- `npm run sync-skill` copies the root `SKILL.md` into `skills/postqueen/SKILL.md`.

### Changed
- `skills/postqueen/SKILL.md` is now a real file instead of a symlink to the root `SKILL.md`, so plugin installers that do not follow symlinks still get the skill. Run `npm run sync-skill` after editing `SKILL.md`.
- `posts:list` output includes each post's current `settings` when the API returns them.
- SKILL.md has four hard rules instead of two: TikTok posts must use `content_posting_method: "DIRECT_POST"`, and agents must honor the `rules` and field descriptions from `integrations:settings`. TikTok examples use `privacy_level` and `content_posting_method`.

### Fixed
- The Claude Code plugin manifest points `skills` at `./skills/postqueen` instead of `./`, so the skill is no longer loaded twice.
- `auth:login` no longer prints the host's error page when no auth server answers. PostQueen Cloud does not run one behind the default `cli-auth.postqueen.ai`, so it now says to use `POSTQUEEN_API_KEY` there, or to run the auth server in `server/` and point `--auth-server` / `POSTQUEEN_AUTH_SERVER` at it. The READMEs say the same.

## [1.0.0] - 2026-02-13

### Added
- Initial release of PostQueen CLI
- `posts:create` - Create new social media posts
- `posts:list` - List all posts with pagination and search
- `posts:delete` - Delete posts by ID
- `integrations:list` - List connected social media integrations
- `upload` - Upload media files (images)
- Environment variable configuration (POSTQUEEN_API_KEY, POSTQUEEN_API_URL)
- Comprehensive help documentation
- Example scripts for basic usage and AI agent integration
- SKILL.md for AI agent usage patterns

### Features
- Command-line interface for PostQueen API
- Support for scheduled posts
- Multi-platform posting via integrations
- Media upload functionality
- User-friendly error messages with emojis
- JSON output for programmatic parsing
- Comprehensive examples for AI agents
