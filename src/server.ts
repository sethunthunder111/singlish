import demo from "../demo.html";
import home from "../index.html";
import { convert } from "./convert.ts";

const server = Bun.serve({
  port: Number(process.env.PORT ?? 3000),
  maxRequestBodySize: 1024 * 1024,
  development: process.env.NODE_ENV !== "production",
  routes: {
    "/": home,
    "/demo.html": demo,
    // Same shape as the original's API: POST a form field called "data".
    "/api/convert": {
      POST: async (request) => {
        const form = await request.formData().catch(() => null);
        const data = form?.get("data");
        if (typeof data !== "string") {
          return new Response('Send a form field called "data".\n', { status: 400 });
        }
        return new Response(convert(data));
      },
    },
  },
});

console.log(`Open ${server.url}`);
