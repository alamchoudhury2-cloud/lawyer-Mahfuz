/* ==========================================================================
   ADVOCATE MAHFUZ ALAM CHOWDHURY - PORTFOLIO INTERACTION ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // 1. THEME SWITCHING SYSTEM (Ivory Cream vs. Deep Midnight Navy)
    // ----------------------------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('mahfuz-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', targetTheme);
        localStorage.setItem('mahfuz-theme', targetTheme);
        
        // Re-init canvas colors
        if (typeof initOrbits === 'function') {
            initOrbits();
        }
    });

    // ----------------------------------------------------------------------
    // 2. MOBILE SIDE MENU DRAWER
    // ----------------------------------------------------------------------
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMobileMenu = () => {
        hamburgerBtn.classList.toggle('open');
        mobileDrawer.classList.toggle('open');
    };

    hamburgerBtn.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileDrawer.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });

    // ----------------------------------------------------------------------
    // 3. STATELY LAGGING CUSTOM GOLD CURSOR
    // ----------------------------------------------------------------------
    const cursorDot = document.getElementById('js-cursor-dot');
    const cursorOutline = document.getElementById('js-cursor-outline');

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;
    const lerpSpeed = 0.14; 

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });

    const updateCursor = () => {
        outlineX += (mouseX - outlineX) * lerpSpeed;
        outlineY += (mouseY - outlineY) * lerpSpeed;

        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;

        requestAnimationFrame(updateCursor);
    };
    requestAnimationFrame(updateCursor);

    // Expand cursor outline on active elements
    const hoverElements = document.querySelectorAll('a, button, .magnetic, .filter-btn, select, input, textarea');
    hoverElements.forEach(elem => {
        elem.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-active');
        });
        elem.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-active');
        });
    });

    // Hide custom cursor when leaving viewport
    document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity = '0';
        cursorOutline.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursorDot.style.opacity = '1';
        cursorOutline.style.opacity = '1';
    });

    // ----------------------------------------------------------------------
    // 4. GOLDEN ORBITING PARTICLES BACKDROP
    // ----------------------------------------------------------------------
    const canvas = document.getElementById('legal-orbits-canvas');
    const ctx = canvas.getContext('2d');

    let orbits = [];
    const orbitCount = 55;
    const connectMaxDistance = 140;
    let mouse = { x: null, y: null, radius: 180 };

    const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initOrbits();
    };

    class GoldParticle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.45; 
            this.vy = (Math.random() - 0.5) * 0.45;
            this.size = Math.random() * 1.5 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce boundaries
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

            // Subtle magnetic pull
            if (mouse.x !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius) {
                    const pull = (mouse.radius - dist) / mouse.radius;
                    this.x += (dx / dist) * pull * 0.5;
                    this.y += (dy / dist) * pull * 0.5;
                }
            }
        }

        draw() {
            const isDark = htmlElement.getAttribute('data-theme') === 'dark';
            ctx.fillStyle = isDark ? 'rgba(197, 168, 128, 0.45)' : 'rgba(197, 168, 128, 0.6)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initOrbits() {
        orbits = [];
        for (let i = 0; i < orbitCount; i++) {
            orbits.push(new GoldParticle());
        }
    }

    function animateOrbits() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        orbits.forEach(orb => {
            orb.update();
            orb.draw();
        });

        // Linkages
        const isDark = htmlElement.getAttribute('data-theme') === 'dark';
        const strokeColor = isDark ? '197, 168, 128' : '170, 140, 100';

        for (let i = 0; i < orbits.length; i++) {
            for (let j = i + 1; j < orbits.length; j++) {
                const dx = orbits[i].x - orbits[j].x;
                const dy = orbits[i].y - orbits[j].y;
                const distance = Math.hypot(dx, dy);

                if (distance < connectMaxDistance) {
                    const opacity = (connectMaxDistance - distance) / connectMaxDistance * 0.08;
                    ctx.strokeStyle = `rgba(${strokeColor}, ${opacity})`;
                    ctx.lineWidth = 0.75;
                    ctx.beginPath();
                    ctx.moveTo(orbits[i].x, orbits[i].y);
                    ctx.lineTo(orbits[j].x, orbits[j].y);
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animateOrbits);
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    handleResize();
    animateOrbits();

    // ----------------------------------------------------------------------
    // 5. MAGNETIC HOVER PHYSICS (Navs & CTA elements)
    // ----------------------------------------------------------------------
    const magneticItems = document.querySelectorAll('.magnetic');

    magneticItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const boundary = item.getBoundingClientRect();
            
            const mouseOffsetX = e.clientX - boundary.left - boundary.width / 2;
            const mouseOffsetY = e.clientY - boundary.top - boundary.height / 2;

            item.style.transform = `translate(${mouseOffsetX * 0.3}px, ${mouseOffsetY * 0.3}px)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translate(0px, 0px)';
        });
    });

    // ----------------------------------------------------------------------
    // 6. 3D CARD TILT EFFECTS
    // ----------------------------------------------------------------------
    const tiltCards = document.querySelectorAll('.tilt-element');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            
            const cursorX = e.clientX - rect.left;
            const cursorY = e.clientY - rect.top;
            
            const ratioX = cursorX / rect.width;
            const ratioY = cursorY / rect.height;

            const tiltFactor = 10; 
            const skewX = (tiltFactor / 2) - (ratioY * tiltFactor);
            const skewY = (ratioX * tiltFactor) - (tiltFactor / 2);

            card.style.transform = `perspective(1000px) rotateX(${skewX}deg) rotateY(${skewY}deg) scale3d(1.02, 1.02, 1.02)`;
            
            card.style.setProperty('--x', `${ratioX * 100}%`);
            card.style.setProperty('--y', `${ratioY * 100}%`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // ----------------------------------------------------------------------
    // 7. SCROLL INTERSECTION REVEALS & ACTIVE LINKS
    // ----------------------------------------------------------------------
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const trackScrollNav = () => {
        let activeSecId = '';

        sections.forEach(sec => {
            const scrollYPos = window.scrollY;
            const secOffset = sec.offsetTop - 180;
            const secHeight = sec.offsetHeight;
            const secId = sec.getAttribute('id');

            if (scrollYPos >= secOffset && scrollYPos < secOffset + secHeight) {
                activeSecId = secId;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${activeSecId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', trackScrollNav);

    // ----------------------------------------------------------------------
    // 8. TYPING SUBTITLE ENGINE (Lawyer Specialties)
    // ----------------------------------------------------------------------
    const typewriter = document.getElementById('typewriter');
    const legalSpecialties = [
        "Criminal Defense Advocacy.",
        "Civil & Commercial Dispute Resolves.",
        "Tribunal Citizenship Adjudications.",
        "Corporate Counsel & Pleadings."
    ];
    
    let specialtyIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    const cycleTypewriter = () => {
        const text = legalSpecialties[specialtyIdx];

        if (isDeleting) {
            typewriter.textContent = text.substring(0, charIdx - 1);
            charIdx--;
            typeSpeed = 40; 
        } else {
            typewriter.textContent = text.substring(0, charIdx + 1);
            charIdx++;
            typeSpeed = 80;
        }

        if (!isDeleting && charIdx === text.length) {
            isDeleting = true;
            typeSpeed = 2200; 
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            specialtyIdx = (specialtyIdx + 1) % legalSpecialties.length;
            typeSpeed = 400;
        }

        setTimeout(cycleTypewriter, typeSpeed);
    };

    setTimeout(cycleTypewriter, 1000);

    // ----------------------------------------------------------------------
    // 9. PRESTIGIOUS CONSULTATION SCHEDULER SUBMIT
    // ----------------------------------------------------------------------
    const consultationForm = document.getElementById('consultation-form');
    const submitBtn = document.getElementById('btn-submit-consultation');
    const statusMsg = document.getElementById('booking-status');

    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            submitBtn.disabled = true;
            submitBtn.innerHTML = `Initiating Conflict Check... <span class="legal-cursor-dot" style="display:inline-block; width:5px; height:5px; background-color:var(--bg-base); animation: cursorBlink 0.5s infinite;"></span>`;

            setTimeout(() => {
                statusMsg.className = "form-status-msg success";
                statusMsg.innerHTML = `⚜ Legal advisory request logged. A conflict assessment has been successfully initialized. An secure response has been dispatched to ${document.getElementById('client-email').value}.`;
                
                consultationForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = `Submit Legal Request <svg class="btn-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`;
                
                setTimeout(() => {
                    statusMsg.style.opacity = '0';
                    setTimeout(() => {
                        statusMsg.style.display = 'none';
                        statusMsg.style.opacity = '1';
                    }, 400);
                }, 7500);

            }, 2000);
        });
    }

});
