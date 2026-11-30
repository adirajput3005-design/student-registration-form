// Check whether JavaScript is connected
alert("JavaScript Connected Successfully!");

// Select form
const form = document.getElementById("registrationForm");

// Check whether form exists
if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const mobile = document.getElementById("mobile").value.trim();
        const course = document.getElementById("course").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const gender = document.querySelector(
            'input[name="gender"]:checked'
        );

        // Check empty fields
        if (!name || !email || !mobile || !course ||
            !password || !confirmPassword) {
            alert("Please fill all fields!");
            return;
        }

        // Check mobile number
        if (!/^[0-9]{10}$/.test(mobile)) {
            alert("Enter a valid 10-digit mobile number!");
            return;
        }

        // Check gender
        if (!gender) {
            alert("Please select your gender!");
            return;
        }

        // Check password length
        if (password.length < 6) {
            alert("Password must be at least 6 characters!");
            return;
        }

        // Check password matching
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Success popup
        alert("Registration Successful! Data Saved Successfully!");

        // Clear form
        form.reset();

    });

} else {
    alert("Error: Registration form not found!");
}