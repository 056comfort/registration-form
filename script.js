document.getElementById("registerForm").addEventListener("submit", function (event) {
    event.preventDefault(); // stop form submission

    let fullName = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let age = document.getElementById("age").value;
    let message = document.getElementById("message");

    // Validation rules
    if (fullName.length < 2) {
        alert("Full Name must contain at least 2 words.");
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    let passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!passwordPattern.test(password)) {
        alert("Password must be at least 8 characters, include an uppercase letter, a number, and a special character.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    if (age < 18) {
        alert("Age must be 18 or older.");
        return;
    }

    // If everything is valid
    message.style.color = "green";
    message.innerText = "Registration Successful!";
});
