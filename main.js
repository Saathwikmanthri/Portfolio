// Intersection Observer for scroll entrance animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate').forEach(el => {
    observer.observe(el);
});

// Smooth scrolling for navigation anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(15, 7, 12, 0.95)';
        nav.style.borderBottom = '1px solid rgba(255, 105, 180, 0.3)';
    } else {
        nav.style.background = 'rgba(15, 7, 12, 0.85)';
        nav.style.borderBottom = '1px solid rgba(255, 105, 180, 0.2)';
    }
});

// Certification Lightbox Gallery
let currentCertIndex = 0;
const certCards = document.querySelectorAll('.cert-card');
const certModal = document.getElementById('cert-modal');
const modalImg = document.getElementById('modal-img');
const modalCaption = document.getElementById('modal-caption');

window.openCertModal = function(index) {
    if (window.isGravityOn) return; // Google Space: Click doesn't zoom/modal
    currentCertIndex = index;
    updateModalContent();
    if(certModal) {
        certModal.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    }
}

window.closeCertModal = function() {
    if(certModal) {
        certModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

window.changeCert = function(step, event) {
    if(event) event.stopPropagation();
    currentCertIndex += step;
    if (currentCertIndex >= certCards.length) currentCertIndex = 0;
    if (currentCertIndex < 0) currentCertIndex = certCards.length - 1;
    updateModalContent();
}

function updateModalContent() {
    const card = certCards[currentCertIndex];
    if(card && modalImg && modalCaption) {
        const img = card.querySelector('.cert-img-wrapper img');
        const title = card.querySelector('.cert-content h3');
        const institution = card.querySelector('.fas.fa-certificate + span');
        const dateSpan = card.querySelector('.cert-content > div:last-child span');
        
        if(img) modalImg.src = img.src;
        if(title) {
            const instText = institution ? institution.innerText : '';
            const dateText = dateSpan ? dateSpan.innerText : '';
            const titleText = title.innerText;

            modalCaption.innerHTML = `
                <div style="font-size: 0.8rem; letter-spacing: 1px; color: var(--accent-primary); margin-bottom: 0.5rem; text-transform: uppercase; font-weight: 700;">
                    ${instText}
                </div>
                <div style="font-size: 1.3rem; color: #fff; font-weight: 800; margin-bottom: 0.5rem; text-transform: none;">
                    ${titleText}
                </div>
                <div style="font-size: 0.85rem; color: var(--text-sec); font-weight: 600;">
                    ISSUED: <span style="color: #fff;">${dateText}</span>
                </div>
            `;
        }
    }
}

// Close modal on outside click
if(certModal) {
    certModal.addEventListener('click', function(e) {
        if(e.target === certModal) {
            closeCertModal();
        }
    });
}

// Comet Trail Cursor Effect
const cursor = document.getElementById("cursor");
const cursorBlur = document.getElementById("cursor-blur");
const cursorParticles = [];
const particleCount = 20;

function createCursorParticle(x, y) {
    const p = document.createElement('div');
    p.className = 'cursor-particle';
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    
    // Random velocity
    const vx = (Math.random() - 0.5) * 2;
    const vy = (Math.random() - 0.5) * 2;
    
    document.body.appendChild(p);
    
    cursorParticles.push({
        el: p,
        x: x,
        y: y,
        vx: vx,
        vy: vy,
        life: 1.0,
        decay: 0.02 + Math.random() * 0.02
    });
}

function updateCursorParticles() {
    for (let i = cursorParticles.length - 1; i >= 0; i--) {
        const p = cursorParticles[i];
        p.life -= p.decay;
        
        if (p.life <= 0) {
            p.el.remove();
            cursorParticles.splice(i, 1);
            continue;
        }
        
        p.x += p.vx;
        p.y += p.vy;
        p.el.style.left = p.x + 'px';
        p.el.style.top = p.y + 'px';
        p.el.style.opacity = p.life;
        p.el.style.transform = `scale(${p.life})`;
    }
    requestAnimationFrame(updateCursorParticles);
}

updateCursorParticles();

// Parallax Interaction for Background
const fujiBg = document.querySelector(".fuji-bg-img");
const fujiSun = document.querySelector(".fuji-sun");
let centerX = window.innerWidth / 2;
let centerY = window.innerHeight / 2;

window.addEventListener('resize', () => {
    centerX = window.innerWidth / 2;
    centerY = window.innerHeight / 2;
});

function updateParallax(e) {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const dx = (mouseX - centerX) / centerX;
    const dy = (mouseY - centerY) / centerY;

    if (fujiBg) {
        // Subtle drift for Mount Fuji (depth 12)
        fujiBg.style.transform = `translate3d(${-dx * 12}px, ${-dy * 6}px, 0)`;
    }
    if (fujiSun) {
        // Sun moves in parallax (depth 24)
        fujiSun.style.transform = `translate3d(calc(-50% - ${dx * 24}px), calc(-50% - ${dy * 12}px), 0)`;
    }

    // Parallax for Crests (Kamon)
    const planets = document.querySelectorAll(".planet");
    planets.forEach(planet => {
        const depth = parseFloat(planet.getAttribute('data-depth')) || 20;
        const translateX = -dx * depth;
        const translateY = -dy * depth;
        planet.style.transform = `translate3d(${translateX}px, ${translateY}px, 0)`;
    });

    // Cursor Follow
    if(cursor) {
        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";
    }
    if(cursorBlur) {
        setTimeout(() => {
            cursorBlur.style.left = mouseX + "px";
            cursorBlur.style.top = mouseY + "px";
        }, 80);
    }
}

window.addEventListener("mousemove", (e) => {
    updateParallax(e);
    
    // Throttle DOM creation for particle trails
    if (Math.random() > 0.85) {
        createCursorParticle(e.clientX, e.clientY);
    }
});

// Add hover states to interactive nodes
function addHoverHandlers() {
    const hoverables = document.querySelectorAll("a, .btn, .contact-link-card, .cert-img-wrapper, .card, button");
    hoverables.forEach(el => {
        el.addEventListener("mouseenter", () => {
            if (cursor) cursor.classList.add("grow");
        });
        el.addEventListener("mouseleave", () => {
            if (cursor) cursor.classList.remove("grow");
        });
    });
}

// Scroll Progress Bar
const scrollProgress = document.getElementById("scroll-progress");
window.addEventListener('scroll', () => {
    if(scrollProgress) {
        const scrollPx = document.documentElement.scrollTop;
        const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = `${(scrollPx / winHeightPx) * 100}%`;
        scrollProgress.style.width = scrolled;
    }
});

// Initialize Handlers
document.addEventListener('DOMContentLoaded', () => {
    addHoverHandlers();
    
    // Vanilla Tilt
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".card"), {
            max: 5,
            speed: 400,
            glare: true,
            "max-glare": 0.1,
            scale: 1.02
        });
    }
});
