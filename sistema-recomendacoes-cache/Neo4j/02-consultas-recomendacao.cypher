
// Encontrar amigos de amigos que compraram a GTX 750 Ti
MATCH
    (usuario:Usuario {id: 1})-[:AMIGO_DE]->(amigo)-[:AMIGO_DE]->(amigoDoAmigo)-[:COMPROU]->(produto:Produto {id: 101})

WHERE amigoDoAmigo <> usuario

RETURN DISTINCT
    amigoDoAmigo.nome AS UsuarioRecomendado,
    produto.nome AS ProdutoComprado;
