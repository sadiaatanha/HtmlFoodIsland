document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".nav-link");
  const navMenu = document.querySelector("#mainNav");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navMenu.classList.contains("show")) {
        const navbar = bootstrap.Collapse.getOrCreateInstance(navMenu);
        navbar.hide();
      }
    });
  });
});