import { defineRoom, defineServer, matchMaker } from "colyseus";
import { MyRoom } from "./src/rooms/MyRoom";

matchMaker.controller.DEFAULT_CORS_HEADERS = {
  "Access-Control-Allow-Origin":
    "http://localhost:3000, https://reoctus5.vercel.app/",
  "Access-Control-Allow-Methods": "GET,HEAD,PUT,PATCH,POST,DELETE",
  "Access-Control-Allow-Headers":
    "Origin, X-Requested-With, Content-Type, Accept, Authorization",
  "Access-Control-Allow-Credentials": "true",
  "Access-Control-Max-Age": "2592000",
};

const server = defineServer({
  rooms: {
    world: defineRoom(MyRoom),
  },
});
const port = process.env.PORT || 2567;
server.listen(port);

console.log(`Colyseus running on port ${port}`);
