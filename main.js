const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next-btn');
const prevButton = document.querySelector('.prev-btn');
const dotsNav = document.querySelector('.carousel-nav');
const dots = Array.from(dotsNav.children);

const moveToSlide = (track, currentSlide, targetSlide, targetIndex) => {
    track.style.transform = `translateX(-${targetIndex * 100}%)`;
    currentSlide.classList.remove('current-slide');
    targetSlide.classList.add('current-slide');
}

const updateDots = (currentDot, targetDot) => {
    currentDot.classList.remove('current-indicator');
    targetDot.classList.add('current-indicator');
}


nextButton.addEventListener('click', e => {
    const currentSlide = track.querySelector('.current-slide');
    const nextSlide = currentSlide.nextElementSibling;
    const currentDot = dotsNav.querySelector('.current-indicator');
    const nextDot = currentDot.nextElementSibling;

    if (!nextSlide) return; 

    const targetIndex = slides.findIndex(slide => slide === nextSlide);
    
    moveToSlide(track, currentSlide, nextSlide, targetIndex);
    updateDots(currentDot, nextDot);
});

prevButton.addEventListener('click', e => {
    const currentSlide = track.querySelector('.current-slide');
    const prevSlide = currentSlide.previousElementSibling;
    const currentDot = dotsNav.querySelector('.current-indicator');
    const prevDot = currentDot.previousElementSibling;

    if (!prevSlide) return; 

    const targetIndex = slides.findIndex(slide => slide === prevSlide);
    
    moveToSlide(track, currentSlide, prevSlide, targetIndex);
    updateDots(currentDot, prevDot);
});

dotsNav.addEventListener('click', e => {
    const targetDot = e.target.closest('button');
    if (!targetDot) return;

    const currentSlide = track.querySelector('.current-slide');
    const currentDot = dotsNav.querySelector('.current-indicator');
    const targetIndex = dots.findIndex(dot => dot === targetDot);
    const targetSlide = slides[targetIndex];

    moveToSlide(track, currentSlide, targetSlide, targetIndex);
    updateDots(currentDot, targetDot);
});

const cookieBanner = document.getElementById('cookie-banner');
const acceptBtn = document.getElementById('accept-cookies');
const declineBtn = document.getElementById('decline-cookies');

 if (!localStorage.getItem('cookieConsent')) {
    setTimeout(() => {
        cookieBanner.classList.add('show');
    }, 1000);
 }

function handleCookieAction(choice) {
    localStorage.setItem('cookieConsent', choice);
    cookieBanner.classList.remove('show');
}

acceptBtn.addEventListener('click', () => handleCookieAction('accepted'));
declineBtn.addEventListener('click', () => handleCookieAction('declined'));

const modal = document.getElementById('quote-modal');
const openModalBtns = document.querySelectorAll('.open-modal-btn'); 
const closeModalBtn = document.getElementById('close-modal');
const quoteForm = document.getElementById('quote-form');

const formContent = document.getElementById('form-content');
const successContent = document.getElementById('success-content');

openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        formContent.style.display = 'block';
        successContent.style.display = 'none';
        modal.classList.add('active');
    });
});

closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
});

const customSelect = document.querySelector('.custom-select');
const selectTrigger = document.querySelector('.custom-select-trigger');
const customOptions = document.querySelectorAll('.custom-option');
const hiddenInput = document.getElementById('service');

selectTrigger.addEventListener('click', () => {
    customSelect.classList.toggle('open');
});

customOptions.forEach(option => {
    option.addEventListener('click', function() {
        selectTrigger.textContent = this.textContent;
        hiddenInput.value = this.getAttribute('data-value');
        
        customOptions.forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
        
        customSelect.classList.remove('open');
    });
});

window.addEventListener('click', function(e) {
    if (!customSelect.contains(e.target)) {
        customSelect.classList.remove('open');
    }
});

function validateForm() {
    let isValid = true;

    document.querySelectorAll('.error-msg').forEach(el => el.innerText = '');
    document.querySelectorAll('.quote-form input').forEach(el => el.classList.remove('invalid'));

    const name = document.getElementById('name');
    if (name.value.trim().length < 2) {
        name.classList.add('invalid');
        document.getElementById('name-error').innerText = "Please enter your name";
        isValid = false;
    }

    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        email.classList.add('invalid');
        document.getElementById('email-error').innerText = "Please enter a valid email";
        isValid = false;
    }

    const phone = document.getElementById('phone');
    const phoneRegex = /^[\d\s\-\+\(\)]{7,20}$/;
    if (!phoneRegex.test(phone.value.trim())) {
        phone.classList.add('invalid');
        document.getElementById('phone-error').innerText = "Please enter a valid phone number";
        isValid = false;
    }

    return isValid;
}

const TELEGRAM_BOT_TOKEN = '8835751150:AAE1zH9xhPglnX_spDp5pdBy7a9J81rG3Q4';
const TELEGRAM_CHAT_ID = '-1003984392849';



quoteForm.addEventListener('submit', async (e) => {
    e.preventDefault(); 
    
    if (!validateForm()) return;

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const messageText = document.getElementById('message').value;

    const text = `
🔥 <b>New Lead from SofaGlow!</b>

👤 <b>Name:</b> ${name}
📧 <b>Email:</b> ${email}
📞 <b>Phone:</b> ${phone}
🧽 <b>Service:</b> ${service}
💬 <b>Message:</b> ${messageText ? messageText : 'No message provided'}
    `;

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const submitBtn = quoteForm.querySelector('.modal-submit');
    const originalBtnText = submitBtn.innerText;
    
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: text,
                parse_mode: 'HTML'
            })
        });

        if (response.ok) {
            formContent.style.display = 'none';
            successContent.style.display = 'block';
            quoteForm.reset(); 
            
            setTimeout(() => {
                modal.classList.remove('active');
            }, 4000);
        } else {
            alert("Oops! Something went wrong.");
        }
    } catch (error) {
        alert("Network error. Please try again.");
    } finally {
        submitBtn.innerText = originalBtnText;
        submitBtn.disabled = false;
    }
});

const burgerMenu = document.getElementById('burger-menu');
const mainNav = document.getElementById('main-nav');
const headerActions = document.getElementById('header-actions');
const navLinks = document.querySelectorAll('.nav-links a');

burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active'); 
    mainNav.classList.toggle('active');
    headerActions.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burgerMenu.classList.remove('active'); 
        mainNav.classList.remove('active');
        headerActions.classList.remove('active');
    });
});