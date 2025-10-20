interface Produto {
  nome: string;
  preco: number;
}

// Adiciona produto ao carrinho
function adicionarCarrinho(nome: string, preco: number): void {
  const produto: Produto = { nome, preco };
  const carrinhoSalvo = localStorage.getItem("carrinho");
  const carrinho: Produto[] = carrinhoSalvo ? JSON.parse(carrinhoSalvo) : [];

  carrinho.push(produto);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));

  alert(`✅ "${nome}" foi adicionado ao carrinho!`);
}

// Newsletter
function inscreverNewsletter(event: Event): void {
  event.preventDefault();
  const emailInput = document.getElementById("email") as HTMLInputElement | null;

  if (emailInput && emailInput.value) {
    alert(`Obrigado, ${emailInput.value}! Você foi inscrito.`);
    emailInput.value = "";
  } else {
    alert("Por favor, digite um e-mail válido.");
  }
}
