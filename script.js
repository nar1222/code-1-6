document.addEventListener("DOMContentLoaded", function () {
  const navItems = document.querySelectorAll(".nav-item.nl-main");

  // Function to close all menus & reset arrows
  const closeAllMenus = () => {
    document.querySelectorAll(".megamenu").forEach((menu) => {
      menu.classList.remove("show");
    });
    document.querySelectorAll(".nav-item.nl-main").forEach((item) => {
      item.classList.remove("active");
    });
  };

  if (window.innerWidth < 1024) closeAllMenus();

  navItems.forEach((item) => {
    const navLink = item.querySelector(".nav-link");
    const megaMenu = item.querySelector(".megamenu");

    if (navLink && megaMenu) {
      navLink.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (window.innerWidth < 1024) closeAllMenus();

        const shouldShow = !megaMenu.classList.contains("show");
        closeAllMenus(); // Close all others first
        if (shouldShow) {
          megaMenu.classList.add("show");
          item.classList.add("active");
        }
      });
    }
  });

  // Reset menus on window resize (optional)
  window.addEventListener("resize", function () {
    if (window.innerWidth < 1024) {
      closeAllMenus();
    }
  });

  // Close megamenus when clicking outside
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-item.nl-main")) {
      closeAllMenus();
    }
  });
});
window.addEventListener("scroll", function () {
  var e = this.scrollY;
  e > 1
    ? document.querySelector(".header").classList.add("sticky-header")
    : document.querySelector(".header").classList.remove("sticky-header");
});

//   for loader
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("loader").style.display = "flex";
});

window.addEventListener("load", function () {
  // Hide the loader
  document.getElementById("loader").style.display = "none";
  // Show the body and header
  document.body.style.visibility = "visible";
  document.body.style.opacity = "1";
  document.getElementById("header").style.display = "block";
});

// Function to show header and hide loader after page load

function toggleMenu() {
  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".navbar-collapse");
  const overlay = document.getElementById("myNav");

  menuToggle.classList.add("active");
  menu.classList.toggle("show");

  if (menuToggle.classList.contains("active")) {
    overlay.style.display = "block";
    document.body.style.overflow = "hidden"; // Disable scrolling on body
    document.documentElement.style.overflow = "hidden"; // Disable scrolling on background
  }
}

// Get all navigation links for desktop
const featuresNav = document.querySelectorAll(".features-nav");

// Get all navigation links for mobile
const mobileFeatures = document.querySelectorAll(".mobile-features");
// Replace your existing handleClick function with this:
const handleClick = function (event) {
  event.preventDefault();
  const hasDropdown =
    this.nextElementSibling &&
    this.nextElementSibling.classList.contains("main-dropdown");
  const arrowSvg = this.querySelector(".arrow-down svg");

  // If it has dropdown functionality
  if (hasDropdown) {
    const dropdownMenu = this.nextElementSibling;
    const isOpen = dropdownMenu.classList.contains("show");

    // Close all other dropdown menus first
    const allDropdownMenus = document.querySelectorAll(".main-dropdown");
    allDropdownMenus.forEach((menu) => {
      if (menu !== dropdownMenu) {
        menu.classList.remove("show");
        // Reset arrows for other menus
        const otherArrow =
          menu.previousElementSibling.querySelector(".arrow-down svg");
        if (otherArrow) {
          otherArrow.style.transform = "rotate(-90deg)";
        }
      }
    });

    // Toggle current dropdown
    dropdownMenu.classList.toggle("show");

    // Rotate arrow
    if (arrowSvg) {
      arrowSvg.style.transform = isOpen ? "rotate(-90deg)" : "rotate(0deg)";
    }
  } else {
    // Regular link behavior
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  event.stopPropagation();
  return false;
};

// Add click event listener to each navigation link for desktop
featuresNav.forEach((link) => {
  link.addEventListener("click", handleClick);
});

// Add click event listener to each navigation link for mobile
mobileFeatures.forEach((link) => {
  link.addEventListener("click", function (event) {
    // Prevent default link behavior
    event.preventDefault();

    // Toggle dropdown visibility
    const dropdownMenu = this.nextElementSibling;
    dropdownMenu.classList.toggle("show");

    // Stop event propagation to prevent navbar-collapse from closing
    event.stopPropagation();
    return false;
  });
});

// Get all mobile feature links
var featureLinks = document.querySelectorAll(
  ".nav-link.link-feature.mobile-features"
);

// Add click event listener to each feature link
featureLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    // Close all dropdowns except the one being clicked
    featureLinks.forEach(function (otherLink) {
      if (otherLink !== link) {
        var targetId = otherLink.getAttribute("href");
        var targetDropdown = document.querySelector(targetId);
        if (targetDropdown.classList.contains("show")) {
          targetDropdown.classList.remove("show");
        }
      }
    });
  });

  // FIXED: Correct arrow reset on submenu switch
  // Replace your mobile features click handler with this:
  mobileFeatures.forEach((link) => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const dropdownMenu = this.nextElementSibling;
      const arrowSvg = this.querySelector(".arrow-down-phone svg");
      const isOpen = dropdownMenu.classList.contains("show");

      // Close all other dropdowns
      mobileFeatures.forEach((otherLink) => {
        const otherDropdown = otherLink.nextElementSibling;
        const otherArrow = otherLink.querySelector(".arrow-down-phone svg");
        if (otherLink !== this && otherDropdown) {
          otherDropdown.classList.remove("show");
          if (otherArrow) {
            otherArrow.style.transform = "rotate(-90deg)";
          }
        }
      });

      // Toggle current dropdown
      dropdownMenu.classList.toggle("show");

      // Rotate arrow
      if (arrowSvg) {
        arrowSvg.style.transform = isOpen ? "rotate(-90deg)" : "rotate(0deg)";
      }

      event.stopPropagation();
    });
  });
});

// On click
document.querySelectorAll(".svg-hide-show-icon").forEach((iconSvg) => {
  iconSvg.addEventListener("click", function () {
    var mainSideNav = this.closest(".navbar-collapse");
    var overlayNav = document.querySelector(".overlay");
    if (mainSideNav) {
      mainSideNav.classList.remove("show");
      overlayNav.style.display = "none";
      document.body.style.overflow = ""; // Enable scrolling on body
      document.documentElement.style.overflow = ""; // Enable scrolling on background
      //   mainSideNav.classList.add('hide');
    }
  });
});

const overlayClose = document.getElementById("myNav");

// Make sure this element exists
if (overlayClose) {
  overlayClose.addEventListener("click", function () {
    // This assumes the sidebar has the class .navbar-collapse and is open with .show
    const mainSideNavClose = document.querySelector(".navbar-collapse.show");

    if (mainSideNavClose) {
      mainSideNavClose.classList.remove("show");
    }

    // Hide overlay
    overlayClose.style.display = "none";

    // Re-enable scrolling
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector("header#header"); // Target the header
  const navItems = document.querySelectorAll(
    "li.nav-item.nl-main.solutions-link.block-static"
  ); // All relevant <li> elements

  // Function to check if any <li> is active
  function checkActiveNav() {
    const isActive = Array.from(navItems).some((li) =>
      li.classList.contains("active")
    );

    if (isActive) {
      header.classList.add("header-active");
      document.body.classList.add("body-active");
    } else {
      header.classList.remove("header-active");
      document.body.classList.remove("body-active");
    }
  }

  // Initial check on page load
  checkActiveNav();
  // Observe changes in each <li> for 'active' class
  navItems.forEach((li) => {
    const observer = new MutationObserver(function (mutations) {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "class") {
          checkActiveNav();
        }
      });
    });

    observer.observe(li, { attributes: true }); // Watch for class changes
  });
});
