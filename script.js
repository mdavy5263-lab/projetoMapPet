// ===== ELEMENTOS =====
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
const menuFundo = document.getElementById('menu-fundo');
const header = document.querySelector('.header');

// ===== MENU MOBILE =====
function abrirMenu() {
  menu.hidden = false;
  menuFundo.hidden = false;
  menuBtn.classList.add('aberto');
  menuBtn.setAttribute('aria-expanded', 'true');
  menuBtn.setAttribute('aria-label', 'Fechar menu');
}

function fecharMenu() {
  menu.hidden = true;
  menuFundo.hidden = true;
  menuBtn.classList.remove('aberto');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Abrir menu');
}

function alternarMenu() {
  if (menu.hidden) {
    abrirMenu();
  } else {
    fecharMenu();
  }
}

menuBtn.addEventListener('click', alternarMenu);
menuFundo.addEventListener('click', fecharMenu);

// Fecha o menu ao clicar em qualquer link dele
menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', fecharMenu);
});

// Fecha o menu com a tecla Esc
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && !menu.hidden) {
    fecharMenu();
  }
});

// ===== SOMBRA NO CABEÇALHO AO ROLAR =====
function atualizarSombra() {
  header.classList.toggle('rolou', window.scrollY > 10);
}

window.addEventListener('scroll', atualizarSombra);
atualizarSombra();

const carrossel = new Swiper('.carrossel', {

  slidesPerView: 3,    // Exibe três cartões
  slidesPerGroup: 3,   // Avança três cartões
  spaceBetween: 15,   // Espaçamento entre cartões
  speed: 500,         // Velocidade da transição
  loop: true,         // Navegação infinita

  // Indicadores circulares
  pagination: {
    el: '.paginacao',
    clickable: true
  },

  // Setas de navegação
  navigation: {
    nextEl: '.proximo',
    prevEl: '.anterior'
  }

});
const botaoCadastro = document.querySelector('.btn-perdi');
const bortaoAnuncio = document.querySelector('.btn-encontrei');

const modalCadastro = document.querySelector('.modal-cadastro');
const modalAnuncio = document.querySelector('.modal-anuncio');
botaoCadastro.addEventListener('click', function () {
  modalCadastro.style.display = 'block';
});

const fecharLogin = document.querySelector('#fechar-cadastro');

fecharLogin.addEventListener('click', function () {
  modalCadastro.style.display = 'none';
})

const formularioCadastro = document.querySelector('.form-auth');
const nomeCadastro = document.querySelector('#nome-cadastro');
const aniverCadastro = document.querySelector('#aniversario-cadastro');
const enderecoCadastro = document.querySelector('#endereço-cadastro');
const emailCadastro = document.querySelector('#email-cadastro');
const telefoneCadastro = document.querySelector('#telefone-cadastro');
const aceiteCadastro = document.querySelector('#aceite-termos');

formularioCadastro.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  const emailExiste = usuarios.some(function (usuario) {
    return usuario.email === emailCadastro.value;
  });
  if (emailExiste) {
    alert('Este e-mail já foi cadastrado');
    return;
  }
  const novoUsuario = {
    nome: nomeCadastro.value,
    email: emailCadastro.value,
    aniversario: aniverCadastro.value,
    endereco: enderecoCadastro.value,
    telefone: telefoneCadastro.value,
    termos: aceiteCadastro.value
  };
  usuarios.push(novoUsuario);
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  // exibe o alerta de sucesso
  alert("Dados guardados com sucesso!")
  formularioCadastro.reset();
  modalCadastro.style.display = 'none';
  modalAnuncio.style.display = 'flex';

});

const formularioAnuncio = document.querySelector('#form2-anuncio');

const situacaoAnuncio = document.querySelector('#situacao-anuncio');
const especieAnuncio = document.querySelector('#idespecie');
const peculiaridadeAnuncio = document.querySelector('#peculiaridade-anuncio');
const fotoAnuncio = document.querySelector('#input-foto');
const generoAnuncio = document.querySelector('#genero-anuncio');
const aceiteAnuncio2 = document.querySelector('#aceite-termos2');

formularioAnuncio.addEventListener('submit', function (evento) {
  evento.preventDefault();
  const animais = JSON.parse(localStorage.getItem('animais')) || [];
  const novoAnimal = {
    situacao: situacaoAnuncio.value,
    especie: especieAnuncio.value,
    peculiaridade: peculiaridadeAnuncio.value,
    foto: fotoAnuncio.value,
    genero: generoAnuncio.value,
    aceite: aceiteAnuncio2.value
  };
  animais.push(novoAnimal);
  localStorage.setItem('animais', JSON.stringify(animais));
  // exibe o alerta de sucesso
  alert("Dados guardados com sucesso!")
  formularioAnuncio.reset();
  modalAnuncio.style.display = 'none';
  window.location.href = 'davy.h1tml'
});


const inputFoto = document.getElementById('input-foto');
    const previewFoto = document.getElementById('preview-foto');
    const placeholder = document.getElementById('upload-placeholder');

    inputFoto.addEventListener('change', function () {
      const arquivo = this.files && this.files[0];
      if (!arquivo) return;

      // Garante que o arquivo é uma imagem
      if (!arquivo.type.startsWith('image/')) {
        alert('Por favor, selecione um arquivo de imagem válido.');
        return;
      }

      const leitor = new FileReader();

      leitor.onload = function (evento) {
        previewFoto.src = evento.target.result;
        previewFoto.hidden = false;
        placeholder.style.display = 'none';
      };

      leitor.readAsDataURL(arquivo);
    });


