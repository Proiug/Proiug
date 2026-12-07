// PREENCHA OS LINKS REAIS ANTES DE PUBLICAR.
const config = {
  checkout: "https://pay.kiwify.com.br/js0XJiA",
  instagram: "https://www.instagram.com/zedaia2/",
  tiktok: "https://www.tiktok.com/@ia_melhores_videos",
  portfolio: "",
  support: "https://t.me/ia_melhores_videos",
  members: ""
};
const status = document.getElementById("status");
document.querySelectorAll("[data-config]").forEach((a) => {
  const url = config[a.dataset.config];
  if (url) {
    a.href = url;
  } else {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      status.textContent = "Este endereço ainda não foi configurado.";
    });
  }
});
document.querySelectorAll("[data-dialog]").forEach((b) => b.onclick = () => document.getElementById(b.dataset.dialog).showModal());
document.querySelectorAll("[data-close]").forEach((b) => b.onclick = () => b.closest("dialog").close());
document.getElementById("share").onclick = async () => {
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href });
    } else {
      await navigator.clipboard.writeText(location.href);
      status.textContent = "Link copiado!";
    }
  } catch (e) {
    status.textContent = "Você pode compartilhar o endereço da página pelo navegador.";
  }
};
const reels = [{ title: "O dia mais importante — Parte 1", views: "145 mil", likes: "7.312", comments: "14" }, { title: "Nome no pulso — Parte 1", views: "59,9 mil", likes: "1.895", comments: "14" }, { title: "O dia mais importante — Parte 2", views: "44,9 mil", likes: "4.445", comments: "6" },
  { title: "Anima\u00e7\u00e3o 4", views: "9.943", likes: "289", comments: "1" },
  { title: "Guardi\u00e3o vs Ca\u00e7ador", views: "2.589", likes: "74", comments: "3" }
];
const gallery = document.getElementById("gallery"), stage = gallery.querySelector(".gallery-stage"), dots = gallery.querySelector(".dots");
stage.querySelectorAll(".ghost,.reel").forEach((el) => el.remove());
let current = 0, moving = false, timer, cards = [];
const wrap = (i) => (i + reels.length) % reels.length;
reels.forEach((r, i) => {
  const card = document.createElement("article");
  card.className = "reel slide-card";
  card.innerHTML = `<div class="reel-head"><span class="reel-logo">IA</span>zedaia2</div><video controls muted loop playsinline preload="metadata" poster="imagens/capa-${i + 1}.webp" src="Videos/animacao-${i + 1}.mp4"></video><div class="video-error" hidden>Não foi possível carregar o vídeo. Confira se a pasta videos foi extraída junto com o index.html.</div><div class="reel-stats">♡ ${r.likes} &nbsp; ◇ ${r.comments} comentários &nbsp; ▷ ${r.views} visualizações</div><p class="reel-desc">${r.title}</p>`;
  const v = card.querySelector("video");
  v.muted = true;
  v.addEventListener("error", () => {
    const box = card.querySelector(".video-error");
    box.textContent = "Erro " + (v.error ? v.error.code : "?") + " ao abrir: " + v.currentSrc;
    box.hidden = false;
  });
  v.addEventListener("loadedmetadata", () => card.querySelector(".video-error").hidden = true);
  card.onclick = (e) => {
    if (i !== current) go(i);
  };
  stage.append(card);
  cards.push(card);
  const b = document.createElement("button");
  b.className = "dot";
  b.setAttribute("aria-label", `Vídeo ${i + 1}`);
  b.onclick = () => go(i);
  dots.append(b);
});
function layout() {
  cards.forEach((c, i) => {
    let offset = i === current ? 0 : i === wrap(current + 1) ? 1 : i === wrap(current - 1) ? -1 : 2;
    c.dataset.pos = offset;
    c.style.setProperty("--pos", offset);
    c.setAttribute("aria-hidden", i !== current);
    if (i !== current) c.querySelector("video").pause();
  });
  [...dots.children].forEach((b, i) => {
    b.classList.toggle("active", i === current);
    b.setAttribute("aria-current", i === current ? "true" : "false");
  });
  gallery.querySelector(".gallery-bg").style.backgroundImage = `url(imagens/capa-${current + 1}.webp)`;
}
function playCurrent() {
  const v = cards[current].querySelector("video");
  v.muted = true;
  if (v.error) {
    v.load();
  }
  v.play().catch((e) => {
    console.warn("Reprodução:", e.name, v.currentSrc);
  });
}
function go(i) {
  i = wrap(i);
  if (i === current || moving) return;
  moving = true;
  const old = current, dir = i === wrap(old + 1) ? 1 : -1;
  const other = wrap(old - dir);
  cards[old].querySelector("video").pause();
  cards[other].classList.add("wrap-out");
  current = i;
  layout();
  playCurrent();
  clearTimeout(timer);
  timer = setTimeout(() => {
    cards[other].classList.remove("wrap-out");
    moving = false;
  }, 400);
}
document.getElementById("open-gallery").onclick = () => {
  gallery.showModal();
  document.body.style.overflow = "hidden";
  current = 0;
  layout();
  playCurrent();
};
document.getElementById("gallery-close").onclick = () => gallery.close();
gallery.addEventListener("close", () => {
  cards.forEach((c) => c.querySelector("video").pause());
  document.body.style.overflow = "";
});
gallery.querySelector(".left").onclick = () => go(current - 1);
gallery.querySelector(".right").onclick = () => go(current + 1);
gallery.addEventListener("keydown", (e) => {
  if (e.target.tagName === "VIDEO") return;
  if (e.key === "ArrowLeft") go(current - 1);
  if (e.key === "ArrowRight") go(current + 1);
});
let startX = 0;
stage.addEventListener("touchstart", (e) => {
  startX = e.changedTouches[0].clientX;
}, { passive: true });
stage.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 65) go(current + (dx < 0 ? 1 : -1));
}, { passive: true });
document.getElementById("gallery-share").onclick = async () => {
  try {
    if (navigator.share) await navigator.share({ title: document.title, url: location.href });
    else await navigator.clipboard.writeText(location.href);
  } catch {
  }
};
layout();
