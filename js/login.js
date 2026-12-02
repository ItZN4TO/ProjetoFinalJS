const formLogin = document.getElementById("formLogin");

function mostrarAlerta(mensagem) {
    if (typeof jAlertWifi === "function") {
        jAlertWifi(mensagem);
    } else if (typeof alertWifi === "function") {
        alertWifi(mensagem);
    } else {
        alert(mensagem);
    }
}

formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value;

    if (usuario === "" || senha === "") {
        mostrarAlerta("Informe o usuário e a senha.");
        return;
    }

    const usuariosSalvos = localStorage.getItem("usuarios");
    const usuarios = usuariosSalvos ? JSON.parse(usuariosSalvos) : [];

    let usuarioValido = false;

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].usuario === usuario && usuarios[i].senha === senha) {
            usuarioValido = true;
            break;
        }
    }

    if (usuarioValido) {
        localStorage.setItem("usuarioLogado", usuario);
        window.location.href = "jogo.html";
    } else {
        mostrarAlerta("Esse usuário não existe. Que pena!");
    }
});