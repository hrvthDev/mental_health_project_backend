const chatToggle = document.getElementById("chat-toggle");
const chatWidget = document.getElementById("chat-widget");
const closeBtn = document.getElementById("close-btn");
const chatMessages = document.getElementById("chat-messages");
const inputEl = document.getElementById("input");
const sendBtn = document.getElementById("send");

let conversation = [];

function addMessage(role, content) {
  const div = document.createElement("div");
  div.className = "msg " + role;
  div.textContent = content;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage() {
  const text = inputEl.value.trim();
  if (!text) return;

  conversation.push({ role: "user", content: text });
  addMessage("user", text);
  inputEl.value = "";

const resp = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify({ conversation }),
});
  const data = await resp.json();

  const reply = data.reply || "Nincs válasz.";
  conversation.push({ role: "assistant", content: reply });
  addMessage("assistant", reply);
}

sendBtn.addEventListener("click", sendMessage);
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

chatToggle.addEventListener("click", async () => {
const resp = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify({ conversation }),
});

  if (!resp.ok) {
    alert("Jelentkezz be a Google fiókoddal a chat használatához!");
    return;
  }
  const data = await resp.json();
  const userName = data.name.split(" ")[0];

  chatWidget.style.display = "flex";
  chatToggle.style.display = "none";

  if (conversation.length === 0) {
    const welcomeMsg = document.createElement("div");
    welcomeMsg.classList.add("msg", "assistant");
    welcomeMsg.textContent = `Szia ${userName}! Miben segíthetek?`;
    chatMessages.appendChild(welcomeMsg);
    conversation.push({ role: "assistant", content: welcomeMsg.textContent });
  }
});
chatToggle.addEventListener("click", async () => {
  const resp = await fetch("/api/user", { credentials: "include" });
  if (!resp.ok) {
    alert("Jelentkezz be a Google fiókoddal a chat használatához!");
    return;
  }
  const data = await resp.json();
  const userName = data.name.split(" ")[0];

  chatWidget.style.display = "flex";
  chatToggle.style.display = "none";

  if (conversation.length === 0) {
    const welcomeMsg = document.createElement("div");
    welcomeMsg.classList.add("msg", "assistant");
    welcomeMsg.textContent = `Szia ${userName}! Miben segíthetek?`;
    chatMessages.appendChild(welcomeMsg);
    conversation.push({ role: "assistant", content: welcomeMsg.textContent });
  }
});

closeBtn.addEventListener("click", () => {
  chatWidget.style.display = "none";
  chatToggle.style.display = "block";
});


const hamburgerBtn = document.getElementById('hamburger-btn');
const sideMenu = document.getElementById('side-menu');

hamburgerBtn.addEventListener('click', () => {
    sideMenu.classList.toggle('open');
});
