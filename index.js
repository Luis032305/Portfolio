// Small web server so the site also runs on Render's Node runtime (no packages needed)
const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const root = __dirname;
const port = process.env.PORT || 10000;

// Only these files and folders are public
const publicPaths = ["index.html", "html/", "css/", "js/", "assets/"];

// File types the site uses
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".pdf": "application/pdf", ".txt": "text/plain; charset=utf-8", ".ico": "image/x-icon"
};

// Same security headers as the nginx setup (docker/nginx.conf.template)
const security = {
  "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'",
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin"
};

// Send visitors on a broken link back to the home page
const goHome = res => { res.writeHead(302, { Location: "/", ...security }); res.end(); };

http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405, { Allow: "GET, HEAD", ...security }); return res.end(); }

  // Work out which file was asked for, blocking anything outside the public folders
  let asked;
  try { asked = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { return goHome(res); }
  // Refuse backslashes and null bytes, which some systems treat as folder separators or string ends
  if (/[\x5c\x00]/.test(asked)) return goHome(res);
  // Check the path that will actually be opened, not the one that was typed
  let rel = path.relative(root, path.resolve(root, "." + path.posix.normalize("/" + asked))).split(path.sep).join("/");
  if (rel === "") rel = "index.html";
  const file = path.resolve(root, rel);
  const inside = !rel.startsWith("..") && !path.isAbsolute(rel) && publicPaths.some(p => rel === p || rel.startsWith(p));
  if (!inside || rel.split("/").some(part => part.startsWith("."))) return goHome(res);

  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) return goHome(res);
    const ext = path.extname(file).toLowerCase();
    const headers = {
      "Content-Type": types[ext] || "application/octet-stream",
      "Cache-Control": [".html", ".css", ".js"].includes(ext) ? "no-cache" : "public, max-age=3600",
      "Last-Modified": stat.mtime.toUTCString(),
      ...security
    };

    // Skip sending the file again if the browser already has this version
    if (req.headers["if-modified-since"] && new Date(req.headers["if-modified-since"]) >= new Date(stat.mtime.toUTCString())) {
      res.writeHead(304, headers);
      return res.end();
    }

    // Compress text files when the browser supports it
    const gzip = /text|javascript|svg/.test(headers["Content-Type"]) && /\bgzip\b/.test(req.headers["accept-encoding"] || "");
    if (gzip) { headers["Content-Encoding"] = "gzip"; headers["Vary"] = "Accept-Encoding"; }
    else headers["Content-Length"] = stat.size;

    res.writeHead(200, headers);
    if (req.method === "HEAD") return res.end();
    const stream = fs.createReadStream(file);
    stream.on("error", () => res.destroy());
    (gzip ? stream.pipe(zlib.createGzip()) : stream).pipe(res);
  });
}).listen(port, "0.0.0.0", () => console.log(`Portfolio running on port ${port}`));
