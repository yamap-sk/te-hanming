const http = require("http");

const messages = [];

function renderChat() {
    return `
        <h1>チャット</h1>
        
        <form method="POST" action="/chat">
            <input name="message" required>
            <button type="submit">
                送信
            </button>
        </form>

        <form method="POST" action="/reset">
            <button type="submit">
                リセット
            </button>
        </form>

        <hr>

        ${messages.length === 0
            ? "<h2>履歴はありません</h2>"
            : `<h2>履歴は${messages.length}件あります。</h2>`
        }

        ${messages.map((msg, index) =>
            `${index + 1}. ${msg}`
        ).join("<br>")}
    `;
}

const server = http.createServer((req, res) => {

    res.setHeader(
        "Access-Control-Allow-Origin",
        "*"
    );

    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });
    
    console.log(req.method);
    console.log(req.url);

    if (req.url === "/"){
        res.end(`
            <h1>トップページ</h1>
            <a href="/chat">チャットへ</a>
        `);
    }
    else if (req.url === "/chat" && req.method === "GET"){
        res.end(renderChat());
    }
    else if (req.url === "/chat" && req.method === "POST") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            console.log(body);

            const decoded = decodeURIComponent(body);

            const message = decoded.split("=")[1];

            messages.push(message);

            console.log(decoded);

            console.log(messages);

            res.end(renderChat())
        });
    }
    else if (req.url === "/reset" && req.method === "POST"){
        messages.length = 0;
        res.end(renderChat());
    }
    else {
        res.end("404 Not Found");
    }
});

server.listen(3001);

console.log("Server Started!");