// Aguarda GSAP estar disponível (carregado com defer)
window.addEventListener('load', () => {

    if (typeof gsap === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // ── INITIAL HERO ANIMATION ──
    const heroTl = gsap.timeline();

    heroTl.from('.hero-media img', {
        scale: 1.3,
        duration: 2.5,
        ease: "power2.out"
    })
    .to('.hero .reveal', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out"
    }, "-=1.5");

    // ── SCROLL REVEALS ──
    document.querySelectorAll('.reveal').forEach((el) => {
        if (el.closest('.hero')) return;

        gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 88%",
                toggleActions: "play none none none"
            }
        });
    });

    // ── IMAGE MASK PARALLAX ──
    document.querySelectorAll('.mask-reveal').forEach(mask => {
        const img = mask.querySelector('img');
        if (!img) return;

        gsap.from(img, {
            scale: 1.4,
            scrollTrigger: {
                trigger: mask,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5
            }
        });
    });

    // ── HERO PARALLAX ──
    gsap.to('.hero-media img', {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // ── SMOOTH SCROLL ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ── FORM HANDLING ──
    const form = document.getElementById('leadForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput  = document.getElementById('inputName');
        const phoneInput = document.getElementById('inputPhone');
        const emailInput = document.getElementById('inputEmail');
        const submitBtn  = document.getElementById('submitBtn');
        const btnLabel   = submitBtn.querySelector('.btn-label');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        const successMsg = document.getElementById('formSuccess');

        // Validação mínima
        if (!nameInput.value.trim() || !phoneInput.value.trim()) {
            gsap.to([nameInput, phoneInput].filter(i => !i.value.trim()), {
                x: [-6, 6, -4, 4, 0],
                duration: 0.4,
                ease: "power1.inOut"
            });
            return;
        }

        // Estado de loading
        btnLabel.hidden  = true;
        btnLoading.hidden = false;
        submitBtn.disabled = true;

        const message = `Olá Ricardo! Vi a proposta do Coast 27 e gostaria de mais informações exclusivas sobre o pré-lançamento.\n\nNome: ${nameInput.value}\nWhatsApp: ${phoneInput.value}\nE-mail: ${emailInput.value || 'Não informado'}`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/5547992762282?text=${encodedMessage}`;

        // Pequeno delay para feedback visual
        setTimeout(() => {
            // Mostra sucesso
            btnLabel.hidden  = false;
            btnLoading.hidden = true;
            submitBtn.disabled = false;
            successMsg.hidden = false;

            // Abre WhatsApp
            window.open(whatsappUrl, '_blank');

            // Reseta o form depois de 4s
            setTimeout(() => {
                form.reset();
                successMsg.hidden = true;
            }, 4000);
        }, 800);
    });

});
