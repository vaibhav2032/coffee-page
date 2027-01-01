console.log("My script is working");
const themeButton = document.querySelector("#theme-button");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Light mode";
    } else {
        themeButton.textContent = "Dark mode";
    }
});
const menuButton = document.querySelector("#menu-button");
const menuLinks = document.querySelector("#menu-links");

menuButton.addEventListener("click", function () {
    menuLinks.classList.toggle("open");
});
menuLinks.addEventListener("click", function () {
    menuLinks.classList.remove("open");
});