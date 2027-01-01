"use strict";

const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const fs = require("node:fs");

const port = Number(process.env.PORT || 8000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

const lanMode = process.argv.includes("--lan");
const host = lanMode ? "0.0.0.0" : "127.0.0.1";
const publicFiles = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/style.css", ["style.css", "text/css; charset=utf-8"]],
  ["/app.js", ["app.js", "text/javascript; charset=utf-8"]],
]);
const root = __dirname;
const startedAt = Date.now();

function sendJson(response, statusCode, data, method) {
  const body = JSON.stringify(data);
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
  });
  response.end(method === "HEAD" ? undefined : body);
}

const server = http.createServer((request, response) => {
  const method = request.method;
  if (method !== "GET" && method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD", "Content-Length": "0" });
    response.end();
    return;
  }

  let pathname;
  try {
    pathname = new URL(request.url, "http://localhost").pathname;
  } catch {
    sendJson(response, 400, { error: "Invalid URL." }, method);
    return;
  }

  if (pathname === "/api/status") {
    const total = os.totalmem();
    const free = os.freemem();
    sendJson(response, 200, {
      memory: { total, free, used: total - free },
      uptime: Math.floor((Date.now() - startedAt) / 1000),
    }, method);
    return;
  }

  const entry = publicFiles.get(pathname);
  if (!entry) {
    sendJson(response, 404, { error: "Not found." }, method);
    return;
  }

  const [filename, contentType] = entry;
  const filePath = path.join(root, filename);
  fs.readFile(filePath, (error, content) => {
    if (error) {
      console.error(`Unable to read ${filename}:`, error.message);
      sendJson(response, 500, { error: "Unable to read site file." }, method);
      return;
    }
    response.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": content.length,
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    });
    response.end(method === "HEAD" ? undefined : content);
  });
});

server.on("error", (error) => {
  console.error(`Unable to start server on ${host}:${port}: ${error.message}`);
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`Quantum Desktop is running at http://localhost:${port}`);
  if (lanMode) {
    for (const interfaces of Object.values(os.networkInterfaces())) {
      for (const address of interfaces || []) {
        if (address.family === "IPv4" && !address.internal) {
          console.log(`LAN access: http://${address.address}:${port}`);
        }
      }
    }
    console.log("LAN mode exposes this read-only site and host memory status to your local network.");
    console.log("Do not configure router port forwarding or expose this server to the public internet.");
  } else {
    console.log("Localhost only. Use --lan to allow other devices on your local network.");
  }
});
