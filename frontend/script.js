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

const detailsSection = document.getElementById("opportunity-details");
const detailsContent = document.getElementById("details-content");
const backButton = document.getElementById("back-to-opportunities");

let selectedCategory = "all";

const opportunities = [
    {
        id: "1",
        title: "International Undergraduate Scholarship",
        organization: "Global Education Foundation",
        category: "Scholarship",
        description: "An educational funding opportunity for students pursuing undergraduate studies.",
        eligibility: "Students planning to pursue undergraduate studies.",
        benefits: "Educational funding support.",
        location: "International",
        deadline: "March 30, 2027",
        applicationUrl: "https://example.com"
    },

    {
        id: "2",
        title: "Software Development Internship",
        organization: "Technology Innovation Center",
        category: "Internship",
        description: "Gain practical experience working with modern software development technologies.",
        eligibility: "University students interested in software development.",
        benefits: "Practical industry experience.",
        location: "Ethiopia",
        deadline: "December 20, 2026",
        applicationUrl: "https://example.com"
    },

    {
        id: "3",
        title: "Introduction to Artificial Intelligence",
        organization: "Digital Learning Academy",
        category: "Online Course",
        description: "Learn the fundamentals of artificial intelligence through an online learning program.",
        eligibility: "Open to all students.",
        benefits: "Online learning experience.",
        location: "Online",
        deadline: "No deadline",
        applicationUrl: "https://example.com"
    }
];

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


const detailsButtons = document.querySelectorAll(".details-button");

detailsButtons.forEach(function (button, index) {

    button.addEventListener("click", function () {

        const card = button.closest(".opportunity-card");
        const opportunityId = card.dataset.id;
        const opportunity = opportunities.find(function (item) {
            return item.id === opportunityId;
        });

        if (!opportunity) {
            return;
        }

        detailsContent.innerHTML = `
            <div class="details-content">

                <span class="opportunity-category">
                    ${opportunity.category}
                </span>

                <h1>${opportunity.title}</h1>

                <p><strong>Organization:</strong> ${opportunity.organization}</p>

                <p><strong>Location:</strong> ${opportunity.location}</p>

                <p><strong>Deadline:</strong> ${opportunity.deadline}</p>

                <h2>Description</h2>
                <p>${opportunity.description}</p>

                <h2>Eligibility</h2>
                <p>${opportunity.eligibility}</p>

                <h2>Benefits</h2>
                <p>${opportunity.benefits}</p>

                <a
                    href="${opportunity.applicationUrl}"
                    class="apply-button"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit Application Website
                </a>

            </div>
        `;

        document.getElementById("featured").hidden = true;

        detailsSection.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});


backButton.addEventListener("click", function () {

    detailsSection.hidden = true;

    document.getElementById("featured").hidden = false;

    window.scrollTo({
        top: document.getElementById("featured").offsetTop,
        behavior: "smooth"
    });

});
