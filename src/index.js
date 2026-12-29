const NAVBAR_HTML = `
  <nav class="navbar">
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
`;

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) {
      return response;
    }

    return new HTMLRewriter()
      .on("div#nav-container", {
        element(el) {
          el.replace(NAVBAR_HTML, { html: true });
        },
      })
      .transform(response);
  },
};
