(() => {
  const body = document.body;
  const menu = document.querySelector(".menu");

  // Menu responsivo
  const fecharMenu = () => menu.classList.remove("aberto");
  document.querySelector(".btn-menu").addEventListener("click", () => menu.classList.add("aberto"));
  document.querySelector(".btn-close").addEventListener("click", fecharMenu);
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", fecharMenu));

  // Botão "voltar ao topo"
  const scrollTop = document.querySelector(".scrollTop");
  const atualizarScrollTop = () => scrollTop.classList.toggle("visivel", window.scrollY > 500);
  window.addEventListener("scroll", atualizarScrollTop, { passive: true });
  atualizarScrollTop();
  scrollTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Máquina de escrever
  const typeWrite = (elemento) => {
    const letras = elemento.textContent.split("");
    elemento.textContent = "";
    letras.forEach((letra, i) => {
      setTimeout(() => {
        elemento.textContent += letra;
      }, 80 * i);
    });
  };
  const titulo = document.querySelector(".maquina-escrever");
  if (titulo) typeWrite(titulo);

  // Dark mode: o tema salvo já é aplicado no início do <body> (index.html).
  // Aqui só tratamos a troca; a visibilidade dos botões é controlada pelo CSS.
  const definirTema = (modo) => {
    body.classList.toggle("dark", modo === "dark");
    localStorage.setItem("dark-mode", modo);
  };
  document.querySelector(".dark-button").addEventListener("click", () => definirTema("dark"));
  document.querySelector(".light-button").addEventListener("click", () => definirTema("light"));

  // Animações de entrada (uma vez só, e respeitando quem prefere menos movimento)
  const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.ScrollReveal && !reduzirMovimento) {
    ScrollReveal().reveal(".reveal", {
      origin: "bottom",
      distance: "30px",
      duration: 800,
      interval: 60,
      reset: false,
    });
  }
})();
