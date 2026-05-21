document.addEventListener("DOMContentLoaded", function () {
  new Splide(".splide", {
    type: "loop", // 'loop' allows infinite scrolling, 'slide' stops at ends
    perPage: 1, // How many slides to show at once
    arrows: true, // Ensures the arrow buttons are generated (default)
    pagination: true, // Ensures the indicator dots are generated (default)
    gap: "1rem", // Space between slides
    autoplay: true, // Turn on auto-sliding
    interval: 3000, // Time each slide stays active (3000ms = 3 seconds)
    rewind: true, // If type isn't 'loop', this rewinds to the start at the end
    pauseOnHover: true, // Pauses the timer when the user hovers over the slider
    pauseOnFocus: true, // Pauses the timer when a user clicks/tabs into elements
  }).mount();
});
