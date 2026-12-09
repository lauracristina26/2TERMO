const input = require ("prompt-sync")({sigint: true}); //importando a biblioteca, a diferença dele é a sigint: true, ele permite que termine o programa antes; se fosse false o usuario nao conseguiria terminar o programa sem preencher
const produtos = [ // criando objetos no array e armazendo dentro de uma variavel 
    {id: 10, nome: "Agua", quantidade: 10},
    {id: 20, nome: "Suco", quantidade: 5}
]

function buscarIndice(produtos, id) { //criando uma função e definindo um laço
    for (let i=0; i<produtos.length; i++) { 
        if (produtos[i].id === id) { //se ele encontrar ele vai retornar === é exatamente igual, o produto vai percorrer todo o array e vai adicionar um e um
            return i;
        }
    }
    return -1; // É tratamento de erro, pois não encontrou, é como uma negativa
}


function cadastrarProduto (id, nome, quantidade) {
    if (!Number.isInteger(id) || id <= 0) { // as barras retas servem para definir a função. Eu quero que esse OU esse. mas se fosse os dois validos seria && o ! é uma negativa, se for negativa ou menor que zero.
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
    for (let i = 0; i<produtos.length; i++) { //indicie começa no zero, e dps determinar o comprimento da lista
        console.log("ID:", produtos[i].id, "-", produtos[i].nome, "- Quantidade:", produtos[i].quantidade);
    }
}

const id = Number(input("ID do produto: ")); //fazendo interação com o usuario
const nome = input("Nome do produto: ");
const quantidade = Number(input("Quantidade: "));
cadastrarProduto(id, nome, quantidade); // vai pegar no script e mandar no banco de dados 
listarProduto(); //vai chamar esta função