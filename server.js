const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const filePath = path.join(__dirname, "data.txt");

    fs.appendFileSync(filePath, `Username: ${username}, Password: ${password}\n`);

    console.log("Saved:", username);

    res.send("Data saved ✅");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});