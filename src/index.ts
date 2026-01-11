import { serve } from "bun";
// @ts-ignore
import index from "./index.html";

const server = serve({
  routes: {
    "/api/hello": {
      async GET(req) {
        return Response.json({
          message: "KAAAAAAAA CHOW",
          method: "GET",
        });
      },
      async PUT(req) {
        return Response.json({
          message: "KAAAAAAAA CHOW",
          method: "PUT",
        });
      },
    },

    "/api/hello/:name": async req => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },

    // Catch-all for other routes
    "/*": async (req) => {
      // In production, try to serve static files from dist first
      if (process.env.NODE_ENV === "production") {
        const url = new URL(req.url);
        // Remove leading slash
        const path = url.pathname.slice(1);

        // Try to find a file in ./dist
        const file = Bun.file(`./dist/${path}`);
        if (await file.exists()) {
          return new Response(file);
        }

        // If not found, fall back to index.html (SPA)
        return new Response(Bun.file("./dist/index.html"));
      }

      // In development, serve the dev version of index.html
      // @ts-ignore
      return new Response(index);
    }
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
