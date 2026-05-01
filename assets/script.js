// ===== Portfolio Script =====

document.addEventListener('DOMContentLoaded', () => {

    // ===== Mobile Navigation =====
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('open');
        });

        // Close menu on link click
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('open');
            });
        });

        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('open');
            }
        });
    }

    // ===== Navbar Scroll Effect =====
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ===== Active Nav Link on Scroll =====
    const sections = document.querySelectorAll('section, header, footer');
    const navLinksAll = document.querySelectorAll('.nav-link');

    const observerNav = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinksAll.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-65px 0px 0px 0px'
    });

    sections.forEach(section => {
        if (section.id) {
            observerNav.observe(section);
        }
    });

    // ===== Scroll Reveal Animations =====
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ===== Competency Cards Stagger Animation =====
    const competencyCards = document.querySelectorAll('.competency-card');

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Find the index of this card among all cards
                const allCards = Array.from(competencyCards);
                const cardIndex = allCards.indexOf(entry.target);

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, cardIndex * 150);

                cardObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    competencyCards.forEach(card => cardObserver.observe(card));

    // ===== Skill Bar Animation =====
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
                skillObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    skillBars.forEach(bar => skillObserver.observe(bar));

    // ===== Smooth Scroll for Anchor Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== Typing Effect for Hero Name =====
    const heroName = document.querySelector('.hero-name');
    if (heroName) {
        const originalText = heroName.textContent;
        heroName.textContent = '';
        heroName.style.opacity = '1';

        let charIndex = 0;
        const typeSpeed = 80;

        function typeWriter() {
            if (charIndex < originalText.length) {
                heroName.textContent += originalText.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, typeSpeed);
            }
        }

        // Start typing after a short delay
        setTimeout(typeWriter, 500);
    }

    // ===== Counter Animation for Skill Percentages =====
    const skillHeaders = document.querySelectorAll('.skill-bar-header span:last-child');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                let current = 0;
                const increment = target / 40;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    entry.target.textContent = Math.round(current) + '%';
                }, 30);
                counterObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    skillHeaders.forEach(header => counterObserver.observe(header));

});

// ===== Project Slider Functions =====
function changeSlide(sliderId, direction) {
    const slider = document.getElementById(sliderId);
    if (!slider) return;

    const slides = slider.querySelectorAll('.slider-slide');
    const dots = document.getElementById('dots-' + sliderId);
    const dotElements = dots ? dots.querySelectorAll('.dot') : [];

    let activeIndex = 0;
    slides.forEach((slide, i) => {
        if (slide.classList.contains('active')) activeIndex = i;
    });

    // Remove active
    slides[activeIndex].classList.remove('active');
    if (dotElements[activeIndex]) dotElements[activeIndex].classList.remove('active');

    // Calculate new index
    let newIndex = activeIndex + direction;
    if (newIndex < 0) newIndex = slides.length - 1;
    if (newIndex >= slides.length) newIndex = 0;

    // Set active
    slides[newIndex].classList.add('active');
    if (dotElements[newIndex]) dotElements[newIndex].classList.add('active');
}

function goToSlide(sliderId, index) {
    const slider = document.getElementById(sliderId);
    if (!slider) return;

    const slides = slider.querySelectorAll('.slider-slide');
    const dots = document.getElementById('dots-' + sliderId);
    const dotElements = dots ? dots.querySelectorAll('.dot') : [];

    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    dotElements.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Auto-slide every 4 seconds
setInterval(() => {
    const sliders = document.querySelectorAll('.project-slider');
    sliders.forEach(slider => {
        changeSlide(slider.id, 1);
    });
}, 4000);
