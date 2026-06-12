const form = document.querySelector("#form");
const campo = document.querySelector("#campo");
const lista = document.querySelector("#lista");
const pendentes = document.querySelector("#pendentes");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  criarTarefa(campo.value);
  campo.value = "";
});

function criarTarefa(texto) {
  const item = document.createElement("li"); // cria um <li> na memoria

  const span = document.createElement("span");
  span.textContent = texto;

  const botaoRemover = document.createElement("button");
  botaoRemover.textContent = "X";
  botaoRemover.classList.add("remover");

  // Clicar no texto risca / desrisca a tarefa
  span.addEventListener("click", function () {
    item.classList.toggle("feita");
    contarPendentes();
  });

  // Clicar no X remove a tarefa
  botaoRemover.addEventListener("click", function () {
    item.remove();
    contarPendentes();
  });

  item.appendChild(span); // poe o texto dentro do li
  item.appendChild(botaoRemover); // poe o botao dentro do li
  lista.appendChild(item); // poe o li dentro da ul (agora aparece!)
}

function contarPendentes() {
  const todas = document.querySelectorAll("#lista li");
  let abertas = 0;

  for (const tarefa of todas) {
    if (tarefa.classList.contains("feita") === false) {
      abertas = abertas + 1;
    }
  }

  pendentes.textContent = abertas + " tarefas pendentes";
}
