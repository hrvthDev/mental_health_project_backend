const chatToggle = document.getElementById("chat-toggle");
const chatWidget = document.getElementById("chat-widget");
const closeBtn = document.getElementById("close-btn");
const chatMessages = document.getElementById("chat-messages");
const inputEl = document.getElementById("input");
const sendBtn = document.getElementById("send");

let conversation = [];
let userName = "Vendég";

function addMessage(role, content) {
    const div = document.createElement("div");
    div.className = "msg " + role;
    div.textContent = content;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function fetchUser() {
    try {
        const resp = await fetch("/api/user", { credentials: "include" });

        if (!resp.ok){
            throw new Error("Hiba történt a lekérdezés során!");
        };

        const data = await resp.json();

        userName = data.name?.split(" ")[0] || "Felhasználó";

        return data;
    } catch (err) {
        console.error("Szerveri hiba történt!", err);
    }
}

async function sendMessage() {
    const text = inputEl.value.trim();

    if (!text) {
        alert("írj egy üzenetet!");
        return;
    }

    conversation.push({ role: "user", content: text });
    addMessage("user", text);
    inputEl.value = "";

    try {
        const resp = await fetch("/api/chat", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversation }),
        });

        if (!resp.ok) {
            throw new Error("Szerver hiba történt!");
        }

        const data = await resp.json();
        const reply = data.reply || "Sajnálom, nem kaptam választ.";
        conversation.push({ role: "assistant", content: reply });
        addMessage("assistant", reply);
    } catch (err) {
        console.error("Szerver hiba történt!", err);
        alert("Hálózati hiba.");
    }
}

sendBtn.addEventListener("click", sendMessage);
inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

chatToggle.addEventListener("click", async () => {
    chatWidget.classList.add("open");
    chatWidget.setAttribute("aria-hidden", "false");
    chatToggle.style.display = "none";

    if (conversation.length === 0) {
        const welcome = `Szia ${userName}! Miben segíthetek ma?`;
        addMessage("assistant", welcome);
        conversation.push({ role: "assistant", content: welcome });
    }
});

closeBtn.addEventListener("click", () => {
    chatWidget.classList.remove("open");
    chatWidget.setAttribute("aria-hidden", "true");
    chatToggle.style.display = "";
});

chatToggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter") chatToggle.click();
});
