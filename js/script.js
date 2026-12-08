/* ==========================================================
   Farel Akbar Portfolio - Main JavaScript
   Covers: DOM, Date/String, Arrays, Loops, Functions,
   Conditionals (if-else & switch), Operators, Form Validation
   ========================================================== */

function getGreeting(hour) {
    if (hour >= 5 && hour < 12) {
        return "Good Morning \u2014 Welcome to My Portfolio";
    } else if (hour >= 12 && hour < 18) {
        return "Good Afternoon \u2014 Welcome to My Portfolio";
    } else {
        return "Good Evening \u2014 Welcome to My Portfolio";
    }
}

function showNotification(container, typeClass, parts) {
    if (!container) return;

    container.classList.remove("alert-success", "alert-error");
    container.classList.add(typeClass);
    container.textContent = "";

    for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (part.bold) {
            const strong = document.createElement("strong");
            strong.textContent = part.text;
            container.appendChild(strong);
        } else {
            container.appendChild(document.createTextNode(part.text));
        }
    }

    container.style.display = "block";
}

function filterWorks(selectedCategory) {
    const cards = Array.from(document.querySelectorAll(".card[data-category]"));
    const statusEl = document.getElementById("filter-status");
    let visibleCount = 0;

    for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const cardCategory = card.dataset.category;

        if (selectedCategory === "all" || cardCategory === selectedCategory) {
            card.classList.remove("is-hidden");
            visibleCount++;
        } else {
            card.classList.add("is-hidden");
        }
    }

    if (statusEl) {
        statusEl.textContent = "Showing " + visibleCount + " of " + cards.length + " projects";
    }
}

function calculateEstimate(type, qty, urgency) {
    let basePrice = 0;
    let daysPerItem = 0;
    let serviceLabel = "";

    switch (type) {
        case "poster":
            basePrice = 150000;
            daysPerItem = 2;
            serviceLabel = "Poster / Event Design";
            break;
        case "promotional":
            basePrice = 200000;
            daysPerItem = 2;
            serviceLabel = "Promotional Brochure";
            break;
        case "web-ui":
            basePrice = 350000;
            daysPerItem = 3;
            serviceLabel = "Web UI & Layout Design";
            break;
        default:
            basePrice = 150000;
            daysPerItem = 2;
            serviceLabel = "Design Service";
    }

    let totalCost = basePrice * qty;
    let estimatedDays = daysPerItem * qty;

    if (urgency === "express") {
        totalCost = Math.round(totalCost * 1.3);
        estimatedDays = Math.max(1, Math.ceil(estimatedDays * 0.6));
    }

    return {
        serviceLabel,
        totalCost,
        estimatedDays
    };
}

function sendMessage(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();
    const notification = document.getElementById("form-notification");

    const roleInput = document.querySelector('input[name="category"]:checked');
    const role = roleInput ? roleInput.value : "Student";

    const preferenceCheckboxes = document.querySelectorAll('input[name="preference"]');
    const selectedPreferences = [];
    for (let i = 0; i < preferenceCheckboxes.length; i++) {
        if (preferenceCheckboxes[i].checked) {
            selectedPreferences.push(preferenceCheckboxes[i].value);
        }
    }

    if (name.length < 2) {
        const errorMsg = "Please enter your full name (at least 2 characters).";
        showNotification(notification, "alert-error", [
            { text: "Error: ", bold: true },
            { text: errorMsg, bold: false }
        ]);
        alert(errorMsg);
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        const errorMsg = "Please enter a valid email address.";
        showNotification(notification, "alert-error", [
            { text: "Error: ", bold: true },
            { text: errorMsg, bold: false }
        ]);
        alert(errorMsg);
        return false;
    }

    if (selectedPreferences.length === 0) {
        const errorMsg = "Please select at least one preferred reply channel.";
        showNotification(notification, "alert-error", [
            { text: "Error: ", bold: true },
            { text: errorMsg, bold: false }
        ]);
        alert(errorMsg);
        return false;
    }

    if (message.length < 10) {
        const errorMsg = "Please write a message of at least 10 characters.";
        showNotification(notification, "alert-error", [
            { text: "Error: ", bold: true },
            { text: errorMsg, bold: false }
        ]);
        alert(errorMsg);
        return false;
    }

    const replyVia = selectedPreferences.join(", ");
    const confirmed = confirm(
        "Hello " + name + " (" + role + "), send this message?\n\n" +
        "Topic: " + subject + "\n" +
        "Preferred Reply: " + replyVia
    );

    if (confirmed) {
        alert("Thank you, " + name + "! Your message has been sent successfully.");

        showNotification(notification, "alert-success", [
            { text: "Success! ", bold: true },
            { text: "Thank you ", bold: false },
            { text: name, bold: true },
            { text: " (" + role + "), your inquiry regarding \"" + subject + "\" has been received. Preferred reply via ", bold: false },
            { text: replyVia, bold: true },
            { text: " (" + email + ").", bold: false }
        ]);

        document.getElementById("contact-form").reset();
    } else {
        alert("Message sending cancelled.");
    }

    return true;
}

function resetForm() {
    const confirmReset = confirm("Are you sure you want to clear all form fields?");
    if (confirmReset) {
        document.getElementById("contact-form").reset();
        const notification = document.getElementById("form-notification");
        if (notification) {
            notification.style.display = "none";
            notification.textContent = "";
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const now = new Date();

    // 1. Dynamic copyright year
    const yearElement = document.getElementById("year-display");
    if (yearElement) {
        yearElement.textContent = now.getFullYear();
    }

    // 2. Time-based greeting banner (index.html)
    const greetingBanner = document.getElementById("greeting-banner");
    if (greetingBanner) {
        greetingBanner.textContent = getGreeting(now.getHours());
    }

    // 3. Mobile hamburger navigation
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        const links = navLinks.querySelectorAll("a");
        for (let i = 0; i < links.length; i++) {
            links[i].addEventListener("click", function () {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        }
    }

    // 4. Works category filter buttons (works.html)
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    if (filterButtons.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function () {
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                this.classList.add("active");
                filterWorks(this.dataset.filter);
            });
        }
    }

    // 5. Quick project estimator (contact.html)
    const estCalcBtn = document.getElementById("est-calc");
    const estOutput = document.getElementById("est-output");
    if (estCalcBtn && estOutput) {
        estCalcBtn.addEventListener("click", function () {
            const type = document.getElementById("est-type").value;
            const qty = parseInt(document.getElementById("est-qty").value, 10);
            const urgencyInput = document.querySelector('input[name="est-urgency"]:checked');
            const urgency = urgencyInput ? urgencyInput.value : "standard";

            estOutput.textContent = "";

            if (isNaN(qty) || qty < 1 || qty > 20) {
                const errStrong = document.createElement("strong");
                errStrong.textContent = "Invalid quantity: ";
                estOutput.appendChild(errStrong);
                estOutput.appendChild(document.createTextNode("Please enter a number between 1 and 20."));
                return;
            }

            const result = calculateEstimate(type, qty, urgency);
            const speedLabel = urgency === "express" ? "Express (+30%)" : "Standard";

            const titleEl = document.createElement("strong");
            titleEl.textContent = result.serviceLabel;
            estOutput.appendChild(titleEl);
            estOutput.appendChild(document.createTextNode(" (" + qty + " item, " + speedLabel + ")"));
            estOutput.appendChild(document.createElement("br"));

            estOutput.appendChild(document.createTextNode("Estimated Budget: "));
            const costEl = document.createElement("strong");
            costEl.textContent = "Rp " + result.totalCost.toLocaleString("id-ID");
            estOutput.appendChild(costEl);

            estOutput.appendChild(document.createTextNode(" \u00B7 Estimated Timeline: "));
            const daysEl = document.createElement("strong");
            daysEl.textContent = result.estimatedDays + " day(s)";
            estOutput.appendChild(daysEl);
        });
    }
});
