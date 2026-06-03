// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 1200);

});

// ==========================
// MENU MOBILE
// ==========================

const menuBtn = document.querySelector(".menu-mobile");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll("nav a");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

        const aberto = nav.classList.contains("active");

        menuBtn.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );

        menuBtn.setAttribute(
            "aria-expanded",
            String(aberto)
        );

    });

}

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        nav?.classList.remove("active");
        menuBtn?.setAttribute("aria-expanded", "false");
        menuBtn?.setAttribute("aria-label", "Abrir menu");
    });

});

document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.setAttribute("rel", "noopener noreferrer");
});

// ==========================
// HEADER + BARRA DE PROGRESSO
// ==========================

const progressBar = document.createElement("div");

progressBar.id = "progressBar";

document.body.appendChild(progressBar);

Object.assign(progressBar.style, {

    position: "fixed",
    top: "0",
    left: "0",

    width: "0%",
    height: "4px",

    zIndex: "99999",

    background: "#8b5cf6",

    boxShadow: "0 0 15px #8b5cf6"

});

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (header) {

        header.style.background = window.scrollY > 50
            ? "rgba(15,15,23,.95)"
            : "rgba(15,15,23,.75)";

    }

    const alturaTotal =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progresso =
        alturaTotal > 0
            ? (document.documentElement.scrollTop / alturaTotal) * 100
            : 0;

    progressBar.style.width = `${progresso}%`;

    document.querySelectorAll("main section[id]").forEach(section => {

        const rect = section.getBoundingClientRect();
        const link = document.querySelector(`nav a[href="#${section.id}"]`);

        if (!link) return;

        link.classList.toggle(
            "active",
            rect.top <= 130 && rect.bottom >= 130
        );

    });

});

// ==========================
// SCROLL REVEAL
// ==========================

if (typeof ScrollReveal !== "undefined") {

    const sr = ScrollReveal({

        distance: "60px",
        duration: 1400,
        reset: false

    });

    sr.reveal(".home-text", {
        origin: "left"
    });

    sr.reveal(".sobre-container", {
        origin: "bottom"
    });

    sr.reveal(".project-card", {
        interval: 150
    });

    sr.reveal(".timeline-item", {
        interval: 150
    });

    sr.reveal(".stat-card", {
        interval: 150
    });

    sr.reveal(".contact-container", {
        origin: "bottom"
    });

}

// ==========================
// GSAP
// ==========================

if (typeof gsap !== "undefined") {

    gsap.from(
        ".home-text span, .home-text h1, .home-text h2, .home-text p, .home-buttons, .social-links",
        {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: .15
        }
    );

}

// ==========================
// MODAL DOS VÍDEOS
// ==========================

const modal = document.getElementById("videoModal");
const projectVideo = document.getElementById("projectVideo");
const closeBtn = document.querySelector(".close");

function fecharModal() {

    if (!modal || !projectVideo) return;

    modal.style.display = "none";
    document.body.classList.remove("modal-open");

    modal.setAttribute(
        "aria-hidden",
        "true"
    );

    projectVideo.pause();
    projectVideo.currentTime = 0;

    projectVideo.removeAttribute("src");

}

document.querySelectorAll(".video-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        const videoPath =
            btn.getAttribute("data-video");

        if (!videoPath) return;

        projectVideo.src = videoPath;

        projectVideo.load();

        modal.style.display = "flex";
        document.body.classList.add("modal-open");

        modal.setAttribute(
            "aria-hidden",
            "false"
        );

        projectVideo.play().catch(() => { });

    });

});

closeBtn?.addEventListener(
    "click",
    fecharModal
);

window.addEventListener("click", (e) => {

    if (e.target === modal) {
        fecharModal();
    }

});

window.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {
        fecharModal();
    }

});

// ==========================
// BOTÃO VOLTAR AO TOPO
// ==========================

const scrollBtn =
    document.getElementById("scrollTopBtn");

if (scrollBtn) {

    window.addEventListener("scroll", () => {

        scrollBtn.style.display =
            window.scrollY > 500
                ? "flex"
                : "none";

    });

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ==========================
// CONTADORES ANIMADOS
// ==========================

const statsNumbers =
    document.querySelectorAll(
        ".stat-card h3[data-target]"
    );

let statsAnimated = false;

function iniciarContadores() {

    statsNumbers.forEach(stat => {

        const valorFinal =
            Number(stat.dataset.target);

        const sufixo =
            stat.dataset.suffix || "";

        let atual = 0;

        const incremento =
            Math.max(
                1,
                Math.ceil(valorFinal / 40)
            );

        const contador = setInterval(() => {

            atual += incremento;

            if (atual >= valorFinal) {

                stat.textContent =
                    `${valorFinal}${sufixo}`;

                clearInterval(contador);

                return;

            }

            stat.textContent =
                `${atual}${sufixo}`;

        }, 30);

    });

}

window.addEventListener("scroll", () => {

    const statsSection =
        document.getElementById("stats");

    if (!statsSection || statsAnimated) return;

    if (
        statsSection.getBoundingClientRect().top <
        window.innerHeight - 100
    ) {

        iniciarContadores();

        statsAnimated = true;

    }

});

// ==========================
// EFEITO 3D NOS CARDS
// ==========================

document
    .querySelectorAll(".project-card")
    .forEach(card => {

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        card.addEventListener(
            "mousemove",
            event => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                const rotateY =
                    ((x / rect.width) - 0.5) * 12;

                const rotateX =
                    ((y / rect.height) - 0.5) * -12;

                card.style.transform =
                    `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-10px)
                `;

            }
        );

        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    `
                perspective(1000px)
                rotateX(0deg)
                rotateY(0deg)
                translateY(0)
                `;

            }
        );

    });

// ==========================
// FORMULÁRIO DE CONTATO
// ==========================

const contactForm =
    document.getElementById("contactForm");
const formFeedback =
    document.querySelector(".form-feedback");

contactForm?.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const formData =
            new FormData(contactForm);

        const nome =
            encodeURIComponent(
                formData.get("nome") || ""
            );

        const email =
            encodeURIComponent(
                formData.get("email") || ""
            );

        const mensagem =
            encodeURIComponent(
                formData.get("mensagem") || ""
            );

        const assunto =
            encodeURIComponent(
                `Contato pelo Portfólio - ${decodeURIComponent(nome)}`
            );

        const corpo =
            `Nome: ${nome}%0AEmail: ${email}%0A%0AMensagem:%0A${mensagem}`;

        window.location.href =
            `mailto:kevenkayque1@gmail.com?subject=${assunto}&body=${corpo}`;

        contactForm.reset();

        if (formFeedback) {
            formFeedback.textContent =
                "Seu aplicativo de e-mail foi aberto com a mensagem pronta.";
        }

    }
);

// ==========================
// FECHAR MENU AO REDIMENSIONAR
// ==========================

window.addEventListener("resize", () => {

    if (
        window.innerWidth > 900 &&
        nav
    ) {

        nav.classList.remove("active");
        menuBtn?.setAttribute("aria-expanded", "false");
        menuBtn?.setAttribute("aria-label", "Abrir menu");

    }

});

