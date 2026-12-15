
// CONTACT FORM

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let responses = JSON.parse(
            localStorage.getItem("messages") || "[]"
        );

        let newMessage = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            message: document.getElementById("message").value,
            time: new Date().toLocaleString()
        };

        responses.push(newMessage);

        localStorage.setItem(
            "messages",
            JSON.stringify(responses)
        );

        document.getElementById("status").textContent =
            "Message sent successfully!";

        form.reset();
    });
}


// DISPLAY MESSAGES

function showMessages() {

    let responses = JSON.parse(
        localStorage.getItem("messages") || "[]"
    );

    let container = document.getElementById("responses");

    if (!container) return;

    container.replaceChildren();

    if (responses.length === 0) {
        container.textContent = "No messages received yet.";
        return;
    }

    responses.slice().reverse().forEach(function(item) {

        let card = document.createElement("div");
        card.className = "message";

        let name = document.createElement("h3");
        name.textContent = item.name;

        let email = document.createElement("p");
        email.textContent = item.email;

        let message = document.createElement("p");
        message.textContent = item.message;

        let time = document.createElement("small");
        time.textContent = item.time;

        card.append(name, email, message, time);
        container.appendChild(card);
    });
}


// LIGHT AND DARK MODE

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

function updateTheme() {
    if (!themeBtn) return;

    themeBtn.textContent =
        document.body.classList.contains("dark")
        ? "☾ Dark Mode"
        : "☀ Light Mode";
}

if (themeBtn) {
    themeBtn.addEventListener("click", function() {

        document.body.classList.toggle("dark");

        let theme = document.body.classList.contains("dark")
            ? "dark"
            : "light";

        localStorage.setItem("theme", theme);

        updateTheme();
    });
}


// LOAD PAGE FEATURES

updateTheme();
showMessages();


// ADMIN LOGIN

const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");

if (loginForm) {

  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Demo login credentials
    if (username === "admin" && password === "12345") {

      loginSection.style.display = "none";
      dashboard.style.display = "block";

      displayMessages();

    } else {
      document.getElementById("loginError").textContent =
        "Invalid username or password!";
    }
  });

}


// DISPLAY MESSAGES

function displayMessages() {

  const responses = document.getElementById("responses");
  if (!responses) return;

  const messages = JSON.parse(
    localStorage.getItem("messages") || "[]"
  );

  document.getElementById("totalMessages").textContent =
    messages.length;

  responses.replaceChildren();

  messages.forEach(function(msg, index) {

    const card = document.createElement("div");
    card.className = "message-card";

    const name = document.createElement("h3");
    name.textContent = msg.name;

    const email = document.createElement("p");
    email.textContent = msg.email;

    const message = document.createElement("p");
    message.textContent = msg.message;

    const time = document.createElement("small");
    time.textContent = msg.time;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
      const updatedMessages = JSON.parse(
        localStorage.getItem("messages") || "[]"
      );

      updatedMessages.splice(index, 1);

      localStorage.setItem(
        "messages",
        JSON.stringify(updatedMessages)
      );

      displayMessages();
    });

    card.append(name, email, message, time, deleteButton);
    responses.appendChild(card);

  });
}


// SEARCH MESSAGES

const searchInput = document.getElementById("searchMessages");

if (searchInput) {
  searchInput.addEventListener("input", function() {

    const query = this.value.toLowerCase();

    const cards = document.querySelectorAll(".message-card");

    cards.forEach(function(card) {
      card.style.display = card.textContent
        .toLowerCase()
        .includes(query) ? "block" : "none";
    });

  });
}


// CLEAR ALL MESSAGES

const clearButton = document.getElementById("clearMessages");

if (clearButton) {
  clearButton.addEventListener("click", function() {

    if (confirm("Are you sure you want to delete all messages?")) {
      localStorage.setItem("messages", "[]");
      displayMessages();
    }

  });
}


// EXPORT MESSAGES AS JSON

const exportButton = document.getElementById("exportMessages");

if (exportButton) {
  exportButton.addEventListener("click", function() {

    const messages = JSON.parse(
      localStorage.getItem("messages") || "[]"
    );

    const file = new Blob(
      [JSON.stringify(messages, null, 2)],
      { type: "application/json" }
    );

    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "messages.json";
    link.click();

    URL.revokeObjectURL(link.href);

  });
}


// LOGOUT

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", function() {

    dashboard.style.display = "none";
    loginSection.style.display = "block";

    document.getElementById("loginForm").reset();

  });
}
