# Histórico de versões

## 2.0.16 — dezembro/2026
- Dados: população estimada preenchida para 9 empreendimentos de impacto (ids 30 a 38), que estavam sem valor. A população estimada dos empreendimentos de impacto passa de 10.547 para 17.581 habitantes; 15 empreendimentos seguem sem valor informado.

## 2.0.15 — dezembro/2026
- Indicativo **Mais conteúdo abaixo** nas áreas com rolagem (introdução, barra lateral, conteúdo do painel e quadro ao lado do mapa). Aparece enquanto houver conteúdo abaixo, some ao chegar ao fim e, ao clicar, rola a área para baixo.
- Testes de interface: 74 testes.

## 2.0.14 — dezembro/2026
- Mapa: botão **Enquadrar os dados filtrados**, abaixo do zoom (+/−). Depois de mover ou aproximar o mapa, ele volta à extensão dos dados filtrados: empreendimento selecionado e comuns do bairro, bairro(s), regional(is) ou, com outros filtros, os registros filtrados. Sem filtro, volta à visão de toda a cidade.
- Testes de interface: 73 testes.

## 2.0.13 — dezembro/2026
- Relatório PDF: os gráficos saem com os títulos dos eixos X e Y, como na tela, com letras ampliadas para leitura no papel (eixos, valores e legenda). Depois do relatório, os gráficos da tela voltam ao tamanho normal.
- Relatório PDF: os gráficos de faixa trazem a mesma explicação do "?" da tela.
- Gráfico de enquadramento mais alto no PDF, para os nomes longos não se sobreporem.
- Testes de interface: 70 testes (explicação do "?" no PDF e retorno das fontes dos gráficos da tela).

## 2.0.12 — dezembro/2026
- Relatório PDF: títulos e subtítulos de seção não ficam mais sozinhos no fim da página. Se o título não couber junto com o início do conteúdo (ao menos duas linhas de texto, a tabela, o mapa ou o gráfico), os dois passam juntos para a página seguinte. Tabelas que cabem numa página não são mais partidas.
- Testes de interface: verificação automática de títulos isolados no PDF em quatro situações do painel (68 testes).

## 2.0.11 — dezembro/2026
- Correção: a população estimada é baseada na população média por domicílio do **bairro** (IBGE, Censo 2022), e não do setor censitário. Texto corrigido na introdução, na explicação do gráfico de população, nas notas do relatório PDF e na metodologia.

## 2.0.10 — dezembro/2026
- Base de licenciamento de impacto atualizada: 38 empreendimentos (9 novos) e novos campos `licenciamento` e `ano_baixa`.
- Quadro do ponto do empreendimento de impacto: Licenciamento, Ano do PLU, Ano da baixa e Observação.
- Novas categorias de enquadramento: "Licenciamento ambiental", "Quase impacto" e "Edificação de uso misto com mais de 20.000 m²".
- Introdução: anos de PLU e tipos de licenciamento calculados da base.
- Gráficos de faixa: ícone "?" com a explicação de cada gráfico e títulos dos eixos X e Y.
- Títulos dos eixos X e Y em todos os gráficos (grupos, regional, bairro, uso e enquadramento); na comparação entre grupos, o título acompanha a métrica escolhida.

## 2.0.8 — novembro/2026
- Cartões superiores: edificações médias separadas. O cartão "Edificações comuns" passa a contar só as comuns que não são médias; os cartões de unidades residenciais, vagas, área construída e população estimada mostram comuns (exceto médias), médias e impacto.
- Tabela comparativa com coluna **Total** à direita, usando os três grupos exclusivos (comuns exceto médias, médias, impacto), também no relatório PDF.
- Títulos dos gráficos de distribuição: "Quantidade de unidades residenciais por faixa", "Quantidade de vagas por faixa", "Total de área construída (m²) por faixa" e "Quantidade de população estimada por faixa".

## 2.0.7 — novembro/2026
- Edificações comuns e médias com contorno escuro mais marcante, para não se confundirem com elementos do mapa de fundo Street.
- Mapa de fundo Satellite com as vias e seus nomes sobrepostos à imagem (Esri World Transportation).

## 2.0.6 — novembro/2026
- Introdução: abrangência temporal dos dados (edificações comuns pela Lei nº 11.181/2019; empreendimentos de impacto com PLUs emitidos a partir de 2020, podendo incluir licenciamentos iniciados sob a Lei nº 9.959/2010 por direito de protocolo).

## 2.0.5 — novembro/2026
- Relatório PDF: as notas metodológicas deixam de citar o nome e o formato dos arquivos das bases.

## 2.0.4 — novembro/2026
- Página de introdução: a especificação das bases de dados deixa de exibir o nome e o formato dos arquivos.

## 2.0.3 — novembro/2026
- Arquivos CSS e JS carregados com número de versão (`?v=2.0.3`), para evitar que o navegador misture a página nova com arquivos antigos em cache (página "desconfigurada" no GitHub Pages após a atualização).

## 2.0 — novembro/2026

Nova versão do painel, agora comparando **edificações comuns** com **empreendimentos de impacto**. A versão 1.0 foi preservada em [`versao_anterior/`](versao_anterior/).

### Dados
- Novas bases: `edificacoes_2.geojson` (3.345 edificações comuns), `empreendimento_impacto_estudo_2.geojson` (29 empreendimentos) e `regional.geojson` (10 regionais, com a Hipercentro), todas em EPSG:31983.
- O SRC é lido do próprio arquivo e o mapeamento dos campos reais está documentado.
- Uso e enquadramento uniformizados, sem alterar os arquivos de origem.
- Data de referência dos dados (novembro/2026) exibida no painel e no relatório.

### Novas funcionalidades
- **Página de introdução** como entrada do relatório (objetivo, contexto, bases, tratamento dos dados, filtros, como ler e cuidados), com o botão **Ir para o relatório** e, no relatório, o botão **← Introdução**.
- Filtro especial **Edificações Médias** (vagas 100–400 OU unidades 96–300 OU área 6.000–20.000 m²).
- Seleção de empreendimento de impacto com filtragem automática das edificações comuns do mesmo bairro.
- Comparativo **comuns × médias × impacto**: totais, média por registro e participação.
- Gráficos com **filtragem cruzada** no estilo do Power BI, com estado global único de filtros.
- Distribuições por faixa com a soma do próprio dado, para comuns, médias e impacto, em eixo único.
- **Densidade kernel** própria, com raio em metros (200 a 3.000 m) calculado em UTM, e cache.
- Seletor de mapa de fundo **Street/Satellite**.
- Filtros em listas suspensas com seleção múltipla e contagens; faixas numéricas (mín./máx.).
- Quadro do ponto com navegação entre registros no mesmo local.
- **Relatório PDF** com os dados em tela.
- Etiquetas de filtros ativos e botão **Limpar filtros**.

### Qualidade
- Validação independente em Python (22 cenários, 310 verificações), 60 testes de interface e verificações de consistência a cada interação.

### Organização do repositório
- Painel v2 na raiz (publicado no GitHub Pages); v1 movido para `versao_anterior/`.
- Documentação: `README.md`, `docs/GUIA_DE_USO.md`, `docs/METODOLOGIA.md` e `CHANGELOG.md`.

## 1.0

Painel de análise integrada entre edificações médias e empreendimentos de impacto (`versao_anterior/`).
