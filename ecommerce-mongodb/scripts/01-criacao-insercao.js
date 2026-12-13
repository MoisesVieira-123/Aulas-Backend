
// Selecionar o banco de dados
use ecommerce_db;

// Criar a coleção
db.createCollection("produtos");

// Inserir produtos
db.produtos.insertMany([
    {
        nome: "GeForce GTX 750 Ti",
        categoria: "Placa de vídeo",
        preco: 450,
        estoque: 10,
        descricao: "Placa de vídeo NVIDIA para jogos e aplicações gráficas.",
        tags: ["nvidia", "placa de vídeo", "gamer"],
        fabricante: {
            nome: "NVIDIA",
            pais: "Estados Unidos"
        },
        variacoes: [
            { modelo: "2GB", cor: "Preto" },
            { modelo: "4GB", cor: "Preto" }
        ]
    },
    {
        nome: "Ryzen 5 5600",
        categoria: "Processador",
        preco: 750,
        estoque: 15,
        descricao: "Processador AMD de alto desempenho para computadores gamers.",
        tags: ["amd", "processador", "gamer"],
        fabricante: {
            nome: "AMD",
            pais: "Estados Unidos"
        },
        variacoes: [
            { modelo: "5600", cor: "Prata" },
            { modelo: "5600X", cor: "Prata" }
        ]
    },
    {
        nome: "Kingston Fury 16GB",
        categoria: "Memória RAM",
        preco: 280,
        estoque: 20,
        descricao: "Memória RAM DDR4 de 16GB para computadores desktop.",
        tags: ["kingston", "memória ram", "ddr4"],
        fabricante: {
            nome: "Kingston",
            pais: "Estados Unidos"
        },
        variacoes: [
            { modelo: "8GB", cor: "Preto" },
            { modelo: "16GB", cor: "Azul" }
        ]
    },
    {
        nome: "Samsung 980 1TB",
        categoria: "SSD",
        preco: 520,
        estoque: 8,
        descricao: "SSD NVMe de 1TB com alta velocidade de leitura e gravação.",
        tags: ["samsung", "ssd", "armazenamento"],
        fabricante: {
            nome: "Samsung",
            pais: "Coreia do Sul"
        },
        variacoes: [
            { modelo: "500GB", cor: "Preto" },
            { modelo: "1TB", cor: "Preto" }
        ]
    }
]);

// Verificar os documentos inseridos
db.produtos.find();
