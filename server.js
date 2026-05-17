const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

let users = {};

io.on('connection', (socket) => {
    console.log('User Connected');

    socket.on('join', (username) => {
        users[socket.id] = username;

        io.emit('message', {
            user: 'System',
            text: `${username} joined the chat`
        });
    });

    socket.on('chatMessage', (msg) => {
        io.emit('message', {
            user: users[socket.id],
            text: msg
        });
    });

    socket.on('privateMessage', (data) => {
        io.to(data.to).emit('message', {
            user: `(Private) ${users[socket.id]}`,
            text: data.message
        });
    });

    socket.on('disconnect', () => {
        io.emit('message', {
            user: 'System',
            text: `${users[socket.id]} left the chat`
        });

        delete users[socket.id];
    });
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});