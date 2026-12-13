
// Criar usuários
CREATE
    (u1:Usuario {id: 1, nome: "Carlos"}),
    (u2:Usuario {id: 2, nome: "Marcos"}),
    (u3:Usuario {id: 3, nome: "Ana"}),
    (u4:Usuario {id: 4, nome: "João"}),
    (u5:Usuario {id: 5, nome: "Pedro"});

// Criar produtos
CREATE
    (p1:Produto {id: 101, nome: "GTX 750 Ti", categoria: "Placa de vídeo"}),
    (p2:Produto {id: 102, nome: "Ryzen 5 5600", categoria: "Processador"}),
    (p3:Produto {id: 103, nome: "Kingston Fury 16GB", categoria: "Memória RAM"}),
    (p4:Produto {id: 104, nome: "Samsung 980 1TB", categoria: "SSD"});

// Criar relacionamentos de amizade
MATCH
    (carlos:Usuario {id: 1}),
    (marcos:Usuario {id: 2}),
    (ana:Usuario {id: 3}),
    (joao:Usuario {id: 4}),
    (pedro:Usuario {id: 5})
CREATE
    (carlos)-[:AMIGO_DE]->(marcos),
    (carlos)-[:AMIGO_DE]->(ana),
    (marcos)-[:AMIGO_DE]->(joao),
    (ana)-[:AMIGO_DE]->(pedro);

// Criar relacionamentos de compra
MATCH
    (carlos:Usuario {id: 1}),
    (marcos:Usuario {id: 2}),
    (ana:Usuario {id: 3}),
    (joao:Usuario {id: 4}),
    (pedro:Usuario {id: 5}),
    (gtx:Produto {id: 101}),
    (ryzen:Produto {id: 102}),
    (ram:Produto {id: 103}),
    (ssd:Produto {id: 104})
CREATE
    (carlos)-[:COMPROU]->(gtx),
    (marcos)-[:COMPROU]->(gtx),
    (marcos)-[:COMPROU]->(ryzen),
    (ana)-[:COMPROU]->(gtx),
    (ana)-[:COMPROU]->(ram),
    (joao)-[:COMPROU]->(gtx),
    (joao)-[:COMPROU]->(ssd),
    (pedro)-[:COMPROU]->(ram),
    (pedro)-[:COMPROU]->(ryzen);
