// Select all cards
const cards = document.querySelectorAll(".card");

// Add event listeners to each card
cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const cardRect = card.getBoundingClientRect();
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;

        const deltaX = (e.clientX - centerX) / 10;  // More side-to-side movement
        const deltaY = (e.clientY - centerY) / 10;  // More forward/backward tilt

        // Apply the rotation transform
        card.style.transform = `perspective(1000px) rotateY(${deltaX}deg) rotateX(${-deltaY}deg) scale(1.05)`;
    });

    // Reset card position when mouse leaves
    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)";
    });
});
