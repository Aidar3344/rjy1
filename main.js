
let menuBtn = document.getElementById("menuBtn");
let menu = document.getElementById("menu");

menuBtn.addEventListener("click", function() {
    menu.classList.toggle("active");
});

let links = menu.querySelectorAll("a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        menu.classList.remove("active");
    });
});
