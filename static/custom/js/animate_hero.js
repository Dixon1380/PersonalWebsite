// Script for adding animation to the hero section of the homepage.

// JavaScript code to handle smooth scrolling with fade transition
document.addEventListener("DOMContentLoaded", function () {
    const scrollToAboutLink = document.getElementById("scrollToAbout");
    // Add a click event listener to the anchor link
    scrollToAboutLink.addEventListener("click", function (event) {
        event.preventDefault();
        // Get the target section element
        const aboutSection = document.getElementById("about");
        // Calculate the position of the target section relative to the viewport
        const offsetTop = aboutSection.getBoundingClientRect().top;
        // Use scrollIntoView with options to enable smooth scrolling
        aboutSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
            inline: "nearest",
        });
    });
});