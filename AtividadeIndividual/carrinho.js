// Carrega itens do carrinho
function carregarCarrinho() {
    var tabela = document.getElementById("tabela-carrinho");
    var totalSpan = document.getElementById("total");
    if (!tabela || !totalSpan)
        return;
    var carrinhoSalvo = localStorage.getItem("carrinho");
    var carrinho = carrinhoSalvo ? JSON.parse(carrinhoSalvo) : [];
    tabela.innerHTML = "";
    var total = 0;
    if (carrinho.length === 0) {
        var linha = document.createElement("tr");
        linha.innerHTML = "<td colspan=\"3\" class=\"text-center\">Seu carrinho est\u00E1 vazio.</td>";
        tabela.appendChild(linha);
    }
    else {
        carrinho.forEach(function (item, index) {
            var linha = document.createElement("tr");
            linha.innerHTML = "\n        <td>".concat(item.nome, "</td>\n        <td>R$ ").concat(item.preco.toFixed(2), "</td>\n        <td><button class=\"btn btn-sm btn-danger\" onclick=\"removerItem(").concat(index, ")\">Remover</button></td>\n      ");
            tabela.appendChild(linha);
            total += item.preco;
        });
    }
    totalSpan.textContent = total.toFixed(2);
}
// Remove item individual do carrinho
function removerItem(index) {
    var carrinhoSalvo = localStorage.getItem("carrinho");
    if (!carrinhoSalvo)
        return;
    var carrinho = JSON.parse(carrinhoSalvo);
    carrinho.splice(index, 1); // remove o item do array
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert("Item removido do carrinho!");
    carregarCarrinho(); // atualiza a tabela
}
// Esvazia o carrinho
function limparCarrinho() {
    localStorage.removeItem("carrinho");
    alert("🗑️ Carrinho esvaziado!");
    carregarCarrinho();
}
// Continua compra
function comprarCarrinho() {
    alert("Sem dinheiro suficiente para continuar a compra");
    carregarCarrinho();
}
// Executa ao carregar a página
window.addEventListener("DOMContentLoaded", carregarCarrinho);
