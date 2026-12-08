const textEl = document.querySelector(".type-text");
const text = "Computer Science Student | AppSec & Bug Bounty Learner";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        textEl.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 60);
    }
}

document.addEventListener("DOMContentLoaded", typeWriter);