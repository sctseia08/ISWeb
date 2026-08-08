fetch("components/footer.html")
    .then(response => response.text())
    .then(data => {
        const footerContainer = document.getElementById("footer");
        footerContainer.innerHTML = data;
    });