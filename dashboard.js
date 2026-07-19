// ======================================
// LeadAI Dashboard JavaScript
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // Welcome User
    const username = localStorage.getItem("username") || "Admin";

    const userTitle = document.querySelector(".profile h3");

    if (userTitle) {
        userTitle.innerHTML = `Welcome, ${username}`;
    }

    // Search Leads
    const searchInput = document.querySelector(".search input");

    const rows = document.querySelectorAll("table tr");

    if (searchInput) {

        searchInput.addEventListener("keyup", function () {

            const value = this.value.toLowerCase();

            rows.forEach((row, index) => {

                if (index === 0) return;

                row.style.display = row.innerText.toLowerCase().includes(value)
                    ? ""
                    : "none";

            });

        });

    }

    // Lead Form
    const leadForm = document.getElementById("leadForm");

    if (leadForm) {

        leadForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const inputs = leadForm.querySelectorAll("input,select");

            const name = inputs[0].value;
            const email = inputs[1].value;
            const company = inputs[2].value;
            const status = inputs[3].value;

            let score = "75%";

            if (status === "Hot") score = "95%";
            if (status === "Medium") score = "80%";
            if (status === "Low") score = "60%";

            const table = document.querySelector("table");

            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${name}</td>
                <td>${email}</td>
                <td>${company}</td>
                <td>${score}</td>
                <td><span class="status ${status.toLowerCase()}">${status}</span></td>
            `;

            table.appendChild(tr);

            alert("Lead Added Successfully!");

            leadForm.reset();

        });

    }

    // Dashboard Card Animation
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-8px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0px)";

        });

    });

    // Counter Animation
    document.querySelectorAll(".card h2").forEach(counter => {

        const text = counter.innerText;

        const number = parseInt(text.replace(/\D/g, ""));

        if (isNaN(number)) return;

        let count = 0;

        const timer = setInterval(() => {

            count += Math.ceil(number / 40);

            if (count >= number) {

                count = number;

                clearInterval(timer);

            }

            if (text.includes("%")) {

                counter.innerText = count + "%";

            } else if (text.includes("$")) {

                counter.innerText = "$" + count + "K";

            } else {

                counter.innerText = count;

            }

        }, 30);

    });

});

// ======================================
// Dark Mode
// ======================================

function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-mode")
            ? "dark"
            : "light"
    );

}

window.onload = function () {

    const theme = localStorage.getItem("theme");

    if (theme === "dark") {

        document.body.classList.add("dark-mode");

    }

};

// ======================================
// Logout
// ======================================

function logout() {

    if (confirm("Are you sure you want to logout?")) {

        localStorage.removeItem("isLoggedIn");

        window.location.href = "login.html";

    }

}

// ======================================
// AI Assistant Demo
// ======================================

function askAI() {

    alert(
        "🤖 AI Assistant:\n\nFocus on Hot Leads first.\nToday's best lead source is LinkedIn."
    );

}

// ======================================
// Notification Demo
// ======================================

function showNotification(message) {

    const note = document.createElement("div");

    note.innerText = message;

    note.style.position = "fixed";
    note.style.top = "20px";
    note.style.right = "20px";
    note.style.background = "#6C63FF";
    note.style.color = "#fff";
    note.style.padding = "15px 20px";
    note.style.borderRadius = "10px";
    note.style.boxShadow = "0 5px 20px rgba(0,0,0,.2)";
    note.style.zIndex = "9999";

    document.body.appendChild(note);

    setTimeout(() => {

        note.remove();

    }, 3000);

}

setTimeout(() => {

    showNotification("🎉 Welcome to LeadAI Dashboard!");

}, 1000);