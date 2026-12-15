// 1. CARREGAR DO LOCALSTORAGE: Se houver tarefas salvas, recupera; senão, começa vazio []
let tarefas = JSON.parse(localStorage.getItem('minhasTarefas')) || [];
let filtroAtual = 'todas';

// Selecionando os elementos do HTML
const formTarefa = document.getElementById('formTarefa');
const inputTarefa = document.getElementById('inputTarefa');
const listaTarefas = document.getElementById('listaTarefas');
const contadorPendentes = document.getElementById('contadorPendentes');

// Função central para salvar o array atualizado no navegador
function salvarTarefas() {
    localStorage.setItem('minhasTarefas', JSON.stringify(tarefas));
}

// CREATE: Adicionar nova tarefa
formTarefa.addEventListener('submit', function(evento) {
    evento.preventDefault();
    const texto = inputTarefa.value.trim();
    if (texto === '') return;

    const novaTarefa = {
        id: Date.now(),
        texto: texto,
        concluida: false
    };

    tarefas.push(novaTarefa);
    salvarTarefas(); // <-- Salva no localStorage
    inputTarefa.value = '';
    renderizarTarefas();
});

// READ: Exibir as tarefas na tela de acordo com o filtro
function renderizarTarefas() {
    listaTarefas.innerHTML = '';

    const tarefasFiltradas = tarefas.filter(tarefa => {
        if (filtroAtual === 'pendentes') return !tarefa.concluida;
        if (filtroAtual === 'concluidas') return tarefa.concluida;
        return true;
    });

    tarefasFiltradas.forEach(tarefa => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';

        li.innerHTML = `
   <div class="form-check d-flex align-items-center gap-2 me-2 overflow-hidden">
            <input 
              class="form-check-input mt-0 flex-shrink-0" 
              type="checkbox" 
              ${tarefa.concluida ? 'checked' : ''} 
              onchange="alternarConclusao(${tarefa.id})"
            >
            <span class="text-break ${tarefa.concluida ? 'tarefa-concluida' : ''}">
              ${tarefa.texto}
            </span>
          </div>

          <div class="btn-group flex-shrink-0">
            <button class="btn btn-sm btn-outline-warning" onclick="editarTarefa(${tarefa.id})">Editar</button>
            <button class="btn btn-sm btn-outline-danger" onclick="excluirTarefa(${tarefa.id})">Excluir</button>
          </div>
        `;

        listaTarefas.appendChild(li);
    });

    atualizarContador();
}

// UPDATE (PARTE 1): Marcar ou desmarcar como concluída
function alternarConclusao(id) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            return { ...tarefa, concluida: !tarefa.concluida };
        }
        return tarefa;
    });
    salvarTarefas(); // <-- Salva no localStorage
    renderizarTarefas();
}

// UPDATE (PARTE 2): Editar o texto da tarefa
function editarTarefa(id) {
    const tarefaAlvo = tarefas.find(t => t.id === id);
    const novoTexto = prompt('Edite sua tarefa', tarefaAlvo.texto);

    if (novoTexto !== null && novoTexto.trim() !== '') {
        tarefaAlvo.texto = novoTexto.trim();
        salvarTarefas(); // <-- Salva no localStorage
        renderizarTarefas();
    }
}

// DELETE: Remover tarefa
function excluirTarefa(id) {
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);
    salvarTarefas(); // <-- Salva no localStorage
    renderizarTarefas();
}

// Controle dos botões de filtro
const botoesFiltro = document.querySelectorAll('#filtrosGrupo button');

botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => {
        botoesFiltro.forEach(b => b.classList.remove('active'));
        botao.classList.add('active');
        botao.blur();

        filtroAtual = botao.dataset.filtro;
        renderizarTarefas();
    });
});

// Atualiza o contador no rodapé
function atualizarContador() {
    const pendentes = tarefas.filter(t => !t.concluida).length;
    const textoPlural = pendentes === 1 ? 'item pendente' : 'itens pendentes';
    contadorPendentes.textContent = `${pendentes} ${textoPlural}`;
}

// 2. INICIALIZAÇÃO: Desenha na tela as tarefas que estavam salvas ao abrir a página
renderizarTarefas();