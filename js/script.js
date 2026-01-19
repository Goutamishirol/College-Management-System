// Event data
const events = [
    { name: "Hackathon 2026", date: "10 Feb 2026", description: "24-hour coding competition" },
    { name: "Cultural Fest", date: "20 Feb 2026", description: "Celebrate diverse cultures" },
    { name: "Tech Talk", date: "25 Feb 2026", description: "Learn from industry experts" }
];

// Render events with improved styling
function renderEvents(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    events.forEach(event => {
        const div = document.createElement("div");
        div.className = "event-card";
        div.innerHTML = `
            <h3>${event.name}</h3>
            <p>${event.description}</p>
            <span class="event-date">📅 ${event.date}</span>
        `;
        container.appendChild(div);
    });
}

// Initialize event displays
renderEvents("eventList");
renderEvents("allEvents");

// Form validation and submission
const form = document.getElementById("registerForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const eventName = document.getElementById("event").value;

        const message = document.getElementById("message");

        // Validation
        if (!name || !email || !eventName) {
            message.textContent = "Please fill all fields!";
            message.className = "error";
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            message.textContent = "Please enter a valid email!";
            message.className = "error";
            return;
        }

        // Save registration
        const registration = { name, email, eventName };
        const data = JSON.parse(localStorage.getItem("registrations")) || [];
        data.push(registration);
        localStorage.setItem("registrations", JSON.stringify(data));

        message.textContent = "✓ Registration Successful!";
        message.className = "success";
        form.reset();

        // Clear message after 3 seconds
        setTimeout(() => {
            message.textContent = "";
            message.className = "";
        }, 3000);
    });
}
