// Página /simulador-holding/. O cálculo vem do mesmo arquivo usado no navegador (assets/js/simulador.js).
const { simular, equilibrio } = require('../assets/js/simulador.js');

const REVISADO = '2026-12-29';
const reais = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
const PADRAO = { despesas: 0, outras: 0, custo: 1000, socios: 2, retirar: true, imoveis: 3, residenciais: 0 };
const linhas = [5000, 10000, 15000, 20000, 30000, 50000, 100000].map(aluguel => ({ aluguel, ...simular({ ...PADRAO, aluguel }) }));
const eqSem = equilibrio(PADRAO), eqCom = equilibrio({ ...PADRAO, outras: 10000 });
const r30 = linhas.find(l => l.aluguel === 30000);

const faq = [
  ['A partir de quanto de aluguel a holding vale a pena?', `Depende das outras rendas do dono e do custo da empresa. Com as regras de 2027, contador de R$ 1.000 por mês e nenhuma outra renda, a holding começa a custar menos perto de ${reais(eqSem)} de aluguel mensal. Se o dono já tem R$ 10 mil de outras rendas tributáveis, esse ponto cai para cerca de ${reais(eqCom)}.`],
  ['Quanto a holding paga de imposto sobre aluguel em 2027?', 'No lucro presumido, 10,83% da receita: 4,80% de IRPJ, 2,88% de CSLL e 3,15% de CBS e IBS. Quando a base de cálculo passa de R$ 20 mil por mês, entra o adicional do IRPJ, de até 3,20%.'],
  ['A pessoa física paga CBS e IBS sobre o aluguel?', 'Só quando, no ano anterior, recebeu mais de R$ 240 mil em aluguéis (valor corrigido pelo IPCA) e alugou mais de três imóveis. Também entra no mesmo ano se passar desse valor em mais de 20%.'],
  ['O simulador considera a tributação dos dividendos?', 'Sim. Se o lucro retirado passar de R$ 50 mil por sócio no mês, o cálculo inclui a retenção de 10%. Esse valor é uma antecipação e pode ser ajustado na declaração anual.'],
  ['Meus dados ficam gravados?', 'Não. A conta é feita no seu próprio navegador. Nenhum número digitado é enviado ou guardado.'],
];

const fontes = [
  { nome: 'Lei Complementar 214/2025 (IBS e CBS), arts. 251, 260, 261, 344 e 347', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm' },
  { nome: 'Resolução do Senado 61/2026 (alíquota de referência da CBS em 2027)', url: 'https://www2.camara.leg.br/legin/fed/ressen/2026/resolucao-61-10-dezembro-2026-800467-publicacaooriginal-182479-pl.html' },
  { nome: 'Lei 9.249/1995, arts. 3º, 15 e 20 (lucro presumido)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9249.htm' },
  { nome: 'Lei 15.270/2025 (redução do IR e retenção sobre dividendos)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm' },
  { nome: 'Receita Federal: Perguntas e Respostas IRPF 2026 (perguntas 207 e 267)', url: 'https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf' },
];

const campo = (nome, rotulo, ajuda, valor, passo, max, min = 0) =>
  `<label>${rotulo}<input name="${nome}" type="number" inputmode="numeric" min="${min}" max="${max}" step="${passo}" value="${valor}">${ajuda ? `<small>${ajuda}</small>` : ''}</label>`;

const corpo = versao => `
    <section class="secao">
      <div class="container">
        <div class="simulador">
          <form class="formulario" id="simulador" aria-label="Dados para a simulação" novalidate>
            ${campo('aluguel', 'Aluguel total por mês (R$)', 'Soma de todos os imóveis, até R$ 400 mil.', 20000, 100, 400000)}
            ${campo('despesas', 'Despesas pagas pelo dono, por mês (R$)', 'IPTU, condomínio e taxa da imobiliária, se não forem pagos pelo inquilino.', 1000, 50, 400000)}
            ${campo('outras', 'Outras rendas tributáveis do dono, por mês (R$)', 'Salário, pró-labore ou aposentadoria.', 0, 100, 1000000)}
            ${campo('imoveis', 'Quantos imóveis alugados', '', 3, 1, 500, 1)}
            ${campo('residenciais', 'Desses, quantos são residenciais', '', 3, 1, 500)}
            ${campo('custo', 'Custo mensal da empresa (R$)', 'Contador, certificado digital e taxas.', 1000, 50, 100000)}
            ${campo('socios', 'Número de sócios', 'O lucro é dividido em partes iguais.', 2, 1, 50, 1)}
            <label class="opcao"><input name="retirar" type="checkbox" checked> Os sócios retiram todo o lucro, todo mês</label>
            <button class="botao botao-primario" type="submit">Calcular</button>
            <small>A conta é feita no seu navegador. Nada do que você digita é enviado ou guardado.</small>
          </form>
          <div>
            <div class="resultado">
              <p class="veredito" id="r-veredito" aria-live="polite">Preencha os dados para comparar.</p>
              <p id="r-ano"></p>
              <div class="linha-barra"><span>Pessoa física</span><span><span id="r-pf">–</span> por mês</span></div>
              <svg class="barra" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><rect class="cor-pf" id="b-pf" width="0" height="14"/></svg>
              <div class="linha-barra"><span>Holding</span><span><span id="r-pj">–</span> por mês</span></div>
              <svg class="barra" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><rect class="cor-pj" id="b-pj" width="0" height="14"/></svg>
              <p class="equilibrio" id="r-eq"></p>
              <table class="tabela">
                <thead><tr><th>O que entra na conta</th><th class="num">Por mês</th></tr></thead>
                <tbody>
                  <tr><td>Pessoa física: Imposto de Renda</td><td class="num" id="p-irpf">–</td></tr>
                  <tr><td>Pessoa física: CBS e IBS</td><td class="num" id="p-cbs">–</td></tr>
                  <tr><td>Holding: IRPJ</td><td class="num" id="d-irpj">–</td></tr>
                  <tr><td>Holding: CSLL</td><td class="num" id="d-csll">–</td></tr>
                  <tr><td>Holding: CBS e IBS</td><td class="num" id="d-cbs">–</td></tr>
                  <tr><td>Holding: custo da empresa</td><td class="num" id="d-custo">–</td></tr>
                  <tr><td>Sócios: retenção sobre dividendos</td><td class="num" id="d-ret">–</td></tr>
                </tbody>
              </table>
              <a class="botao botao-contorno" id="r-whats" href="https://wa.me/" rel="noopener" target="_blank">Compartilhar no WhatsApp</a>
            </div>
          </div>
        </div>
        <noscript><p class="aviso">O simulador precisa de JavaScript. A tabela abaixo mostra os resultados para os valores mais comuns.</p></noscript>
      </div>
    </section>
    <section class="secao secao-alt">
      <div class="artigo">
        <p class="meta">Regras conferidas em <time datetime="${REVISADO}">29 de dezembro de 2026</time> · por 1972corp</p>
        <h2 class="mt-0">Aluguel na pessoa física ou na holding: tabela pronta de 2027</h2>
        <p>Com ${reais(30000)} de aluguel por mês, a pessoa física paga cerca de <strong>${reais(r30.pf)}</strong> de imposto. A holding gasta cerca de <strong>${reais(r30.holding)}</strong>, já com o contador. Em valores baixos acontece o contrário: o custo fixo da empresa pesa mais que o imposto.</p>
        <div class="rolagem"><table class="tabela">
          <thead><tr><th class="num">Aluguel por mês</th><th class="num">Pessoa física</th><th class="num">Holding</th><th>Custa menos</th></tr></thead>
          <tbody>
${linhas.map(l => `            <tr><td class="num">${reais(l.aluguel)}</td><td class="num">${reais(l.pf)}</td><td class="num">${reais(l.holding)}</td><td>${l.diferenca > 0 ? 'Holding' : 'Pessoa física'}</td></tr>`).join('\n')}
          </tbody>
        </table></div>
        <p><small>Três imóveis comerciais, sem outras rendas nem despesas, dois sócios que retiram todo o lucro e custo da empresa de R$ 1.000 por mês.</small></p>

        <h2>Como a conta é feita</h2>
        <h3>Pessoa física</h3>
        <p>O aluguel, menos as despesas permitidas, entra na tabela mensal do Imposto de Renda, que vai até 27,5%. O simulador usa o desconto simplificado de R$ 607,20 e a redução da Lei 15.270/2025, que zera o imposto de quem ganha até R$ 5 mil por mês. Se há outras rendas, ele calcula só o imposto <strong>a mais</strong> causado pelo aluguel.</p>
        <p>CBS e IBS entram apenas para quem recebe mais de R$ 240 mil por ano <strong>e</strong> aluga mais de três imóveis.</p>
        <h3>Holding no lucro presumido</h3>
        <div class="rolagem"><table class="tabela">
          <thead><tr><th>Tributo</th><th>Cálculo em 2027</th><th class="num">Peso na receita</th></tr></thead>
          <tbody>
            <tr><td>IRPJ</td><td>15% sobre 32% da receita</td><td class="num">4,80%</td></tr>
            <tr><td>CSLL</td><td>9% sobre 32% da receita</td><td class="num">2,88%</td></tr>
            <tr><td>CBS e IBS</td><td>10,4% + 0,1%, com redução de 70% para aluguel</td><td class="num">3,15%</td></tr>
            <tr><td><strong>Total</strong></td><td></td><td class="num"><strong>10,83%</strong></td></tr>
            <tr><td>Adicional do IRPJ</td><td>10% sobre a base que passa de R$ 20 mil por mês</td><td class="num">Até 3,20%</td></tr>
          </tbody>
        </table></div>
        <p>Em 2026, PIS e Cofins pesavam 3,65%, e o total era de 11,33%. A mudança veio com a CBS, cuja alíquota de referência o Senado fixou em 10,5% para 2027. No aluguel residencial, há ainda um abatimento de R$ 600 por imóvel, por mês, na base da CBS e do IBS.</p>
        <h3>Retirada do lucro</h3>
        <p>Se cada sócio recebe mais de R$ 50 mil no mês, a empresa retém 10% sobre o total. Reinvestir na própria holding evita essa retenção. Veja os detalhes em <a href="/blog/lucros-e-dividendos-na-holding/">dividendos na holding</a>.</p>

        <h2>O que o simulador não calcula</h2>
        <ul>
          <li><strong>Custo de entrada:</strong> cartório, registro, advogado e eventual ITBI para passar os imóveis à empresa.</li>
          <li><strong>Venda futura:</strong> vender pela holding pode custar mais que vender pela pessoa física. Leia <a href="/blog/holding-imobiliaria/#venda">quanto se paga na venda</a>.</li>
          <li><strong>Imposto mínimo anual:</strong> vale para quem soma mais de R$ 600 mil de renda no ano.</li>
          <li><strong>Créditos e contratos antigos:</strong> créditos de CBS e IBS e a opção de pagar 3,65% em contratos firmados até janeiro de 2025.</li>
          <li><strong>Mudanças na tabela do IR:</strong> usamos a tabela em vigor em dezembro de 2026. Se houver correção em 2027, a conta será atualizada.</li>
        </ul>
        <p>O cálculo supõe que o dono absorve a CBS e o IBS, sem repassá-los ao inquilino.</p>

        <h2>Imposto não é o único motivo</h2>
        <p>Muita gente monta a empresa para organizar a sucessão, dividir decisões entre sócios ou separar riscos. Nesses casos, a holding pode fazer sentido mesmo com diferença pequena de imposto. Para entender a estrutura, veja o <a href="/holding-empresarial/">guia de holding empresarial</a>, a <a href="/blog/holding-imobiliaria/">holding imobiliária</a> e a <a href="/blog/holding-patrimonial-imoveis/">holding patrimonial para imóveis</a>.</p>
        <div class="aviso"><strong>Importante:</strong> o resultado é uma estimativa para orientar a conversa com o contador. Não substitui a análise do seu caso.</div>
        @@FAQ@@
        @@FONTES@@
      </div>
    </section>
    <script src="/assets/js/simulador.js?v=${versao}" defer></script>`;

module.exports = { corpo, faq, fontes, REVISADO };
