document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mouse Follow Effect for Hero Orb
    const hero = document.querySelector('.hero');
    const orb = document.querySelector('.main-orb');

    if (hero && orb) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;

            const moveX = (clientX - centerX) / 25;
            const moveY = (clientY - centerY) / 25;

            orb.style.transform = `translate(${moveX}px, ${moveY}px)`;

            // Subtle parallax for background shapes
            const shapes = document.querySelectorAll('.shape');
            shapes.forEach((shape, index) => {
                const factor = (index + 1) * 30;
                shape.style.transform = `translate(${-moveX * factor}px, ${-moveY * factor}px)`;
            });
        });
    }

    // Scroll Reveal Interaction
    const revealElements = document.querySelectorAll('.service-card, .industry-img, .hero-content h1, .floating-data');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        revealObserver.observe(el);
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');

            // Close all
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.display = 'none';
                i.querySelector('i').style.transform = 'rotate(0deg)';
            });

            if (!isOpen) {
                item.classList.add('active');
                item.querySelector('.faq-answer').style.display = 'block';
                item.querySelector('i').style.transform = 'rotate(45deg)';
            }
        });
    });
});
