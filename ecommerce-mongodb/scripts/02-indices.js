
use ecommerce_db;

// Índice simples para pesquisa por preço
db.produtos.createIndex({ preco: 1 });

// Índice de texto para pesquisas por nome e descrição
db.produtos.createIndex({
    nome: "text",
    descricao: "text"
});

// Verificar os índices criados
db.produtos.getIndexes();
