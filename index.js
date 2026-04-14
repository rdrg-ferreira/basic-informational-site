import http from 'node:http';
import fs from 'node:fs';
import path from 'path';

const host = "localhost";
const port = 8080;
const base = `http://${host}:${port}/`;

const server = http.createServer((req, res) => {
    const availablePaths = ["index", "about", "contact-me"];
    const reqUrl = req.url;
    const pathName = reqUrl === "/" ? "index" : reqUrl.split("/")[1];

    const fileName = availablePaths.includes(pathName) ? pathName : "404";

    const __dirname = import.meta.dirname;
    const filePath = path.join(__dirname, `${fileName}.html`);

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end("An error ocurred in the server", "utf-8");
            return;
        } else {
            const statusCode = fileName === "404" ? 404 : 200;
            res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(data, "utf-8");
        }
    })
});

server.listen(port, host);
console.log("Server listening on " + base);