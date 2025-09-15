function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("show");
}
// Change navbar color on scroll
window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {  // when scrolled 50px down
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});