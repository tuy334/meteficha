const perfis = [
  {
    nome: "João Pedro",
    usuario: "@joaop",
    foto: "imagens/pessoa1.jpg",
    emblemas: ["assets/emblemas/nitro.png", "assets/emblemas/boost.png"]
  },
  {
    nome: "lucq",
    usuario: "@nzfj",
    foto: "imagem/peter.jpg",
    emblemas: ["assets/emblemas/latest.png"]
  },
  // Adicione mais perfis se quiser
];

let indexAtual = 0;

function mostrarPessoa(index) {
  const pessoa = perfis[index];
  document.getElementById("fotoPerfil").src = pessoa.foto;
  document.getElementById("nome").textContent = pessoa.nome;
  document.getElementById("usuario").textContent = pessoa.usuario;

  const emblemasContainer = document.querySelector(".emblemas");
  emblemasContainer.innerHTML = "";

  // Emblemas normais
  pessoa.emblemas.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.classList.add("emblema-icon");
    emblemasContainer.appendChild(img);
  });

  // Ícone do Discord, clicável para o link
  const discordImg = document.createElement("img");
  discordImg.src = "assets/emblemas/discord-logo.png"; // Atualize o caminho se necessário
  discordImg.id = "discord-icon";
  discordImg.title = "Clique para entrar no Discord";
  discordImg.style.cursor = "pointer";

  discordImg.addEventListener("click", () => {
    window.open("https://discord.gg/meteficha", "_blank");
  });

  emblemasContainer.appendChild(discordImg);
}

// Botões para navegar entre perfis
document.getElementById("proximo").addEventListener("click", () => {
  indexAtual = (indexAtual + 1) % perfis.length;
  mostrarPessoa(indexAtual);
});

document.getElementById("anterior").addEventListener("click", () => {
  indexAtual = (indexAtual - 1 + perfis.length) % perfis.length;
  mostrarPessoa(indexAtual);
});

// Mostrar o primeiro perfil ao carregar
mostrarPessoa(indexAtual);

// Fundo de raios
const canvas = document.getElementById('fundo-raios');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function raio(x, y) {
  const comprimento = 300 + Math.random() * 200;
  const angulo = Math.PI / 2 + (Math.random() - 0.5) * 0.5;
  const passos = 20;
  let pontos = [{ x, y }];
  
  for (let i = 1; i < passos; i++) {
    let px = pontos[i - 1].x + Math.cos(angulo + (Math.random() - 0.5)) * (comprimento / passos);
    let py = pontos[i - 1].y + Math.sin(angulo + (Math.random() - 0.5)) * (comprimento / passos);
    pontos.push({ x: px, y: py });
  }

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pontos[0].x, pontos[0].y);
  for (let p of pontos) {
    ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
}

function animarRaios() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < 2; i++) {
    let x = Math.random() * canvas.width;
    let y = 0;
    raio(x, y);
  }
}

setInterval(animarRaios, 300);
