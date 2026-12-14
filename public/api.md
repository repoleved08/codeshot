# Codeshot Image Render API

`POST /api/render` accepts a JSON code snippet and returns the rendered image bytes. Use the same origin as the Codeshot deployment, for example `https://cool-codeshot.vercel.app/api/render`.

## Request

Send `Content-Type: application/json`:

```json
{
  "code": "type BlogPost struct {\n    Title string\n    Published bool\n}",
  "language": "Go",
  "title": "BlogPost",
  "format": "png",
  "theme": "Midnight",
  "background": "Aurora",
  "fontSize": 15,
  "padding": 48,
  "backgroundOpacity": 100,
  "glass": 60,
  "lineNumbers": true
}
```

Required:

- `code`: non-empty source code.

Optional:

- `language`: JavaScript (default), TypeScript, HTML, CSS, Vue, Python, Bash, JSON, Go, Rust, Zig, Laravel, PHP, C++, Java, SQL, Ruby, Swift, Kotlin, YAML, or Markdown. Common aliases such as `js`, `ts`, `py`, `cpp`, and `md` are accepted.
- `title`: image title, up to 80 characters (default `untitled`).
- `format`: `png` (default), `jpeg`, or `jpg`.
- `theme`: `Midnight` (default), `Nord`, `Dracula`, `Paper`, or `Olive`.
- `background`: `Aurora` (default), `Peach`, `Ocean`, `Citrus`, `Berry`, `Nightfall`, or `Lemonade`.
- `fontSize`: integer from 11 to 20 (default 15).
- `padding`: integer from 24 to 80 (default 48).
- `backgroundOpacity`: integer from 0 to 100 (default 100).
- `glass`: integer from 0 to 100 (default 60).
- `lineNumbers`: boolean (default `true`).

The endpoint is public and does not require an API key. The request body is limited to 64 KiB, code to 8,000 characters and 80 lines, and each line to 100 characters. It applies a best-effort limit of 20 requests per minute per IP per warm server instance. Deployments should also configure edge-level rate limiting because serverless instances do not share in-memory counters.

## Response

Success returns the image itself with `Content-Type: image/png` or `image/jpeg` and a download filename in `Content-Disposition`. `jpg` uses JPEG encoding with a `.jpg` filename. JPEG exports flatten transparency onto white.

Errors return JSON with an HTTP error status and message. The API does not intentionally retain submitted code, and responses are marked `Cache-Control: no-store`. Requests are processed on the server; do not submit secrets or sensitive source code.

## Example

```sh
curl --fail-with-body \
  -H 'Content-Type: application/json' \
  --data '{"code":"type BlogPost struct {\n    Title string\n}","language":"Go","title":"BlogPost","format":"png"}' \
  https://cool-codeshot.vercel.app/api/render \
  --output BlogPost.png
```

The API returns an image file; it cannot place that image on the caller's system clipboard. Clipboard access must be provided by the agent's browser or local environment.
