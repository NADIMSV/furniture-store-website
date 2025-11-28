document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    const nameInput = form.querySelector("input[type='text']");
    const emailInput = form.querySelector("input[type='email']");
    const messageInput = form.querySelector("textarea");

    form.addEventListener("submit", function (e) {
        let isValid = true;

        if (nameInput.value.trim() === "") {
            alert("Please enter your name.");
            isValid = false;
        }

        else if (!validateEmail(emailInput.value)) {
            alert("Please enter a valid email address.");
            isValid = false;
        }

        else if (messageInput.value.trim() === "") {
            alert("Please enter your message.");
            isValid = false;
        }

        if (!isValid) {
            e.preventDefault();
        } else {
            alert("Done");
        }
    });
});

function validateEmail(email) {
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    return pattern.test(email);
}
