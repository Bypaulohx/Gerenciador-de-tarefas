# Gerenciador de tarefas

Lista de tarefas feita com HTML, CSS e JavaScript puro. As tarefas ficam salvas no navegador, então continuam disponíveis depois de recarregar a página.

## Funcionalidades

- Adicionar, editar, concluir e remover tarefas.
- Filtros por todas, ativas e concluídas.
- Busca por título, sem diferenciar maiúsculas de acentos.
- Botão para limpar tarefas concluídas.
- Contador e barra de progresso atualizados a cada alteração.
- Salvamento automático no `localStorage`.
- Layout responsivo e mensagens de retorno para as ações.

## Rodando localmente

Abra o `index.html` no navegador. Para servir via HTTP:

```bash
npx serve .
```

Depois acesse `http://localhost:3000`. O endereço antigo `lista_tarefa.html` redireciona para a página principal.

## Publicando no GitHub Pages

O repositório já está configurado para publicar a branch `main` na raiz. O site fica disponível em `https://bypaulohx.github.io/Gerenciador-de-tarefas/`.

## Estrutura

```
.
├── assets/images/      logo usada no cabeçalho
├── css/
│   ├── base.css        variáveis, reset e componentes compartilhados
│   └── app.css         layout da lista e responsividade
├── js/
│   ├── store.js        leitura e escrita no localStorage
│   ├── ui.js           criação dos elementos da interface
│   └── app.js          estado, filtros e eventos
├── index.html
└── lista_tarefa.html   redirecionamento do endereço antigo
```

## Tecnologias

HTML semântico, CSS com variáveis e media queries, JavaScript com DOM API. Ícones do Bootstrap Icons e fonte Inter do Google Fonts.

Projeto feito para estudo.

---

Paulo Henrique · [GitHub](https://github.com/Bypaulohx)
