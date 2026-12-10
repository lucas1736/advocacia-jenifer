/* Scripts do site: preenche dados de config.js/articles.js e cuida da interface. */
(function () {
  "use strict";

  var S = window.SITE;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var esc = function (t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var ativas = function () { return S.areas.filter(function (a) { return a.ativo; }); };
  var waLink = function (msg) {
    return "https://wa.me/" + S.contato.whatsapp + "?text=" + encodeURIComponent(msg || S.contato.whatsappMensagem);
  };

  /* ---------- Dados fixos (data-bind, links, endereço, horário, redes) ---------- */
  function preencherDados() {
    var mapa = {
      nome: S.advogada.nome,
      nomeCompleto: S.advogada.nomeCompleto,
      oab: S.advogada.oab,
      cidade: S.advogada.cidade,
      slogan: S.escritorio.slogan,
      apresentacao: S.escritorio.apresentacao,
      telefone: S.contato.telefone,
      email: S.contato.email
    };
    $$("[data-bind]").forEach(function (el) {
      var k = el.getAttribute("data-bind");
      if (k in mapa) el.textContent = mapa[k];
    });
    $$("[data-tel]").forEach(function (el) { el.href = "tel:" + S.contato.telefoneLink; });
    $$("[data-mail]").forEach(function (el) { el.href = "mailto:" + S.contato.email; });
    $$("[data-whatsapp]").forEach(function (el) { el.href = waLink(el.getAttribute("data-msg")); });
    $$("[data-foto]").forEach(function (img) {
      img.src = S.sobre.foto;
      img.alt = S.sobre.fotoAlt;
      img.addEventListener("error", function () { img.classList.add("is-broken"); });
      if (img.complete && !img.naturalWidth) img.classList.add("is-broken");
    });
    var hora = $("[data-horario]");
    if (hora) hora.innerHTML = S.contato.horario.map(function (h) {
      return "<div><strong>" + esc(h.dias) + "</strong><br>" + esc(h.hora) + "</div>";
    }).join("");
    var end = $("[data-endereco]");
    if (end) {
      if (S.contato.endereco.length) end.innerHTML = S.contato.endereco.map(esc).join("<br>");
      else end.hidden = true;
    }
    var redes = S.contato.redes.filter(function (r) { return r.url; });
    $$("[data-redes]").forEach(function (el) {
      el.innerHTML = redes.map(function (r) {
        return '<a href="' + esc(r.url) + '" target="_blank" rel="noopener" aria-label="' + esc(r.nome) + '" title="' + esc(r.nome) + '"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg></a>';
      }).join("");
      el.hidden = !redes.length;
    });
    $$("[data-ano]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    var online = $("[data-online]");
    if (online) online.hidden = !S.contato.atendimentoOnline;
  }

  /* ---------- Áreas, diferenciais, FAQ ---------- */
  function renderAreas() {
    var el = $("[data-areas]");
    if (!el) return;
    var lim = el.getAttribute("data-limite");
    var lista = ativas().slice(0, lim ? +lim : undefined);
    el.innerHTML = lista.map(function (a) {
      return '<article class="card area-card reveal' + (a.prioritaria ? " area-card--prioritaria" : "") + '"><div class="area-card__head"><div>' +
        (a.prioritaria ? '<span class="badge-prio">Área prioritária</span>' : "") + "<h3>" + esc(a.nome) +
        "</h3></div></div><p>" + esc(a.resumo) + "</p><ul>" +
        a.itens.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></article>";
    }).join("");
  }

  function renderDiferenciais() {
    var el = $("[data-diferenciais]");
    if (!el) return;
    el.innerHTML = S.diferenciais.map(function (d) {
      return '<div class="card card--diff reveal"><h3>' + esc(d.titulo) + "</h3><p>" + esc(d.texto) + "</p></div>";
    }).join("");
  }

  function renderFaq() {
    var el = $("[data-faq]");
    if (!el) return;
    el.innerHTML = S.faq.map(function (f) {
      return "<details class=\"reveal\"><summary>" + esc(f.pergunta) + '</summary><div class="faq__a"><p>' +
        esc(f.resposta) + "</p></div></details>";
    }).join("");
  }

  /* ---------- Página Sobre ---------- */
  function renderSobre() {
    if (!$("[data-valores]")) return;
    var li = function (arr, fn) { return arr.map(fn).join(""); };
    $("[data-formacao]").innerHTML = li(S.sobre.formacao, function (f) {
      return "<li><strong>" + esc(f.titulo) + "</strong><span>" + esc(f.instituicao) + " · " + esc(f.periodo) + "</span></li>";
    });
    $("[data-experiencia]").innerHTML = li(S.sobre.experiencia, function (f) {
      return "<li><strong>" + esc(f.cargo) + "</strong><span>" + esc(f.local) + " · " + esc(f.periodo) + "</span></li>";
    });
    $("[data-especializacoes]").innerHTML = li(S.sobre.especializacoes, function (e) { return "<li><span>" + esc(e) + "</span></li>"; });
    // Oculta títulos de seções vazias (especializações ou experiência ainda não informadas)
    ["[data-especializacoes]", "[data-experiencia]"].forEach(function (sel) {
      var lista = $(sel);
      if (lista && !lista.children.length) { lista.hidden = true; if (lista.previousElementSibling) lista.previousElementSibling.hidden = true; }
    });
    var filo = $("[data-bind='filosofia']");
    if (filo) filo.textContent = S.sobre.filosofia;
    $("[data-trajetoria]").innerHTML = S.sobre.trajetoria.split("\n").map(function (p) { return esc(p); }).join("<br><br>");
    $("[data-valores]").innerHTML = li(S.sobre.valores, function (v) {
      return '<div class="value"><h4>' + esc(v.titulo) + "</h4><p>" + esc(v.texto) + "</p></div>";
    });
  }

  /* ---------- Central de artigos ---------- */
  function cardArtigo(a) {
    return '<article class="article-card reveal"><span class="tag">' + esc(CATEGORIAS[a.categoria] || a.categoria) +
      '</span><h3><a href="artigo.html?id=' + encodeURIComponent(a.slug) + '">' + esc(a.pergunta) + "</a></h3><p>" +
      esc(a.resumo) + '</p><div class="article-card__foot"><span class="card__more">Ler artigo</span></div></article>';
  }

  function renderArtigos() {
    var el = $("[data-artigos]");
    if (!el) return;
    var chips = $("[data-chips]");
    var busca = $("[data-busca] input");
    var categoria = "";
    if (chips) {
      var todas = ['<button type="button" class="chip" aria-pressed="true" data-cat="">Todas</button>'];
      Object.keys(CATEGORIAS).forEach(function (k) {
        todas.push('<button type="button" class="chip" aria-pressed="false" data-cat="' + k + '">' + esc(CATEGORIAS[k]) + "</button>");
      });
      chips.innerHTML = todas.join("");
      var pre = new URLSearchParams(location.search).get("categoria");
      if (pre && CATEGORIAS[pre]) categoria = pre;
      $$(".chip", chips).forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-cat") === categoria ? "true" : "false");
        b.addEventListener("click", function () {
          categoria = b.getAttribute("data-cat");
          $$(".chip", chips).forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
          atualizar();
        });
      });
    }
    var atualizar = function () {
      var q = busca ? busca.value.trim().toLowerCase() : "";
      var lista = ARTIGOS.filter(function (a) {
        var texto = (a.pergunta + " " + a.resumo + " " + (a.tags || []).join(" ")).toLowerCase();
        return (!categoria || a.categoria === categoria) && (!q || texto.indexOf(q) !== -1);
      });
      el.innerHTML = lista.length ? lista.map(cardArtigo).join("") :
        '<p class="empty">Nenhum artigo encontrado. Tente outro termo ou <a href="contato.html">entre em contato</a>.</p>';
      observar(el);
    };
    if (busca) busca.addEventListener("input", atualizar);
    atualizar();
  }

  function renderArtigo() {
    var el = $("[data-artigo]");
    if (!el) return;
    var id = new URLSearchParams(location.search).get("id");
    var idx = -1;
    ARTIGOS.forEach(function (x, i) { if (x.slug === id) idx = i; });
    var a = ARTIGOS[idx];
    if (!a) {
      el.innerHTML = '<div class="container article-missing"><h1>Artigo não encontrado</h1>' +
        '<p><a class="btn btn--ghost" href="duvidas.html">Voltar à Central</a></p></div>';
      document.title = "Artigo não encontrado | " + S.advogada.nome;
      return;
    }
    document.title = a.pergunta + " | " + S.advogada.nome;
    var lista = function (itens) { return "<ul>" + itens.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>"; };
    var bloco = function (titulo, corpo) { return '<section class="article__block"><h2>' + titulo + "</h2>" + corpo + "</section>"; };
    var anterior = ARTIGOS[idx - 1], proximo = ARTIGOS[idx + 1];
    var nav = '<nav class="article__nav">' +
      (anterior ? '<a href="artigo.html?id=' + encodeURIComponent(anterior.slug) + '">← ' + esc(anterior.pergunta) + "</a>" : "<span></span>") +
      (proximo ? '<a href="artigo.html?id=' + encodeURIComponent(proximo.slug) + '">' + esc(proximo.pergunta) + " →</a>" : "") + "</nav>";
    el.innerHTML =
      '<div class="container article">' +
      '<nav class="crumbs" aria-label="Caminho"><a href="index.html">Início</a> / <a href="duvidas.html">Central</a> / ' + esc(CATEGORIAS[a.categoria]) + "</nav>" +
      '<header class="article__head"><span class="tag">' + esc(CATEGORIAS[a.categoria]) + "</span>" +
      "<h1>" + esc(a.pergunta) + '</h1><p class="lead">' + esc(a.resumo) + "</p></header>" +
      bloco("Entenda", a.explicacao.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("")) +
      (a.direitos ? bloco("Direitos envolvidos", lista(a.direitos)) : "") +
      (a.passos ? bloco("Passos iniciais", "<ol>" + a.passos.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ol>") : "") +
      (a.documentos ? bloco("Documentos que podem ajudar", lista(a.documentos)) : "") +
      (a.quandoProcurar ? '<div class="article__block--box"><h2>Quando procurar orientação</h2><p>' + esc(a.quandoProcurar) + "</p></div>" : "") +
      '<div class="article__block--cta"><h2>Quer orientação sobre o seu caso?</h2>' +
      "<p>Cada situação é única. Converse com a advogada para uma análise individual.</p>" +
      '<div class="btn-row"><a class="btn btn--gold" data-whatsapp data-msg="' + esc("Olá! Li o artigo \"" + a.pergunta + "\" e gostaria de uma orientação.") + '" target="_blank" rel="noopener">Falar pelo WhatsApp</a>' +
      '<a class="btn btn--ghost-light" href="contato.html?categoria=' + encodeURIComponent(a.categoria) + '&tema=' + encodeURIComponent(a.pergunta) + '">Enviar mensagem</a></div></div>' +
      '<p class="disclaimer-small">Conteúdo informativo e geral, que não substitui a análise do seu caso concreto. Não há promessa de resultado.</p>' +
      nav + "</div>";
    preencherDados();
  }

  /* ---------- Formulário de contato (LGPD) ---------- */
  function iniciarFormulario() {
    var form = $("[data-form]");
    if (!form) return;
    var sel = $("[name=area]", form);
    if (sel) sel.innerHTML = '<option value="">Selecione (opcional)</option>' + ativas().map(function (a) {
      return '<option value="' + esc(a.nome) + '">' + esc(a.nome) + "</option>";
    }).join("") + '<option value="Outro assunto">Outro assunto</option>';
    var params = new URLSearchParams(location.search);
    var areaPre = S.areas.filter(function (a) { return a.id === params.get("categoria") && a.ativo; })[0];
    if (sel && areaPre) sel.value = areaPre.nome;
    var tema = $("[name=tema]", form);
    if (tema && params.get("tema")) tema.value = params.get("tema");
    var status = $("[data-form-status]", form);
    var mostrar = function (ok, texto) {
      status.textContent = texto;
      status.className = "form-status " + (ok ? "is-ok" : "is-err");
    };
    var validar = function (campo) {
      var wrap = campo.closest(".field");
      if (!wrap) return;
      wrap.classList.toggle("is-invalid", !campo.checkValidity());
    };
    $$("input, select, textarea", form).forEach(function (c) {
      c.addEventListener("blur", function () { validar(c); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.querySelector("[name=website]") && form.querySelector("[name=website]").value) return; // honeypot
      var valido = true;
      $$("input, select, textarea", form).forEach(function (c) { validar(c); if (!c.checkValidity()) valido = false; });
      if (!valido) { mostrar(false, "Revise os campos destacados."); return; }
      var lgpd = form.querySelector("[name=lgpd]");
      if (!lgpd.checked) { mostrar(false, "Para enviar, é necessário concordar com o tratamento dos dados."); return; }

      var fd = new FormData(form);
      if (S.contato.formularioEndpoint) {
        var btn = form.querySelector("button[type=submit]");
        btn.disabled = true;
        fetch(S.contato.formularioEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: fd })
          .then(function (r) { if (!r.ok) throw new Error(); form.reset(); mostrar(true, "Mensagem enviada. Retornaremos o contato em breve."); })
          .catch(function () { mostrar(false, "Não foi possível enviar agora. Tente pelo WhatsApp ou e-mail."); })
          .then(function () { btn.disabled = false; });
      } else {
        var corpo = "Nome: " + fd.get("nome") + "\nTelefone: " + fd.get("telefone") + "\nE-mail: " + fd.get("email") +
          "\nÁrea: " + (fd.get("area") || "-") + "\nAssunto do artigo: " + (fd.get("tema") || "-") + "\n\n" + (fd.get("mensagem") || "");
        var assunto = "Contato pelo site" + (fd.get("area") ? " - " + fd.get("area") : "") + (fd.get("tema") ? ": " + fd.get("tema") : "");
        location.href = "mailto:" + S.contato.email + "?subject=" + encodeURIComponent(assunto) +
          "&body=" + encodeURIComponent(corpo);
        mostrar(true, "Se o aplicativo de e-mail não abrir, escreva para " + S.contato.email + ".");
      }
    });
  }

  /* ---------- Cabeçalho, menu e animações ---------- */
  function iniciarHeader() {
    var header = $(".site-header");
    if (!header) return;
    var onScroll = function () { header.classList.toggle("is-solid", window.scrollY > 10); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    var toggle = $(".nav-toggle");
    var nav = $(".nav");
    if (toggle && nav) {
      var fechar = function () { header.classList.remove("nav-open"); toggle.setAttribute("aria-expanded", "false"); };
      toggle.addEventListener("click", function () {
        var aberto = header.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", aberto ? "true" : "false");
      });
      $$("a", nav).forEach(function (a) { a.addEventListener("click", fechar); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") fechar(); });
    }
    var atual = location.pathname.split("/").pop() || "index.html";
    $$(".nav a").forEach(function (a) {
      if (a.getAttribute("href") === atual) a.setAttribute("aria-current", "page");
    });
  }

  var observer = null;
  function observar(raiz) {
    var els = $$(".reveal", raiz || document);
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-visible"); observer.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
    }
    els.forEach(function (el) { if (!el.classList.contains("is-visible")) observer.observe(el); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    preencherDados();
    renderAreas();
    renderDiferenciais();
    renderFaq();
    renderSobre();
    renderArtigos();
    renderArtigo();
    iniciarFormulario();
    iniciarHeader();
    observar();
  });
})();
