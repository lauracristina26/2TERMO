const input = require("prompt-sync")({sigint: true}); // importando as biblotecas para gravar e interação
const fs = require("node:fs");
const arquivo = __dirname + "/produtos.json";

function buscarIndice(produtos, id) {
    for(let i=0; i < produtos.length; i++) { //criando um laço que começa em zero e percorre o array, adicionando um a cada passada
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1; //tratamento de erro
}

function cadastrarProduto(id, nome, quantidade) {
    if(!Number.isInteger(id) || id <= 0) {
        console.log("O ID deve ser inteiro e positivo.");
        return;
    }
        const produto = {
        id: id,
        nome: nome,
        quantidade: quantidade
    };
    produtos.push(produto); // empurra as novas informações cadastradas no array
    const textoAtualizado = JSON.stringify(produtos, null, 2); //tradução durante a coversão
    fs.writeFileSync (arquivo, textoAtualizado); //gravação do arquivo
    console.log("Produto salvo no arquivo.");
}

const texto = fs.readFileSync(arquivo, "utf8");
const produtos = JSON.parse(texto);
if (buscarIndice(produtos, id) !== -1){
    console.log("ID ja cadastrada.");
        return;
}

const id = Number(input("ID do produto: "));
const nome = input("Nome do produto: ");
const quantidade = Number(input("Quantidade do produto: "));
cadastrarProduto(id, nome, quantidade);