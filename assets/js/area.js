// Área restrita do 1972corp: login por código SMS (Supabase do AXIA) e painel de empresas e marcas.
// A chave publishable é pública por natureza; quem protege os dados são as funções c1972_* do banco,
// que só respondem para celulares cadastrados em c1972_acessos (ver Projetos IA/1972corp-backend/area-empresas.sql).
(function () {
  // Não deixa a área ser aberta dentro de outro site (proteção contra clickjacking)
  if (window.top !== window.self) {
    try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.innerHTML = ''; }
    return;
  }

  var SUPABASE_URL = 'https://sodztpnfelmntvnbmzff.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_jADhJfITu4l9-GvFv-csLA_1ik6DE16';
  var BUCKET = 'c1972-empresas';

  var $ = function (id) { return document.getElementById(id); };
  var formCel = $('form-celular'), formCod = $('form-codigo'), msg = $('area-msg');
  var login = $('area-login'), painel = $('area-painel');
  var celular = '';

  if (!window.supabase) { msg.textContent = 'Não foi possível carregar o login. Recarregue a página.'; return; }
  var sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, storageKey: 'c1972-auth' } });

  function aviso(t, erro) { msg.textContent = t || ''; msg.style.color = erro ? '#b42318' : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dataBR(d) { return /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? d.split('-').reverse().join('/') : (d || ''); }
  function normalizar(v) {
    var n = String(v || '').replace(/\D/g, '');
    if (n.length === 10 || n.length === 11) n = '55' + n;
    return /^55\d{10,11}$/.test(n) ? n : null;
  }

  // Só aceita links http(s) e e-mails simples vindos do banco
  function urlSegura(u) { return /^https?:\/\/[^\s"<>]+$/i.test(u || '') ? u : ''; }
  function emailSeguro(e) { return /^[^\s@"<>]+@[^\s@"<>]+\.[^\s@"<>]+$/.test(e || '') ? e : ''; }

  var empresas = [];
  var ROTULO = { ok: 'Em dia', atencao: 'Atenção', pendente: 'Pendente' };

  function linha(rotulo, valor) {
    return valor ? '<tr><th scope="row">' + esc(rotulo) + '</th><td>' + valor + '</td></tr>' : '';
  }

  function cartao(e, i) {
    var siteOk = urlSegura(e.site), emailOk = emailSeguro(e.email);
    var site = siteOk ? '<a href="' + esc(siteOk) + '" target="_blank" rel="noopener noreferrer">' + esc(siteOk.replace(/^https?:\/\//, '')) + '</a>' : '';
    var email = emailOk ? '<a href="mailto:' + esc(emailOk) + '">' + esc(emailOk) + '</a>' : '';
    var dados = '<table class="ficha">' +
      linha('Atividade', esc(e.atividade)) + linha('Situação', esc(e.situacao)) +
      linha('CNPJ', esc(e.cnpj || 'Não cadastrado')) + linha('Site', site) + linha('E-mail', email) + '</table>';

    var marcas = (e.inpi || []).map(function (m) {
      return '<div class="marca-inpi"><h4>' + esc(m.apresentacao || e.marca || 'Marca') + '</h4><table class="ficha">' +
        linha('Processo INPI', esc(m.processo)) + linha('Classe', esc(m.classe)) + linha('Especificação', esc(m.especificacao)) +
        linha('Depósito', esc(dataBR(m.deposito))) + (m.concessao ? linha('Concessão', esc(dataBR(m.concessao))) : '') + (m.vigencia ? linha('Vigente até', esc(dataBR(m.vigencia))) : '') + linha('Situação', esc(m.situacao)) + linha('Próximo prazo', esc(m.proximo_prazo)) +
        '</table></div>';
    }).join('') || '<p class="sem-fotos">Nenhuma marca cadastrada.</p>';

    var ind = (e.indicadores || []).map(function (x) {
      var st = x.status || 'pendente';
      return '<li><span class="status status-' + esc(st) + '">' + esc(ROTULO[st] || st) + '</span> <strong>' + esc(x.nome) + ':</strong> ' + esc(x.valor) + '</li>';
    }).join('');

    var docs = (e.documentos || []).length
      ? '<button class="botao botao-contorno" type="button" data-docs="' + i + '">Documentos (' + e.documentos.length + ')</button>' : '';

    return '<article class="cartao empresa">' +
      '<div class="corpo">' +
        '<span class="meta">' + esc(e.marca || '') + '</span>' +
        '<h3>' + esc(e.nome) + '</h3>' +
        '<h4>Dados cadastrais</h4>' + dados +
        '<h4>Marca no INPI</h4>' + marcas +
        (ind ? '<h4>Indicadores</h4><ul class="indicadores">' + ind + '</ul>' : '') +
        (e.observacoes ? '<p class="meta">' + esc(e.observacoes) + '</p>' : '') +
        '<div class="rodape-cartao">' + docs + '</div>' +
      '</div></article>';
  }

  // ---------- Documentos (só admin; link temporário de 5 minutos) ----------
  var dlg = document.createElement('dialog');
  dlg.className = 'galeria documentos';
  dlg.innerHTML = '<div class="topo-galeria"><h2 id="docs-titulo"></h2><button class="fechar" type="button">Fechar</button></div><div id="docs-lista" class="docs-lista-corpo"></div>';
  document.body.appendChild(dlg);
  dlg.addEventListener('click', async function (ev) {
    if (ev.target === dlg || ev.target.closest('.fechar')) { dlg.close(); return; }
    var b = ev.target.closest('[data-arquivo]');
    if (!b) return;
    var r = await sb.storage.from(BUCKET).createSignedUrl(b.getAttribute('data-arquivo'), 300);
    if (r.error || !r.data) { b.textContent = 'Arquivo não encontrado'; return; }
    if (r.data.signedUrl.indexOf(SUPABASE_URL + '/') === 0) window.open(r.data.signedUrl, '_blank', 'noopener,noreferrer');
  });
  function abrirDocs(e) {
    $('docs-titulo').textContent = 'Documentos – ' + e.nome;
    $('docs-lista').innerHTML = '<ul class="lista-docs">' + e.documentos.map(function (d) {
      return '<li><button class="botao botao-claro" type="button" data-arquivo="' + esc(d.arquivo) + '">📄 ' + esc(d.nome || d.arquivo.split('/').pop()) + '</button></li>';
    }).join('') + '</ul>';
    dlg.showModal();
  }
  $('area-empresas').addEventListener('click', function (ev) {
    var d = ev.target.closest('[data-docs]');
    if (d) abrirDocs(empresas[+d.getAttribute('data-docs')]);
  });

  async function abrirPainel() {
    var acesso = await sb.rpc('c1972_meu_acesso');
    if (acesso.error || !acesso.data || !acesso.data.length) {
      await sb.auth.signOut();
      aviso('Este celular não tem acesso à área restrita da 1972corp.', true);
      return;
    }
    var lista = await sb.rpc('c1972_listar_empresas');
    if (lista.error) { aviso('Não foi possível carregar as empresas: ' + lista.error.message, true); return; }
    empresas = lista.data || [];
    $('area-nome').textContent = acesso.data[0].nome;
    $('area-empresas').innerHTML = empresas.length ? empresas.map(cartao).join('') : '<p>Nenhuma empresa cadastrada ainda.</p>';
    login.classList.add('oculto');
    painel.classList.remove('oculto');
    aviso('');
  }


  // CAPTCHA (Turnstile): só age se o widget estiver na página
  function captcha() {
    if (!document.querySelector('.cf-turnstile')) return { ok: true };
    var t = window.turnstile && window.turnstile.getResponse();
    return t ? { ok: true, token: t } : { ok: false };
  }
  function captchaReset() { if (document.querySelector('.cf-turnstile') && window.turnstile) window.turnstile.reset(); }

  formCel.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    celular = normalizar(formCel.celular.value);
    if (!celular) { aviso('Informe o celular com DDD.', true); return; }
    var cap = captcha();
    if (!cap.ok) { aviso('Marque a verificação "não sou um robô" antes de pedir o código.', true); return; }
    aviso('Enviando código…');
    var opcoes = { shouldCreateUser: false };
    if (cap.token) opcoes.captchaToken = cap.token;
    var r = await sb.auth.signInWithOtp({ phone: '+' + celular, options: opcoes });
    captchaReset();
    // Mesma resposta para celular cadastrado ou não, para não revelar quem tem acesso.
    if (r.error && /captcha/i.test(r.error.message || '')) { aviso('A verificação "não sou um robô" falhou. Tente de novo.', true); return; }
    if (r.error && r.error.status === 429) { aviso('Muitas tentativas. Aguarde alguns minutos e tente de novo.', true); return; }
    formCel.classList.add('oculto');
    formCod.classList.remove('oculto');
    formCod.codigo.focus();
    aviso('Se este celular tiver acesso, você receberá um código por SMS, válido por 5 minutos.');
  });

  formCod.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    aviso('Conferindo código…');
    var r = await sb.auth.verifyOtp({ phone: '+' + celular, token: formCod.codigo.value.trim(), type: 'sms' });
    if (r.error) { aviso('Código inválido ou vencido. Tente de novo.', true); return; }
    abrirPainel();
  });

  $('trocar-celular').addEventListener('click', function () {
    formCod.classList.add('oculto'); formCel.classList.remove('oculto'); formCod.reset(); aviso('');
  });

  $('sair').addEventListener('click', async function () {
    await sb.auth.signOut();
    painel.classList.add('oculto'); login.classList.remove('oculto');
    formCod.classList.add('oculto'); formCel.classList.remove('oculto'); formCel.reset(); formCod.reset();
    aviso('Você saiu da área restrita.');
  });

  sb.auth.getSession().then(function (r) { if (r.data && r.data.session) abrirPainel(); });
})();
