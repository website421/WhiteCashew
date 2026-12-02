
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menuToggle.textContent = navLinks.classList.contains("show")
        ? "✕"
        : "☰";
});

// Close mobile menu after selecting a link
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});

// Menu category filters
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        menuItems.forEach(item => {
            const matches =
                selectedCategory === "all" ||
                item.dataset.category === selectedCategory;

            item.classList.toggle("hidden", !matches);
        });
    });
});

// Automatically update footer year
document.getElementById("year").textContent =
    new Date().getFullYear();

// WhatsApp table enquiry form
const bookingForm = document.getElementById("bookingForm");
const bookingDate = document.getElementById("bookingDate");

// Prevent selecting a past date
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const phone = document.getElementById("guestPhone").value.trim();
    const date = bookingDate.value;
    const time = document.getElementById("bookingTime").value;
    const guests = document.getElementById("guestCount").value;

    if (!name || !phone || !date || !time || !guests) {
        alert("Please complete all booking details.");
        return;
    }

    const message =
        "Hello The White Cashew! I would like to enquire about a table reservation.\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Preferred Date: " + date + "\n" +
        "Preferred Time: " + time + "\n" +
        "Number of Guests: " + guests + "\n\n" +
        "Please let me know if a table is available. Thank you!";

    const whatsappURL =
        "https://wa.me/918328396126?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
