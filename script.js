function openEnvelope() {
  document.getElementById("envelope").classList.add("open");
}

function yes() {
  document.getElementById("response").innerText =
    "Ufa… achei que ia perder você 🥹💖 Agora desce aqui na sala que eu tenho uma surpresa pra você.";
}

function no() {
  document.getElementById("response").innerText =
    "Eu só quero uma chance para demonstrar o meu amor por você, pfvr me da uma chance😭.";
}

const fallContainer = document.querySelector(".fall-container");

/* MAIS ITENS CAINDO */
setInterval(() => {
  for (let i = 0; i < 2; i++) { // 🔥 gera mais de uma por vez
    const item = document.createElement("span");

    item.innerText = Math.random() > 0.5 ? "🌸" : "❤️";

    item.style.left = Math.random() * 100 + "vw";
    item.style.fontSize = (Math.random() * 10 + 18) + "px";
    item.style.animationDuration = (Math.random() * 3 + 4) + "s";
    item.style.opacity = Math.random() * 0.5 + 0.5;

    fallContainer.appendChild(item);

    setTimeout(() => {
      item.remove();
    }, 9000);
  }
}, 200); // ⏱️ intervalo menor = mais caindo