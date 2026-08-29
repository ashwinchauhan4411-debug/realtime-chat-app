const socket = io();
const username = localStorage.getItem("username") || "Guest";
document.getElementById("user").textContent = username;
socket.emit("joinChat", username);

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!input.value.trim()) return;
  socket.emit("sendMessage", { username, text: input.value });
  input.value = "";
});

socket.on("receiveMessage", (msg) => {
  addMessage(`<strong>${escapeHtml(msg.username)}</strong>: ${escapeHtml(msg.text)}`);
});

socket.on("systemMessage", (msg) => {
  addMessage(`<em>${escapeHtml(msg)}</em>`);
});

function addMessage(text) {
  const div = document.createElement("div");
  div.className = "message";
  div.innerHTML = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  }[c]));
}