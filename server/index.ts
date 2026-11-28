import { defineRoom, defineServer, matchMaker } from "colyseus";
import { MyRoom } from "./src/rooms/MyRoom";

const ALLOWED_ORIGINS = [
  "http://localhost:3000",
  "https://reoctus5.vercel.app",
];

matchMaker.controller.getCorsHeaders = function (headers) {
  const origin = headers.get("origin") || "";
  const isAllowed = ALLOWED_ORIGINS.includes(origin);

  return {
    "Access-Control-Allow-Origin": isAllowed ? origin : ALLOWED_ORIGINS[0],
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
});

const port = Number(process.env.PORT) || 2567;
server.listen(port, "0.0.0.0");

console.log(`Colyseus running on 0.0.0.0:${port}`);
