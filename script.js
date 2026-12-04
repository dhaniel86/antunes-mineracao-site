// Menu mobile
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Ano automático no rodapé
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Copiar e-mail comercial
const copyEmailBtn = document.querySelector('.copy-email-btn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.getAttribute('data-email');
    if (!email) return;
    const originalText = copyEmailBtn.textContent;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = 'E-mail copiado!';
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Formulário de orçamento rápido via WhatsApp
const whatsappForm = document.getElementById('whatsapp-form');
if (whatsappForm) {
  whatsappForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const nome = document.getElementById('nome')?.value.trim() || '';
    const segmento = document.getElementById('segmento')?.value || '';
    const cidade = document.getElementById('cidade')?.value.trim() || '';
    const mensagem = document.getElementById('mensagem')?.value.trim() || '';

    const linhas = [
      'Olá! Gostaria de solicitar um orçamento de areia média com a Antunes Mineração.',
      '',
      `*Nome / Empresa:* ${nome}`,
      `*Segmento:* ${segmento}`,
    ];

    if (cidade) {
      linhas.push(`*Cidade / Destino:* ${cidade}`);
    }
    if (mensagem) {
      linhas.push(`*Detalhes:* ${mensagem}`);
    }

    const url = `https://wa.me/556137190170?text=${encodeURIComponent(linhas.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

// Animação sutil ao rolar a página
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}
