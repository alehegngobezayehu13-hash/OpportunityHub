const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");

const formTitle = document.getElementById("form-title");
const formSubtitle = document.getElementById("form-subtitle");

const authSwitch = document.getElementById("auth-switch");
const authMessage = document.getElementById("auth-message");

function showLogin() {
    signupForm.hidden = true;
    loginForm.hidden = false;

    formTitle.textContent = "Welcome back";
    formSubtitle.textContent = "Sign in to access your opportunities.";

    authSwitch.innerHTML = `
        Don't have an account?
        <button type="button" id="show-signup">Create account</button>
    `;

    authMessage.textContent = "";
}

function showSignup() {
    loginForm.hidden = true;
    signupForm.hidden = false;

    formTitle.textContent = "Create your account";
    formSubtitle.textContent =
        "Join OpportunityHub and discover opportunities.";

    authSwitch.innerHTML = `
        Already have an account?
        <button type="button" id="show-login">Sign in</button>
    `;

    authMessage.textContent = "";
}

authSwitch.addEventListener("click", function (event) {
    if (event.target.id === "show-login") {
        showLogin();
    }

    if (event.target.id === "show-signup") {
        showSignup();
    }
});

signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    authMessage.textContent =
        "Registration is not connected to the backend yet.";
});

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    authMessage.textContent =
        "Login is not connected to the backend yet.";
});