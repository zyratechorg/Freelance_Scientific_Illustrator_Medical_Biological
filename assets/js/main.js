document.addEventListener('DOMContentLoaded', () => {
    // --- Dark Mode Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check local storage or system preference
    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
    } else {
        htmlElement.classList.remove('dark');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            htmlElement.classList.toggle('dark');
            if (htmlElement.classList.contains('dark')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Image Comparison Slider Logic ---
    const sliders = document.querySelectorAll('.comparison-slider');
    
    sliders.forEach(slider => {
        const overlay = slider.querySelector('.comparison-overlay');
        const handle = slider.querySelector('.comparison-handle');
        let isSliding = false;

        if (overlay && handle) {
            const slide = (e) => {
                if (!isSliding) return;
                
                let x;
                if (e.type.includes('mouse')) {
                    x = e.clientX - slider.getBoundingClientRect().left;
                } else if (e.type.includes('touch')) {
                    x = e.touches[0].clientX - slider.getBoundingClientRect().left;
                }

                // Constrain within slider bounds
                const min = 0;
                const max = slider.offsetWidth;
                x = Math.max(min, Math.min(x, max));

                const percent = (x / max) * 100;
                
                overlay.style.width = `${percent}%`;
                handle.style.left = `${percent}%`;
            };

            slider.addEventListener('mousedown', () => isSliding = true);
            slider.addEventListener('touchstart', () => isSliding = true);
            
            window.addEventListener('mouseup', () => isSliding = false);
            window.addEventListener('touchend', () => isSliding = false);
            
            window.addEventListener('mousemove', slide);
            window.addEventListener('touchmove', slide);
        }
    });

    // --- Magnetic Cursor Effect (Optional Premium feel) ---
    // A simplified version. Real implementation would require custom CSS cursor.
    /*
    const magneticElements = document.querySelectorAll('.magnetic');
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
        });
    });
    */
});
