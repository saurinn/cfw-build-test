export default {
  async fetch(request, env, ctx) {
    return Response.json({
      ok: true,
      worker: "sentinel-build",
      host: new URL(request.url).host,
      note: "Cloudflare Workers Builds test worker (authorized bug bounty, self-owned account)",
    });
  },
};
