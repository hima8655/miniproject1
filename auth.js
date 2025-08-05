function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "user" && password === "1234") {
        localStorage.setItem("loggedIn", true);
        window.location.href = "index.html";
    } else {
        document.getElementById("error").innerText = "Invalid username or password";
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

if (!localStorage.getItem("loggedIn") && !window.location.href.includes("login.html")) {
    window.location.href = "login.html";
}

