let livrosDisponiveis = 10;
livrosDisponiveis -= 3; //livros emprestados
livrosDisponiveis += 1; //livros devolvidos

console.log(livrosDisponiveis);
document.getElementById("resultado").textContent = `Livros Disponiveis na estante: ${livrosDisponiveis}`;