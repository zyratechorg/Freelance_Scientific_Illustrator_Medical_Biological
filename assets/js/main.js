document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
        duration: 800,
        once: true,
        offset: 50,
        easing: 'ease-out-cubic'
    });

    // Dark Mode Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const darkIcon = document.getElementById('theme-toggle-dark-icon');
    const lightIcon = document.getElementById('theme-toggle-light-icon');

    // Check for saved theme preference or system preference
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        lightIcon.classList.remove('hidden');
    } else {
        document.documentElement.classList.remove('dark');
        darkIcon.classList.remove('hidden');
    }

    if(themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function() {
            darkIcon.classList.toggle('hidden');
            lightIcon.classList.toggle('hidden');

            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
            }
        });
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if(mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('flex');
            // Animate mobile menu items with GSAP
            if(!mobileMenu.classList.contains('hidden')) {
                gsap.fromTo(mobileMenu.children, 
                    { opacity: 0, y: -10 },
                    { opacity: 1, y: 0, stagger: 0.1, duration: 0.3 }
                );
            }
        });
    }

    // Custom Cursor Glow Effect
    const cursorGlow = document.createElement('div');
    cursorGlow.id = 'cursor-glow';
    document.body.appendChild(cursorGlow);

    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
    });

    // RTL Toggle
    const rtlToggleBtn = document.getElementById('rtl-toggle');
    if(rtlToggleBtn) {
        rtlToggleBtn.addEventListener('click', () => {
            const isRTL = document.documentElement.dir === 'rtl';
            document.documentElement.dir = isRTL ? 'ltr' : 'rtl';
            localStorage.setItem('rtl-mode', !isRTL);
            
            // Update button text and highlight
            rtlToggleBtn.innerText = isRTL ? 'RTL' : 'LTR';
            rtlToggleBtn.classList.toggle('active-utility', !isRTL);
        });
    }

    // Check for saved RTL preference
    if (localStorage.getItem('rtl-mode') === 'true') {
        document.documentElement.dir = 'rtl';
        if(rtlToggleBtn) {
            rtlToggleBtn.innerText = 'LTR';
            rtlToggleBtn.classList.add('active-utility');
        }
    }

    // Scroll to Top
    const scrollTopBtn = document.createElement('div');
    scrollTopBtn.id = 'scroll-top';
    scrollTopBtn.innerHTML = '<i class="ph ph-arrow-up"></i>';
    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Magnetic Buttons
    const magnets = document.querySelectorAll('.magnetic');
    magnets.forEach((magnet) => {
        magnet.addEventListener('mousemove', (e) => {
            const position = magnet.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            gsap.to(magnet, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        magnet.addEventListener('mouseleave', () => {
            gsap.to(magnet, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });


    // Blog Filtering Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const blogItems = document.querySelectorAll('.blog-item');

    if (filterButtons.length > 0 && blogItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filterValue = btn.getAttribute('data-filter');

                // Update active button styles
                filterButtons.forEach(b => {
                    b.classList.remove('bg-primary', 'text-white', 'shadow-md', 'active');
                    b.classList.add('bg-white', 'dark:bg-gray-800', 'text-gray-600', 'dark:text-gray-400', 'shadow-sm', 'border', 'border-gray-200', 'dark:border-gray-700');
                });

                btn.classList.add('bg-primary', 'text-white', 'shadow-md', 'active');
                btn.classList.remove('bg-white', 'dark:bg-gray-800', 'text-gray-600', 'dark:text-gray-400', 'shadow-sm', 'border', 'border-gray-200', 'dark:border-gray-700');

                // Filter items with GSAP
                blogItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');

                    if (filterValue === 'all' || filterValue === itemCategory) {
                        gsap.to(item, {
                            duration: 0.4,
                            scale: 1,
                            opacity: 1,
                            display: 'flex',
                            ease: 'power2.out'
                        });
                    } else {
                        gsap.to(item, {
                            duration: 0.3,
                            scale: 0.9,
                            opacity: 0,
                            display: 'none',
                            ease: 'power2.in'
                        });
                    }
                });
            });
        });
    }
});

