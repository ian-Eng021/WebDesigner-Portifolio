const nomeSalgado = "Esfiraxx";
const precoUnitario = 6.70;
const quantidade = 4;
const total = precoUnitario * quantidade;

console.log(`Total: R$ ${total}`);

document.getElementById("resultado").textContent = `${quantidade}x ${nomeSalgado} = R$ ${total.toFixed(2)}`;