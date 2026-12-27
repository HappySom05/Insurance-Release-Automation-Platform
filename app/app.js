// ==========================================
// Insurance Release Automation Platform
// SecureLife Release Dashboard
// Frontend Demonstration
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // DEMO RELEASE DATA
    // ======================================

    // These values are illustrative only.
    // They are not fetched from Jenkins,
    // Kubernetes or any deployment API.

    const environments = {
        dev: {
            name: "Development",
            version: "v1.3.0-dev",
            status: "In Progress",
            build: "#112",
            deployedAt: "Nov 12, 2026"
        },

        qa: {
            name: "QA",
            version: "v1.2.1-rc",
            status: "Successful",
            build: "#110",
            deployedAt: "Nov 11, 2026"
        },

        prod: {
            name: "Production",
            version: "v1.2.0",
            status: "Successful",
            build: "#108",
            deployedAt: "Nov 09, 2026"
        }
    };

    // Sample deployment history

    const deploymentHistory = [
        {
            version: "v1.2.0",
            environment: "Production",
            status: "Successful",
            deployedAt: "Nov 09, 2026",
            build: "#108"
        },
        {
            version: "v1.1.0",
            environment: "Production",
            status: "Successful",
            deployedAt: "Oct 25, 2026",
            build: "#102"
        },
        {
            version: "v1.0.0",
            environment: "Production",
            status: "Failed",
            deployedAt: "Oct 10, 2026",
            build: "#96"
        },
        {
            version: "v1.2.1-rc",
            environment: "QA",
            status: "Successful",
            deployedAt: "Nov 11, 2026",
            build: "#110"
        },
        {
            version: "v1.3.0-dev",
            environment: "Development",
            status: "In Progress",
            deployedAt: "Nov 12, 2026",
            build: "#112"
        }
    ];

    // ======================================
    // HTML ELEMENTS
    // ======================================

    const environmentSelect =
        document.getElementById("environmentSelect");

    const releaseVersion =
        document.getElementById("releaseVersion");

    const deploymentStatus =
        document.getElementById("deploymentStatus");

    const buildNumber =
        document.getElementById("buildNumber");

    const deployedAt =
        document.getElementById("deployedAt");

    const deploymentTableBody =
        document.getElementById("deploymentTableBody");

    const deployButton =
        document.getElementById("deployButton");

    const releaseMessage =
        document.getElementById("releaseMessage");

    // ======================================
    // DISPLAY MESSAGE
    // ======================================

    function showMessage(text, color = "#1557ae") {
        releaseMessage.textContent = text;
        releaseMessage.style.color = color;
    }

    // ======================================
    // UPDATE RELEASE SUMMARY
    // ======================================

    function updateReleaseSummary() {

        const selected = environmentSelect.value;
        const data = environments[selected];

        if (!data) {
            return;
        }

        releaseVersion.textContent = data.version;
        deploymentStatus.textContent = data.status;
        buildNumber.textContent = data.build;
        deployedAt.textContent = data.deployedAt;

        if (data.status === "Successful") {
            deploymentStatus.style.color = "#087443";
        } else if (data.status === "Failed") {
            deploymentStatus.style.color = "#a12121";
        } else {
            deploymentStatus.style.color = "#895000";
        }

        showMessage("");
        renderDeploymentHistory();
    }

    // ======================================
    // STATUS BADGE
    // ======================================

    function createStatusBadge(status) {

        const badge = document.createElement("span");
        badge.className = "status-badge";

        if (status === "Successful") {
            badge.classList.add("status-success");
        } else if (status === "Failed") {
            badge.classList.add("status-failed");
        } else {
            badge.classList.add("status-progress");
        }

        badge.textContent = status;

        return badge;
    }

    // ======================================
    // RENDER DEPLOYMENT HISTORY
    // ======================================

    function renderDeploymentHistory() {

        deploymentTableBody.replaceChildren();

        const selectedEnvironment =
            environments[environmentSelect.value].name;

        const filteredHistory = deploymentHistory.filter(
            item => item.environment === selectedEnvironment
        );

        filteredHistory.forEach(function (deployment) {

            const row = document.createElement("tr");

            function addCell(text) {
                const cell = document.createElement("td");
                cell.textContent = text;
                row.appendChild(cell);
                return cell;
            }

            addCell(deployment.version);
            addCell(deployment.environment);

            const statusCell = document.createElement("td");
            statusCell.appendChild(
                createStatusBadge(deployment.status)
            );
            row.appendChild(statusCell);

            addCell(deployment.deployedAt);

            const actionCell = document.createElement("td");

            const logButton = document.createElement("button");
            logButton.type = "button";
            logButton.className = "log-btn";
            logButton.textContent = "View Logs";
            logButton.dataset.build = deployment.build;

            actionCell.appendChild(logButton);
            row.appendChild(actionCell);

            deploymentTableBody.appendChild(row);

        });

    }

    // ======================================
    // VIEW LOGS - DEMO
    // ======================================

    deploymentTableBody.addEventListener("click", function (event) {

        const button = event.target.closest(".log-btn");

        if (!button) {
            return;
        }

        const build = button.dataset.build;

        showMessage(
            "Demo Mode: Build " + build +
            " selected. Live Jenkins logs are not connected."
        );

        releaseMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

    // ======================================
    // DEPLOY NEW RELEASE - DEMO
    // ======================================

    deployButton.addEventListener("click", function () {

        const selectedEnvironment =
            environments[environmentSelect.value].name;

        showMessage(
            "Demo Mode: Deployment requested for " +
            selectedEnvironment +
            ". No actual Jenkins pipeline or Kubernetes deployment was triggered.",
            "#b45309"
        );

        releaseMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

    // ======================================
    // ENVIRONMENT SELECTION
    // ======================================

    environmentSelect.addEventListener(
        "change",
        updateReleaseSummary
    );

    // ======================================
    // INITIAL LOAD
    // ======================================

    updateReleaseSummary();

    console.log(
        "Insurance Release Automation Dashboard Loaded"
    );

});