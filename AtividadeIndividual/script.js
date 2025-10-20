// Adiciona produto ao carrinho
function adicionarCarrinho(nome, preco) {
    var produto = { nome: nome, preco: preco };
    var carrinhoSalvo = localStorage.getItem("carrinho");
    var carrinho = carrinhoSalvo ? JSON.parse(carrinhoSalvo) : [];
    carrinho.push(produto);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert("\u2705 \"".concat(nome, "\" foi adicionado ao carrinho!"));
}
// Newsletter
function inscreverNewsletter(event) {
    event.preventDefault();
    var emailInput = document.getElementById("email");
    if (emailInput && emailInput.value) {
        alert("Obrigado, ".concat(emailInput.value, "! Voc\u00EA foi inscrito."));
        emailInput.value = "";
    }
    else {
        alert("Por favor, digite um e-mail válido.");
    }
}
