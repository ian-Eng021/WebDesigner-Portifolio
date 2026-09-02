//Operadores Aritmédicos//
//usamos * para multiplicação//
const nomeSalgado = "Risolelunch";
const precoUnitario = 3.0;
const quantidade = 5;

const total = precoUnitario * quantidade;

console.log(´total: R$ ${total}´);

document.getElementById("resultado").textContent´${quantidade} x ${nomeSalgado} = R${total.toFixed(2)}´;