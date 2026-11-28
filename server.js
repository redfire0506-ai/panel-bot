const http = require("http");

let settings = {
  botName: "Bot WhatsApp",
  autoReply: true,
  replyMessage: "Halo! Pesan kamu sudah diterima.",
  prefix: "."
};

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.end();
    return;
  }

  if (req.url === "/status" && req.method === "GET") {
    res.end(JSON.stringify({
      online: true,
      settings
    }));
    return;
  }

  if (req.url === "/settings" && req.method === "POST") {
    let body = "";

    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      try {
        settings = JSON.parse(body);
        res.end(JSON.stringify({
          success: true,
          settings
        }));
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({
          success: false
        }));
      }
    });
    return;
  }

  res.statusCode = 404;
  res.end(JSON.stringify({
    error: "Not found"
  }));
});

server.listen(process.env.PORT || 3000, () => {
  console.log("Backend demo berjalan");
});
