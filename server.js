const http = require("http");

const PORT = 3000;

const routes = {
  "/home": "Welcome to the home page",
  "/contact-us": "Contact us",
  "/about": "about us",
};

const server = http.createServer((req, res) => {
  // Ignore any query string, e.g. /home?x=1
  const path = req.url.split("?")[0];
  const found = Object.hasOwn(routes, path);

  res.writeHead(found ? 200 : 404, {
    "Content-Type": "text/plain; charset=utf-8",
  });
  res.end(found ? routes[path] : "Page not found");
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
