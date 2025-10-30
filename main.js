// Toggle mobile menu
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Add fade-in animation on scroll
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const triggerBottom = window.innerHeight / 5 * 4;

  sections.forEach(section => {
    const boxTop = section.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      section.classList.add("visible");
    } else {
      section.classList.remove("visible");
    }
  });
});