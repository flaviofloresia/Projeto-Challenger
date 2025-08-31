alert("Amigo Secreto seja bem vindo!");

let amigos = [];
let sorteados = [];

function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "" || !isNaN(nome)) {
        alert("Por favor, insira um nome válido.");
        return;
    }

    // Verifica se o nome já foi adicionado
    if (amigos.includes(nome)) {
        alert("Este amigo já foi adicionado.");
        input.value = "";
        return;
    }

    amigos.push(nome);
    atualizarLista();
    input.value = "";
}

function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach((amigo) => {
        const item = document.createElement("li");
        item.textContent = amigo;
        lista.appendChild(item);
    });
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("A lista de amigos está vazia.");
        return;
    }
    if (sorteados.length === amigos.length) {
        alert("Todos os amigos já foram sorteados.");
        return;
    }

    let amigoSorteado;
    do {
        amigoSorteado = amigos[Math.floor(Math.random() * amigos.length)];
    } while (sorteados.includes(amigoSorteado));

    alert("Você sorteou: " + amigoSorteado);
    document.getElementById("resultado").textContent = "Você sorteou: " + amigoSorteado;

    sorteados.push(amigoSorteado);
}

