// ========== DARK MODE ==========
function alternarDarkMode() {
  document.body.classList.toggle('dark');

  const btn = document.getElementById('btn-dark');
  if (document.body.classList.contains('dark')) {
    btn.textContent = '☀️ Light Mode';
  } else {
    btn.textContent = '🌙 Dark Mode';
  }
}

// ========== TAMANHO DE FONTE ==========
let tamanhoAtual = 16;

function aumentarFonte() {
  if (tamanhoAtual < 24) {
    tamanhoAtual += 2;
    document.documentElement.style.setProperty('--tamanho-fonte', tamanhoAtual + 'px');
  }
}

function diminuirFonte() {
  if (tamanhoAtual > 12) {
    tamanhoAtual -= 2;
    document.documentElement.style.setProperty('--tamanho-fonte', tamanhoAtual + 'px');
  }
}

// ========== VALIDAÇÃO DO FORMULÁRIO ==========
function validarFormulario(event) {
  event.preventDefault();

  // Limpa erros anteriores
  document.querySelectorAll('.erro').forEach(el => el.textContent = '');

  const nome = document.getElementById('nome');
  const email = document.getElementById('email');
  const mensagem = document.getElementById('mensagem');
  let valido = true;

  if (nome.value.trim() === '') {
    document.getElementById('erro-nome').textContent = 'Por favor, informe seu nome.';
    valido = false;
  }

  if (email.value.trim() === '') {
    document.getElementById('erro-email').textContent = 'Por favor, informe seu e-mail.';
    valido = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    document.getElementById('erro-email').textContent = 'E-mail inválido.';
    valido = false;
  }

  if (mensagem.value.trim() === '') {
    document.getElementById('erro-mensagem').textContent = 'Por favor, escreva uma mensagem.';
    valido = false;
  }

  if (valido) {
    alert('Mensagem enviada com sucesso! Obrigado pelo contato.');
    event.target.reset();
  }
}