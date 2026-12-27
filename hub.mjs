import { Room, games } from "./engine.mjs";
export const valid = (code) => /^[A-Z2-9]{5}$/.test(code);
export class Hub {
  constructor(saved) {
    this.room = Object.assign(new Room(), saved);
    this.sockets = new Map();
  }
  send(ws, data) {
    try {
      ws.send(JSON.stringify(data));
    } catch {}
  }
  update() {
    const r = this.room;
    r.expiry = Date.now() + (r.live.length ? 4 * 3600000 : 600000);
    for (const [ws, id] of this.sockets) this.send(ws, { ...r.view(id), id });
    this.save?.(r.until || r.expiry);
  }
  receive(ws, data) {
    let id = this.sockets.get(ws),
      r = this.room;
    try {
      if (typeof data !== "string" || data.length > 2048)
        throw Error("Invalid message");
      const msg = JSON.parse(data);
      if (!id) {
        if (msg.create && r.players.length)
          throw Error("Room code taken. Try again.");
        if (!msg.create && !r.players.length)
          throw Error("Room not found. Check your code.");
        const player = r.join(msg);
        if (msg.create && Object.hasOwn(games, msg.game)) {
          r.game = msg.game;
          r.rounds = games[r.game].rounds;
        }
        for (const [old, key] of this.sockets)
          if (key === player.id) {
            this.sockets.delete(old);
            old.close(4001, "Replaced");
          }
        this.sockets.set(ws, player.id);
        ws.serializeAttachment?.(player.id);
        this.send(ws, { token: player.token });
      } else if (msg.type === "leave") {
        this.disconnect(ws, true);
        ws.close(1000);
        return;
      } else r.action(id, msg);
      this.update();
    } catch (e) {
      this.send(ws, { error: e.message, fatal: !id });
      if (!id) ws.close(4000);
    }
  }
  disconnect(ws, leave) {
    let id = this.sockets.get(ws);
    if (!id) return;
    this.sockets.delete(ws);
    this.room.drop(id, leave);
    this.update();
  }
  tick() {
    const r = this.room;
    if (r.until && Date.now() >= r.until) {
      r.advance();
      this.update();
    } else if (Date.now() >= r.expiry) {
      for (const ws of this.sockets.keys()) ws.close(4002, "Room expired");
      this.sockets.clear();
      this.room = new Room();
      this.clear?.();
    } else this.save?.(r.until || r.expiry);
  }
}
