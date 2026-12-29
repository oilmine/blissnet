const NAVBAR_HTML = `
    <div id="nav">
      <p style="margin-right: 900px">BlissNet</p>
      <a href="index.html">Home</a>
      <a href="contact.html">Contact</a>
      <a href="tech.html">Tech</a>
      <a href="web.html">Web</a>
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
