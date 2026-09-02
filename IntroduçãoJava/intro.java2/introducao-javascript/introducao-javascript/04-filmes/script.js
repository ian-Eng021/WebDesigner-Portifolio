const tituloFilme = "O Iluminado"
const classificacaoMinima = 14;
const idadeEspectador = 16;
const podeAssistir = idadeEspectador >= classificacaoMinima;

console.log(podeAssistir);

document.getElementById("resultado").textContent = `"${tituloFilme}" (${classificacaoMinima} anos) - idade ${idadeEspectador}: pode assistir? ${podeAssistir}"`;