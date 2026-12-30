# Controle de Estoque — Exemplo Demonstrativo

Painel fictício de controle de estoque para um pequeno negócio local, criado como
exemplo de portfólio. O projeto usa somente **HTML, CSS e JavaScript puros**, sem
frameworks, bibliotecas, imagens externas ou qualquer dependência.

> **Aviso:** todos os produtos, códigos, preços e quantidades são fictícios. Este
> projeto não representa um negócio real, não acessa sistemas externos e não deve
> ser usado como sistema oficial de estoque sem uma implementação completa,
> com autenticação, banco de dados, validações no servidor e cópias de segurança.

## Funcionalidades

- Lista inicial com produtos fictícios de diferentes categorias.
- Cadastro de novos produtos com:
  - nome;
  - categoria;
  - código interno (SKU) opcional;
  - quantidade inicial;
  - estoque mínimo;
  - preço unitário.
- Geração automática de um código fictício quando o SKU não é informado.
- Bloqueio de códigos duplicados.
- Registro de **entrada** e **saída** de quantidade para cada produto.
- Proteção contra saída maior do que o saldo disponível.
- Remoção de produtos, com confirmação.
- Busca por nome ou código, sem diferenciar maiúsculas, minúsculas e acentos.
- Filtro por categoria.
- Filtro por situação: estoque normal, estoque baixo ou sem estoque.
- Alertas visuais para produtos no estoque mínimo ou abaixo dele.
- Resumo com:
  - total de produtos cadastrados;
  - total de unidades em estoque;
  - valor estimado do estoque;
  - quantidade de produtos com estoque baixo ou zerado.
- Persistência das alterações no `localStorage` do navegador.
- Botão para restaurar os produtos fictícios de exemplo.
- Exportação de todos os produtos para um arquivo CSV compatível com planilhas.
- Mensagens de sucesso e erro para orientar a pessoa usuária.

## Como executar

Não é necessário instalar nada.

1. Baixe ou copie a pasta do projeto.
2. Abra o arquivo `index.html` em um navegador moderno.

Também é possível servir a pasta com qualquer servidor estático simples, se
preferir, mas isso não é obrigatório para esta demonstração.

## Estrutura do projeto

```text
exemplo-controle-estoque/
├── index.html   # Estrutura e conteúdo da página
├── style.css    # Layout, responsividade e estilos visuais
├── script.js    # Regras do estoque, filtros, CSV e localStorage
└── README.md    # Documentação do projeto
```

## Como usar

### Adicionar um produto

Preencha o formulário **Adicionar produto** e clique em
**Adicionar ao estoque**. Nome, categoria, quantidade inicial, estoque mínimo e
preço são obrigatórios. O código interno é opcional.

### Registrar entrada ou saída

Na linha do produto:

1. Informe a quantidade no campo de movimentação.
2. Clique em **+ Entrada** para aumentar o saldo.
3. Clique em **− Saída** para diminuir o saldo.

Uma saída não pode ser maior do que a quantidade atualmente disponível.

### Buscar e filtrar

Use o campo de busca para localizar um produto pelo nome ou código. Os filtros
de categoria e situação podem ser combinados com a busca.

### Restaurar os exemplos

Clique em **Restaurar exemplos** e confirme. Os produtos atuais da demonstração
serão substituídos pela lista fictícia inicial.

### Exportar para CSV

Clique em **Exportar CSV** para baixar o arquivo
`estoque-demonstrativo.csv`. Ele contém nome, categoria, código, quantidade,
estoque mínimo, preço unitário, valor em estoque e situação de cada produto.

O arquivo usa ponto e vírgula como separador e vírgula como separador decimal,
formato comum em planilhas configuradas para português brasileiro.

## Persistência com localStorage

As alterações são salvas automaticamente no navegador, na chave:

```text
exemplo-controle-estoque-produtos-v1
```

Isso significa que:

- os dados continuam disponíveis ao fechar e reabrir a página no mesmo navegador;
- os dados não são enviados para nenhum servidor;
- limpar os dados do navegador pode apagar as alterações;
- outro navegador ou outro aparelho não terá acesso às mesmas informações;
- o `localStorage` não é um banco de dados seguro nem compartilhado.

Para voltar ao estado inicial, use o botão **Restaurar exemplos**.

## Acessibilidade

O projeto foi construído com atenção a boas práticas básicas de acessibilidade:

- idioma da página definido como português brasileiro (`pt-BR`);
- estrutura semântica com cabeçalho, conteúdo principal, seções e rodapé;
- link “Pular para o conteúdo principal”;
- rótulos associados aos campos de formulário;
- botões com nomes acessíveis que identificam o produto afetado;
- foco visível para navegação por teclado;
- mensagens de retorno anunciadas com `aria-live`;
- tabela com legenda descritiva e cabeçalhos de coluna;
- textos de situação além das cores, para não depender apenas da cor;
- respeito à preferência de movimento reduzido do sistema;
- áreas clicáveis com altura confortável para toque e mouse.

## Responsividade

O layout se adapta a telas pequenas, médias e grandes:

- os cartões de resumo mudam de quatro para duas e depois uma coluna;
- o formulário e a lista de produtos ficam empilhados em telas estreitas;
- os filtros passam a ocupar uma coluna no celular;
- a tabela mantém todas as informações e permite rolagem horizontal quando
  a largura da tela não é suficiente.

## Tecnologias utilizadas

- HTML5 semântico;
- CSS3 com Grid, Flexbox, variáveis e media queries;
- JavaScript moderno, sem bibliotecas;
- `localStorage` para persistência local;
- `Intl.NumberFormat` para formatação de valores em real brasileiro;
- Blob e URL temporária para geração do arquivo CSV no navegador.

## Limitações desta demonstração

Por ser um exemplo de front-end, este painel não possui:

- login ou controle de permissões;
- banco de dados ou sincronização entre aparelhos;
- histórico detalhado de movimentações;
- edição completa de produtos já cadastrados;
- leitura de código de barras;
- integração com vendas, compras ou emissão de notas;
- cópia de segurança automática;
- validações em servidor.

Esses itens seriam necessários em um sistema real de estoque.

## Privacidade

Nenhum dado é coletado ou transmitido. Os produtos de exemplo são inventados e
qualquer alteração feita durante o uso permanece apenas no navegador da pessoa
que abriu a página, salvo se ela exportar o CSV manualmente.
