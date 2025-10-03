// Hero Button scroll
document.getElementById("heroExplore").addEventListener("click", () => {
    window.scrollTo({ top: document.querySelector(".freelancing").offsetTop, behavior: 'smooth' });
});

// Freelancing Cards Scroll Animation
const cards = document.querySelectorAll(".card");
function checkCards() {
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < triggerBottom){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
}
window.addEventListener("scroll", checkCards);
window.addEventListener("load", checkCards);

// Floating Shapes Animation
const shapes = document.querySelectorAll(".floating-shape");
shapes.forEach(shape => {
    let speed = 0.5 + Math.random();
    let angle = Math.random() * 360;
    function animateShape(){
        angle += speed;
        const x = 50 * Math.sin(angle/20);
        const y = 30 * Math.cos(angle/20);
        shape.style.transform = `translate(${x}px, ${y}px)`;
        requestAnimationFrame(animateShape);
    }
    animateShape();
});

