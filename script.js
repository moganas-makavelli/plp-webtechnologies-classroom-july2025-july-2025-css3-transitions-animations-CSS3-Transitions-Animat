// Global variable, accessible throughout the script
const boxElement = document.getElementById('animated-box');
const showBoxButton = document.getElementById('show-box-btn');
const statusMessage = document.getElementById('status-message');
const calculateButton = document.getElementById('calculate-area');
const areaResult = document.getElementById('area-result');

/* * 📚✨ Part 2: JavaScript Functions
 * These functions demonstrate scope, parameters, and return values.
 */

/**
 * Calculates the area of a rectangle.
 * Demonstrates parameters and a return value.
 * @param {number} width - The width of the rectangle.
 * @param {number} height - The height of the rectangle.
 * @returns {number} The calculated area.
 */
function calculateArea(width, height) {
    // Local variable, only accessible inside this function
    const area = width * height;
    return area;
}

/**
 * A reusable function to add a CSS class to an element.
 * @param {HTMLElement} element - The DOM element to modify.
 * @param {string} className - The name of the class to add.
 */
function addClass(element, className) {
    if (element) {
        element.classList.add(className);
    }
}

/**
 * A reusable function to remove a CSS class from an element after a delay.
 * @param {HTMLElement} element - The DOM element to modify.
 * @param {string} className - The name of the class to remove.
 * @param {number} delay - The delay in milliseconds before removing the class.
 */
function removeClassWithDelay(element, className, delay) {
    setTimeout(() => {
        if (element) {
            element.classList.remove(className);
        }
    }, delay);
}

// Event listener for the "Calculate Area" button
calculateButton.addEventListener('click', () => {
    // Define local variables for the calculation
    const myWidth = 10;
    const myHeight = 5;

    // Call the function and store the returned value
    const rectangleArea = calculateArea(myWidth, myHeight);

    // Display the result
    areaResult.textContent = `The area is: ${rectangleArea} sq. units`;
});

/* * 🎨🎬 Part 3: Combining CSS Animations with JavaScript
 * Event listeners trigger JavaScript functions, which in turn add CSS classes to trigger animations.
 */

showBoxButton.addEventListener('click', () => {
    // Use our reusable function to add the class that triggers the animation
    addClass(boxElement, 'is-visible');

    // Display a message
    statusMessage.textContent = 'Box is sliding in!';

    // Use our reusable function to fade out the message after a delay
    addClass(statusMessage, 'fade-out');
    removeClassWithDelay(statusMessage, 'fade-out', 500);
});
