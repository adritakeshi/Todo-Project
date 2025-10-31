const API_URL = "http://localhost:3000/tarefas";

    async function fetchTasks() {
      const res = await fetch(API_URL);
      const tasks = await res.json();
      listarTarefas(tasks);
    }

    async function adicionarTarefa() {
      const input = document.getElementById("txtNovaTarefa");
      const tarefa = input.value.trim();
      if (!tarefa) return;

      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tarefa: tarefa, concluida: false })
      });

      input.value = "";
      fetchTasks();
    }

    async function toggleDone(id, status) {
      await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concluida: !status })
      });
      fetchTasks();
    }

    async function deletarTarefa(id) {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchTasks();
    }

    function listarTarefas(tarefas) {
      const ul = document.getElementById("listaDeTarefas");
      ul.innerHTML = "";
      tarefas.forEach(tarefa => {
        const li = document.createElement("li");
        li.innerHTML = `
          <span class="${tarefa.concluida ? 'feita' : ''}" onclick="toggleDone(${tarefa.id}, ${tarefa.concluida})">
            ${tarefa.tarefa}
          </span>
          <button onclick="deletarTarefa('${tarefa.id}')">🗑️</button>
        `;
        ul.appendChild(li);
      });
    }

    fetchTasks();