const formAdicionar = document.querySelector('#todo-form')
const formEditar = document.querySelector('#edit-form')
const listaTarefas = document.querySelector('#todo-list')
const campoAdicionaTarefa = document.querySelector('#todo-input')
const campoEditar = document.querySelector('#edit-input')
const botaoCancelar = document.querySelector('#cancel-edit-btn')
const campoPesquisar = document.querySelector('#search-input')
const botaoLimpar = document.querySelector('#erase-button')
const filtroSeletor = document.querySelector('#filter-select')
const formPesquisar = document.querySelector('#form-pesquisar')
let tituloEditado
let idEditado
let tarefas = []

function guardarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

function carregarTarefas() {
    const guardado = localStorage.getItem('tarefas')
    if (guardado) {
        tarefas = JSON.parse(guardado)
        tarefas.forEach(function(tarefa) {
            salvarTarefa(tarefa.texto, tarefa.feita, tarefa.id)
        });
    }
}


function filtrarTarefas() {
        const busca = campoPesquisar.value.toLowerCase()
        const status = filtroSeletor.value

        const todos = document.querySelectorAll('.todo')

        todos.forEach(function(todo){
            const texto = todo.querySelector('h3').textContent.toLowerCase()

            const combinaBusca = texto.includes(busca)

            let combinaStatus

            if (status === 'all') {
                combinaStatus = true
            } else  if (status === 'done') {
                combinaStatus = todo.classList.contains('done')
            } else {
                combinaStatus = !todo.classList.contains('done')
            }

            if (combinaBusca && combinaStatus) {
                todo.classList.remove('hide')
            } else {
                todo.classList.add('hide')
            }
        })
}

filtroSeletor.addEventListener('change', function(){
    filtrarTarefas()
})

botaoLimpar.addEventListener('click', function(){
    campoPesquisar.value = ''
    filtrarTarefas()
    campoPesquisar.focus()

})

campoPesquisar.addEventListener('input', function(){
    filtrarTarefas()
})


formAdicionar.addEventListener('submit', function(e) {
    e.preventDefault()
    const id = Date.now()
    tarefas.push({id: id, texto: campoAdicionaTarefa.value, feita: false})
    guardarTarefas()
    salvarTarefa(campoAdicionaTarefa.value, false, id)
    filtrarTarefas()
})

formEditar.addEventListener('submit', function(e){
    e.preventDefault()
    tituloEditado.textContent = campoEditar.value

    const tarefa = tarefas.find(function(t){
        return t.id === idEditado
    })
    tarefa.texto = campoEditar.value
    guardarTarefas()
    alterarFormularios()
    filtrarTarefas()
})

formPesquisar.addEventListener('submit', function(e){
    e.preventDefault()
})

botaoCancelar.addEventListener('click', function(){
    alterarFormularios()
})

function salvarTarefa(texto, feita, id) {
    const todo = document.createElement('div')
    todo.classList.add('todo')

    if (feita) {
        todo.classList.add('done')
    }

    const titulo = document.createElement('h3')
    titulo.textContent = texto

    todo.appendChild(titulo)

    const botaoConcluir = document.createElement('button')
    botaoConcluir.classList.add('finish-todo')

    const iconeConcluir = document.createElement('i')
    iconeConcluir.classList.add('fa-solid', 'fa-check')

    botaoConcluir.appendChild(iconeConcluir)
    todo.appendChild(botaoConcluir)

    botaoConcluir.addEventListener('click', function(){
        todo.classList.toggle('done')

        const tarefa = tarefas.find(function(t){
            return t.id === id
        })

        tarefa.feita = todo.classList.contains('done')
        guardarTarefas()
        filtrarTarefas()
    })

    const botaoEditar = document.createElement('button')
    botaoEditar.classList.add('edit-todo')

    const iconeEditar = document.createElement('i')
    iconeEditar.classList.add('fa-solid', 'fa-pen')

    botaoEditar.appendChild(iconeEditar)
    todo.appendChild(botaoEditar)

    botaoEditar.addEventListener('click', function(){
        alterarFormularios()

        campoEditar.value = titulo.textContent
        tituloEditado = titulo
        idEditado = id
    })


    const botaoRemover = document.createElement('button')
    botaoRemover.classList.add('remove-todo')

    const iconeRemover = document.createElement('i')
    iconeRemover.classList.add('fa-solid', 'fa-xmark')

    botaoRemover.appendChild(iconeRemover)
    todo.appendChild(botaoRemover)

    botaoRemover.addEventListener('click', function(){
        todo.remove()

        tarefas = tarefas.filter(function(t){
            return t.id !== id
        })

        guardarTarefas()
    })


    listaTarefas.appendChild(todo)
    campoAdicionaTarefa.value = ''
    campoAdicionaTarefa.focus()

}

function alterarFormularios() {
        formEditar.classList.toggle('hide')
        formAdicionar.classList.toggle('hide')
        listaTarefas.classList.toggle('hide')
}


carregarTarefas()
filtrarTarefas()