const API_URL = "http://localhost:4000";

// ================= HELPER =================
function msg(texto) {
  alert(texto); // no futuro pode virar modal bonito
}

// ================= CLIENTES =================
async function listarClientes() {
  try {
    const res = await fetch(`${API_URL}/clients`);
    const clientes = await res.json();

    const tbody = document.querySelector("#tabela-clientes tbody");
    tbody.innerHTML = "";

    clientes.forEach(c => {
      const row = `
        <tr>
          <td>${c.id}</td>
          <td>${c.name}</td>
          <td>${c.cpfCnpj ?? "-"}</td>
          <td>${c.email ?? "-"}</td>
          <td>${c.phone ?? "-"}</td>
          <td>
            <button onclick="editarCliente(${c.id}, '${c.name}', '${c.cpfCnpj}', '${c.email}', '${c.phone}')">Editar</button>
            <button onclick="deletarCliente(${c.id})">Excluir</button>
          </td>
        </tr>
      `;
      tbody.innerHTML += row;
    });
  } catch (err) {
    console.error("Erro ao listar clientes:", err);
  }
}

async function cadastrarCliente(e) {
  e.preventDefault();

  const form = document.getElementById("form-cliente");
  const editId = form.getAttribute("data-edit-id");

  const cliente = {
    name: document.getElementById("nome").value,
    cpfCnpj: document.getElementById("cpfCnpj").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("telefone").value
  };

  try {
    let res;
    if (editId) {
      res = await fetch(`${API_URL}/clients/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cliente)
      });
    } else {
      res = await fetch(`${API_URL}/clients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cliente)
      });
    }

    if (!res.ok) throw new Error("Erro ao salvar cliente");

    msg(editId ? "✏️ Cliente atualizado!" : "✅ Cliente cadastrado!");

    listarClientes();
    form.reset();
    form.removeAttribute("data-edit-id");
    document.querySelector("#form-cliente button").textContent = "Salvar";

  } catch (err) {
    console.error("Erro ao cadastrar/atualizar:", err);
    msg("❌ Erro ao salvar cliente");
  }
}

function editarCliente(id, name, cpfCnpj, email, phone) {
  document.getElementById("nome").value = name;
  document.getElementById("cpfCnpj").value = cpfCnpj;
  document.getElementById("email").value = email;
  document.getElementById("telefone").value = phone;

  document.getElementById("form-cliente").setAttribute("data-edit-id", id);
  document.querySelector("#form-cliente button").textContent = "Atualizar";
}

async function deletarCliente(id) {
  if (!confirm("Tem certeza que deseja excluir este cliente?")) return;
  await fetch(`${API_URL}/clients/${id}`, { method: "DELETE" });
  msg("🗑️ Cliente excluído!");
  listarClientes();
}

// ================= ITENS =================
async function listarItens() {
  try {
    const res = await fetch(`${API_URL}/items`);
    const itens = await res.json();

    const tbody = document.querySelector("#tabela-itens tbody");
    tbody.innerHTML = "";

    itens.forEach(i => {
      tbody.innerHTML += `
        <tr>
          <td>${i.id}</td>
          <td>${i.description}</td>
          <td>${i.defaultPrice}</td>
          <td>${i.unit}</td>
          <td>${i.type}</td>
          <td>
            <button onclick="editarItem(${i.id}, '${i.description}', ${i.defaultPrice}, '${i.unit}', '${i.type}')">Editar</button>
            <button onclick="excluirItem(${i.id})">Excluir</button>
          </td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Erro ao listar itens:", err);
  }
}

async function cadastrarItem(e) {
  e.preventDefault();
  const form = document.getElementById("form-item");
  const editId = form.getAttribute("data-edit-id");

  const item = {
    description: document.getElementById("descricao").value,
    defaultPrice: parseFloat(document.getElementById("preco").value),
    unit: document.getElementById("unidade").value,
    type: document.getElementById("tipo").value
  };

  try {
    let res;
    if (editId) {
      res = await fetch(`${API_URL}/items/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item)
      });
    } else {
      res = await fetch(`${API_URL}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item)
      });
    }

    if (!res.ok) throw new Error("Erro ao salvar item");

    msg(editId ? "✏️ Item atualizado!" : "✅ Item cadastrado!");

    listarItens();
    form.reset();
    form.removeAttribute("data-edit-id");
    document.querySelector("#form-item button").textContent = "Salvar";

  } catch (err) {
    console.error("Erro ao salvar item:", err);
    msg("❌ Erro ao salvar item");
  }
}

function editarItem(id, descricao, preco, unidade, tipo) {
  document.getElementById("descricao").value = descricao;
  document.getElementById("preco").value = preco;
  document.getElementById("unidade").value = unidade;
  document.getElementById("tipo").value = tipo;

  document.getElementById("form-item").setAttribute("data-edit-id", id);
  document.querySelector("#form-item button").textContent = "Atualizar";
}

async function excluirItem(id) {
  if (!confirm("Deseja realmente excluir este item?")) return;
  await fetch(`${API_URL}/items/${id}`, { method: "DELETE" });
  msg("🗑️ Item excluído!");
  listarItens();
}

// ================= ORÇAMENTOS =================
async function listarOrcamentos() {
  try {
    const res = await fetch(`${API_URL}/quotes`);
    const orcamentos = await res.json();

    const tbody = document.querySelector("#tabela-orcamentos tbody");
    tbody.innerHTML = "";

    orcamentos.forEach(o => {
      const row = `
        <tr>
          <td>${o.id}</td>
          <td>${o.number}</td>
          <td>${o.client?.name ?? "-"}</td>
          <td>${o.validityDays} dias</td>
          <td>${o.status ?? "-"}</td>
          <td>${o.total ?? "-"}</td>
          <td>
            <button onclick="editarOrcamento(${o.id})">✏️ Editar</button>
            <button onclick="deletarOrcamento(${o.id})">🗑️ Excluir</button>
          </td>
        </tr>
      `;
      tbody.innerHTML += row;
    });
  } catch (err) {
    console.error("Erro ao listar orçamentos:", err);
  }
}

async function editarOrcamento(id) {
  const novaValidade = prompt("Digite os novos dias de validade:");
  if (!novaValidade) return;

  await fetch(`${API_URL}/quotes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ validityDays: Number(novaValidade) })
  });

  msg("✏️ Orçamento atualizado!");
  listarOrcamentos();
}

async function deletarOrcamento(id) {
  if (!confirm("Tem certeza que deseja excluir este orçamento?")) return;

  await fetch(`${API_URL}/quotes/${id}`, { method: "DELETE" });

  msg("🗑️ Orçamento excluído!");
  listarOrcamentos();
}
