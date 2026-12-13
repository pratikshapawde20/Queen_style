const menuButton = document.querySelector(".menu-toggle");

const mobileMenu = document.querySelector(".mobile-menu");


menuButton.addEventListener("click", () => {

    const isOpen =
        mobileMenu.classList.contains("is-open");

    mobileMenu.classList.toggle("is-open");

    menuButton.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );

});


mobileMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("is-open");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


document.getElementById("year").textContent =
    new Date().getFullYear();



    