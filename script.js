document.addEventListener("DOMContentLoaded", () => {
  // CARREGAMENTO
  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader?.classList.add("hidden");
    }, 400);
  });

  // CABEÇALHO AO ROLAR A PÁGINA
  const header = document.getElementById("header");

  function updateHeader() {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 30);
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  // MENU MOBILE
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  function closeMenu() {
    nav?.classList.remove("active");
    menuToggle?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = nav?.classList.toggle("active");

    menuToggle.classList.toggle("active", !!isOpen);
    menuToggle.setAttribute("aria-expanded", String(!!isOpen));

    document.body.classList.toggle("menu-open", !!isOpen);
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // ANIMAÇÕES AO APARECER NA TELA
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach((item) => {
      observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => {
      item.classList.add("visible");
    });
  }

  // ANO AUTOMÁTICO NO RODAPÉ
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // FORMULÁRIO DE CONTATO PELO WHATSAPP
  const form = document.getElementById("contactForm");

  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.querySelector('[name="name"]')?.value.trim() || "";
    const business = form.querySelector('[name="business"]')?.value.trim() || "";
    const service = form.querySelector('[name="service"]')?.value || "";
    const message = form.querySelector('[name="message"]')?.value.trim() || "";

    const whatsappMessage = `
Olá, RU TECH!

Meu nome é ${name}.
Empresa: ${business || "Não informado"}.
Serviço de interesse: ${service || "Não informado"}.

Mensagem:
${message || "Gostaria de conhecer melhor os serviços."}

Aguardo o contato!
    `.trim();

    const whatsappURL =
      "https://wa.me/5585991359742?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
});
