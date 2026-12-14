// Middleware rewrites wrong-role requests here. A route handler lets us send a real
// HTTP 403 status (a page rewrite from middleware keeps status 200 in Next 14).
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>403 Not allowed</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{font-family:system-ui,sans-serif;background:#f8fafc;color:#0f172a;display:grid;place-items:center;min-height:100vh;margin:0}
.card{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:32px;text-align:center}
.big{font-size:64px;margin:0}a{color:#0284c7}</style></head>
<body><div class="card"><p class="big">403</p><h1>Not allowed</h1>
<p>Your role does not have access to this page.</p><a href="/my-trips">Back to My Trips</a></div></body></html>`;

export function GET() {
  return new Response(html, { status: 403, headers: { "content-type": "text/html; charset=utf-8" } });
}
