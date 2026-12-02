const usuarioLogado = localStorage.getItem("usuarioLogado");

if (!usuarioLogado) {
    window.location.href = "index.html";
}

document.getElementById("usuarioLogado").textContent = usuarioLogado;

const selectDificuldade = document.getElementById("dificuldade");
const timerEl = document.getElementById("timer");
const btnPlay = document.getElementById("btnPlay");
const btnPause = document.getElementById("btnPause");
const btnStop = document.getElementById("btnStop");
const btnSair = document.getElementById("btnSair");

const boxJogadores = document.getElementById("boxJogadores");
const areaTabuleiro = document.getElementById("areaTabuleiro");
const btnIniciarPartida = document.getElementById("btnIniciarPartida");

const nomeJ1El = document.getElementById("nomeJ1");
const nomeJ2El = document.getElementById("nomeJ2");
const vezJogadorEl = document.getElementById("vezJogador");
const statusPartidaEl = document.getElementById("statusPartida");
const celulas = document.querySelectorAll(".celula");

const combinacoesVitoria = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let estadoTabuleiro = ["", "", "", "", "", "", "", "", ""];
let turnoSimbolo = "X";
let nomeJ1 = "Jogador 1";
let nomeJ2 = "Jogador 2";
let jogoEmAndamento = false;
let pausado = false;
let tempoRestante = 90;
let intervaloTimer = null;

function tempoPorDificuldade() {
    if (selectDificuldade.value === "medio") {
        return 60;
    }
    if (selectDificuldade.value === "dificil") {
        return 35;
    }
    return 90;
}

function formatarTempo(segundos) {
    const min = Math.floor(segundos / 60);
    const seg = segundos % 60;
    const minFormatado = min < 10 ? "0" + min : String(min);
    const segFormatado = seg < 10 ? "0" + seg : String(seg);
    return minFormatado + ":" + segFormatado;
}

function atualizarTimerTela() {
    timerEl.textContent = formatarTempo(tempoRestante);
}

function atualizarVezTela() {
    vezJogadorEl.textContent = turnoSimbolo === "X" ? nomeJ1 : nomeJ2;
}

function limparTabuleiro() {
    estadoTabuleiro = ["", "", "", "", "", "", "", "", ""];
    turnoSimbolo = "X";

    for (let i = 0; i < celulas.length; i++) {
        celulas[i].textContent = "";
        celulas[i].classList.remove("marca-x");
        celulas[i].classList.remove("marca-o");
    }

    atualizarVezTela();
}

function iniciarCronometro() {
    clearInterval(intervaloTimer);
    intervaloTimer = setInterval(function () {
        tempoRestante--;
        atualizarTimerTela();

        if (tempoRestante <= 0) {
            clearInterval(intervaloTimer);
            jogoEmAndamento = false;
            statusPartidaEl.textContent = "Tempo esgotado! Clique em Play para recomeçar.";
        }
    }, 1000);
}

function verificarVencedor() {
    for (let i = 0; i < combinacoesVitoria.length; i++) {
        const [a, b, c] = combinacoesVitoria[i];
        if (
            estadoTabuleiro[a] !== "" &&
            estadoTabuleiro[a] === estadoTabuleiro[b] &&
            estadoTabuleiro[a] === estadoTabuleiro[c]
        ) {
            return estadoTabuleiro[a];
        }
    }

    if (!estadoTabuleiro.includes("")) {
        return "EMPATE";
    }

    return null;
}

function jogarCelula(indice) {
    if (!jogoEmAndamento || pausado) {
        return;
    }

    if (estadoTabuleiro[indice] !== "") {
        return;
    }

    estadoTabuleiro[indice] = turnoSimbolo;
    celulas[indice].textContent = turnoSimbolo;
    celulas[indice].classList.add(turnoSimbolo === "X" ? "marca-x" : "marca-o");

    const resultado = verificarVencedor();

    if (resultado === "X" || resultado === "O") {
        clearInterval(intervaloTimer);
        jogoEmAndamento = false;
        const vencedorNome = resultado === "X" ? nomeJ1 : nomeJ2;
        statusPartidaEl.textContent = "Vitória de " + vencedorNome + " (" + resultado + ")!";
        return;
    }

    if (resultado === "EMPATE") {
        clearInterval(intervaloTimer);
        jogoEmAndamento = false;
        statusPartidaEl.textContent = "Empate (velha)! Clique em Play para jogar novamente.";
        return;
    }

    turnoSimbolo = turnoSimbolo === "X" ? "O" : "X";
    atualizarVezTela();
    statusPartidaEl.textContent = "Partida em andamento...";
}

btnIniciarPartida.addEventListener("click", function () {
    const entrada1 = document.getElementById("jogador1").value.trim();
    const entrada2 = document.getElementById("jogador2").value.trim();

    nomeJ1 = entrada1 !== "" ? entrada1 : "Jogador 1";
    nomeJ2 = entrada2 !== "" ? entrada2 : "Jogador 2";

    nomeJ1El.textContent = nomeJ1;
    nomeJ2El.textContent = nomeJ2;

    boxJogadores.classList.add("escondido");
    areaTabuleiro.classList.remove("escondido");

    limparTabuleiro();
    tempoRestante = tempoPorDificuldade();
    atualizarTimerTela();
    jogoEmAndamento = true;
    pausado = false;
    btnPause.textContent = "Pause";
    statusPartidaEl.textContent = "Partida iniciada!";
    iniciarCronometro();
});

btnPlay.addEventListener("click", function () {
    if (areaTabuleiro.classList.contains("escondido")) {
        boxJogadores.classList.add("escondido");
        areaTabuleiro.classList.remove("escondido");
    }

    limparTabuleiro();
    tempoRestante = tempoPorDificuldade();
    atualizarTimerTela();
    jogoEmAndamento = true;
    pausado = false;
    btnPause.textContent = "Pause";
    statusPartidaEl.textContent = "Partida iniciada!";
    iniciarCronometro();
});

btnPause.addEventListener("click", function () {
    if (!jogoEmAndamento && !pausado) {
        return;
    }

    if (!pausado) {
        clearInterval(intervaloTimer);
        pausado = true;
        jogoEmAndamento = false;
        btnPause.textContent = "Continuar";
        statusPartidaEl.textContent = "Jogo pausado.";
    } else {
        pausado = false;
        jogoEmAndamento = true;
        btnPause.textContent = "Pause";
        statusPartidaEl.textContent = "Jogo retomado.";
        iniciarCronometro();
    }
});

btnStop.addEventListener("click", function () {
    clearInterval(intervaloTimer);
    jogoEmAndamento = false;
    pausado = false;
    btnPause.textContent = "Pause";
    limparTabuleiro();
    tempoRestante = tempoPorDificuldade();
    atualizarTimerTela();
    statusPartidaEl.textContent = "Jogo parado.";
});

btnSair.addEventListener("click", function () {
    clearInterval(intervaloTimer);
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
});

selectDificuldade.addEventListener("change", function () {
    if (!jogoEmAndamento && !pausado) {
        tempoRestante = tempoPorDificuldade();
        atualizarTimerTela();
    }
});

for (let i = 0; i < celulas.length; i++) {
    celulas[i].addEventListener("click", function () {
        jogarCelula(i);
    });
}

tempoRestante = tempoPorDificuldade();
atualizarTimerTela();