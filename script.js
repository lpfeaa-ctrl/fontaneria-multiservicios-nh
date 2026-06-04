document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. SCROLL NAVBAR EFFECTS
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       2. MOBILE HAMBURGER MENU
       ========================================================================== */
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburgerBtn.classList.toggle('open');
        navMenu.classList.toggle('open');
        
        // Prevent body scrolling when menu is open
        if (navMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    hamburgerBtn.addEventListener('click', toggleMenu);

    // Close menu when clicking on any link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    /* ==========================================================================
       3. TESTIMONIALS SLIDER
       ========================================================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('sliderPrevBtn');
    const nextBtn = document.getElementById('sliderNextBtn');
    const dotsContainer = document.getElementById('sliderDots');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    let slideTimer;

    // Create Navigation Dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    const updateSlider = () => {
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            dots[index].classList.remove('active');
        });
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % slideCount;
        updateSlider();
    };

    const prevSlide = () => {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        updateSlider();
    };

    const goToSlide = (index) => {
        currentSlide = index;
        updateSlider();
        resetTimer();
    };

    // Event Listeners for controls
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });

    // Auto Slide Timer functions
    const startTimer = () => {
        slideTimer = setInterval(nextSlide, 7000); // Change slide every 7 seconds
    };

    const resetTimer = () => {
        clearInterval(slideTimer);
        startTimer();
    };

    // Pause on hover
    const sliderContainer = document.querySelector('.testimonials-slider-container');
    sliderContainer.addEventListener('mouseenter', () => clearInterval(slideTimer));
    sliderContainer.addEventListener('mouseleave', startTimer);

    // Initialize Timer
    startTimer();

    /* ==========================================================================
       4. CONTACT FORM VALIDATION & SIMULATION
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Form Fields
        const nameVal = document.getElementById('form-name').value.trim();
        const phoneVal = document.getElementById('form-phone').value.trim();
        const serviceVal = document.getElementById('form-service').value;
        const messageVal = document.getElementById('form-message').value.trim();
        const submitBtn = document.getElementById('form-submit-btn');

        if (!nameVal || !phoneVal || !serviceVal || !messageVal) {
            showFeedback('Por favor, rellena todos los campos del formulario.', 'error');
            return;
        }

        // Disable button & show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        // Simulate API Send Request
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Solicitud';
            
            showFeedback('¡Gracias! Tu solicitud de presupuesto ha sido enviada con éxito. Badr o alguien del equipo de NH te llamará muy pronto.', 'success');
            contactForm.reset();
        }, 1500);
    });

    const showFeedback = (message, type) => {
        formFeedback.textContent = message;
        formFeedback.className = 'form-feedback-message'; // Clear types
        formFeedback.classList.add(type);
        
        // Scroll feedback into view
        formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    /* ==========================================================================
       5. SMOOTH SCROLL FOR INTERN LINKS
       ========================================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

});
