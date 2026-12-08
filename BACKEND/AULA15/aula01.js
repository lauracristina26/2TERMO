const nome = "Mouse";
const quantidade = 4;
const preco = 25.00;
const entrada = "2";
const saldo = "10";
const total = quantidade * preco;

console.log(nome);
console.log(quantidade + entrada);
console.log(quantidade + Number(entrada));
console.log(Number (saldo) + 5);

console.log(`\nNome: ${nome} | Quantidade: ${quantidade} | Total: R$${total}`);


// quando colocamos na frente do texto (string) na frente o comando Number, conseguimos transformar esse texto para número. Entrou os dados: nome, quantidade, preço, saldo, e entrada. O programa COMPLETO apresentou o nome, a quantidade somado a entrada, o saldo somado com 5. Depois, o programa multiplicou as 4 unidades com o preço. E exibiu, o nome, a quantidade e o total. 