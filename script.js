const RESPONSES = [
  {
    triggers: ["hi", "hello", "hey", "hiya"],
    reply: "Hi there! 👋 How can I brighten your day? Try: <em>help</em>, <em>joke</em>, or <em>explain javascript</em>."
  },
  {
    triggers: ["help", "what can you do", "commands"],
    reply: "<strong>I can:</strong><ul><li>Give a quick explanation of JS — say <em>explain javascript</em></li><li>Tell a joke — say <em>joke</em></li><li>Respond to greetings — try <em>hi</em></li></ul>"
  },
  {
    triggers: ["joke", "tell me a joke"],
    reply: "Why did the developer go broke? Because he used up all his cache. 😅"
  },
  {
    triggers: ["explain javascript", "what is javascript", "js explain"],
    reply: "<strong>JavaScript</strong> is the language that makes websites interactive. It runs in the browser and can change HTML, respond to clicks, and handle data. ✨"
  },
  {
    triggers: ["thank", "thanks", "ty"],
    reply: "You're welcome! 😊 Anything else you'd like to ask?"
  },
  {
    triggers: ["bye", "goodbye", "see ya"],
    reply: "Goodbye! 👋 Come back anytime for more chat."
  }
];

// fallback replies (rotates)
const FALLBACKS = [
  "Hmm — I don't quite understand. Try typing <em>help</em> to see suggestions.",
  "I'm not sure about that, but I can tell a <em>joke</em> or <em>explain javascript</em>!",
  "I didn't catch that. Try a simple question like: <em>what is javascript</em>."
];

// utility: lowercase & remove punctuation for matching
function normalize(text) {
  return text.toLowerCase().replace(/[^\w\s]/gi, "").trim();
}

// UI elements
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// send on click or Enter
sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// add message DOM helpers
function appendUserMessage(text) {
  const d = document.createElement("div");
  d.className = "message user-message";
  d.innerHTML = escapeHtml(text);
  chatBox.appendChild(d);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function appendBotMessage(html) {
  const d = document.createElement("div");
  d.className = "message bot-message";
  d.innerHTML = html;
  chatBox.appendChild(d);
  chatBox.scrollTop = chatBox.scrollHeight;
  return d;
}

// prevent raw HTML from user input (basic)
function escapeHtml(unsafe) {
  return unsafe
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

// choose canned reply based on triggers
function findCannedReply(userText) {
  const n = normalize(userText);
  // direct exact trigger
  for (const item of RESPONSES) {
    for (const trig of item.triggers) {
      if (n === normalize(trig)) return item.reply;
    }
  }
  // contains trigger (partial)
  for (const item of RESPONSES) {
    for (const trig of item.triggers) {
      if (n.includes(normalize(trig))) return item.reply;
    }
  }
  return null;
}

// generate typing delay based on message length
function typingDelayFor(text) {
  // base 500ms + 25ms per word (bounded)
  const words = text.split(/\s+/).length;
  const ms = 600 + Math.min(1800, words * 30);
  return ms;
}

// main send
function sendMessage() {
  const raw = userInput.value.trim();
  if (!raw) return;
  appendUserMessage(raw);
  userInput.value = "";
  userInput.focus();

  // add typing placeholder
  const typingNode = appendBotMessage("<em>Typing...</em>");

  // compute reply
  const canned = findCannedReply(raw);
  let replyHtml;
  if (canned) {
    replyHtml = canned;
  } else {
    // fallback random
    replyHtml = FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
  }

  // simulate typing delay then replace
  const delay = typingDelayFor(replyHtml);
  setTimeout(() => {
    typingNode.innerHTML = replyHtml;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, delay);
}

// OPTIONAL: add some quick test messages on load
window.addEventListener("load", () => {
  // focus input
  userInput.focus();
});