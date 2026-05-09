/* ========================================
   VOIDWALKER - Selected Work
   GSAP Animations & Interactions
   Inspired by Dylan Brouwer
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    initPreloader();
    initCursor();
    initMagneticButtons();
    initWorkHover();
});

// ========================================
// PRELOADER & HERO
// ========================================
function initPreloader() {
    const tl = gsap.timeline({
        onComplete: () => {
            document.getElementById('preloader').style.display = 'none';
        }
    });

    // Reveal preloader text
    tl.to('.preloader-text', {
        y: '0%',
        duration: 1,
        ease: 'power4.out'
    })
    // Hide preloader text
    .to('.preloader-text', {
        y: '-100%',
        duration: 0.8,
        ease: 'power4.in',
        delay: 0.5
    })
    // Slide preloader up
    .to('.preloader', {
        yPercent: -100,
        duration: 1,
        ease: 'expo.inOut'
    })
    // Reveal Hero
    .to('.hero-title', {
        y: '0%',
        duration: 1.2,
        stagger: 0.1,
        ease: 'expo.out'
    }, "-=0.5")
    .to('.hero-subtitle, .hero-year', {
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
    }, "-=0.8");
}

// ========================================
// CUSTOM CURSOR
// ========================================
function initCursor() {
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursor-follower');
    
    if (!cursor || !cursorFollower) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    
    // Quick setters for better performance
    const xSet = gsap.quickSetter(cursor, "x", "px");
    const ySet = gsap.quickSetter(cursor, "y", "px");
    const fXSet = gsap.quickSetter(cursorFollower, "x", "px");
    const fYSet = gsap.quickSetter(cursorFollower, "y", "px");

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        xSet(mouseX);
        ySet(mouseY);
    });

    // Smooth follower tracking
    gsap.ticker.add(() => {
        const dt = 1.0 - Math.pow(1.0 - 0.2, gsap.ticker.deltaRatio());
        
        const fRect = cursorFollower.getBoundingClientRect();
        const curX = fRect.left + fRect.width / 2;
        const curY = fRect.top + fRect.height / 2;
        
        fXSet(curX + (mouseX - curX) * dt);
        fYSet(curY + (mouseY - curY) * dt);
    });

    // Hover states for links
    const links = document.querySelectorAll('a, button, .work-item');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => cursorFollower.classList.add('active'));
        link.addEventListener('mouseleave', () => cursorFollower.classList.remove('active'));
    });
}

// ========================================
// MAGNETIC BUTTONS
// ========================================
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic-btn');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });
}

// ========================================
// WORK LIST HOVER & FLOATING IMAGES
// ========================================
function initWorkHover() {
    const workItems = document.querySelectorAll('.work-item');
    const workImages = document.querySelectorAll('.work-image');
    const imagesContainer = document.getElementById('work-images');
    
    if (workItems.length === 0 || workImages.length === 0) return;

    let mouseX = 0;
    let mouseY = 0;
    
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Only update position if an image is active
        const activeImg = document.querySelector('.work-image.active');
        if (activeImg) {
            gsap.to(activeImg, {
                x: mouseX - 200, // offset by half width
                y: mouseY - 250, // offset by half height
                duration: 0.5,
                ease: 'power2.out'
            });
        }
    });

    workItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const index = item.getAttribute('data-index');
            
            // Set initial position
            gsap.set(workImages[index], {
                x: mouseX - 200,
                y: mouseY - 250
            });
            
            workImages[index].classList.add('active');
        });

        item.addEventListener('mouseleave', () => {
            const index = item.getAttribute('data-index');
            workImages[index].classList.remove('active');
        });
    });
}