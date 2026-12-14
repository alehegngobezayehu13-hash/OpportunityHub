const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

const categoryCards = document.querySelectorAll(".category-card");
const opportunityCards = document.querySelectorAll(".opportunity-card");
const opportunityMessage = document.getElementById("opportunity-message");
const viewAll = document.getElementById("view-all");
function filterOpportunities(category) {
    let visibleCount = 0;
    opportunityCards.forEach(function (card) {
        const cardCategory = card.dataset.category;
        if (cardCategory === category) {
            card.classList.remove("hidden");
            visibleCount++;
        } else {
            card.classList.add("hidden");
        }

    });

    opportunityMessage.hidden = visibleCount !== 0;
}


categoryCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const category = card.dataset.category;
        filterOpportunities(category);

    });

});

viewAll.addEventListener("click", function () {

    opportunityCards.forEach(function (card) {
        card.classList.remove("hidden");
    });

    opportunityMessage.hidden = true;

});

