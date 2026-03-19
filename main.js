const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY >= 50) {
        header.classList.add("active");
    } else {
        header.classList.remove("active");
    }

})
 
let nav_links = document.getElementById("links");

function open_colose_menu() {
    nav_links.classList.toggle("active")
}








