
/* =================================================
   ROYAL LUXE - LOGIN & SIGNUP SYSTEM
   JavaScript ES6 + DOM Events
   BLACK & ROYAL GOLD THEME
================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =============================================
    // 1. GET HTML ELEMENTS
    // =============================================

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

    const togglePassword = document.getElementById("togglePassword");
    const forgotPassword = document.getElementById("forgotPassword");

    const formMessage = document.getElementById("formMessage");
    const loginOptions = document.getElementById("loginOptions");

    const googleBtn = document.getElementById("googleBtn");

    const rememberMe = document.getElementById("rememberMe");


    // =============================================
    // 2. APPLICATION STATE
    // =============================================

    let isSignup = false;
    let isPasswordVisible = false;


    // =============================================
    // 3. CHECK EXISTING LOGIN SESSION
    // =============================================

    if (sessionStorage.getItem("royalLuxeLoggedIn") === "true") {

        window.location.replace("index.html");
        return;

    }


    // =============================================
    // 4. MESSAGE FUNCTION
    // =============================================

    function showMessage(message, type = "success") {

        formMessage.textContent = message;

        formMessage.style.color =
            type === "error" ? "#ff8585" : "#f2d99e";

    }


    // =============================================
    // 5. CLEAR FORM MESSAGE
    // =============================================

    function clearMessage() {

        formMessage.textContent = "";

    }


    // =============================================
    // 6. LOGIN / SIGNUP MODE SWITCH
    // =============================================

    function switchAuthMode() {

        isSignup = !isSignup;

        authForm.reset();

        clearMessage();

        // Reset password visibility
        password.type = "password";

        isPasswordVisible = false;

        togglePassword.innerHTML =
            '<i class="fa-regular fa-eye-slash"></i>';


        if (isSignup) {

            // SIGNUP MODE

            formEyebrow.textContent = "JOIN ROYAL LUXE";

            formTitle.innerHTML = "Create Your<br>Account";

            formDescription.textContent =
                "Create your account and discover the world of timeless luxury.";

            nameGroup.classList.remove("hidden");

            confirmGroup.classList.remove("hidden");

            fullName.required = true;

            confirmPassword.required = true;

            password.autocomplete = "new-password";

            loginOptions.classList.add("hidden");

            submitBtn.querySelector("span").textContent =
                "Create Account";

            switchText.innerHTML = `
                Already have an account?
                <button type="button" id="switchMode">
                    Login
                </button>
            `;

        } else {

            // LOGIN MODE

            formEyebrow.textContent = "WELCOME BACK";

            formTitle.innerHTML = "Login to Your<br>Account";

            formDescription.textContent =
                "Access your account to continue exploring our exclusive collections.";

            nameGroup.classList.add("hidden");

            confirmGroup.classList.add("hidden");

            fullName.required = false;

            confirmPassword.required = false;

            password.autocomplete = "current-password";

            loginOptions.classList.remove("hidden");

            submitBtn.querySelector("span").textContent =
                "Login";

            switchText.innerHTML = `
                Don't have an account?
                <button type="button" id="switchMode">
                    Create Account
                </button>
            `;

        }

    }


    // Event delegation: works even after switch button changes
    switchText.addEventListener("click", (event) => {

        if (event.target.closest("#switchMode")) {

            switchAuthMode();

        }

    });


    // =============================================
    // 7. SHOW / HIDE PASSWORD
    // =============================================

    togglePassword.addEventListener("click", () => {

        isPasswordVisible = !isPasswordVisible;

        if (isPasswordVisible) {

            password.type = "text";

            togglePassword.innerHTML =
                '<i class="fa-regular fa-eye"></i>';

            togglePassword.setAttribute(
                "aria-label",
                "Hide password"
            );

        } else {

            password.type = "password";

            togglePassword.innerHTML =
                '<i class="fa-regular fa-eye-slash"></i>';

            togglePassword.setAttribute(
                "aria-label",
                "Show password"
            );

        }

    });


    // =============================================
    // 8. PASSWORD VALIDATION
    // =============================================

    function validatePassword(userPassword) {

        if (userPassword.length < 6) {

            showMessage(
                "Password must contain at least 6 characters.",
                "error"
            );

            return false;

        }

        return true;

    }


    // =============================================
    // 9. FORM SUBMISSION
    // =============================================

    authForm.addEventListener("submit", (event) => {

        event.preventDefault();

        clearMessage();


        // GET USER INPUT

        const userEmail = email.value.trim();

        const userPassword = password.value;

        const userName = fullName.value.trim();


        // CHECK EMAIL

        if (!userEmail) {

            showMessage(
                "Please enter your email address.",
                "error"
            );

            email.focus();

            return;

        }


        // CHECK PASSWORD

        if (!userPassword) {

            showMessage(
                "Please enter your password.",
                "error"
            );

            password.focus();

            return;

        }


        if (!validatePassword(userPassword)) {

            password.focus();

            return;

        }


        // =========================================
        // SIGNUP VALIDATION
        // =========================================

        if (isSignup) {

            if (!userName) {

                showMessage(
                    "Please enter your full name.",
                    "error"
                );

                fullName.focus();

                return;

            }


            if (userPassword !== confirmPassword.value) {

                showMessage(
                    "Passwords do not match.",
                    "error"
                );

                confirmPassword.focus();

                return;

            }


            // Save demo user name for this session

            sessionStorage.setItem(
                "royalLuxeUserName",
                userName
            );

        }


        // =========================================
        // DEMO LOGIN SESSION
        // =========================================

        sessionStorage.setItem(
            "royalLuxeLoggedIn",
            "true"
        );

        sessionStorage.setItem(
            "royalLuxeUserEmail",
            userEmail
        );


        // Remember checkbox is currently a UI preference.
        // No password is stored in browser storage.


        if (rememberMe && rememberMe.checked) {

            sessionStorage.setItem(
                "royalLuxeRememberPreference",
                "true"
            );

        }


        // SUCCESS MESSAGE

        if (isSignup) {

            showMessage(
                "Account form completed! Welcome to ROYAL LUXE."
            );

        } else {

            showMessage(
                "Welcome back! Redirecting to ROYAL LUXE..."
            );

        }


        // PREVENT DOUBLE SUBMISSION

        submitBtn.disabled = true;

        submitBtn.style.opacity = "0.7";

        submitBtn.querySelector("span").textContent =
            "Please Wait...";


        // REDIRECT TO HOMEPAGE

        setTimeout(() => {

            window.location.replace("index.html");

        }, 1000);

    });


    // =============================================
    // 10. FORGOT PASSWORD
    // =============================================

    forgotPassword.addEventListener("click", () => {

        clearMessage();

        const userEmail = email.value.trim();

        if (!userEmail) {

            showMessage(
                "Please enter your email address first.",
                "error"
            );

            email.focus();

            return;

        }


        showMessage(
            "Password reset is not connected yet. Firebase Authentication is required.",
            "error"
        );

    });


    // =============================================
    // 11. GOOGLE SIGN-IN BUTTON
    // =============================================

    googleBtn.addEventListener("click", () => {

        clearMessage();

        showMessage(
            "Google sign-in will work after Firebase Google Authentication is connected.",
            "error"
        );

    });


    // =============================================
    // 12. CLEAR MESSAGE WHEN USER TYPES
    // =============================================

    [fullName, email, password, confirmPassword].forEach((input) => {

        input.addEventListener("input", () => {

            clearMessage();

        });

    });


    // =============================================
    // 13. INITIAL PAGE STATE
    // =============================================

    formEyebrow.textContent = "WELCOME BACK";

    formTitle.innerHTML = "Login to Your<br>Account";

    submitBtn.querySelector("span").textContent = "Login";


    console.log("ROYAL LUXE Authentication UI Loaded Successfully.");

});
