//importantando as bibliotecas para interação 
const input = require("prompt-sync")({sigint: true}); 
const fs = require ("node:fs");
const arquivo = __dirname + "/produtos.json";

if (!fs.existsSync(arquivo)) { //leitura do arquivo
    fs.writeFileSync(arquivo, "[]", "utf8");
}

let produtos; //criação do laço
try { //tratamento de erros
    const texto = fs.readFileSync(arquivo, "utf-8");
    produtos = JSON.parse(texto);
    if(!Array.isArray(produtos)) {
        throw new Error("O arquivo precisa conter um array.");
    }
} catch(erro) {
    console.log("Nao foi possivel ler produtos.json. Confira o arquivo")
    process.exit(1);
}

function buscarIndice(produtos, id) { //buscar pelo ID
    for (let i=0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return;
        }
    }
    return -1;
}
function cadastrarProduto(id, nome, quantidade) { //validação para cadastrar o produto
    if (!Number.isInteger(id) || id <= 0) { //se o numero digitado for 0 setorna invalido
        console.log("O ID deve ser um inteiro positivo.");
    }
    if (nome.trim() === "") { //corta os espaços
        console.log("Preencha o nome.");
        return;
    }
    if (!Number.isInteger(quantidade) || quantidade < 0) { // a quantidade DEVE ser apartir que maior de zero 
        console.log("A quantidade deve ser um inteiro a partir de zero.");
        return;
    }
    if (buscarIndice(produtos, id) !== -1) { //qualquer numero que for digitado ele DEVE ser 0 para mais, se for -1 não vai ser reconhecido. 
        console.log("Este ID ja foi cadastrado!");
        return;
    }

    const produto = {
        id: id,
        nome: nome.trim(),
        quantidade: quantidade
    };
    produtos.push(produto); // empurra o produto cadastrado no array

    const textoAtualizado = JSON.stringify(produtos, null, 2); //atualiza as informações
    fs.writeFileSync(arquivo, textoAtualizado, "utf-8");
    console.log("Produto cadastrado e salvo no JSON.");
}
while (true) { //vai rolar até o comando para parar
    console.log("\nCADASTRO DE PRODUTO");
    const id = Number(input("ID: (0 para sair)"));
    if (id === 0) { 
    console.log("Cadastro encerrado. Oa dados estao salvos em produtos.json;");
        break;
    }
    const nome = input("Nome: ");
    const quantidade = Number(input("Quantidade: "));
    cadastrarProduto(id, nome, quantidade);

}