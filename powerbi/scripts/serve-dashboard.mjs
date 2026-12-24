import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distRoot = resolve(appRoot, "dist");
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon" };
const server = createServer((request, response) => {
  let requested;
  try { requested = decodeURIComponent(new URL(request.url ?? "/", "http://127.0.0.1").pathname); }
  catch { response.writeHead(400).end("Bad request"); return; }
  const relative = requested === "/" ? "index.html" : requested.replace(/^\/+/, "");
  const target = resolve(distRoot, relative);
  if (target !== distRoot && !target.startsWith(`${distRoot}${sep}`)) { response.writeHead(403).end("Forbidden"); return; }
  if (!existsSync(target) || !statSync(target).isFile()) { response.writeHead(404).end("Not found. Build the dashboard first."); return; }
  response.writeHead(200, { "Content-Type": mime[extname(target).toLowerCase()] ?? "application/octet-stream", "Cache-Control": "no-store" });
  createReadStream(target).pipe(response);
});
server.listen(4173, "127.0.0.1", () => console.log("NYC Taxi Analytics dashboard: http://127.0.0.1:4173"));
