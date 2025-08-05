document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navLinksItems.forEach(item => {
        item.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Typing Animation
    const typed = new Typed('.typing', {
        strings: ['Developer', 'Designer', 'Engineer'],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    // Scroll Reveal Animation
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 1000,
        delay: 200,
        reset: true
    });

    sr.reveal('.hero-text, .hero-image', { origin: 'left' });
    sr.reveal('.about-image, .about-text', { interval: 200 });
    sr.reveal('.skills-description, .skills-grid', { interval: 200 });
    sr.reveal('.project-card', { interval: 200 });
    sr.reveal('.resume-preview, .resume-actions', { interval: 200 });
    sr.reveal('.contact-info, .contact-form', { interval: 200 });

    // Projects Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Sticky Header on Scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        const backToTop = document.querySelector('.back-to-top');
        
        header.classList.toggle('scrolled', window.scrollY > 50);
        backToTop.classList.toggle('active', window.scrollY > 300);
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form Submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Here you would typically send the form data to a server
            // For this example, we'll just log it and show an alert
            console.log({ name, email, subject, message });
            
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });
    }

    // Animate Progress Bars on Scroll
    const skillItems = document.querySelectorAll('.skill-item');
    
    function animateProgressBars() {
        skillItems.forEach(item => {
            const progressBar = item.querySelector('.progress');
            const percent = item.querySelector('span').textContent;
            
            // Reset width to 0 before animating
            progressBar.style.width = '0';
            
            // Animate to the specified width after a short delay
            setTimeout(() => {
                progressBar.style.width = percent;
            }, 100);
        });
    }
    
    // Intersection Observer for progress bars
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }

    // Download Resume Buttons (simulated)
    const downloadButtons = document.querySelectorAll('.download-buttons .btn');
    
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Resume download would start now in a real implementation.');
        });
    });
});

// Initialize ScrollReveal if it's not already loaded
if (typeof ScrollReveal !== 'function') {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/scrollreveal';
    document.body.appendChild(script);
}