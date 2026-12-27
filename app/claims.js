// ==========================================
// SecureLife Insurance
// Claims Management - Frontend Demo
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // Sample claim data only

    const claims = [
        {
            id: "CLM001",
            policy: "LIC123456",
            type: "Health Claim",
            status: "In Progress",
            submitted: "Nov 10, 2026",
            amount: 25000,
            description: "Sample health insurance claim."
        },
        {
            id: "CLM002",
            policy: "FAM789012",
            type: "Life Claim",
            status: "Approved",
            submitted: "Oct 28, 2026",
            amount: 50000,
            description: "Sample life insurance claim."
        },
        {
            id: "CLM003",
            policy: "LIC123456",
            type: "Accident Claim",
            status: "Rejected",
            submitted: "Oct 15, 2026",
            amount: 15000,
            description: "Sample accident insurance claim."
        }
    ];

    // HTML elements

    const tableBody = document.getElementById("claimsTableBody");
    const searchInput = document.getElementById("searchClaims");
    const statusFilter = document.getElementById("statusFilter");
    const emptyMessage = document.getElementById("emptyMessage");

    const totalClaims = document.getElementById("totalClaims");
    const approvedClaims = document.getElementById("approvedClaims");
    const pendingClaims = document.getElementById("pendingClaims");
    const rejectedClaims = document.getElementById("rejectedClaims");

    const detailsPanel = document.getElementById("claimDetails");
    const detailsContent = document.getElementById("claimDetailsContent");

    const claimFormSection = document.getElementById("claimFormSection");
    const newClaimForm = document.getElementById("newClaimForm");

    const message = document.getElementById("claimsMessage");
    const incidentDate = document.getElementById("incidentDate");

    // Set maximum incident date to today

    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    incidentDate.max = localDate;

    // Display messages

    function showMessage(text, color = "#1557ae") {
        message.textContent = text;
        message.style.color = color;
    }

    // Update summary cards

    function updateSummary() {
        totalClaims.textContent = claims.length;

        approvedClaims.textContent = claims.filter(
            claim => claim.status === "Approved"
        ).length;

        pendingClaims.textContent = claims.filter(
            claim => claim.status === "In Progress"
        ).length;

        rejectedClaims.textContent = claims.filter(
            claim => claim.status === "Rejected"
        ).length;
    }

    // Create status badge

    function createStatusBadge(status) {
        const badge = document.createElement("span");
        badge.classList.add("status-badge");

        if (status === "Approved") {
            badge.classList.add("status-approved");
        } else if (status === "Rejected") {
            badge.classList.add("status-rejected");
        } else {
            badge.classList.add("status-progress");
        }

        badge.textContent = status;
        return badge;
    }

    // Render claims table

    function renderClaims() {
        tableBody.replaceChildren();

        const query = searchInput.value.toLowerCase().trim();
        const selectedStatus = statusFilter.value;

        const filteredClaims = claims.filter(function (claim) {
            const searchableText = [
                claim.id,
                claim.policy,
                claim.type,
                claim.status
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(query);

            const matchesStatus =
                selectedStatus === "all" ||
                claim.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });

        filteredClaims.forEach(function (claim) {
            const row = document.createElement("tr");

            function addCell(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
                return cell;
            }

            addCell(claim.id);
            addCell(claim.policy);
            addCell(claim.type);

            const statusCell = document.createElement("td");
            statusCell.appendChild(createStatusBadge(claim.status));
            row.appendChild(statusCell);

            addCell(claim.submitted);

            const actionCell = document.createElement("td");
            const viewButton = document.createElement("button");

            viewButton.type = "button";
            viewButton.className = "view-btn";
            viewButton.textContent = "View";
            viewButton.dataset.claimId = claim.id;

            actionCell.appendChild(viewButton);
            row.appendChild(actionCell);

            tableBody.appendChild(row);
        });

        emptyMessage.hidden = filteredClaims.length !== 0;
        updateSummary();
    }

    // Show claim details

    function showClaimDetails(claimId) {
        const claim = claims.find(item => item.id === claimId);

        if (!claim) {
            showMessage("Claim not found.", "#b45309");
            return;
        }

        detailsContent.replaceChildren();

        const grid = document.createElement("div");
        grid.className = "details-grid";

        const details = {
            "Claim ID": claim.id,
            "Policy Number": claim.policy,
            "Claim Type": claim.type,
            "Status": claim.status,
            "Submitted On": claim.submitted,
            "Claim Amount": "₹" + claim.amount.toLocaleString("en-IN"),
            "Description": claim.description
        };

        Object.entries(details).forEach(function ([label, value]) {
            const item = document.createElement("div");
            item.className = "detail-item";

            const heading = document.createElement("strong");
            heading.textContent = label;

            const content = document.createElement("span");
            content.textContent = value;

            item.append(heading, content);
            grid.appendChild(item);
        });

        detailsContent.appendChild(grid);
        detailsPanel.hidden = false;

        detailsPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // Search and filter

    searchInput.addEventListener("input", renderClaims);
    statusFilter.addEventListener("change", renderClaims);

    // View claim using event delegation

    tableBody.addEventListener("click", function (event) {
        const button = event.target.closest(".view-btn");

        if (button) {
            showClaimDetails(button.dataset.claimId);
        }
    });

    // Close details

    document.getElementById("closeDetails")
        .addEventListener("click", function () {
            detailsPanel.hidden = true;
        });

    // Open new claim form

    document.getElementById("openClaimForm")
        .addEventListener("click", function () {
            claimFormSection.hidden = false;

            claimFormSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });

    // Close new claim form

    document.getElementById("closeClaimForm")
        .addEventListener("click", function () {
            claimFormSection.hidden = true;
            newClaimForm.reset();
        });

    // Submit demo claim

    newClaimForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const policy = document.getElementById("policyNumber").value;
        const type = document.getElementById("claimType").value;
        const date = incidentDate.value;
        const amount = Number(
            document.getElementById("claimAmount").value
        );
        const description = document.getElementById(
            "claimDescription"
        ).value.trim();

        if (!policy || !type || !date || !description) {
            showMessage("Please complete all fields.", "#b45309");
            return;
        }

        if (date > localDate) {
            showMessage(
                "Incident date cannot be in the future.",
                "#b45309"
            );
            return;
        }

        if (!Number.isFinite(amount) ||
            amount <= 0 ||
            amount > 10000000) {
            showMessage("Enter a valid claim amount.", "#b45309");
            return;
        }

        if (description.length < 10) {
            showMessage(
                "Description must contain at least 10 characters.",
                "#b45309"
            );
            return;
        }

        const nextId = "CLM" + String(
            Math.max(
                0,
                ...claims.map(claim => Number(claim.id.slice(3)) || 0)
            ) + 1
        ).padStart(3, "0");

        const newClaim = {
            id: nextId,
            policy: policy,
            type: type,
            status: "In Progress",
            submitted: new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric"
            }),
            amount: amount,
            description: description
        };

        claims.unshift(newClaim);

        // Reset filters to display the new claim

        searchInput.value = "";
        statusFilter.value = "all";

        renderClaims();

        newClaimForm.reset();
        claimFormSection.hidden = true;

        showMessage(
            "Demo claim " + nextId +
            " added successfully. No real claim was submitted.",
            "#087443"
        );

        message.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    // Notification demo

    const notification = document.querySelector(".notification");

    if (notification) {
        notification.setAttribute("role", "button");
        notification.setAttribute("tabindex", "0");
        notification.style.cursor = "pointer";

        function notify() {
            showMessage(
                "Demo notification: Welcome to Claims Management."
            );
        }

        notification.addEventListener("click", notify);

        notification.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                notify();
            }
        });
    }

    // Initial page load

    renderClaims();

    console.log("SecureLife Claims Management Loaded");
});