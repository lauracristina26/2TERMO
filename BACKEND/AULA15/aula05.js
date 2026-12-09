const fs = require("node:fs");
const path = require("node:path");
const arquivo = path.join(__dirname, "materiais.json"); //o arquivo está licado com o arquivo, o dirname está falando que está na mesma pasta

const texto = fs.readFileSync(arquivo, "utf8"); 
const recuperados = JSON.parse(texto); //o JSON.parse vai fazer uma conversão das informações e vai trazer como é, sem distinção com string e number

console.log(recuperados[0].nome);
console.log(`Quantidade: ${recuperados[0].quantidade}`);

try { //tratamento de erro
    JSON.parse('[{"id":1, "nome":"Mouse"}]');
} catch (erro) {

    console.log("JSON invalido: falta virgula entre id e nome.")
}