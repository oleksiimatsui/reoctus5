import { defineRoom, defineServer, matchMaker } from "colyseus";
import { MyRoom } from "./src/rooms/MyRoom.js";

const ALLOWED_ORIGINS = [
  "http://localhost:3000",
  "https://reoctus5.vercel.app",
  ...(process.env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
];

matchMaker.controller.getCorsHeaders = function (headers) {
  const origin = headers.get("origin") || "";
  const isAllowed = ALLOWED_ORIGINS.includes(origin);

  return {
    "Access-Control-Allow-Origin": isAllowed ? origin : "",
    "Access-Control-Allow-Methods": "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
    "Access-Control-Allow-Headers":
      "Origin, X-Requested-With, Content-Type, Accept, Authorization",
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Max-Age": "2592000",
    Vary: "Origin",
  };
};

const server = defineServer({
  rooms: {
    world: defineRoom(MyRoom),
  },
  express: (app) => {
    app.use((req, res, next) => {
      const origin = req.headers.origin || "";
      if (ALLOWED_ORIGINS.includes(origin)) {
        res.header("Access-Control-Allow-Origin", origin);
      }
      res.header(
        "Access-Control-Allow-Methods",
        "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
      );
      res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization",
      );
      res.header("Access-Control-Allow-Credentials", "true");
      if (req.method === "OPTIONS") {
        return res.sendStatus(204);
      }
      next();
    });
  },
});

const port = Number(process.env.PORT) || 2567;
server.listen(port);

console.log(`Colyseus running on 0.0.0.0:${port}`);
