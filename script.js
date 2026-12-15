
// CONTACT FORM

const form = document.getElementById("contactForm");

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

    showMessages();
});


// DISPLAY MESSAGES

function showMessages() {

    let responses = JSON.parse(
        localStorage.getItem("messages") || "[]"
    );

    let container = document.getElementById("responses");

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

function updateButton() {
    themeBtn.textContent =
        document.body.classList.contains("dark")
        ? "☾ Dark Mode"
        : "☀ Light Mode";
}

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    let theme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("theme", theme);

    updateButton();
});


// LOAD SAVED MESSAGES

updateButton();
showMessages();
