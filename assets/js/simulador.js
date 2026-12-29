// Simulador: aluguel na pessoa física ou na holding (lucro presumido). Regras de 2027.
// O mesmo arquivo é usado pela página e pelo gerador (tabela pronta), para os números nunca divergirem.
(function (raiz) {
  'use strict';
  // Tabela progressiva mensal do IRPF: [até, alíquota, parcela a deduzir]
  var FAIXAS = [[2428.80, 0, 0], [2826.65, 0.075, 182.16], [3751.05, 0.15, 394.16], [4664.68, 0.225, 675.49], [Infinity, 0.275, 908.73]];
  var DESCONTO_SIMPLIFICADO = 607.20;
  // CBS de 10,4% + IBS de 0,1%, com redução de 70% para locação (LC 214/2025, arts. 261, 344 e 347; Resolução do Senado 61/2026)
  var CBS_IBS = 0.105 * 0.30, REDUTOR_SOCIAL = 600, LIMITE_ANUAL_PF = 240000, LIMITE_IMOVEIS_PF = 3;

  function irpfMensal(renda) {
    var base = Math.max(0, renda - DESCONTO_SIMPLIFICADO);
    var f = FAIXAS.filter(function (x) { return base <= x[0]; })[0];
    var imposto = Math.max(0, base * f[1] - f[2]);
    // Redução da Lei 15.270/2025: zera até R$ 5.000 e diminui até R$ 7.350
    var reducao = renda <= 5000 ? 312.89 : renda < 7350 ? Math.max(0, 978.62 - 0.133145 * renda) : 0;
    return Math.max(0, imposto - Math.min(imposto, reducao));
  }

  function simular(d) {
    var liquidoPF = Math.max(0, d.aluguel - d.despesas);
    var pf = irpfMensal(d.outras + liquidoPF) - irpfMensal(d.outras);
    var consumo = Math.max(0, d.aluguel - REDUTOR_SOCIAL * d.residenciais) * CBS_IBS;
    // A pessoa física só paga CBS e IBS se passar dos dois limites (art. 251)
    var contribuinte = d.aluguel * 12 > LIMITE_ANUAL_PF && d.imoveis > LIMITE_IMOVEIS_PF;
    var pfTotal = pf + (contribuinte ? consumo : 0);
    var base = d.aluguel * 0.32;
    var irpj = base * 0.15, adicional = Math.max(0, base - 20000) * 0.10, csll = base * 0.09;
    var tributos = irpj + adicional + csll + consumo;
    var lucro = Math.max(0, d.aluguel - d.despesas - tributos - d.custo);
    var porSocio = lucro / d.socios;
    var retencao = d.retirar && porSocio > 50000 ? lucro * 0.10 : 0;
    return { pf: pfTotal, irpf: pf, consumoPF: pfTotal - pf, contribuinte: contribuinte, irpj: irpj, adicional: adicional, csll: csll, consumo: consumo, tributos: tributos, custo: d.custo,
      retencao: retencao, holding: tributos + d.custo + retencao, porSocio: porSocio, diferenca: pfTotal - (tributos + d.custo + retencao) };
  }

  // Menor aluguel (de R$ 100 em R$ 100) a partir do qual a holding custa menos, mantidos os outros dados
  function equilibrio(d) {
    for (var a = 1000; a <= 100000; a += 100) {
      if (simular({ imoveis: d.imoveis, residenciais: d.residenciais, aluguel: a, despesas: Math.min(d.despesas, a), outras: d.outras, custo: d.custo, socios: d.socios, retirar: d.retirar }).diferenca > 0) return a;
    }
    return null;
  }

  if (typeof module !== 'undefined' && module.exports) { module.exports = { simular: simular, equilibrio: equilibrio, irpfMensal: irpfMensal }; return; }

  var form = document.getElementById('simulador');
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };
  var reais = function (v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); };
  var num = function (nome, min, max) { var v = parseFloat(form.elements[nome].value); return Math.min(max, Math.max(min, isFinite(v) ? v : min)); };

  function atualizar() {
    var d = { aluguel: num('aluguel', 0, 400000), outras: num('outras', 0, 1000000), custo: num('custo', 0, 100000), socios: Math.round(num('socios', 1, 50)), retirar: form.elements.retirar.checked };
    d.despesas = num('despesas', 0, d.aluguel);
    d.imoveis = Math.round(num('imoveis', 1, 500)); d.residenciais = Math.round(num('residenciais', 0, d.imoveis));
    var r = simular(d), maior = Math.max(r.pf, r.holding, 1), empate = Math.abs(r.diferenca) < 50;
    $('r-veredito').textContent = empate ? 'Os dois custam quase o mesmo.'
      : r.diferenca > 0 ? 'A holding custa ' + reais(r.diferenca) + ' a menos por mês.' : 'A pessoa física custa ' + reais(-r.diferenca) + ' a menos por mês.';
    $('r-ano').textContent = empate ? 'Com esses números, a decisão depende de organização e sucessão, e não do imposto.'
      : 'Em 12 meses, a diferença é de cerca de ' + reais(Math.abs(r.diferenca) * 12) + '.';
    $('r-pf').textContent = reais(r.pf); $('r-pj').textContent = reais(r.holding);
    $('b-pf').setAttribute('width', (r.pf / maior * 100).toFixed(1)); $('b-pj').setAttribute('width', (r.holding / maior * 100).toFixed(1));
    $('d-irpj').textContent = reais(r.irpj + r.adicional); $('d-csll').textContent = reais(r.csll); $('d-cbs').textContent = reais(r.consumo);
    $('p-irpf').textContent = reais(r.irpf); $('p-cbs').textContent = reais(r.consumoPF);
    $('d-custo').textContent = reais(r.custo); $('d-ret').textContent = reais(r.retencao);
    var e = equilibrio(d);
    $('r-eq').textContent = e === null ? 'Com esses dados, a holding não fica mais barata em nenhum aluguel até R$ 100 mil por mês.'
      : 'Com esses dados, a holding começa a custar menos a partir de cerca de ' + reais(e) + ' de aluguel por mês.';
    $('r-whats').href = 'https://wa.me/?text=' + encodeURIComponent('Simulador grátis: aluguel na pessoa física ou na holding, com as regras de 2027: https://1972corp.com.br/simulador-holding/');
  }
  form.addEventListener('input', atualizar);
  form.addEventListener('submit', function (ev) { ev.preventDefault(); atualizar(); });
  atualizar();
})(this);
