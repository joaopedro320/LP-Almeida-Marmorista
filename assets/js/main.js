{
  const C = window.QH4 || {};
  const dl = (ev, extra) => { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: ev }, extra || {})); };
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* checkout: repassa UTMs e registra clique */
  const qs = location.search.replace(/^\?/, "");
  document.querySelectorAll(".js-checkout").forEach(a => {
    const base = C.checkout || a.href;
    a.href = qs ? base + (base.includes("?") ? "&" : "?") + qs : base;
    a.addEventListener("click", () => {
      dl("checkout_click", { checkout_local: a.dataset.local || "" });
      if (window.fbq) fbq("track", "InitiateCheckout");
      if (window.gtag && C.adsCheckoutLabel) gtag("event", "conversion", { send_to: C.adsCheckoutLabel });
    });
  });

  /* whatsapp flutuante */
  const wa = document.querySelector(".js-wa");
  if (wa && C.whatsapp) {
    wa.href = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(C.whatsappMsg || "");
    wa.target = "_blank"; wa.rel = "noopener"; wa.hidden = false;
    wa.addEventListener("click", () => dl("whatsapp_click", { wa_local: "flutuante" }));
  }

  /* nav some ao descer e volta ao subir */
  const nav = document.getElementById("nav"); let ultimo = 0;
  addEventListener("scroll", () => {
    const y = scrollY; nav.classList.toggle("some", y > 400 && y > ultimo); ultimo = y;
  }, { passive: true });

  /* barra fixa de compra (celular): aparece depois do hero, some na oferta/final */
  const barra = document.getElementById("barra-cta");
  if (barra) {
    const hero = document.querySelector(".hero"), alvos = [...document.querySelectorAll("#oferta, .final, .rodape")];
    const vis = new Set();
    const atualiza = () => {
      const on = scrollY > hero.offsetHeight * .8 && vis.size === 0;
      barra.classList.toggle("on", on); document.body.classList.toggle("tem-barra", on);
      barra.setAttribute("aria-hidden", on ? "false" : "true");
      barra.querySelector("a").tabIndex = on ? 0 : -1;
    };
    if ("IntersectionObserver" in window) {
      const iob = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); atualiza(); });
      alvos.forEach(a => iob.observe(a));
    }
    addEventListener("scroll", atualiza, { passive: true }); atualiza();
  }

  /* obras do Instagram */
  const obras = [
    { f: "obra-chapa-exotica", t: "Essa chapa aqui pesa mais que muita gente", a: "Chapa de pedra exótica em pé na obra" },
    { f: "obra-escada-nivel", t: "Rapaz, esse degrau aí não é brincadeira não", a: "Pablo nivelando degraus de escada com nível a laser" },
    { f: "obra-escada-subindo", t: "Aqui não tem moleza não", a: "Equipe subindo uma peça de pedra na escada" },
    { f: "obra-degrau-acabamento", t: "Acabamento degrau por degrau", a: "Instalador fazendo acabamento em degrau de pedra" },
    { f: "obra-escada-equipe", t: "Escada em pedra com a equipe", a: "Equipe instalando escada de pedra" },
    { f: "obra-escada-laser", t: "Nível a laser antes de assentar", a: "Pablo na escada com nível a laser montado" },
    { f: "obra-bancada", t: "Casa de ferreiro, espeto de...?", a: "Equipe posicionando bancada de pedra exótica" }
  ];
  const IG = "https://www.instagram.com/almeidamarmorista/";
  document.getElementById("trilho-obras").innerHTML = obras.map(o =>
    '<a class="obra" href="' + IG + '" target="_blank" rel="noopener"><img src="assets/img/' + o.f + '.webp" width="432" height="774" alt="' + esc(o.a) + '" loading="lazy"><span class="pl"><svg class="ic"><use href="#i-play"/></svg></span><span class="leg"><small>Obra real</small>' + esc(o.t) + '</span></a>'
  ).join("");

  /* depoimentos (transcritos dos prints originais) */
  const deps = [
    { n: "Aluno da comunidade", t: "Passando aqui pra te parabenizar pela iniciativa em criar a sua comunidade e ensinar aos interessados todos os seus conhecimentos adquiridos dentro de anos de profissão. Na comunidade a galera toda se ajuda, se motiva e você está sempre disponível para sanar qualquer dúvida nossa durante as obras diárias. Satisfeito demais com meu investimento no seu curso e em tudo que ele já me ensinou." },
    { n: "Aluno que virou autônomo", t: "O curso me ajudou muito na transição de CLT para autônomo, porque me deu mais confiança no meu trabalho e esclareceu muitos detalhes e macetes da profissão que eu sozinho não iria desenvolver. Graças a Deus hoje eu tô como autônomo abrindo meu MEI e sei que daqui pra frente é progresso." },
    { n: "Aluno do curso", t: "O curso é muito bom, direto ao ponto e objetivo, sem enrolação, ensina desde o mais básico até o mais avançado. Além de abordar não somente a instalação em si mas também a precificação do trabalho e ferramentas, dois itens essenciais em nosso ramo." },
    { n: "Vithor, 28 anos, instalador", t: "Tenho 28 anos e há 5 anos comecei a trabalhar com mármore. (...) Comecei a ganhar bem e comprei todos os meus maquinários. No meio do caminho encontrei um cara muito profissional, que é o Pablo Almeida." }
  ];
  document.getElementById("trilho-dep").innerHTML = deps.map(d =>
    '<article class="dep-card"><span class="aspas">"</span><blockquote>' + esc(d.t) + '</blockquote><footer><i>' + esc(d.n[0]) + '</i>' + esc(d.n) + '</footer></article>'
  ).join("");

  /* balões com trechos reais dos depoimentos */
  const bolhas = [
    { t: "Direto ao ponto e objetivo, sem enrolação", i: "A", c: "" , x: 2, y: 6 },
    { t: "Me deu mais confiança no meu trabalho", i: "A", c: "l", x: 46, y: 0 },
    { t: "Satisfeito demais com meu investimento", i: "A", c: "e", x: 22, y: 38 },
    { t: "Hoje eu tô como autônomo abrindo meu MEI", i: "A", c: "", x: 60, y: 44 },
    { t: "Precificação do trabalho e ferramentas, dois itens essenciais", i: "A", c: "l", x: 8, y: 72 },
    { t: "Comecei a ganhar bem", i: "V", c: "e", x: 66, y: 78 }
  ];
  const nuvem = document.getElementById("nuvem");
  const estreito = innerWidth < 600;
  nuvem.innerHTML = bolhas.map((b, k) => {
    const x = estreito ? (k % 2 ? 14 : 0) : b.x, y = estreito ? k * 16 : b.y;
    return '<span class="bolha ' + b.c + '" style="left:' + x + '%;top:' + y + '%;animation-delay:-' + (k * 1.3) + 's"><i>' + b.i + '</i>' + esc(b.t) + '</span>';
  }).join("");

  /* barras de onda do tocador */
  const onda = document.getElementById("onda");
  onda.innerHTML = Array.from({ length: 22 }, (_, k) => '<i style="height:' + (10 + ((k * 37) % 24)) + 'px;animation-delay:-' + ((k * 0.13) % 1.2).toFixed(2) + 's"></i>').join("");

  /* vídeo */
  const player = document.getElementById("player"), vid = document.getElementById("vid");
  player.querySelector(".tocador").addEventListener("click", () => {
    player.classList.add("tocando"); vid.controls = true;
    const p = vid.play(); if (p && p.catch) p.catch(() => {});
    dl("video_play");
  });

  /* carrosséis com setas e teclado */
  document.querySelectorAll(".setas button").forEach(b => b.addEventListener("click", () => {
    const t = document.getElementById(b.dataset.alvo), c = t.firstElementChild;
    t.scrollBy({ left: +b.dataset.dir * (c.offsetWidth + 16), behavior: calmo ? "auto" : "smooth" });
  }));
  ["trilho-obras", "trilho-dep"].forEach(id => document.getElementById(id).addEventListener("keydown", e => {
    const t = e.currentTarget, c = t.firstElementChild, d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) t.scrollBy({ left: d * (c.offsetWidth + 16), behavior: calmo ? "auto" : "smooth" });
  }));

  /* reveal + contadores */
  const conta = el => {
    const ate = +el.dataset.ate, mil = el.dataset.milhar, t0 = performance.now(), dur = 1400;
    const fmt = n => mil ? n.toLocaleString("pt-BR") : String(n);
    if (calmo) { el.textContent = fmt(ate); return; }
    const passo = t => { const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(Math.round(ate * e)); if (p < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("on");
      e.target.querySelectorAll(".cont").forEach(conta);
      if (e.target.classList.contains("cont")) conta(e.target);
      io.unobserve(e.target);
    }), { threshold: .18 });
    document.querySelectorAll(".rv, .hero .cont").forEach(el => io.observe(el));
  } else {
    document.querySelectorAll(".rv").forEach(el => el.classList.add("on"));
    document.querySelectorAll(".cont").forEach(el => el.textContent = el.dataset.ate);
  }

  /* pílulas da pesquisa: caem e flutuam dentro do bloco lima */
  const pilhas = document.getElementById("pilhas");
  const pills = [...pilhas.children];
  const bl = pilhas.parentElement;
  const posiciona = () => {
    const topo = bl.querySelector("p").offsetTop + bl.querySelector("p").offsetHeight + 22;
    pilhas.style.setProperty("--topo-p", topo + "px");
    const W = pilhas.clientWidth; let x = 0, y = 0, hLinha = 0;
    pills.forEach((p, k) => {
      const w = p.offsetWidth, h = p.offsetHeight;
      if (x + w > W) { x = 0; y += hLinha + 10; hLinha = 0; }
      const r = ((k * 37) % 16) - 8;
      p.dataset.x = x + ((k * 13) % 10); p.dataset.y = y + ((k * 7) % 8); p.dataset.r = r;
      x += w + 8; hLinha = Math.max(hLinha, h);
      p.style.transform = "translate(" + p.dataset.x + "px," + (calmo ? p.dataset.y : -260) + "px) rotate(" + r + "deg)";
    });
    bl.style.minHeight = (topo + y + hLinha + 50) + "px";
  };
  posiciona();
  let caiu = false;
  const cai = () => {
    if (caiu) return; caiu = true;
    pills.forEach((p, k) => {
      p.style.transition = "transform 1s cubic-bezier(.3,1.4,.5,1) " + (k * 0.09) + "s";
      p.style.transform = "translate(" + p.dataset.x + "px," + p.dataset.y + "px) rotate(" + p.dataset.r + "deg)";
    });
    if (!calmo) setTimeout(() => {
      let t0 = performance.now();
      const anima = t => {
        const s = (t - t0) / 1000;
        pills.forEach((p, k) => {
          const dy = Math.sin(s * 1.1 + k) * 4, dr = Math.sin(s * .8 + k * 2) * 2;
          p.style.transition = "none";
          p.style.transform = "translate(" + p.dataset.x + "px," + (+p.dataset.y + dy) + "px) rotate(" + (+p.dataset.r + dr) + "deg)";
        });
        requestAnimationFrame(anima);
      };
      requestAnimationFrame(anima);
    }, 1800);
  };
  if ("IntersectionObserver" in window && !calmo) {
    const iop = new IntersectionObserver(es => { if (es[0].isIntersecting) { cai(); iop.disconnect(); } }, { threshold: .4 });
    iop.observe(pilhas);
  } else cai();
  addEventListener("resize", () => { posiciona(); if (caiu) pills.forEach(p => p.style.transform = "translate(" + p.dataset.x + "px," + p.dataset.y + "px) rotate(" + p.dataset.r + "deg)"); });

  /* parallax leve na foto do hero */
  const heroImg = document.querySelector(".hero .foto img");
  if (heroImg && !calmo) addEventListener("scroll", () => {
    const y = Math.min(scrollY, 700); heroImg.style.translate = "0 " + (y * 0.06) + "px";
  }, { passive: true });

  const ano = document.getElementById("ano"); if (ano) ano.textContent = new Date().getFullYear();
}
