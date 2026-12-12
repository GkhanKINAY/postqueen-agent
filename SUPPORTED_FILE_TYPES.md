# Supported File Types for Upload

`postqueen upload <file>` sends the file to PostQueen's media library (`POST /public/v1/upload`). PostQueen reads the
file's content to decide what it is, so the extension alone does not make a file acceptable, and a file with the
wrong extension is stored under its real one.

## What PostQueen accepts

| Kind | Formats | Largest file | Can go on a post |
|---|---|---|---|
| Images | JPEG (`.jpg`, `.jpeg`), PNG, GIF, WebP | 10 MB | Yes |
| Images | AVIF, BMP, TIFF | 10 MB | No: they are stored in the library, but a post takes only `.png`, `.jpg`, `.jpeg`, `.gif`, `.webp` and `.mp4` paths. Convert them to JPEG or PNG first |
| Video | MP4 | 1 GB | Yes |
| Video | MOV | 1 GB | Yes, once converted: PostQueen turns it into an MP4 in the background |

Everything else is refused, audio, documents, SVG, WebM, MKV and AVI included:

```
❌ Failed to upload file: Upload failed (400): {"message":"Unsupported file type.","error":"Bad Request","statusCode":400}
```

An image over 10 MB is refused with 400 "This image is too large. Images can be up to 10 MB." A file over 1 GB is
stopped by the upload size limit while it is still arriving, with 413 "File too large". Each network has its own,
often smaller, limits on what it publishes.

## Videos are prepared after the upload

A video comes back with `"status": "processing"` while PostQueen prepares it for the networks. Check it with the `id`
the upload returned:

```bash
postqueen media:status <media-id>
```

While `status` is `processing`, wait a few seconds and ask again. An MP4 can already go on a post by its path; any
other video has to be ready first. Then decide by `ready`, not by `status`:

- `"ready": true`: the file can go on a post. Use the `path` in this answer: a converted video has a new path. An MP4
  whose conversion failed also answers `"ready": true`, with `"status": "failed"` and a `warning`: it stays at the
  same path and is published as it was uploaded.
- `"ready": false` with an `error`: the file cannot be used, and `error` says why. A MOV that fails is removed from
  the library. Upload another file.

## Upload and use in a post

```bash
# The first line of the output is a status line; the JSON follows it
MEDIA_PATH=$(postqueen upload ./launch.png | tail -n +2 | jq -r '.path')

postqueen posts:create -c "We just shipped" -m "$MEDIA_PATH" -s "2027-06-01T12:00:00Z" -i "integration-id"
```

A file uploaded before can go on a post again: `postqueen media:list --type image` lists the library, newest first.

## Errors

| Message | What to do |
|---|---|
| `ENOENT: no such file or directory` | Check the file path. |
| `Upload failed (400): ... Unsupported file type.` | Convert the file to one of the formats above. |
| `Upload failed (400): ... This image is too large.` | Make the image smaller than 10 MB. |
| `Upload failed (413): ... File too large` | The file is over 1 GB. Make the video smaller. |
| `Upload failed (401)` | Sign in with `postqueen auth:login`, or set `POSTQUEEN_API_KEY`. |
