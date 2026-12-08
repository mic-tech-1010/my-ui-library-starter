import { Elysia } from "elysia";
import { Html } from "@elysia/html";
import { HomePage } from "../pages/home";

export const webRoutes = new Elysia()
  .get("/", () => <HomePage />);
