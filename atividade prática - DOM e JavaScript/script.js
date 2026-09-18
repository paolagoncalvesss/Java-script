let contador = 10;

function mostrarCidade() {
    let cidade = document.getElementById("cidade").value;
    let mensagem = document.getElementById("mensagem");

    mensagem.textContent = "Você escolheu conhecer " + cidade + "! 💕";
}

function destacarMensagem() {
    let mensagem = document.getElementById("mensagem");

    mensagem.style.color = "#ad1457";
    mensagem.style.fontSize = "24px";
    mensagem.style.backgroundColor = "#fce4ec";
    mensagem.style.padding = "15px";
}

function aumentar() {
    contador = contador + 1;
    document.getElementById("contador").textContent = contador;
}

function diminuir() {
    contador = contador - 1;
    document.getElementById("contador").textContent = contador;
}
