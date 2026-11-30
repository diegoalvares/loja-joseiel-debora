// ELEMENTOS DO CARRINHO
const abrirCarrinho = document.getElementById("abrir-carrinho");
const fecharCarrinho = document.getElementById("fechar-carrinho");
const carrinhoFundo = document.getElementById("carrinho-fundo");

// ABRIR CARRINHO
abrirCarrinho.addEventListener("click", () => {
    carrinhoFundo.style.display = "flex";
});

// FECHAR CARRINHO
fecharCarrinho.addEventListener("click", () => {
    carrinhoFundo.style.display = "none";
});

// FECHAR CLICANDO NO FUNDO
carrinhoFundo.addEventListener("click", (evento) => {
    if (evento.target === carrinhoFundo) {
        carrinhoFundo.style.display = "none";
    }
});

// LISTA DE PRODUTOS NO CARRINHO
let carrinho = [];

// ELEMENTOS DO HTML
const itensCarrinho = document.getElementById("itens-carrinho");
const totalCarrinho = document.getElementById("total-carrinho");
const quantidadeCarrinho = document.getElementById("quantidade-carrinho");

// BOTÕES DE ADICIONAR
const botoesAdicionar = document.querySelectorAll(".adicionar-carrinho");

// ADICIONAR PRODUTO
botoesAdicionar.forEach((botao) => {

    botao.addEventListener("click", () => {

        const produto = botao.closest(".produto");

        const nome = produto.dataset.nome;
        const preco = Number(produto.dataset.preco);

        const itemExistente = carrinho.find(
            (item) => item.nome === nome
        );

        if (itemExistente) {
            itemExistente.quantidade++;
        } else {
            carrinho.push({
                nome: nome,
                preco: preco,
                quantidade: 1
            });
        }

        atualizarCarrinho();

    });

});

// ATUALIZAR CARRINHO
function atualizarCarrinho() {

    itensCarrinho.innerHTML = "";

    let total = 0;
    let quantidade = 0;

    carrinho.forEach((item) => {

        total += item.preco * item.quantidade;
        quantidade += item.quantidade;

        const elemento = document.createElement("div");

        elemento.classList.add("item-carrinho");

        elemento.innerHTML = `
            <h4>${item.nome}</h4>
            <p>Quantidade: ${item.quantidade}</p>
            <strong>
                ${(item.preco * item.quantidade).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                })}
            </strong>
        `;

        itensCarrinho.appendChild(elemento);

    });

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    totalCarrinho.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    quantidadeCarrinho.textContent = quantidade;

}