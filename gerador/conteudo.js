// Conteúdo do site 1972corp (holding empresarial): matérias do blog.
// Depois de editar, rode: node gerador/imagens.js <sharp> (capas) e node gerador/gerar.js
// Matérias de locação removidas em 11/11/2026 (redirecionam para /blog/): garantias-de-aluguel, vistoria-de-imovel-alugado, reajuste-de-aluguel, como-alugar-galpao, renovacao-de-aluguel-comercial.
exports.removidas = ["garantias-de-aluguel","vistoria-de-imovel-alugado","reajuste-de-aluguel","como-alugar-galpao","renovacao-de-aluguel-comercial"];
// Matéria unida ao guia em 22/12/2026 (disputavam a mesma busca): redireciona para o endereço indicado.
exports.unidas = { "o-que-e-holding-empresarial": "/holding-empresarial/" };

exports.materias = [
  {
    slug: "holding-imobiliaria",
    titulo: "Holding imobiliária: como funciona e como é tributada",
    tituloCurto: "Holding imobiliária",
    descricao: "Holding imobiliária: quanto paga de imposto no aluguel e na venda, exemplo em números, ITBI após o STF, IBS e CBS em 2027 e como montar.",
    tema: "Holding",
    data: "2026-11-26",
    revisado: "2026-12-29",
    fontes: [{"nome":"Resolução do Senado 61/2026 (alíquota de referência da CBS em 2027)","url":"https://www2.camara.leg.br/legin/fed/ressen/2026/resolucao-61-10-dezembro-2026-800467-publicacaooriginal-182479-pl.html"},{"nome":"STF, Tema 1.348 (ITBI na integralização de capital)","url":"https://noticias.stf.jus.br/postsnoticias/imunidade-de-itbi-na-integralizacao-de-capital-vale-tambem-para-empresas-do-setor-imobiliario-decide-stf/"},{"nome":"Receita Federal, Solução de Consulta Cosit 95/2026 (venda de imóvel do ativo; cópia no site da Fenacon)","url":"https://fenacon.org.br/wp-content/uploads/2026/07/SC-Cosit-no-95-2026.pdf"},{"nome":"Lei 9.249/1995, arts. 3º, 15, 20 e 23 (lucro presumido e integralização de bens)","url":"https://www.planalto.gov.br/ccivil_03/leis/l9249.htm"},{"nome":"Lei 9.430/1996, art. 25 (ganho de capital no lucro presumido)","url":"https://www.planalto.gov.br/ccivil_03/leis/l9430.htm"},{"nome":"Lei Complementar 214/2025 (IBS e CBS), arts. 251 a 261 e 487","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"},{"nome":"Lei Complementar 224/2025 (redução de benefícios fiscais)","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp224.htm"},{"nome":"Lei Complementar 239/2026","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp239.htm"},{"nome":"Lei 15.270/2025 (IR sobre lucros e dividendos)","url":"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm"},{"nome":"Código Civil, art. 50 (desconsideração da empresa)","url":"https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm"}],
    faq: [["Quanto uma holding imobiliária paga sobre o aluguel?","No lucro presumido, em 2027, a soma de IRPJ, CSLL, CBS e IBS fica entre 10,83% e 14,03% da receita. O valor maior aparece quando a base de cálculo passa de R$ 20 mil por mês e entra o adicional do Imposto de Renda. Em 2026, com PIS e Cofins, a faixa era de 11,33% a 14,53%."],["Holding imobiliária paga ITBI ao receber imóveis dos sócios?","Na integralização de capital, não, até o valor que virou capital social. Em outubro de 2026, o STF decidiu (Tema 1.348) que isso vale mesmo para empresa que vive de compra, venda ou aluguel, salvo simulação ou fraude."],["Quantos imóveis preciso ter para abrir uma holding imobiliária?","A lei não exige um número mínimo. O que decide é a conta: a economia e a organização precisam superar o custo de contador, registros e obrigações da empresa."],["Vender um imóvel pela holding paga menos imposto?","Depende da origem do imóvel. Se foi comprado para revenda, a base presumida é de 8% para o IRPJ e 12% para a CSLL. Se fazia parte do ativo imobilizado da empresa, a Receita entende que há ganho de capital, tributado por inteiro."]],
    corpo: `
<p>A <strong>holding imobiliária</strong> é uma empresa criada para <strong>comprar, vender, alugar ou administrar imóveis próprios</strong>. Ela interessa a quem tem vários imóveis e quer tratá-los como negócio, com contabilidade, contratos e decisões em um só lugar. O imposto pode cair, mas isso depende do tipo de receita e de como cada imóvel entrou na empresa.</p>

<nav class="sumario" aria-label="Nesta matéria"><strong>Nesta matéria</strong><ol>
<li><a href="#diferenca">Holding imobiliária ou patrimonial?</a></li>
<li><a href="#aluguel">Quanto paga sobre o aluguel</a></li>
<li><a href="#venda">Quanto paga na venda</a></li>
<li><a href="#entrada">Como os imóveis entram na empresa</a></li>
<li><a href="#itbi">ITBI depois da decisão do STF</a></li>
<li><a href="#reforma">IBS e CBS: o que muda em 2027</a></li>
<li><a href="#quando">Quando vale a pena</a></li>
<li><a href="#passos">Passo a passo</a></li>
</ol></nav>

<h2 id="diferenca">Holding imobiliária ou patrimonial?</h2>
<p>Na prática, os nomes se misturam. A diferença está no foco:</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th></th><th>Imobiliária</th><th>Patrimonial</th></tr></thead>
<tbody>
<tr><td><strong>Objetivo</strong></td><td>Explorar imóveis como negócio</td><td>Organizar os bens da família e a sucessão</td></tr>
<tr><td><strong>Receita típica</strong></td><td>Venda, aluguel em escala, projetos</td><td>Aluguel de imóveis que a família já tinha</td></tr>
<tr><td><strong>Compra e venda</strong></td><td>Frequente</td><td>Eventual</td></tr>
</tbody></table></div>
<p>Para o fisco, o nome não importa. Valem o objeto escrito no contrato social e a atividade que a empresa exerce de fato. Se o seu caso é mais familiar, leia <a href="/blog/holding-patrimonial-imoveis/">holding patrimonial para imóveis</a>.</p>

<h2 id="aluguel">Quanto paga sobre o aluguel</h2>
<p>No lucro presumido, a lei considera que 32% do aluguel é lucro, e os impostos sobre a renda incidem sobre essa parte (Lei 9.249/1995, arts. 15 e 20). A CBS e o IBS substituem PIS e Cofins em 2027, e a conta fica assim:</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Tributo</th><th>Cálculo</th><th>Em 2026</th><th>Em 2027</th></tr></thead>
<tbody>
<tr><td>IRPJ</td><td>15% sobre 32%</td><td>4,80%</td><td>4,80%</td></tr>
<tr><td>CSLL</td><td>9% sobre 32%</td><td>2,88%</td><td>2,88%</td></tr>
<tr><td>PIS e Cofins</td><td>0,65% + 3%</td><td>3,65%</td><td>Extintos</td></tr>
<tr><td>CBS e IBS</td><td>10,4% + 0,1%, com redução de 70%</td><td>Fase de teste</td><td>3,15%</td></tr>
<tr><td><strong>Total</strong></td><td></td><td><strong>11,33%</strong></td><td><strong>10,83%</strong></td></tr>
<tr><td>Adicional do IRPJ</td><td>10% sobre a base que passa de R$ 20 mil por mês</td><td>Até mais 3,20%</td><td>Até mais 3,20%</td></tr>
</tbody></table></div>

<h3>Exemplo: R$ 30 mil de aluguel por mês</h3>
<div class="rolagem"><table class="tabela">
<thead><tr><th></th><th>Pessoa física</th><th>Holding no lucro presumido</th></tr></thead>
<tbody>
<tr><td>Base de cálculo da renda</td><td>R$ 30.000</td><td>R$ 9.600 (32%)</td></tr>
<tr><td>Imposto no mês</td><td>Cerca de R$ 7.170 (tabela progressiva, até 27,5%)</td><td>Cerca de R$ 3.250 (10,83%)</td></tr>
</tbody></table></div>
<p><small>Exemplo ilustrativo, com as regras de 2027 e a tabela do Imposto de Renda em vigor em dezembro de 2026, sem outras rendas e com o desconto simplificado. Na pessoa física, despesas como IPTU e taxa de administração pagas pelo dono podem reduzir a base. Na holding, falta somar o custo do contador e das obrigações da empresa.</small></p>
<p><strong>Quer fazer a conta com os seus números?</strong> Use o <a href="/simulador-holding/">simulador de aluguel na pessoa física ou na holding</a>, que é grátis e já traz as regras de 2027.</p>
<p>Dois pontos podem mudar esse resultado:</p>
<ul>
<li><strong>Retirada do dinheiro:</strong> desde 2026, lucros acima de R$ 50 mil no mês, pagos pela mesma empresa à mesma pessoa, têm retenção de 10%. Veja <a href="/blog/lucros-e-dividendos-na-holding/">dividendos na holding</a>.</li>
<li><strong>Receita acima de R$ 5 milhões por ano:</strong> os percentuais de presunção subiram 10% sobre a parte que passa desse valor (Lei Complementar 224/2025). O aumento vai a 20% com efeitos a partir de 2027 (Lei Complementar 239/2026).</li>
</ul>

<h2 id="venda">Quanto paga na venda</h2>
<p>Este é o ponto que mais surpreende. A mesma empresa pode pagar de duas formas, conforme a história do imóvel:</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Situação do imóvel</th><th>Como é tributado no lucro presumido</th></tr></thead>
<tbody>
<tr><td>Construído ou comprado para revenda, por empresa que tem essa atividade</td><td>Base de 8% para o IRPJ e 12% para a CSLL. Com PIS e Cofins, de 5,93% a 6,73% do preço em 2026</td></tr>
<tr><td>Usado pela empresa, como a sede ou um galpão da operação</td><td>Ganho de capital: a diferença entre o preço e o valor contábil entra inteira na base. IRPJ e CSLL somam de 24% a 34% desse ganho</td></tr>
</tbody></table></div>
<p>Em <strong>junho de 2026</strong>, a Receita Federal reforçou esse entendimento na Solução de Consulta Cosit 95. O caso era de uma indústria que passou a alugar seus galpões e, anos depois, incluiu a compra e venda de imóveis no contrato social. A resposta foi que a venda desses galpões paga <strong>ganho de capital</strong>, mesmo que a contabilidade os tenha passado para o estoque.</p>
<p>E o imóvel que sempre foi alugado por uma empresa que também tem a compra e venda como atividade? Uma orientação anterior (Cosit 7/2021) admite a tributação como receita da atividade. Como a fronteira é estreita, peça ao contador uma análise de cada imóvel <strong>antes</strong> de assinar a venda.</p>

<h2 id="entrada">Como os imóveis entram na empresa</h2>
<p>O sócio pode transferir o imóvel para o capital da holding por dois valores (Lei 9.249/1995, art. 23):</p>
<ul>
<li><strong>Valor da declaração de bens:</strong> não há ganho de capital na entrada. Em troca, a empresa herda um custo antigo e baixo, o que aumenta o ganho em uma venda futura.</li>
<li><strong>Valor de mercado:</strong> a diferença é tributada agora, na pessoa física.</li>
</ul>
<p>Para imóveis que ficarão alugados por muitos anos, o valor declarado costuma ser o caminho natural. Para imóveis que serão vendidos logo, simule também a venda direta pela pessoa física, que pode sair mais barata.</p>

<h2 id="itbi">ITBI depois da decisão do STF</h2>
<p>Em outubro de 2026, o STF decidiu (Tema 1.348) que a imunidade do ITBI na integralização de capital vale <strong>mesmo quando a empresa vive de compra, venda ou locação de imóveis</strong>. Antes, muitos municípios cobravam o imposto das holdings imobiliárias por causa da atividade delas.</p>
<p>Os limites:</p>
<ul>
<li>A imunidade cobre só o valor do imóvel que virou capital social. O que passar disso pode ser tributado (Tema 796).</li>
<li>O município pode cobrar se demonstrar simulação ou fraude.</li>
<li>Na compra comum de um imóvel pela holding, o ITBI continua devido.</li>
</ul>

<h2 id="reforma">IBS e CBS: o que muda em 2027</h2>
<p>A partir de 2027, a CBS substitui PIS e Cofins. O Senado fixou a alíquota de referência em <strong>10,5%</strong> para 2027 (Resolução 61/2026). Na cobrança, são 10,4% de CBS e 0,1% de IBS, que só cresce a partir de 2029. Com a redução de 70% para locação, o aluguel paga <strong>3,15%</strong>. A Lei Complementar 214/2025 criou regras próprias para imóveis:</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Regra</th><th>O que diz</th></tr></thead>
<tbody>
<tr><td>Aluguel (art. 261)</td><td>Alíquotas de IBS e CBS reduzidas em 70%</td></tr>
<tr><td>Venda (art. 261)</td><td>Alíquotas reduzidas em 50%: em 2027, 5,25%</td></tr>
<tr><td>Aluguel residencial (art. 260)</td><td>Abatimento de R$ 600 por mês e por imóvel na base de cálculo, com correção pelo IPCA</td></tr>
<tr><td>Venda (arts. 257 e 258)</td><td>Redutor de ajuste: em regra, o custo de aquisição corrigido é abatido da base</td></tr>
<tr><td>Contratos de aluguel antigos (art. 487)</td><td>Opção de pagar 3,65% da receita, para contratos por prazo determinado firmados até a publicação da lei, em janeiro de 2025, que cumpram as exigências de prova e registro</td></tr>
</tbody></table></div>
<p>A pessoa física também pode virar contribuinte desses tributos. No aluguel, isso acontece quando, no ano anterior, ela recebeu <strong>mais de R$ 240 mil</strong> e alugou <strong>mais de três imóveis</strong> (art. 251). Quem compara pessoa física e holding precisa refazer a conta com essas regras.</p>

<h2 id="quando">Quando vale a pena</h2>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Tende a valer</th><th>Tende a não valer</th></tr></thead>
<tbody>
<tr><td>Vários imóveis, com renda de aluguel relevante</td><td>Um ou dois imóveis com aluguel baixo</td></tr>
<tr><td>Compra e venda frequente, com imóveis adquiridos para isso</td><td>Imóvel da família que será vendido em pouco tempo</td></tr>
<tr><td>Vários sócios ou herdeiros, com necessidade de regras</td><td>Imóveis sem escritura, registro ou com pendências</td></tr>
<tr><td>Parte de um grupo maior, controlada por uma <a href="/holding-empresarial/">holding empresarial</a></td><td>Intenção de afastar bens de dívidas que já existem</td></tr>
</tbody></table></div>
<p>Sobre o último ponto: a Justiça pode desconsiderar a empresa quando há desvio de finalidade ou confusão patrimonial (Código Civil, art. 50). A holding organiza, mas não esconde patrimônio.</p>

<h2 id="passos">Passo a passo</h2>
<ol>
<li><strong>Listar os imóveis:</strong> matrícula, valor declarado, valor de mercado, aluguel e pendências.</li>
<li><strong>Separar por destino:</strong> os que serão alugados, os que serão vendidos e os que a família usa. Imóvel de uso próprio raramente ganha algo na empresa.</li>
<li><strong>Simular:</strong> pessoa física e holding, com as regras de 2026 e de 2027.</li>
<li><strong>Escrever o objeto social</strong> com as atividades reais, como locação, compra e venda.</li>
<li><strong>Definir as regras dos sócios:</strong> administração, distribuição de lucros, saída e sucessão.</li>
<li><strong>Integralizar e registrar:</strong> pedir ao município o reconhecimento da imunidade do ITBI e registrar a transferência no cartório de imóveis.</li>
<li><strong>Atualizar os contratos de aluguel</strong> e receber na conta do CNPJ, sem misturar com a conta pessoal.</li>
</ol>
<p>Se o plano é construir para vender, a estrutura costuma ser outra: veja <a href="/blog/holding-e-incorporacao-imobiliaria/">holding de incorporação imobiliária, com SPE e RET</a>.</p>
<div class="aviso"><strong>Importante:</strong> conteúdo informativo, com regras conferidas em 29 de dezembro de 2026. A estrutura societária e tributária deve ser definida com contador e advogado.</div>`
  },
  {
    slug: "holding-e-incorporacao-imobiliaria",
    titulo: "Holding de incorporação imobiliária: SPE, patrimônio de afetação e RET",
    tituloSEO: "Holding de incorporação imobiliária: SPE e RET",
    tituloCurto: "Holding de incorporação imobiliária",
    descricao: "Como montar uma holding de incorporação com SPE: patrimônio de afetação, RET de 4% com exemplo em números, ITBI do terreno e regras de 2027.",
    tema: "Holding",
    data: "2026-11-26",
    revisado: "2026-12-22",
    fontes: [{"nome":"Lei 4.591/1964 (incorporações e patrimônio de afetação)","url":"https://www.planalto.gov.br/ccivil_03/leis/l4591.htm"},{"nome":"Lei 10.931/2004 (RET)","url":"https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l10.931.htm"},{"nome":"Lei Complementar 214/2025 (IBS e CBS)","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"},{"nome":"Lei Complementar 227/2026","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp227.htm"},{"nome":"Lei 13.786/2018 (distrato)","url":"https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13786.htm"},{"nome":"Receita Federal: perguntas e respostas sobre a LC 224/2025 (pergunta 23, RET)","url":"https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/beneficios-fiscais/perguntas-e-respostas-reducao-dos-incentivos-e-beneficios-tributarios-v5-final.pdf"},{"nome":"STF, Tema 1.348 (ITBI na integralização de capital)","url":"https://noticias.stf.jus.br/postsnoticias/imunidade-de-itbi-na-integralizacao-de-capital-vale-tambem-para-empresas-do-setor-imobiliario-decide-stf/"}],
    faq: [["O que é uma holding de incorporação?","É a empresa que controla as SPEs de um grupo que constrói e vende imóveis na planta. Ela aporta capital, recebe os resultados de cada obra e decide onde reinvestir."],["A holding pode optar pelo RET?","O RET é aplicado a cada incorporação com patrimônio de afetação, por quem é o incorporador. Quando a incorporadora é a SPE, a opção é feita na SPE, e não na holding que apenas participa dela."],["O RET de 4% vai acabar com a reforma tributária?","Não. Em 2027, a parte de IRPJ e CSLL passa a 1,92%. Incorporações com opção pelo RET efetivada antes de 2029 podem pagar IBS e CBS a 2,08% da receita, o que mantém a soma em 4%."],["É obrigatório ter patrimônio de afetação?","Não. A Lei 4.591/1964 deixa a escolha ao incorporador, mas a afetação é requisito para optar pelo RET."]],
    corpo: `
<p>Uma <strong>holding de incorporação</strong> é a empresa que fica no topo de um grupo que constrói e vende imóveis na planta. Ela não toca a obra: é sócia de uma empresa separada para cada empreendimento, a <strong>SPE</strong> (sociedade de propósito específico). Este guia mostra como a estrutura funciona, quanto se paga de imposto no RET e o que muda com a reforma tributária a partir de 2027.</p>

<nav class="sumario" aria-label="Nesta matéria"><strong>Nesta matéria</strong><ol>
<li><a href="#estrutura">Como a estrutura é montada</a></li>
<li><a href="#spe">Por que uma SPE por empreendimento</a></li>
<li><a href="#terreno">O terreno e o ITBI</a></li>
<li><a href="#afetacao">Patrimônio de afetação</a></li>
<li><a href="#ret">RET de 4%: exemplo com números</a></li>
<li><a href="#reforma">O que muda com IBS e CBS</a></li>
<li><a href="#distrato">Efeito no distrato</a></li>
<li><a href="#passos">Passo a passo</a></li>
</ol></nav>

<h2 id="estrutura">Como a estrutura é montada</h2>
<p>O desenho mais comum tem três camadas:</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Camada</th><th>Papel</th><th>O que fica nela</th></tr></thead>
<tbody>
<tr><td><strong>Sócios</strong></td><td>Decidem os rumos do grupo na holding</td><td>Quotas ou ações da holding</td></tr>
<tr><td><strong>Holding</strong></td><td>Controla as SPEs, aporta capital e reinveste os lucros</td><td>Participações, marca e, em alguns grupos, a equipe de gestão</td></tr>
<tr><td><strong>SPE</strong></td><td>Incorpora um único empreendimento</td><td>Terreno, projeto, financiamento, contratos de venda e receita daquela obra</td></tr>
</tbody></table></div>
<p>Quando a obra termina, as unidades são entregues e as obrigações se encerram, a SPE pode ser encerrada. A holding continua e usa o resultado no próximo projeto. Se o conceito ainda é novo para você, comece por <a href="/holding-empresarial/">o que é holding empresarial</a>.</p>
<p><small>Atenção ao termo: em direito societário, "incorporação" também é a operação em que uma empresa absorve outra. Aqui falamos de incorporação imobiliária, regulada pela Lei 4.591/1964.</small></p>

<h2 id="spe">Por que uma SPE por empreendimento</h2>
<ul>
<li><strong>Riscos separados:</strong> cada obra tem CNPJ, contratos e dívidas próprios. A separação ajuda, mas não é absoluta: garantias dadas pela holding, relações de consumo e causas trabalhistas podem alcançar outras empresas do grupo.</li>
<li><strong>Sócios por projeto:</strong> um investidor ou o dono do terreno pode ser sócio só daquele empreendimento, sem entrar no restante do grupo.</li>
<li><strong>Financiamento mais claro:</strong> o banco analisa uma obra, com caixa e garantias identificados.</li>
<li><strong>Resultado visível:</strong> fica fácil saber qual projeto deu lucro e qual não deu.</li>
</ul>
<p>O custo é ter mais contabilidades, certidões e contas bancárias. Para uma única obra pequena, a holding pode ser dispensável: basta a SPE.</p>

<h2 id="terreno">O terreno e o ITBI</h2>
<p>O terreno pode ser comprado pela SPE, permutado por unidades futuras ou entregue por um sócio como parte do capital. Nesse último caso, houve uma mudança importante.</p>
<p>Em outubro de 2026, o STF decidiu no <strong>Tema 1.348</strong> que a imunidade do ITBI na integralização de capital vale <strong>mesmo quando a empresa tem atividade imobiliária</strong>. Antes, muitos municípios cobravam o imposto de incorporadoras e holdings imobiliárias por causa da atividade preponderante. Há dois limites:</p>
<ul>
<li>A imunidade vai só até o valor do capital integralizado. Se o imóvel valer mais do que isso, o excedente pode ser tributado (Tema 796).</li>
<li>A prefeitura pode cobrar se demonstrar simulação ou fraude, como uma venda disfarçada de aporte de capital.</li>
</ul>
<p>Na compra comum do terreno, o ITBI continua devido.</p>

<h2 id="afetacao">Patrimônio de afetação</h2>
<p>É o mecanismo que separa o terreno, a obra e o dinheiro de uma incorporação do restante do patrimônio da incorporadora. Pelo art. 31-A da Lei 4.591/1964, esse patrimônio <strong>só responde pelas dívidas daquela incorporação</strong>. Ele nasce com a averbação de um termo no Registro de Imóveis, que pode ser feita a qualquer tempo (art. 31-B).</p>
<p>Em troca da proteção, a incorporadora assume deveres (art. 31-D):</p>
<ul>
<li>manter uma conta bancária exclusiva para o empreendimento;</li>
<li>entregar à comissão de representantes dos compradores, no mínimo a cada três meses, um demonstrativo do estado da obra;</li>
<li>entregar balancetes trimestrais;</li>
<li>manter escrituração contábil completa.</li>
</ul>
<p>SPE e patrimônio de afetação não são a mesma coisa. A SPE separa <em>empresas</em>; a afetação separa <em>bens</em> dentro da empresa e dá proteção legal ao comprador. Em geral, os dois são usados juntos.</p>

<h2 id="ret">RET de 4%: exemplo com números</h2>
<p>A incorporação com patrimônio de afetação pode optar pelo <strong>Regime Especial de Tributação (RET)</strong>. Em 2026, ele é um pagamento mensal de <strong>4% da receita recebida</strong>, que cobre IRPJ, CSLL, PIS e Cofins (Lei 10.931/2004, art. 4º). Para habitação de interesse social, a lei prevê 1%.</p>
<p>Veja uma SPE que recebeu <strong>R$ 4 milhões</strong> de vendas em 2026, em valores aproximados:</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Tributo</th><th>Com RET</th><th>Lucro presumido, sem RET</th></tr></thead>
<tbody>
<tr><td>IRPJ (15% mais adicional de 10%)</td><td rowspan="3">4% unificado</td><td>R$ 56.000</td></tr>
<tr><td>CSLL (9%)</td><td>R$ 43.200</td></tr>
<tr><td>PIS e Cofins (3,65%)</td><td>R$ 146.000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>R$ 160.000 (4%)</strong></td><td><strong>R$ 245.200 (6,13%)</strong></td></tr>
</tbody></table></div>
<p><small>Exemplo ilustrativo. Lucro presumido com base de 8% para o IRPJ e 12% para a CSLL, receita distribuída por igual nos trimestres e sem outras receitas.</small></p>
<p>Três pontos que costumam passar despercebidos:</p>
<ul>
<li><strong>A opção não tem volta:</strong> ela é irretratável enquanto houver créditos ou obrigações com os compradores daquela incorporação (art. 1º).</li>
<li><strong>O pagamento é definitivo:</strong> o imposto incide sobre a receita, mesmo que a obra dê prejuízo, e não gera restituição.</li>
<li><strong>O RET ficou fora do corte de benefícios:</strong> a Receita Federal informou que o RET da incorporação não está sujeito à redução prevista na Lei Complementar 224/2025.</li>
</ul>

<h2 id="reforma">O que muda com IBS e CBS</h2>
<p>A partir de 1º de janeiro de 2027, PIS e Cofins saem do RET. O percentual da Lei 10.931/2004 passa a <strong>1,92%</strong>, para IRPJ e CSLL. Sobre o consumo, a incorporadora passa a ter dois caminhos:</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th></th><th>Regra de transição (art. 485)</th><th>Regime regular do setor</th></tr></thead>
<tbody>
<tr><td><strong>Quem pode usar</strong></td><td>Incorporação com afetação e opção pelo RET efetivada antes de 1º/1/2029</td><td>Todas as incorporadoras do regime regular</td></tr>
<tr><td><strong>IBS e CBS</strong></td><td>2,08% da receita mensal recebida</td><td>Alíquota com redução de 50%, cobrada a cada parcela recebida</td></tr>
<tr><td><strong>Créditos da obra</strong></td><td>Não</td><td>Sim</td></tr>
<tr><td><strong>Redutores da base</strong></td><td>Não</td><td>Redutor de ajuste e redutor social de R$ 100 mil por imóvel residencial novo, corrigido pelo IPCA</td></tr>
</tbody></table></div>
<p>Na regra de transição, a soma continua perto do que se paga hoje: 1,92% + 2,08% = <strong>4%</strong>. Ela traz previsibilidade, mas nem sempre é a melhor escolha. Em obras com muito gasto que gera crédito ou com unidades de menor valor, o regime regular pode sair mais barato. Vale simular os dois antes do lançamento.</p>

<h2 id="distrato">Efeito no distrato</h2>
<p>A afetação também muda as regras quando o comprador desiste ou deixa de pagar (Lei 4.591/1964, art. 67-A):</p>
<ul>
<li><strong>Sem afetação:</strong> a multa vai até 25% do valor pago, e a devolução ocorre em parcela única, após 180 dias do desfazimento do contrato.</li>
<li><strong>Com afetação:</strong> a multa pode chegar a 50% do valor pago, e a devolução ocorre em até 30 dias após o habite-se.</li>
</ul>
<p>Se a unidade for revendida antes, o prazo para devolver cai para 30 dias da revenda. O contrato precisa trazer essas condições com clareza.</p>

<h2 id="passos">Passo a passo</h2>
<ol>
<li>Constituir ou ajustar a holding, com participação em outras sociedades no objeto social.</li>
<li>Criar a SPE com objeto restrito ao empreendimento.</li>
<li>Assinar um acordo de sócios com regras de aporte, estouro de orçamento, distribuição de resultado e saída.</li>
<li>Levar o terreno para a SPE, por compra, permuta ou capital.</li>
<li>Registrar o memorial de incorporação. Sem esse registro, a lei não permite vender as unidades (art. 32).</li>
<li>Averbar o patrimônio de afetação e, depois, fazer a opção pelo RET na Receita Federal.</li>
<li>Abrir a conta exclusiva e separar a contabilidade desde o primeiro recebimento.</li>
<li>Distribuir os resultados à holding e decidir o reinvestimento (veja <a href="/blog/lucros-e-dividendos-na-holding/">dividendos na holding</a>).</li>
</ol>
<div class="aviso"><strong>Importante:</strong> conteúdo informativo, com regras conferidas em 22 de dezembro de 2026. A estrutura societária e tributária deve ser definida com contador e advogado.</div>`
  },
  {
    slug: "holding-imoveis-e-criptoativos",
    titulo: "Holding para imóveis e criptoativos: vale a pena?",
    tituloCurto: "Holding para imóveis e criptoativos",
    descricao: "Holding para imóveis e cripto: compare o imposto na pessoa física e na empresa, com exemplo em números, ITBI, custódia e a nova DeCripto.",
    tema: "Holding",
    data: "2026-11-26",
    revisado: "2026-12-22",
    fontes: [{"nome":"Receita Federal: Perguntas e Respostas IRPF 2026 (pergunta 653)","url":"https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf"},{"nome":"Receita Federal: DeCripto (Instrução Normativa RFB 2.291/2025)","url":"https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/criptoativos/decripto"},{"nome":"Lei 14.754/2023 (aplicações no exterior, inclusive ativos virtuais)","url":"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14754.htm"},{"nome":"Lei 14.478/2022 (marco legal dos ativos virtuais)","url":"https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14478.htm"},{"nome":"Lei 8.981/1995, art. 21 (ganho de capital)","url":"https://www.planalto.gov.br/ccivil_03/leis/l8981.htm"},{"nome":"Lei 9.430/1996, art. 25 (lucro presumido)","url":"https://www.planalto.gov.br/ccivil_03/leis/l9430.htm"},{"nome":"Lei 9.249/1995 (lucro presumido, lucros e integralização de bens)","url":"https://www.planalto.gov.br/ccivil_03/leis/l9249.htm"},{"nome":"Lei Complementar 224/2025 (redução de benefícios fiscais)","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp224.htm"},{"nome":"Lei Complementar 239/2026","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp239.htm"},{"nome":"Lei Complementar 214/2025 (IBS e CBS)","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"},{"nome":"STF, Tema 1.348 (ITBI na integralização de capital)","url":"https://noticias.stf.jus.br/postsnoticias/imunidade-de-itbi-na-integralizacao-de-capital-vale-tambem-para-empresas-do-setor-imobiliario-decide-stf/"}],
    faq: [["Uma empresa pode ter criptoativos?","Sim. Eles entram na contabilidade como ativo da empresa e devem ficar em conta ou carteira do CNPJ, com regras de acesso definidas pelos sócios."],["A isenção de R$ 35 mil por mês vale para a holding?","Não. A isenção sobre vendas de até R$ 35 mil no mês é da pessoa física. Na empresa, o ganho entra na base de cálculo a partir do primeiro real."],["Colocar cripto na holding reduz imposto?","Em geral, não. No lucro presumido, o ganho pode pagar de 24% a 34%, contra 15% a 22,5% na pessoa física. O motivo para usar a empresa costuma ser gestão, sucessão ou investimento em conjunto."],["Preciso pagar ITBI para colocar imóveis na holding?","Desde a decisão do STF de outubro de 2026 (Tema 1.348), a integralização de capital é imune mesmo para empresa imobiliária, até o valor integralizado e sem simulação ou fraude."]],
    corpo: `
<p>Dá para ter <strong>imóveis e criptoativos em uma holding</strong>, e isso é permitido pela lei. A dúvida é se compensa. Para os imóveis, a holding muitas vezes ajuda na gestão, na sucessão e na tributação do aluguel. Para os criptoativos, o imposto na empresa costuma ser <strong>maior</strong> que na pessoa física. Por isso, a decisão raramente é "colocar tudo junto".</p>

<nav class="sumario" aria-label="Nesta matéria"><strong>Nesta matéria</strong><ol>
<li><a href="#resumo">Resposta rápida</a></li>
<li><a href="#pf">Cripto na pessoa física</a></li>
<li><a href="#pj">Cripto na holding: exemplo com números</a></li>
<li><a href="#imoveis">E os imóveis?</a></li>
<li><a href="#entrada">Como os bens entram na empresa</a></li>
<li><a href="#estrutura">Juntos ou separados</a></li>
<li><a href="#guarda">Guarda e governança</a></li>
<li><a href="#decripto">Obrigações com a Receita</a></li>
</ol></nav>

<h2 id="resumo">Resposta rápida</h2>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Situação</th><th>Tendência</th></tr></thead>
<tbody>
<tr><td>Imóveis alugados e pouca cripto</td><td>Holding para os imóveis; cripto na pessoa física</td></tr>
<tr><td>Cripto comprada para guardar por anos, com foco em sucessão</td><td>A holding pode fazer sentido, apesar do imposto maior na venda</td></tr>
<tr><td>Compra e venda frequente de cripto</td><td>Simular com cuidado: na empresa não há a isenção mensal</td></tr>
<tr><td>Vários sócios investindo juntos</td><td>Empresa separada, com regras de custódia e de saída</td></tr>
</tbody></table></div>

<h2 id="pf">Cripto na pessoa física</h2>
<h3>Em instituições no Brasil</h3>
<ul>
<li>Se o total vendido no mês for de <strong>até R$ 35 mil</strong>, o ganho é isento. O limite soma todos os criptoativos vendidos no Brasil e no exterior.</li>
<li>Acima disso, o ganho de todas as vendas do mês é tributado de <strong>15% a 22,5%</strong>. A faixa de 15% vai até R$ 5 milhões de ganho.</li>
<li><strong>Trocar uma cripto por outra conta como venda</strong>, mesmo sem passar pelo real.</li>
</ul>
<h3>Em instituições no exterior</h3>
<p>Ativos virtuais enquadrados como aplicação financeira no exterior pagam <strong>15%</strong> na declaração anual, <strong>sem isenção</strong> (Lei 14.754/2023). O que define a localização é onde o ativo é custodiado ou negociado, e não quem o emitiu.</p>
<p>Para cripto em carteira própria, sem instituição envolvida, confirme o enquadramento com o contador.</p>

<h2 id="pj">Cripto na holding: exemplo com números</h2>
<p>Quando a cripto é um investimento da holding, e não a atividade dela, o ganho no lucro presumido entra <strong>inteiro</strong> na base de cálculo (Lei 9.430/1996, art. 25). Não há o desconto da presunção que existe no aluguel, nem a isenção de R$ 35 mil, que é da pessoa física.</p>
<p>Exemplo: venda de R$ 300 mil em um mês, com <strong>ganho de R$ 100 mil</strong>.</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th></th><th>Pessoa física, no Brasil</th><th>Holding no lucro presumido</th></tr></thead>
<tbody>
<tr><td>Imposto de Renda</td><td>15% = R$ 15.000</td><td>15% = R$ 15.000, mais adicional de até 10% = até R$ 10.000</td></tr>
<tr><td>CSLL</td><td>Não há</td><td>9% = R$ 9.000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>R$ 15.000</strong></td><td><strong>De R$ 24.000 a R$ 34.000</strong></td></tr>
</tbody></table></div>
<p><small>Exemplo ilustrativo. O adicional incide sobre a parte da base que passa de R$ 20 mil por mês, somadas as outras receitas da empresa. Outros tributos podem incidir conforme o caso.</small></p>
<p>Há ainda a saída do dinheiro. Desde 2026, lucros acima de R$ 50 mil por mês pagos pela mesma empresa à mesma pessoa física têm retenção de 10% (veja <a href="/blog/lucros-e-dividendos-na-holding/">dividendos na holding</a>). Se o plano é reinvestir dentro da empresa, essa etapa fica para depois.</p>
<p>No lucro real, a conta é outra: o resultado depende das despesas e dos prejuízos que a lei permite aproveitar. É mais trabalhoso e só costuma valer para operações maiores.</p>

<h2 id="imoveis">E os imóveis?</h2>
<p>Aqui a holding costuma ser mais vantajosa. No lucro presumido, a base do IRPJ sobre o aluguel é de 32% da receita, enquanto na pessoa física o aluguel entra na tabela progressiva, que chega a 27,5%.</p>
<p>Dois cuidados recentes:</p>
<ul>
<li><strong>Receita acima de R$ 5 milhões por ano:</strong> a Lei Complementar 224/2025 aumentou em 10% os percentuais de presunção sobre a parte que passa desse valor. A Lei Complementar 239/2026 elevou o aumento para 20%, com efeitos a partir de 2027.</li>
<li><strong>IBS e CBS:</strong> a locação tem redução de 70% nas alíquotas, e a venda, de 50% (Lei Complementar 214/2025, art. 261).</li>
</ul>
<p>Para se aprofundar, leia <a href="/blog/holding-imobiliaria/">holding imobiliária</a> e <a href="/blog/holding-patrimonial-imoveis/">holding patrimonial para imóveis</a>.</p>

<h2 id="entrada">Como os bens entram na empresa</h2>
<p>A pessoa física pode transferir bens e direitos para o capital da empresa <strong>pelo valor da declaração de bens ou pelo valor de mercado</strong> (Lei 9.249/1995, art. 23):</p>
<ul>
<li><strong>Pelo valor declarado:</strong> não há ganho de capital na entrada. A empresa herda o custo baixo e paga mais imposto quando vender.</li>
<li><strong>Pelo valor de mercado:</strong> a diferença é tributada agora, na pessoa física.</li>
</ul>
<p>Com cripto que valorizou muito, essa escolha pesa: levar pelo valor antigo pode transformar um ganho que pagaria 15% em um ganho tributado em até 34% na empresa.</p>
<p>Nos imóveis, há o ITBI. Em outubro de 2026, o STF decidiu (Tema 1.348) que a imunidade na integralização vale mesmo para empresas com atividade imobiliária, até o valor do capital integralizado e sem simulação ou fraude.</p>

<h2 id="estrutura">Juntos ou separados</h2>
<p>Os riscos são bem diferentes. O imóvel varia devagar, gera renda e tem registro público. A cripto oscila muito, não gera aluguel e pode ser perdida com uma senha. Misturar os dois no mesmo CNPJ faz um problema em um ativo afetar o outro.</p>
<p>Um desenho comum em grupos maiores:</p>
<ol>
<li>Uma <a href="/holding-empresarial/">holding empresarial</a> no topo, com as regras entre os sócios.</li>
<li>Uma controlada só para imóveis.</li>
<li>Outra controlada para investimentos, incluindo cripto, com limite de exposição definido em ata.</li>
</ol>
<p>Para patrimônios menores, o custo de várias empresas pode superar o benefício. Nesse caso, manter a cripto na pessoa física e organizar bem a documentação costuma ser mais simples.</p>

<h2 id="guarda">Guarda e governança</h2>
<p>Em uma empresa, ninguém deve ser o único a ter acesso à carteira. O básico:</p>
<ul>
<li><strong>Múltiplas assinaturas ou custódia profissional:</strong> nenhuma pessoa movimenta sozinha.</li>
<li><strong>Limites em ata:</strong> quem pode comprar, vender e transferir, e até que valor.</li>
<li><strong>Conta no CNPJ:</strong> nada de usar a conta pessoal do sócio. Misturar patrimônios é um dos motivos que permitem à Justiça desconsiderar a empresa (Código Civil, art. 50).</li>
<li><strong>Plano de sucessão das chaves:</strong> sem ele, as quotas passam aos herdeiros, mas os ativos podem ficar inacessíveis.</li>
<li><strong>Prestador regular:</strong> pela Lei 14.478/2022, prestadoras de serviços de ativos virtuais só podem funcionar no país com autorização prévia. Consulte a situação da sua no Banco Central.</li>
</ul>

<h2 id="decripto">Obrigações com a Receita</h2>
<p>Desde 1º de julho de 2026, vale a <strong>DeCripto</strong> (Instrução Normativa RFB 2.291/2025), que substituiu a declaração anterior. Ela alcança pessoas físicas <strong>e empresas</strong> residentes no Brasil que operam por prestadora no exterior, por plataforma descentralizada ou sem intermediário, quando o total das operações no mês passa de <strong>R$ 35 mil</strong>. Quando a operação passa por prestadora no Brasil, quem informa é ela.</p>
<p>Esse limite é de <em>informação</em>. Não o confunda com a isenção de imposto, que tem o mesmo valor, mas é outra regra e só vale para a pessoa física.</p>
<div class="aviso"><strong>Importante:</strong> conteúdo informativo, com regras conferidas em 22 de dezembro de 2026. Não é recomendação de investimento. Defina a estrutura com contador e advogado.</div>`
  },
  {
    slug: "holding-pura-mista-patrimonial",
    tituloSEO: "Holding pura, mista ou patrimonial: qual escolher",
    titulo: "Holding pura, mista ou patrimonial: qual estrutura escolher",
    tituloCurto: "Holding pura, mista ou patrimonial",
    descricao: "Compare holding pura, holding mista e holding patrimonial: o que cada uma faz, como é tributada e qual combina com o seu grupo de empresas.",
    tema: "Holding",
    data: "2026-11-11",
    revisado: "2026-12-22",
    fontes: [{"nome":"STF, Tema 1.348 (ITBI na integralização de capital)","url":"https://noticias.stf.jus.br/postsnoticias/imunidade-de-itbi-na-integralizacao-de-capital-vale-tambem-para-empresas-do-setor-imobiliario-decide-stf/"},{"nome":"Lei 6.404/1976 (Lei das S.A.), art. 2º, § 3º","url":"https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm"},{"nome":"Código Civil (Lei 10.406/2002)","url":"https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm"}],
    corpo: `
<p>"Holding" é um nome genérico. Na prática, o tipo de holding depende do que ela faz além de deter participações, e isso muda o objeto social, a tributação e até o custo de transferir bens para ela.</p>

<div class="rolagem"><table class="tabela">
<thead><tr><th>Tipo</th><th>O que faz</th><th>Receitas típicas</th><th>Quando usar</th></tr></thead>
<tbody>
<tr><td><strong>Pura</strong></td><td>Só detém participações em outras empresas</td><td>Lucros e dividendos das controladas</td><td>Grupos com várias empresas operacionais e nenhuma atividade própria na holding</td></tr>
<tr><td><strong>Mista</strong></td><td>Detém participações e também exerce atividade própria (serviços de gestão, licenciamento de marcas, locação)</td><td>Dividendos + receitas operacionais</td><td>Quando a holding presta serviços às controladas ou explora ativos do grupo</td></tr>
<tr><td><strong>Patrimonial</strong></td><td>Concentra bens, principalmente imóveis</td><td>Aluguéis e ganhos na venda de bens</td><td>Organização do patrimônio imobiliário e sucessão (veja <a href="/blog/holding-patrimonial-imoveis/">holding patrimonial</a>)</td></tr>
</tbody></table></div>

<h2>Pontos de atenção</h2>
<ul>
<li><strong>Objeto social coerente:</strong> o contrato precisa descrever o que a holding realmente faz. Receitas que não batem com o objeto geram problemas fiscais.</li>
<li><strong>Tributação muda conforme a receita:</strong> dividendos recebidos de controladas e receitas operacionais (serviços, aluguéis, royalties) seguem regras diferentes. A <a href="/blog/lucros-e-dividendos-na-holding/">tributação de lucros e dividendos</a> também mudou a partir de 2026.</li>
<li><strong>ITBI na integralização de imóveis:</strong> desde a decisão do STF de outubro de 2026 (Tema 1.348), a imunidade vale mesmo para empresa com atividade imobiliária, até o valor do capital integralizado e sem simulação ou fraude.</li>
<li><strong>Contratos entre empresas do grupo:</strong> serviços, licenças de marca e aluguéis entre holding e controladas precisam de contrato escrito e preço compatível com o de mercado.</li>
</ul>

<h2>Um formato muito comum</h2>
<p>Muitos grupos usam uma holding mista no topo, sócia das empresas operacionais e titular das marcas, combinada ou não com uma holding patrimonial separada para os imóveis. A separação deixa os riscos de cada atividade mais isolados.</p>
<div class="aviso">Conteúdo informativo. Estrutura societária e tributária deve ser definida com contador e advogado, com base nas regras em vigor.</div>`
  },
  {
    slug: "registro-de-marca-no-inpi",
    titulo: "Registro de marca no INPI: etapas, prazos e renovação",
    tituloCurto: "Registro de marca no INPI",
    descricao: "Registro de marca no INPI: quem pode pedir, etapas, prazos, renovação a cada 10 anos e como a holding organiza as marcas do grupo.",
    tema: "Marcas",
    data: "2026-11-11",
    fontes: [{"nome":"Lei 9.279/1996 (Lei da Propriedade Industrial)","url":"https://www.planalto.gov.br/ccivil_03/leis/l9279.htm"},{"nome":"INPI – Marcas (portal oficial)","url":"https://www.gov.br/inpi/pt-br/servicos/marcas"}],
    corpo: `
<p>A marca é um dos ativos mais valiosos de um grupo de empresas, e só o <strong>registro no INPI</strong> garante o uso exclusivo em todo o país. Numa holding, é comum que as marcas fiquem em nome dela e sejam licenciadas às empresas operacionais.</p>

<h2>Etapas do registro</h2>
<ol>
<li><strong>Pesquisa prévia:</strong> verificar na base do INPI se já existe marca igual ou parecida na mesma área.</li>
<li><strong>Escolha da classe:</strong> o pedido é feito por classe da Classificação de Nice (por exemplo, classe 35 para gestão de negócios e 36 para negócios imobiliários). Cada classe é um pedido e uma taxa.</li>
<li><strong>Pedido e taxa (GRU):</strong> pelo sistema e-Marcas, com o tipo de marca (nominativa, figurativa ou mista) e a imagem, quando houver.</li>
<li><strong>Publicação e oposição:</strong> o pedido é publicado na Revista da Propriedade Industrial, e terceiros têm <strong>60 dias</strong> para apresentar oposição (Lei 9.279/1996, art. 158).</li>
<li><strong>Exame e deferimento:</strong> o INPI analisa e decide.</li>
<li><strong>Pagamento do primeiro decênio:</strong> deferido o pedido, a taxa de concessão e do primeiro decênio deve ser paga em <strong>60 dias</strong>, ou em mais 30 dias com taxa adicional, sob pena de arquivamento (art. 162).</li>
</ol>

<h2>Vigência e renovação</h2>
<p>O registro vale por <strong>10 anos a partir da concessão</strong> e pode ser prorrogado por períodos iguais e sucessivos. O pedido de prorrogação é feito no <strong>último ano de vigência</strong>; se o prazo passar, ainda é possível prorrogar nos <strong>6 meses seguintes</strong>, pagando retribuição adicional (art. 133).</p>

<h2>Cuidado com a caducidade</h2>
<p>Depois de 5 anos da concessão, qualquer interessado pode pedir a caducidade do registro se a marca não estiver sendo usada ou se o uso ficar interrompido por mais de 5 anos (art. 143). Guarde provas de uso: notas fiscais, materiais, site.</p>

<h2>Organize o portfólio</h2>
<div class="rolagem"><table class="tabela">
<thead><tr><th>O que controlar</th><th>Por quê</th></tr></thead>
<tbody>
<tr><td>Número do processo e classe</td><td>Acompanhar despachos na Revista da Propriedade Industrial</td></tr>
<tr><td>Data de concessão</td><td>Calcular a janela de renovação</td></tr>
<tr><td>Titular (pessoa física ou holding)</td><td>Saber quem pode licenciar ou ceder a marca</td></tr>
<tr><td>Comprovantes de pagamento</td><td>Evitar arquivamento por falta de prova</td></tr>
<tr><td>Provas de uso</td><td>Defender a marca contra pedido de caducidade</td></tr>
</tbody></table></div>
<div class="aviso">Conteúdo informativo. Estrutura societária e tributária deve ser definida com contador e advogado, com base nas regras em vigor.</div>`
  },
  {
    slug: "lucros-e-dividendos-na-holding",
    titulo: "Lucros e dividendos na holding: retenção de 10% e imposto mínimo",
    tituloSEO: "Dividendos na holding: quanto paga em 2026 e 2027",
    tituloCurto: "Dividendos na holding",
    descricao: "Dividendos na holding: quando há retenção de 10%, exemplos em números, imposto mínimo acima de R$ 600 mil, lucros de 2025 e como planejar.",
    tema: "Tributação",
    data: "2026-11-11",
    revisado: "2026-12-29",
    fontes: [{"nome":"Receita Federal: Perguntas e Respostas sobre a tributação de altas rendas, lucros e dividendos","url":"https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/dezembro/receita-federal-lanca-perguntas-e-respostas-sobre-tributacao-de-altas-rendas-consideracoes-sobre-lucros-e-dividendos/manual_padrao_rfb_per_tributacao_sutri_v2.pdf"},{"nome":"Lei 15.270/2025 (IR sobre lucros e dividendos)","url":"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm"},{"nome":"Lei 9.249/1995, art. 10 (lucros e dividendos)","url":"https://www.planalto.gov.br/ccivil_03/leis/l9249.htm"}],
    faq: [["Qual é o limite para receber dividendos sem retenção?","R$ 50 mil por mês, pagos pela mesma empresa à mesma pessoa física. Até esse valor não há retenção na fonte. Acima dele, os 10% incidem sobre o total, e não só sobre o que passou do limite."],["Dividendos pagos por uma empresa à holding têm retenção?","A retenção mensal vale para pagamentos a pessoas físicas. O lucro que sobe de uma controlada para a holding, ambas no Brasil, fica fora dela. O imposto pode aparecer quando a holding distribui aos sócios."],["Empresa do Simples Nacional também retém os 10%?","Sim, segundo a Receita Federal. A regra dos R$ 50 mil por mês vale também para empresas do Simples."],["Usar o lucro para aumentar o capital da empresa evita a retenção?","Não. Para a Receita, incorporar lucro ao capital a partir de 2026 é uma forma de emprego do lucro e segue a mesma regra dos R$ 50 mil por mês."],["A retenção de 10% é definitiva?","Não. É uma antecipação, deduzida do imposto mínimo na declaração anual. Quem soma menos de R$ 600 mil de renda no ano pode ter o valor restituído."]],
    corpo: `
<p>Desde janeiro de 2026, a <strong>distribuição de lucros e dividendos</strong> aos sócios pode ter Imposto de Renda. A Lei 15.270/2025 criou uma retenção mensal de 10% e um imposto mínimo anual para rendas altas. Para quem tem holding, a pergunta deixou de ser só "quanto distribuir" e passou a ser também "quando, por qual empresa e para quem".</p>

<nav class="sumario" aria-label="Nesta matéria"><strong>Nesta matéria</strong><ol>
<li><a href="#regra">A regra dos R$ 50 mil por mês</a></li>
<li><a href="#exemplos">Exemplos em números</a></li>
<li><a href="#holding">O que muda para a holding</a></li>
<li><a href="#minimo">Imposto mínimo acima de R$ 600 mil por ano</a></li>
<li><a href="#antigos">Lucros apurados até 2025</a></li>
<li><a href="#capital">Aumentar o capital com lucros</a></li>
<li><a href="#exterior">Sócios que moram no exterior</a></li>
<li><a href="#planejar">Como planejar a distribuição</a></li>
</ol></nav>

<h2 id="regra">A regra dos R$ 50 mil por mês</h2>
<p>Quando uma <strong>mesma empresa</strong> paga a uma <strong>mesma pessoa física</strong> residente no Brasil mais de <strong>R$ 50 mil em lucros no mesmo mês</strong>, ela retém <strong>10% sobre o valor total</strong>. Três detalhes fazem diferença:</p>
<ul>
<li><strong>O total é tributado:</strong> a retenção não incide só sobre a parte que passa de R$ 50 mil.</li>
<li><strong>Pagamentos do mês se somam:</strong> dividir o valor em várias transferências no mesmo mês não muda o resultado.</li>
<li><strong>A empresa recolhe:</strong> o prazo vai até o último dia útil do segundo decêndio do mês seguinte, com o código de receita 1841.</li>
</ul>
<p>A regra vale para empresas do lucro real, do lucro presumido e, segundo a Receita Federal, também do <strong>Simples Nacional</strong>.</p>

<h2 id="exemplos">Exemplos em números</h2>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Situação no mês</th><th>Retenção</th></tr></thead>
<tbody>
<tr><td>Um sócio recebe R$ 50.000 de uma empresa</td><td>Zero</td></tr>
<tr><td>Um sócio recebe R$ 60.000 de uma empresa</td><td>R$ 6.000 (10% do total)</td></tr>
<tr><td>Dois sócios recebem R$ 45.000 cada, da mesma empresa</td><td>Zero</td></tr>
<tr><td>Um sócio recebe R$ 30.000 no dia 5 e R$ 30.000 no dia 25, da mesma empresa</td><td>R$ 6.000 (os pagamentos se somam)</td></tr>
<tr><td>Uma controlada paga R$ 200.000 à holding, ambas no Brasil</td><td>Fora da retenção mensal, que mira pessoas físicas</td></tr>
</tbody></table></div>
<p>Repare no degrau: quem recebe R$ 50.000 fica com tudo, e quem recebe R$ 51.000 fica, naquele mês, com R$ 45.900. A diferença pode ser acertada na declaração, mas o dinheiro sai antes.</p>

<h2 id="holding">O que muda para a holding</h2>
<p>A holding fica entre as empresas do grupo e as pessoas físicas. Isso traz efeitos práticos:</p>
<ul>
<li><strong>O lucro circula no grupo:</strong> a retenção mensal não alcança o que uma controlada paga à holding. O dinheiro pode ir para outro negócio antes de chegar ao sócio.</li>
<li><strong>A distribuição se concentra:</strong> se cada empresa pagava o sócio direto, cada uma tinha o seu limite de R$ 50 mil. Com tudo passando pela holding, o limite é um só.</li>
<li><strong>O patrimônio pessoal continua separado:</strong> deixar lucro na holding não autoriza pagar contas do sócio pela empresa. Isso gera confusão patrimonial e pode ser tratado como distribuição disfarçada.</li>
</ul>
<p>O segundo ponto surpreende muita gente. A holding facilita reinvestir, mas não reduz sozinha o imposto de quem precisa do dinheiro todo mês.</p>
<h3>E se a holding vive de aluguéis?</h3>
<p>Com dois ou três sócios, é preciso um aluguel alto para cada um passar de R$ 50 mil por mês. O <a href="/simulador-holding/">simulador de aluguel na pessoa física ou na holding</a> já inclui essa retenção na conta. Para entender os impostos da empresa, veja também <a href="/blog/holding-imobiliaria/">como a holding imobiliária é tributada</a>.</p>

<h2 id="minimo">Imposto mínimo acima de R$ 600 mil por ano</h2>
<p>A segunda regra olha para o <strong>ano inteiro</strong>. Quem soma mais de R$ 600 mil de rendimentos no ano, incluindo dividendos, precisa conferir se pagou um mínimo de imposto. A primeira apuração é na declaração de 2027, sobre a renda de 2026.</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Renda no ano</th><th>Alíquota mínima</th><th>Imposto mínimo</th></tr></thead>
<tbody>
<tr><td>Até R$ 600 mil</td><td>Não se aplica</td><td>Zero</td></tr>
<tr><td>R$ 750 mil</td><td>2,5%</td><td>R$ 18.750</td></tr>
<tr><td>R$ 900 mil</td><td>5%</td><td>R$ 45.000</td></tr>
<tr><td>R$ 1,05 milhão</td><td>7,5%</td><td>R$ 78.750</td></tr>
<tr><td>R$ 1,2 milhão ou mais</td><td>10%</td><td>R$ 120.000 em R$ 1,2 milhão</td></tr>
</tbody></table></div>
<p>Do valor mínimo são descontados o imposto já pago sobre as outras rendas e a retenção de 10% feita durante o ano. Só a diferença, se houver, é cobrada. Algumas rendas ficam fora da soma, e a lista está na própria lei.</p>
<p>Há ainda um <strong>redutor</strong>: se o imposto pago pela empresa sobre o lucro, somado ao mínimo da pessoa, passar de 34% para as empresas em geral, a cobrança diminui. O cálculo depende da contabilidade da empresa, e este é um motivo a mais para mantê-la em dia.</p>

<h2 id="antigos">Lucros apurados até 2025</h2>
<p>Os lucros gerados até 2025 podem continuar isentos, mesmo pagos agora, se três condições forem cumpridas:</p>
<ol>
<li>o resultado é de 2025 ou de anos anteriores;</li>
<li>a distribuição foi aprovada pelos sócios até 31 de dezembro de 2025;</li>
<li>o pagamento ocorre até 2028, do jeito previsto no ato de aprovação.</li>
</ol>
<p>Uma liminar do STF, de dezembro de 2025 (ADIs 7912 e 7914), estendeu o prazo de aprovação para 31 de janeiro de 2026. É uma decisão provisória. Quem usou esse prazo extra deve acompanhar o julgamento com o advogado.</p>
<p>Na prática, guarde a ata ou a deliberação, o balanço que serviu de base e o registro do valor a pagar no passivo da empresa. Sem esses papéis, fica difícil provar que o pagamento de hoje se refere a lucro antigo.</p>

<h2 id="capital">Aumentar o capital com lucros</h2>
<p>Muitos grupos usavam o lucro para aumentar o capital da empresa, sem passar pelo sócio. A Receita Federal entende que, desde 2026, isso também é uma forma de entregar o lucro. Se a parte de um sócio passar de R$ 50 mil no mês, há retenção de 10%.</p>
<p>O valor incorporado também entra na conta do imposto mínimo anual. Em troca, pode ser somado ao custo das quotas na declaração do sócio, o que reduz o ganho em uma venda futura. Manter o lucro em reserva, sem distribuir nem capitalizar, é uma situação diferente e deve ser decidida em ata.</p>

<h2 id="exterior">Sócios que moram no exterior</h2>
<p>Para sócios que vivem fora do Brasil, a retenção é de 10% <strong>sobre qualquer valor</strong>: o limite de R$ 50 mil não se aplica. O recolhimento é feito na data do pagamento. Lucros até 2025, aprovados no prazo, seguem a mesma regra de transição.</p>

<h2 id="planejar">Como planejar a distribuição</h2>
<ol>
<li><strong>Mapeie os pagamentos:</strong> quanto cada sócio recebe, de cada empresa, em cada mês.</li>
<li><strong>Defina uma política:</strong> valores e datas previsíveis evitam um mês com pagamento alto e retenção desnecessária.</li>
<li><strong>Projete a renda do ano:</strong> quem vai passar de R$ 600 mil deve calcular o mínimo antes de dezembro.</li>
<li><strong>Reveja o pró-labore:</strong> ele paga INSS e Imposto de Renda pela tabela, mas também conta como imposto pago no cálculo do mínimo.</li>
<li><strong>Separe os lucros antigos:</strong> controle o que foi aprovado até 2025 em conta própria.</li>
<li><strong>Registre em ata:</strong> distribuir, reinvestir ou guardar são decisões que precisam de documento.</li>
</ol>
<p>Essas escolhas fazem parte da governança do grupo. Veja no <a href="/holding-empresarial/">guia de holding empresarial</a> como elas se encaixam na estrutura.</p>
<div class="aviso"><strong>Importante:</strong> conteúdo informativo, com regras conferidas em 29 de dezembro de 2026. Confirme com o contador antes de decidir.</div>
`
  },
  {
    slug: "holding-patrimonial-imoveis",
    tituloSEO: "Holding patrimonial para imóveis: quando vale a pena",
    fontes: [{"nome":"Constituição Federal, art. 156, § 2º, I (ITBI)","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"},{"nome":"Emenda Constitucional 132/2023 (reforma tributária)","url":"https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm"},{"nome":"STF, Tema 796 de repercussão geral (RE 796.376)"},{"nome":"STF, Tema 1.348 (ITBI na integralização de capital)","url":"https://noticias.stf.jus.br/postsnoticias/imunidade-de-itbi-na-integralizacao-de-capital-vale-tambem-para-empresas-do-setor-imobiliario-decide-stf/"}],
    titulo: "Holding patrimonial: o que é e quando vale a pena para quem tem imóveis",
    descricao: "Entenda como funciona uma holding patrimonial, quais as vantagens para proprietários de imóveis, os custos envolvidos e os cuidados antes de abrir uma.",
    tema: "Patrimônio",
    data: "2026-10-20",
    revisado: "2026-12-29",
    imagem: "holding.jpg",
    imagemAlt: "Esquema de holding patrimonial reunindo casas, apartamento, lotes, fazenda, carro e quotas de empresa",
    corpo: `
<p>Quem acumula imóveis ao longo da vida logo esbarra em três preocupações: como organizar a gestão, quanto se paga de imposto sobre os aluguéis e como deixar tudo em ordem para a família. A <strong>holding patrimonial</strong> aparece com frequência como resposta. Ela pode ajudar muito, mas não serve para todo mundo.</p>

<nav class="sumario" aria-label="Nesta matéria"><strong>Nesta matéria</strong><ol>
<li><a href="#o-que-e">O que é uma holding patrimonial</a></li>
<li><a href="#vantagens">Principais vantagens</a></li>
<li><a href="#custos">Custos e pontos de atenção</a></li>
<li><a href="#quando">Quando costuma fazer sentido</a></li>
<li><a href="#passos">Passo a passo resumido</a></li>
</ol></nav>

<h2 id="o-que-e">O que é uma holding patrimonial</h2>
<p>É uma empresa criada para ser dona de bens, e não para vender produtos ou prestar serviços ao mercado. Os imóveis que estavam no nome da pessoa física passam a pertencer à empresa, e a família passa a ter <strong>quotas</strong> dessa empresa. Na prática, em vez de ter “três apartamentos e uma sala comercial”, a pessoa passa a ter “100% das quotas de uma empresa que tem três apartamentos e uma sala comercial”.</p>

<h2 id="vantagens">Principais vantagens</h2>
<h3>Sucessão mais simples</h3>
<p>Os pais podem doar as quotas aos filhos ainda em vida, normalmente com <strong>reserva de usufruto</strong>: continuam administrando e recebendo os aluguéis, enquanto a propriedade das quotas já fica definida. Isso reduz a chance de um inventário longo e de brigas sobre quem fica com qual imóvel. Cláusulas de incomunicabilidade, impenhorabilidade e inalienabilidade também podem ser previstas.</p>
<h3>Gestão profissional e centralizada</h3>
<p>Contratos, recebimentos, despesas e impostos ficam num só CNPJ, com contabilidade própria. Isso facilita enxergar a rentabilidade de cada imóvel e tomar decisões.</p>
<h3>Tributação dos aluguéis</h3>
<p>Na pessoa física, o aluguel entra na tabela progressiva do Imposto de Renda, que chega a 27,5%. Numa empresa do lucro presumido, a carga sobre receitas de locação costuma ser menor. A comparação depende do valor dos aluguéis e das regras em vigor: faça a sua no <a href="/simulador-holding/">simulador de aluguel na pessoa física ou na holding</a>. A reforma tributária (Emenda Constitucional 132/2023 e leis que a regulamentam) mudou a tributação sobre locação e venda de imóveis por empresas, então qualquer simulação precisa ser feita com as regras atuais.</p>

<h2 id="custos">Custos e pontos de atenção</h2>
<ul>
<li><strong>ITBI na transferência:</strong> não há ITBI quando o imóvel é usado para integralizar capital, até o valor do capital integralizado (STF, Tema 796). Em outubro de 2026, o STF decidiu que isso vale mesmo para empresas cuja atividade principal é a compra, venda ou locação de imóveis (Tema 1.348). O município ainda pode cobrar sobre o valor excedente ou se demonstrar simulação ou fraude.</li>
<li><strong>ITCMD na doação das quotas:</strong> a doação continua tributada pelo estado. Com a reforma tributária, as alíquotas do ITCMD passaram a ser obrigatoriamente progressivas, o que tende a aumentar o custo para patrimônios maiores.</li>
<li><strong>Custo fixo:</strong> contador, taxas, obrigações acessórias e eventuais certidões. Para poucos imóveis com aluguel baixo, esse custo pode anular a economia.</li>
<li><strong>Valor de transferência:</strong> integralizar pelo valor declarado no IR ou pelo valor de mercado traz efeitos diferentes no ganho de capital futuro.</li>
<li><strong>Planejamento abusivo:</strong> a holding não serve para esconder bens de credores. Usada com esse fim, pode ser desconsiderada pela Justiça.</li>
</ul>

<h2 id="quando">Quando costuma fazer sentido</h2>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Tende a valer a pena</th><th>Tende a não compensar</th></tr></thead>
<tbody>
<tr><td>Vários imóveis alugados, com renda relevante</td><td>Um ou dois imóveis, com aluguel baixo</td></tr>
<tr><td>Desejo de planejar a sucessão ainda em vida</td><td>Imóveis que serão vendidos em pouco tempo</td></tr>
<tr><td>Família com vários herdeiros</td><td>Patrimônio com dívidas ou pendências de regularização</td></tr>
</tbody></table></div>

<h2 id="passos">Passo a passo resumido</h2>
<ol>
<li>Levantar todos os imóveis, matrículas, valores declarados e aluguéis.</li>
<li>Simular com contador e advogado: impostos atuais, custos de abertura e manutenção.</li>
<li>Definir o contrato social: objeto, administração, regras de entrada e saída de sócios.</li>
<li>Abrir a empresa e integralizar os imóveis (escritura e registro em cartório).</li>
<li>Planejar a doação das quotas, se esse for o objetivo.</li>
<li>Transferir os contratos de locação para o CNPJ e manter a contabilidade em dia.</li>
</ol>

<div class="aviso"><strong>Importante:</strong> este conteúdo é informativo e não substitui a orientação de um contador e de um advogado. As regras tributárias mudam e variam por município e estado.</div>
`
  }
];

// Texto longo da página-pilar /holding-empresarial/
exports.pilar = {
  revisado: "2026-12-22",
  fontes: [{"nome":"STF, Tema 1.348 (ITBI na integralização de capital)","url":"https://noticias.stf.jus.br/postsnoticias/imunidade-de-itbi-na-integralizacao-de-capital-vale-tambem-para-empresas-do-setor-imobiliario-decide-stf/"},{"nome":"Lei 6.404/1976 (Lei das S.A.), art. 2º, § 3º","url":"https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm"},{"nome":"Código Civil (Lei 10.406/2002)","url":"https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm"},{"nome":"Lei 9.249/1995 (lucro presumido, lucros e integralização de bens)","url":"https://www.planalto.gov.br/ccivil_03/leis/l9249.htm"},{"nome":"Lei 15.270/2025 (IR sobre lucros e dividendos)","url":"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm"},{"nome":"Lei Complementar 224/2025 (redução de benefícios fiscais)","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp224.htm"},{"nome":"Lei Complementar 239/2026","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp239.htm"},{"nome":"Lei Complementar 214/2025 (IBS e CBS)","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"}],
  corpo: `
<nav class="sumario" aria-label="Neste guia"><strong>Neste guia</strong><ol>
<li><a href="#como-funciona">Como funciona</a></li>
<li><a href="#exemplo">Um exemplo de grupo com holding</a></li>
<li><a href="#quando">Quando vale a pena e quando não vale</a></li>
<li><a href="#tributacao">Tributação: o que a holding paga</a></li>
<li><a href="#itbi">Imóveis e ITBI depois da decisão do STF</a></li>
<li><a href="#governanca">Governança e acordo de sócios</a></li>
<li><a href="#protecao">O que a holding não protege</a></li>
<li><a href="#custos">Custos para considerar</a></li>
<li><a href="#passos">Passo a passo para montar</a></li>
</ol></nav>

<h2 id="como-funciona">Como funciona</h2>
<p>Quando um empresário passa a ter mais de um negócio, cada bem costuma ficar em um lugar: um CNPJ aqui, uma participação ali, imóveis e marcas no nome da pessoa física. A holding reúne esse conjunto:</p>
<ol>
<li>Os sócios têm quotas ou ações da holding, e decidem ali os rumos do grupo.</li>
<li>A holding é sócia das empresas que operam, chamadas de <strong>controladas</strong>. Ela vota, aprova investimentos e recebe os lucros.</li>
<li>Cada controlada continua com CNPJ, contabilidade, contratos e riscos próprios. Um problema em uma delas não passa automaticamente para as outras.</li>
</ol>
<p>A holding também pode ter só uma parte de um negócio, sem mandar nele. O Código Civil trata das sociedades controladas, das filiadas e das de simples participação nos arts. 1.097 a 1.101.</p>

<h2 id="exemplo">Um exemplo de grupo com holding</h2>
<p>Imagine uma empresária com uma rede de lojas, uma empresa de logística, duas marcas registradas e três imóveis comerciais. Sem holding, ela é sócia direta de tudo: recebe os lucros na pessoa física e, para investir em um negócio novo, precisa tirar o dinheiro de um lugar e colocar no outro.</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th></th><th>Sem holding</th><th>Com holding</th></tr></thead>
<tbody>
<tr><td><strong>Dona das empresas</strong></td><td>Pessoa física</td><td>Holding; a pessoa física tem quotas da holding</td></tr>
<tr><td><strong>Lucro reinvestido</strong></td><td>Passa pela pessoa física e pode ter retenção de 10%</td><td>Sobe para a holding e vai para outra empresa do grupo</td></tr>
<tr><td><strong>Marcas</strong></td><td>Espalhadas entre a pessoa e as empresas</td><td>Na holding, licenciadas por contrato</td></tr>
<tr><td><strong>Imóveis</strong></td><td>No nome da pessoa física</td><td>Em uma controlada só para imóveis, alugados às empresas</td></tr>
<tr><td><strong>Entrada de um sócio</strong></td><td>Negociada caso a caso</td><td>Só na empresa que interessa, sem abrir o grupo</td></tr>
</tbody></table></div>
<p>A lei permite que uma empresa tenha por objeto participar de outras (Lei 6.404/1976, art. 2º, § 3º). Pelo Código Civil, é controlada a sociedade em que a outra tem a maioria dos votos e o poder de eleger a maioria dos administradores (art. 1.098).</p>

<h2 id="quando">Quando vale a pena e quando não vale</h2>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Tende a valer</th><th>Tende a não valer</th></tr></thead>
<tbody>
<tr><td>Duas ou mais empresas com os mesmos donos</td><td>Uma única empresa pequena, sem outros ativos</td></tr>
<tr><td>Lucro de um negócio que financia outro</td><td>Todo o lucro é usado nas despesas pessoais</td></tr>
<tr><td>Marcas e imóveis usados por várias empresas</td><td>Patrimônio com pendências de documentação</td></tr>
<tr><td>Sucessão ou entrada de sócios no horizonte</td><td>Objetivo de escapar de dívidas que já existem</td></tr>
</tbody></table></div>

<h2 id="tributacao">Tributação: o que a holding paga</h2>
<p>Não existe um "imposto de holding". Ela paga conforme o tipo de receita que recebe:</p>
<div class="rolagem"><table class="tabela">
<thead><tr><th>Receita da holding</th><th>Como é tributada</th></tr></thead>
<tbody>
<tr><td>Lucros recebidos das controladas</td><td>Em regra, não entram na base do Imposto de Renda da holding (Lei 9.249/1995, art. 10)</td></tr>
<tr><td>Aluguéis</td><td>No lucro presumido, a base do IRPJ é de 32% da receita</td></tr>
<tr><td>Serviços de gestão e licença de marca</td><td>Tributados como receita operacional; exigem contrato e preço de mercado</td></tr>
<tr><td>Venda de participação ou de imóvel do ativo</td><td>O ganho de capital entra inteiro na base</td></tr>
</tbody></table></div>
<p>Quatro mudanças recentes merecem atenção:</p>
<ul>
<li><strong>Dividendos para a pessoa física (2026):</strong> retenção de 10% quando a mesma empresa paga mais de R$ 50 mil no mês à mesma pessoa. O dinheiro que fica na holding para reinvestir não passa por essa retenção.</li>
<li><strong>Tributação mínima anual (2026):</strong> alcança pessoas físicas com rendimentos acima de R$ 600 mil no ano. Entenda em <a href="/blog/lucros-e-dividendos-na-holding/">dividendos na holding</a>.</li>
<li><strong>Lucro presumido acima de R$ 5 milhões por ano:</strong> os percentuais de presunção subiram 10% sobre o que passa desse valor (Lei Complementar 224/2025). O aumento vai a 20% com efeitos a partir de 2027 (Lei Complementar 239/2026).</li>
<li><strong>IBS e CBS:</strong> a CBS substitui PIS e Cofins em 2027, com alíquota de referência de 10,5% fixada pelo Senado (Resolução 61/2026). Aluguéis e serviços entre empresas do grupo precisam ser recalculados.</li>
</ul>

<h2 id="itbi">Imóveis e ITBI depois da decisão do STF</h2>
<p>Por anos, uma dúvida encarecia o projeto: a holding que vive de aluguel ou de compra e venda pagaria ITBI ao receber imóveis dos sócios? Em <strong>outubro de 2026</strong>, o STF respondeu no Tema 1.348, com repercussão geral: na integralização de capital, a imunidade vale <strong>independentemente da atividade da empresa</strong>.</p>
<p>Os limites continuam importantes:</p>
<ul>
<li>A imunidade cobre só o valor do imóvel que virou capital social. O que passar disso pode ser tributado (Tema 796).</li>
<li>O município pode cobrar se provar simulação ou fraude.</li>
<li>Em fusão, cisão, incorporação ou extinção de empresa, a restrição para atividade imobiliária continua valendo.</li>
</ul>
<p>Quem pagou ITBI em uma integralização nos últimos anos pode avaliar com um advogado se cabe pedir a devolução.</p>

<h2 id="governanca">Governança e acordo de sócios</h2>
<p>A holding concentra as decisões. Sem regras, também concentra os conflitos. O contrato social e o acordo de sócios devem responder pelo menos a estas perguntas:</p>
<ul>
<li>Quem administra, por quanto tempo e com quais limites de valor?</li>
<li>Quais decisões exigem maioria qualificada, como vender uma empresa ou dar garantia?</li>
<li>Quanto do lucro é distribuído e quanto é reinvestido?</li>
<li>Como um sócio sai, e como as quotas dele são avaliadas?</li>
<li>O que acontece em caso de morte, divórcio ou incapacidade?</li>
<li>Como se resolve um empate?</li>
</ul>
<p>Na rotina, ajudam reuniões periódicas com ata, um relatório único por empresa e contratos escritos para tudo o que uma empresa do grupo presta à outra.</p>

<h2 id="protecao">O que a holding não protege</h2>
<p>"Blindagem patrimonial" é uma promessa que a lei não sustenta. A separação entre empresas é real, mas a Justiça pode ignorá-la em caso de <strong>desvio de finalidade ou confusão patrimonial</strong> (Código Civil, art. 50). São sinais de alerta:</p>
<ul>
<li>empresa pagando com frequência contas pessoais do sócio, ou o contrário;</li>
<li>bens passando de uma empresa para outra sem contrato nem pagamento;</li>
<li>transferência de patrimônio depois que a dívida já existia.</li>
</ul>

<h2 id="custos">Custos para considerar</h2>
<ul>
<li><strong>Na montagem:</strong> assessoria jurídica e contábil, registro na Junta Comercial, registro dos imóveis em cartório e, se for o caso, avaliação dos bens.</li>
<li><strong>Todo mês:</strong> contabilidade da holding e de cada controlada, certificados digitais e obrigações acessórias.</li>
<li><strong>Imposto na entrada dos bens:</strong> a pessoa física pode transferir pelo valor da declaração, sem ganho de capital, ou pelo valor de mercado, pagando sobre a diferença (Lei 9.249/1995, art. 23).</li>
</ul>
<p>Some esses valores e compare com o ganho esperado em imposto, tempo e organização. Se a conta só fecha com a economia de imposto, reveja: as regras tributárias mudaram bastante nos últimos dois anos.</p>

<h2 id="passos">Passo a passo para montar</h2>
<ol>
<li><strong>Mapear:</strong> empresas, participações, marcas, imóveis, contratos, garantias e dívidas.</li>
<li><strong>Definir o objetivo:</strong> controle, reinvestimento, sucessão ou entrada de sócio. Ele define o tipo de holding.</li>
<li><strong>Escolher a estrutura:</strong> <a href="/blog/holding-pura-mista-patrimonial/">pura, mista ou patrimonial</a>, e se haverá uma empresa só para imóveis.</li>
<li><strong>Simular os tributos:</strong> cenário atual e cenário com holding, já com as regras de 2027.</li>
<li><strong>Redigir</strong> o contrato social e o acordo de sócios.</li>
<li><strong>Transferir</strong> participações, <a href="/blog/registro-de-marca-no-inpi/">marcas</a> e imóveis, conferindo antes se bancos e contratos exigem autorização.</li>
<li><strong>Formalizar</strong> os contratos entre as empresas do grupo.</li>
<li><strong>Revisar todo ano</strong> a estrutura, a distribuição de lucros e as mudanças na lei.</li>
</ol>
<div class="aviso"><strong>Importante:</strong> conteúdo informativo, com regras conferidas em 22 de dezembro de 2026. A estrutura societária e tributária deve ser definida com contador e advogado.</div>`
};
