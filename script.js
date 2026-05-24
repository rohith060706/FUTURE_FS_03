/* ========================================
   INSIDE FITNESS - JAVASCRIPT
   Interactive Features & Animations
   ======================================== */

// ========================================
// 1. INITIALIZE AOS (ANIMATE ON SCROLL)
// ========================================

document.addEventListener('DOMContentLoaded', function () {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });

    // Hide loading screen
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 2000);
});

// ========================================
// 2. CURSOR GLOW EFFECT
// ========================================

const cursorGlow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    if (cursorGlow) {
        cursorGlow.style.left = e.clientX - 15 + 'px';
        cursorGlow.style.top = e.clientY - 15 + 'px';
    }
});

// ========================================
// 3. FLOATING PARTICLES ANIMATION
// ========================================

const particlesContainer = document.getElementById('particlesContainer');

function createParticles() {
    const particleCount = window.innerWidth > 768 ? 30 : 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 100 + 20;
        const left = Math.random() * window.innerWidth;
        const duration = Math.random() * 10 + 5;
        const delay = Math.random() * 5;
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = left + 'px';
        particle.style.top = '-100px';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ========================================
// 4. NAVIGATION - HAMBURGER MENU
// ========================================

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu on link click
const navLinkElements = document.querySelectorAll('.nav-link');
navLinkElements.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ========================================
// 5. NAVBAR SCROLL EFFECT
// ========================================

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================================
// 6. SMOOTH SCROLL BEHAVIOR
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// 7. COUNTER ANIMATION FOR STATS
// ========================================

function countUp(element, target) {
    let current = 0;
    const speed = target / 100;
    const increment = () => {
        current += speed;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(increment);
        } else {
            element.textContent = target;
        }
    };
    increment();
}

// Trigger counters on scroll
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const target = parseInt(entry.target.dataset.target);
            countUp(entry.target, target);
        }
    });
}, observerOptions);

document.querySelectorAll('.counter').forEach(counter => {
    observer.observe(counter);
});

// ========================================
// 8. BMI CALCULATOR
// ========================================

function calculateBMI() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const resultDiv = document.getElementById('bmiResult');
    
    if (height === 0 || weight === 0 || !height || !weight) {
        alert('Please enter valid height and weight values.');
        return;
    }
    
    // Convert height from cm to meters
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const bmiRounded = bmi.toFixed(1);
    
    // Determine category
    let category = '';
    let categoryDescription = '';
    let categoryColor = '';
    
    if (bmi < 18.5) {
        category = 'Underweight';
        categoryDescription = 'You may need to gain weight. Consult a health professional.';
        categoryColor = '#2196F3';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal Weight';
        categoryDescription = 'Congratulations! You have a healthy BMI.';
        categoryColor = '#4CAF50';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        categoryDescription = 'Consider a balanced diet and regular exercise.';
        categoryColor = '#FFC107';
    } else {
        category = 'Obese';
        categoryDescription = 'Consult a health professional for personalized guidance.';
        categoryColor = '#F44336';
    }
    
    // Update result display
    document.getElementById('bmiNumber').textContent = bmiRounded;
    document.getElementById('bmiCategory').textContent = category;
    document.getElementById('bmiCategory').style.color = categoryColor;
    document.getElementById('categoryDescription').textContent = categoryDescription;
    
    resultDiv.style.display = 'grid';
}

// Allow Enter key to calculate BMI
document.getElementById('height')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') calculateBMI();
});

document.getElementById('weight')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') calculateBMI();
});

// ========================================
// 9. CONTACT FORM VALIDATION & SUBMISSION
// ========================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Basic validation
        if (!name || !email || !phone || !message) {
            alert('Please fill in all fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[0-9\-\+\(\)\s]{10,}$/;
        if (!phoneRegex.test(phone)) {
            alert('Please enter a valid phone number.');
            return;
        }
        
        // Success message
        alert('Thank you for your message! We\'ll get back to you soon.');
        contactForm.reset();
    });
}

// ========================================
// 10. NEWSLETTER FORM
// ========================================

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (!email) {
            alert('Please enter your email address.');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        alert('Successfully subscribed to our newsletter!');
        newsletterForm.reset();
    });
}

// ========================================
// 11. BACK TO TOP BUTTON
// ========================================

const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// 12. MUSIC TOGGLE BUTTON
// ========================================

const musicToggle = document.getElementById('musicToggle');
const gymMusic = document.getElementById('gymMusic');
let isMusicPlaying = false;

musicToggle.addEventListener('click', () => {
    if (!gymMusic) return;

    if (isMusicPlaying) {
        gymMusic.pause();
        isMusicPlaying = false;
        musicToggle.classList.remove('playing');
        return;
    }

    gymMusic.volume = 0.45;
    gymMusic.play()
        .then(() => {
            isMusicPlaying = true;
            musicToggle.classList.add('playing');
        })
        .catch(() => {
            musicToggle.classList.remove('playing');
        });
});

// ========================================
// 13. AI FITNESS ASSISTANT
// ========================================

const aiAssistant = document.getElementById('aiAssistant');
let assistantOpen = true;

// Auto-hide assistant after 10 seconds
setTimeout(() => {
    if (assistantOpen) {
        closeAssistant();
    }
}, 10000);

function closeAssistant() {
    aiAssistant.style.animation = 'slideInRight 0.5s ease-out reverse';
    setTimeout(() => {
        aiAssistant.style.display = 'none';
        assistantOpen = false;
    }, 500);
}

function openAssistant() {
    alert('Chat with our fitness expert:\n\n"Hi! I\'m your AI Fitness Assistant. I can help you choose the perfect program based on your goals. Are you interested in weight loss, muscle gain, or general fitness?"\n\nFor now, contact our trainers directly at info@insidefitness.com');
}

// ========================================
// 14. SCROLL REVEAL ANIMATIONS
// ========================================

const revealElements = document.querySelectorAll('[data-aos]');

const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(element => {
    revealOnScroll.observe(element);
});

// ========================================
// 15. PARALLAX EFFECT
// ========================================

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    
    // Apply parallax to hero floating shapes
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5;
        shape.style.transform = `translateY(${scrollPosition * speed}px)`;
    });
});

// ========================================
// 16. PROGRAM DETAILS
// ========================================

const programCards = document.querySelectorAll('.program-card');
const programModal = document.getElementById('programModal');
const programModalClose = document.getElementById('programModalClose');
const programModalIcon = document.getElementById('programModalIcon');
const programModalTitle = document.getElementById('programModalTitle');
const programModalIntro = document.getElementById('programModalIntro');
const programModalBasics = document.getElementById('programModalBasics');
const programModalBestFor = document.getElementById('programModalBestFor');
const customerGoal = document.getElementById('customerGoal');
const programRecommendationText = document.getElementById('programRecommendationText');

const programDetails = {
    'weight-training': {
        title: 'Weight Training',
        icon: 'fas fa-dumbbell',
        intro: 'A structured strength program focused on building muscle, improving posture, and increasing daily power.',
        basics: ['Trainer-guided compound lifts', 'Progressive weight increases', 'Strength tracking every week', 'Best with 3 to 5 sessions per week'],
        bestFor: ['Building strength', 'Body toning', 'Improving bone density', 'Members who enjoy gym equipment'],
        recommendations: {
            general: 'Good choice for overall fitness if the customer wants a stronger body and better shape.',
            fatLoss: 'Pair this with cardio and nutrition coaching for better fat-loss results.',
            muscleGain: 'Best match. This should be the core program for muscle gain.',
            beginner: 'Start with lighter weights and trainer supervision for the first 2 to 3 weeks.',
            recovery: 'Use moderate loads and add Yoga & Flexibility on rest days.'
        }
    },
    cardio: {
        title: 'Cardio',
        icon: 'fas fa-heart-pulse',
        intro: 'A stamina-focused program using treadmill, cycling, rowing, and interval training.',
        basics: ['Heart-rate based sessions', 'Steady-state and HIIT options', 'Improves endurance and stamina', 'Best with 3 to 6 sessions per week'],
        bestFor: ['Weight loss', 'Heart health', 'Improving stamina', 'Beginners who want simple movement'],
        recommendations: {
            general: 'Great for customers who want energy, stamina, and better daily fitness.',
            fatLoss: 'Best match when combined with a calorie-controlled nutrition plan.',
            muscleGain: 'Keep cardio moderate so it supports conditioning without affecting recovery.',
            beginner: 'Start with low-impact cycling or walking sessions, then increase intensity gradually.',
            recovery: 'Choose light steady cardio for active recovery days.'
        }
    },
    'personal-training': {
        title: 'Personal Training',
        icon: 'fas fa-person-walking',
        intro: 'One-on-one coaching with customized workouts, form correction, and accountability.',
        basics: ['Personal fitness assessment', 'Custom weekly plan', 'Form correction and progress tracking', 'Flexible sessions based on schedule'],
        bestFor: ['Fast results', 'Beginners needing guidance', 'Specific body goals', 'Members who need motivation'],
        recommendations: {
            general: 'Best option if the customer wants a clear plan and regular trainer support.',
            fatLoss: 'Very effective when the trainer combines workouts with nutrition guidance.',
            muscleGain: 'Strong match because training volume, form, and recovery can be customized.',
            beginner: 'Best match. Personal coaching helps beginners avoid mistakes and build confidence.',
            recovery: 'Ask the trainer for mobility-focused sessions and low-impact strength work.'
        }
    },
    'fat-loss': {
        title: 'Fat Loss Program',
        icon: 'fas fa-fire',
        intro: 'A focused program combining strength, cardio, and nutrition habits to reduce body fat.',
        basics: ['Calorie-burning workouts', 'Weekly progress checks', 'Strength plus cardio routine', 'Habit-based nutrition guidance'],
        bestFor: ['Weight loss', 'Body recomposition', 'Improving fitness level', 'Customers needing structure'],
        recommendations: {
            general: 'Useful if the customer wants a visible transformation and better stamina.',
            fatLoss: 'Best match. This is the recommended plan for weight-loss customers.',
            muscleGain: 'Use this only if the customer wants lean muscle while reducing fat.',
            beginner: 'Start with beginner-friendly circuits and low-impact cardio.',
            recovery: 'Add flexibility sessions to manage soreness and keep consistency high.'
        }
    },
    'muscle-gain': {
        title: 'Muscle Gain Program',
        icon: 'fas fa-bolt',
        intro: 'A hypertrophy-focused plan built around progressive overload, nutrition, and recovery.',
        basics: ['Muscle-group focused workouts', 'Progressive overload tracking', 'Recovery and rest-day planning', 'Protein-focused nutrition support'],
        bestFor: ['Increasing muscle size', 'Improving strength', 'Lean bulking', 'Intermediate and advanced members'],
        recommendations: {
            general: 'Good if the customer wants a stronger and more athletic look.',
            fatLoss: 'Choose Fat Loss Program first unless the customer wants body recomposition.',
            muscleGain: 'Best match. This is the main recommendation for muscle-building goals.',
            beginner: 'Begin with foundation lifts before moving into high-volume training.',
            recovery: 'Keep intensity controlled and include mobility work between heavy sessions.'
        }
    },
    crossfit: {
        title: 'CrossFit',
        icon: 'fas fa-person-running',
        intro: 'High-intensity functional training with strength, conditioning, and athletic movement.',
        basics: ['Functional strength workouts', 'Timed conditioning sessions', 'Group energy and coaching', 'Scalable workouts for different levels'],
        bestFor: ['Athletic conditioning', 'Stamina and power', 'Members who like challenges', 'Community-based workouts'],
        recommendations: {
            general: 'Great for customers who want exciting full-body training and variety.',
            fatLoss: 'Strong choice because high-intensity sessions burn calories efficiently.',
            muscleGain: 'Helpful for athletic muscle, but pure muscle gain may need Weight Training too.',
            beginner: 'Start with scaled movements and focus on technique before intensity.',
            recovery: 'Use carefully. Mix with Yoga & Flexibility to avoid overtraining.'
        }
    },
    'yoga-flexibility': {
        title: 'Yoga & Flexibility',
        icon: 'fas fa-spa',
        intro: 'Mobility, stretching, breathing, and balance sessions for recovery and long-term movement quality.',
        basics: ['Guided mobility routines', 'Stretching and breathing work', 'Improves posture and flexibility', 'Works well on recovery days'],
        bestFor: ['Flexibility', 'Stress relief', 'Recovery', 'Improving movement quality'],
        recommendations: {
            general: 'Good support program for almost every customer.',
            fatLoss: 'Use as a support plan with Fat Loss or Cardio to improve consistency.',
            muscleGain: 'Helpful for recovery and better lifting range of motion.',
            beginner: 'Beginner friendly and a good starting point for inactive customers.',
            recovery: 'Best match. This is the top recommendation for flexibility and recovery.'
        }
    },
    'nutrition-coaching': {
        title: 'Nutrition Coaching',
        icon: 'fas fa-apple-alt',
        intro: 'Personalized food guidance to support training, fat loss, muscle gain, and healthy habits.',
        basics: ['Goal-based meal guidance', 'Macro and habit coaching', 'Weekly food check-ins', 'Works with every training program'],
        bestFor: ['Weight loss', 'Muscle gain', 'Improving energy', 'Customers stuck without results'],
        recommendations: {
            general: 'Recommended with any program because nutrition controls progress quality.',
            fatLoss: 'Essential support for fat loss and long-term weight control.',
            muscleGain: 'Essential support for eating enough protein and calories.',
            beginner: 'Great for beginners who need simple food habits and structure.',
            recovery: 'Useful for improving energy, hydration, and recovery quality.'
        }
    }
};

programCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-15px)';
    });
    
    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });

    const link = card.querySelector('.program-link');
    if (link) {
        link.addEventListener('click', (event) => {
            event.stopPropagation();
            openProgramDetails(card.dataset.program);
        });
    }

    card.addEventListener('click', () => {
        openProgramDetails(card.dataset.program);
    });
});

function renderList(target, items) {
    target.innerHTML = '';
    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        target.appendChild(li);
    });
}

function updateProgramRecommendation(program) {
    const selectedGoal = customerGoal.value;
    programRecommendationText.textContent = program.recommendations[selectedGoal] || program.recommendations.general;
}

function openProgramDetails(programKey) {
    const program = programDetails[programKey];
    if (!program || !programModal) return;

    programModalIcon.innerHTML = `<i class="${program.icon}"></i>`;
    programModalTitle.textContent = program.title;
    programModalIntro.textContent = program.intro;
    renderList(programModalBasics, program.basics);
    renderList(programModalBestFor, program.bestFor);
    customerGoal.value = 'general';
    updateProgramRecommendation(program);

    customerGoal.onchange = () => updateProgramRecommendation(program);
    programModal.classList.add('active');
    programModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeProgramDetails() {
    if (!programModal) return;

    programModal.classList.remove('active');
    programModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

if (programModalClose) {
    programModalClose.addEventListener('click', closeProgramDetails);
}

if (programModal) {
    programModal.addEventListener('click', (event) => {
        if (event.target === programModal) {
            closeProgramDetails();
        }
    });
}

const programContactBtn = document.querySelector('.program-contact-btn');
if (programContactBtn) {
    programContactBtn.addEventListener('click', closeProgramDetails);
}

// ========================================
// 17. TRAINER CARD INTERACTIONS
// ========================================

const trainerCards = document.querySelectorAll('.trainer-card');

trainerCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        const avatar = this.querySelector('.trainer-image img, .placeholder-trainer');
        if (avatar) {
            avatar.style.transform = 'scale(1.12)';
        }
    });
    
    card.addEventListener('mouseleave', function () {
        const avatar = this.querySelector('.trainer-image img, .placeholder-trainer');
        if (avatar) {
            avatar.style.transform = 'scale(1)';
        }
    });
});

// ========================================
// 18. PRICING CARD INTERACTIONS
// ========================================

const pricingCards = document.querySelectorAll('.pricing-card');

pricingCards.forEach(card => {
    const button = card.querySelector('button');
    if (button) {
        button.addEventListener('click', function () {
            const planName = card.querySelector('h3').textContent;
            alert(`You selected the ${planName} plan. Our team will contact you soon!`);
        });
    }
});

// ========================================
// 19. FORM INTERACTIONS
// ========================================

const inputs = document.querySelectorAll('input:not([type="number"]), textarea');

inputs.forEach(input => {
    input.addEventListener('focus', function () {
        this.style.borderColor = '#ff1744';
    });
    
    input.addEventListener('blur', function () {
        if (!this.value) {
            this.style.borderColor = 'rgba(255, 23, 68, 0.2)';
        }
    });
});

// ========================================
// 20. BUTTON RIPPLE EFFECT
// ========================================

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        ripple.classList.add('ripple');
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ========================================
// 21. TRANSFORMATION SLIDER
// ========================================

const transformationCards = document.querySelectorAll('.transformation-card');

transformationCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        const images = this.querySelectorAll('.transformation-image img');
        images.forEach(img => {
            img.style.transform = 'scale(1.1)';
        });
    });
    
    card.addEventListener('mouseleave', function () {
        const images = this.querySelectorAll('.transformation-image img');
        images.forEach(img => {
            img.style.transform = 'scale(1)';
        });
    });
});

// ========================================
// 22. TESTIMONIAL CAROUSEL (Optional Auto-scroll)
// ========================================

let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const totalTestimonials = testimonialCards.length;

function autoScrollTestimonials() {
    // Uncomment to enable auto-scroll
    // currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    // testimonialCards[currentTestimonial].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

// Uncomment to enable
// setInterval(autoScrollTestimonials, 5000);

// ========================================
// 23. DYNAMIC SECTION FADE ON SCROLL
// ========================================

const fadeSections = document.querySelectorAll('section');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
        }
    });
}, { threshold: 0.1 });

fadeSections.forEach(section => {
    fadeObserver.observe(section);
});

// ========================================
// 24. PREVENT FORM SUBMISSION RELOAD
// ========================================

document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        // Forms are handled in their specific sections above
    });
});

// ========================================
// 25. ACCESSIBILITY - FOCUS MANAGEMENT
// ========================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProgramDetails();
        closeAssistant();
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// ========================================
// 26. PERFORMANCE OPTIMIZATION
// ========================================

// Lazy load images when available
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// 27. UTILITY FUNCTIONS
// ========================================

// Get URL parameters
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Format phone number
function formatPhoneNumber(phoneNumber) {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return phoneNumber;
}

// ========================================
// 28. CONSOLE MESSAGE
// ========================================

console.log('%c🏋️ Welcome to inside fitness! 🏋️', 'color: #ff1744; font-size: 20px; font-weight: bold;');
console.log('%cTransform Your Body Into A Masterpiece', 'color: #ff5722; font-size: 14px;');
console.log('%cDesigned by Future Interns | Full Stack Development', 'color: #ff9100; font-size: 12px;');
