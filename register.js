function registerUser() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // Validation
    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Please fill all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // User Object
    const user = {
        name: name,
        email: email,
        password: password
    };

    // Save to Local Storage
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");

    // Redirect to Login
    window.location.href = "index.html";
}