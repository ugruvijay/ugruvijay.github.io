// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website loading...');
    
    // Navigation Elements
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');
    const header = document.getElementById('header');
    const backToTop = document.getElementById('back-to-top');
    
    // Form Elements
    const contactForm = document.getElementById('contact-form');
    const resumeBtn = document.getElementById('resume-btn');
    
    // Ensure all content is visible immediately
    function showAllContent() {
        // Remove any hidden classes and ensure content is visible
        const allSections = document.querySelectorAll('.hero__text, .hero__image, .about__content, .skills__category, .timeline__item, .project__card, .contact__info, .contact__form');
        allSections.forEach(element => {
            if (element) {
                element.style.opacity = '1';
                element.style.visibility = 'visible';
                element.style.transform = 'none';
            }
        });
        
        // Show hero content explicitly
        const heroText = document.querySelector('.hero__text');
        const heroImage = document.querySelector('.hero__image');
        if (heroText) {
            heroText.style.display = 'block';
            heroText.style.opacity = '1';
            heroText.style.visibility = 'visible';
        }
        if (heroImage) {
            heroImage.style.display = 'flex';
            heroImage.style.opacity = '1';
            heroImage.style.visibility = 'visible';
        }
        
        console.log('All content made visible');
    }
    
    // Mobile Navigation Toggle
    function showMenu() {
        if (navMenu) {
            navMenu.classList.add('show');
        }
    }
    
    function hideMenu() {
        if (navMenu) {
            navMenu.classList.remove('show');
        }
    }
    
    // Event Listeners for Navigation
    if (navToggle) {
        navToggle.addEventListener('click', showMenu);
    }
    
    if (navClose) {
        navClose.addEventListener('click', hideMenu);
    }
    
    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', hideMenu);
    });
    
    // Smooth Scrolling Navigation
    function smoothScroll() {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 70; // Account for fixed header
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
                
                // Update active nav link
                navLinks.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
    
    // Header Scroll Effect
    function headerScrollEffect() {
        if (window.scrollY >= 50) {
            if (header) {
                header.style.background = 'rgba(19, 52, 59, 0.98)';
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
            }
        } else {
            if (header) {
                header.style.background = 'rgba(19, 52, 59, 0.95)';
                header.style.boxShadow = 'none';
            }
        }
    }
    
    // Back to Top Button
    function toggleBackToTop() {
        if (backToTop) {
            if (window.scrollY >= 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }
    }
    
    // Back to Top Click Handler
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Intersection Observer for Active Navigation
    function updateActiveNavOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const currentSection = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${currentSection}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '-70px 0px -70% 0px'
        });
        
        sections.forEach(section => observer.observe(section));
    }
    
    // Animate Skills Bars
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill__progress');
        
        // Show skills immediately, then animate
        setTimeout(() => {
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                if (width) {
                    bar.style.width = width + '%';
                }
            });
        }, 500);
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillBar = entry.target;
                    const width = skillBar.getAttribute('data-width');
                    setTimeout(() => {
                        if (width) {
                            skillBar.style.width = width + '%';
                        }
                    }, 200);
                }
            });
        }, {
            threshold: 0.5
        });
        
        skillBars.forEach(bar => observer.observe(bar));
    }
    
    // Contact Form Handler
    function handleContactForm() {
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(this);
                const name = formData.get('name');
                const email = formData.get('email');
                const subject = formData.get('subject');
                const message = formData.get('message');
                
                // Simple validation
                if (!name || !email || !subject || !message) {
                    showNotification('Please fill in all fields.', 'error');
                    return;
                }
                
                if (!isValidEmail(email)) {
                    showNotification('Please enter a valid email address.', 'error');
                    return;
                }
                
                // Simulate form submission
                showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');
                this.reset();
            });
        }
    }
    
    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Notification System
    function showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification__content">
                <span class="notification__message">${message}</span>
                <button class="notification__close">&times;</button>
            </div>
        `;
        
        // Add styles
        const bgColor = type === 'success' ? '#32b8c5' : type === 'error' ? '#ff5459' : '#626c71';
        notification.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            background: ${bgColor};
            color: white;
            padding: 16px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 400px;
            display: flex;
            align-items: center;
            gap: 16px;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification__close');
        if (closeBtn) {
            closeBtn.style.cssText = `
                background: none;
                border: none;
                color: white;
                font-size: 20px;
                cursor: pointer;
                padding: 0;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background-color 0.2s ease;
            `;
            closeBtn.addEventListener('click', () => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            });
        }
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 5000);
    }
    
    // Resume Download Handler
    function handleResumeDownload() {
        if (resumeBtn) {
            resumeBtn.addEventListener('click', function(e) {
                e.preventDefault();
                showNotification('Resume download functionality would be implemented here. Please contact me directly for my resume.', 'info');
            });
        }
    }
    
    // Typing Animation for Hero Section
    function typeWriter() {
        const titles = [
            'Software Engineer',
            'Full-Stack Developer',
            'System Architect',
            'Problem Solver'
        ];
        
        const heroTitle = document.querySelector('.hero__title');
        if (!heroTitle) return;
        
        let titleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentText = heroTitle.textContent;
        
        function type() {
            const currentTitle = titles[titleIndex];
            
            if (isDeleting) {
                heroTitle.textContent = currentTitle.substring(0, charIndex - 1);
                charIndex--;
            } else {
                heroTitle.textContent = currentTitle.substring(0, charIndex + 1);
                charIndex++;
            }
            
            let typeSpeed = isDeleting ? 50 : 100;
            
            if (!isDeleting && charIndex === currentTitle.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
                typeSpeed = 500; // Pause before typing next title
            }
            
            setTimeout(type, typeSpeed);
        }
        
        // Start typing animation after a delay, but keep original text initially
        setTimeout(() => {
            heroTitle.textContent = currentText; // Reset to original
            setTimeout(type, 3000); // Start animation after 3 seconds
        }, 1000);
    }
    
    // Add scroll animations with intersection observer
    function scrollAnimations() {
        const animatedElements = document.querySelectorAll('.hero__text, .hero__image, .about__content, .skills__category, .timeline__item, .project__card, .contact__info, .contact__form');
        
        // First, make sure all elements are visible
        animatedElements.forEach(element => {
            if (element) {
                element.style.opacity = '1';
                element.style.visibility = 'visible';
                element.style.transform = 'none';
            }
        });
        
        // Then add subtle animations on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.target.style.opacity === '0') {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Only observe elements that are initially hidden
        animatedElements.forEach(element => {
            if (element && element.style.opacity === '0') {
                observer.observe(element);
            }
        });
    }
    
    // Debug function to check element visibility
    function debugElementVisibility() {
        const criticalElements = [
            '.hero__text',
            '.hero__image', 
            '.hero__name',
            '.hero__title',
            '.hero__description',
            '.hero__cta',
            '.about__content',
            '.skills__category',
            '.timeline__item',
            '.project__card',
            '.contact__form'
        ];
        
        criticalElements.forEach(selector => {
            const element = document.querySelector(selector);
            if (element) {
                console.log(`${selector}: visible`);
                element.style.display = element.style.display || 'block';
                element.style.opacity = '1';
                element.style.visibility = 'visible';
            } else {
                console.log(`${selector}: NOT FOUND`);
            }
        });
    }
    
    // Initialize all functions
    function init() {
        console.log('Initializing portfolio...');
        
        // First, ensure all content is visible
        showAllContent();
        
        // Debug element visibility
        debugElementVisibility();
        
        // Then initialize functionality
        smoothScroll();
        updateActiveNavOnScroll();
        animateSkillBars();
        scrollAnimations();
        handleContactForm();
        handleResumeDownload();
        typeWriter();
        
        // Add scroll event listeners
        window.addEventListener('scroll', () => {
            headerScrollEffect();
            toggleBackToTop();
        });
        
        // Add resize event listener for responsive handling
        window.addEventListener('resize', () => {
            if (window.innerWidth > 968) {
                if (navMenu) {
                    navMenu.classList.remove('show');
                }
            }
        });
        
        console.log('Portfolio initialized successfully! 🚀');
    }
    
    // Initialize immediately
    init();
    
    // Also initialize after a short delay to ensure DOM is fully ready
    setTimeout(() => {
        console.log('Secondary initialization...');
        showAllContent();
        debugElementVisibility();
    }, 100);
    
    // Force content visibility after page load
    window.addEventListener('load', () => {
        console.log('Page fully loaded, ensuring content visibility...');
        showAllContent();
        debugElementVisibility();
    });
});