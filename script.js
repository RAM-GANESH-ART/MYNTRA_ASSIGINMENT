// script.js

// Simple script for a standard web page

document.addEventListener('DOMContentLoaded', () => {
    
    // Add hover effects or simple interactivity if needed
    const dealCards = document.querySelectorAll('.deal-card');
    
    dealCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Myntra typically shows sizes or 'Add to wishlish' on hover
            // This is a placeholder for future functionality
        });
    });

    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            document.querySelector('.search-bar').style.backgroundColor = '#fff';
            document.querySelector('.search-bar').style.border = '1px solid #f5f5f6';
            document.querySelector('.search-bar').style.boxShadow = '0 1px 4px rgba(0,0,0,0.1)';
        });
        
        searchInput.addEventListener('blur', () => {
            document.querySelector('.search-bar').style.backgroundColor = '#f5f5f6';
            document.querySelector('.search-bar').style.border = 'none';
            document.querySelector('.search-bar').style.boxShadow = 'none';
        });
    }

});
