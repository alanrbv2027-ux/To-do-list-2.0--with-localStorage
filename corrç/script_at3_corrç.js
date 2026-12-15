let tarefas = [];
let tarefasVisiveis = [];
let ativas = [];
let pendentes = [];
let filtroAtual = "todas";
let proximoId = 1; 

let inputTarefa = document.getElementById( "inputTarefa" );
let btnAdicionar = document.getElementById( "btnAdicionar" );
let listaTarefas = document.getElementById( "listaTarefas" );
let contador = document.getElementById( "contador" );
let btnLimpar = document.getElementById( "btnLimpar" );
let btnConcluidas= document.getElementById("btnConcluidas");
let btnTodas = document.getElementById("btnTodas");

btnTodas.addEventListener("click", function(){
    filtroAtual = "todas";
    renderizar();
})

btnConcluidas.addEventListener("click", function(){
    filtroAtual ="ativo";
    let tarefasFiltradas = tarefas.filter(t=>t.status !=false);
    ativas = tarefasFiltradas;
    renderizar()
})

btnPendentes.addEventListener("click", function(){
    filtroAtual ="pendente";
    let tarefasFiltradas = tarefas.filter(t=>t.status !=true);
    pendentes = tarefasFiltradas;
    renderizar()
})


function renderizar() {
    listaTarefas.innerHTML="";
    if ( filtroAtual == "todas") {
        tarefasVisiveis = tarefas;
    } else if (filtroAtual == "pendente") {
    tarefasVisiveis = pendentes;
    } else {
        tarefasVisiveis = ativas;
    }
    contador.textContent= tarefasVisiveis.length;

    tarefasVisiveis.forEach(function(tarefa) {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = tarefa.texto;
       
        let button = document.createElement("button");
        button.textContent = "Editar";
        button.addEventListener("click", function (){
            editarTarefa(tarefa.id);
        });

        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = tarefa.status;
        check.addEventListener("click", function (){
            concluirTarefa(tarefa.id);
        })
        let deletar = document.createElement("button");
        deletar.textContent = "Deletar";
        deletar.addEventListener("click", function(){
            deletarTarefa(tarefa.id);
        })

        li.appendChild(check);
        li.appendChild(span);
        li.appendChild(button);
        li.appendChild(deletar);
        listaTarefas.appendChild(li);
    });
}
function adicionarTarefa () {
    let texto = inputTarefa.value;

    let tarefa = {
    id: proximoId,
    texto,
    status: false
  }
  proximoId++;
  tarefas.push(tarefa);
  inputTarefa.value="";
  renderizar();
}
function deletarTarefa(id) {
    tarefas = tarefas.filter(t=> t.id != id);
    renderizar()
}

function concluirTarefa(id){
    let tarefaFiltrada = tarefas.find(t => t.id == id);
    tarefaFiltrada.status = !tarefaFiltrada.status;
    renderizar(); 
}

function editarTarefa(id) {
    let tarefaFiltrada = tarefas.filter(t => t.id == id )[0];
    let novoTexto = prompt("editar tarefa: ", tarefaFiltrada.texto);
    if(novoTexto == null || novoTexto == "" ) {
        return
    }
    tarefaFiltrada.texto = novoTexto;
    renderizar ()
}
btnAdicionar.addEventListener("click", adicionarTarefa);
inputTarefa.addEventListener("keydown", function(event) {
    if (event.key == "Enter"){
        adicionarTarefa();
    }
})


renderizar();