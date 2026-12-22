const moodAdvice = {
  Great: {
    title: "Keep a little of this feeling with you.",
    advice: "Notice one thing that helped today. A brief note or a kind message to someone can help that good moment stay visible."
  },
  Okay: {
    title: "Okay is a perfectly valid place to be.",
    advice: "Keep the next step simple: drink some water, stretch, or choose one manageable task. Small steps still count."
  },
  Stressed: {
    title: "Your mind has been carrying a lot.",
    advice: "Choose just one next action. Take a comfortable breath, put one task on a short timer, and consider talking with someone you trust."
  },
  Low: {
    title: "Thank you for checking in with yourself.",
    advice: "Be gentle with yourself. Try one basic need—water, food, rest, or company. If this feeling continues, reach out to a trusted adult or counsellor."
  }
};

const moodCards = document.querySelectorAll(".mood-card");
const moodResponse = document.getElementById("mood-response");

moodCards.forEach((card) => {
  card.addEventListener("click", () => {
    moodCards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    card.setAttribute("aria-pressed", "true");
    moodCards.forEach((item) => {
      if (item !== card) item.setAttribute("aria-pressed", "false");
    });

    const advice = moodAdvice[card.dataset.mood];
    moodResponse.innerHTML = `
      <div class="response-mark">✦</div>
      <div><small>A GENTLE NEXT STEP</small><h3>${advice.title}</h3><p>${advice.advice}</p></div>
      <span class="response-number">01</span>`;
  });
});

let breathTimer = null;
let breathSeconds = 60;
let breathIn = true;
const breathRing = document.getElementById("breath-ring");
const breathText = document.getElementById("breath-text");
const breathCounter = document.getElementById("breath-counter");
const breathButton = document.getElementById("breath-button");

function resetBreathing() {
  clearInterval(breathTimer);
  breathTimer = null;
  breathSeconds = 60;
  breathIn = true;
  breathRing.classList.remove("expand");
  breathText.textContent = "Ready?";
  breathCounter.textContent = "60 sec";
  breathButton.innerHTML = "Begin 60-second pause <span>→</span>";
}

breathButton.addEventListener("click", () => {
  if (breathTimer) {
    resetBreathing();
    return;
  }

  breathButton.innerHTML = "Stop pause <span>×</span>";
  breathText.textContent = "Breathe in";
  breathCounter.textContent = "60 sec";
  breathRing.classList.add("expand");

  breathTimer = setInterval(() => {
    breathSeconds -= 1;
    if (breathSeconds <= 0) {
      resetBreathing();
      breathText.textContent = "Well done";
      breathCounter.textContent = "Pause complete";
      breathButton.innerHTML = "Begin again <span>→</span>";
      return;
    }

    breathCounter.textContent = `${breathSeconds} sec`;
    if (breathSeconds % 4 === 0) {
      breathIn = !breathIn;
      breathText.textContent = breathIn ? "Breathe in" : "Breathe out";
      breathRing.classList.toggle("expand", breathIn);
    }
  }, 1000);
});

const thoughtInput = document.getElementById("thought-input");
const thoughtButton = document.getElementById("thought-button");
const thoughtStatus = document.getElementById("thought-status");

thoughtButton.addEventListener("click", () => {
  const thought = thoughtInput.value.trim();
  if (!thought) {
    thoughtStatus.textContent = "Write a short thought first";
    thoughtInput.focus();
    return;
  }
  sessionStorage.setItem("mindmate-thought", thought);
  thoughtStatus.textContent = "Saved for this tab";
  thoughtInput.value = "";
});

const savedThought = sessionStorage.getItem("mindmate-thought");
if (savedThought) {
  thoughtStatus.textContent = "A thought is saved for this tab";
}

const taskInput = document.getElementById("task-input");
const taskButton = document.getElementById("task-button");
const taskResponse = document.getElementById("task-response");

taskButton.addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (!task) {
    taskResponse.textContent = "Enter a task first, such as revising one topic.";
    taskInput.focus();
    return;
  }
  taskResponse.textContent = `For 5 minutes, open your materials and do the very first part of “${task}”. When the timer ends, choose whether to continue or pause.`;
});

const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");

function addChatMessage(text, type) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${type}`;
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function replyTo(message) {
  const text = message.toLowerCase();
  if (/suicid|kill myself|hurt myself|unsafe|danger/.test(text)) {
    return "I’m sorry this feels difficult. This demo cannot provide crisis care. Please tell a trusted adult or qualified professional now. In India, call Tele-MANAS at 14416 or 1-800-891-4416. If there is immediate danger, contact local emergency services.";
  }
  if (/exam|test|marks|study pressure|stress|anxious|overwhelmed/.test(text)) {
    return "Exam pressure can feel heavy. Choose one topic, set a short timer, and take a break afterward. What is one manageable thing you could start with? If stress keeps affecting you, talk with a trusted adult or counsellor.";
  }
  if (/focus|distract|concentrat/.test(text)) {
    return "Try a simple reset: put away one distraction, choose a 5–10 minute task, and keep only the materials you need nearby. What is the smallest first step?";
  }
  if (/support|someone|counsell|talk|help/.test(text)) {
    return "You deserve support from a real person too. Consider a trusted friend, family member, teacher, school counsellor, or qualified professional. You can begin with: “I’ve had a lot on my mind and could use someone to listen.”";
  }
  if (/sad|low|lonely|bad day|upset/.test(text)) {
    return "I’m sorry today feels hard. You don’t have to fix everything at once. Could you do one kind thing for yourself—drink water, take a break, or sit with someone you trust?";
  }
  if (/thank|thanks/.test(text)) {
    return "You’re welcome. Remember, this is a simple demo, and it is okay to ask a trusted person for help when you need it.";
  }
  return "Thanks for sharing. I can offer general ideas for study stress, focus, and everyday wellness, but I’m not a therapist. Would it help to try a short reset, break a task into smaller steps, or think about who you could talk to?";
}

function sendChat(message) {
  const cleanMessage = message.trim();
  if (!cleanMessage) return;
  addChatMessage(cleanMessage, "user");
  chatInput.value = "";
  window.setTimeout(() => addChatMessage(replyTo(cleanMessage), "bot"), 320);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendChat(chatInput.value);
});

document.querySelectorAll("[data-prompt]").forEach((button) => {
  button.addEventListener("click", () => sendChat(button.dataset.prompt));
});

const themeButton = document.getElementById("theme-button");
const savedTheme = localStorage.getItem("mindmate-theme");
if (savedTheme === "dark") document.body.classList.add("dark");

function updateThemeButton() {
  const dark = document.body.classList.contains("dark");
  themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
}

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("mindmate-theme", document.body.classList.contains("dark") ? "dark" : "light");
  updateThemeButton();
});
updateThemeButton();

const menuButton = document.getElementById("menu-button");
const mobileNav = document.getElementById("mobile-nav");

menuButton.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
