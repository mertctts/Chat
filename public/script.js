const socket = io();

const loginScreen = document.querySelector(".login-screen");
const joinBtn = document.getElementById("joinBtn");
const usernameInput = document.getElementById("username");
const chatContainer = document.querySelector(".chat-container");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const userList = document.getElementById("userList");
const notifSound = document.getElementById("notifSound");

let username = "";


joinBtn.addEventListener("click", () => {
    username = usernameInput.value.trim();
    if(!username) return alert("Enter a name!");
    socket.emit("join", username);
    loginScreen.classList.add("hidden");
    chatContainer.classList.remove("hidden");
});


socket.on("chatMessage", data => {
    const div = document.createElement("div");
    div.classList.add("message");
    if(data.user === "System") div.classList.add("system");
    else if(data.user === username) div.classList.add("user");
    else div.classList.add("other");
    div.textContent = `${data.user}: ${data.msg}`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    if(data.user !== username && data.user !== "System") {
        notifSound.play();
    }
});


socket.on("updateUsers", users => {
    userList.innerHTML = "";
    users.forEach(u => {
        const li = document.createElement("li");

        
        const avatar = document.createElement("div");
        avatar.classList.add("user-avatar");
        avatar.textContent = u.charAt(0).toUpperCase();

        const name = document.createElement("span");
        name.textContent = u;

        li.appendChild(avatar);
        li.appendChild(name);
        userList.appendChild(li);
    });
});


messageForm.addEventListener("submit", e => {
    e.preventDefault();
    const msg = messageInput.value.trim();
    if(!msg) return;
    socket.emit("chatMessage", msg);
    messageInput.value = "";
});
