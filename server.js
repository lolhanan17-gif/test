'use strict';
const ws = require('ws');
const express = require("express");
const path = require('path');
const app = express();
const port = process.env.PORT || 80;
//app.use(express.json());

const opts = { root: path.join(__dirname, "public"), extensions: ["html", "htm"] };

app.get("/{*path}", (req, res) => {
    res.sendFile(req.path, opts, function(err) {
        if(err) res.status(404).json({message: "not found"});
    });
});

const server = app.listen(port, () => {
    console.log('Server is running on http://localhost:' + port);
});

const wsServer = new ws.Server({server, path: "/ws"});
wsServer.on("connection", function(e, req) {
    setTimeout(() => {
        e.send("success");
    }, 5000);
    e.on("message", async function(a) {
        var data = {};
        try {
            data = JSON.parse(a.toString());
        } catch (err) {
            e.close();
            return;
        }
        const kind = data.kind;
        
    });
    e.on("close", function() {
        
    });
});
function broadcast(b, exclude, adminOnly) {
    wsServer.clients.forEach(function(client) {
        if(client != exclude && (!adminOnly || client.isAdmin)) client.send(JSON.stringify(b));
    });
}
function send(m, s) {
    if(s) s.send(JSON.stringify(m));
}