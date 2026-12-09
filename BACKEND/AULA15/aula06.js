const input = require ("prompt-sync")({sigint: true}); //importando a biblioteca
const produtos = [ // criando objetos e armazendo dentro de uma variavel 
    {id: 10, nome: "Agua", quantidade: 10},
    {id: 20, nome: "Suco", quantidade: 5}
]

function buscarIndice(produtos, id) { //criando uma função e definindo um laço
    for (let i=0; i<produtos.length; i++) { 
        if (produtos[i].id === id) { //se ele encontrar ele vai retornar === é igual
            return i;
        }
    }
    return -1; // É tratamento de erro, pois não encontrou, é como uma negativa
}


function cadastrarProduto (id, nome, quantidade) {
    if (!Number.isInteger(id) || id <= 0) { // as barras retas servem para definir a função. Eu quero que esse OU esse. mas se fosse os dois validos seria &&
        console.log("O ID deve ser um numero inteiro positivo.");
        return
    }
    if (buscarIndice(produtos, id) !== -1) {
        console.log("ID ja cadastrado");
        return;
    }
    const produto = { //cadastro do produto
        id: id,
        nome: nome,
        quantidade: quantidade
    };
    produtos.push(produto); //o push vai jogar o produto novo cadastro dentro do array
} 

function listarProduto() {
    for (let i = 0; i<produtos.length; i++) {
        console.log("ID:", produtos[i].id, "-", produtos[i].nome, "- Quantidade:", produtos[i].quantidade);
    }
}

const id = Number(input("ID do produto: ")); //fazendo interação com o usuario
const nome = input("Nome do produto: ");
const quantidade = Number(input("Quantidade: "));
cadastrarProduto(id, nome, quantidade);
listarProduto(); 