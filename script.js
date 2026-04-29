let pacientes = JSON.parse(localStorage.getItem("fila")) || []; 
// localStorage é onde o navegador guarda os dados mesmo depois que atualizamos a página, 
// porém ele só armazena texto
// por isso precisamos do JSON.parse 
// e aí é onde entra o JSON.parse transformando esse texto em array/objeto
function salvar() {
    localStorage.setItem("fila", JSON.stringify(pacientes));
}

function renderizar(){
    const lista = document.getElementById("fila");
    const contador = document.getElementById("contador");

    lista.innerHTML = "";

    // contador de pacientes
    contador.innerText = "Total de pacientes: " + pacientes.length;
// ordenar por prioridade
    const ordem = {vermelha: 1, amarela: 2, verde: 3};

    pacientes.sort((a,b) => ordem[a.prioridade] - ordem[b.prioridade]); 
// aqui a gente está definindo o grau de prioridade do paciente na fila
    pacientes.forEach((p, index ) =>{
        let li = document.createElement("li");

        // adiciona cor pela prioridade
        li.classList.add(p.prioridade);

        li.innerHTML = `
        ${p.nome} (${p.idade} anos) - ${p.prioridade} <br>
        Sintoma: ${p.sintoma} <br>
        Chegada: ${p.horario}
        <br>
        <button onclick="editar(${index})">Editar</button>
        <button onclick="remover(${index})">X</button>
        `;

        lista.appendChild(li);
    });    
}
        
// Cadastro de paciente
document.getElementById("formPaciente").addEventListener("submit", function(e){
    e.preventDefault();

    const paciente = {
        nome: document.getElementById("nome").value,
        idade: document.getElementById("idade").value,
        sintoma: document.getElementById("sintoma").value,
        prioridade: document.getElementById("prioridade").value,
        horario: new Date().toLocaleTimeString()
    };

    pacientes.push(paciente);
    salvar();
    renderizar();

    this.reset();
});

// EDITAR paciente
function editar(index){
    let p = pacientes[index];

    let novoNome = prompt("Novo nome:", p.nome);
    let novaIdade = prompt("Nova idade:", p.idade);
    let novoSintoma = prompt("Novo sintoma:", p.sintoma);
    let novaPrioridade = prompt("Prioridade (vermelha, amarela, verde):", p.prioridade);

    pacientes[index] = {
        ...p,
        nome: novoNome,
        idade: novaIdade,
        sintoma: novoSintoma,
        prioridade: novaPrioridade
    };

    salvar();
    renderizar();
}

// chamar o próximo paciente
function chamarProximo(){
    pacientes.shift();
    salvar();
    renderizar();
}

// remover manual
function remover(index){
    pacientes.splice(index, 1);
    salvar();
    renderizar();
}

// limpar tudo
function limparFila(){
    if(confirm("Tem certeza que deseja limpar a fila?")){
        pacientes = [];
        salvar();
        renderizar();
    }
}

// carregar ao abrir a página
renderizar();

//pegou top