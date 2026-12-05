
/* ==========================================
   ROYAL LUXE - LOGIN & SIGNUP
   JAVASCRIPT ES6 + EVENTS
   BLACK + ROYAL GOLD
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // 1. DOM ELEMENTS
    // ========================================

    const authForm = document.getElementById("authForm");

    const formTitle = document.getElementById("formTitle");
    const formEyebrow = document.getElementById("formEyebrow");
    const formDescription = document.getElementById("formDescription");

    const nameGroup = document.getElementById("nameGroup");
    const confirmGroup = document.getElementById("confirmGroup");

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const submitBtn = document.getElementById("submitBtn");
    const switchText = document.getElementById("switchText");
    const switchMode = document.getElementById("switchMode");

    const togglePassword = document.getElementById("togglePassword");
    const forgotPassword = document.getElementById("forgotPassword");

    const formMessage = document.getElementById("formMessage");
    const loginOptions = document.getElementById("loginOptions");
    const rememberMe = document.getElementById("rememberMe");


    // ========================================
    // 2. CHECK REQUIRED ELEMENTS
    // ========================================

    if (
        !authForm ||
        !formMessage ||
        !email ||
        !password ||
        !submitBtn ||
        !switchMode ||
        !switchText ||
        !nameGroup ||
        !confirmGroup ||
        !fullName ||
        !confirmPassword ||
        !togglePassword ||
        !forgotPassword ||
        !loginOptions ||
        !rememberMe
    ) {
        console.error(
            "ROYAL LUXE: Required HTML elements are missing."
        );
        return;
    }


    // ========================================
    // 3. APPLICATION STATE
    // ========================================

    let isSignup = false;
    let isPasswordVisible = false;


    // ========================================
    // 4. CHECK EXISTING SESSION
    // ========================================

    if (sessionStorage.getItem("royalLuxeLoggedIn") === "true") {
        window.location.replace("index.html");
        return;
    }


    // ========================================
    // 5. SHOW ERROR / SUCCESS MESSAGE
    // ========================================

    const showMessage = (message, type = "error") => {

        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;

        formMessage.style.display = "block";

        // Keep the message visible at the top of the form
        formMessage.style.visibility = "visible";
        formMessage.style.opacity = "1";

    };


    // ========================================
    // 6. CLEAR MESSAGE
    // ========================================

    const clearMessage = () => {

        formMessage.textContent = "";
        formMessage.className = "form-message";

        formMessage.style.display = "none";

    };


    // ========================================
    // 7. VALIDATION FUNCTIONS
    // ========================================

    const validateEmail = (value) => {

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(value.trim());

    };


    const validatePassword = (value) => {

        const passwordPattern =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        return passwordPattern.test(value);

    };


    const validateName = (value) => {

        const namePattern = /^[a-zA-Z\s]{3,50}$/;

        return namePattern.test(value.trim());

    };


    // ========================================
    // 8. GET REGISTERED USERS
    // ========================================

    const getUsers = () => {

        try {

            const users = JSON.parse(
                localStorage.getItem("royalLuxeUsers") || "[]"
            );

            return Array.isArray(users) ? users : [];

        } catch (error) {

            console.error(
                "Could not read registered users:",
                error
            );

            return [];

        }

    };


    // ========================================
    // 9. UPDATE LOGIN / SIGNUP MODE
    // ========================================

    const updateFormMode = () => {

        isSignup = !isSignup;

        authForm.reset();
        clearMessage();

        // Show / hide signup fields
        nameGroup.classList.toggle("hidden", !isSignup);

        confirmGroup.classList.toggle("hidden", !isSignup);

        loginOptions.classList.toggle("hidden", isSignup);

        // Required fields
        fullName.required = isSignup;

        confirmPassword.required = isSignup;

        // Password autocomplete
        password.autocomplete = isSignup
            ? "new-password"
            : "current-password";

        // Heading
        formTitle.innerHTML = isSignup
            ? "Create Your<br>Account"
            : "Login to Your<br>Account";

        // Eyebrow
        formEyebrow.textContent = isSignup
            ? "JOIN ROYAL LUXE"
            : "WELCOME BACK";

        // Description
        formDescription.textContent = isSignup
            ? "Create your account and discover timeless luxury."
            : "Access your account to continue exploring our exclusive collections.";

        // Submit button
        submitBtn.querySelector("span").textContent = isSignup
            ? "Create Account"
            : "Login";

        // Switch text
        switchText.firstChild.textContent = isSignup
            ? "Already have an account? "
            : "Don't have an account? ";

        switchMode.textContent = isSignup
            ? "Login"
            : "Create Account";

        // Reset password visibility
        password.type = "password";

        isPasswordVisible = false;

        togglePassword.innerHTML =
            '<i class="fa-regular fa-eye-slash"></i>';

        togglePassword.setAttribute(
            "aria-label",
            "Show password"
        );

    };


    // ========================================
    // 10. SWITCH LOGIN / SIGNUP
    // ========================================

    switchMode.addEventListener("click", updateFormMode);


    // ========================================
    // 11. SHOW / HIDE PASSWORD
    // ========================================

    togglePassword.addEventListener("click", () => {

        isPasswordVisible = !isPasswordVisible;

        password.type = isPasswordVisible
            ? "text"
            : "password";

        togglePassword.innerHTML = isPasswordVisible
            ? '<i class="fa-regular fa-eye"></i>'
            : '<i class="fa-regular fa-eye-slash"></i>';

        togglePassword.setAttribute(
            "aria-label",
            isPasswordVisible
                ? "Hide password"
                : "Show password"
        );

    });


    // ========================================
    // 12. SIGNUP FUNCTION
    // ========================================

    const registerUser = () => {

        const nameValue = fullName.value.trim();

        const emailValue = email.value.trim().toLowerCase();

        const passwordValue = password.value;

        const confirmValue = confirmPassword.value;


        // Full name validation
        if (!nameValue) {

            showMessage("Please enter your full name.");

            fullName.focus();

            return;

        }


        if (!validateName(nameValue)) {

            showMessage("Name must contain 3-50 letters.");

            fullName.focus();

            return;

        }


        // Email validation
        if (!emailValue) {

            showMessage("Please enter your email address.");

            email.focus();

            return;

        }


        if (!validateEmail(emailValue)) {

            showMessage("Please enter a valid email address.");

            email.focus();

            return;

        }


        // Password validation
        if (!passwordValue) {

            showMessage("Please enter a password.");

            password.focus();

            return;

        }


        if (!validatePassword(passwordValue)) {

            showMessage(
                "Password needs 8 characters, uppercase, lowercase and a number."
            );

            password.focus();

            return;

        }


        // Confirm password validation
        if (!confirmValue) {

            showMessage("Please confirm your password.");

            confirmPassword.focus();

            return;

        }


        if (passwordValue !== confirmValue) {

            showMessage("Passwords do not match.");

            confirmPassword.focus();

            return;

        }


        // Check existing users
        const users = getUsers();

        const existingUser = users.find(
            user =>
                user.email.toLowerCase() === emailValue
        );


        if (existingUser) {

            showMessage("This email is already registered.");

            email.focus();

            return;

        }


        // Create new user
        users.push({

            name: nameValue,

            email: emailValue,

            password: passwordValue

        });


        // Save user in localStorage
        try {

            localStorage.setItem(
                "royalLuxeUsers",
                JSON.stringify(users)
            );

        } catch (error) {

            showMessage(
                "Unable to save account. Please try again."
            );

            console.error(error);

            return;

        }


        // Success message
        showMessage(
            "Account created successfully! Please login.",
            "success"
        );


        submitBtn.disabled = true;


        // Switch to login mode
        setTimeout(() => {

            submitBtn.disabled = false;

            updateFormMode();

            email.value = emailValue;

            showMessage(
                "Your account is ready. Please login.",
                "success"
            );

        }, 1200);

    };


    // ========================================
    // 13. LOGIN FUNCTION
    // ========================================

    const loginUser = () => {

        const emailValue = email.value.trim().toLowerCase();

        const passwordValue = password.value;


        // Email validation
        if (!emailValue) {

            showMessage("Please enter your email address.");

            email.focus();

            return;

        }


        if (!validateEmail(emailValue)) {

            showMessage("Please enter a valid email address.");

            email.focus();

            return;

        }


        // Password validation
        if (!passwordValue) {

            showMessage("Please enter your password.");

            password.focus();

            return;

        }


        if (passwordValue.length < 8) {

            showMessage(
                "Password must contain at least 8 characters."
            );

            password.focus();

            return;

        }


        // Find registered user
        const users = getUsers();

        const matchedUser = users.find(
            user =>
                user.email.toLowerCase() === emailValue &&
                user.password === passwordValue
        );


        if (!matchedUser) {

            showMessage("Invalid email or password.");

            return;

        }


        // Create login session
        sessionStorage.setItem(
            "royalLuxeLoggedIn",
            "true"
        );

        sessionStorage.setItem(
            "royalLuxeUserEmail",
            matchedUser.email
        );

        sessionStorage.setItem(
            "royalLuxeUserName",
            matchedUser.name
        );

        sessionStorage.setItem(
            "royalLuxeRemember",
            rememberMe.checked ? "true" : "false"
        );


        // Login success
        showMessage(
            `Welcome back, ${matchedUser.name}!`,
            "success"
        );


        submitBtn.disabled = true;


        setTimeout(() => {

            window.location.href = "index.html";

        }, 1000);

    };


    // ========================================
    // 14. FORM SUBMISSION
    // ========================================

    authForm.addEventListener("submit", (event) => {

        event.preventDefault();

        clearMessage();

        if (isSignup) {

            registerUser();

        } else {

            loginUser();

        }

    });


    // ========================================
    // 15. FORGOT PASSWORD
    // ========================================

    forgotPassword.addEventListener("click", () => {

        const emailValue = email.value.trim().toLowerCase();


        if (!emailValue) {

            showMessage("Please enter your email first.");

            email.focus();

            return;

        }


        if (!validateEmail(emailValue)) {

            showMessage("Please enter a valid email address.");

            email.focus();

            return;

        }


        const users = getUsers();

        const existingUser = users.find(
            user =>
                user.email.toLowerCase() === emailValue
        );


        if (!existingUser) {

            showMessage("No account found with this email.");

            return;

        }


        showMessage(
            "Password recovery is not available in this demo.",
            "error"
        );

    });


    // ========================================
    // 16. CLEAR MESSAGE WHEN TYPING
    // ========================================

    [
        fullName,
        email,
        password,
        confirmPassword
    ].forEach(input => {

        input.addEventListener("input", clearMessage);

    });


    // ========================================
    // 17. INITIALIZE LOGIN PAGE
    // ========================================

    clearMessage();

    console.log(
        "ROYAL LUXE login system loaded successfully."
    );

});
