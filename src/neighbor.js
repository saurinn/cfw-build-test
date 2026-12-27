export default {
  async fetch() {
    return new Response("sentinel-build-neighbor: created by the Workers Builds build token (H-B02)", {
      headers: { "content-type": "text/plain" },
    });
  },
};
