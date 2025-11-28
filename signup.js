document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (name === "") {
        alert("Please enter your name");
        return;
    }


    if (email === "") {
        alert("Please enter your email");
        return;
    }

    if (!validateEmail(email)) {
        alert("Please enter a valid email");
        return;
    }


    if (password === "") {
        alert("Please create a password");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }


    if (confirmPassword === "") {
        alert("Please confirm your password");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    alert("Account created successfully!");

    window.location.href = "index.html";
});

function validateEmail(email) {
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    return pattern.test(email);
}
