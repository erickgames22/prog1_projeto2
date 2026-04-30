const containerCadastrar = document.querySelector('.cadastrar')
const inputTarefa = containerCadastrar.querySelector('input')
const btnAdicionar = containerCadastrar.querySelector('button')

const containerTarefas =document.querySelector('.tarefas')
const templateTarefa = containerTarefas.querySelector('template')

function carregarTarefas() {
    const stringTarefas = localStorage.getItem('tarefas')
    const arrayTarefas = JSON.parse(stringTarefas) || []
    arrayTarefas.forEach(criarTarefa)
    carregarTarefas();
}

function salvarTarefas() {
    const nodeListtarefas = containerTarefas.querySelectorAll(':scope > .tarefa span')
    const arraytarefas = Array.from(nodeListtarefas).map(el => el.textContent)
    const stringTarefas = JSON.stringify(arraytarefas)
    localStorage.setItem('tarefas', stringTarefas)
}

function criarTarefa(texto){
    if (texto.trim() === '') return;
    const tarefa = templateTarefa.content.cloneNode(true)
    const spanTtile = tarefa.querySelector('span')
    const btnExcluir = tarefa.querySelector('button')
    spanTtile.textContent = texto

    btnExcluir.addEventListener('click', () => {
        btnExcluir.closest('.tarefa').remove()
    })

    containerTarefas.appendChild(tarefa)
    salvarTarefas()
}

btnAdicionar.addEventListener('click', () => {
    const texto = inputTarefa.value.trim()
    criarTarefa(texto)
    if (texto === '') {
    alert('Digite uma tarefa válida!')
    } 
}) 

inputTarefa.addEventListener('keypress', (event) => {
    if (event.key !== 'Enter') return
    btnAdicionar.click()
})

carregarTarefas()

