// Floating hearts
const heartsContainer = document.getElementById("hearts");
for (let i = 0; i < 15; i++) {
    const heart = document.createElement("span");
    heart.innerHTML = "♡";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (6 + Math.random() * 4) + "s";
    heartsContainer.appendChild(heart);
}

document.getElementById("openBtn").addEventListener("click", showMessage);

function showMessage() {
    const nameInput = document.getElementById("nameInput");
    const errorMsg = document.getElementById("errorMsg");
    const name = nameInput.value.trim();

    if (name === "") {
        errorMsg.textContent = "Oops! Don’t forget to put your name first.";
        nameInput.classList.add("shake");
        setTimeout(() => {
            nameInput.classList.remove("shake");
        }, 400);
        return;
    }

    errorMsg.textContent = "";

    document.getElementById("page1").classList.add("hidden");
    document.getElementById("page2").classList.remove("hidden");

    const music = document.getElementById("bgMusic");
    let volume = 0;
    music.volume = volume;
    music.play().catch(()=>{});
    let fade = setInterval(() => {
        if (volume < 0.4) {
            volume += 0.02;
            music.volume = volume;
        } else {
            clearInterval(fade);
        }
    }, 200);

    const message = `Happy Valentines Day ${name},

You don't need a valentine to be loved.
You are loved in more ways than you realize always remember that.`;

    typeWriter(message, "valentineMessage", 40);
}

function typeWriter(text, elementId, speed) {
    let i = 0;
    const element = document.getElementById(elementId);
    const signature = document.getElementById("signature");
    element.innerHTML = "";

    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        } else {
            signature.style.opacity = "1";
        }
    }
    typing();
}
