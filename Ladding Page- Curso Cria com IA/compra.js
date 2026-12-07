// CAMINHO DO VÍDEO: coloque aqui, ex.: "Videos/checkout.mp4"
  const VIDEO = "";
  // PIX: preencha depois
  const PIX_CODIGO = "";
  const PIX_QR = ""; // ex.: "imagens/qrcode.png"

  // PREÇOS: só o do Brasil veio do seu print. OS OUTROS SÃO EXEMPLOS, TROQUE!
  const paises = {
    BR: { nome: "🇧🇷 Brasil", ddi: "+55", moeda: "BRL", preco: 38.89, taxa: 0.99 },
    AR: { nome: "🇦🇷 Argentina", ddi: "+54", moeda: "ARS", preco: 9900, taxa: 0 },
    BO: { nome: "🇧🇴 Bolívia", ddi: "+591", moeda: "BOB", preco: 50, taxa: 0 },
    CL: { nome: "🇨🇱 Chile", ddi: "+56", moeda: "CLP", preco: 6900, taxa: 0 },
    CO: { nome: "🇨🇴 Colômbia", ddi: "+57", moeda: "COP", preco: 29900, taxa: 0 },
    EC: { nome: "🇪🇨 Equador", ddi: "+593", moeda: "USD", preco: 7.5, taxa: 0 },
    ES: { nome: "🇪🇸 Espanha", ddi: "+34", moeda: "EUR", preco: 6.9, taxa: 0 }
  };

  const $ = (id) => document.getElementById(id);
  let pais = "BR", forma = "PIX", relogio;

  function atualizar() {
    const p = paises[pais], br = pais === "BR";
    const formas = br
      ? ["Cartão de Crédito", "PicPay", "Google Pay", "Dois cartões", "Cartão + Pix", "PIX"]
      : ["Cartão de Crédito", "Google Pay"];
    if (!formas.includes(forma)) forma = formas[0];
    $("formas").replaceChildren(...formas.map((f) => {
      const b = document.createElement("button");
      b.type = "button";
      const simbolos = {
        "PicPay": '<span class="picpay">P▣</span>',
        "Google Pay": '<span class="google-pay">G</span>',
        "PIX": '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><g fill="#32bcad"><path d="M16 1L30 15H24L16 7L8 15H2Z"/><path d="M16 31L2 17H8L16 25L24 17H30Z"/><path d="M1 16L6 11L16 21L26 11L31 16L26 21L16 11L6 21Z"/></g></svg>'
      };
      b.innerHTML = `<span class="icone-pagamento" aria-hidden="true">${simbolos[f] || "💳"}</span>
        <span>${f === "PIX" ? "PIX (-10%)" : f}</span>`;
      b.className = "forma-pagamento";
      b.classList.toggle("ativo", f === forma);
      b.setAttribute("aria-pressed", String(f === forma));
      b.onclick = () => {
        forma = f;
        atualizar();
      };
      return b;
    }));
    const dinheiro = (v) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: p.moeda }).format(v);
    const desconto = forma === "PIX" ? Math.round(p.preco * 10) / 100 : 0;
    const total = p.preco - desconto + p.taxa;
    const linha = (a, b, c = "") => `<div class="linha ${c}"><span>${a}</span><span>${b}</span></div>`;
    $("resumo").innerHTML =
      linha("CRIA COM IA — DO ZERO" + (br ? "" : " (valor de exemplo)"), dinheiro(p.preco)) +
      (desconto ? linha("Desconto Pix (10%)", "-" + dinheiro(desconto)) : "") +
      (p.taxa ? linha("Taxa de serviço", dinheiro(p.taxa)) : "") +
      linha("Total", dinheiro(total), "total");
    $("ddi").textContent = "(" + p.ddi + ")";
    $("doc").hidden = !br;
    $("pagar").textContent = (forma === "PIX" ? "Gerar PIX · " : "Pagar · ") + dinheiro(total);
  }

  for (const [sigla, p] of Object.entries(paises)) $("pais").add(new Option(p.nome, sigla));
  $("pais").onchange = (e) => {
    pais = e.target.value;
    atualizar();
  };
  $("email2").oninput = $("email").oninput = () =>
    $("email2").setCustomValidity($("email").value === $("email2").value ? "" : "Os emails não são iguais");

  function tela(pix) {
    $("pix").hidden = !pix;
    $("formulario").hidden = pix;
    clearInterval(relogio);
    scrollTo(0, 0);
  }

  $("form").onsubmit = (e) => {
    e.preventDefault();
    if (forma !== "PIX" || !PIX_CODIGO || !PIX_QR) {
      alert("Pagamento ainda não configurado. Esta página é demonstrativa.");
      return;
    }
    tela(true);
    const fim = Date.now() + 15 * 60 * 1000;
    const contar = () => {
      const s = Math.max(0, Math.round((fim - Date.now()) / 1000));
      $("tempo").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    };
    contar();
    relogio = setInterval(contar, 1000);
  };
  $("voltar").onclick = () => tela(false);
  $("copiar").onclick = async () => {
    if (!PIX_CODIGO) return ($("aviso").textContent = "Código PIX ainda não configurado.");
    try {
      await navigator.clipboard.writeText(PIX_CODIGO);
      $("aviso").textContent = "Código copiado!";
    } catch {
      $("aviso").textContent = PIX_CODIGO;
    }
  };

  if (PIX_QR) {
    $("qr").src = PIX_QR;
    $("qr").hidden = false;
    $("semqr").hidden = true;
  }
  if (VIDEO) {
    $("video").src = VIDEO;
    $("video").hidden = false;
  }
  atualizar();
