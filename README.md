# Lista de Tarefas

Aplicação web simples para adicionar tarefas, marcá-las como concluídas e removê-las. A interface em HTML, CSS e JavaScript consome uma API REST local, com os dados iniciais definidos em `db.json`.

## Requisitos

- Node.js e npm
- Python 3 (para servir os arquivos estáticos) ou outro servidor web local

## Executar localmente

1. Em um terminal na raiz do repositório, inicie uma versão compatível do JSON Server:

   ```bash
   npx json-server --watch db.json --port 3000
   ```

2. Em outro terminal, sirva a interface:

   ```bash
   python -m http.server 8080 --directory public
   ```

3. Acesse `http://localhost:8080`.

A interface envia requisições para `http://localhost:3000/tarefas`.