const fs = require("fs");
const path = require("path");
const Person = require("./person");

function loadCSV(fileName) {

    const filePath = path.join(__dirname, "..", "data", fileName);

    const data = fs.readFileSync(filePath, "utf8");

    const lines = data.trim().split("\n");

    const people = [];

    for (let i = 1; i < lines.length; i++) {

        const values = lines[i].split(",");

        people.push(
            new Person(values[0], values[1], values[2])
        );
    }

    return people;
}

module.exports = loadCSV;
