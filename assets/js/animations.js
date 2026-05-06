// Ensure GSAP is loaded
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    document.addEventListener('DOMContentLoaded', () => {
        // --- Hero Animation ---
        const heroTimeline = gsap.timeline();
        
        heroTimeline.fromTo('.hero-text-anim', 
            { y: 50, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
        );

        heroTimeline.fromTo('.hero-graphic-anim',
            { scale: 0.9, opacity: 0, rotation: -5 },
            { scale: 1, opacity: 1, rotation: 0, duration: 1.5, ease: 'power2.out' },
            "-=0.8"
        );

        // --- Scroll Animations (Fade Up) ---
        const fadeUpElements = document.querySelectorAll('.scroll-fade-up');
        fadeUpElements.forEach((el) => {
            gsap.fromTo(el, 
                { y: 50, opacity: 0 },
                {
                    y: 0, 
                    opacity: 1, 
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%', // trigger when element is 85% down the viewport
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // --- Parallax Effect ---
        const parallaxElements = document.querySelectorAll('.parallax');
        parallaxElements.forEach((el) => {
            const speed = el.dataset.speed || 0.5;
            gsap.to(el, {
                y: () => (ScrollTrigger.maxScroll(window) - ScrollTrigger.maxScroll(window)) * speed, // Simplified, a better approach below
                ease: "none",
                scrollTrigger: {
                    trigger: el.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        });

        // Better Parallax
        gsap.utils.toArray('.parallax-bg').forEach((bg, i) => {
            bg.style.backgroundPosition = `50% 0px`;
            gsap.to(bg, {
                backgroundPosition: `50% ${innerHeight / 2}px`,
                ease: "none",
                scrollTrigger: {
                    trigger: bg,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        });

        // --- SVG Drawing Animation ---
        const svgPaths = document.querySelectorAll('.svg-draw path');
        svgPaths.forEach(path => {
            const length = path.getTotalLength();
            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
            
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 2,
                ease: "power2.inOut",
                scrollTrigger: {
                    trigger: path,
                    start: "top 80%",
                }
            });
        });
    });
} else {
    console.warn('GSAP or ScrollTrigger is not loaded.');
}
