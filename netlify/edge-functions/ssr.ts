import type { Context } from "https://edge.netlify.com";

export default async (request: Request, _context: Context) => {
  const mod = await import("../../dist/server/server.js" as string);
  const server = mod.server ?? mod.default;
  return server.fetch(request, {}, {});
};
