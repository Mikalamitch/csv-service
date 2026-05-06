require("dotenv").config();

const http = require("http");
const loadCSV = require("./csvLoader");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    if (req.url === "/people") {

        const people = loadCSV("data.csv");

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(people));

    } else {

        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
