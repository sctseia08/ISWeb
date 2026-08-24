document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const usernameInput = document.getElementById("studentId");
    const passwordInput = document.getElementById("password");
    const messageBox = document.getElementById("message");

    if (form && usernameInput && passwordInput) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            if (username === "" || password === "") {
                if (messageBox) {
                    messageBox.textContent = "Please enter your username and password.";
                }
            } else if (username === "admin" && password === "12345") {
                if (messageBox) {
                    messageBox.textContent = "Login successful!";
                }

                setTimeout(() => {
                    window.location.href = "html/student1.html";
                }, 1000);
            } else {
                if (messageBox) {
                    messageBox.textContent = "Invalid username or password.";
                }
            }
        });
    }
});
