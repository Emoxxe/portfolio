// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const menuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-link');

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    const icon = menuBtn.querySelector('i');
    if (nav.classList.contains('active')) {
        icon.classList.replace('bx-menu', 'bx-x');
    } else {
        icon.classList.replace('bx-x', 'bx-menu');
    }
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        if (menuBtn.querySelector('i')) {
            menuBtn.querySelector('i').classList.replace('bx-x', 'bx-menu');
        }
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other items
        faqItems.forEach(otherItem => {
            otherItem.classList.remove('active');
        });
        
        // Toggle current item
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Scroll Reveal Animations using Intersection Observer
const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-down, .reveal-left, .reveal-right, .reveal-fade');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            // Apply delay if specified in inline style
            const delay = entry.target.style.getPropertyValue('--delay');
            if (delay) {
                entry.target.style.transitionDelay = delay;
            }
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealOnScroll.observe(el);
});

// Number Counter Animation for Stats
const statNumbers = document.querySelectorAll('.stat-number');

const animateNumbers = (element) => {
    // Save original text with '+' or other characters
    const originalText = element.innerText;
    let suffix = '';
    
    // Extract suffix (e.g., '+', 'M', 'K')
    if (originalText.includes('+')) suffix = '+';
    else if (originalText.includes('M')) suffix = 'M';
    else if (originalText.includes('K')) suffix = 'K';

    const target = parseInt(originalText.replace(/[^0-9]/g, ''));
    if (isNaN(target)) return;

    let current = 0;
    const duration = 2000; // Total duration in ms
    const increment = target / (duration / 30); // 30ms per step
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            clearInterval(timer);
            element.innerText = target + suffix;
        } else {
            element.innerText = Math.ceil(current) + suffix;
        }
    }, 30);
};

const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});
