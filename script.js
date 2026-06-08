// Typing Effect

const text = "BCA Student | Aspiring Software Developer";
const typingElement = document.getElementById("typing-text");

let index = 0;

function typeEffect() {

    if(index < text.length){
        typingElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 80);
    }
}

typeEffect();


// Scroll Animation

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.classList.add("hidden");
});

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const position = card.getBoundingClientRect().top;

        if(position < window.innerHeight - 100){
            card.classList.add("show");
        }

    });

});