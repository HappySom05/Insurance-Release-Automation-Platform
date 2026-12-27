// =======================================
// SecureLife Insurance
// Login & Registration Frontend
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements

    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    const showRegister = document.getElementById("showRegister");
    const showLogin = document.getElementById("showLogin");

    const login = document.getElementById("login");
    const register = document.getElementById("register");

    const authMessage = document.getElementById("authMessage");

    // =======================================
    // Display Messages
    // =======================================

    function displayMessage(message, color = "green") {
        authMessage.textContent = message;
        authMessage.style.color = color;
    }

    // =======================================
    // Show Registration Form
    // =======================================

    showRegister.addEventListener("click", function () {

        loginForm.classList.add("hidden");
        registerForm.classList.remove("hidden");

        displayMessage("");

    });

    // =======================================
    // Show Login Form
    // =======================================

    showLogin.addEventListener("click", function () {

        registerForm.classList.add("hidden");
        loginForm.classList.remove("hidden");

        displayMessage("");

    });

    // =======================================
    // Show / Hide Password
    // =======================================

    const passwordButtons =
        document.querySelectorAll(".show-password");

    passwordButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.dataset.target;

            const passwordInput =
                document.getElementById(targetId);

            if (passwordInput.type === "password") {

                passwordInput.type = "text";
                button.textContent = "Hide Password";

            } else {

                passwordInput.type = "password";
                button.textContent = "Show Password";

            }

        });

    });

    // =======================================
    // Login Form
    // =======================================

    login.addEventListener("submit", function (event) {

        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value;

        if (!email || !password) {

            displayMessage(
                "Please enter your email and password.",
                "red"
            );

            return;
        }

        // Demo only, no authentication performed

        displayMessage(
            "Demo mode: Opening Customer Dashboard...",
            "green"
    );

        setTimeout(function () {
            window.location.href = "customer.html";
        },      800);

    });

    // =======================================
    // Registration Form
    // =======================================

    register.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("fullName").value.trim();

        const email =
            document.getElementById("registerEmail").value.trim();

        const password =
            document.getElementById("registerPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (!name || !email || !password || !confirmPassword) {

            displayMessage(
                "Please fill all required fields.",
                "red"
            );

            return;
        }

        if (password.length < 8) {

            displayMessage(
                "Password must contain at least 8 characters.",
                "red"
            );

            return;
        }

        if (password !== confirmPassword) {

            displayMessage(
                "Passwords do not match.",
                "red"
            );

            return;
        }

        // Demo only, no account is created

        displayMessage(
            "Demo mode: Registration form validated. No account has been created.",
            "green"
        );

        register.reset();

    });

    // =======================================
    // Forgot Password
    // =======================================

    const forgotPassword =
        document.getElementById("forgotPassword");

    forgotPassword.addEventListener("click", function () {

        displayMessage(
            "Password reset will be available after backend integration.",
            "#b45309"
        );

    });

});
displayMessage(
    "Demo mode: Opening Customer Dashboard...",
    "green"
);

setTimeout(function () {
    window.location.href = "customer.html";
}, 800);