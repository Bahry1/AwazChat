import http from "http";
import fs from "fs";
import path from "path";
import os from "os";

const port = 3000;

// پیدا کردن آی‌پی دستگاه
function getLocalIP() {
    const nets = os.networkInterfaces();
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            if (net.family === "IPv4" && !net.internal) {
                return net.address;
            }
        }
    }
    return "0.0.0.0";
}

const server = http.createServer((req, res) => {
    let filePath = "." + req.url;
    if (filePath === "./") filePath = "./index.html";

    const ext = String(path.extname(filePath)).toLowerCase();
    const mime = {
        ".html": "text/html",
        ".js": "text/javascript",
        ".css": "text/css",
        ".json": "application/json",
        ".png": "image/png",
        ".jpg": "image/jpg",
        ".svg": "image/svg+xml",
    };

    const contentType = mime[ext] || "application/octet-stream";

    fs.readFile(filePath, (error, content) => {
        if (error) {
            res.writeHead(404);
            res.end("Not Found");
        } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content, "utf-8");
        }
    });
});

// ⭐ مهم: روی 0.0.0.0 گوش بده
server.listen(port, "0.0.0.0", () => {
    const ip = getLocalIP();
    console.log("====================================");
    console.log(" AwazChat Local Server Running ");
    console.log("====================================");
    console.log(` Local:   http://localhost:${port}`);
    console.log(` Device:  http://${ip}:${port}`);
    console.log("====================================");
});
