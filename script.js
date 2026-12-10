// 1. Gerenciamento de Tarefas (Estado e localStorage)
let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
let filtroAtual = 'todas';

// Elementos do DOM
const formTarefa = document.getElementById('form-tarefa');
const inputTarefa = document.getElementById('nova-tarefa');
const listaTarefas = document.getElementById('lista-tarefas');
const botoesFiltro = document.querySelectorAll('.btn-filtro');
const contadorPendentes = document.getElementById('contador-pendentes');
const btnLimparConcluidas = document.getElementById('btn-limpar-concluidas');

function salvarNoLocalStorage() {
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

// Função para renderizar a lista na tela
function renderizarTarefas() {
  listaTarefas.innerHTML = '';

  // 3. Filtragem
  const tarefasFiltradas = tarefas.filter(tarefa => {
    if (filtroAtual === 'pendentes') return !tarefa.concluida;
    if (filtroAtual === 'concluidas') return tarefa.concluida;
    return true; // 'todas'
  });

  tarefasFiltradas.forEach(tarefa => {
    const li = document.createElement('li');
    li.className = `tarefa-item ${tarefa.concluida ? 'concluida' : ''}`;

    li.innerHTML = `
      <div class="tarefa-conteudo">
        <input type="checkbox" ${tarefa.concluida ? 'checked' : ''} onchange="alternarStatus(${tarefa.id})">
        <span class="texto-tarefa">${tarefa.texto}</span>
      </div>
      <div class="acoes">
        <button class="btn-editar" onclick="editarTarefa(${tarefa.id})">Editar</button>
        <button class="btn-excluir" onclick="excluirTarefa(${tarefa.id}, this)">Excluir</button>
      </div>
    `;

    listaTarefas.appendChild(li);
  });

  atualizarContador();
}

function atualizarContador() {
  const pendentes = tarefas.filter(t => !t.concluida).length;
  contadorPendentes.textContent = `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`;
}

// 2. Funcionalidades CRUD

// Adicionar nova tarefa
formTarefa.addEventListener('submit', (e) => {
  e.preventDefault();
  const texto = inputTarefa.value.trim();
  if (!texto) return;

  const novaTarefa = {
    id: Date.now(),
    texto: texto,
    concluida: false
  };

  tarefas.push(novaTarefa);
  salvarNoLocalStorage();
  renderizarTarefas();
  inputTarefa.value = '';
});

// Marcar/desmarcar como concluída
function alternarStatus(id) {
  tarefas = tarefas.map(tarefa =>
    tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
  );
  salvarNoLocalStorage();
  renderizarTarefas();
}

// Editar texto da tarefa
function editarTarefa(id) {
  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) return;

  const novoTexto = prompt('Edite sua tarefa:', tarefa.texto);
  if (novoTexto !== null && novoTexto.trim() !== '') {
    tarefa.texto = novoTexto.trim();
    salvarNoLocalStorage();
    renderizarTarefas();
  }
}

// Excluir tarefa individual (com pequena animação de saída)
function excluirTarefa(id, botao) {
  const item = botao.closest('.tarefa-item');
  item.classList.add('removendo');

  setTimeout(() => {
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);
    salvarNoLocalStorage();
    renderizarTarefas();
  }, 200);
}

// Excluir todas concluídas
btnLimparConcluidas.addEventListener('click', () => {
  tarefas = tarefas.filter(tarefa => !tarefa.concluida);
  salvarNoLocalStorage();
  renderizarTarefas();
});

// Eventos dos botões de filtro
botoesFiltro.forEach(botao => {
  botao.addEventListener('click', () => {
    botoesFiltro.forEach(b => b.classList.remove('ativo'));
    botao.classList.add('ativo');
    filtroAtual = botao.dataset.filtro;
    renderizarTarefas();
  });
});

// Inicializa a lista ao carregar a página
renderizarTarefas();