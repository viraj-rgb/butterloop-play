import { DurableObject } from "cloudflare:workers";
import { Hub, valid } from "./hub.mjs";
export default {
  fetch(req, env) {
    const url = new URL(req.url),
      code = url.pathname.slice(4);
    if (
      !url.pathname.startsWith("/ws/") ||
      !valid(code) ||
      req.headers.get("Upgrade") !== "websocket" ||
      ![
        url.origin,
        "https://butterloop.com",
        "https://www.butterloop.com",
        "https://play.butterloop.com",
      ].includes(req.headers.get("Origin"))
    )
      return new Response("Invalid connection", { status: 400 });
    return env.ROOMS.getByName(code).fetch(req);
  },
};
export class Table extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      const store = ctx.storage;
      this.h = new Hub(await store.get("room"));
      for (const ws of ctx.getWebSockets()) {
        const id = ws.deserializeAttachment();
        if (id) this.h.sockets.set(ws, id);
      }
      this.h.save = (at) => {
        store.put("room", this.h.room);
        store.setAlarm(at);
      };
      this.h.clear = () => store.deleteAll();
    });
  }
  fetch() {
    if (this.ctx.getWebSockets().length >= 32)
      return new Response("Busy", { status: 429 });
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, data) {
    this.h.receive(ws, data);
  }
  webSocketClose(ws) {
    this.h.disconnect(ws);
  }
  webSocketError(ws) {
    this.h.disconnect(ws);
  }
  alarm() {
    this.h.tick();
  }
}
