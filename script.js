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
let carrinho = JSON.parse(localStorage.getItem("carrinhoJosiele")) || [];

// ELEMENTOS DO HTML
const itensCarrinho = document.getElementById("itens-carrinho");
const totalCarrinho = document.getElementById("total-carrinho");
const quantidadeCarrinho = document.getElementById("quantidade-carrinho");

// BOTÕES DE ADICIONAR
const botoesAdicionar = document.querySelectorAll(".adicionar-carrinho");

// NOTIFICAÇÃO
const notificacao = document.getElementById("notificacao");

let temporizadorNotificacao;

function mostrarNotificacao(nomeProduto) {
    notificacao.querySelector("p").textContent =
        nomeProduto + " foi adicionado ao carrinho!";

    notificacao.classList.add("ativa");

    clearTimeout(temporizadorNotificacao);

    temporizadorNotificacao = setTimeout(() => {
        notificacao.classList.remove("ativa");
    }, 2500);
}

// ADICIONAR PRODUTO
botoesAdicionar.forEach((botao) => {

    botao.addEventListener("click", () => {

        const produto = botao.closest(".produto");

        const nome = produto.dataset.nome;
        const preco = Number(produto.dataset.preco);
        const imagem = produto.querySelector("img").getAttribute("src");

        const itemExistente = carrinho.find(
            (item) => item.nome === nome
        );

        if (itemExistente) {
            itemExistente.quantidade++;
        } else {
            carrinho.push({
            nome: nome,
            preco: preco,
            imagem: imagem,
            quantidade: 1
});
        }

        atualizarCarrinho();

        mostrarNotificacao(nome);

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
            <div class="item-carrinho-info">
                <div>
                    <h4>${item.nome}</h4>
                    <div class="controles-quantidade">
                        <button class="diminuir" data-nome="${item.nome}">−</button>

                        <span>${item.quantidade}</span>

                        <button class="aumentar" data-nome="${item.nome}">+</button>
                    </div>
                    <button class="remover-item" data-nome="${item.nome}">
                       🗑️ Remover
                    </button>
                    <strong>
                        ${(item.preco * item.quantidade).toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL"
                        })}
                    </strong>
                </div>

                <img src="${item.imagem}" alt="${item.nome}">
            </div>
        `;
        // REMOVER PRODUTO
        // PRIMEIRO COLOCA O PRODUTO NO HTML
            itensCarrinho.appendChild(elemento);

            // DEPOIS PROGRAMA O BOTÃO DE REMOVER
            elemento.querySelector(".remover-item").addEventListener("click", () => {

                const nome = item.nome;

                carrinho = carrinho.filter(
                    (produto) => produto.nome !== nome
                );

                atualizarCarrinho();

            });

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
    // SALVAR CARRINHO NO NAVEGADOR
    localStorage.setItem("carrinhoJosiele", JSON.stringify(carrinho));
    // CONTROLAR BOTÃO DE FINALIZAÇÃO
    finalizarCompra.disabled = carrinho.length === 0;

    // AUMENTAR QUANTIDADE
    document.querySelectorAll(".aumentar").forEach((botao) => {

        botao.addEventListener("click", () => {

            const nome = botao.dataset.nome;

            const item = carrinho.find(
                (produto) => produto.nome === nome
            );

            if (item) {
                item.quantidade++;
                atualizarCarrinho();
            }

        });

    });

    // DIMINUIR QUANTIDADE
    document.querySelectorAll(".diminuir").forEach((botao) => {

        botao.addEventListener("click", () => {

            const nome = botao.dataset.nome;

            const item = carrinho.find(
                (produto) => produto.nome === nome
            );

            if (item) {
                item.quantidade--;

                if (item.quantidade <= 0) {
                    carrinho = carrinho.filter(
                        (produto) => produto.nome !== nome
                    );
                }

                atualizarCarrinho();
            }

        });

    });
}

// FINALIZAR PEDIDO PELO WHATSAPP

const finalizarCompra = document.getElementById("finalizar-compra");

finalizarCompra.addEventListener("click", () => {

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio! Adicione algum produto antes de finalizar.");
        return;
    }

    let mensagem = "Olá, Josiele! Gostaria de fazer um pedido. 💗\n\n";

    mensagem += "*MEU PEDIDO:*\n\n";

    let total = 0;

    carrinho.forEach((item) => {

        const subtotal = item.preco * item.quantidade;

        total += subtotal;

        mensagem += `• ${item.nome}\n`;
        mensagem += `Quantidade: ${item.quantidade}\n`;
        mensagem += `Preço: ${subtotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })}\n\n`;

    });

    mensagem += "--------------------------\n";

    mensagem += `*TOTAL: ${total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })}*\n\n`;

    mensagem += "Aguardo seu retorno para confirmar o pedido! 😊";

    const telefone = "5581984275018";

    const link = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");

});

// INICIALIZAR CARRINHO AO ABRIR A PÁGINA
atualizarCarrinho();

// FILTROS DA VITRINE
const botoesFiltro = document.querySelectorAll(".filtro");
const produtos = document.querySelectorAll(".produto");

botoesFiltro.forEach((botao) => {

    botao.addEventListener("click", () => {

        const categoriaSelecionada = botao.dataset.filtro;

        // ATUALIZAR BOTÃO ATIVO
        botoesFiltro.forEach((filtro) => {
            filtro.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        // FILTRAR PRODUTOS
        produtos.forEach((produto) => {

            const categoria = produto.dataset.categoria;

            if (
                categoriaSelecionada === "todos" ||
                categoria === categoriaSelecionada
            ) {
                produto.style.display = "";
            } else {
                produto.style.display = "none";
            }

        });

    });

});