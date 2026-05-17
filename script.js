const socket = io();

function joinChat() {
    const username = document.getElementById('username').value;

    socket.emit('join', username);
}

function sendMessage() {
    const message = document.getElementById('message').value;

    socket.emit('chatMessage', message);

    document.getElementById('message').value = '';
}

socket.on('message', (data) => {
    const chatBox = document.getElementById('chat-box');

    chatBox.innerHTML += `
        <p><strong>${data.user}:</strong> ${data.text}</p>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;
});