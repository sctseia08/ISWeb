fetch("components/header.html")
    .then(response => response.text())
    .then(data => {
        const headerContainer = document.getElementById("header");    
        headerContainer.innerHTML = data;
    });

fetch("components/header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;

        // Highlight the active page
        const currentPage = window.location.pathname.split("/").pop();

        const navLinks = document.querySelectorAll("nav a");

        navLinks.forEach(link => {
            const linkPage = link.getAttribute("href");

            if (linkPage === currentPage) {
                link.classList.add("active");
            }
        });
    });