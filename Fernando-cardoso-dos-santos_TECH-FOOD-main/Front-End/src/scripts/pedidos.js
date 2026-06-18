
document.addEventListener("DOMContentLoaded", function () {
  renderizarPedidos();
  
  setInterval(renderizarPedidos, 30000);
});


async function renderizarPedidos() {
  var lista = document.querySelector("#lista-pedidos");
  var spanTotal = document.querySelector("#valor-total");
  if (!lista) return;

  try {
  
    var resposta = await buscarPedidos();
    var pedidos = resposta.dados || resposta;

    if (!pedidos || pedidos.length === 0) {
      lista.innerHTML = "<li class='pedido-vazio'>Nenhum pedido ainda. 😊</li>";
      if (spanTotal) spanTotal.textContent = "R$ 0,00";
      return;
    }

    lista.innerHTML = "";
    var totalGeral = 0;

    pedidos.forEach(function (pedido) {
   
      var li = document.createElement("li");
   
      li.classList.add("item-pedido", "status-" + pedido.status);

      li.innerHTML =
        "<div class='pedido-info'>" +
        "<strong>#" +
        pedido.id +
        " — " +
        (pedido.cliente || "Cliente") +
        "</strong>" +
        "<span class='pedido-total'>R$ " +
        parseFloat(pedido.total).toFixed(2).replace(".", ",") +
        "</span>" +
        "</div>" +
        "<div class='pedido-status'>" +
        "<span class='badge-status badge-" +
        pedido.status +
        "'>" +
        pedido.status.toUpperCase() +
        "</span>" +
        gerarBotaoStatus(pedido.id, pedido.status) +
        "</div>";

      lista.appendChild(li);
      totalGeral += parseFloat(pedido.total);
    });

    if (spanTotal) {
      spanTotal.textContent = "R$ " + totalGeral.toFixed(2).replace(".", ",");
    }
  } catch (erro) {
    lista.innerHTML =
      "<li class='pedido-vazio erro'>Erro ao carregar pedidos.</li>";
  }
}


function gerarBotaoStatus(pedidoId, statusAtual) {
  var proximo = {
    pendente: { label: "▶ Iniciar preparo", status: "preparo" },
    preparo: { label: "✓ Marcar como pronto", status: "pronto" },
    pronto: { label: "🛵 Marcar entregue", status: "entregue" },
    entregue: null,
  };

  var acao = proximo[statusAtual];
  if (!acao) return "<span class='entregue-label'>✓ Concluído</span>";

  return (
    "<button class='btn-status' onclick='avancarStatus(" +
    pedidoId +
    ', "' +
    acao.status +
    "\")'>" +
    acao.label +
    "</button>"
  );
}


async function avancarStatus(pedidoId, novoStatus) {
  try {
  
    await atualizarStatusPedido(pedidoId, novoStatus);

    renderizarPedidos();
  } catch (erro) {
    alert("Erro ao atualizar status: " + erro.message);
  }
}
