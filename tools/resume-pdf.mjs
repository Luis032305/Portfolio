// Saves the resume page as assets/resume.pdf using the page's print layout, so Download PDF matches Print
// Run from the project folder: node tools/resume-pdf.mjs
import { spawn } from "node:child_process";
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const port = 10077;
const edgePath = process.env.EDGE || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Start the site's own server and a headless Edge
const server = spawn(process.execPath, ["index.js"], { env: { ...process.env, PORT: String(port) }, stdio: "ignore" });
const profile = mkdtempSync(join(tmpdir(), "resume-pdf-"));
const edge = spawn(edgePath, ["--headless=new", "--disable-gpu", "--remote-debugging-port=9335", `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
const stop = () => { edge.kill(); server.kill(); setTimeout(() => rmSync(profile, { recursive: true, force: true }), 500); };

try {
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await sleep(250);
    try { target = (await (await fetch("http://127.0.0.1:9335/json")).json()).find(t => t.type === "page"); } catch {}
  }
  if (!target) throw new Error("Edge did not start. Set EDGE to the path of msedge.exe or chrome.exe.");

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((ok, fail) => { ws.onopen = ok; ws.onerror = fail; });
  let id = 0; const waiting = new Map();
  ws.onmessage = m => { const d = JSON.parse(m.data); if (waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const n = ++id; waiting.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });

  // Light theme, then wait for the resume and its fonts to finish loading
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
  await send("Page.enable");
  await send("Page.navigate", { url: `http://localhost:${port}/html/resume.html` });
  await sleep(1500);
  await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => document.querySelector('#paper h1') !== null)", awaitPromise: true });
  await sleep(500);

  // Same as Print > Save as PDF: Letter paper, the page's own 12mm margins, no browser header or footer
  const pdf = await send("Page.printToPDF", { paperWidth: 8.5, paperHeight: 11, preferCSSPageSize: true, printBackground: false, displayHeaderFooter: false });
  if (!pdf.result) throw new Error("Printing failed: " + JSON.stringify(pdf.error));
  writeFileSync("assets/resume.pdf", Buffer.from(pdf.result.data, "base64"));
  console.log("Saved assets/resume.pdf");
  ws.close();
} finally {
  stop();
}
process.exit(0);
