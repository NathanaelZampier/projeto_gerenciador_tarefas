# Gerenciador de Tarefas

Aplicação web para organizar tarefas do dia a dia: adicione, conclua, edite, remova, busque e filtre suas tarefas. Os dados ficam salvos no navegador, então nada se perde ao recarregar a página.

Projeto desenvolvido para praticar **HTML, CSS e JavaScript puro**, sem frameworks nem bibliotecas de JS.

<div align="center">
  <img src="./img/preview.gif" alt="Demonstração do projeto" width="800">
</div>


## Demonstração


Acesse o projeto online: https://projetogerenciadortarefas.vercel.app/

## Funcionalidades

- [x] Adicionar tarefas
- [x] Marcar e desmarcar tarefas como concluídas
- [x] Editar o texto de uma tarefa, com opção de cancelar
- [x] Remover tarefas
- [x] Salvar as tarefas no navegador com `localStorage`
- [x] Buscar tarefas pelo texto, sem diferenciar maiúsculas de minúsculas
- [x] Filtrar por status: todos, feitos e a fazer
- [x] Usar busca e filtro ao mesmo tempo
- [x] Layout responsivo para celular e desktop

## Tecnologias

- **HTML5**: estrutura semântica da página
- **CSS3**: layout com Flexbox, estados de hover e media queries
- **JavaScript (ES6)**: manipulação do DOM, eventos e `localStorage`
- **Font Awesome**:(https://fontawesome.com/)

## Como executar

Não é preciso instalar nada.

1. Clone o repositório:
   ```bash
   git clone https://github.com/NathanaelZampier/projeto_gerenciador_tarefas.git
   ```
2. Entre na pasta do projeto:
   ```bash
   cd projeto_gerenciador_tarefas
   ```
3. Abra o arquivo `index.html` no navegador.

Se usar o VS Code, a extensão **Live Server** permite ver as alterações em tempo real.

## Estrutura do projeto

```
projeto_gerenciador_tarefas/
├── css/
│   └── styles.css
├── img/
├── js/
│   └── main.js
├── index.html
└── README.md
```

## Como funciona

- Cada tarefa é um objeto com `id`, `texto` e `feita`, guardado em um array.
- O `id` é gerado com `Date.now()` e identifica a tarefa ao concluir, editar ou remover.
- A cada mudança, o array é convertido com `JSON.stringify` e gravado no `localStorage`. Ao abrir a página, ele é lido com `JSON.parse` e as tarefas são recriadas na tela.
- Os elementos de cada tarefa são criados com `document.createElement`, e uma única função de filtro combina a busca por texto com o filtro de status.

## O que aprendi

- Selecionar e manipular elementos do DOM
- Criar elementos dinamicamente e tratar eventos (`submit`, `click`, `input` e `change`)
- Persistir dados com `localStorage` e `JSON`
- Trabalhar com arrays (`find`, `filter` e `forEach`)
- Construir layouts responsivos com Flexbox e media queries
- Versionar o projeto com Git e commits organizados

## Melhorias futuras

- [ ] Arrastar e soltar para reordenar as tarefas
- [ ] Categorias e prioridades
- [ ] Data limite com destaque para tarefas atrasadas
- [ ] Modo escuro

## Autor

Feito por **Nathanael Zampier**.

[GitHub](https://github.com/NathanaelZampier)
