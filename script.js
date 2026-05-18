// File: script.js
// Wait for the entire DOM to be fully loaded before executing
document.addEventListener('DOMContentLoaded', () => {
    // ---------- THEME TOGGLE (LIGHT / DARK) ----------
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    // Check for saved user preference in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        updateThemeUI(true); // true = dark mode active
    } else {
        // default light mode (no dark class)
        document.body.classList.remove('dark');
        updateThemeUI(false);
    }

    // Function to update the toggle button's icon and text based on theme
    function updateThemeUI(isDark) {
        if (isDark) {
            themeIcon.className = 'fas fa-sun';      // sun icon for light mode suggestion
            themeText.innerText = 'Light Mode';
        } else {
            themeIcon.className = 'fas fa-moon';     // moon icon for dark mode suggestion
            themeText.innerText = 'Dark Mode';
        }
    }

    // Toggle theme when button is clicked
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDarkNow = document.body.classList.toggle('dark');
            // Save preference to localStorage
            if (isDarkNow) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
            updateThemeUI(isDarkNow);
        });
    }

    // ---------- ADDITIONAL POLISH: dynamic button interaction on cards (optional but nice)
    // Get all "Shop" buttons inside cards to add a small console feedback (makes it feel interactive)
    const shopButtons = document.querySelectorAll('.btn-card');
    shopButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // find parent product-card to get product name
            const card = btn.closest('.product-card');
            const productTitle = card?.querySelector('.product-title')?.innerText || 'item';
            // subtle alert replacement: non-intrusive but shows action (demo purpose)
            // In a real store this would redirect or open modal, but for demo:
            alert(`✨ Added "${productTitle}" to wishlist! (demo interaction)`);
        });
    });

    // Additional hover micro-interaction: applying a tiny 'glow' effect while hovering on card (already done in CSS)
    // Also ensures fade-in animation works on all cards even after dynamic changes (already stable)
    console.log('Product gallery ready — enjoy the smooth theme toggle & animations');
});