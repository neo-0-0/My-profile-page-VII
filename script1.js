// a. Select each element and log it to the console
const heading = document.getElementById('main-heading');
const paragraphs = document.querySelectorAll('.text-para');
const button = document.getElementById('add-para-btn');

console.log("Selected Heading Node:", heading);
console.log("Selected Paragraphs NodeList:", paragraphs);
console.log("Selected Button Node:", button);

// b. Change the heading text when the page loads (DOMContentLoaded execution)
window.addEventListener('DOMContentLoaded', () => {
    heading.textContent = "Heading Updated on Page Load!";
});

// c. Add a new paragraph to the page when the button is clicked
button.addEventListener('click', () => {
    // Dynamically build a new paragraph node
    const newParagraph = document.createElement('p');
    newParagraph.textContent = "I was added dynamically by clicking the button!";
    
    // Append it directly to the document body
    document.body.appendChild(newParagraph);
});
