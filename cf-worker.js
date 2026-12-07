// Cloudflare entry: Vercel-equivalent host redirects, then the OpenNext handler.
import handler from "./.open-next/worker.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const rule = (env.REDIRECTS || {})[url.hostname];
    if (rule) {
      url.hostname = rule[0];
      return Response.redirect(url.toString(), rule[1] || 308);
    }
    return handler.fetch(request, env, ctx);
  },
};

// Durable Objects used by OpenNext (queue / tag cache) must be re-exported from the entry.
export * from "./.open-next/worker.js";
