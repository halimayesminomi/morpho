// Morpho Landing Page

// Card Fade Animation
window.addEventListener("load", () => {
    const card = document.querySelector(".card");

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";

    setTimeout(() => {
        card.style.transition = "all 1s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
    }, 200);
});

// Social Icon Hover Effect
const icons = document.querySelectorAll(".social a");

icons.forEach(icon => {

    icon.addEventListener("mouseenter", () => {
        icon.style.transform = "scale(1.2)";
    });

    icon.addEventListener("mouseleave", () => {
        icon.style.transform = "scale(1)";
    });

});

// Button Click Animation
const buttons = document.querySelectorAll(".buttons a");

buttons.forEach(btn => {

    btn.addEventListener("click", () => {

        btn.style.transform = "scale(.95)";

        setTimeout(() => {
            btn.style.transform = "scale(1)";
        }, 150);

    });

});