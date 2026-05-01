gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    
    // ── INITIAL ANIMATION ──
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
    document.querySelectorAll('.reveal').forEach((el, index) => {
        if (el.closest('.hero')) return; // Skip hero elements already animated

        gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none none"
            }
        });
    });

    // ── IMAGE MASK REVEALS ──
    document.querySelectorAll('.mask-reveal').forEach(mask => {
        const img = mask.querySelector('img');
        
        gsap.from(img, {
            scale: 1.5,
            scrollTrigger: {
                trigger: mask,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // ── PARALLAX ELEMENTS ──
    gsap.to('.hero-media img', {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // ── FORM HANDLING ──
    const form = document.getElementById('leadForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const inputs = form.querySelectorAll('input');
            const name = inputs[0].value;
            const phone = inputs[1].value;
            const email = inputs[2].value;
            
            const message = `Olá Ricardo! Vi a nova proposta editorial do Coast 27 e gostaria de mais informações exclusivas sobre o pré-lançamento.\n\nNome: ${name}\nWhatsApp: ${phone}\nE-mail: ${email}`;
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/5547992762282?text=${encodedMessage}`;
            
            window.open(whatsappUrl, '_blank');
            alert('Sua solicitação de acesso foi enviada. Redirecionando para o WhatsApp do Ricardo...');
        });
    }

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
});
