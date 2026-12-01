// 1. Criação do objeto produto
const produto = {
  id: 101,
  nome: "Teclado",
  preco: 150,
  estoque: 8,
  categoria: "Periféricos",
};

// 2. Valor total desse produto em estoque (preço × quantidade)
const valorTotalEstoque = produto.preco * produto.estoque;
console.log(`Valor total em estoque: R$ ${valorTotalEstoque.toFixed(2)}`);

// 3. Exibição formatada do produto
console.log(`${produto.nome} — R$ ${produto.preco.toFixed(2)} — Estoque: ${produto.estoque}.`);

// 4. Simulação da venda de 2 unidades atualizando o estoque
const unidadesVendidas = 2;
produto.estoque -= unidadesVendidas;
console.log(`Estoque após venda de ${unidadesVendidas} unidades: ${produto.estoque}`);

// 5. Verificação de disponibilidade
if (produto.estoque > 0) {
  console.log("Produto disponível");
} else {
  console.log("Produto esgotado");
}