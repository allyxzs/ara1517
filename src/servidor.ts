
import { createServer } from "node:http";
import { analyze, demo } from "./core.ts";
import { paginaHtml } from "./pagina.ts";

// Local server, 127.0.0.1 only, no external calls.
export function makeServer() {
  return createServer((req, res) => {
    const url = req.url || "/";
    if (req.method === "GET" && url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(paginaHtml);
    } else if (req.method === "GET" && url === "/api/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, agente: "ara1517", porta: 15170 }));
    } else if (req.method === "GET" && url === "/api/demo") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(demo()));
    } else if (req.method === "POST" && url === "/api/notebook") {
      let body = "";
      req.on("data", (chunk) => { body += chunk; if (body.length > 1000000) req.destroy(); });
      req.on("end", () => {
        try {
          const result = analyze(JSON.parse(body));
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(result));
        } catch (e) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: String((e as Error).message || e) }));
        }
      });
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "not found" }));
    }
  });
}
export function serve(): void {
  makeServer().listen(15170, "127.0.0.1", () => {
    console.log("ARA 1517 at http://127.0.0.1:15170");
  });
}
