
document.addEventListener('DOMContentLoaded', () => {

    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => preloader.classList.add('is-hidden'), 400);
    });
    // fallback in case 'load' already fired
    setTimeout(() => preloader && preloader.classList.add('is-hidden'), 1800);

    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('vine-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        root.setAttribute('data-theme', savedTheme);
    } else if (prefersDark) {
        root.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('vine-theme', next);
    });

    const header = document.getElementById('siteHeader');
    const backToTop = document.getElementById('backToTop');
    const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 20);
        backToTop.classList.toggle('is-visible', window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    navToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('is-open');
        navToggle.classList.toggle('is-active', isOpen);
        navToggle.setAttribute('aria-expanded', isOpen);
    });
    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('is-open');
            navToggle.classList.remove('is-active');
        });
    });

    const revealEls = document.querySelectorAll('.reveal-up');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    revealEls.forEach(el => revealObserver.observe(el));

    const statNums = document.querySelectorAll('.stat__num');
    const animateCount = (el) => {
        const target = parseInt(el.dataset.count, 10);
        const duration = 1600;
        const start = performance.now();
        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target).toLocaleString();
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target.toLocaleString();
        };
        requestAnimationFrame(step);
    };
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    statNums.forEach(el => statsObserver.observe(el));

    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const alreadyOpen = item.classList.contains('is-open');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('is-open'));
            if (!alreadyOpen) item.classList.add('is-open');
        });
    });

    const track = document.getElementById('testimonialTrack');
    const dotsWrap = document.getElementById('testimonialDots');
    const slides = track ? Array.from(track.children) : [];
    let activeSlide = 0;

    if (slides.length) {
        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            if (i === 0) dot.classList.add('is-active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsWrap.appendChild(dot);
        });

        function goToSlide(i) {
            activeSlide = i;
            track.style.transform = `translateX(-${i * 100}%)`;
            Array.from(dotsWrap.children).forEach((d, idx) => d.classList.toggle('is-active', idx === i));
        }

        let autoSlide = setInterval(() => {
            goToSlide((activeSlide + 1) % slides.length);
        }, 6000);

        dotsWrap.addEventListener('click', () => {
            clearInterval(autoSlide);
            autoSlide = setInterval(() => goToSlide((activeSlide + 1) % slides.length), 6000);
        });
    }

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    document.querySelectorAll('.gallery__item').forEach(item => {
        item.addEventListener('click', () => {
            lightboxImg.src = item.dataset.full;
            lightbox.classList.add('is-active');
        });
    });
    const closeLightbox = () => lightbox.classList.remove('is-active');
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeLightbox(); articleModal.classList.remove('is-active'); } });

    const galleryGrid = document.getElementById('galleryGrid');
    const galleryToggle = document.getElementById('galleryToggle');
    const galleryToggleText = document.getElementById('galleryToggleText');

    galleryToggle.addEventListener('click', () => {
        const expanded = galleryGrid.classList.toggle('is-expanded');
        galleryToggle.setAttribute('aria-expanded', expanded);
        galleryToggleText.textContent = expanded ? 'Show Fewer Photos' : 'View More Photos';
        if (!expanded) {
            galleryGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    const articleModal = document.getElementById('articleModal');
    const articleModalContent = document.getElementById('articleModalContent');
    const articleModalClose = document.getElementById('articleModalClose');

    function openArticle(id) {
        const template = document.getElementById(`article-${id}`);
        if (!template) return;
        articleModalContent.innerHTML = '';
        articleModalContent.appendChild(template.content.cloneNode(true));
        articleModal.classList.add('is-active');
        articleModalContent.scrollTop = 0;
    }
    function closeArticle() {
        articleModal.classList.remove('is-active');
    }

    document.querySelectorAll('.blog-card').forEach(card => {
        card.addEventListener('click', () => openArticle(card.dataset.article));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openArticle(card.dataset.article);
            }
        });
    });
    articleModalClose.addEventListener('click', closeArticle);
    articleModal.addEventListener('click', (e) => { if (e.target === articleModal) closeArticle(); });

    const toast = document.getElementById('toast');
    let toastTimer;
    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
    }

    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thanks for subscribing — welcome to the vine 🌿');
        newsletterForm.reset();
    });

    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast("Message sent — we'll respond within one business day.");
        contactForm.reset();
    });

    const feedbackForm = document.getElementById('feedbackForm');
    const stars = Array.from(document.querySelectorAll('.star-rating .star'));
    const ratingValue = document.getElementById('ratingValue');
    let currentRating = 0;

    function paintStars(value) {
        stars.forEach(star => {
            star.classList.toggle('is-filled', Number(star.dataset.value) <= value);
        });
    }

    stars.forEach(star => {
        star.addEventListener('click', () => {
            currentRating = Number(star.dataset.value);
            ratingValue.value = currentRating;
            paintStars(currentRating);
        });
        star.addEventListener('mouseenter', () => paintStars(Number(star.dataset.value)));
    });
    document.getElementById('starRating').addEventListener('mouseleave', () => paintStars(currentRating));

    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (currentRating === 0) {
            showToast('Please select a star rating before submitting.');
            return;
        }
        showToast('Thank you for your feedback — it helps us grow 🌿');
        feedbackForm.reset();
        currentRating = 0;
        ratingValue.value = 0;
        paintStars(0);
    });


    const bookingForm = document.getElementById('bookingForm');
    const steps = Array.from(document.querySelectorAll('.booking__step'));
    const progressSteps = Array.from(document.querySelectorAll('.progress-step'));
    let currentStep = 1;

    function setStep(n) {
        currentStep = n;
        steps.forEach(step => step.classList.toggle('is-active', Number(step.dataset.step) === n));
        progressSteps.forEach(ps => {
            const stepNum = Number(ps.dataset.step);
            ps.classList.toggle('is-active', stepNum === n);
            ps.classList.toggle('is-done', stepNum < n);
        });
    }

    function validateStep(stepEl) {
        const fields = stepEl.querySelectorAll('input[required], select[required], textarea[required]');
        let valid = true;
        fields.forEach(f => {
            if (!f.value.trim()) {
                valid = false;
                f.style.borderColor = '#e07a7a';
            } else {
                f.style.borderColor = '';
            }
        });
        return valid;
    }

    bookingForm.addEventListener('click', (e) => {
        if (e.target.matches('[data-next]')) {
            const activeStepEl = steps.find(s => s.classList.contains('is-active'));
            if (!validateStep(activeStepEl)) {
                showToast('Please fill in the required fields.');
                return;
            }
            setStep(Math.min(currentStep + 1, steps.length));
        }
        if (e.target.matches('[data-prev]')) {
            setStep(Math.max(currentStep - 1, 1));
        }
    });

    const cardFields = document.getElementById('cardFields');
    document.querySelectorAll('input[name="payMethod"]').forEach(radio => {
        radio.addEventListener('change', () => {
            cardFields.style.display = radio.value === 'card' && radio.checked ? 'grid' : cardFields.style.display;
            if (radio.checked) cardFields.style.display = radio.value === 'card' ? 'grid' : 'none';
        });
    });

    const card3d = document.getElementById('card3d');
    const cardNameInput = document.getElementById('cardName');
    const cardNumberInput = document.getElementById('cardNumber');
    const cardExpiryInput = document.getElementById('cardExpiry');
    const cardCvcInput = document.getElementById('cardCvc');

    const previewNumber = document.getElementById('cardPreviewNumber');
    const previewName = document.getElementById('cardPreviewName');
    const previewExpiry = document.getElementById('cardPreviewExpiry');
    const previewCvc = document.getElementById('cardPreviewCvc');

    cardNumberInput.addEventListener('input', () => {
        let digits = cardNumberInput.value.replace(/\D/g, '').slice(0, 16);
        cardNumberInput.value = digits.replace(/(.{4})/g, '$1 ').trim();
        previewNumber.textContent = digits.length
            ? digits.replace(/(.{4})/g, '$1 ').trim().padEnd(19, '•').slice(0, 19)
            : '•••• •••• •••• ••••';
    });

    cardNameInput.addEventListener('input', () => {
        previewName.textContent = cardNameInput.value.trim() ? cardNameInput.value.toUpperCase() : 'YOUR NAME';
    });

    cardExpiryInput.addEventListener('input', () => {
        let v = cardExpiryInput.value.replace(/\D/g, '').slice(0, 4);
        if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
        cardExpiryInput.value = v;
        previewExpiry.textContent = v || 'MM/YY';
    });

    cardCvcInput.addEventListener('input', () => {
        const v = cardCvcInput.value.replace(/\D/g, '').slice(0, 3);
        cardCvcInput.value = v;
        previewCvc.textContent = v ? v.padEnd(3, '•') : '•••';
    });
    cardCvcInput.addEventListener('focus', () => card3d.classList.add('is-flipped'));
    cardCvcInput.addEventListener('blur', () => card3d.classList.remove('is-flipped'));

    /* ---- Confirm booking ---- */
    const confirmModal = document.getElementById('confirmModal');
    const confirmModalText = document.getElementById('confirmModalText');
    const closeConfirmModal = document.getElementById('closeConfirmModal');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const activeStepEl = steps.find(s => s.classList.contains('is-active'));
        if (!validateStep(activeStepEl)) {
            showToast('Please complete the required fields.');
            return;
        }

        const name = document.getElementById('fullName').value || 'there';
        const dept = document.getElementById('department').value || 'our clinic';
        const date = document.getElementById('apptDate').value;
        const time = document.getElementById('apptTime').value;

        confirmModalText.textContent = `Thanks, ${name}! Your ${dept} appointment${date ? ' on ' + date : ''}${time ? ' at ' + time : ''} is confirmed. A receipt has been sent to your email.`;
        confirmModal.classList.add('is-active');
    });

    closeConfirmModal.addEventListener('click', () => {
        confirmModal.classList.remove('is-active');
        bookingForm.reset();
        previewNumber.textContent = '•••• •••• •••• ••••';
        previewName.textContent = 'YOUR NAME';
        previewExpiry.textContent = 'MM/YY';
        previewCvc.textContent = '•••';
        setStep(1);
    });
    confirmModal.addEventListener('click', (e) => {
        if (e.target === confirmModal) confirmModal.classList.remove('is-active');
    });

    /* ---- Minimum date = today ---- */
    const apptDate = document.getElementById('apptDate');
    if (apptDate) apptDate.min = new Date().toISOString().split('T')[0];

    document.getElementById('year').textContent = new Date().getFullYear();

});