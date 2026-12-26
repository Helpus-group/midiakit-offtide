(function () {
  "use strict";
  var K = window.KIT, L = window.OFFTIDE, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var parado = matchMedia("(prefers-reduced-motion: reduce)").matches, mouse = matchMedia("(hover: hover)").matches;
  var cel = matchMedia("(max-width: 820px)"), raiz = document.documentElement, idioma = "pt";
  var lim = function (v, a, b) { return Math.max(a, Math.min(b, v)); }, faixa = function (v, a, b) { return lim((v - a) / (b - a), 0, 1); };
  var suave = function (t) { return t * t * (3 - 2 * t); };
  raiz.classList.add(parado ? "parado" : "anima");
  history.scrollRestoration = "manual";

  /* ---------- montar ---------- */
  function nome(el, ajusta) {
    el.innerHTML = '<svg viewBox="' + L.vb + '" aria-hidden="true"' + (ajusta ? ' preserveAspectRatio="none"' : "") + ">" + L.letras.map(function (d, i) { return '<path style="--i:' + i + '" d="' + d + '"/>'; }).join("") + "</svg>";
  }
  nome($("#heroNome"), true); $("#heroNeg").style.setProperty("--letras", "url('data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="' + L.vb + '"><path d="' + L.letras.join(" ") + '"/></svg>').replace(/'/g, "%27") + "')"); nome($("#rodNome"), false);

  var foto = function (n) { return "assets/fotos/" + n + ".webp"; };
  $("#faixas").innerHTML = K.faixas.map(function (f, i) {
    return '<li class="faixa"><button aria-expanded="false" data-capa="assets/capas/' + f.capa + '.webp"><span class="faixa-i">0' + (i + 1) + '</span><img class="faixa-mini" src="assets/capas/' + f.capa + '.webp" alt="" loading="lazy" width="64" height="64"><span class="faixa-n">' + f.nome + '</span><span class="faixa-a">' + f.artistas + (f.selinho ? "<em>" + f.selinho + "</em>" : "") + '</span><i class="faixa-vao"></i><span class="faixa-s">' + f.selo + "<br>" + f.ano + '</span><i class="faixa-mais"></i></button><div class="faixa-p"><div><div><img src="assets/capas/' + f.capa + '.webp" alt="Capa de ' + f.nome + '" loading="lazy" width="200" height="200"><div><div class="player"></div><a href="' + f.link + '" target="_blank" rel="noopener"><span data-en="Open on ">Abrir no </span>' + f.onde + " ↗</a></div></div></div></div></li>";
  }).join("");
  $("#suportesLista").innerHTML = K.suportes.map(function (n) { return "<li>" + n + "</li>"; }).join("");
  $("#esteiras").innerHTML = K.suportesFotos.map(function (f) { var h = f.map(function (n) { return '<img src="' + foto(n) + '" alt="">'; }).join(""); return '<div class="esteira">' + h + h + "</div>"; }).join("");
  $("#camadas").innerHTML = K.frase.map(function (f) { return '<img src="' + foto(f[0]) + '" alt="" loading="lazy">'; }).join("");
  $("#colunas").innerHTML = K.galeria.map(function (c) { return '<div class="coluna">' + c.map(function (n) { return '<figure data-foto><img src="' + foto(n) + '" alt="OFFTIDE ao vivo" loading="lazy" width="1000" height="1500"></figure>'; }).join("") + "</div>"; }).join("") + '<figure class="fig-larga" data-foto><img src="' + foto(K.galeriaLarga) + '" alt="OFFTIDE de costas, com a pista cheia" loading="lazy" width="2200" height="1237"></figure>';
  $("#vivoGrade").innerHTML = K.videos.slice(1).map(function (n) { return '<button data-video="' + n + '" aria-label="Assistir com som"><video muted loop playsinline preload="none" poster="assets/video/v' + n + '.webp" data-src="assets/video/p' + n + '.mp4"></video><i class="tinta"></i><span class="mono som" data-en="Watch with sound">Assistir com som</span></button>'; }).join("");
  // linhas que convergem para um ponto no alto (cada rede com um desenho)
  var RAIOS = [[-68, -44, -20, 0, 20, 44, 68], [-60, -30, 0, 30, 60], [-74, -56, 0, 56, 74], [-50, -34, -17, 0, 17, 34, 50]];
  $("#redesLista").innerHTML = K.redes.map(function (r, i) {
    var p = RAIOS[i % 4].map(function (g, j) { var c = j === (RAIOS[i % 4].length - 1) / 2, w = c ? 5 : 3.2; return '<polygon points="' + (50 - w / 2) + ",-2 " + (50 + w / 2) + ",-2 50," + (c ? 128 : 104) + '" style="--r:' + g + "deg;--g:" + -g * .55 + "deg;--s:" + (c ? .7 : 1.15) + '"/>'; }).join("");
    return '<li data-rv><a href="' + r.url + '" target="_blank" rel="noopener"><svg viewBox="0 0 100 130" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' + p + "</svg><strong>" + r.nome + "</strong><span>" + r.perfil + "<b>↗</b></span></a></li>";
  }).join("");
  $("#rodRedes").insertAdjacentHTML("beforeend", K.redes.map(function (r) { return '<a href="' + r.url + '" target="_blank" rel="noopener">' + r.nome + "</a>"; }).join(""));
  $$(".zap-n").forEach(function (e) { e.textContent = K.whatsappTexto; });

  $$(".fluido").forEach(function (e) {
    var d = e.dataset, forte = !!e.closest(".musica,.frase");
    d.c1 = "#070707"; d.c2 = forte ? "#6e0a05" : "#3d0503"; d.c3 = forte ? "#d9170e" : "#a3100a"; d.c4 = forte ? "#1a0302" : "#070707"; d.grao = "0"; d.deformacao = "1.7"; d.velocidade = "1.5"; d.qualidade = ".3";
  });

  /* ---------- idioma ---------- */
  $$("[data-en]").forEach(function (e) { e.dataset.pt = e.innerHTML; });
  function fraseEmPalavras() {
    var p = $("#fraseTexto"), v = /propósito|purpose/i;
    p.innerHTML = p.textContent.trim().split(/\s+/).map(function (w) { return '<span class="' + (v.test(w) ? "v" : "") + '">' + w + "</span>"; }).join(" ");
  }
  function falar(l) {
    idioma = l; raiz.lang = l === "pt" ? "pt-BR" : "en";
    $$("[data-en]").forEach(function (e) { e.innerHTML = l === "pt" ? e.dataset.pt : e.dataset.en; });
    $$("#idioma b").forEach(function (b, i) { b.classList.toggle("on", (i === 0) === (l === "pt")); });
    $$("[data-zap]").forEach(function (a) { a.href = "https://wa.me/" + K.whatsapp + "?text=" + encodeURIComponent(K.mensagem[l]); });
    var vm = $("#verMais"); vm.textContent = rotuloMais(); fraseEmPalavras();
    try { localStorage.setItem("offtide-idioma", l); } catch (e) {}
    medir();
  }
  function rotuloMais() { var t = $("#release").classList.contains("tudo"); return idioma === "pt" ? (t ? "Ver menos" : "Ver mais") : (t ? "Show less" : "Read more"); }
  $("#idioma").onclick = function () { falar(idioma === "pt" ? "en" : "pt"); };
  $("#verMais").onclick = function () { var t = $("#release").classList.toggle("tudo"); this.setAttribute("aria-expanded", t); this.textContent = rotuloMais(); medir(); };

  /* ---------- avisos e cópia ---------- */
  var tAviso; function avisar(t) { var a = $("#aviso"); a.textContent = t; a.classList.add("on"); clearTimeout(tAviso); tAviso = setTimeout(function () { a.classList.remove("on"); }, 2400); }
  function copiar(t, ok) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { avisar(ok); }, function () { prompt(idioma === "pt" ? "Copie o texto:" : "Copy the text:", t); }); }
  $("#copiar").onclick = function () { copiar($$("[data-rel]").map(function (p) { return p.textContent.trim(); }).join("\n\n"), idioma === "pt" ? "Release copiado" : "Release copied"); };
  $("#copiarZap").onclick = function () { copiar("+" + K.whatsapp, idioma === "pt" ? "Número copiado" : "Number copied"); };

  /* ---------- faixas ---------- */
  var itens = $$(".faixa");
  function abrir(i, sempre) {
    itens.forEach(function (li, j) {
      var abre = j === i && (sempre || !li.classList.contains("aberta")), pl = $(".player", li);
      li.classList.toggle("aberta", abre); $("button", li).setAttribute("aria-expanded", abre);
      if (abre) { if (!pl.firstChild) { var f = K.faixas[j], q = document.createElement("iframe"); q.src = f.player; q.title = f.nome; q.allow = "autoplay; encrypted-media; clipboard-write; fullscreen"; q.className = /apple/.test(f.player) ? "alto" : /album/.test(f.player) ? "medio" : ""; pl.appendChild(q); } }
      else pl.innerHTML = "";   // fecha = para o som
    });
    $("#capaSolta").classList.remove("on"); setTimeout(medir, 650);
  }
  itens.forEach(function (li, i) {
    var b = $("button", li), c = $("#capaSolta"); b.onclick = function () { abrir(i); };
    if (!mouse) return;
    b.addEventListener("pointermove", function (e) { if (li.classList.contains("aberta")) return; $("img", c).src = b.dataset.capa; var r = $(".faixa-vao", b).getBoundingClientRect(), l = $("#faixas").getBoundingClientRect(), tam = r.width; c.style.width = tam + "px"; c.style.transform = "translate(" + r.left + "px," + lim(e.clientY - tam / 2, Math.max(8, l.top), Math.max(l.top, Math.min(innerHeight - 8, l.bottom) - tam)) + "px)"; c.classList.add("on"); });
    b.addEventListener("pointerleave", function () { c.classList.remove("on"); });
  });
  document.body.appendChild($("#capaSolta"));

  /* ---------- suportes: o fio segue o nome ---------- */
  var cartao = $("#cartao"), nomes = $$("#suportesLista li"), ativo = 0, pausa = false;
  function acender(i) { nomes.forEach(function (n, j) { n.classList.toggle("on", j === i); }); var r = nomes[i].getBoundingClientRect(), c = cartao.getBoundingClientRect(); cartao.style.setProperty("--px", (r.left - c.left + r.width / 2) + "px"); }
  nomes.forEach(function (n, i) { n.addEventListener("pointerenter", function () { pausa = true; ativo = i; acender(i); }); });
  cartao.addEventListener("pointerleave", function () { pausa = false; });
  if (!parado) setInterval(function () { var r = cartao.getBoundingClientRect(); if (pausa || r.bottom < 0 || r.top > innerHeight || $("#suportes").classList.contains("coberto")) return; ativo = (ativo + 1) % nomes.length; acender(ativo); }, 1500);

  /* ---------- vídeos ---------- */
  var previas = $$("video[data-src]"), cin = $("#cinema"), cv = $("video", cin);
  $$("[data-video]").forEach(function (b) { b.onclick = function () { cv.src = "assets/video/v" + b.dataset.video + ".mp4"; cin.showModal(); previas.forEach(function (v) { v.pause(); }); cv.volume = 1; cv.play().catch(function () {}); }; });
  $("#fechaCinema").onclick = function () { cin.close(); };
  cin.addEventListener("close", function () { cv.pause(); cv.removeAttribute("src"); cv.load(); pedir(); });

  function verSet() {
    // o YouTube recusa o player em endereço local: na prévia, abre o vídeo no site deles
    if (/^(localhost|127\.|$)/.test(location.hostname)) { window.open("https://youtu.be/" + K.set, "_blank", "noopener"); return; }
    var t = $("#setTela"); if ($("iframe", t.parentNode)) return;
    var q = document.createElement("iframe"); q.src = "https://www.youtube.com/embed/" + K.set + "?autoplay=1&rel=0&playsinline=1"; q.title = "OFFTIDE · Live @ Secret Sunset Spot"; q.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture"; q.allowFullscreen = true; q.referrerPolicy = "strict-origin-when-cross-origin"; q.className = "set-tela"; t.replaceWith(q);
  }
  $("#setTela").onclick = $("#setVer").onclick = verSet;

  /* ---------- menu e âncoras ---------- */
  function menu(v) { document.body.classList.toggle("menu-aberto", v); var b = $("#abreMenu"); b.setAttribute("aria-expanded", v); b.textContent = v ? (idioma === "pt" ? "Fechar" : "Close") : "Menu"; }
  $("#abreMenu").onclick = function () { menu(!document.body.classList.contains("menu-aberto")); };
  addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a || a.hasAttribute("data-zap")) return;
    var i = blocos.findIndex(function (b) { return "#" + b.el.id === a.getAttribute("href"); }); if (i < 0) return;
    e.preventDefault(); menu(false);
    if (a.dataset.abre) abrir(+a.dataset.abre, true);
    scrollTo({ top: blocos[i].t + (a.getAttribute("href") === "#release" && !cel.matches ? tela * .12 : 0), behavior: "auto" });
  });

  /* ---------- medidas ---------- */
  var blocos = $$(".bloco").map(function (el) { return { el: el, rv: $$("[data-rv],[data-foto],.rod-nome", el), peso: $$("[data-peso]", el), espera: el.dataset.altura || el.id === "rodape" || parado ? 0 : +(el.dataset.espera || 22) / 100 }; });
  var tela = innerHeight, sonda = document.createElement("div"); sonda.style.cssText = "position:absolute;top:0;visibility:hidden;pointer-events:none;height:var(--tela);width:1px"; document.body.appendChild(sonda);
  $$("[data-altura]").forEach(function (e) { e.style.setProperty("--n", parado ? 100 : e.dataset.altura); });
  function encaixar() {   // títulos na largura toda, medidos no peso final
    $$("[data-cheia]").forEach(function (h) {
      h.style.transform = ""; var w = h.clientWidth, p = h.style.fontWeight; h.style.fontWeight = 860; h.style.fontSize = "100px"; h.style.width = "max-content";
      var l = h.getBoundingClientRect().width / escalaDe(h); h.style.width = "";
      var t = 100 * w / l; if (h.closest(".destaque")) t = Math.min(t, tela * (cel.matches ? 1 : .66)); else t = Math.min(t, tela * .74);
      h.style.fontSize = t + "px"; h.style.fontWeight = p; h.style.transform = "scaleX(" + Math.min(1.34, 100 * w / l / t) + ")";
    });
  }
  function escalaDe(h) { return h.closest(".bloco").__e || 1; }
  function medir() {
    if (!blocos) return; tela = sonda.offsetHeight || innerHeight; encaixar();
    var y = 0; blocos.forEach(function (b) { b.h = b.el.offsetHeight; b.e = Math.round(b.espera * tela); b.el.style.marginBottom = b.e ? b.e + "px" : ""; b.t = y; b.el.dataset.t = y; y += b.h + b.e; b.el.style.setProperty("--gruda", Math.min(0, tela - b.h) + "px"); });
    pedir();
  }

  /* ---------- rolagem ---------- */
  var pedido = false, ultimoY = 0; function pedir() { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } }
  var hero = $("#heroFoto"), heroNome = $("#heroNome"), heroNeg = $("#heroNeg"), heroNegI = $("#heroNeg>div"), relPalco = $("#release .palco"), camadas = $$("#camadas img"), vPista = $("#vivoPista"), vTela = $("#vivoTela"), vPalco = $(".vivo-palco"), cols = $$(".coluna"), topo = $("#topo");
  function quadro() {
    pedido = false; var y = Math.max(0, scrollY), W = innerWidth, m = cel.matches;
    if (Math.abs(y - ultimoY) > 6) { topo.classList.toggle("some", y > ultimoY && y > tela * .3 && !document.body.classList.contains("menu-aberto")); ultimoY = y; }
    blocos.forEach(function (b, i) {
      var c = i === blocos.length - 1 ? 0 : faixa(y, b.t + b.h + b.e - tela, b.t + b.h + b.e), fora = y + tela * 1.2 < b.t || c >= 1;
      if (b.c !== c) { b.c = c; b.el.classList.toggle("coberto", c >= 1); b.el.__e = parado ? 1 : 1 - .09 * c; b.el.style.transform = c > 0 && c < 1 && !parado ? "scale(" + b.el.__e + ")" : ""; b.el.style.setProperty("--cobre", c * .72); }
      if (fora) return;
      if (!parado) {
        b.rv.forEach(function (e) { var r = e.getBoundingClientRect(), t = r.top - (e.classList.contains("on") || e.hasAttribute("data-foto") || e.classList.contains("rod-nome") ? 0 : 56); e.classList.toggle("on", t < tela * .93 && r.bottom > -40); });
        var st = b.t - y; b.peso.forEach(function (e) { var r = e.getBoundingClientRect(), alto = (e.closest(".palco") && !m) || r.bottom - b.el.getBoundingClientRect().top < tela * 1.1, t = alto ? faixa(st, tela * .62, tela * .04) : faixa(r.top + Math.min(r.height, tela * .4) * .5, tela * 1.02, tela * .5); e.style.fontWeight = Math.round(140 + 720 * suave(t)); });
      }
      var p = faixa(y, b.t, b.t + b.h - tela), id = b.el.id;
      if (parado) return;
      if (id === "inicio") {
        // a foto sobe por trás do nome; o nome desce até o peito e deixa o rosto livre
        var q = suave(faixa(p, 0, .9)), base = hero.__t || (hero.__t = hero.offsetTop), n0 = heroNome.offsetTop, nh = heroNome.offsetHeight, lado = heroNome.offsetLeft;
        var ft = base + (lado - base) * q, fb = lado * q, ny = (tela - lado - nh - tela * .035 - n0) * suave(faixa(p, .12, .9));
        hero.style.top = ft + "px"; hero.style.bottom = fb + "px";
        heroNome.style.transform = heroNeg.style.transform = "translateY(" + ny + "px)";
        heroNegI.style.transform = "translateY(" + (ft - n0 - ny) + "px)"; heroNegI.style.height = tela - ft - fb + "px";
      } else if (id === "release" && !m) {
        var g = suave(faixa(p, .3, .72)); relPalco.style.setProperty("--x", (24 - 22.5 * g) + "vw"); relPalco.style.setProperty("--b", faixa(p, .5, .72)); $(".release-b").style.visibility = p < .5 ? "hidden" : "";
      } else if (id === "frase") {
        var n = camadas.length, passo = 500, an = p * (n * passo - 420) + 330;
        camadas.forEach(function (im, k) {
          var f = K.frase[k], z = an - k * passo - 500, o = m ? faixa(z, -1300, -500) : faixa(z, -1000, -420) * (1 - faixa(z, 250, 640));
          im.style.visibility = o > 0 ? "" : "hidden"; if (o <= 0) return;
          im.style.width = f[3] * (m ? 1.75 : 1) + "vw"; im.style.opacity = o;
          im.style.transform = "translate(-50%,-50%) translate3d(" + (m ? f[1] * .5 : f[1]) + "vw," + (m ? (k % 2 ? 1 : -1) * (40 + Math.abs(f[2]) * .3) : f[2]) + "vh," + z + "px)";
        });
        var ps = $$("#fraseTexto span"); ps.forEach(function (s, k) { s.classList.toggle("on", p > .06 + .55 * k / ps.length); });
      } else if (id === "aovivo") {
        var v = suave(faixa(y, b.t, b.t + vPista.offsetHeight - tela * 1.15)), ve = $(".vivo-e"), vd = $(".vivo-d"), cx = m ? 0 : (ve.offsetWidth - vd.offsetWidth) / 2 * (1 - v), w0 = m ? W - 32 : W * .24, h0 = m ? (W - 32) * .62 : tela * .58;
        vPalco.style.setProperty("--cx", cx + "px"); vPalco.style.setProperty("--w", w0 + (W - w0) * v + "px"); vPalco.style.setProperty("--h", h0 + (tela - h0) * v + "px"); vPalco.style.setProperty("--g", (1 - faixa(v, .35, .95)).toFixed(3));
      } else if (id === "fotos" && !m) {
        cols.forEach(function (c, k) { c.style.setProperty("--d", (.5 - p) * [90, -170, 150][k] + "px"); });
      }
    });
    previas.forEach(function (v) {
      var r = v.getBoundingClientRect(), ve = r.bottom > 0 && r.top < innerHeight && !v.closest(".coberto") && !cin.open && !parado;
      if (ve) { if (!v.src) v.src = v.dataset.src; if (v.paused) v.play().catch(function () {}); } else if (!v.paused) v.pause();
    });
  }
  addEventListener("scroll", pedir, { passive: true });
  var larg = innerWidth, alt = innerHeight, tR;
  addEventListener("resize", function () { if (innerWidth === larg && !mouse) return; larg = innerWidth; clearTimeout(tR); tR = setTimeout(function () { hero.style.top = ""; hero.__t = 0; if (cel.matches) { relPalco.removeAttribute("style"); $(".release-b").style.visibility = ""; } medir(); }, 120); });
  addEventListener("load", medir);
  new ResizeObserver(function () { clearTimeout(tR); tR = setTimeout(medir, 80); }).observe($("#site"));

  /* ---------- começo ---------- */
  var salvo = "pt"; try { salvo = localStorage.getItem("offtide-idioma") || "pt"; } catch (e) {}
  if (/[?&]lang=en/.test(location.search)) salvo = "en";
  falar(salvo);
  var ent = $("#entrada"), conta = $("#conta"), ini = performance.now(), pronto = false, dur = 1500;
  var img = $("#heroFoto img"), espera = Promise.all([document.fonts.load("860 40px Sofia"), img.decode ? img.decode().catch(function () {}) : 0]);
  Promise.race([espera, new Promise(function (r) { setTimeout(r, 4500); })]).then(function () { pronto = true; medir(); });
  function sair() {
    if (!ent || ent.classList.contains("sai")) return; conta.textContent = "100"; ent.classList.add("sai"); document.body.classList.remove("carregando");
    setTimeout(function () { ent.classList.add("fim"); }, 1050);
    var h = location.hash && blocos.find(function (b) { return "#" + b.el.id === location.hash; }); if (h) scrollTo(0, h.t);
  }
  if (parado) sair(); else (function contar(a) {
    var t = Math.min(pronto ? 1 : .92, (a - ini) / dur), v = Math.round(100 * (1 - Math.pow(1 - lim(t, 0, 1), 2)));
    conta.textContent = ("00" + v).slice(-3); ent.style.setProperty("--c", v / 100); if (t >= 1) sair(); else requestAnimationFrame(contar);
  })(ini);
})();
