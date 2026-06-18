
var BASE_URL = "http://localhost:4000";



async function buscarProdutos() {
  var response = await fetch(BASE_URL + "/produto");
  if (!response.ok) throw new Error("Erro ao buscar produtos: " + response.status);
  const json = await response.json();
  return json.dados || json;
}


async function criarPedido(cliente, itens) {
  let response = await fetch(BASE_URL + "/pedido", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cliente: cliente, itens: itens }),
  });
  if (!response.ok) throw new Error("Erro ao criar pedido: " + response.status);
  return await response.json();
}


async function buscarPedidos() {
  let response = await fetch(BASE_URL + "/pedido");
  if (!response.ok)
    throw new Error("Erro ao buscar pedidos: " + response.status);
  return await response.json();
}


async function atualizarStatusPedido(id, novoStatus) {
  let response = await fetch(BASE_URL + "/pedido/" + id + "/status", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: novoStatus }),
  });
  if (!response.ok)
    throw new Error("Erro ao atualizar status: " + response.status);
  return await response.json();
}
