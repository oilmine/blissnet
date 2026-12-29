const NAVBAR_HTML = `
    <div id="nav">
      <p>BlissNet</p>
      <a href="index">Home</a>
      <a href="contact">Contact</a>
      <a href="tech">Tech</a>
      <a href="web">Web</a>
    </div>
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
