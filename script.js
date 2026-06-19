// ============================
// Typing Animation
// ============================

const texts = [
    "Full Stack Developer",
    "React Developer",
    "Java Programmer",
    "Video Editor"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect() {

    const typing = document.getElementById("typing");

    if (charIndex < texts[textIndex].length) {

        typing.textContent += texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    } else {

        setTimeout(eraseEffect, 1500);

    }
}

function eraseEffect() {

    const typing = document.getElementById("typing");

    if (typing.textContent.length > 0) {

        typing.textContent =
            typing.textContent.substring(
                0,
                typing.textContent.length - 1
            );

        setTimeout(eraseEffect, 50);

    } else {

        textIndex++;

        if (textIndex >= texts.length) {
            textIndex = 0;
        }

        charIndex = 0;

        setTimeout(typeEffect, 300);

    }
}

window.onload = () => {
    typeEffect();
};

// ============================
// Profile Click Popup
// ============================

const profilePic = document.getElementById("profilePic");
const popSound = document.getElementById("popSound");

profilePic.addEventListener("click", () => {

    popSound.currentTime = 0;
    popSound.play();

    profilePic.style.transform = "scale(1.1)";

    setTimeout(() => {
        profilePic.style.transform = "scale(1)";
    }, 150);

    const popup = document.createElement("div");

    popup.innerText = "👋 Hi from Nagesh";

    popup.classList.add("popup-text");

    document.body.appendChild(popup);

    const rect = profilePic.getBoundingClientRect();

    popup.style.left =
        rect.left + rect.width / 2 + "px";

    popup.style.top =
        rect.top + "px";

    setTimeout(() => {
        popup.remove();
    }, 1500);

});

// ============================
// EmailJS Contact Form
// ============================

document
.getElementById("contact-form")
.addEventListener("submit", function(event){

    event.preventDefault();

    emailjs.sendForm(
        "service_tti77si",
        "template_3r6u3r3",
        this
    )
    .then(() => {

        alert("✅ Message Sent Successfully!");

        this.reset();

    })
    .catch((error) => {

        console.log(error);

        alert("❌ Failed to send message");

    });

});