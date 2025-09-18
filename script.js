// Get references to the HTML elements
const colorHexEl = document.getElementById('color-hex');
const paletteContainer = document.getElementById('color-palette');
const body = document.body;

// Define an array of color samples
const colors = ['#e53935', '#d81b60', '#8e24aa', '#3949ab', '#1e88e5', '#00acc1', '#43a047', '#fdd835', '#fb8c00', '#795548'];

// Function to create and display the color swatches
function createColorPalette() {
    // Loop through each color in our array
    colors.forEach(color => {
        // Create a new div element for the swatch
        const swatch = document.createElement('div');
        swatch.classList.add('color-swatch');
        swatch.style.backgroundColor = color;
        
        // Add a click event listener to this specific swatch
        swatch.addEventListener('click', () => {
            // When clicked, change the background color
            body.style.backgroundColor = color;
            
            // And update the hex code text
            colorHexEl.textContent = color;
        });
        
        // Add the newly created swatch to the palette container in the HTML
        paletteContainer.appendChild(swatch);
    });
}

// Run the function to build the palette when the page loads
createColorPalette();