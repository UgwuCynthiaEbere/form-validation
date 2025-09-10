
const form = document.getElementById("form");
const firstName = document.getElementById("firstname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const repeatPassword = document.getElementById("repeat-password");
const errorMessage = document.getElementById("error-message");

form.addEventListener("submit", (event) => {
    clearErrors();

    let errors = getSignupErrors(
        firstName.value,
        email.value,
        password.value,
        repeatPassword.value
    );

    if (errors.length > 0) {
        event.preventDefault(); 
        errorMessage.innerText = errors.join(" ");
    }else{
        event.preventDefault(); 
        window.location.href = "https://tv.awafim.com.ng/special-ops-lioness-season-1-complete/";
    }
});


function getSignupErrors(firstNameVal, emailVal, passwordVal, repeatPasswordVal) {
    let errors = [];

    if (firstNameVal === "" || firstNameVal == null) {
        errors.push("First Name is required.");
        firstName.parentElement.classList.add("incorrect");
    }

    if (emailVal === "" || emailVal == null) {
        errors.push("Email is required.");
        email.parentElement.classList.add("incorrect");
    }

    if (passwordVal === "" || passwordVal == null) {
        errors.push("Password is required.");
        password.parentElement.classList.add("incorrect");
    } else {
        if (!/.{6,}/.test(passwordVal)) {
            errors.push("Password must be at least 6 characters long.");
            password.parentElement.classList.add("incorrect");
        }
        if (!/[A-Z]/.test(passwordVal)) {
            errors.push("Password must contain at least one uppercase letter.");
            password.parentElement.classList.add("incorrect");
        }
        if (!/[0-9]/.test(passwordVal)) {
            errors.push("Password must contain at least one number.");
            password.parentElement.classList.add("incorrect");
        }
        if (!/[!@#$%^&*]/.test(passwordVal)) {
            errors.push("Password must contain at least one special character (!@#$%^&*).");
            password.parentElement.classList.add("incorrect");
        }
    }

    if (repeatPasswordVal === "" || repeatPasswordVal == null) {
        errors.push("Repeat Password is required.");
        repeatPassword.parentElement.classList.add("incorrect");
    } else if (passwordVal !== repeatPasswordVal) {
        errors.push("Passwords do not match.");
        repeatPassword.parentElement.classList.add("incorrect");
    }

    return errors;
}

function clearErrors() {
    errorMessage.innerText = "";
    document.querySelectorAll("form div").forEach(div => {
        div.classList.remove("incorrect");
    });
}

