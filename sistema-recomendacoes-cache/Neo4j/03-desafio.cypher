
// Recomendar produtos com base em compras de usuários
// que compraram o mesmo produto que Carlos.

MATCH
    (usuario:Usuario {id: 1})-[:COMPROU]->(produtoEmComum:Produto)<-[:COMPROU]-(outroUsuario:Usuario),
    (outroUsuario)-[:COMPROU]->(produtoRecomendado:Produto)

WHERE
    outroUsuario <> usuario
    AND NOT (usuario)-[:COMPROU]->(produtoRecomendado)

RETURN
    produtoRecomendado.nome AS ProdutoRecomendado,
    COUNT(DISTINCT outroUsuario) AS QuantidadeDeRecomendacoes

ORDER BY QuantidadeDeRecomendacoes DESC;
