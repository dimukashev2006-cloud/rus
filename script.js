window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    preloader.style.transition = "0.5s";
    preloader.style.opacity = "0";

    setTimeout(() => {
        preloader.style.display = "none";
    }, 500);

});