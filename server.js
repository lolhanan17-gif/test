'use strict';
const ws = require('ws');
const express = require("express");
const path = require('path');
const tmi = require('tmi.js');
const app = express();
const port = process.env.PORT || 80;
const botName = process.env.BOT_NAME;
const botToken = process.env.BOT_TOKEN;
const owner = process.env.OWNER;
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


const opts2 = {
    identity: {
        username: botName,
        password: botToken
    },
    channels: [
        owner
    ]
};

const client = new tmi.client(opts2);

client.on('message', onMessageHandler);
client.on('connected', onConnectedHandler);

client.connect();

function onMessageHandler (channel, tags, msg, self) {
    console.log(arguments);
    if (self) { return; }

    if (msg.toLowerCase() === '!test') {
        client.say(channel, `@${tags.username} test success!`);
    }
}

function onConnectedHandler (addr, port) {
    console.log(`* Connected to ${addr}:${port}`);
    client.say(opts2.channels[0], "Connected");
}