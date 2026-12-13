
# Sistema de Recomendações e Cache de E-commerce

## Descrição

Projeto acadêmico de banco de dados NoSQL, utilizando Neo4j
e Redis para implementar um sistema de recomendações de
produtos e gerenciamento de carrinhos de compras.

O projeto utiliza como cenário uma loja virtual de componentes
de computadores.

## Tecnologias utilizadas

- Neo4j: banco de dados orientado a grafos.
- Cypher: linguagem de consulta do Neo4j.
- Redis: banco de dados em memória.
- GitHub: versionamento e armazenamento do projeto.

## Estrutura do projeto

```text
sistema-recomendacoes-cache/
├── neo4j/
│   ├── 01-criacao-grafo.cypher
│   ├── 02-consultas-recomendacao.cypher
│   └── 03-desafio.cypher
│
├── redis/
│   ├── 01-criacao-carrinho.redis
│   ├── 02-operacoes-carrinho.redis
│   └── 03-checkout.redis
│
└── README.md
```

## Parte 1 - Manipulação e inserção de dados

### Modelo de grafo

Foram definidos dois tipos de nós:

- Usuario: representa os clientes da loja.
- Produto: representa os produtos disponíveis.

Foram definidos dois tipos de relacionamentos:

- AMIGO_DE: representa a relação de amizade entre usuários.
- COMPROU: representa as compras realizadas pelos usuários.

Os dados foram inseridos utilizando comandos Cypher.

### Estrutura de cache

Foi definido o padrão de nomenclatura:

cart:user:{id}

A estrutura utilizada é o Hash do Redis.

Cada campo representa o identificador de um produto,
e seu valor representa a quantidade adicionada ao carrinho.

Exemplo:

cart:user:1

- 101: 2 unidades.
- 102: 1 unidade.
- 103: 3 unidades.

## Parte 2 - Consultas e operações

### Grafo

Foi desenvolvida uma consulta utilizando MATCH para
encontrar amigos de amigos que compraram determinado produto.

A consulta percorre dois níveis de amizade e verifica
os produtos adquiridos pelos usuários encontrados.

### Cache

Foram utilizados os seguintes comandos Redis:

- HSET: adicionar ou atualizar produtos no carrinho.
- HGETALL: consultar todos os itens do carrinho.
- HGET: consultar um produto específico.
- EXPIRE: definir o tempo de expiração da chave.
- TTL: consultar o tempo restante de expiração.

O tempo de expiração definido foi de 24 horas.

## Parte 3 - Desafio

### Recomendação de produtos

Foi criada uma consulta que identifica usuários que
compraram os mesmos produtos que o usuário principal.

Em seguida, são encontrados outros produtos adquiridos
por esses usuários, excluindo aqueles que o usuário
principal já comprou.

### Invalidação do cache

Quando o usuário finaliza uma compra, o sistema deve
registrar o pedido no banco de dados principal.

Após a confirmação do registro, o carrinho é removido
do Redis utilizando o comando:

DEL cart:user:{id}

Isso evita manter informações desnecessárias no cache.

## Parte 4 - Reflexão

### Por que um banco de dados de grafos é mais eficiente
para recomendações de amigos de amigos?

Um banco de dados orientado a grafos, como o Neo4j,
é eficiente nesse cenário porque representa diretamente
as conexões entre usuários e produtos por meio de nós
e relacionamentos.

Dessa forma, é possível percorrer as conexões utilizando
consultas Cypher, sem precisar realizar diversos JOINs
entre tabelas, como aconteceria em um banco de dados
relacional tradicional.

Isso facilita consultas que envolvem múltiplos níveis
de relacionamento, como encontrar amigos de amigos
que compraram determinado produto.

### Por que utilizar Redis para o carrinho de compras?

O Redis armazena dados em memória, proporcionando
operações de leitura e escrita muito rápidas.

Isso torna o Redis adequado para o gerenciamento
de carrinhos de compras, pois os dados precisam ser
consultados e atualizados frequentemente.

Além disso, o uso de cache reduz a quantidade de
operações realizadas no banco de dados principal,
melhorando o desempenho e a experiência do usuário.

O Redis também permite definir um tempo de expiração
para os carrinhos, removendo automaticamente aqueles
que foram abandonados.

## Autor

Projeto desenvolvido para atividade acadêmica de Banco de Dados.
