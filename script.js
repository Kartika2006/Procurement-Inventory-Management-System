function login() {

    let email = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    // Get user from Local Storage
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("No account found. Please register first.");
        return;
    }

    if (email === user.email && password === user.password) {

        alert("Login Successful!");

        window.location.href = "pages/dashboard.html";

    } else {

        alert("Invalid Email or Password!");

    }

}