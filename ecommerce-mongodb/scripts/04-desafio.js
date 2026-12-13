
use ecommerce_db;

// Inserir um produto com variações de tamanho e cor
db.produtos.insertOne({
    nome: "Gabinete Gamer RGB",
    categoria: "Gabinete",
    preco: 350,
    estoque: 5,
    descricao: "Gabinete gamer com iluminação RGB.",
    tags: ["gabinete", "gamer", "rgb"],
    fabricante: {
        nome: "Redragon",
        pais: "China"
    },
    variacoes: [
        { tamanho: "M", cor: "Azul" },
        { tamanho: "G", cor: "Preto" },
        { tamanho: "M", cor: "Vermelho" }
    ]
});

// Consulta utilizando $elemMatch
db.produtos.find({
    variacoes: {
        $elemMatch: {
            tamanho: "M",
            cor: "Azul"
        }
    }
});

// Bônus: verificar a utilização do índice de preço
db.produtos.find({
    preco: {
        $gt: 300
    }
}).explain("executionStats");
