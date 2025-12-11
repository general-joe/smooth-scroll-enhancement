// Smooth Scroll with Header Offset
// Complete the JavaScript to handle fixed header offset

document.addEventListener("DOMContentLoaded", function () {
  // Get the header height
  const header = document.querySelector(".fixed-header");
  const headerHeight = header ? header.offsetHeight : 0;

  // Get all anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  // Add click event to each anchor link
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        // Calculate scroll position with header offset
        const targetPosition = targetElement.offsetTop - headerHeight;

        // Scroll to the target
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
});
