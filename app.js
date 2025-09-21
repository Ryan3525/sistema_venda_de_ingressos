function comprar() {
    let tipo = document.getElementById('tipo-ingresso').value;
    let qtd = parseInt(document.getElementById('qtd').value);

    if (!qtd || qtd <= 0) {
        mostrarMensagem("Informe uma quantidade válida!", "erro");
        return;
    }

    let estoque = document.getElementById(`qtd-${tipo}`);
    let qtdDisponivel = parseInt(estoque.textContent);

    if (qtd > qtdDisponivel) {
        mostrarMensagem(`Quantidade indisponível para ${tipo}. Restam apenas ${qtdDisponivel}.`, "erro");
    } else {
        qtdDisponivel -= qtd;
        estoque.textContent = qtdDisponivel;
        mostrarMensagem("Compra realizada com sucesso!", "sucesso");

        if (qtdDisponivel === 0) {
            mostrarMensagem(`Ingressos para ${tipo} esgotados!`, "aviso");
        }
    }
}

// função para mostrar mensagens amigáveis na tela
function mostrarMensagem(msg, tipo) {
    let areaMensagem = document.getElementById("mensagem");
    areaMensagem.textContent = msg;

    // resetar classes
    areaMensagem.className = "";
    areaMensagem.classList.add("mensagem", tipo);

    // apaga a mensagem depois de 5s
    setTimeout(() => {
        areaMensagem.textContent = "";
        areaMensagem.className = "";
    }, 5000);
}
