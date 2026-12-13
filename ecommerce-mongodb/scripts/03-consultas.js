
use ecommerce_db;

// 1. Consultar produtos com preço maior que 300 e menor que 800
db.produtos.find({
    preco: {
        $gt: 300,
        $lt: 800
    }
});

// 2. Consultar produtos que possuem a tag "gamer"
db.produtos.find({
    tags: "gamer"
});

// 3. Buscar produtos utilizando o índice de texto
db.produtos.find({
    $text: {
        $search: "processador gamer"
    }
});

// 4. Consultar produtos de uma categoria específica
db.produtos.find({
    categoria: "Placa de vídeo"
});
