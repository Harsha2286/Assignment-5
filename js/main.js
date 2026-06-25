document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initNavbar();
    initScrollReveal();
    initCounterAnimation();
    initCursorGlow();
    initHeroParticles();
    setActiveNavLink();
});

function initPreloader() {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;

    window.addEventListener("load", () => {
        setTimeout(() => preloader.classList.add("hidden"), 400);
    });

    setTimeout(() => preloader.classList.add("hidden"), 3000);
}

function initNavbar() {
    const toggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (toggle && navLinks) {
        toggle.addEventListener("click", () => {
            toggle.classList.toggle("active");
            navLinks.classList.toggle("open");
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                toggle.classList.remove("active");
                navLinks.classList.remove("open");
            });
        });
    }

    window.addEventListener("scroll", () => {
        const navbar = document.querySelector(".navbar");
        if (navbar) {
            navbar.style.boxShadow = window.scrollY > 50
                ? "0 4px 30px rgba(0,0,0,0.3)"
                : "none";
        }
    });
}

function setActiveNavLink() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach((link) => {
        const href = link.getAttribute("href");
        if (href === currentPage || (currentPage === "" && href === "index.html")) {
            link.classList.add("active");
        }
    });
}

function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .service-card, .mv-card, .team-card, .value-item");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add("visible"), index * 80);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => {
        if (!el.classList.contains("reveal") && !el.classList.contains("reveal-left") && !el.classList.contains("reveal-right")) {
            el.classList.add("reveal");
        }
        observer.observe(el);
    });
}

function initCounterAnimation() {
    const counters = document.querySelectorAll("[data-count]");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || "";
    const duration = 2000;
    const start = performance.now();

    function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
}

function initCursorGlow() {
    if (window.matchMedia("(max-width: 768px)").matches) return;

    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);

    document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX - 18 + "px";
        glow.style.top = e.clientY - 18 + "px";
    });
}

function initHeroParticles() {
    const container = document.querySelector(".hero-particles");
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration = 8 + Math.random() * 12 + "s";
        particle.style.animationDelay = Math.random() * 8 + "s";
        particle.style.width = particle.style.height = 4 + Math.random() * 8 + "px";
        container.appendChild(particle);
    }
}

function typeWriter(element, text, speed = 50) {
    if (!element) return;
    let i = 0;
    element.textContent = "";

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

window.EditkaroMain = { typeWriter };
