const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
        const isOpen = navLinks.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

}

const categoryCards = document.querySelectorAll(".category-card");
const opportunityCards = document.querySelectorAll(".opportunity-card");
const opportunityMessage = document.getElementById("opportunity-message");
const viewAll = document.getElementById("view-all");
const searchInput = document.getElementById("opportunity-search");
const searchButton = document.getElementById("search-button");

let selectedCategory = "all";

function filterOpportunities() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    opportunityCards.forEach(function (card) {

        const cardCategory = card.dataset.category;
        const cardText = card.textContent.toLowerCase();
        const matchesCategory = selectedCategory === "all" || cardCategory === selectedCategory;
        const matchesSearch = cardText.includes(searchTerm);

        if (matchesCategory && matchesSearch) {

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
        selectedCategory = card.dataset.category;
        filterOpportunities();

    });

});

searchButton.addEventListener("click", filterOpportunities);
searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        filterOpportunities();
    }

});

viewAll.addEventListener("click", function () {
    selectedCategory = "all";
    searchInput.value = "";
    filterOpportunities();
});
