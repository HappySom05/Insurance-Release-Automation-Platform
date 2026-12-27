// =======================================
// SecureLife Insurance
// Customer Dashboard JavaScript
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    // =======================================
    // Get HTML Elements
    // =======================================

    const searchInput = document.getElementById("searchInput");
    const dashboardMessage = document.getElementById("dashboardMessage");

    const policyItems = document.querySelectorAll(".policy-item");
    const policyButtons = document.querySelectorAll(".small-btn");
    const actionButtons = document.querySelectorAll(".action-btn");


    // =======================================
    // Display Dashboard Messages
    // =======================================

    function showMessage(message, color = "#1557ae") {

        dashboardMessage.textContent = message;
        dashboardMessage.style.color = color;

    }


    // =======================================
    // Search Policies
    // =======================================

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase().trim();

        let matches = 0;

        policyItems.forEach(function (policy) {

            const policyText = policy.textContent.toLowerCase();

            const isMatch = policyText.includes(searchValue);

            policy.style.display = isMatch ? "flex" : "none";

            if (isMatch) {
                matches++;
            }

        });

        if (searchValue === "") {

            showMessage("");

        } else if (matches === 0) {

            showMessage(
                "No matching demo policies found.",
                "#b45309"
            );

        } else {

            showMessage(
                matches + " matching demo policy/policies found."
            );

        }

    });


    // =======================================
    // View Policy Details
    // =======================================

    policyButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedPolicy = button.closest(".policy-item");

            const policyInformation =
                selectedPolicy.querySelector(".policy-details");

            const policyStatus =
                selectedPolicy.querySelector(".policy-status");

            const details =
                policyInformation.innerText.replace(/\s+/g, " ").trim();

            const status =
                policyStatus.innerText.replace(/\s+/g, " ").trim();

            showMessage(
                "Demo Policy Details: " + details + " | " + status
            );

        });

    });


    // =======================================
    // Quick Actions Navigation
    // =======================================

    // Routes to other frontend modules

    const actionRoutes = {
        "Buy New Policy": "policy.html",
        "File a Claim": "claims.html",
        "Track Claim": "claims.html"
    };

    actionButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const actionName = button.dataset.action;

            const destination = actionRoutes[actionName];

            // Navigate if the module exists

            if (destination) {

                window.location.href = destination;

                return;

            }

            // Display demo message for unavailable modules

            showMessage(
                actionName +
                " will be available after the corresponding module is implemented."
            );

        });

    });


    // =======================================
    // Notification Demo
    // =======================================

    const notification =
        document.querySelector(".notification");

    if (notification) {

        notification.addEventListener("click", function () {

            showMessage(
                "Demo notification: Welcome to SecureLife Insurance!"
            );

        });

        notification.style.cursor = "pointer";

    }


    // =======================================
    // Dashboard Loaded
    // =======================================

    console.log("SecureLife Customer Dashboard Loaded");

});