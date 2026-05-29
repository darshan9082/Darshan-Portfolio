const textArray = [
    "SOC Analysis",
    "Blue Team",
    "Cybersecurity",
    "Log Monitoring",
    "Threat Detection"
];

let index = 0;
let charIndex = 0;

const typingText =
document.getElementById("typing-text");

function typeEffect() {

    if (
        charIndex <
        textArray[index].length
    ) {

        typingText.textContent +=
        textArray[index][charIndex];

        charIndex++;

        setTimeout(typeEffect, 100);

    }

    else {

        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {

    if (charIndex > 0) {

        typingText.textContent =
        textArray[index].substring(
            0,
            charIndex - 1
        );

        charIndex--;

        setTimeout(eraseEffect, 50);

    }

    else {

        index++;

        if (
            index >= textArray.length
        ) {
            index = 0;
        }

        setTimeout(typeEffect, 500);
    }
}

typeEffect();
// Scroll Reveal Animation

const hiddenElements =
document.querySelectorAll(".hidden");

const observer =
new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

hiddenElements.forEach((el) => {
    observer.observe(el);
});
// Mouse Glow Effect

const glow =
document.querySelector(
    ".cursor-glow"
);

document.addEventListener(
    "mousemove",
    (e) => {

    glow.style.left =
    e.clientX + "px";

    glow.style.top =
    e.clientY + "px";

});
// Animated Counter

const counters =
document.querySelectorAll(
".counter"
);

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target =
        +counter.getAttribute(
            "data-target"
        );

        const current =
        +counter.innerText;

        const increment =
        target / 40;

        if (current < target) {

            counter.innerText =
            `${Math.ceil(
                current + increment
            )}`;

            setTimeout(
                updateCounter,
                40
            );

        }

        else {
            counter.innerText =
            target;
        }

    };

    updateCounter();

});
