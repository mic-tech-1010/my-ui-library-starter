import { Elysia } from "elysia";
import { html } from "@elysia/html";
import { staticPlugin } from "@elysia/static";
import { webRoutes } from "./routes/web";

const app = new Elysia()
  .use(html())
  .use(staticPlugin({ assets: "./public" }))
  .use(webRoutes)
  .listen({ port: 3000 });

console.log(`Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
