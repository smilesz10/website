// 1. Navigation Logic
function showPage(pageId) {
    // Hide all sections
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');

    // Show the clicked section
    document.getElementById(pageId).style.display = 'block';
}

// 2. Simple Cart Logic
let cartCount = 0;
function addToCart(item) {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
    alert(item + " added to your basket!");
}

// 3. Form Handling (The most common JS task)
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents page from refreshing
    
    const name = document.getElementById('userName').value;
    const feedback = document.getElementById('formFeedback');
    
    feedback.innerText = `Thank you, ${name}! Grandma is preheating the oven now.`;
    contactForm.reset();
});