const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenu = document.getElementById('closeMenu');
    const overlay = document.getElementById('overlay');

    // Abrir menu
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      overlay.classList.add('active');
    });

    // Fechar menu pelo X
    closeMenu.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      overlay.classList.remove('active');
    });

    // Fechar menu clicando fora (overlay)
    overlay.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      overlay.classList.remove('active');
    });
//------------------------ Swiper de Produtos solicitados------------------------------
const swiper = new Swiper(".mySwiper", {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

//-------------------------------- Seleciona todos os links dos menus --------------------------------
// Mostrar div pela hash (ex: conteudo.html#sobre)
  function showSectionByHash() {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(s => s.classList.remove('active'));

    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        target.classList.add('active');
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  window.addEventListener('load', showSectionByHash);
  window.addEventListener('hashchange', showSectionByHash);

  // Clique em links com data-target
  document.querySelectorAll("a[data-target]").forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const target = this.dataset.target;

      if (document.getElementById(target)) {
        // mesma página
        window.location.hash = target; 
        showSectionByHash();
      } else {
        // redireciona para outra página
        window.location.href = "./Front-End/conteudo.html#" + target;
      }
    });
  });

//-------------------------------- Div de logar --------------------------------
  document.addEventListener("DOMContentLoaded", () => {
  const allSections = document.querySelectorAll(".section");

  // verifica se tem hash na URL
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      // esconde todas
      allSections.forEach(section => section.classList.add("hidden"));
      // mostra só a div correspondente
      target.classList.remove("hidden");
      target.classList.add("show");
      target.scrollIntoView({ behavior: "smooth" });
    }
  }
});
//-------------------------------- Animação dos textos --------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".sobretitulo, .content-section p");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("animate-in");
        }, index * 300); // delay de 200ms para dar o efeito "linha por linha"
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));
});
//-------------------------------- adastro e Login --------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const loginSection = document.getElementById("loginSection");
  const userSection = document.getElementById("userSection");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const showRegister = document.getElementById("showRegister");
  const showLogin = document.getElementById("showLogin");

  // Verifica se o usuário está logado (pode ser via localStorage ou sessão)
  const usuarioLogado = localStorage.getItem("usuarioLogado"); // true ou false

  // Alternar login <-> cadastro
  if (showRegister) {
    showRegister.addEventListener("click", (e) => {
      e.preventDefault();
      loginForm.classList.remove("active");
      registerForm.classList.add("active");
    });
  }

  if (showLogin) {
    showLogin.addEventListener("click", (e) => {
      e.preventDefault();
      registerForm.classList.remove("active");
      loginForm.classList.add("active");
    });
  }

  // Quando clicar no ícone do usuário
  const userIcons = document.querySelectorAll(".fa-user");
  userIcons.forEach(icon => {
    icon.addEventListener("click", () => {
      if (!window.location.pathname.includes("./Front-End/conteudo.html")) {
        // Se não estiver na página certa, redireciona
        window.location.href = "./Front-End/conteudo.html#" + (usuarioLogado ? "userSection" : "loginSection");
      } else {
        if (usuarioLogado) {
          // Mostrar área do usuário
          loginSection.classList.remove("active");
          loginSection.classList.add("hidden");

          userSection.classList.remove("hidden");
          userSection.classList.add("active");

          userSection.scrollIntoView({ behavior: "smooth" });
        } else {
          // Mostrar login
          loginSection.classList.remove("hidden");
          loginSection.classList.add("active");

          loginForm.classList.add("active");
          registerForm.classList.remove("active");

          loginSection.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
});
//-------------------------------- API --------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.querySelector("#registerForm .form-auth-content");

  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const senha = document.getElementById("registerSenha").value.trim();
    const confirmarSenha = document.getElementById("registerConfirmSenha").value.trim();

    try {
      const response = await fetch("controller/register.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, senha, confirmarSenha }),
      });

      const result = await response.json();

      if (result.status === "success") {
        Swal.fire({
          position: "center",
          icon: "success",
          title: result.message,
          showConfirmButton: true
        }).then(() => {
          // salva dados no localStorage (sessão fake por enquanto)
          localStorage.setItem("usuarioLogado", "true");
          localStorage.setItem("userNome", nome);
          localStorage.setItem("userEmail", email);

          // Redireciona para área de usuário
          window.location.href = "./Front-End/conteudo.html#userSection";
        });
      } else {
        Swal.fire({
          position: "center",
          icon: "error",
          title: result.message,
          showConfirmButton: false,
          timer: 3000
        });
      }
    } catch (error) {
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Erro ao conectar com o servidor!",
        showConfirmButton: false,
        timer: 3000
      });
    }
  });
});