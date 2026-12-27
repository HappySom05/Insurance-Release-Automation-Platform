// ==========================================
// SecureLife Insurance
// Policy Management - Frontend Demo
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements

    const searchInput = document.getElementById("searchPlans");

    const policyMessage = document.getElementById("policyMessage");

    const planCards = document.querySelectorAll(".plan-card");

    const buyButtons = document.querySelectorAll(".buy-btn");

    const notification = document.querySelector(".notification");


    // ==========================================
    // Display Messages
    // ==========================================

    function showMessage(message, color = "#1557ae") {

        policyMessage.textContent = message;

        policyMessage.style.color = color;

    }


    // ==========================================
    // Search Insurance Plans
    // ==========================================

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value
            .toLowerCase()
            .trim();

        let matches = 0;

        planCards.forEach(function (card) {

            const planText = card.textContent.toLowerCase();

            const isMatch = planText.includes(searchValue);

            card.hidden = !isMatch;

            if (isMatch) {
                matches++;
            }

        });

        if (searchValue === "") {

            showMessage("");

        } else if (matches === 0) {

            showMessage(
                "No matching insurance plans found.",
                "#b45309"
            );

        } else {

            showMessage(
                matches + " matching demo insurance plan(s) found."
            );

        }

    });


    // ==========================================
    // Buy Now - Demo Interaction
    // ==========================================

    buyButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const planName = button.dataset.plan;

            const selectedCard = button.closest(".plan-card");

            const planFeatures =
                selectedCard.querySelectorAll(".plan-features li");

            const coverage = planFeatures[0].textContent.trim();

            const premium = planFeatures[1].textContent.trim();

            const term = planFeatures[2].textContent.trim();

            showMessage(
                "Selected Plan: " + planName +
                " | " + coverage +
                " | " + premium +
                " | " + term +
                " | Demo only: Purchase functionality is not connected."
            );

            policyMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    });


    // ==========================================
    // Notification - Demo Interaction
    // ==========================================

    if (notification) {

        notification.style.cursor = "pointer";

        notification.setAttribute("tabindex", "0");
        notification.setAttribute("role", "button");

        function showNotification() {

            showMessage(
                "Demo notification: Explore our insurance plans!"
            );

        }

        notification.addEventListener("click", showNotification);

        notification.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                showNotification();

            }

        });

    }


    // ==========================================
    // Page Loaded
    // ==========================================

    console.log("SecureLife Policy Management Page Loaded");

});