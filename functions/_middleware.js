const NAVBAR_HTML = `
  <nav class="navbar">
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
`;

export async function onRequest(context) {
  const response = await context.next();

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    return response;
  }

  return new HTMLRewriter()
    .on("div#shared-navbar", {
      element(el) {
        el.replace(NAVBAR_HTML, { html: true });
      },
    })
    .transform(response);
}
