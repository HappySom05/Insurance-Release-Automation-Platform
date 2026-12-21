console.log("Insurance Release Automation Platform Loaded");

// Demo data only.
// These values are not fetched from Jenkins or Kubernetes.

const environments = {
    dev: {
        name: "Development",
        version: "v1.0-dev",
        status: "In Progress"
    },

    qa: {
        name: "QA",
        version: "v1.0-rc",
        status: "In Progress"
    },

    prod: {
        name: "Production",
        version: "v1.0",
        status: "Successful"
    }
};

const environmentSelect =
    document.getElementById("environmentSelect");

const currentEnvironment =
    document.getElementById("currentEnvironment");

const releaseVersion =
    document.getElementById("releaseVersion");

const deploymentStatus =
    document.getElementById("deploymentStatus");

const selectedEnvironment =
    document.getElementById("selectedEnvironment");

const selectedVersion =
    document.getElementById("selectedVersion");

const selectedStatus =
    document.getElementById("selectedStatus");

function updateDashboard() {

    const selected = environmentSelect.value;

    const data = environments[selected];

    if (!data) {
        return;
    }

    currentEnvironment.textContent = data.name;

    releaseVersion.textContent = data.version;

    deploymentStatus.textContent = data.status;

    selectedEnvironment.textContent = data.name;

    selectedVersion.textContent = data.version;

    selectedStatus.textContent = data.status;

    deploymentStatus.className =
        data.status === "Successful"
            ? "success"
            : "warning";
}

environmentSelect.addEventListener(
    "change",
    updateDashboard
);

updateDashboard();