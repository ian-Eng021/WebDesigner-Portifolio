//Primeira Aula do JavaScript//
const nomeDoce = "KitKat";
const preco = 3.99;
const disponivel = true;

console.log(nomeDoce, preco, disponivel);

document.getElementById("resultado").textContent=`${nomeDoce} custa R$ ${preco.toFixed(2)}- disponivel: ${disponivel}`;
