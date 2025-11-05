// Fade-in animation when page loads
window.addEventListener('DOMContentLoaded', () => {
    const fadeElement = document.querySelector('.fade-in');
    setTimeout(() => {
        fadeElement.classList.add('show');
    }, 300);
});

// Button click interaction
document.getElementById('tribute-btn').addEventListener('click', () => {
    alert("Learn more about Dr. A.P.J. Abdul Kalam at https://en.wikipedia.org/wiki/A._P._J._Abdul_Kalam");
});
