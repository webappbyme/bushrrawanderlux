// script.js - WanderLux Travel Agency - Complete Interactive Features

document.addEventListener('DOMContentLoaded', () => {
    
    // ==================== MOBILE MENU TOGGLE ====================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }

    // ==================== HERO SLIDER ====================
    let slides = document.querySelectorAll('.slide');
    let prevBtn = document.getElementById('prevBtn');
    let nextBtn = document.getElementById('nextBtn');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        if (!slides.length) return;
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        if (slideInterval) clearInterval(slideInterval);
    }

    if (slides.length && prevBtn && nextBtn) {
        showSlide(0);
        startAutoSlide();
        prevBtn.addEventListener('click', () => {
            stopAutoSlide();
            showSlide(currentSlide - 1);
            startAutoSlide();
        });
        nextBtn.addEventListener('click', () => {
            stopAutoSlide();
            showSlide(currentSlide + 1);
            startAutoSlide();
        });
    }

    // ==================== SCROLL REVEAL ANIMATION ====================
    const reveals = document.querySelectorAll('.reveal');
    
    function revealOnScroll() {
        for (let el of reveals) {
            const windowHeight = window.innerHeight;
            const revealTop = el.getBoundingClientRect().top;
            const revealPoint = 120;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        }
    }
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // ==================== TRIP COST CALCULATOR ====================
    const calculateBtn = document.getElementById('calculateBtn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', () => {
            const destination = document.getElementById('destination').value;
            let travellers = parseInt(document.getElementById('travellers').value) || 1;
            let days = parseInt(document.getElementById('days').value) || 1;
            
            // Get selected travel style from radio buttons
            let styleValue = 'standard';
            const radioButtons = document.querySelectorAll('input[name="style"]');
            for (let radio of radioButtons) {
                if (radio.checked) {
                    styleValue = radio.value;
                    break;
                }
            }
            
            if (travellers < 1) travellers = 1;
            if (days < 1) days = 1;
            
            const baseDaily = 100;
            let multiplier = 1;
            let styleName = 'Budget';
            
            if (styleValue === 'standard') {
                multiplier = 1.5;
                styleName = 'Standard';
            } else if (styleValue === 'luxury') {
                multiplier = 2;
                styleName = 'Luxury';
            } else {
                multiplier = 1;
                styleName = 'Budget';
            }
            
            const totalCost = baseDaily * travellers * days * multiplier;
            const resultDiv = document.getElementById('resultDisplay');
            const resultText = document.getElementById('resultText');
            
            if (resultText) {
                resultText.innerHTML = `Estimated cost for ${travellers} traveller${travellers > 1 ? 's' : ''} to ${destination} for ${days} day${days > 1 ? 's' : ''}: <strong>$${totalCost.toLocaleString()}</strong> (${styleName} Package)`;
            } else if (resultDiv) {
                resultDiv.innerHTML = `<i class="fas fa-dollar-sign"></i> Estimated cost for ${travellers} traveller${travellers > 1 ? 's' : ''} to ${destination} for ${days} day${days > 1 ? 's' : ''}: <strong>$${totalCost.toLocaleString()}</strong> (${styleName} Package)`;
            }
        });
    }

    // ==================== APPOINTMENT FORM VALIDATION ====================
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name')?.value.trim();
            const email = document.getElementById('email')?.value.trim();
            const phone = document.getElementById('phone')?.value.trim();
            const prefDate = document.getElementById('prefDate')?.value;
            const feedback = document.getElementById('formFeedback');
            
            if (!name || !email || !phone || !prefDate) {
                feedback.innerHTML = '<span style="color:#e76f51;">❌ Please fill in all required fields marked with *</span>';
                return;
            }
            
            const emailPattern = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
            if (!emailPattern.test(email)) {
                feedback.innerHTML = '<span style="color:#e76f51;">❌ Please enter a valid email address</span>';
                return;
            }
            
            const phonePattern = /^[\+\d\s\-\(\)]{8,}$/;
            if (!phonePattern.test(phone) || phone.length < 8) {
                feedback.innerHTML = '<span style="color:#e76f51;">❌ Please enter a valid phone number (minimum 8 digits)</span>';
                return;
            }
            
            feedback.innerHTML = '<span style="color:#2ecc71;">✓ Appointment request submitted successfully! Our travel expert will contact you within 24 hours.</span>';
            appointmentForm.reset();
        });
    }

    // ==================== CONTACT FORM VALIDATION ====================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contactName')?.value.trim();
            const email = document.getElementById('contactEmail')?.value.trim();
            const message = document.getElementById('contactMsg')?.value.trim();
            const feedbackDiv = document.getElementById('contactFeedback');
            
            if (!name || !email || !message) {
                feedbackDiv.innerHTML = '<span style="color:#e76f51;">❌ Please fill in Name, Email, and Message fields</span>';
                return;
            }
            
            const emailPattern = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
            if (!emailPattern.test(email)) {
                feedbackDiv.innerHTML = '<span style="color:#e76f51;">❌ Please enter a valid email address</span>';
                return;
            }
            
            if (message.length < 10) {
                feedbackDiv.innerHTML = '<span style="color:#e76f51;">❌ Message must be at least 10 characters</span>';
                return;
            }
            
            feedbackDiv.innerHTML = '<span style="color:#2ecc71;">✓ Message sent successfully! We\'ll get back to you within 24 hours.</span>';
            contactForm.reset();
        });
    }

    // ==================== ACTIVE NAVIGATION HIGHLIGHT ====================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksAll = document.querySelectorAll('.nav-links a');
    navLinksAll.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else if (currentPage === '' && linkPage === 'index.html') {
            link.classList.add('active');
        }
    });
});