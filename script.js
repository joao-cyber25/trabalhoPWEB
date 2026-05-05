function mostrarMensagem() {
  alert("Sentido aranha ativado! 🕷️");
}

// efeito teia seguindo o mouse
document.addEventListener("mousemove", function(e) {
  const teia = document.createElement("div");

  teia.style.position = "absolute";
  teia.style.width = "5px";
  teia.style.height = "5px";
  teia.style.background = "white";
  teia.style.borderRadius = "50%";
  teia.style.left = e.pageX + "px";
  teia.style.top = e.pageY + "px";
  teia.style.pointerEvents = "none";

  document.body.appendChild(teia);

  setTimeout(() => {
    teia.remove();
  }, 500);
});


const musica = document.getElementById("musica");

function toggleMusica() {
  if (musica.paused) {
    musica.play();
  } else {
    musica.pause();
  }
}

// ========================
// FUNDO ANIMADO (PARTÍCULAS)
// ========================
const canvas = document.getElementById("teiaCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 100; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: Math.random() * 1 - 0.5,
    vy: Math.random() * 1 - 0.5
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = "red";
    ctx.fill();
  });

  // linhas (teia)
  for (let i = 0; i < particles.length; i++) {
    for (let j = i; j < particles.length; j++) {
      let dx = particles[i].x - particles[j].x;
      let dy = particles[i].y - particles[j].y;
      let dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = "rgba(255,0,0,0.2)";
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(draw);
}

draw();

// responsivo
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// animação de entrada
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// transição ao clicar em links
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function(e) {
    if (this.href && !this.href.includes("#")) {
      e.preventDefault();
      document.body.classList.remove("loaded");

      setTimeout(() => {
        window.location = this.href;
      }, 400);
    }
  });
});

// ========================
// MODAL GALERIA
// ========================
function abrirModal(src) {
  const modal = document.getElementById("modal");
  const img = document.getElementById("modalImg");

  img.src = src;
  modal.style.display = "flex";
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
}