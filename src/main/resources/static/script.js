
// ===================================
// IRONCORE GYM WEBSITE JAVASCRIPT
// ===================================

// CHANGE THIS TO YOUR GYM'S WHATSAPP NUMBER
// Include country code, without + or spaces.
const WHATSAPP_NUMBER = "919629652670";


// ===================================
// MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});


// ===================================
// SCROLL REVEAL ANIMATION
// ===================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ===================================
// ANIMATED STATISTICS
// ===================================

const counters = document.querySelectorAll("[data-count]");

const counterObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.count);
        const suffix = counter.querySelector("span")?.textContent || "";
        const duration = 1500;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 3);

            counter.innerHTML =
                Math.floor(target * easedProgress) +
                `<span>${suffix}</span>`;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }

        }

        requestAnimationFrame(updateCounter);
        observer.unobserve(counter);

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});


// ===================================
// MEMBERSHIP PLAN SELECTION
// ===================================

const planButtons = document.querySelectorAll(".choose-plan");
const planSelect = document.getElementById("plan");

planButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedPlan = button.dataset.plan;

        planSelect.value = selectedPlan;

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ===================================
// WHATSAPP INTEGRATION
// ===================================

function openWhatsApp(message) {

    if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {
        alert("Please configure your gym WhatsApp number in script.js");
        return;
    }

    const url =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");

}

const whatsappButton = document.getElementById("whatsappButton");
const contactWhatsapp = document.getElementById("contactWhatsapp");

whatsappButton.addEventListener("click", event => {

    event.preventDefault();

    openWhatsApp(
        "Hello IRONCORE! I would like to know more about your gym membership."
    );

});

contactWhatsapp.addEventListener("click", event => {

    event.preventDefault();

    openWhatsApp(
        "Hello IRONCORE! I am interested in joining your gym."
    );

});


// ===================================
// ONLINE MEMBERSHIP BOOKING
// ===================================

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", async event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const plan = planSelect.value;

    if (name.length < 2) {
        showMessage("Please enter a valid name.", "error");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        showMessage("Please enter a valid 10-digit mobile number.", "error");
        return;
    }

    if (!plan) {
        showMessage("Please select a membership plan.", "error");
        return;
    }

    const bookingData = {
        name: name,
        phone: phone,
        plan: plan
    };

    const submitButton = bookingForm.querySelector("button");

    submitButton.disabled = true;
    submitButton.textContent = "SUBMITTING...";

    try {

        const response = await fetch("/api/bookings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(bookingData)
        });

        if (!response.ok) {
            throw new Error("Booking service is not available yet.");
        }

        const result = await response.json();

        showMessage(
            result.message || "Booking request submitted successfully!",
            "success"
        );

        bookingForm.reset();

    } catch (error) {

        showMessage(
            "Booking API is not connected yet. We will connect it in our next backend mission.",
            "error"
        );

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "RESERVE MY MEMBERSHIP ↗";

    }

});


// ===================================
// FORM MESSAGE
// ===================================

function showMessage(message, type) {

    formMessage.textContent = message;

    formMessage.className = "form-message " + type;

}
