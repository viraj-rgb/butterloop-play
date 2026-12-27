import http from "node:http";
import { readFile } from "node:fs/promises";
import { WebSocketServer } from "ws";
import { Hub, valid } from "./hub.mjs";
import { networkInterfaces } from "node:os";
const port = Number(process.env.PORT || 4173);
const rooms = new Map(),
  wss = new WebSocketServer({ noServer: true, maxPayload: 2048 });
const server = http.createServer(async (req, res) => {
  try {
    let path = req.url.split("?")[0];
    if (path === "/play") {
      res.writeHead(302, { location: "/play/" });
      return res.end();
    }
    path = path.replace(/^\/play\//, "/");
    if (path === "/") path = "/index.html";
    if (!/^\/[\w.\/-]+$/.test(path) || path.includes("..")) throw Error();
    const data = await readFile(new URL("./dist" + path, import.meta.url));
    res.setHeader(
      "Content-Type",
      {
        html: "text/html; charset=utf-8",
        js: "text/javascript",
        css: "text/css",
        webp: "image/webp",
        woff2: "font/woff2",
        svg: "image/svg+xml",
      }[path.split(".").pop()] || "application/octet-stream",
    );
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
server.on("upgrade", (req, socket, head) => {
  const code = req.url.slice(4);
  if (
    !req.url.startsWith("/ws/") ||
    !valid(code) ||
    req.headers.origin !== "http://" + req.headers.host
  )
    return socket.destroy();
  wss.handleUpgrade(req, socket, head, (ws) => {
    ws.alive = true;
    ws.on("pong", () => (ws.alive = true));
    ws.on("error", () => ws.terminate());
    const timeout = setTimeout(() => ws.terminate(), 12000);
    let h;
    ws.on("message", (data) => {
      clearTimeout(timeout);
      h = rooms.get(code);
      if (!h) {
        h = new Hub();
        rooms.set(code, h);
        let timer;
        h.save = (at) => {
          clearTimeout(timer);
          timer = setTimeout(() => h.tick(), Math.max(0, at - Date.now()));
        };
        h.clear = () => rooms.delete(code);
        h.save(Date.now() + 60000);
        h.room.expiry = Date.now() + 59000;
      }
      h.receive(ws, data.toString());
    });
    ws.on("close", () => {
      clearTimeout(timeout);
      h?.disconnect(ws);
    });
  });
});
setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.alive) ws.terminate();
    else {
      ws.alive = false;
      ws.ping();
    }
  }
}, 20000).unref();
server.listen(port, "0.0.0.0", () => {
  for (const n of Object.values(networkInterfaces()).flat())
    if (n.family === "IPv4")
      console.log("http://" + n.address + ":" + port + "/play/");
});
