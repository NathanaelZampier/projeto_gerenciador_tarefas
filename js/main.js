const formAdicionar = document.querySelector('#todo-form')
const formEditar = document.querySelector('#edit-form')
const listaTarefas = document.querySelector('#todo-list')
const campoAdicionaTarefa = document.querySelector('#todo-input')
const campoEditar = document.querySelector('#edit-input')
const botaoCancelar = document.querySelector('#cancel-edit-btn')
const campoPesquisar = document.querySelector('#search-input')
const botaoLimpar = document.querySelector('#erase-button')
const filtroSeletor = document.querySelector('#filter-select')

formAdicionar.addEventListener('submit', function(e) {
    e.preventDefault()
    salvarTarefa(campoAdicionaTarefa.value)
})

function salvarTarefa(texto) {
    const todo = document.createElement('div')
    todo.classList.add('todo')

    const titulo = document.createElement('h3')
    titulo.textContent = texto

    todo.appendChild(titulo)
    listaTarefas.appendChild(todo)
    campoAdicionaTarefa.value = ''
    campoAdicionaTarefa.focus()

}
