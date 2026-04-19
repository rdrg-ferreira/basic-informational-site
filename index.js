const path = require('node:path');
const express = require('express');

const host = "localhost";
const port = 8080;
const base = `http://${host}:${port}/`;

const app = express();
const options = {
    root: path.normalize(__dirname)
}

app.get("/", (req, res) => {
    const fileName = "index.html";
    res.sendFile(fileName, options, (err) => {
        if (err) throw err;
        else console.log('Sent:', fileName);
    });
});

app.get("/about", (req, res) => {
    const fileName = "about.html";
    res.sendFile(fileName, options, (err) => {
        if (err) throw err;
        else console.log('Sent:', fileName);
    });
});

app.get("/contact-me", (req, res) => {
    const fileName = "contact-me.html";
    res.sendFile(fileName, options, (err) => {
        if (err) throw err;
        else console.log('Sent:', fileName);
    });
});

// catches any route not matched above
app.use((req, res) => {
    res.status(404).sendFile("404.html", options, (err) => {
        if (err) res.status(500).send("Internal Server Error");
    });
});

app.listen(port, (error) => {
  if (error) throw error;
  console.log("Server listening on " + base);
});