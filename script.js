const navLinks = document.querySelectorAll(".nav-menu .nav-link"); // Selects all main navigation links
const menuOpenButton = document.querySelector("#menu-open-button"); // Selects the hamburger icon for mobile
const menuCloseButton = document.querySelector("#menu-close-button"); // Selects the close icon for mobile menu

menuOpenButton.addEventListener("click", () => {
	// Attaches a click event listener to the open button
	// Toggle mobile menu visibility by adding/removing the class
	document.body.classList.toggle("show-mobile-menu");
});

// Close menu when the close button is clicked (by triggering the open button's click event)
menuCloseButton.addEventListener("click", () => menuOpenButton.click());


// Close menu when any navigation link is clicked (UX improvement)
navLinks.forEach(link => {
	link.addEventListener("click", () => menuOpenButton.click());
});

// Initialize Swiper for the Testimonials slider
const swiper = new Swiper('.slider-wrapper', { // '.slider-wrapper' is the main Swiper container class
	loop: true, // enables continuous loop mode
	grabCursor: true, // changes cursor to indicate draggable area
	spaceBetween: 25, // space between slides in pixels

	// If we need pagination (dots at the bottom)
	pagination: {
		el: '.swiper-pagination', // specifies the pagination element
		clickable: true, // makes pagination dots interactive
		dynamicBullets: true, // makes dots scale dynamically
	},

	// Navigation arrows (Prev/Next buttons)
	navigation: {
		nextEl: '.swiper-button-next', // specifies the next button element
		prevEl: '.swiper-button-prev', // specifies the previous button element
	},

	// Responsive breakpoints (changes slidesPerView based on screen width)
	breakpoints: {
		0: {
			slidesPerView: 1 // FIX: Correct property for displaying 1 slide on small screens (0px and up)
		},
		768: {
			slidesPerView: 2 // displays 2 slides from 768px screen width
		},
		1024: {
			slidesPerView: 3 // displays 3 slides from 1024px screen width
		}
	}
});