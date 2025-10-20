interface Produto {
  nome: string;
  preco: number;
}

// Carrega itens do carrinho
function carregarCarrinho(): void {
  const tabela = document.getElementById("tabela-carrinho") as HTMLTableSectionElement | null;
  const totalSpan = document.getElementById("total") as HTMLElement | null;

  if (!tabela || !totalSpan) return;

  const carrinhoSalvo = localStorage.getItem("carrinho");
  const carrinho: Produto[] = carrinhoSalvo ? JSON.parse(carrinhoSalvo) : [];

  tabela.innerHTML = "";
  let total = 0;

  if (carrinho.length === 0) {
    const linha = document.createElement("tr");
    linha.innerHTML = `<td colspan="3" class="text-center">Seu carrinho está vazio.</td>`;
    tabela.appendChild(linha);
  } else {
    carrinho.forEach((item, index) => {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td>${item.nome}</td>
        <td>R$ ${item.preco.toFixed(2)}</td>
        <td><button class="btn btn-sm btn-danger" onclick="removerItem(${index})">Remover</button></td>
      `;
      tabela.appendChild(linha);
      total += item.preco;
    });
  }

  totalSpan.textContent = total.toFixed(2);
}

// Remove item individual do carrinho
function removerItem(index: number): void {
  const carrinhoSalvo = localStorage.getItem("carrinho");
  if (!carrinhoSalvo) return;

  const carrinho: Produto[] = JSON.parse(carrinhoSalvo);
  carrinho.splice(index, 1); // remove o item do array
  localStorage.setItem("carrinho", JSON.stringify(carrinho));

  alert("Item removido do carrinho!");
  carregarCarrinho(); // atualiza a tabela
}

// Esvazia o carrinho
function limparCarrinho(): void {
  localStorage.removeItem("carrinho");
  alert("🗑️ Carrinho esvaziado!");
  carregarCarrinho();
}

// Tenta continuar a compra
function comprarCarrinho(): void {
  alert("Sem dinheiro suficiente para continuar a compra");
  carregarCarrinho();
}

// Executa ao carregar a página
window.addEventListener("DOMContentLoaded", carregarCarrinho);
