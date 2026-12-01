// 1. Criação do objeto cliente
const cliente = {
  id: 1,
  nome: "Carlos Oliveira",
  endereco: {
    rua: "Rua das Flores",
    numero: 245,
    cidade: "Valença",
  },
  interesses: ["Eletrônicos", "Livros", "Games"],
};

// 2. Exiba somente a cidade do cliente
console.log("Cidade:", cliente.endereco.cidade);

// 3. Exiba o primeiro interesse (índice 0)
console.log("Primeiro interesse:", cliente.interesses[0]);

// 4. Altere a cidade
cliente.endereco.cidade = "Volta Redonda";
console.log("Nova cidade:", cliente.endereco.cidade);

// 5. Percorra os interesses e exiba cada um no console
console.log("Lista de interesses:");
for (const interesse of cliente.interesses) {
  console.log("-", interesse);
}


