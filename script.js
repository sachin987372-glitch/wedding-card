// ==================================
// MOBILE MENU
// ==================================

const menuBtn = document.getElementById("menuBtn");

const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("active");

    menuBtn.innerHTML =
        menu.classList.contains("active") ? "✕" : "☰";

});


document.querySelectorAll(".menu a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

        menuBtn.innerHTML = "☰";

    });

});


// ==================================
// WEDDING COUNTDOWN
// ==================================

const weddingDate = new Date(
    "December 31, 2026 20:00:00"
).getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const difference = weddingDate - now;


    if (difference <= 0) {

        document.getElementById("days").innerHTML = "00";

        document.getElementById("hours").innerHTML = "00";

        document.getElementById("minutes").innerHTML = "00";

        document.getElementById("seconds").innerHTML = "00";

        return;

    }


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );


    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );


    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );


    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    document.getElementById("days").innerHTML = days;

    document.getElementById("hours").innerHTML = hours;

    document.getElementById("minutes").innerHTML = minutes;

    document.getElementById("seconds").innerHTML = seconds;

}


setInterval(updateCountdown, 1000);

updateCountdown();


// ==================================
// WHATSAPP RSVP FORM
// ==================================


// APNA WHATSAPP NUMBER YAHAN LIKHEIN
// Example: 919876543210

const whatsappNumber = "919873729545";


const form = document.getElementById("rsvpForm");


form.addEventListener("submit", function(e) {

    e.preventDefault();


    // GET FORM DETAILS

    const name =
        document.getElementById("guestName").value.trim();


    const email =
        document.getElementById("guestEmail").value.trim();


    const attendance =
        document.getElementById("attendance").value;


    const guests =
        document.getElementById("guests").value;


    // VALIDATION

    if (!name || !email || !attendance || !guests) {

        alert("Please fill all details!");

        return;

    }


    // WHATSAPP MESSAGE

    const message =

`❤️ WEDDING RSVP ❤️

💍 Sachin & Nishu Wedding

👤 Guest Name: ${name}

📧 Email: ${email}

🎉 Attendance: ${attendance}

👨‍👩‍👧 Number of Guests: ${guests}

📅 Wedding Date: 31 December 2026

⏰ Wedding Time: 08:00 PM

Thank You For Your Response! ❤️`;


    // WHATSAPP URL

    const whatsappURL =

        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);


    // OPEN WHATSAPP

    window.open(whatsappURL, "_blank");


    // SUCCESS MESSAGE

    document.getElementById("response").innerHTML =

        "Thank you " + name +
        "! Please send your RSVP on WhatsApp. ❤️";


});