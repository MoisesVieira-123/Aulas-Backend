
# Catálogo de E-commerce - MongoDB

## Descrição

Projeto acadêmico de banco de dados NoSQL orientado a documentos,
desenvolvido utilizando MongoDB.

O sistema representa um catálogo de e-commerce de peças e
componentes de computadores, armazenando informações sobre
produtos, fabricantes, categorias, preços, estoque e variações.

## Tecnologias utilizadas

- MongoDB
- MongoDB Shell (mongosh)
- JavaScript
- GitHub

## Estrutura do projeto

```text
catalogo-ecommerce-mongodb/
├── scripts/
│   ├── 01-criacao-insercao.js
│   ├── 02-indices.js
│   ├── 03-consultas.js
│   └── 04-desafio.js
└── README.md
```

## Parte 1 - Manipulação e inserção de dados

Foi criado o banco de dados `ecommerce_db` e a coleção
`produtos`.

Foram inseridos quatro documentos utilizando o método
`insertMany()`.

Cada documento possui:
- Arrays de tags.
- Subdocumentos de fabricantes.
- Arrays de subdocumentos para representar variações.
- Informações de preço, estoque e descrição.

## Parte 2 - Índices e consultas

Foram criados dois índices:

- Índice simples no campo `preco`.
- Índice de texto nos campos `nome` e `descricao`.

Foram realizadas consultas utilizando:
- Operadores de comparação `$gt` e `$lt`.
- Pesquisa de valores dentro de arrays.
- Operador `$text` para pesquisa textual.
- Filtros por categoria.

## Parte 3 - Desafio

Foi utilizado o operador `$elemMatch` para encontrar
produtos que possuem uma variação com tamanho M e cor Azul.

Também foi utilizado o método `explain("executionStats")`
para analisar o desempenho de uma consulta e verificar
a utilização do índice criado.

## Parte 4 - Reflexão

### Qual a diferença entre Embedding e Referencing no MongoDB?

O Embedding consiste em armazenar dados relacionados
dentro do próprio documento, utilizando subdocumentos
ou arrays.

Essa abordagem é indicada quando as informações são
frequentemente acessadas juntas e possuem poucas alterações.

Em um e-commerce, podemos utilizar Embedding para armazenar
as informações do fabricante dentro do documento do produto,
ou as variações de um produto dentro do próprio documento.

Já o Referencing consiste em armazenar uma referência,
geralmente por meio do identificador de outro documento,
que está localizado em uma coleção diferente.

Essa abordagem é indicada quando existem relacionamentos
entre muitos documentos, quando os dados são compartilhados
ou quando precisam ser atualizados independentemente.

Em um e-commerce, podemos utilizar Referencing para relacionar
produtos a categorias ou clientes a pedidos.

Portanto, o Embedding facilita a leitura de dados relacionados
em uma única consulta, enquanto o Referencing evita a duplicação
de informações e facilita o gerenciamento de relacionamentos
entre documentos.

## Como executar

1. Instalar o MongoDB e o mongosh.
2. Abrir o terminal na pasta do projeto.
3. Executar os scripts na seguinte ordem:

```bash
mongosh < scripts/01-criacao-insercao.js
mongosh < scripts/02-indices.js
mongosh < scripts/03-consultas.js
mongosh < scripts/04-desafio.js
```

## Autor

Projeto desenvolvido para atividade acadêmica de Banco de Dados.
