# MeuAppStorage

## Descrição
O **MeuAppStorage** é um aplicativo simples de lista de tarefas desenvolvido em React Native. Ele permite que os usuários adicionem, visualizem e excluam tarefas, além de salvar os dados localmente usando o `AsyncStorage`. O objetivo do projeto é demonstrar o uso de armazenamento local e manipulação de listas em um aplicativo mobile.

---

## Funcionalidades
1. **Tela inicial**:
   - Exibe todas as tarefas salvas no armazenamento local.
2. **Adicionar tarefa**:
   - Campo de texto para digitar uma nova tarefa.
   - Botão "Adicionar" para salvar a tarefa no `AsyncStorage`.
3. **Excluir tarefa**:
   - Cada tarefa possui um botão "Excluir" para removê-la da lista e do armazenamento.
4. **Limpar tudo**:
   - Botão "Limpar Tudo" para apagar todas as tarefas do armazenamento e da tela.

---

## Tecnologias Utilizadas
- **React Native**: Framework para desenvolvimento mobile.
- **AsyncStorage**: Biblioteca para armazenamento local de dados.
- **JavaScript**: Linguagem de programação principal.
- **FlatList**: Componente para renderizar listas de forma eficiente.

---

## Estrutura do Projeto
MeuAppStorage ├── App.js # Arquivo principal do aplicativo ├── readME.md # Documentação do projeto ├── package.json # Dependências e scripts do projeto ├── babel.config.js # Configuração do Babel └── node_modules # Dependências instaladas

---

## Como Executar o Projeto

### Pré-requisitos
- Node.js instalado.
- Expo CLI instalado globalmente (`npm install -g expo-cli`).

### Passos
1. Clone o repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd MeuAppStorage
   npm install
   expo start

### O que foi incluído:
1. **Descrição do projeto**: Explica o propósito e as funcionalidades.
2. **Funcionalidades**: Lista detalhada do que o aplicativo faz.
3. **Tecnologias utilizadas**: Ferramentas e bibliotecas usadas.
4. **Estrutura do projeto**: Organização dos arquivos.
5. **Instruções de execução**: Passos para rodar o projeto localmente.
6. **Estilos**: Resumo das cores e design.
7. **Autor e licença**: Informações sobre o criador e permissões.

Você pode personalizar o arquivo conforme necessário.